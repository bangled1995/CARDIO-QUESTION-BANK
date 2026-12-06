import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 08 (15 questions: ECG-EXP-106 to ECG-EXP-120)
 * Cases covered: ECG_009 (3 questions -> 12/12) & ECG_010 (12 questions -> 12/12)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 */
export const ECG_EXPANSION_BATCH_08: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-106',
    caseKey: 'ECG_009',
    ecgDomain: 'measurement',
    title: 'LBBB-Like Wide-Complex Tachycardia — Josephson Sign, Kindwall V1 Criteria & R-to-S Nadir >100 ms',
    scenarioBody:
      'A 68-year-old man with non-ischaemic cardiomyopathy presents with a regular LBBB-morphology wide-complex tachycardia (predominantly negative QRS in V1; compare linked ECG_009). Applying Brugada Step 2 and Kindwall LBBB-VT criteria to leads V1–V2 and V6, which specific quantitative measurement confirms **VENTRICULAR TACHYCARDIA** over SVT with LBBB aberrancy?',
    patientDemographics: '68-year-old male with LBBB-morphology wide-complex tachycardia',
    medicalHistory: 'Non-ischaemic DCM (LVEF 36%), frequent baseline PVCs.',
    clinicalExamination: 'BP 106/68 mmHg, HR 162 bpm regular.',
    investigations: [
      { parameter: 'Lead V1–V2 initial r width & RS interval', siValue: 'Initial r width 48 ms (>30 ms); QRS onset to S nadir = 115 ms (>70 ms in V1–V2 / >100 ms in any precordial lead); notching on S downstroke (Josephson sign)', flag: 'Critical' },
    ],
    options: [
      'Narrow initial r wave <20 ms in V1 with sharp smooth S downstroke and R-to-S nadir 45 ms',
      'Tall monophasic R wave in V6 with zero Q wave in V6 and R-to-S nadir 50 ms in V2',
      'Normal PR interval of 150 ms preceding every wide beat',
      'In leads V1–V2: initial r wave >30 ms, QRS onset to S-wave nadir >60–70 ms (>100 ms in any precordial lead — Brugada Step 2!), slurring/notching on the S-wave downstroke (Josephson sign), OR any Q wave (qR/QS) in lead V6',
      'QRS duration strictly <115 ms in all 12 leads',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In SVT with LBBB aberrancy, the right bundle activates the RV septum rapidly via Purkinje fibres, creating a VERY NARROW initial r (<30 ms) and crisp rapid smooth S downstroke in V1–V2 (onset-to-S-nadir <60 ms) and NO Q wave in V6. In LBBB-morphology **VT**, slow initial myocardial spread yields the Kindwall & Brugada criteria: (1) Initial r >30 ms in V1/V2, (2) QRS onset to S nadir >60–70 ms in V1–V2 (or RS >100 ms in ANY precordial lead — Brugada Step 2!), (3) Notching on the S downstroke in V1–V2 (**Josephson sign**), or (4) ANY Q wave in V6!',
    incorrectOptionExplanations: {
      '0': 'Narrow initial r <20 ms + smooth fast S downstroke (<60 ms) in V1–V2 favours LBBB aberrancy, not VT.',
      '1': 'Absence of Q wave in V6 + fast R-to-S nadir (50 ms) favours LBBB aberrancy.',
      '2': 'Regular WCT at 162 bpm with AV dissociation lacks a normal 150 ms sinus PR.',
      '3': 'Correct: initial r >30 ms, onset-to-S-nadir >60–70 ms (or RS >100 ms anywhere), Josephson notch on S downstroke, or any Q wave in V6 all diagnose LBBB-morphology VT!',
      '4': 'QRS <115 ms is narrow-complex tachycardia, not WCT.',
    },
    pathophysiology:
      'Myocardial cell-to-cell activation from an RV or septal VT focus delays both the initial r duration (>30 ms) and time to S-wave nadir (>60–70 ms in V1–V2, >100 ms globally), producing a characteristic slurred downstroke notch (Josephson sign).',
    clinicalManagementImplications:
      'Identify LBBB-morphology VT immediately using RS >100 ms and Kindwall V1–V2/V6 rules, and manage with synchronised cardioversion or IV procainamide/amiodarone.',
    examinationPearl:
      'Kindwall LBBB-VT 4 Rules (in V1/V2 & V6): (1) r >30 ms in V1–V2, (2) Onset-to-S nadir >60–70 ms in V1–V2 (Brugada RS >100 ms globally!), (3) Notch on S downstroke (Josephson sign), (4) ANY Q wave in V6!',
    commonExaminationTrap:
      'Assuming a classic LBBB appearance in V1 automatically means "SVT with LBBB" without measuring the onset-to-S nadir or inspecting V6 for a Q wave.',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Brugada and Kindwall criteria for LBBB-morphology VT' }],
    structuredOverrides: {
      qrsMorphology: 'V1–V2 r >30 ms, onset-to-S nadir 115 ms, Josephson S-downstroke notch = LBBB-morphology VT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-107',
    caseKey: 'ECG_009',
    ecgDomain: 'diagnosis',
    title: 'Ventricular Ectopy & Conduction Delay in Chagas Cardiomyopathy — Classic Geographic ECG Signature',
    scenarioBody:
      'A 56-year-old man who grew up in rural Bolivia presents with palpitations, presyncope, and mild exertional dyspnoea. His 12-lead ECG reveals COMPLETE right bundle branch block, left anterior fascicular block (axis −60°), and frequent polymorphic PVCs / NSVT (compare linked ECG_009: ventricular ectopy with RBBB conduction delay). Echocardiography shows an apical left ventricular aneurysm with normal epicardial coronary arteries on angiography. What is the single most likely diagnosis?',
    patientDemographics: '56-year-old male originally from rural Bolivia with RBBB + LAFB + PVCs + apical aneurysm',
    medicalHistory: 'Childhood in rural South America; unobstructed epicardial coronaries.',
    clinicalExamination: 'BP 116/72 mmHg, HR 62 bpm with frequent PVCs.',
    investigations: [
      { parameter: 'ECG pattern', siValue: 'CRBBB + LAFB + polymorphic PVCs/NSVT', flag: 'Critical' },
      { parameter: 'Echocardiography & Angiogram', siValue: 'LV apical aneurysm; unobstructed epicardial coronary arteries', flag: 'Critical' },
    ],
    options: [
      'Takotsubo stress cardiomyopathy',
      'Hypertrophic obstructive cardiomyopathy',
      'Arrhythmogenic right ventricular cardiomyopathy',
      'Brugada syndrome',
      'Chronic Chagas cardiomyopathy (Trypanosoma cruzi) — classically manifesting with RBBB + LAFB, frequent ventricular ectopy/VT, and a non-ischaemic LV apical ("finger-like") aneurysm',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Chronic Chagas cardiomyopathy (caused by *Trypanosoma cruzi*, endemic in Latin America) has one of the most iconic ECG-echocardiographic signatures in global cardiology: **Complete RBBB + Left Anterior Fascicular Block (LAFB)** + frequent polymorphic PVCs / VT + **LV apical aneurysm** (and inferolateral scar) with **unobstructed coronary arteries**! Diagnosis is confirmed via two distinct positive *T. cruzi* serological assays (IgG ELISA + IFA/chemiluminescence).',
    incorrectOptionExplanations: {
      '0': 'Takotsubo is acute and transient with diffuse deep TWI + long QTc, not chronic RBBB + LAFB + focal chronic apical aneurysm.',
      '1': 'HCM presents with asymmetric septal/apical wall thickening and massive LVH voltages, not RBBB + LAFB + thin apical aneurysm.',
      '2': 'ARVC primarily affects the RV (LBBB VT + V1–V3 TWI) rather than RBBB + LAFB + LV apical aneurysm.',
      '3': 'Brugada shows coved V1–V2 ST elevation with a structurally normal heart.',
      '4': 'Correct: rural Latin America + RBBB + LAFB + frequent PVCs/VT + LV apical aneurysm with normal coronaries = classic Chronic Chagas Cardiomyopathy.',
    },
    pathophysiology:
      'Chronic parasite-driven myocarditis and microvascular fibrosis selectively damage the right bundle branch, left anterior fascicle, and LV apex/inferolateral wall, producing bifascicular block and re-entrant epicardial/endocardial VT.',
    clinicalManagementImplications:
      'Confirm with two different *T. cruzi* IgG serologies, initiate HF GDMT, anticoagulate if apical thrombus/embolic risk, evaluate for ICD/epicardial-endocardial VT ablation (note: antiparasitic benznidazole did NOT reduce progression in established cardiomyopathy in the BENEFIT trial!).',
    examinationPearl:
      'Latin America + RBBB + LAFB + Polymorphic PVCs/VT + LV Apical Aneurysm with Normal Coronaries = Chronic Chagas Cardiomyopathy! (Note: BENEFIT trial showed benznidazole does NOT halt established Chagas cardiomyopathy.)',
    commonExaminationTrap:
      'Assuming every LV apical aneurysm with ventricular arrhythmias must be caused by prior LAD myocardial infarction.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'Chagas cardiomyopathy conduction and arrhythmic phenotype' },
      { id: 'esc-2022-va-scd', section: 'Ventricular arrhythmias in Chagas disease' },
    ],
    structuredOverrides: {
      finalInterpretation: 'RBBB + LAFB + frequent PVCs + non-ischaemic LV apical aneurysm in Latin American patient = Chronic Chagas Cardiomyopathy.',
    },
    categoryOverride: 'Cardiomyopathies',
    subcategoryOverride: 'Chagas Cardiomyopathy ECG & Arrhythmic Phenotype',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-108',
    caseKey: 'ECG_009',
    ecgDomain: 'management',
    title: 'ICD Lead/Device Choice & Catheter Ablation for Electrical Storm in Structural Heart Disease',
    scenarioBody:
      'A 67-year-old man with ischaemic cardiomyopathy (LVEF 30%) and a dual-chamber ICD presents with 4 appropriate ICD shocks within 12 hours for recurrent monomorphic VT at 172 bpm (compare linked ECG_009 ventricular ectopy/arrhythmia substrate). Serum K+ is 4.4 mmol/L and coronary ischaemia has been ruled out. According to the 2022 ESC VA/SCD Guidelines, what defines "electrical storm" and what is the Class I acute and definitive management?',
    patientDemographics: '67-year-old male with 4 appropriate ICD shocks in 12 hours (electrical storm)',
    medicalHistory: 'Ischaemic cardiomyopathy (LVEF 30%), dual-chamber ICD, on bisoprolol 5 mg and amiodarone.',
    clinicalExamination: 'BP 112/70 mmHg between episodes, severely anxious and distressed after shocks.',
    investigations: [
      { parameter: 'ICD interrogation', siValue: '4 distinct monomorphic VT episodes (172 bpm) terminated by shocks in 12 h', flag: 'Critical' },
    ],
    options: [
      'Electrical storm requires >=10 shocks in 1 hour; reprogramme the ICD OFF permanently and discharge home',
      'Electrical storm is defined as >=3 separate sustained VT/VF episodes within 24 hours (each separated by >=5 min); acute management includes mild-to-deep sedation (reducing sympathetic surge), non-selective beta-blocker (propranolol preferred over metoprolol!) + IV amiodarone, reprogramming ICD to favour painless ATP / longer detection, and Class I urgent catheter ablation for recurrent scar-related monomorphic VT storm refractory to AADs',
      'Administer IV dobutamine infusion to overdrive the ventricles',
      'Switch propranolol to oral flecainide immediately',
      'Replace the ICD generator immediately without treating the VT substrate',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Electrical storm is formally defined as **>=3 separate episodes of sustained VT/VF within 24 hours** (separated by >=5 minutes) requiring intervention. Per the 2022 ESC VA/SCD Guidelines, acute storm management centres on breaking the vicious adrenergic shock cycle: (1) Mild-to-deep sedation/anxiolysis (intubation/stellate ganglion block if refractory), (2) **Non-selective beta-blocker (propranolol** proved superior to metoprolol in RCT for storm!) + IV amiodarone (Class I), (3) Optimise ICD programming (ATP, longer detection), and (4) **Catheter ablation is Class I** recommended in patients with incessant VT or electrical storm due to scar-related monomorphic VT refractory to antiarrhythmic drugs!',
    incorrectOptionExplanations: {
      '0': 'Storm threshold is >=3 episodes in 24 h (not 10 in 1 h), and permanently disabling an ICD without treating VT is fatal.',
      '1': 'Correct: >=3 VT/VF episodes in 24 h = electrical storm -> sedation + propranolol (non-selective BB!) + IV amiodarone + ICD reprogramming + Class I catheter ablation!',
      '2': 'Beta-agonists like dobutamine fuel catecholamine-driven VT storm.',
      '3': 'Flecainide is Class III Harm in ischaemic cardiomyopathy.',
      '4': 'Replacing the generator does nothing to stop myocardial scar re-entry.',
    },
    pathophysiology:
      'Painful ICD shocks trigger massive sympathetic catecholamine release, shortening refractoriness and perpetuating recurrent monomorphic VT around the myocardial scar border zone.',
    clinicalManagementImplications:
      'Give sedation + propranolol (non-selective beta-1/beta-2 blockade!) + IV amiodarone, consider left stellate ganglion block if refractory, and perform urgent Class I VT catheter ablation.',
    examinationPearl:
      'Electrical Storm = >=3 VT/VF episodes in 24 h! Board pearls (ESC 2022): (1) Sedation breaks the shock-adrenaline spiral, (2) PROPRANOLOL (non-selective BB) beats metoprolol!, (3) Catheter Ablation is Class I for refractory monomorphic VT storm!',
    commonExaminationTrap:
      'Treating electrical storm with metoprolol alone without sedation or forgetting that catheter ablation is Class I (and stellate ganglion block IIb) for refractory storm.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Electrical storm definition, propranolol, sedation, and Class I VT ablation' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Management of VT storm' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Sedation + propranolol + IV amiodarone + optimise ICD ATP programming + Class I VT catheter ablation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-109',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: 'First-Degree AV Block — Anatomical Site (AV Node vs His-Purkinje) Based on QRS Width',
    scenarioBody:
      'A 62-year-old asymptomatic man has a resting 12-lead ECG (linked ECG_010) showing sinus rhythm at 66 bpm, a fixed prolonged PR interval of 244 ms with 1:1 AV conduction, and a NARROW QRS complex (88 ms). Where is the conduction delay most commonly located when first-degree AV block is accompanied by a NARROW QRS complex (<120 ms), and what is his prognostic pacing need?',
    patientDemographics: '62-year-old asymptomatic male with isolated first-degree AV block (PR 244 ms)',
    medicalHistory: 'Hypertension on amlodipine; no syncope, presyncope, or exertional fatigue.',
    clinicalExamination: 'BP 128/76 mmHg, HR 66 bpm regular, normal heart sounds.',
    investigations: [
      { parameter: 'PR interval / QRS duration', siValue: 'PR 244 ms (fixed, 1:1) / QRS 88 ms (narrow)', flag: 'High' },
    ],
    options: [
      'Infranodal distal His-Purkinje system — mandates urgent permanent dual-chamber pacemaker implantation',
      'Atrial Bachmann bundle — mandates immediate catheter ablation',
      'Within the AV node itself (prolonged AH interval on His electrogram, normal HV interval) — benign prognosis in asymptomatic patients with PR <300 ms; permanent pacing is Class III (NOT indicated)',
      'Left posterior fascicle — requires implantable cardioverter-defibrillator',
      'Sinoatrial exit junction — requires atropine infusion',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'First-degree AV block (really AV conduction delay, PR >200 ms with 1:1 conduction) with a NARROW QRS (<120 ms) is located in the **AV node** (prolonged AH interval) in >85–90% of cases. In asymptomatic individuals with isolated first-degree AV block (PR 200–300 ms), prognosis is benign and permanent pacing is strictly **Class III (Not Recommended / Harm)** in both the 2021 ESC Pacing Guidelines and 2018 ACC/AHA/HRS Bradycardia Guidelines!',
    incorrectOptionExplanations: {
      '0': 'Infranodal (HV) delay is suspected primarily when first-degree AV block coexists with a WIDE QRS (bundle branch block), not a narrow 88 ms QRS; isolated asymptomatic 1st-degree AV block is Class III against pacing.',
      '1': 'Bachmann bundle delay widens the P wave (interatrial block), not isolated PR prolongation.',
      '2': 'Correct: narrow QRS + PR 244 ms = AV nodal delay (AH prolongation); asymptomatic isolated 1st-degree AV block is Class III against permanent pacing.',
      '3': 'Left posterior fascicular block alters frontal QRS axis (>+90°), not isolated PR prolongation.',
      '4': 'SA exit block causes dropped P waves, not prolonged PR intervals.',
    },
    pathophysiology:
      'Slowed L-type calcium-channel-dependent conduction through the compact AV node prolongs the AH interval (PR >200 ms) while preserving rapid synchronised ventricular depolarisation (narrow QRS).',
    clinicalManagementImplications:
      'Reassure the patient, review for reversible AV-nodal-slowing drugs or electrolyte abnormalities, and avoid unnecessary pacemaker implantation.',
    examinationPearl:
      'First-degree AV block + Narrow QRS = Almost always AV Nodal (AH delay) -> Benign! Isolated asymptomatic 1st-degree AV block = Class III (DO NOT pace!).',
    commonExaminationTrap:
      'Referring an asymptomatic patient with PR 240 ms and narrow QRS for permanent pacemaker implantation.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'First-degree AV block — Class III against pacing when asymptomatic' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Anatomical localisation and management of first-degree AV block' },
    ],
    structuredOverrides: {
      prInterval: 'Fixed prolonged PR (244 ms) with 1:1 conduction and narrow QRS = AV nodal conduction delay.',
      nextManagementStep: 'Reassure; permanent pacing is Class III (not indicated) in asymptomatic isolated first-degree AV block.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-110',
    caseKey: 'ECG_010',
    ecgDomain: 'management',
    title: 'Marked First-Degree AV Block ("Pseudo-Pacemaker Syndrome", PR >300 ms) — When Pacing IS Considered',
    scenarioBody:
      'A 66-year-old woman (off all AV-nodal-blocking drugs) presents with severe exertional dyspnoea, fatigue, and prominent neck fullness/pulsations. Her resting 12-lead ECG (compare linked ECG_010 first-degree AV block) shows sinus rhythm at 74 bpm with an EXTREME fixed PR interval of **360 ms** (1:1 AV conduction), such that each P wave falls immediately atop the preceding T wave. Echocardiography confirms diastolic mitral regurgitation and fusion of mitral E and A waves with normal LVEF (62%). According to the 2021 ESC Pacing and 2018 ACC/AHA/HRS Bradycardia Guidelines, what is this haemodynamic syndrome and pacing class?',
    patientDemographics: '66-year-old female with symptomatic marked first-degree AV block (PR 360 ms)',
    medicalHistory: 'Off all beta-blockers/CCBs/digoxin; disabling exertional fatigue and neck pulsations.',
    clinicalExamination: 'BP 118/72 mmHg, HR 74 bpm regular, cannon-like jugular A waves, normal lungs.',
    investigations: [
      { parameter: 'PR interval', siValue: '360 ms (>300 ms marked 1st-degree AV block)', flag: 'Critical' },
      { parameter: 'Transmitral Doppler', siValue: 'E/A wave fusion + presystolic diastolic mitral regurgitation', flag: 'High' },
    ],
    options: [
      'Permanent pacing remains strictly Class III contraindicated even with PR 360 ms and disabling symptoms',
      'Pseudo-pacemaker syndrome (AV dyssynchrony from marked first-degree AV block, PR >300 ms, causing atrial contraction against closed mitral/tricuspid valves and diastolic MR); permanent dual-chamber pacing (to restore physiological AV delay) carries a Class IIa recommendation when symptoms clearly correlate with PR >300 ms',
      'Initiate oral verapamil to shorten the PR interval',
      'Perform urgent mitral valve replacement for diastolic mitral regurgitation',
      'Single-chamber VVI pacemaker at 60 bpm is the preferred device',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'This is the ONE exception where isolated first-degree AV block DOES justify permanent pacing! When the PR interval exceeds **300 ms** (here 360 ms), the P wave occurs during ventricular systole/early diastole — causing atrial contraction against closed AV valves, cannon A waves, elevated left atrial pressure, truncated LV filling (E/A fusion), and **diastolic mitral regurgitation** ("pseudo-pacemaker syndrome"). Both ESC 2021 and ACC/AHA/HRS 2018 assign a **Class IIa** recommendation for dual-chamber (DDD) permanent pacing to restore physiological AV synchrony in clearly symptomatic patients with marked first-degree AV block (PR >=300 ms)!',
    incorrectOptionExplanations: {
      '0': 'While asymptomatic first-degree AV block is Class III, symptomatic "pseudo-pacemaker syndrome" with PR >=300 ms is specifically Class IIa for DDD pacing!',
      '1': 'Correct: marked PR >=300 ms causing atrial contraction against closed AV valves + diastolic MR ("pseudo-pacemaker syndrome") -> Class IIa DDD pacing.',
      '2': 'Verapamil PROLONGS the PR interval further and worsens pseudo-pacemaker syndrome.',
      '3': 'Diastolic MR is purely functional due to delayed ventricular systole after atrial relaxation; restoring normal AV delay with DDD pacing cures it without valve surgery.',
      '4': 'VVI pacing causes AV dyssynchrony (true pacemaker syndrome!) and would worsen her symptoms; DDD (atrial-sensed ventricular pacing) is strictly required.',
    },
    pathophysiology:
      'Extreme PR prolongation (>300 ms) shifts atrial systole back into ventricular systole (closed AV valves), raising pulmonary venous pressure, abolishing atrial kick, and permitting presystolic diastolic mitral regurgitation as LA pressure drops below LV pressure before QRS onset.',
    clinicalManagementImplications:
      'Confirm symptoms correlate with AV dyssynchrony on echocardiography (E/A fusion, diastolic MR) and exclude reversible AV-blocking drugs; implant a dual-chamber (DDD) pacemaker (preferring physiological/conduction system pacing if high ventricular pacing burden is anticipated).',
    examinationPearl:
      'The ONLY pacing indication for First-Degree AV Block: Symptomatic "Pseudo-Pacemaker Syndrome" with PR >=300 ms (E/A fusion, cannon A waves, diastolic MR) -> Class IIa Dual-Chamber (DDD) Pacemaker!',
    commonExaminationTrap:
      'Memorising "never pace first-degree AV block" rigidly and missing the classic Class IIa board exception of symptomatic PR >=300 ms pseudo-pacemaker syndrome.',
    difficulty: 'Specialist',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Marked first-degree AV block (PR >300 ms) pseudo-pacemaker syndrome (Class IIa)' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Pacemaker syndrome-like symptoms in marked 1st-degree AV block' },
    ],
    structuredOverrides: {
      prInterval: 'Extreme fixed PR 360 ms (>=300 ms) with P wave atop preceding T wave -> pseudo-pacemaker syndrome.',
      nextManagementStep: 'Class IIa dual-chamber permanent pacing to restore physiological AV synchrony.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-111',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: 'New-Onset First-Degree AV Block in Infective Endocarditis — Red Flag for Aortic Root Abscess',
    scenarioBody:
      'A 59-year-old man admitted 4 days ago with *Staphylococcus aureus* native aortic valve infective endocarditis had a completely normal PR interval of 156 ms on admission. On day 4, his routine daily 12-lead ECG reveals NEW-ONSET first-degree AV block with PR 236 ms (compare linked ECG_010) despite receiving ZERO beta-blockers, calcium channel blockers, or digoxin. He remains afebrile on IV flucloxacillin. What urgent complication MUST be suspected and investigated immediately?',
    patientDemographics: '59-year-old male with S. aureus aortic valve endocarditis and new PR prolongation',
    medicalHistory: 'Native aortic valve S. aureus IE day 4; baseline PR 156 ms -> now PR 236 ms (+80 ms).',
    clinicalExamination: 'Early diastolic aortic regurgitation murmur, BP 128/56 mmHg, HR 82 bpm.',
    investigations: [
      { parameter: 'Serial PR interval (day 0 -> day 4)', siValue: '156 ms -> 236 ms (+80 ms new AV conduction delay)', flag: 'Critical' },
    ],
    options: [
      'Normal benign vagal fluctuation from hospital bed rest — no imaging needed',
      'Perivalvular extension / aortic root abscess eroding from the non-coronary/right coronary aortic cusp into the adjacent membranous septum and AV node/His bundle — perform urgent transoesophageal echocardiography (TOE) and notify cardiac surgery immediately (Class I urgent surgery indication)',
      'Transient beta-lactam antibiotic effect requiring switch to oral amoxicillin',
      'Isolated acute pericarditis requiring colchicine monotherapy',
      'Benign athlete-type vagal block requiring routine outpatient Holter in 3 months',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Anatomically, the compact AV node and penetrating His bundle run immediately beneath the membranous interventricular septum directly adjacent to the commissure between the right and non-coronary aortic valve cusps! Therefore, ANY new PR prolongation (even simple first-degree AV block!) or new bundle branch block during aortic (or mitral) infective endocarditis is a **CRITICAL RED FLAG for perivalvular aortic root abscess / pseudoaneurysm**, mandating **urgent TOE** (and cardiac CT if needed) and **Class I urgent cardiac surgery** (2023 ESC Endocarditis Guidelines)!',
    incorrectOptionExplanations: {
      '0': 'An 80 ms acute PR jump in S. aureus aortic IE is NEVER benign vagal tone — missing an aortic root abscess leads to complete heart block, fistula, and death.',
      '1': 'Correct: new AV block (even 1st-degree!) in aortic valve IE = perivalvular root abscess until proven otherwise -> urgent TOE + urgent surgical evaluation (Class I).',
      '2': 'Flucloxacillin does not cause AV block, and oral switch is strictly contraindicated in uncontrolled S. aureus perivalvular IE.',
      '3': 'Pericarditis causes PR DEPRESSION (not PR prolongation to 236 ms).',
      '4': 'Delaying evaluation risks catastrophic progression to complete AV block and root rupture.',
    },
    pathophysiology:
      'Destructive staphylococcal infection of the aortic annulus spreads directly across the fibrous trigone and membranous septum into the His bundle / AV node, manifesting first as progressive PR prolongation before abrupt complete heart block.',
    clinicalManagementImplications:
      'Perform daily 12-lead ECGs in EVERY patient with aortic valve endocarditis; any new PR prolongation mandates immediate TOE (and/or gated cardiac CT) + continuous telemetry + urgent Heart Team surgical intervention.',
    examinationPearl:
      'Aortic Valve Endocarditis + ANY New PR Prolongation (even 1st-degree AV block!) = Aortic Root Abscess until proven otherwise -> Urgent TOE + Urgent Surgery (Class I ESC 2023)!',
    commonExaminationTrap:
      'Ignoring a "mild first-degree AV block (PR 236 ms)" on a routine ward ECG in a patient with aortic valve endocarditis.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', section: 'Perivalvular root abscess — new AV block and Class I urgent surgery' },
      { id: 'duke-iscvid-2023-ie-criteria', section: 'Complications of infective endocarditis' },
    ],
    structuredOverrides: {
      prInterval: 'Acute +80 ms PR prolongation (156 -> 236 ms) in S. aureus aortic IE = critical red flag for aortic root abscess.',
      nextManagementStep: 'Urgent TOE (and cardiac CT if needed), continuous telemetry, and immediate cardiac surgery consultation.',
    },
    categoryOverride: 'Infective endocarditis',
    subcategoryOverride: 'Aortic Root Abscess & Conduction Abnormalities in IE',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-112',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: 'Lyme Carditis — Rapidly Fluctuating First-Degree to High-Grade AV Block & Reversible Pacing Avoidance',
    scenarioBody:
      'A 31-year-old previously healthy hiker from rural Scotland presents with dizziness 3 weeks after a painless expanding annular red rash ("erythema migrans") on his thigh. His admission ECG shows first-degree AV block with PR 290 ms (compare linked ECG_010), which over 4 hours fluctuates into Mobitz I and transient 2:1 AV block before improving back to PR 260 ms. What is the critical management rule regarding **PR interval >=300 ms** and **permanent pacemaker implantation** in Lyme carditis?',
    patientDemographics: '31-year-old male hiker with erythema migrans and fluctuating AV block (PR 290 ms)',
    medicalHistory: 'Tick exposure 3 weeks ago followed by erythema migrans rash; no prior cardiac history.',
    clinicalExamination: 'BP 116/72 mmHg, HR 52 bpm, resolving annular rash on lateral thigh.',
    investigations: [
      { parameter: 'ECG PR evolution', siValue: 'PR 290 ms fluctuating rapidly to 2:1 AV block', flag: 'Critical' },
    ],
    options: [
      'Implant a permanent dual-chamber pacemaker on day 1 before starting antibiotics',
      'Discharge home immediately on oral doxycycline without telemetry regardless of PR interval',
      'Admit for continuous telemetry (mandatory whenever PR >=300 ms or 2nd/3rd-degree block due to rapid progression to complete heart block) and initiate empirical IV ceftriaxone immediately; AVOID permanent pacemaker implantation because Lyme AV block resolves completely in >90% within 1–2 weeks of antibiotic therapy (use temporary pacing only if symptomatic/unstable)',
      'Treat exclusively with high-dose intravenous corticosteroids without antibiotics',
      'Initiate oral amiodarone to stabilise AV nodal conduction',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Lyme carditis (*Borrelia burgdorferi*) classically causes rapidly fluctuating AV nodal block (progressing from 1st-degree -> 2nd-degree -> complete heart block within minutes to hours!). Because PR >=300 ms predicts imminent progression to complete block, hospital admission with continuous telemetry and immediate empirical **IV ceftriaxone** (before serology returns) is mandatory. Crucially, Lyme carditis is a **REVERSIBLE** inflammatory AV block — >90% recover normal AV conduction within 7–14 days of antibiotics, so **permanent pacemaker implantation is avoided (Class III)** and temporary pacing is used only if needed!',
    incorrectOptionExplanations: {
      '0': 'Implanting a permanent pacemaker on day 1 in a reversible 31-year-old Lyme carditis patient subjects them to unnecessary lifelong device complications (Class III).',
      '1': 'PR >=300 ms or fluctuating 2nd-degree block risks abrupt fatal complete heart block/asystole and strictly requires inpatient telemetry + IV ceftriaxone.',
      '2': 'Correct: admit on telemetry, start empirical IV ceftriaxone immediately, use temporary pacing only if unstable, and AVOID permanent pacing because conduction recovers >90% with antibiotics.',
      '3': 'Antibiotics (IV ceftriaxone -> oral doxycycline step-down once PR <300 ms and stable) are definitive curative therapy, not steroids alone.',
      '4': 'Amiodarone worsens AV block.',
    },
    pathophysiology:
      'Spirochaetal lymphocytic infiltration of the compact AV node causes acute reversible nodal oedema that responds rapidly to bactericidal ceftriaxone therapy.',
    clinicalManagementImplications:
      'Remember the "SILC" (Suspicious Index in Lyme Carditis) score: young outdoor/endemic patient + erythema migrans + fluctuating AV block -> telemetry + empirical IV ceftriaxone + NO permanent pacemaker!',
    examinationPearl:
      'Lyme Carditis Rule: PR >=300 ms or 2nd/3rd-degree block = Admit on Telemetry + Empirical IV Ceftriaxone! NEVER rush to a permanent pacemaker — >90% resolve completely in 1–2 weeks (use temporary pacing only if unstable)!',
    commonExaminationTrap:
      'Implanting a permanent dual-chamber pacemaker in a young adult with transient Lyme carditis before giving IV ceftriaxone a chance to reverse the AV block.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Reversible causes of AV block — Lyme carditis' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Lyme carditis monitoring and antibiotic therapy' },
    ],
    structuredOverrides: {
      prInterval: 'Rapidly fluctuating PR 290 ms -> 2:1 block after erythema migrans = reversible Lyme carditis.',
      nextManagementStep: 'Admit on continuous telemetry, start empirical IV ceftriaxone immediately, avoid permanent pacing.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-113',
    caseKey: 'ECG_010',
    ecgDomain: 'measurement',
    title: 'Distinguishing First-Degree AV Block from Second-Degree Mobitz I (Wenckebach) — Grouped Beating Analysis',
    scenarioBody:
      'A 68-year-old man presents with a rhythm strip initially misread as "first-degree AV block with occasional sinus pauses" (compare linked ECG_010). Careful caliper measurements across 4 consecutive beats reveal: Beat 1 PR = 220 ms; Beat 2 PR = 300 ms (+80 ms increment); Beat 3 PR = 340 ms (+40 ms increment); Beat 4 = P wave NOT followed by a QRS; Beat 5 (after the pause) PR = 220 ms again! Meanwhile, the RR intervals PROGRESSIVELY SHORTEN (920 ms -> 880 ms) before the pause, and the pause duration (1,540 ms) is LESS than twice the shortest RR interval. What classic ECG pattern is this?',
    patientDemographics: '68-year-old male with grouped beating on rhythm strip',
    medicalHistory: 'Inferior STEMI 12 hours post-primary PCI, haemodynamically stable.',
    clinicalExamination: 'BP 124/76 mmHg, HR 64 bpm with regular grouped pauses.',
    investigations: [
      { parameter: 'PR progression (beats 1–3 -> dropped -> beat 5)', siValue: '220 -> 300 -> 340 ms -> dropped QRS -> resets to 220 ms', flag: 'High' },
      { parameter: 'RR intervals before pause', siValue: '920 ms -> 880 ms (progressive RR shortening)', flag: 'Normal' },
    ],
    options: [
      'Classic Second-Degree Mobitz Type I (Wenckebach) AV block — characterised by progressive PR lengthening with DECREASING increments (+80 ms -> +40 ms), causing paradoxical RR-interval SHORTENING before the dropped QRS and grouped beating',
      'Second-Degree Mobitz Type II infranodal AV block requiring urgent permanent pacemaker',
      'Isolated fixed First-Degree AV block with sinus arrest',
      'Third-degree complete AV block with AV dissociation',
      'Non-conducted premature atrial bigeminy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Classic Mobitz Type I (Wenckebach) AV block occurs at the **AV node** (very common and transient in acute inferior MI due to RCA AV nodal artery ischaemia/Bezold-Jarisch vagal tone!). Its mathematical hallmark is: (1) Progressive PR prolongation where the **largest PR increment occurs between Beat 1 and Beat 2** (+80 ms, then +40 ms) -> which mathematically causes **RR intervals to SHORTEN** before the dropped beat, (2) A dropped QRS creating **grouped beating**, (3) Pause duration < 2 x PP interval, and (4) Immediate reset to the shortest PR (220 ms) after the dropped beat!',
    incorrectOptionExplanations: {
      '0': 'Correct: progressive PR prolongation with decreasing increments -> progressive RR shortening -> dropped beat -> PR reset = textbook Mobitz I (Wenckebach) AV nodal block.',
      '1': 'Mobitz II exhibits STRICTLY CONSTANT PR intervals before AND after the dropped QRS (no PR shortening after the pause!).',
      '2': 'There is a visible on-time non-conducted P wave (not sinus arrest) and changing PR intervals (not fixed 1st-degree block).',
      '3': 'In complete AV block, P waves and QRS complexes march independently; here every group shows 4:3 conducted P-to-QRS relationship.',
      '4': 'Non-conducted PACs have a PREMATURE abnormal P′ wave (short PP interval), whereas here PP intervals are strictly constant.',
    },
    pathophysiology:
      'Decremental calcium-channel conduction in the AV node increases conduction delay with each successive impulse until complete refractoriness drops one beat, allowing nodal recovery and reset to the shortest PR.',
    clinicalManagementImplications:
      'In acute inferior MI or asymptomatic patients, Mobitz I is AV nodal, typically transient/benign, responds to atropine if symptomatic, and does NOT require permanent pacing (unless symptomatic/irreversible or rare intra-Hisian).',
    examinationPearl:
      'The Fastest Way to Spot Mobitz I vs Mobitz II: Compare the PR BEFORE the dropped beat (340 ms) vs the PR IMMEDIATELY AFTER the dropped beat (220 ms)! If PR SHRINKS after the pause = Mobitz I (Wenckebach)! If PR is IDENTICAL before and after = Mobitz II!',
    commonExaminationTrap:
      'Being tricked by atypical Wenckebach (long 7:6 cycles where mid-cycle PR looks flat) — always compare the PR right BEFORE the pause vs right AFTER the pause!',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Mobitz Type I vs Mobitz Type II ECG diagnostic criteria' },
      { id: 'esc-2021-pacing-crt', section: 'AV nodal Mobitz I management' },
    ],
    structuredOverrides: {
      prInterval: 'Progressive PR lengthening (220 -> 300 -> 340 ms) with RR shortening, dropped QRS, and reset to 220 ms = classic Wenckebach (Mobitz I).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-114',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: '2:1 AV Block — Why You CANNOT Call 2:1 Block "Mobitz I" or "Mobitz II" & How to Localise Level of Block',
    scenarioBody:
      'A 73-year-old man presents with mild fatigue and a resting 12-lead ECG showing sinus rhythm at 84/min with fixed **2:1 AV block** (ventricular rate 42 bpm: every alternate P wave is conducted with a prolonged PR of 240 ms and a NARROW QRS of 88 ms, while every second P wave is non-conducted; compare linked ECG_010 AV nodal delay). Why can 2:1 AV block NEVER be definitively classified as Mobitz I vs Mobitz II from a single resting strip alone, and what bedside clues favour a benign **AV nodal** vs dangerous **infranodal** site?',
    patientDemographics: '73-year-old male with fixed 2:1 AV block (HR 42 bpm, narrow QRS, PR 240 ms)',
    medicalHistory: 'Hypertension, mild fatigue; taking metoprolol 50 mg daily.',
    clinicalExamination: 'BP 126/74 mmHg, HR 42 bpm regular, warm and well-perfused.',
    investigations: [
      { parameter: 'Conducted beat PR & QRS', siValue: 'PR 240 ms (prolonged), QRS 88 ms (narrow)', flag: 'High' },
    ],
    options: [
      '2:1 AV block is ALWAYS Mobitz Type II and requires emergency transvenous pacing in every case',
      '2:1 AV block is ALWAYS benign Mobitz Type I and never requires pacing',
      'Because there are never two consecutive conducted P waves to assess PR lengthening, 2:1 AV block cannot be labelled Mobitz I or II directly; a NARROW QRS + prolonged conducted PR (>200 ms) + improvement to 1:1 with atropine/exercise strongly favours AV NODAL (suprahisian) block, whereas a WIDE QRS (BBB) + normal conducted PR + WORSENING block with atropine/exercise strongly favours INFRANODAL (His-Purkinje) block',
      'Atropine always cures infranodal His-Purkinje 2:1 AV block cleanly',
      'Carotid sinus massage accelerates conduction in AV nodal 2:1 block to 1:1',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A classic cardiology fellowship rule: **2:1 AV block is neither Mobitz I nor Mobitz II** because you need >=2 consecutive conducted beats to observe whether PR lengthens or stays fixed! Instead, you localise the anatomical level of block: (1) **AV Nodal (suprahisian)** clues: Narrow QRS, prolonged conducted PR (>200 ms), improves with exercise or IV **atropine** (vagolysis improves AV nodal conduction), worsens with carotid sinus massage; (2) **Infranodal (His-Purkinje)** clues: Wide QRS (bundle branch block), normal conducted PR (<160–200 ms), paradoxically **WORSENS** (e.g. 2:1 -> 3:1 or complete block!) with **atropine or exercise** (faster sinus rate overwhelms diseased His-Purkinje fibres!), and paradoxically improves with carotid sinus massage!',
    incorrectOptionExplanations: {
      '0': '2:1 block can be either AV nodal (often reversible/beta-blocker-induced) or infranodal; calling all 2:1 block "Mobitz II" is technically incorrect.',
      '1': 'Infranodal 2:1 block (wide QRS) carries high risk of sudden complete heart block and requires pacing.',
      '2': 'Correct: narrow QRS + long PR + atropine improvement = AV nodal; wide QRS + normal PR + paradoxical worsening with atropine/exercise = Infranodal!',
      '3': 'Atropine has NO vagolytic effect on the His-Purkinje system — by speeding up the sinus rate, atropine actually WORSENS infranodal 2:1 block!',
      '4': 'Carotid sinus massage increases vagal tone, WORSENING AV nodal block (and sometimes paradoxically improving infranodal block by slowing the atrial input rate!).',
    },
    pathophysiology:
      'The AV node is richly innervated by vagal fibres (responding favourably to atropine/exercise), whereas the His-Purkinje system lacks vagal innervation and fails progressively when driven faster by atropine or exercise.',
    clinicalManagementImplications:
      'First withdraw reversible AV-nodal blockers (metoprolol!) and evaluate response; if irreversible symptomatic or infranodal (wide QRS / exercise-worsening) 2:1 AV block persists, permanent dual-chamber pacing is Class I (ESC 2021)!',
    examinationPearl:
      'Localising 2:1 AV Block: Narrow QRS + Long PR + Improves with Atropine/Exercise = AV Nodal! Wide QRS + Normal PR + WORSENS with Atropine/Exercise = Infranodal (His-Purkinje -> PACE)!',
    commonExaminationTrap:
      'Giving atropine for wide-QRS infranodal 2:1 AV block and being shocked when the ventricular rate DROPS from 42 bpm to 28 bpm (3:1 block)!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Anatomical localisation of 2:1 AV block (nodal vs infranodal)' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Evaluation of 2:1 AV block' },
    ],
    structuredOverrides: {
      rhythm: '2:1 AV block with narrow QRS (88 ms) and prolonged conducted PR (240 ms) favours AV nodal level.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-115',
    caseKey: 'ECG_010',
    ecgDomain: 'management',
    title: 'First-Degree AV Block + Initiating Beta-Blocker in HFrEF — Safe Thresholds & Avoiding Unnecessary Discontinuation',
    scenarioBody:
      'A 64-year-old man with stable HFrEF (LVEF 30%, NYHA II) is tolerating bisoprolol 5 mg daily well with resting heart rate 62 bpm and zero dizziness or syncope. His routine follow-up 12-lead ECG reveals isolated first-degree AV block with a PR interval of **228 ms** and narrow QRS (96 ms; linked ECG_010). What is the most appropriate action regarding his life-prolonging beta-blocker therapy?',
    patientDemographics: '64-year-old male with HFrEF (LVEF 30%) and asymptomatic PR 228 ms on bisoprolol',
    medicalHistory: 'HFrEF (LVEF 30%), on sacubitril/valsartan, bisoprolol 5 mg, eplerenone, dapagliflozin.',
    clinicalExamination: 'BP 114/70 mmHg, HR 62 bpm regular, completely asymptomatic, euvolaemic.',
    investigations: [
      { parameter: 'PR interval / HR', siValue: 'PR 228 ms (1:1 conduction) / HR 62 bpm', flag: 'High' },
    ],
    options: [
      'Immediately stop bisoprolol permanently because any PR >200 ms is an absolute contraindication to beta-blockers',
      'Implant a prophylactic permanent pacemaker immediately so bisoprolol can be continued',
      'Continue bisoprolol safely (first-degree AV block with PR <240–280 ms and HR >50–55 bpm is NOT a contraindication to mortality-reducing beta-blockers in HFrEF; monitor PR periodically and avoid adding unnecessary second AV-nodal blockers)',
      'Switch bisoprolol to diltiazem for safer AV conduction in HFrEF',
      'Switch bisoprolol to oral amiodarone for heart rate control',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Mild-to-moderate asymptomatic first-degree AV block (e.g. PR 200–250 ms with resting HR ~60 bpm) is an expected physiological effect of beta-blockade and is **NOT** a contraindication to continuing Class I mortality-reducing beta-blockers (bisoprolol, carvedilol, metoprolol succinate, nebivolol) in HFrEF! Abruptly stopping beta-blockers in HFrEF increases sudden cardiac death and HF hospitalisation. Only symptomatic bradycardia, marked PR >=280–300 ms, or 2nd/3rd-degree AV block mandates dose reduction/cessation (or pacing evaluation).',
    incorrectOptionExplanations: {
      '0': 'Only 2nd- or 3rd-degree AV block (without a pacemaker) or symptomatic severe bradycardia contraindicates beta-blockers — NOT asymptomatic PR 228 ms!',
      '1': 'Asymptomatic PR 228 ms with HR 62 bpm requires no pacemaker.',
      '2': 'Correct: continue life-saving HFrEF beta-blocker safely and monitor ECG periodically.',
      '3': 'Diltiazem is Class III Harm in HFrEF (LVEF 30%) AND also slows AV nodal conduction.',
      '4': 'Amiodarone is not a substitute for HFrEF beta-blockers and also prolongs PR.',
    },
    pathophysiology:
      'Beta-1 adrenergic blockade reduces cAMP-mediated L-type Ca2+ current in the AV node, modestly lengthening PR by ~20–40 ms while substantially protecting failing myocardium against catecholamine toxicity and sudden death.',
    clinicalManagementImplications:
      'Never discontinue Class I HFrEF beta-blockers solely for asymptomatic mild first-degree AV block (PR 220–240 ms) and HR ~60 bpm.',
    examinationPearl:
      'HFrEF Beta-Blocker Safety Rule: Asymptomatic 1st-degree AV block (PR ~220–240 ms) + HR ~60 bpm = CONTINUE beta-blocker! True contraindications are 2nd/3rd-degree AV block (without pacemaker), acute cardiogenic shock, or symptomatic severe bradycardia!',
    commonExaminationTrap:
      'Stopping mortality-reducing bisoprolol/carvedilol in an asymptomatic HFrEF patient merely because the automated ECG header prints "First-Degree AV Block (PR 228 ms)".',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-hf-update', section: 'Beta-blocker continuation and monitoring in HFrEF' },
      { id: 'aha-acc-hfsa-2022-hf', section: 'GDMT optimisation in HFrEF' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Continue life-prolonging bisoprolol safely; mild asymptomatic PR 228 ms is not a contraindication.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-116',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: 'PR-Segment Depression vs PR-Interval Prolongation — Acute Pericarditis & Atrial Infarction',
    scenarioBody:
      'A 38-year-old man presents with sharp, pleuritic retrosternal chest pain that worsens supine and improves sitting upright leaning forward. His 12-lead ECG shows diffuse concave ST-segment elevation across leads I, II, aVL, aVF, and V2–V6, **PR-segment DEPRESSION** of 1.2 mm in leads II, aVF, and V4–V6, and reciprocal **PR-segment ELEVATION** + ST depression in lead **aVR**, while his PR INTERVAL duration itself is completely normal at 148 ms (contrasting with PR-interval prolongation in linked ECG_010). What causes the PR-segment depression and reciprocal aVR PR elevation?',
    patientDemographics: '38-year-old male with positional pleuritic chest pain',
    medicalHistory: 'Viral upper respiratory tract infection 10 days ago; afebrile, elevated CRP 68 mg/L.',
    clinicalExamination: 'Scratchy triphasic pericardial friction rub at left lower sternal border, BP 124/76 mmHg.',
    investigations: [
      { parameter: 'ECG PR segment & ST segment', siValue: 'PR-segment depression in II/V4–V6 + PR elevation in aVR; diffuse concave STE; normal PR interval 148 ms', flag: 'High' },
    ],
    options: [
      'First-degree AV nodal conduction block caused by vagal hypertonia',
      'Subepicardial atrial myocardial injury/inflammation (acute pericarditis Stage 1 — generating an atrial injury current that depresses the PR segment in inferolateral leads and elevates the PR segment in aVR, often accompanied by a Spodick downsloping TP segment)',
      'Hyperkalaemia flattening the P wave',
      'Acute proximal LAD transmural STEMI',
      'Ventricular pre-excitation via a septal accessory pathway',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Do not confuse **PR-interval prolongation** (horizontal duration >200 ms = AV block) with **PR-segment deviation** (vertical voltage shift relative to the TP baseline)! In Stage 1 acute pericarditis, diffuse superficial subepicardial inflammation affects the thin-walled atria as well as the ventricles, producing **PR-segment DEPRESSION** across inferolateral leads (II, aVF, V4–V6) and highly specific reciprocal **PR-segment ELEVATION (knuckle sign) + ST depression in lead aVR** (alongside diffuse concave ST elevation with ST/T amplitude ratio >0.25 in V6).',
    incorrectOptionExplanations: {
      '0': 'PR-interval duration is normal (148 ms); the abnormality is vertical PR-segment shift, not AV block.',
      '1': 'Correct: superficial atrial epicardial inflammation in acute pericarditis causes PR depression in II/V4–V6 + PR elevation (and ST depression) in aVR.',
      '2': 'Hyperkalaemia flattens/abolishes P waves and peaks T waves without causing diffuse concave STE + aVR PR elevation.',
      '3': 'LAD STEMI produces convex regional ST elevation with reciprocal ST depression in inferior leads (II, III, aVF), not diffuse concave STE + widespread PR depression + aVR PR elevation.',
      '4': 'WPW shortens the PR interval (<120 ms) with delta waves, without PR-segment depression and pericardial friction rub.',
    },
    pathophysiology:
      'Subepicardial atrial repolarisation injury shifts the atrial Ta-wave vector toward the cardiac base/aVR (elevating PR in aVR and depressing PR in II/V4–V6), while ventricular epicardial inflammation produces diffuse concave ST elevation.',
    clinicalManagementImplications:
      'Verify hs-cTn (exclude myopericarditis) and bedside echo (assess effusion/tamponade), initiate Class I first-line **NSAID (ibuprofen/high-dose aspirin) + Colchicine (3 months)** + PPI + exercise restriction until CRP/symptoms resolve (2025 ESC Myopericardial Guidelines).',
    examinationPearl:
      'Acute Pericarditis ECG Clues vs STEMI/Early Repol: (1) PR depression in II/V4–V6 + PR ELEVATION in aVR (knuckle sign!), (2) Diffuse concave STE WITHOUT inferior reciprocal STD, (3) ST/T ratio in V6 >0.25 (vs <0.25 in benign early repolarisation!), (4) Spodick downsloping TP segment!',
    commonExaminationTrap:
      'Confusing PR-segment depression with first-degree AV block, or prescribing corticosteroids first-line for uncomplicated viral pericarditis (steroids INCREASE recurrence risk — Class III first-line unless NSAID/colchicine fail or autoimmune!).',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2025-myo-peri', section: 'Acute pericarditis ECG diagnosis and NSAID + colchicine therapy' }],
    structuredOverrides: {
      prInterval: 'Normal PR duration (148 ms) with vertical PR-segment depression (II/V4–V6) and reciprocal PR elevation in aVR = Stage 1 acute pericarditis.',
      nextManagementStep: 'Exclude troponin elevation/effusion; start Class I NSAID + colchicine (3 months) + exercise restriction.',
    },
    categoryOverride: 'Pericardial disease',
    subcategoryOverride: 'Acute Pericarditis — PR-Segment Deviation vs STEMI',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-117',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: 'Post-TAVI New First-Degree AV Block + New LBBB — Risk Stratification for Delayed High-Grade AV Block',
    scenarioBody:
      'An 81-year-old man undergoes transfemoral self-expanding TAVI for severe symptomatic aortic stenosis. Pre-TAVI ECG was normal (PR 164 ms, QRS 92 ms). Immediately post-TAVI, he develops **new-onset LBBB (QRS 152 ms)** AND **new first-degree AV block (PR 248 ms, +84 ms increase)** (compare linked ECG_010 AV conduction delay). He is currently in 1:1 sinus rhythm at 68 bpm. According to the 2021 ESC Pacing Guidelines, what is the recommended management strategy?',
    patientDemographics: '81-year-old male immediately post-TAVI with new LBBB (152 ms) + new PR 248 ms',
    medicalHistory: 'Severe calcific AS treated with self-expanding TAVI; baseline normal conduction.',
    clinicalExamination: 'BP 132/76 mmHg, HR 68 bpm regular, asymptomatic.',
    investigations: [
      { parameter: 'Post-TAVI ECG change', siValue: 'New LBBB (QRS 152 ms, >150 ms) + new PR 248 ms (>240 ms)', flag: 'Critical' },
    ],
    options: [
      'Remove telemetry and discharge home the same afternoon without further monitoring',
      'Perform immediate prophylactic AV node ablation',
      'Maintain inpatient telemetry for >=48 hours (and consider ambulatory ECG monitoring up to 14 days OR invasive EP study measuring HV interval >=70 ms to guide permanent pacemaker implantation — Class IIa in ESC 2021 for new LBBB with QRS >150 ms OR PR >240 ms without further progression)',
      'Start high-dose oral diltiazem to protect the AV node',
      'Wait 6 months before repeating an ECG',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Mechanical compression/oedema of the membranous septum and His-Left Bundle by the TAVI stent frame frequently causes delayed high-grade/complete AV block days after the procedure! In the 2021 ESC Pacing Guidelines, when a patient develops **new persistent LBBB with QRS >150 ms OR PR >240 ms** (with no further progression after 48 h), **ambulatory ECG monitoring (7–30 days) OR an EP study (implanting a permanent pacemaker if HV >=70 ms)** carries a **Class IIa** recommendation! (If QRS/PR continues progressing day-by-day, or pre-existing RBBB develops further PR prolongation, pacing threshold is even lower.)',
    incorrectOptionExplanations: {
      '0': 'Same-day discharge with new LBBB >150 ms AND PR >240 ms risks fatal out-of-hospital delayed complete heart block!',
      '1': 'AV node ablation is never done for post-TAVI conduction delay.',
      '2': 'Correct: ESC 2021 gives Class IIa for extended ambulatory ECG monitoring or EP study (HV >=70 ms -> pace) in post-TAVI new LBBB >150 ms or PR >240 ms.',
      '3': 'Diltiazem worsens AV nodal conduction and can precipitate complete AV block.',
      '4': 'Delayed complete heart block post-TAVI occurs predominantly within the first 2–14 days, not 6 months later.',
    },
    pathophysiology:
      'Self-expanding TAVI valves exert ongoing radial force against the membranous septum directly overlying the penetrating His bundle and proximal left bundle branch, causing progressive oedema/haematoma and delayed infranodal block.',
    clinicalManagementImplications:
      'Keep temporary backup pacing wire for 24–48 h if high risk, obtain daily serial ECGs (measuring exact PR and QRS deltas), and apply the 2021 ESC Post-TAVI Pacing Algorithm (ambulatory monitor or EP study HV >=70 ms for LBBB >150 ms or PR >240 ms; Class I permanent pacemaker for persistent high-grade/complete AV block or alternating BBB).',
    examinationPearl:
      'ESC 2021 Post-TAVI Conduction Cutoffs: New LBBB with QRS >150 ms OR PR >240 ms -> Ambulatory ECG monitoring (7–30 d) OR EP Study (HV >=70 ms -> Pace) [Class IIa]! Pre-existing RBBB is the #1 baseline predictor of needing a post-TAVI pacemaker!',
    commonExaminationTrap:
      'Discharging a post-TAVI patient with new LBBB (152 ms) + new PR 248 ms early without ambulatory monitoring or EP study evaluation.',
    difficulty: 'Specialist',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Conduction disturbances and pacing algorithm after TAVI' },
      { id: 'esc-eacts-2025-vhd', section: 'Post-TAVI conduction surveillance' },
    ],
    structuredOverrides: {
      prInterval: 'Post-TAVI new PR 248 ms (>240 ms) + new LBBB 152 ms (>150 ms) = high risk for delayed complete AV block.',
      nextManagementStep: 'Continuous telemetry >=48 h + ambulatory ECG monitoring or EP study (pace if HV >=70 ms, Class IIa ESC 2021).',
    },
    categoryOverride: 'Valvular heart disease',
    subcategoryOverride: 'Post-TAVI Conduction Disturbances & Pacing Algorithm',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-118',
    caseKey: 'ECG_010',
    ecgDomain: 'measurement',
    title: 'PR Prolongation in Hyperkalaemia — Recognising Progressive P-Wave Flattening & Sine-Wave Precursor',
    scenarioBody:
      'A 68-year-old man with diabetic CKD stage 4 on ramipril and spironolactone presents with profound generalised weakness. His 12-lead ECG reveals first-degree AV block (PR lengthened from 170 to 256 ms; compare linked ECG_010), LOW-AMPLITUDE flattened/widened P waves, tall narrow symmetrically peaked T waves across V2–V5, and a newly widened QRS of 142 ms. Serum potassium returns at 7.1 mmol/L. What is the IMMEDIATE first-line membrane-stabilising drug to administer within 1 minute?',
    patientDemographics: '68-year-old male with CKD, K+ 7.1 mmol/L, PR 256 ms, flat P waves, wide QRS 142 ms',
    medicalHistory: 'CKD stage 4, type 2 diabetes, ramipril + spironolactone.',
    clinicalExamination: 'BP 110/64 mmHg, HR 58 bpm, flaccid muscle weakness.',
    investigations: [
      { parameter: 'Serum potassium', siValue: '7.1 mmol/L', referenceRange: '3.5–5.1 mmol/L', flag: 'Critical' },
      { parameter: 'ECG intervals', siValue: 'PR 256 ms, flattened P waves, QRS 142 ms, peaked narrow T waves', flag: 'Critical' },
    ],
    options: [
      'Oral sodium zirconium cyclosilicate (Lokelma) alone and recheck K+ in 12 hours',
      'Intravenous calcium gluconate (10%, 10–30 mL slow IV over 2–5 min) — immediately antagonises hyperkalaemic myocardial membrane excitability within 1–3 minutes (restoring threshold-to-resting potential gradient) without lowering serum K+, followed immediately by IV insulin + dextrose, nebulised salbutamol, and K+ elimination',
      'Intravenous amiodarone 300 mg to narrow the QRS complex',
      'Oral spironolactone dose doubling to promote kaliuresis',
      'Intravenous atropine 3 mg as primary therapy for QRS widening',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Hyperkalaemia produces a classic sequential ECG progression: (1) Peaked narrow T waves (~5.5–6.5 mmol/L) -> (2) **PR prolongation + P-wave flattening/loss** (~6.5–7.0 mmol/L — atrial myocardium is MORE sensitive to K+ than ventricular myocardium!) -> (3) **QRS widening** (~7.0–8.0 mmol/L) -> (4) **Sine-wave pattern** -> VF/asystole! Whenever PR/P-wave loss or QRS widening occurs, **IV calcium gluconate (or calcium chloride)** is the mandatory IMMEDIATE step (acts in 1–3 min to raise threshold potential and protect against sudden VF/asystole), immediately followed by K+-shifting therapy (IV insulin + glucose, nebulised salbutamol) and K+ removal (diuretics/binders/dialysis).',
    incorrectOptionExplanations: {
      '0': 'Oral potassium binders take hours to act and NEVER protect acutely against imminent sine-wave VF/asystole when QRS is already 142 ms!',
      '1': 'Correct: IV calcium gluconate immediately stabilises cardiac membranes within 1–3 minutes, followed by insulin/dextrose + salbutamol + K+ removal.',
      '2': 'Amiodarone does not reverse hyperkalaemic Na+-channel inactivation and can worsen bradycardia/conduction block.',
      '3': 'Spironolactone CAUSES hyperkalaemia and must be stopped immediately.',
      '4': 'Atropine does not reverse hyperkalaemic QRS widening or prevent sine-wave cardiac arrest.',
    },
    pathophysiology:
      'Elevated extracellular K+ makes the resting membrane potential less negative (e.g. −90 -> −70 mV), inactivating voltage-gated Na+ channels (slowing phase 0 upstroke -> flat P waves, prolonged PR, wide QRS); IV Ca2+ shifts the threshold potential less negative, instantly restoring excitability margin.',
    clinicalManagementImplications:
      'Give IV calcium gluconate IMMEDIATELY on ECG recognition (repeat if QRS remains wide at 5–10 min), shift K+ intracellularly (insulin/dextrose + nebulised beta-agonist), stop RAASi/MRA transiently, and arrange urgent K+ elimination/haemodialysis.',
    examinationPearl:
      'Hyperkalaemia ECG ladder: Peaked narrow T -> Prolonged PR & Flat/Lost P waves (atria fail first!) -> Wide QRS -> Sine wave -> Arrest! Wide QRS / lost P waves = IV Calcium Gluconate STAT (acts in 1–3 min, does NOT lower K+ -> follow with Insulin+Dextrose)!',
    commonExaminationTrap:
      'Waiting for a repeat laboratory potassium sample before giving IV calcium when the 12-lead ECG already shows flattened P waves, PR 256 ms, and QRS 142 ms.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Emergency management of hyperkalaemic arrhythmias' },
      { id: 'esc-2023-hf-update', section: 'Hyperkalaemia on RAASi/MRA therapy' },
    ],
    structuredOverrides: {
      prInterval: 'PR 256 ms + flattened P waves + QRS 142 ms + peaked T waves = severe life-threatening hyperkalaemia.',
      nextManagementStep: 'IV calcium gluconate STAT, followed by IV insulin + dextrose, nebulised salbutamol, and K+ removal.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-119',
    caseKey: 'ECG_010',
    ecgDomain: 'diagnosis',
    title: 'First-Degree AV Block in Acute Inferior vs Anterior Myocardial Infarction — Contrasting Pathophysiology & Prognosis',
    scenarioBody:
      'Two patients present with acute STEMI and develop progressive AV block (starting with PR prolongation as in linked ECG_010): Patient A has an **acute INFERIOR STEMI** (RCA occlusion) and develops first-degree AV block progressing to narrow-QRS Mobitz I and transient complete AV block at 48 bpm; Patient B has an **acute ANTERIOR STEMI** (proximal LAD occlusion) and develops new RBBB + LAFB followed by sudden wide-QRS Mobitz II / complete AV block at 32 bpm. Which statement accurately contrasts the anatomical mechanism and prognosis of Patient A vs Patient B?',
    patientDemographics: 'Comparison of AV block in acute inferior STEMI (RCA) vs acute anterior STEMI (LAD)',
    medicalHistory: 'Acute RCA inferior STEMI vs acute proximal LAD anterior STEMI.',
    clinicalExamination: 'Patient A: stable 48 bpm narrow escape; Patient B: unstable 32 bpm wide escape, shock.',
    investigations: [
      { parameter: 'Infarct artery & escape QRS', siValue: 'Patient A: RCA / narrow QRS (48 bpm); Patient B: proximal LAD / wide QRS (32 bpm)', flag: 'Critical' },
    ],
    options: [
      'Patient A (inferior STEMI) almost always requires a permanent pacemaker on day 1, whereas Patient B (anterior STEMI) almost always resolves within 24 hours with atropine',
      'Patient A (inferior STEMI) reflects proximal AV NODAL ischaemia/vagal tone (RCA AV nodal branch -> narrow escape, atropine-responsive, usually resolves within 3–7 days post-PCI without permanent pacemaker); Patient B (anterior STEMI) reflects extensive septal necrosis of the INFRANODAL His-Purkinje system (LAD septal perforators -> unstable wide escape, atropine-resistant, very high mortality, frequently requires permanent pacing)',
      'Both patients have identical benign AV nodal vagal block responsive to oral fluids alone',
      'Atropine is Class I curative for Patient B’s proximal LAD infranodal complete heart block',
      'Permanent pacemaker implantation should be performed immediately BEFORE primary PCI in both patients',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'One of the most heavily tested contrasts in cardiology: (1) **Inferior MI (RCA)** supplies the AV node in ~85–90% of people -> causes **suprahisian (AV nodal)** ischaemia + adenosine/Bezold-Jarisch vagal reflex -> gradual progression (1st-degree -> Mobitz I -> narrow junctional escape 45–55 bpm), responds to **atropine** and reperfusion, and resolves spontaneously in >90% within 5–7 days (WAIT >=5 days post-reperfusion before considering a permanent pacemaker — ESC 2021!). (2) **Anterior MI (proximal LAD)** supplies the bundle branches via septal perforators -> extensive septal infarction causes abrupt **infranodal** RBBB/bifascicular block -> Mobitz II / complete AV block with slow unstable wide escape (~30 bpm), **atropine-resistant**, high mortality, and high rate of permanent pacing!',
    incorrectOptionExplanations: {
      '0': 'This is completely inverted: inferior MI AV block is transient/AV nodal, whereas anterior MI AV block reflects extensive infranodal septal necrosis.',
      '1': 'Correct: inferior STEMI = AV nodal/vagal (narrow escape, atropine-responsive, usually transient post-PCI); anterior STEMI = infranodal septal necrosis (wide escape, atropine-resistant, high mortality/pacing need).',
      '2': 'Anterior STEMI AV block is life-threatening infranodal septal necrosis, never benign vagal tone.',
      '3': 'Atropine is ineffective (and can worsen!) infranodal block in anterior STEMI.',
      '4': 'Emergency primary PCI (reperfusion) is ALWAYS top priority (temporary backup pacing only if haemodynamically unstable; never delay door-to-balloon for permanent pacing!).',
    },
    pathophysiology:
      'The RCA gives off the AV nodal artery (causing reversible nodal ischaemia/adenosine release in inferior MI), whereas the proximal LAD septal perforators perfuse the right bundle and left anterior fascicle (causing necrotic infranodal destruction in extensive anterior MI).',
    clinicalManagementImplications:
      'Achieve immediate primary PCI in both; wait >=5 days post-MI before implanting a permanent pacemaker (ESC 2021 Class I — especially in inferior MI where conduction recovers!), while maintaining temporary pacing backup in unstable anterior-MI infranodal block.',
    examinationPearl:
      'Inferior MI AV block = RCA -> AV Node -> Gradual, Narrow escape, Atropine works, Resolves in 5–7 d! Anterior MI AV block = Proximal LAD -> Septal His-Purkinje -> Abrupt, Wide escape, Atropine FAILS, High mortality & permanent pacing! Wait >=5 days post-MI before permanent pacemaker (ESC 2021)!',
    commonExaminationTrap:
      'Implanting a permanent pacemaker on Day 2 of an inferior STEMI before allowing the guideline-mandated >=5-day post-reperfusion recovery window.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'AV block in acute MI and 5-day waiting period before permanent pacing' },
      { id: 'esc-2023-acs', section: 'Conduction disturbances in inferior vs anterior STEMI' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Inferior MI causes transient AV nodal block (RCA); anterior MI causes necrotic infranodal His-Purkinje block (LAD).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-120',
    caseKey: 'ECG_010',
    ecgDomain: 'measurement',
    title: 'First-Degree AV Block + Neuromuscular Disease (Myotonic Dystrophy Type 1) — Lower Threshold for Pacing',
    scenarioBody:
      'A 36-year-old man with genetically confirmed **Myotonic Dystrophy Type 1 (DM1, DMPK CTG repeat expansion)** presents for annual cardiology screening. He is currently asymptomatic with no syncope, yet his surveillance 12-lead ECG reveals progression over 12 months from PR 190 ms / QRS 102 ms to **PR 248 ms** (first-degree AV block; compare linked ECG_010) and **QRS 128 ms** (new intraventricular conduction delay). According to the 2021 ESC Pacing Guidelines and 2022 ESC VA/SCD Guidelines, why does this ECG trigger proactive invasive electrophysiology study (HV interval) or prophylactic pacing consideration even without symptoms?',
    patientDemographics: '36-year-old asymptomatic male with Myotonic Dystrophy Type 1 (PR 248 ms, QRS 128 ms)',
    medicalHistory: 'Myotonic Dystrophy Type 1 (CTG repeat expansion); progressive annual ECG conduction prolongation.',
    clinicalExamination: 'Facial myopathy, grip myotonia, HR 62 bpm regular, BP 118/72 mmHg.',
    investigations: [
      { parameter: 'Surveillance ECG progression', siValue: 'PR 248 ms (>=240 ms) AND QRS 128 ms (>=120 ms)', flag: 'Critical' },
    ],
    options: [
      'Asymptomatic PR 248 ms + QRS 128 ms in DM1 requires zero intervention until third-degree AV block causes cardiac arrest',
      'DM1 causes rapidly progressive, unpredictable fibrosis of the His-Purkinje system leading to sudden asystole; ESC 2021/2022 specifically identifies PR >=240 ms OR QRS >=120 ms (or progressive prolongation) in DM1 as a high-risk threshold warranting invasive EP study (implanting a permanent pacemaker — Class I/IIa — if HV >=70 ms, or prophylactic pacing consideration in high-risk DM1!)',
      'Oral pyridostigmine reverses His-Purkinje fibrosis in DM1',
      'Beta-blockers at maximal dose are recommended to prevent AV block in DM1',
      'Annual ECG screening is unnecessary in Myotonic Dystrophy Type 1',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unlike healthy individuals where asymptomatic first-degree AV block is benign (Class III against pacing), **Myotonic Dystrophy Type 1 (DM1)** (along with Kearns-Sayre syndrome, Emery-Dreifuss, and Limb-Girdle MD1B) causes relentless, unpredictable His-Purkinje degeneration and sudden cardiac death from abrupt complete heart block/asystole! In the 2021 ESC Pacing and 2022 ESC VA/SCD Guidelines, **PR >=240 ms OR QRS >=120 ms** in a DM1 patient (even asymptomatic!) is a specific Class I/IIa trigger for **EP study (HV >=70 ms -> Class I/IIa permanent pacemaker)** or prophylactic pacemaker consideration (Class IIb even without EP study if PR >=240 ms / QRS >=120 ms)!',
    incorrectOptionExplanations: {
      '0': 'Waiting for cardiac arrest or complete heart block in DM1 with PR >=240 ms and QRS >=120 ms carries unacceptable sudden death risk.',
      '1': 'Correct: DM1 cutoffs are PR >=240 ms or QRS >=120 ms -> EP study (HV >=70 ms -> pacemaker) or proactive pacing per ESC 2021/2022!',
      '2': 'Pyridostigmine is for myasthenia gravis and worsens AV block via cholinergic tone.',
      '3': 'Maximal beta-blockers worsen AV conduction in DM1.',
      '4': 'Annual 12-lead ECG and periodic Holter/echo are Class I mandatory in all DM1 patients.',
    },
    pathophysiology:
      'Toxic CUG-repeat mRNA traps splicing factors (MBNL1) in cardiomyocytes, causing mis-splicing of SCN5A cardiac sodium channels and progressive fibrotic destruction of the His-Purkinje conduction axis.',
    clinicalManagementImplications:
      'Perform annual 12-lead ECG in all DM1 patients; whenever PR >=240 ms or QRS >=120 ms (or fascicular block) develops, refer for EP study (HV >=70 ms -> Class I/IIa pacemaker; consider ICD if concomitant ventricular arrhythmias/LVEF reduction).',
    examinationPearl:
      'Myotonic Dystrophy Type 1 (DM1) Magic Cutoffs (ESC 2021/2022): PR >=240 ms OR QRS >=120 ms (even asymptomatic!) -> EP study (HV >=70 ms -> Pace!) because DM1 causes sudden unpredictable His-Purkinje asystole!',
    commonExaminationTrap:
      'Applying normal healthy-adult reassurance ("ignore asymptomatic PR 248 ms") to a patient with Myotonic Dystrophy Type 1 or Kearns-Sayre syndrome.',
    difficulty: 'Specialist',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Prophylactic pacing thresholds in Myotonic Dystrophy Type 1 (PR >=240 ms, QRS >=120 ms, HV >=70 ms)' },
      { id: 'esc-2022-va-scd', section: 'Neuromuscular disorders (DM1) SCD prevention' },
    ],
    structuredOverrides: {
      prInterval: 'PR 248 ms (>=240 ms) + QRS 128 ms (>=120 ms) in DM1 meets high-risk threshold for EP study (HV >=70 ms) / pacing.',
      nextManagementStep: 'Refer urgently for EP study (HV interval >=70 ms -> permanent pacing) and assess for ventricular arrhythmias.',
    },
  }),
];
