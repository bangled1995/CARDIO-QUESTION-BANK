/**
 * Phase 7A General Cardiology Question Bank — Batch 2B (GC-0064 to GC-0075)
 *
 * Strictly protected server-side authoring records (12 original postgraduate questions).
 * Unpublished Draft status pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_02B: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-0064',
    batchId: 'phase-7a-batch-02',
    title: 'High-grade atrioventricular block and ventricular tachycardia in a middle-aged adult',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac sarcoidosis',
    learningObjective: 'Recognise the diagnostic imaging signature and combined immunosuppressive plus device management of active cardiac sarcoidosis.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '46-year-old man presenting with presyncope and palpitations.',
    medicalHistory: 'History of biopsy-proven pulmonary hilar lymphadenopathy with non-caseating granulomas 3 years ago, previously untreated and asymptomatic. No coronary risk factors.',
    clinicalExamination: 'Pulse 42 bpm regular, BP 118/72 mmHg, JVP normal, cannon A waves intermittently visible, clear lung fields, no peripheral oedema.',
    clinicalVignette:
      'A 46-year-old man with previously diagnosed pulmonary non-caseating granulomatous disease presents with intermittent presyncope and an episode of sustained monomorphic ventricular tachycardia (rate 178 bpm) terminated by electrical cardioversion. Baseline ECG shows Mobitz type II second-degree atrioventricular block with right bundle branch block. Coronary angiography demonstrates normal epicardial arteries. Cardiac MRI reveals focal thinning and patchy mid-wall to subepicardial late gadolinium enhancement in the basal interventricular septum with LVEF 46%. Dedicated cardiac 18F-FDG PET after prolonged carbohydrate-free dietary preparation shows intense focal FDG uptake in the basal septum matching a resting rubidium-82 perfusion defect. What is the most appropriate comprehensive management strategy?',
    investigations: [
      { label: 'ECG', value: 'Mobitz II AV block, RBBB, prior sustained monomorphic VT (178 bpm)', abnormal: true },
      { label: 'Coronary angiography', value: 'Normal epicardial coronary arteries' },
      { label: 'Cardiac MRI', value: 'LVEF 46%; basal septal thinning with mid-wall/subepicardial LGE', abnormal: true },
      { label: 'Cardiac 18F-FDG PET', value: 'Focal basal septal hypermetabolism with matched resting perfusion defect', abnormal: true },
    ],
    options: [
      'Dual-chamber permanent pacemaker alone and serial echocardiography at 6 months',
      'Catheter ablation of ventricular tachycardia as first-line monotherapy without immunosuppression',
      'Oral amiodarone monotherapy with loop recorder surveillance',
      'Systemic corticosteroid immunosuppression combined with dual-chamber ICD implantation',
      'Empiric broad-spectrum antituberculous therapy followed by repeat CMR at 12 months',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Active cardiac sarcoidosis manifesting with high-grade AV block, sustained monomorphic ventricular tachycardia, septal LGE, and focal myocardial 18F-FDG PET inflammation requires both immunosuppressive therapy (typically oral prednisolone, often with a steroid-sparing agent such as methotrexate) to suppress active granulomatous inflammation AND ICD implantation (dual-chamber or CRT-D if pacing burden is high) for secondary prevention of sudden cardiac death and bradycardia pacing support.',
    incorrectOptionExplanations: {
      '0': 'A standard dual-chamber pacemaker treats AV block but leaves the patient unprotected against recurrent fatal ventricular arrhythmias; an ICD is mandatory after sustained VT and strongly indicated even when pacing is required in cardiac sarcoidosis.',
      '1': 'Catheter ablation during active myocardial inflammation carries high recurrence rates and does not arrest progressive granulomatous fibrosis or conduction disease; immunosuppression should precede ablation unless refractory electrical storm occurs.',
      '2': 'Antiarrhythmic drug therapy alone is insufficient for secondary prevention of sudden cardiac death in structural infiltrative cardiomyopathy and fails to address active myocardial inflammation or Mobitz II AV block.',
      '4': 'He already has histologically confirmed non-caseating pulmonary granulomas with classic basal septal CMR and FDG-PET features of cardiac sarcoidosis; empiric antituberculous therapy is inappropriate without mycobacterial evidence.',
    },
    pathophysiology:
      'Non-caseating epithelioid granulomas preferentially infiltrate the basal interventricular septum and LV free wall, disrupting the His–Purkinje system (causing AV block) and creating patchy inflammation and scar circuits that drive re-entrant ventricular tachycardia.',
    clinicalReasoning:
      'A perfusion-metabolism mismatch (reduced resting perfusion with intense focal FDG uptake after myocardial glucose suppression) confirms active inflammatory cardiac sarcoidosis rather than burnt-out scar alone. Under the 2022 ESC VA/SCD and 2023 ESC Cardiomyopathy guidelines, patients with cardiac sarcoidosis who have sustained VT or require permanent pacing for high-grade AV block warrant an ICD alongside corticosteroid therapy.',
    clinicalManagementImplications:
      'Initiate oral prednisolone (typically 30–40 mg/day) with repeat cardiac 18F-FDG PET at 3–6 months to guide tapering and steroid-sparing escalation. Consider CRT-D rather than standard dual-chamber ICD if high right ventricular pacing burden is anticipated with LVEF ≤50%.',
    examinationPearl:
      'Unexplained high-grade AV block or sustained monomorphic VT in an adult under 60 years should always trigger evaluation for cardiac sarcoidosis with CMR and carbohydrate-suppressed 18F-FDG PET.',
    commonExaminationTrap:
      'Implanting a permanent pacemaker without defibrillator capability in cardiac sarcoidosis requiring pacing for AV block — both ESC and AHA/ACC/HRS guidelines favour an ICD whenever permanent pacing is indicated in cardiac sarcoidosis.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'evidence-masterclass'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0065',
    batchId: 'phase-7a-batch-02',
    title: 'Regular narrow-complex tachycardia with inferior sawtooth waves',
    category: 'Arrhythmias',
    subcategory: 'Typical atrial flutter',
    learningObjective: 'Identify typical cavotricuspid isthmus-dependent atrial flutter and apply guideline-directed anticoagulation and curative ablation.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '64-year-old woman with recurrent palpitations and dyspnoea.',
    medicalHistory: 'Hypertension treated with amlodipine and type 2 diabetes mellitus on metformin. Two emergency attendances in the past 4 months with the same arrhythmia despite bisoprolol 10 mg daily.',
    clinicalExamination: 'Pulse 148 bpm regular, BP 132/78 mmHg, chest clear, no peripheral oedema.',
    clinicalVignette:
      'A 64-year-old woman with hypertension and type 2 diabetes presents with recurrent symptomatic palpitations despite maximal beta-blocker therapy. Her 12-lead ECG shows a regular narrow-complex tachycardia at 150 bpm with negative sawtooth flutter waves in leads II, III, and aVF and positive flutter waves in lead V1 (atrial rate 300 bpm with 2:1 atrioventricular conduction). Echocardiography confirms normal biventricular systolic function and mild biatrial dilatation. She is anticoagulated with apixaban 5 mg twice daily. What is the most appropriate long-term definitive management?',
    investigations: [
      { label: '12-lead ECG', value: 'Regular narrow-complex tachycardia 150 bpm; negative sawtooth waves II/III/aVF, positive V1', abnormal: true },
      { label: 'Transthoracic echo', value: 'LVEF 60%, mild biatrial enlargement, no significant valvulopathy' },
      { label: 'CHA2DS2-VA score', value: '2 (Hypertension + Diabetes)', abnormal: true },
    ],
    options: [
      'Discontinue apixaban after DC cardioversion because flutter carries minimal stroke risk',
      'Initiate flecainide monotherapy without AV nodal blocking co-therapy',
      'Perform immediate AV node ablation and single-chamber pacemaker implantation',
      'Switch bisoprolol to oral digoxin monotherapy for rhythm control',
      'Refer for cavotricuspid isthmus catheter ablation and continue anticoagulation guided by stroke risk',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Typical counterclockwise atrial flutter (negative sawtooth waves in II/III/aVF, positive in V1) is a macro-re-entrant right atrial circuit dependent on the cavotricuspid isthmus (CTI). Catheter ablation achieving bidirectional CTI block has a >95% procedural success rate and is a Class I indication for recurrent symptomatic typical atrial flutter, while oral anticoagulation must follow the same thromboembolic risk stratification as atrial fibrillation because AF frequently coexists or emerges later.',
    incorrectOptionExplanations: {
      '0': 'Atrial flutter carries substantial thromboembolic risk comparable to atrial fibrillation, and anticoagulation decisions must follow CHA2DS2-VA stroke risk scoring rather than stopping post-cardioversion.',
      '1': 'Class IC antiarrhythmic drugs such as flecainide slow the atrial flutter cycle length and can precipitate 1:1 AV conduction with dangerously rapid ventricular rates (>200 bpm) if given without robust AV nodal blockade.',
      '2': 'AV node ablation with pacemaker implantation is a last-resort rate-control strategy when rhythm and pharmacological rate control fail, not first-line therapy for curable typical CTI-dependent flutter.',
      '3': 'Digoxin neither restores sinus rhythm nor reliably controls ventricular rate during exertion in atrial flutter.',
    },
    pathophysiology:
      'Typical atrial flutter circulates counterclockwise around the tricuspid annulus, descending the right atrial free wall and passing through the narrow cavotricuspid isthmus before ascending the interatrial septum, producing characteristic inferior negative sawtooth deflections.',
    clinicalReasoning:
      'Typical atrial flutter is notoriously refractory to rate control and frequently recurs after cardioversion, making CTI linear radiofrequency ablation far superior to antiarrhythmic drugs. Because up to 30–50% of patients develop atrial fibrillation during follow-up, long-term oral anticoagulation is continued in patients with elevated CHA2DS2-VA risk (≥2).',
    clinicalManagementImplications:
      'Continue apixaban uninterrupted through peri-procedural CTI ablation, confirm bidirectional conduction block across the isthmus, and maintain surveillance for subsequent atrial fibrillation before ever considering anticoagulation withdrawal.',
    examinationPearl:
      'A regular narrow-complex tachycardia at exactly 150 bpm should immediately raise suspicion for atrial flutter with 2:1 AV block; never prescribe Class IC agents without an AV nodal blocker.',
    commonExaminationTrap:
      'Stopping oral anticoagulation after successful CTI ablation in a patient with a CHA2DS2-VA score ≥2 despite high subsequent incidence of atrial fibrillation.',
    guidelineIds: [
      { id: 'esc-2019-svt', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'esc-2024-af', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['ecg', 'evidence-masterclass'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0066',
    batchId: 'phase-7a-batch-02',
    title: 'Nocturnal syncope with coved right precordial ST-segment elevation',
    category: 'Arrhythmias',
    subcategory: 'Inherited channelopathies — Brugada syndrome',
    learningObjective: 'Apply risk stratification, lifestyle/drug safety counselling, and ICD indications in spontaneous type 1 Brugada syndrome with arrhythmic syncope.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '34-year-old man presenting after unprovoked nocturnal syncope.',
    medicalHistory: 'No structural heart disease. Paternal uncle died suddenly in his sleep aged 39. Episode occurred while febrile with an upper respiratory tract infection; wife witnessed brief agonal breathing followed by rapid spontaneous recovery.',
    clinicalExamination: 'Afebrile after paracetamol, HR 68 bpm regular, BP 122/74 mmHg, normal cardiovascular examination.',
    clinicalVignette:
      'A 34-year-old man presents after an unprovoked episode of syncope in bed accompanied by witnessed agonal breathing during a febrile viral illness. Transthoracic echocardiography and cardiac MRI show structurally normal ventricles without late gadolinium enhancement. His resting 12-lead ECG (with V1–V2 positioned in the 4th and 3rd intercostal spaces) demonstrates spontaneous coved ST-segment elevation ≥2 mm followed by symmetric T-wave inversion in leads V1 and V2. What is the single most appropriate management plan?',
    investigations: [
      { label: '12-lead ECG (standard & high V1–V2)', value: 'Spontaneous coved ST elevation 2.5 mm with negative T wave in V1–V2 (Type 1 pattern)', abnormal: true },
      { label: 'Cardiac MRI', value: 'Structurally normal LV and RV; no fibrosis or fatty infiltration' },
      { label: 'Serum electrolytes', value: 'Potassium 4.2 mmol/L, magnesium 0.88 mmol/L, calcium 2.34 mmol/L' },
    ],
    options: [
      'ICD implantation, strict avoidance of Brugada-triggering drugs, and aggressive early antipyretic treatment of fever',
      'Ajmaline provocation challenge to confirm diagnosis before discussing therapy',
      'Initiation of oral flecainide to suppress ventricular ectopy',
      'Reassurance and outpatient tilt-table testing as fever-induced syncope is benign',
      'Oral metoprolol monotherapy as first-line prophylaxis against nocturnal ventricular fibrillation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A spontaneous type 1 Brugada ECG pattern combined with suspected arrhythmic syncope (nocturnal, unprovoked, with agonal respiration) carries a high risk of sudden cardiac death and is a Class IIa (strongly recommended) indication for ICD implantation under the 2022 ESC VA/SCD guidelines, alongside universal lifestyle measures: aggressive antipyretic treatment of any fever, avoidance of excessive alcohol, and strict avoidance of sodium-channel-blocking and other contraindicated drugs (brugadadrugs.org).',
    incorrectOptionExplanations: {
      '1': 'A sodium-channel blocker challenge (ajmaline/flecainide) is strictly contraindicated when a spontaneous type 1 Brugada ECG pattern is already present because it adds no diagnostic value and risks precipitating refractory ventricular fibrillation.',
      '2': 'Flecainide blocks Nav1.5 sodium channels and dramatically worsens the epicardial–endocardial voltage gradient in Brugada syndrome, potentially triggering lethal ventricular fibrillation.',
      '3': 'Nocturnal syncope with agonal breathing in a patient with a spontaneous type 1 pattern is classic for self-terminating polymorphic VT/VF, not benign vasovagal syncope.',
      '4': 'Beta-blockers do not prevent VF in Brugada syndrome and may worsen nocturnal vagal-mediated arrhythmias; quinidine (not metoprolol) is the preferred antiarrhythmic adjunct when ICD shocks recur or ICD is declined.',
    },
    pathophysiology:
      'Loss-of-function variants (most commonly SCN5A) reduce inward sodium current (INa) in right ventricular outflow tract epicardium relative to transient outward potassium current (Ito), causing phase 2 re-entry and polymorphic VT/VF especially during high vagal tone or fever (which accelerates Nav1.5 inactivation).',
    clinicalReasoning:
      'Spontaneous type 1 Brugada ECG is diagnostic without provocation. Arrhythmic syncope is the strongest clinical predictor of subsequent sudden cardiac arrest after prior aborted cardiac arrest itself. Combining ICD protection with fever/drug avoidance and cascade family screening addresses both immediate and familial risk.',
    clinicalManagementImplications:
      'Provide the patient with a written list of contraindicated medications (Class IC antiarrhythmics, tricyclic antidepressants, propofol infusions, lithium, cocaine), advise immediate paracetamol for fever, and arrange genetic counselling (SCN5A testing) and first-degree relative ECG screening.',
    examinationPearl:
      'Never perform an ajmaline or flecainide challenge if a spontaneous Type 1 coved Brugada pattern is already documented — and remember quinidine (blocking Ito) is the medical agent of choice for Brugada electrical storm.',
    commonExaminationTrap:
      'Ordering a sodium-channel blocker provocation test when a spontaneous type 1 pattern is already present on standard or high-lead ECG.',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'evidence-masterclass'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0067',
    batchId: 'phase-7a-batch-02',
    title: 'Asymptomatic atrial high-rate episodes on dual-chamber pacemaker interrogation',
    category: 'Arrhythmias',
    subcategory: 'Subclinical atrial fibrillation',
    learningObjective: 'Interpret ARTESiA and NOAH-AFNET 6 trial evidence to individualise anticoagulation in device-detected subclinical atrial fibrillation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    patientDemographics: '77-year-old man attending routine pacemaker clinic.',
    medicalHistory: 'Dual-chamber pacemaker implanted 2 years ago for sinus node dysfunction. History of hypertension, type 2 diabetes mellitus, and ischaemic stroke 4 years ago. No prior clinical ECG-documented atrial fibrillation. No history of major bleeding.',
    clinicalExamination: 'Asymptomatic. Pulse 64 bpm regular, BP 128/74 mmHg, Hb 138 g/L, eGFR 68 mL/min/1.73 m².',
    clinicalVignette:
      'A 77-year-old man with hypertension, diabetes, and prior ischaemic stroke (CHA2DS2-VASc 6 / CHA2DS2-VA 5) has no history of clinical atrial fibrillation. Routine pacemaker interrogation reveals three asymptomatic atrial high-rate episodes (atrial rate >200 bpm, electrogram-confirmed AF) lasting 4 hours, 9 hours, and 14 hours over the past 6 months. Surface 12-lead ECG today shows sinus rhythm. Based on the ARTESiA and NOAH-AFNET 6 randomised trials and the 2024 ESC AF Guidelines, which interpretation best guides clinical decision-making?',
    investigations: [
      { label: 'Pacemaker electrogram', value: 'Three asymptomatic AF episodes lasting 4 h, 9 h, and 14 h', abnormal: true },
      { label: '12-lead ECG', value: 'Normal sinus rhythm at 64 bpm' },
      { label: 'Thromboembolic & bleeding risk', value: 'CHA2DS2-VA 5 (prior stroke); low bleeding risk; CrCl 68 mL/min', abnormal: true },
    ],
    options: [
      'Oral anticoagulation is strictly contraindicated unless 12-lead surface ECG captures clinical AF',
      'Apixaban significantly reduces stroke/systemic embolism (including disabling stroke) at the cost of increased major bleeding, making DOAC therapy reasonable in high-stroke-risk, low-bleeding-risk patients',
      'Edoxaban reduced all-cause mortality by 40% in NOAH-AFNET 6 and is mandatory for all episodes >6 minutes',
      'Aspirin 75 mg daily provides equivalent stroke protection to DOAC therapy in subclinical AF with zero bleeding risk',
      'Immediate pulmonary vein isolation eliminates the need to evaluate thromboembolic risk',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In ARTESiA (n=4,012, subclinical AF 6 min–24 h), apixaban reduced stroke or systemic embolism by 37% (HR 0.63; 0.78% vs 1.24%/year) and nearly halved disabling/fatal strokes, while increasing ISTH major bleeding (HR 1.80, primarily non-fatal GI bleeding). NOAH-AFNET 6 (edoxaban vs placebo/aspirin) stopped early for futility/bleeding but had lower power and consistent stroke directionality in meta-analysis. Consequently, the 2024 ESC AF guidelines give a Class IIb recommendation to consider DOAC therapy in elevated-stroke-risk, low-bleeding-risk patients with device-detected subclinical AF — particularly with prior stroke or high CHA2DS2-VA (>4).',
    incorrectOptionExplanations: {
      '0': 'Strict withholding of anticoagulation ignores ARTESiA and pooled trial data demonstrating meaningful absolute stroke reduction in high-risk subgroups such as patients with prior stroke or CHA2DS2-VASc >4.',
      '2': 'NOAH-AFNET 6 did NOT show a mortality benefit; it was terminated early for futility regarding its composite primary endpoint and higher major bleeding with edoxaban.',
      '3': 'Aspirin was the control arm in ARTESiA and proved significantly inferior to apixaban for stroke prevention while still carrying non-trivial bleeding risk.',
      '4': 'Catheter ablation does not obviate stroke risk evaluation or anticoagulation decisions in high-CHA2DS2-VA patients.',
    },
    pathophysiology:
      'Short asymptomatic device-detected AF episodes confer a lower annualised ischaemic stroke rate (~1%/year overall) than overt clinical AF, yet still elevate risk substantially in patients with high vascular comorbidity burden or prior cerebrovascular events.',
    clinicalReasoning:
      'The net clinical benefit of anticoagulating subclinical AF depends heavily on baseline stroke risk versus bleeding risk. In a patient with prior ischaemic stroke and CHA2DS2-VA 5 (annual stroke risk substantially above the trial average) and low bleeding risk, apixaban provides a favourable net benefit after shared decision-making, alongside close monitoring for progression to episodes >24 hours or clinical AF.',
    clinicalManagementImplications:
      'Discuss the trade-off of reduced disabling stroke versus increased non-fatal bleeding, verify electrograms to exclude noise/oversensing, monitor device burden for progression (>24 h), and reassess bleeding risk factors regularly.',
    examinationPearl:
      'ARTESiA showed a 37% relative reduction in stroke/SE with apixaban (especially disabling stroke) balanced against increased non-fatal major bleeding — net benefit is greatest when CHA2DS2-VASc >4 or prior stroke is present.',
    commonExaminationTrap:
      'Assuming subclinical device-detected AF carries the exact same Class I anticoagulation mandate as overt clinical AF regardless of episode duration or stroke/bleeding balance.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class IIb', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-artesia', 'trial-noah-afnet-6'],
    relatedModuleLinks: ['trials', 'guidelines', 'evidence-masterclass'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0068',
    batchId: 'phase-7a-batch-02',
    title: 'Symptomatic paroxysmal atrial fibrillation complicating reduced ejection fraction heart failure',
    category: 'Arrhythmias',
    subcategory: 'AF catheter ablation in HFrEF',
    learningObjective: 'Apply CASTLE-AF trial findings and current guideline recommendations for catheter ablation of atrial fibrillation in HFrEF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '61-year-old man with non-ischaemic dilated cardiomyopathy and paroxysmal AF.',
    medicalHistory: 'LVEF 30% on maximally tolerated sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin, with a primary-prevention ICD in situ. Recurrent symptomatic paroxysmal AF episodes causing NYHA Class III dyspnoea despite amiodarone intolerance (thyroiditis).',
    clinicalExamination: 'Pulse 92 bpm irregularly irregular, BP 114/70 mmHg, mild basal crackles, no severe oedema.',
    clinicalVignette:
      'A 61-year-old man with HFrEF (LVEF 30%), a primary-prevention ICD, and optimal quadruple heart failure therapy develops recurrent symptomatic paroxysmal atrial fibrillation causing worsening NYHA Class III dyspnoea and two heart failure hospitalisations in 6 months. Previous amiodarone therapy was discontinued due to amiodarone-induced thyrotoxicosis. Echocardiography reveals LVEF 30% and a moderately dilated left atrium (LAVI 42 mL/m²). Based on CASTLE-AF and contemporary ESC/ACC/AHA guidelines, what is the most appropriate rhythm management strategy?',
    investigations: [
      { label: 'Transthoracic echo', value: 'LVEF 30%, LAVI 42 mL/m², mild functional MR', abnormal: true },
      { label: 'ICD interrogation', value: 'AF burden 38% over 3 months; no sustained VT/VF', abnormal: true },
      { label: 'Thyroid history', value: 'Prior amiodarone-induced thyrotoxicosis (amiodarone contraindicated)', abnormal: true },
    ],
    options: [
      'Initiate oral dronedarone to maintain sinus rhythm',
      'Start oral flecainide combined with bisoprolol',
      'Refer for catheter ablation (pulmonary vein isolation) to improve survival and reduce heart failure hospitalisation',
      'Accept permanent AF with lenient rate control (resting heart rate <110 bpm) as rhythm control never helps HFrEF',
      'Perform surgical Cox-Maze IV procedure via median sternotomy as standalone therapy',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In selected HFrEF patients with symptomatic AF and suitable anatomy, catheter ablation (pulmonary vein isolation) significantly reduces the composite of all-cause mortality and heart failure hospitalisation (CASTLE-AF: HR 0.62, 28.5% vs 44.6%) and improves LVEF and quality of life. Both the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines endorse catheter ablation (Class I in ACC/AHA and Class I for tachycardia-induced cardiomyopathy / Class IIa for selected HFrEF in ESC) in this setting.',
    incorrectOptionExplanations: {
      '0': 'Dronedarone is contraindicated (Class III: Harm) in symptomatic HFrEF and permanent AF because it increased mortality in the ANDROMEDA and PALLAS trials.',
      '1': 'Class IC antiarrhythmic drugs (flecainide, propafenone) are contraindicated in structural heart disease and reduced LVEF due to pro-arrhythmic mortality risk (CAST trial).',
      '3': 'While pharmacological rhythm control in AF-CHF was neutral, catheter ablation in CASTLE-AF and CASTLE-HTx demonstrated significant reductions in heart failure hospitalisation and mortality in selected HFrEF cohorts.',
      '4': 'Standalone open sternotomy surgical Maze carries far greater procedural morbidity than percutaneous catheter ablation when no concomitant cardiac surgery is planned.',
    },
    pathophysiology:
      'Loss of atrial kick, irregular ventricular cycle lengths, and tachycardia-mediated remodelling impair LV filling and systolic efficiency in HFrEF; restoring durable sinus rhythm via ablation reverses maladaptive remodelling without antiarrhythmic drug toxicity.',
    clinicalReasoning:
      'Both flecainide and dronedarone are contraindicated in HFrEF, and amiodarone has already caused thyroid toxicity. Catheter ablation is the only effective, guideline-supported rhythm strategy shown to improve hard clinical outcomes and LVEF in selected HFrEF patients.',
    clinicalManagementImplications:
      'Maintain uninterrupted oral anticoagulation before, during, and after ablation regardless of rhythm outcome (guided by CHA2DS2-VA), optimise quadruple GDMT, and monitor ICD-recorded AF burden post-ablation.',
    examinationPearl:
      'In HFrEF with AF, Class IC agents and dronedarone are Class III contraindicated — catheter ablation (CASTLE-AF) improves LVEF, HF hospitalisation, and survival in well-selected patients.',
    commonExaminationTrap:
      'Prescribing dronedarone or flecainide for AF in a patient with LVEF 30% — both increase mortality in reduced ejection fraction heart failure.',
    guidelineIds: [
      { id: 'esc-2024-af', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2023-af', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'ehra-hrs-2024-af-ablation', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-castle-af', 'trial-cabana'],
    relatedModuleLinks: ['trials', 'guidelines', 'ecg'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0069',
    batchId: 'phase-7a-batch-02',
    title: 'Erythematous pacemaker generator pocket with positive blood cultures',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'CIED infection and lead extraction',
    learningObjective: 'Recognise definite cardiac implantable electronic device infection and mandate complete hardware extraction rather than conservative antibiotic therapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '71-year-old man presenting 8 weeks after generator replacement.',
    medicalHistory: 'Dual-chamber pacemaker originally implanted 7 years ago for complete heart block (pacemaker-dependent); elective battery box change 8 weeks ago. Type 2 diabetes mellitus.',
    clinicalExamination: 'Temperature 38.2°C, HR 70 bpm paced, BP 124/72 mmHg. Left infraclavicular generator pocket is warm, erythematous, fluctuant, with a 4 mm area of skin erosion exposing the metallic edge of the pulse generator.',
    clinicalVignette:
      'A 71-year-old pacemaker-dependent man presents 8 weeks after generator replacement with fever, erythema, fluctuance, and focal skin erosion exposing the corner of his pulse generator. Two sets of peripheral blood cultures grow methicillin-sensitive Staphylococcus aureus (MSSA). Transoesophageal echocardiography demonstrates a 12 mm mobile echogenic mass attached to the right ventricular lead in the right atrium. What is the most appropriate definitive management?',
    investigations: [
      { label: 'Pocket inspection', value: 'Erythema, fluctuance, and 4 mm skin erosion exposing pulse generator', abnormal: true },
      { label: 'Blood cultures (x2)', value: 'Methicillin-sensitive Staphylococcus aureus (MSSA)', abnormal: true },
      { label: 'Transoesophageal echo', value: '12 mm mobile vegetation on RV pacing lead; valves intact', abnormal: true },
    ],
    options: [
      'Six weeks of intravenous flucloxacillin with surgical pocket debridement and retention of the original leads',
      'Generator removal with capping and abandonment of both transvenous leads in situ',
      'Oral suppressive flucloxacillin plus rifampicin indefinitely because he is pacemaker-dependent',
      'Intravenous anti-staphylococcal antibiotics plus complete transvenous extraction of generator and all leads, with temporary pacing bridge and delayed contralateral re-implantation',
      'Immediate contralateral implantation of a new permanent pacemaker before extracting the infected system',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Pocket erosion with MSSA bacteraemia and lead vegetation constitutes definite CIED-related infective endocarditis. Complete hardware removal (generator AND all transvenous leads) combined with targeted IV antibiotic therapy is a Class I indication because bacterial biofilm on retained leads makes relapse virtually inevitable and increases mortality. Because he is pacemaker-dependent, an active-fixation temporary externalised pacing lead is used as a bridge until blood cultures have cleared (typically ≥72 hours, or longer with vegetations) before contralateral re-implantation.',
    incorrectOptionExplanations: {
      '0': 'Pocket debridement and antibiotics without lead extraction leave infected biofilm along the intravascular leads, leading to near-100% relapse and high mortality.',
      '1': 'Capping and abandoning infected leads inside the vasculature perpetuates bacteraemia, vegetation embolisation, and sepsis; complete removal of all hardware is mandatory.',
      '2': 'Suppressive oral antibiotics are reserved solely for frail patients who are strictly inoperable or refuse extraction, not standard care for extractable CIED endocarditis.',
      '4': 'Implanting a new permanent device while actively bacteraemic risks immediate haematogenous seeding of the new system; extraction and documented bloodstream clearance must come first.',
    },
    pathophysiology:
      'Staphylococcus aureus adheres to polyurethane/silicone lead insulation and titanium generator surfaces, secreting an extracellular polysaccharide biofilm impermeable to host immunity and antibiotics, requiring physical removal of all foreign material.',
    clinicalReasoning:
      'Both pocket erosion alone and S. aureus bacteraemia with lead vegetation independently mandate complete system extraction. In pacemaker-dependent patients, bridging via an ipsilateral or jugular active-fixation screw-in lead attached to an external reusable generator provides stable pacing during bloodstream clearance before contralateral permanent re-implantation (or leadless pacing where appropriate).',
    clinicalManagementImplications:
      'Administer targeted IV flucloxacillin (or cefazolin), arrange urgent complete transvenous lead extraction (ideally within 3 days) at a centre with cardiothoracic surgical backup, document negative repeat blood cultures for ≥72 hours (or up to 2 weeks if valvular/large lead vegetations), and re-implant on the contralateral side.',
    examinationPearl:
      'Any pocket erosion, purulent pocket infection, or CIED lead endocarditis requires COMPLETE extraction of generator and all leads — never cap and leave infected leads behind.',
    commonExaminationTrap:
      'Implanting a new permanent contralateral pacemaker prior to clearing bacteraemia or attempting to salvage chronic leads to simplify pacing in a pacemaker-dependent patient.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines', 'evidence-masterclass'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0070',
    batchId: 'phase-7a-batch-02',
    title: 'Progressive left ventricular dysfunction following right ventricular pacing',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Pacing-induced cardiomyopathy and CRT upgrade',
    learningObjective: 'Recognise right ventricular pacing-induced cardiomyopathy and apply BUDAPEST-CRT evidence for CRT upgrade.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '73-year-old man with worsening dyspnoea 3 years after pacemaker implantation.',
    medicalHistory: 'Dual-chamber pacemaker implanted 3 years ago for complete AV block when baseline LVEF was 58%. No coronary artery disease on recent CT coronary angiography. Taking ramipril, bisoprolol, spironolactone, and empagliflozin for the last 6 months.',
    clinicalExamination: 'BP 116/68 mmHg, HR 68 bpm regular, mild JVP elevation, bibasal crackles, trace ankle oedema.',
    clinicalVignette:
      'A 73-year-old man who had a dual-chamber pacemaker implanted 3 years ago for complete heart block (pre-implant LVEF 58%) presents with NYHA Class III heart failure despite 6 months of optimal quadruple HFrEF medical therapy. CT coronary angiography excludes obstructive coronary disease. Device interrogation shows 98% right ventricular apical pacing with a paced QRS duration of 176 ms (LBBB-like morphology). Echocardiography now demonstrates LVEF 31% with pronounced septal flash and LV end-diastolic dilatation. What is the most appropriate next device intervention?',
    investigations: [
      { label: 'Pacemaker interrogation', value: '98% RV apical pacing; paced QRS duration 176 ms', abnormal: true },
      { label: 'Transthoracic echo', value: 'LVEF 31% (previously 58%), septal flash, dilated LV', abnormal: true },
      { label: 'CT coronary angiography', value: 'Non-obstructive coronary plaque only' },
    ],
    options: [
      'Reprogramme lower pacing rate to 40 bpm to eliminate RV pacing in complete heart block',
      'Upgrade to a single-chamber ICD without left ventricular pacing',
      'Continue medical therapy alone because CRT only benefits intrinsic LBBB',
      'Switch beta-blocker to ivabradine to lower heart rate further',
      'Upgrade to cardiac resynchronisation therapy (CRT-D or CRT-P)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Chronic high-burden (>20%) right ventricular apical pacing induces electrical and mechanical dyssynchrony, causing pacing-induced cardiomyopathy in 10–20% of patients. In the BUDAPEST-CRT Upgrade trial, upgrading patients with HFrEF (LVEF ≤35%), ≥20% RV pacing burden, and wide paced QRS (≥150 ms) from a pacemaker/ICD to CRT-D dramatically reduced all-cause mortality, heart failure hospitalisation, and lack of reverse remodelling (OR 0.11; hard clinical composite HR 0.27). Upgrading to CRT is a Class IIa (strengthened by BUDAPEST-CRT) / Class I indication in guidelines.',
    incorrectOptionExplanations: {
      '0': 'In complete AV block, lowering the base pacing rate cannot restore intrinsic AV conduction and risks symptomatic bradycardia or pause-dependent torsades de pointes.',
      '1': 'A standard ICD without biventricular (or conduction system) pacing does not correct the RV-pacing-induced electrical dyssynchrony driving his cardiomyopathy.',
      '2': 'BUDAPEST-CRT specifically proved that symptomatic HFrEF patients with high RV pacing burden and wide paced QRS derive major reverse remodelling and clinical event reductions from CRT upgrade.',
      '3': 'Ivabradine only acts on the sinoatrial node If channel in sinus rhythm with resting HR ≥70 bpm and has no role in resolving pacing-induced dyssynchrony.',
    },
    pathophysiology:
      'RV apical pacing bypasses the His–Purkinje network, causing slow cell-to-cell activation from right to left (LBBB-like delay), early septal contraction against a relaxed lateral wall, late lateral wall contraction against an already-stiffening septum, increased wall stress, and progressive eccentric LV remodelling.',
    clinicalReasoning:
      'The drop in LVEF from 58% to 31% with normal coronaries, 98% RV pacing, and a 176 ms paced QRS is diagnostic of pacing-induced cardiomyopathy. Restoring biventricular synchrony via CRT upgrade (or physiological conduction system pacing where appropriate) reverses remodelling and lowers mortality and heart failure hospitalisations.',
    clinicalManagementImplications:
      'Discuss CRT-D versus CRT-P based on patient age, comorbidities, and life expectancy; verify venous patency (venography) prior to upgrade; and maintain quadruple GDMT post-upgrade.',
    examinationPearl:
      'BUDAPEST-CRT proved that upgrading high-RV-pacing (>20%) HFrEF patients with wide paced QRS (≥150 ms) to CRT delivers one of the largest effect sizes in device cardiology.',
    commonExaminationTrap:
      'Assuming CRT is restricted to native intrinsic LBBB and overlooking RV pacing-induced cardiomyopathy as a highly reversible indication for CRT upgrade.',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'hrs-2023-physiologic-pacing', recommendationClass: 'Class I', levelOfEvidence: 'Level B-R' },
    ],
    trialIds: ['trial-budapest-crt', 'trial-block-hf'],
    relatedModuleLinks: ['ecg', 'trials', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0071',
    batchId: 'phase-7a-batch-02',
    title: 'Exertional syncope in an older patient with bifascicular block',
    category: 'Electrophysiology and cardiac devices',
    subcategory: 'Syncope risk stratification',
    learningObjective: 'Identify high-risk cardiac syncope features requiring inpatient telemetry and structural/electrophysiological evaluation under ESC Syncope Guidelines.',
    difficulty: 'Foundation',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 75,
    patientDemographics: '69-year-old man brought to the emergency department after collapsing while climbing stairs.',
    medicalHistory: 'Previous inferior myocardial infarction 5 years ago. No prodromal nausea, diaphoresis, or light-headedness prior to collapse. Witnessed brief loss of consciousness lasting 20 seconds with rapid full orientation.',
    clinicalExamination: 'Alert and oriented, HR 62 bpm regular, BP 134/78 mmHg supine and 130/76 mmHg standing, grade 2/6 ejection systolic murmur at base, no neurological deficit.',
    clinicalVignette:
      'A 69-year-old man with a history of prior inferior myocardial infarction collapses abruptly without prodrome while climbing a flight of stairs, sustaining a laceration to his forehead. He regains full consciousness within 20 seconds without post-ictal confusion. Orthostatic blood pressure is normal. His 12-lead ECG shows sinus rhythm at 62 bpm, inferior Q waves, PR interval 220 ms, right bundle branch block, and left anterior fascicular block (QRS 142 ms). High-sensitivity troponin is normal and unchanged at 1 hour. What is the most appropriate immediate disposition and diagnostic strategy?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm 62 bpm, inferior Q waves, PR 220 ms, RBBB + LAFB (QRS 142 ms)', abnormal: true },
      { label: 'Orthostatic vitals', value: 'Supine 134/78 mmHg; standing 130/76 mmHg (no orthostatic drop)' },
      { label: 'Serial hs-cTnI', value: '8 ng/L -> 9 ng/L (normal, non-rising)' },
    ],
    options: [
      'Admit for continuous inpatient ECG telemetry, urgent transthoracic echocardiography, and cardiology evaluation for arrhythmic syncope',
      'Discharge home with reassurance and advise increased oral fluid and salt intake for presumed vasovagal syncope',
      'Schedule an outpatient tilt-table test in 6 weeks as the primary diagnostic test',
      'Perform immediate carotid sinus massage in the emergency department and discharge if negative',
      'Initiate empirical oral levetiracetam for suspected first tonic-clonic seizure',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'This patient has multiple major high-risk features under the 2018 ESC Syncope Guidelines: syncope during exertion, absence of prodrome (causing facial trauma), structural heart disease (prior MI), and high-risk ECG conduction abnormalities (bifascicular block with first-degree AV block). He requires immediate hospital admission for continuous ECG monitoring, urgent echocardiography to assess LVEF and aortic stenosis, and targeted evaluation for paroxysmal complete AV block or scar-related ventricular tachycardia.',
    incorrectOptionExplanations: {
      '1': 'Absence of prodrome, exertional onset, prior MI, and bifascicular block strongly argue against benign reflex syncope; discharging him risks sudden cardiac death.',
      '2': 'Tilt-table testing evaluates reflex or orthostatic susceptibility and does not rule out lethal ventricular arrhythmia or intermittent His–Purkinje block.',
      '3': 'A negative carotid sinus massage never excludes ventricular tachycardia or paroxysmal infranodal AV block in a patient with prior MI and bifascicular block.',
      '4': 'Brief loss of consciousness during exertion with rapid full orientation and no post-ictal state points to cardiac syncope rather than epilepsy.',
    },
    pathophysiology:
      'In patients with prior myocardial infarction and bifascicular block (RBBB + LAFB), syncope frequently reflects either abrupt paroxysmal infranodal complete heart block (only one remaining fascicle) or scar-mediated re-entrant ventricular tachycardia.',
    clinicalReasoning:
      'The 2018 ESC Syncope Guidelines stratify emergency syncope into low-risk (reflex/situational with clear prodrome and normal ECG/heart) versus high-risk (exertional/supine syncope, no prodrome, structural heart disease, abnormal ECG such as bifascicular block or Q waves). High-risk patients must be monitored in hospital and undergo echocardiography ± electrophysiological study (HV interval / VT stimulation) or implantable loop recorder.',
    clinicalManagementImplications:
      'Admit to a monitored cardiac bed, perform urgent transthoracic echo (evaluating LVEF for ICD candidacy and excluding severe AS), and consider EP study (HV ≥70 ms indicates permanent pacing; inducible VT / LVEF ≤35% directs ICD).',
    examinationPearl:
      'Exertional syncope, syncope while supine, absence of prodrome, structural heart disease, and bifascicular block are red-flag ESC high-risk syncope criteria requiring inpatient monitoring.',
    commonExaminationTrap:
      'Misattributing unheralded exertional collapse to vasovagal syncope or ordering a tilt-table test in a patient with structural heart disease and bifascicular block.',
    guidelineIds: [
      { id: 'esc-2018-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-hrs-2017-syncope', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['ecg', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0072',
    batchId: 'phase-7a-batch-02',
    title: 'Low-gradient calcific aortic stenosis with reduced left ventricular ejection fraction',
    category: 'Valvular heart disease',
    subcategory: 'Classical low-flow, low-gradient aortic stenosis',
    learningObjective: 'Interpret low-dose dobutamine stress echocardiography to distinguish true-severe from pseudo-severe low-flow low-gradient aortic stenosis.',
    difficulty: 'Advanced',
    questionType: 'Echocardiography interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '76-year-old man with NYHA Class III dyspnoea and exertional light-headedness.',
    medicalHistory: 'Prior anterior myocardial infarction 6 years ago; hypertension and dyslipidaemia. On maximally tolerated heart failure therapy.',
    clinicalExamination: 'BP 112/70 mmHg, HR 74 bpm regular, muted soft aortic ejection murmur radiating to the right clavicle, S3 gallop, mild bibasal crackles.',
    clinicalVignette:
      'A 76-year-old man with NYHA Class III heart failure undergoes transthoracic echocardiography showing LVEF 32%, stroke volume index 28 mL/m², heavily calcified aortic valve leaflets, aortic valve area (AVA) 0.78 cm², peak velocity 3.1 m/s, and mean transaortic gradient 26 mmHg. A low-dose dobutamine stress echocardiogram (up to 20 µg/kg/min) is performed: stroke volume increases by 28% (to 36 mL/m²), mean gradient rises to 44 mmHg, peak velocity rises to 4.2 m/s, and calculated AVA remains 0.82 cm². What is the diagnosis and most appropriate next step?',
    investigations: [
      { label: 'Resting TTE', value: 'LVEF 32%, SVi 28 mL/m², AVA 0.78 cm², Vmax 3.1 m/s, mean gradient 26 mmHg', abnormal: true },
      { label: 'Low-dose dobutamine stress echo', value: 'SV increases +28%; mean gradient rises to 44 mmHg; Vmax 4.2 m/s; AVA 0.82 cm²', abnormal: true },
    ],
    options: [
      'Pseudo-severe aortic stenosis; defer valve intervention and intensify heart failure pharmacotherapy only',
      'True-severe classical low-flow, low-gradient aortic stenosis with contractile reserve; refer to the Heart Team for aortic valve intervention (TAVI or SAVR)',
      'Moderate aortic stenosis with severe primary cardiomyopathy; proceed directly to cardiac transplantation listing',
      'Indeterminate study lacking flow reserve; administer high-dose dobutamine (40 µg/kg/min) with atropine',
      'Severe paradoxical low-flow aortic stenosis; initiate intravenous sodium nitroprusside',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Stroke volume increased by ≥20% (+28%), confirming preserved flow (contractile) reserve. Under augmented transvalvular flow, mean gradient crossed ≥40 mmHg (44 mmHg) while calculated AVA remained ≤1.0 cm² (0.82 cm²), establishing true-severe classical low-flow, low-gradient aortic stenosis. Under both the 2025 ESC/EACTS and 2020 ACC/AHA VHD guidelines, symptomatic true-severe classical LFLG-AS with contractile reserve carries a Class I indication for aortic valve intervention (TAVI or SAVR via Heart Team).',
    incorrectOptionExplanations: {
      '0': 'In pseudo-severe AS, increased flow forces pliable leaflets wider open so AVA increases to >1.0 cm² while mean gradient remains <40 mmHg — the opposite of what occurred here.',
      '2': 'True-severe AS is the primary haemodynamic afterload burden exacerbating LV systolic failure; relieving the valvular obstruction frequently restores LVEF and improves survival.',
      '3': 'Flow reserve IS present (stroke volume rose 28%, exceeding the 20% threshold), and high-dose dobutamine (40 µg/kg/min) with atropine is unsafe and never used in severe AS.',
      '4': 'Paradoxical low-flow, low-gradient AS occurs in patients with PRESERVED LVEF (≥50%) and small hypertrophied ventricles, whereas this patient has reduced LVEF (32%, classical LFLG-AS).',
    },
    pathophysiology:
      'Because transvalvular pressure gradient varies with the square of transvalvular flow (ΔP ∝ Q²), reduced stroke volume in systolic heart failure lowers the resting aortic gradient below 40 mmHg even when the anatomical orifice is critically stenotic (<1.0 cm²).',
    clinicalReasoning:
      'Low-dose dobutamine stress echocardiography (5 to 20 µg/kg/min) separates true-severe AS (gradient ≥40 mmHg, AVA stays ≤1.0 cm²) from pseudo-severe AS (AVA opens >1.0 cm², gradient stays <40 mmHg) and assesses contractile reserve (ΔSV ≥20%). When contractile reserve is absent, non-contrast cardiac CT aortic valve calcium scoring (men ≥2,000 AU, women ≥1,200 AU) confirms anatomical severity.',
    clinicalManagementImplications:
      'Discuss in the multidisciplinary Heart Team; assess coronary anatomy and iliofemoral access (TAVI is often favoured in older patients or those with prior MI/higher surgical risk, while SAVR is an option in lower-risk younger candidates).',
    examinationPearl:
      'On low-dose dobutamine stress echo in classical LFLG-AS: ΔSV ≥20% = contractile reserve present; mean gradient ≥40 mmHg + AVA ≤1.0 cm² = true-severe AS (Class I for valve intervention).',
    commonExaminationTrap:
      'Using high-dose dobutamine ischaemia protocols (>20 µg/kg/min) in severe aortic stenosis, or forgetting cardiac CT calcium scoring when flow reserve is absent.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-eacvi-2017-aortic-stenosis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'ase-2020-stress-echo', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0073',
    batchId: 'phase-7a-batch-02',
    title: 'Asymptomatic flail posterior mitral leaflet with progressive left ventricular dilatation',
    category: 'Valvular heart disease',
    subcategory: 'Primary degenerative mitral regurgitation',
    learningObjective: 'Apply guideline-mandated asymptomatic surgical repair thresholds in severe primary degenerative mitral regurgitation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '58-year-old physically active man attending annual valve surveillance clinic.',
    medicalHistory: 'Known P2 posterior mitral leaflet prolapse followed for 4 years. Completely asymptomatic; cycles 30 km weekly without dyspnoea. No hypertension or coronary artery disease.',
    clinicalExamination: 'Pulse 66 bpm regular, BP 122/72 mmHg, loud apical pansystolic murmur radiating to the axilla, laterally displaced hyperdynamic apex beat, clear lungs.',
    clinicalVignette:
      'A 58-year-old asymptomatic man with degenerative mitral valve disease undergoes surveillance transthoracic echocardiography. Compared with 12 months ago, his P2 scallop now shows a flail segment with severe anteriorly directed mitral regurgitation (EROA 0.52 cm², regurgitant volume 74 mL, systolic pulmonary vein flow reversal). His LVEF has declined from 68% to 59%, LV end-systolic diameter (LVESD) has increased from 36 mm to 42 mm, left atrial volume index is 48 mL/m², resting systolic pulmonary artery pressure is 36 mmHg, and he remains in sinus rhythm. Surgical risk is low (EuroSCORE II 0.9%) at a high-volume valve centre with >95% predicted repair durability. What is the most appropriate recommendation?',
    investigations: [
      { label: 'Mitral valve anatomy', value: 'Flail P2 posterior scallop; severe eccentric MR (EROA 0.52 cm², RVol 74 mL)', abnormal: true },
      { label: 'LV dimensions & function', value: 'LVEF 59% (down from 68%), LVESD 42 mm (up from 36 mm)', abnormal: true },
      { label: 'Rhythm & pulmonary pressure', value: 'Sinus rhythm; estimated resting PASP 36 mmHg; LAVI 48 mL/m²' },
    ],
    options: [
      'Watchful waiting with repeat echocardiography in 12 months because LVEF remains above 50% and he has no symptoms',
      'Initiate enalapril and carvedilol to delay surgery until NYHA Class II dyspnoea develops',
      'Refer for early surgical mitral valve repair now as both LVEF ≤60% and LVESD ≥40 mm meet Class I surgical triggers',
      'Proceed with transcatheter edge-to-edge repair (M-TEER) as first-line therapy over surgical repair',
      'Schedule mechanical mitral valve replacement rather than repair to prevent future recurrence',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In severe primary (degenerative) mitral regurgitation, ejection fraction is artificially elevated by unloading into the low-pressure left atrium; therefore, an LVEF ≤60% or LVESD ≥40 mm already signals incipient LV systolic dysfunction and constitutes a Class I indication for surgery even in completely asymptomatic patients. Isolated P2 flail in a low-risk 58-year-old at an experienced centre should undergo durable surgical mitral valve repair.',
    incorrectOptionExplanations: {
      '0': 'Waiting until LVEF drops below 50% or symptoms emerge in primary MR results in irreversible myocardial dysfunction and worse long-term postoperative survival.',
      '1': 'Vasodilator and beta-blocker therapy have no proven benefit in delaying disease progression or surgery in normotensive primary degenerative MR.',
      '3': 'Transcatheter edge-to-edge repair (M-TEER) in primary MR is reserved for symptomatic patients at high or prohibitive surgical risk, not low-risk surgical repair candidates.',
      '4': 'Surgical mitral valve repair preserves the subvalvular apparatus, yields superior long-term survival, and avoids lifelong mechanical valve anticoagulation compared with valve replacement.',
    },
    pathophysiology:
      'Chronic volume overload in primary MR initially maintains high-normal LVEF (65–70%) through reduced systolic afterload via the left atrium; a fall in LVEF to ≤60% or rise in LVESD to ≥40 mm reflects exhausted preload reserve and early intrinsic contractile impairment.',
    clinicalReasoning:
      'Both ESC/EACTS (2025) and ACC/AHA (2020) guidelines establish LVEF ≤60% or LVESD ≥40 mm as Class I triggers for surgical repair in asymptomatic severe primary MR. Additional Class IIa triggers include new-onset AF, resting PASP >50 mmHg, or durable low-risk repair with flail leaflet / marked LA dilatation (LAVI ≥60 mL/m²).',
    clinicalManagementImplications:
      'Refer to an experienced heart valve centre for surgical mitral valve repair (triangular/quadrangular resection or neochordae + annuloplasty ring) with pre-operative transoesophageal echo mapping and coronary angiography.',
    examinationPearl:
      'For asymptomatic severe PRIMARY MR, remember the "60 / 40 / 50" rule: LVEF ≤60% or LVESD ≥40 mm = Class I surgery; resting PASP >50 mmHg or new AF = Class IIa surgery.',
    commonExaminationTrap:
      'Applying the 50% LVEF threshold used for aortic regurgitation/stenosis instead of the 60% LVEF threshold required for severe primary mitral regurgitation.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B-NR' },
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    relatedModuleLinks: ['echo', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0074',
    batchId: 'phase-7a-batch-02',
    title: 'Severe chronic bicuspid aortic regurgitation with progressive left ventricular enlargement',
    category: 'Valvular heart disease',
    subcategory: 'Chronic aortic regurgitation',
    learningObjective: 'Identify LV dimension and ejection fraction thresholds for surgery in asymptomatic severe chronic aortic regurgitation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '52-year-old woman (BSA 1.62 m²) followed in the valve clinic.',
    medicalHistory: 'Congenital bicuspid aortic valve with chronic aortic regurgitation. Completely asymptomatic; normal exercise tolerance on treadmill testing (11 METs).',
    clinicalExamination: 'BP 146/52 mmHg (wide pulse pressure), collapsing radial pulse, early diastolic decrescendo murmur along the left sternal border, displaced hyperdynamic apex.',
    clinicalVignette:
      'A 52-year-old asymptomatic woman (body surface area 1.62 m²) with a bicuspid aortic valve and chronic severe aortic regurgitation (vena contracta 7 mm, holodiastolic flow reversal in the descending thoracic aorta, regurgitant fraction 56%) undergoes serial echocardiography. Her LVEF is 54%, LV end-diastolic diameter is 64 mm, and LV end-systolic diameter (LVESD) has progressed to 44 mm (indexed LVESD 27.2 mm/m²). Her ascending aorta measures 41 mm on cardiac CT. She has low surgical risk. What is the most appropriate management?',
    investigations: [
      { label: 'AR severity', value: 'Vena contracta 7 mm; regurgitant fraction 56%; holodiastolic descending aortic flow reversal', abnormal: true },
      { label: 'LV size & systolic function', value: 'LVEF 54%; LVEDD 64 mm; LVESD 44 mm (indexed LVESD 27.2 mm/m²)', abnormal: true },
      { label: 'Aortic dimensions (CT)', value: 'Aortic root 38 mm; tubular ascending aorta 41 mm' },
    ],
    options: [
      'Continue annual surveillance because absolute LVESD is under 50 mm and LVEF is above 50%',
      'Initiate nifedipine to shrink the left ventricle and avoid surgery permanently',
      'Perform transcatheter aortic valve implantation (TAVI) as first-line therapy for pure bicuspid AR',
      'Refer for surgical aortic valve intervention (repair or replacement) because indexed LVESD exceeds 25 mm/m²',
      'Schedule urgent Bentall aortic root replacement because the ascending aorta measures 41 mm',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In severe chronic aortic regurgitation, indexing LVESD to body surface area is essential in smaller-stature patients (especially women). Although absolute LVESD is 44 mm (<50 mm) and LVEF is 54% (>50%), her indexed LVESD is 27.2 mm/m² (>25 mm/m²), which is a Class I surgical indication under ESC/EACTS VHD guidelines (with lower indexed thresholds of >20–22 mm/m² even considered in low-risk progressive disease) to prevent irreversible LV decompensation.',
    incorrectOptionExplanations: {
      '0': 'Relying solely on an unindexed 50 mm LVESD threshold under-treats smaller adults (BSA 1.62 m²), exposing them to excess postoperative LV dysfunction and mortality.',
      '1': 'Vasodilators (e.g., dihydropyridine CCBs or ACE inhibitors) treat concomitant hypertension or non-surgical candidates but do NOT replace surgery once LV remodelling thresholds are crossed.',
      '2': 'Surgical aortic valve intervention is standard of care in low-risk 52-year-old patients with pure non-calcified bicuspid AR; standard TAVI valves have high migration/paravalvular leak risk in pure AR.',
      '4': 'An ascending aorta of 41 mm does not meet the threshold for aortic replacement (≥55 mm standalone, or ≥50 mm with risk factors, or ≥45 mm when undergoing concomitant AVR for bicuspid valve).',
    },
    pathophysiology:
      'Chronic severe AR imposes combined volume and pressure overload on the left ventricle, causing eccentric hypertrophy and chamber dilatation; failure to index LVESD to BSA misses advanced remodelling in smaller patients.',
    clinicalReasoning:
      'Surgical triggers for asymptomatic severe AR include LVEF ≤50% (ESC) / ≤55% (ACC/AHA), absolute LVESD >50 mm, or indexed LVESD >25 mm/m² (Class I in ESC/EACTS, with growing data supporting >20–22 mm/m² in low-risk patients). At 27.2 mm/m², she clearly requires surgical referral now.',
    clinicalManagementImplications:
      'Refer to a heart valve centre experienced in bicuspid valve surgery (assess feasibility of valve repair vs mechanical/bioprosthetic AVR); concomitant ascending aortic replacement is not indicated at 41 mm unless rapid growth or connective tissue disorder is present.',
    examinationPearl:
      'Always index LVESD to BSA in chronic severe AR! An indexed LVESD >25 mm/m² is a Class I surgical trigger even when absolute LVESD is <50 mm and LVEF is >50%.',
    commonExaminationTrap:
      'Missing the surgical threshold in a small-BSA woman because unindexed LVESD (44 mm) appears safely below 50 mm.',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2020-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B-NR' },
    ],
    relatedModuleLinks: ['echo', 'ct', 'guidelines'],
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-0075',
    batchId: 'phase-7a-batch-02',
    title: 'Symptomatic torrential secondary tricuspid regurgitation despite diuretic escalation',
    category: 'Valvular heart disease',
    subcategory: 'Tricuspid regurgitation and T-TEER',
    learningObjective: 'Evaluate TRILUMINATE Pivotal trial outcomes and anatomical/haemodynamic candidacy for transcatheter tricuspid edge-to-edge repair.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    patientDemographics: '79-year-old woman with persistent peripheral oedema and exertional fatigue.',
    medicalHistory: 'Long-standing atrial fibrillation, preserved LVEF (58%), and severe atrial functional tricuspid regurgitation. On furosemide 80 mg twice daily and spironolactone 50 mg daily with persistent NYHA Class III symptoms and poor quality of life (KCCQ score 44).',
    clinicalExamination: 'Pulse 76 bpm irregularly irregular, BP 118/70 mmHg, prominent V waves in the jugular venous pulse, pulsatile hepatomegaly, pitting oedema to knees.',
    clinicalVignette:
      'A 79-year-old woman with long-standing atrial fibrillation and preserved LVEF (58%) has symptomatic severe secondary tricuspid regurgitation (vena contracta 11 mm, EROA 0.68 cm², central coaptation gap 5 mm, no pacemaker lead across the valve) despite optimised diuretic therapy. Right heart catheterisation shows mean pulmonary artery pressure 24 mmHg, PAWP 13 mmHg, and pulmonary vascular resistance 1.8 WU. Right ventricular systolic function is mildly reduced (TAPSE 16 mm). Surgical risk for isolated tricuspid surgery is high (TRI-SCORE 7). The Heart Team evaluates transcatheter tricuspid edge-to-edge repair (T-TEER). Which statement most accurately reflects the TRILUMINATE Pivotal randomised trial evidence?',
    investigations: [
      { label: 'Transthoracic/TOE echo', value: 'Severe secondary TR (EROA 0.68 cm²), coaptation gap 5 mm, LVEF 58%, TAPSE 16 mm', abnormal: true },
      { label: 'Right heart catheterisation', value: 'mPAP 24 mmHg, PAWP 13 mmHg, PVR 1.8 WU (no severe precapillary PH)' },
      { label: 'Surgical risk score', value: 'TRI-SCORE 7 (high surgical risk); KCCQ overall summary score 44', abnormal: true },
    ],
    options: [
      'T-TEER reduced 1-year all-cause mortality by 45% compared with medical therapy in TRILUMINATE Pivotal',
      'T-TEER is contraindicated in atrial functional TR and only studied in primary leaflet flail',
      'Severe precapillary pulmonary hypertension (PVR >5 WU) is the ideal haemodynamic profile for T-TEER',
      'Isolated surgical tricuspid valve replacement carries lower perioperative mortality than T-TEER in TRI-SCORE ≥6 patients',
      'T-TEER met its hierarchical primary endpoint driven predominantly by substantial improvements in quality of life (KCCQ) correlated with TR reduction, without a statistically significant reduction in 1-year mortality or HF hospitalisation',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'In the TRILUMINATE Pivotal randomised trial (n=350), T-TEER with TriClip was safe (98.3% 30-day freedom from major adverse events) and achieved a significant win ratio (1.48) on its hierarchical primary endpoint, driven overwhelmingly by meaningful improvements in Kansas City Cardiomyopathy Questionnaire (KCCQ) quality-of-life scores directly proportional to the degree of TR reduction, while 1-year all-cause mortality and heart failure hospitalisation rates did not differ significantly between T-TEER and medical therapy.',
    incorrectOptionExplanations: {
      '0': 'TRILUMINATE Pivotal did NOT show a statistically significant reduction in 1-year all-cause mortality or heart failure hospitalisations; the primary endpoint win was driven by KCCQ quality-of-life gains.',
      '1': 'Atrial and ventricular secondary (functional) TR accounted for >90% of patients enrolled in TRILUMINATE Pivotal.',
      '2': 'Severe precapillary pulmonary hypertension (elevated PVR >5 WU) is a major contraindication/exclusion because abruptly eliminating the RV "pop-off" valve risks acute right ventricular failure.',
      '3': 'Isolated tricuspid surgery in high TRI-SCORE patients carries substantial perioperative mortality (often 8–15%+), whereas T-TEER demonstrates very low procedural mortality (<2%).',
    },
    pathophysiology:
      'Chronic atrial fibrillation dilates the right atrium and tricuspid annulus, producing malcoaptation and systemic venous congestion; reducing the regurgitant orifice with T-TEER improves forward cardiac output and relieves hepatic/venous congestion, provided RV contractility is adequate and PVR is not severely elevated.',
    clinicalReasoning:
      'This patient has ideal anatomical (coaptation gap ≤7 mm, no interfering CIED lead) and haemodynamic (low PVR 1.8 WU, preserved/mildly reduced RV function) candidacy for T-TEER after diuretic optimisation. Accurate patient counselling must convey that T-TEER reliably reduces TR and improves symptoms and quality of life with high procedural safety, while survival benefit remains unproven in randomised data to date.',
    clinicalManagementImplications:
      'Optimise volume status pre-procedure to shrink the annular gap, confirm leaflet grasping anatomy on 3D TOE, and set realistic shared-decision expectations focused on symptom and quality-of-life improvement.',
    examinationPearl:
      'TRILUMINATE Pivotal: safe procedure + significant TR reduction + major KCCQ quality-of-life win (win ratio 1.48), but NO significant 1-year mortality or HF hospitalisation reduction.',
    commonExaminationTrap:
      'Conflating COAPT (mitral TEER showing mortality reduction in disproportionate secondary MR) with TRILUMINATE Pivotal (tricuspid TEER showing quality-of-life benefit without 1-year mortality benefit).',
    guidelineIds: [
      { id: 'esc-eacts-2025-vhd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
      { id: 'ase-2017-native-regurgitation', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['trial-triluminate'],
    relatedModuleLinks: ['echo', 'trials', 'haemodynamics'],
  }),
];
