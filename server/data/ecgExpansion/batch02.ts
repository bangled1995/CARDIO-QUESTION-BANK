import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 02 (15 questions: ECG-EXP-016 to ECG-EXP-030)
 * Cases covered: ECG_001 (2 questions -> 12/12), ECG_002 (7 questions -> 12/12), ECG_003 (6 questions)
 * Difficulty balance: 3 Foundation, 7 Advanced, 5 Specialist
 * Option balance: [3, 3, 3, 3, 3] across indices 0–4
 */
export const ECG_EXPANSION_BATCH_02: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-016',
    caseKey: 'ECG_001',
    ecgDomain: 'diagnosis',
    title: 'Normal Baseline 12-Lead ECG vs Concealed Long QT Syndrome — Standing and Recovery QT Provocation',
    scenarioBody:
      'A 21-year-old woman presents after a syncopal episode triggered by an alarm clock ringing abruptly. Her mother had unexplained syncope in her twenties. Her resting supine 12-lead ECG (linked recording) shows a borderline-normal QTcF of 446 ms without notched T waves. Which bedside or non-invasive ECG manoeuvre specifically enhances diagnostic sensitivity for concealed Long QT Syndrome (especially LQT1 and LQT2)?',
    patientDemographics: '21-year-old female with auditory-triggered syncope',
    medicalHistory: 'Syncope triggered by sudden alarm clock noise; maternal history of unexplained syncope.',
    clinicalExamination: 'Normal cardiovascular examination, HR 64 bpm.',
    investigations: [
      { parameter: 'Supine resting QTcF', siValue: '446 ms', referenceRange: '<460 ms (female)', flag: 'Normal' },
    ],
    options: [
      'Carotid sinus massage to induce 3-second pauses',
      'Brisk standing test (maladaptive QT persistence during sudden heart rate acceleration) and 4-minute recovery phase QTc on exercise stress testing',
      'Adenosine 6 mg IV bolus during continuous 12-lead recording',
      'Deep inspiratory breath-hold to abolish lead III T-wave inversion',
      'Signal-averaged ECG (SAECG) exclusively for late potentials',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Up to 25–30% of genotype-positive LQTS patients have a normal or borderline resting supine QTc. Brisk standing (Viskin test: failure of QT to shorten promptly during reflex tachycardia, producing QTc stretching) and a QTc >=480 ms at 4 minutes into recovery after graded exercise testing (especially sensitive for LQT1; auditory trigger classically suggests LQT2) are validated guideline manoeuvres to unmask concealed LQTS.',
    incorrectOptionExplanations: {
      '0': 'Carotid sinus massage evaluates carotid sinus hypersensitivity in older adults (>40 years), not LQTS.',
      '1': 'Correct: brisk standing QT-stretching and 4-minute post-exercise recovery QTc >=480 ms unmask concealed LQTS.',
      '2': 'Adenosine assesses AV nodal conduction and latent pre-excitation, not repolarisation reserve in LQTS.',
      '3': 'Deep inspiration evaluates positional inferior Q/T waves, not QT adaptation.',
      '4': 'SAECG evaluates late potentials in arrhythmogenic right ventricular cardiomyopathy (ARVC), not LQTS.',
    },
    pathophysiology:
      'Impaired IKs (LQT1, KCNQ1) or IKr (LQT2, KCNH2) potassium channels blunt physiological repolarisation shortening during abrupt autonomic shifts, unmasking prolonged QTc on brisk standing or late exercise recovery.',
    clinicalManagementImplications:
      'Avoid all QT-prolonging drugs (CredibleMeds), initiate non-selective beta-blocker (nadolol preferred, especially in LQT2), and perform cascade genetic testing.',
    examinationPearl:
      'Auditory trigger (alarm/telephone) = LQT2 (KCNH2); Swimming/exertion = LQT1 (KCNQ1); Sleep/rest = LQT3 (SCN5A). 4-minute recovery QTc >=480 ms adds 1 point to the Schwartz score!',
    commonExaminationTrap:
      'Excluding LQTS because a single supine resting QTc is 446 ms despite classic auditory-triggered syncope.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Diagnosis of Long QT Syndrome and Schwartz score' }],
    structuredOverrides: {
      qtAndQtc: 'Borderline supine QTcF 446 ms does not exclude concealed LQTS; assess standing and 4-min recovery QTc.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-017',
    caseKey: 'ECG_001',
    ecgDomain: 'measurement',
    title: 'Precordial Electrode Misplacement — Superior Displacement of V1–V2 Mimicking Septal MI or Brugada',
    scenarioBody:
      'A 49-year-old asymptomatic man with a normal baseline ECG (linked recording) has a repeat ECG at a community clinic showing a negative P wave in V1 and V2, an rSr′ pattern in V1–V2, and poor R-wave progression in V1–V3, prompting urgent referral for suspected prior anteroseptal MI or Brugada pattern. What technical ECG clue most strongly indicates accidental superior placement of V1 and V2 (2nd instead of 4th intercostal space)?',
    patientDemographics: '49-year-old asymptomatic male',
    medicalHistory: 'No chest pain, syncope, or family history of SCD.',
    clinicalExamination: 'Normal cardiovascular examination.',
    investigations: [
      { parameter: 'V1–V2 P-wave morphology (clinic trace)', siValue: 'Completely negative P wave in V1 and V2 with rSr′', flag: 'High' },
    ],
    options: [
      'Completely negative P wave in both V1 and V2 (often resembling aVR) with rSr′ morphology that disappears when electrodes are repositioned to the 4th intercostal space',
      'Positive P wave in lead aVR with inverted lead I',
      'Concordant ST elevation across leads V4–V6',
      'Sawtooth flutter waves at 300/min in leads II, III, and aVF',
      'Pathological Q waves in leads II, III, and aVF with right axis deviation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Placing V1–V2 too high (2nd intercostal space) positions the electrodes above the atrial depolarisation vector, producing an entirely negative P wave in V1 and V2 (resembling aVR), an rSr′ complex, pseudo-saddleback ST changes, and apparent poor R-wave progression. Correcting V1–V2 to the 4th intercostal space immediately normalises the trace.',
    incorrectOptionExplanations: {
      '0': 'Correct: entirely negative P waves in V1–V2 + rSr′ that resolve at the 4th ICS are the hallmark of high V1–V2 electrode misplacement.',
      '1': 'Positive aVR + inverted lead I indicates RA–LA limb lead swap, not V1–V2 misplacement.',
      '2': 'Lateral V4–V6 ST elevation is not caused by high V1–V2 placement.',
      '3': 'Flutter waves reflect true atrial macro-re-entry, not precordial lead position.',
      '4': 'Inferior Q waves and frontal axis depend on limb leads, not precordial electrodes.',
    },
    pathophysiology:
      'High right parasternal electrodes look down upon superior-to-inferior atrial activation (creating negative P waves) and sample the RVOT directly (creating terminal r′ and J-point elevation).',
    clinicalManagementImplications:
      'Repeat the ECG with verified anatomical landmarks (angle of Louis = 2nd rib -> count down to 4th ICS parasternally) before diagnosing septal MI, incomplete RBBB, or Brugada pattern.',
    examinationPearl:
      'Negative P wave in V2 (looks like aVR) + rSr′ in V1–V2 = check V1–V2 position! They were almost certainly placed too high (2nd ICS).',
    commonExaminationTrap:
      'Misdiagnosing high V1–V2 misplacement as anteroseptal MI or Type 2 Brugada pattern and ordering urgent coronary angiography.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Standard vs high precordial lead placement' }],
    structuredOverrides: {
      pWaveMorphology: 'Negative P waves in V1–V2 are a reliable clue to high precordial electrode placement.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-018',
    caseKey: 'ECG_002',
    ecgDomain: 'diagnosis',
    title: 'Leftward QRS Axis with Short PR & Delta Wave — Right-Sided / Posteroseptal Accessory Pathway Pseudo-Infart',
    scenarioBody:
      'A 26-year-old man with recurrent paroxysmal palpitations has a 12-lead ECG showing sinus rhythm, a leftward frontal QRS axis (−45°), PR interval 102 ms, QRS duration 128 ms with slurred initial QRS upstroke, and negative initial deflections (pseudo-Q waves) in leads II, III, and aVF. Comparing this mechanism against physiological leftward axis (linked recording), what explains the inferior Q waves and leftward axis in this patient?',
    patientDemographics: '26-year-old male with recurrent palpitations',
    medicalHistory: 'Episodes of sudden-onset fast regular palpitations since age 19; no chest pain or ischaemic risk factors.',
    clinicalExamination: 'HR 72 bpm regular, BP 118/74 mmHg, normal heart sounds.',
    investigations: [
      { parameter: 'PR interval', siValue: '102 ms', referenceRange: '120–200 ms', flag: 'Low' },
      { parameter: 'QRS duration', siValue: '128 ms (slurred onset)', referenceRange: '<120 ms', flag: 'High' },
    ],
    options: [
      'Silent inferior myocardial infarction secondary to coronary artery spasm',
      'Isolated left anterior fascicular block with accelerated AV nodal conduction',
      'Ventricular pre-excitation via an inferior/posteroseptal accessory pathway producing negative delta waves in II, III, and aVF (pseudo-inferior MI pattern)',
      'Right ventricular outflow tract tachycardia in sinus capture beats',
      'Congenital absence of the left posterior fascicle',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'An inferior or posteroseptal accessory pathway initiates early ventricular depolarisation at the inferior base of the heart, spreading superiorly and leftward. This generates NEGATIVE delta waves in leads II, III, and aVF (mimicking inferior myocardial infarction Q waves) and a leftward/superior frontal axis alongside a short PR (<120 ms) and wide QRS.',
    incorrectOptionExplanations: {
      '0': 'A 26-year-old with short PR (102 ms) and slurred QRS onset has WPW pre-excitation, not prior inferior MI.',
      '1': 'LAFB preserves a normal PR interval and does not produce delta waves or QRS >=120 ms.',
      '2': 'Correct: posteroseptal/inferior accessory pathways generate negative inferior delta waves (pseudo-inferior MI) and leftward axis.',
      '3': 'RVOT ectopy produces wide beats with LBBB morphology and inferior (positive II/III/aVF) axis, not sinus beats with short PR.',
      '4': 'Left posterior fascicular block causes RIGHT axis deviation, not leftward axis with short PR.',
    },
    pathophysiology:
      'Pre-excitation over an inferior/posteroseptal Kent bundle bypasses the AV node (short PR) and activates the basal inferior myocardium early, directing the initial delta vector superiorly away from leads II, III, and aVF.',
    clinicalManagementImplications:
      'Refer for electrophysiology study and catheter ablation (Class I for symptomatic WPW in both 2019 ESC and 2015 ACC/AHA/HRS SVT guidelines) and strictly avoid AV nodal blockers during pre-excited AF.',
    examinationPearl:
      'Always check the PR interval before diagnosing "old inferior MI" or "LAFB" in a young patient — negative delta waves in II, III, aVF from a posteroseptal pathway are classic pseudo-Q waves!',
    commonExaminationTrap:
      'Diagnosing inferior MI or LAFB in a patient with WPW and missing the short PR interval and slurred delta wave.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Ventricular pre-excitation and WPW management' },
      { id: 'acc-aha-hrs-2015-svt', section: 'WPW syndrome ablation recommendations' },
    ],
    structuredOverrides: {
      prInterval: 'Short PR (102 ms) with slurred delta wave differentiates WPW pseudo-inferior MI from LAFB/MI.',
    },
    categoryOverride: 'Arrhythmias',
    subcategoryOverride: 'Ventricular Pre-Excitation & Pseudo-Infarction Patterns',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-019',
    caseKey: 'ECG_002',
    ecgDomain: 'measurement',
    title: 'Hexaxial Trigonometry — Determining Axis Shift from Lead aVL and Lead III Polarity',
    scenarioBody:
      'During structured ECG teaching anchored on a leftward-axis recording (linked case), a trainee evaluates a trace where lead aVL (−30°) has the tallest positive R wave in the frontal plane (+11 mm) and lead III (+120°) is strongly negative (−9 mm), while lead II (+60°) is slightly negative (−2 mm) and lead aVR (−150°) is negative (−4 mm). Which frontal QRS axis range best matches these limb-lead amplitudes?',
    patientDemographics: '71-year-old male hypertension follow-up',
    medicalHistory: 'Longstanding hypertension, asymptomatic.',
    clinicalExamination: 'BP 134/78 mmHg, HR 62 bpm.',
    investigations: [
      { parameter: 'Lead aVL (−30°)', siValue: '+11 mm (tallest limb R wave)', flag: 'Normal' },
      { parameter: 'Lead II (+60°)', siValue: '−2 mm (mildly negative)', flag: 'Normal' },
      { parameter: 'Lead aVR (−150°)', siValue: '−4 mm (negative)', flag: 'Normal' },
    ],
    options: [
      'Between +30° and +60°',
      'Between 0° and −25°',
      'Between −100° and −150° (extreme northwest axis)',
      'Between −35° and −45° (mild pathological left axis deviation)',
      'Exactly +90° (vertical axis)',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Because lead II (+60°) is mildly negative (−2 mm), the QRS vector must lie slightly MORE negative than −30° (perpendicular to +60°). Because lead aVR (−150°) is still negative (−4 mm), the vector is less negative than −60° (perpendicular to −150°). Moreover, lead aVL (−30°) has the tallest positive deflection, placing the axis tightly between −35° and −45°.',
    incorrectOptionExplanations: {
      '0': 'An axis of +30° to +60° would make lead II strongly positive.',
      '1': 'An axis between 0° and −25° would make lead II positive, not negative.',
      '2': 'Extreme axis (−100° to −150°) would make lead aVR positive and lead I negative.',
      '3': 'Correct: mildly negative lead II (<−30°) + negative aVR (>−60°) + tallest R in aVL (−30°) localises the axis to −35° to −45°.',
      '4': 'An axis of +90° makes lead aVF tallest and lead I isoelectric.',
    },
    pathophysiology:
      'Vector projection onto the six frontal leads follows V_lead = |V| * cos(theta − lead_angle); thus an axis around −40° projects maximally onto aVL (−30°), slightly negatively onto II (+60°, cos 100° < 0), and negatively onto aVR (−150°, cos 110° < 0).',
    clinicalManagementImplications:
      'Accurate axis quantification distinguishes mild borderline LAD (−35° to −44°) from true LAFB (which requires axis between −45° and −90° per AHA/ACC/HRS criteria).',
    examinationPearl:
      'Remember the two key leftward axis gates: Lead II turns negative at −30° (LAD threshold); Lead aVR turns positive past −60°!',
    commonExaminationTrap:
      'Confusing −30° (lead II isoelectric) with −60° (lead aVR isoelectric) during fast axis estimation.',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Frontal QRS axis and LAFB thresholds' }],
    structuredOverrides: {
      cardiacAxis: 'Approximately −35° to −45° (mildly negative lead II, negative lead aVR, maximal positive R in aVL).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-020',
    caseKey: 'ECG_002',
    ecgDomain: 'management',
    title: 'Leftward Axis & Asymptomatic Pre-Operative Risk — Intermediate-Risk Surgery Biomarker Strategy',
    scenarioBody:
      'A 69-year-old man with hypertension, hyperlipidaemia, and type 2 diabetes is scheduled for elective intermediate-risk laparoscopic colectomy. His preoperative 12-lead ECG shows sinus rhythm with mild leftward axis (−25°) and no ischaemic ST-T changes (linked recording). He has good functional capacity (climbs two flights of stairs effortlessly). According to the 2022 ESC Non-Cardiac Surgery Guidelines, what additional preoperative cardiac testing is recommended?',
    patientDemographics: '69-year-old male scheduled for laparoscopic colectomy',
    medicalHistory: 'Hypertension, type 2 diabetes, hyperlipidaemia; asymptomatic, climbs >=2 flights of stairs.',
    clinicalExamination: 'BP 134/80 mmHg, HR 70 bpm, normal heart and lung examination.',
    investigations: [
      { parameter: 'Preoperative 12-lead ECG', siValue: 'Sinus rhythm, frontal axis −25°, no ST-T abnormalities', flag: 'Normal' },
    ],
    options: [
      'Routine preoperative invasive coronary angiography before colectomy',
      'Routine preoperative dobutamine stress echocardiography despite good functional capacity',
      'Delay surgery for 3 months to perform ambulatory Holter monitoring for the −25° axis',
      'Routine prophylactic initiation of high-dose beta-blocker on the morning of surgery',
      'Preoperative baseline hs-cTn (and consideration of BNP/NT-proBNP) with perioperative hs-cTn surveillance at 24 h and 48 h, without routine stress imaging',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2022 ESC Non-Cardiac Surgery Guidelines, patients aged >=65 years (or with CV risk factors such as diabetes/hypertension) undergoing intermediate- or high-risk non-cardiac surgery have a Class I recommendation for a preoperative ECG and hs-cTn measurement before surgery and at 24 h and 48 h postoperatively (and Class IIa for BNP/NT-proBNP) to detect perioperative myocardial injury (PMI). Routine stress imaging or coronary angiography is NOT indicated when functional capacity is good and there are no active cardiac symptoms.',
    incorrectOptionExplanations: {
      '0': 'Routine preoperative coronary angiography in asymptomatic patients is Class III (no benefit and potential harm from delay/bleeding).',
      '1': 'Stress imaging is reserved for high-risk surgery in patients with poor functional capacity and high clinical risk, not asymptomatic intermediate-risk surgery with good functional capacity.',
      '2': 'An axis of −25° is normal and requires no Holter or surgical delay.',
      '3': 'POISE trial demonstrated that initiating high-dose beta-blockers immediately before non-cardiac surgery increases stroke and all-cause mortality (Class III: Harm).',
      '4': 'Correct: ESC 2022 recommends baseline ECG + perioperative hs-cTn (pre-op, 24 h, 48 h) and BNP/NT-proBNP (IIa) in patients >=65 years with CV risk factors undergoing intermediate/high-risk surgery.',
    },
    pathophysiology:
      'Perioperative myocardial injury (PMI) is predominantly silent (analgesia/sedation masks angina) yet strongly predicts 30-day mortality; serial hs-cTn surveillance enables early identification and secondary prevention.',
    clinicalManagementImplications:
      'Obtain baseline ECG and pre/post-op hs-cTn (24 h, 48 h), continue chronic statins/antihypertensives appropriately, and avoid de novo morning-of-surgery beta-blockers.',
    examinationPearl:
      'ESC 2022 Non-Cardiac Surgery: Age >=65 or CV risk factors + Intermediate/High-risk surgery = Pre-op ECG + hs-cTn (baseline, 24 h, 48 h) Class I; NEVER start new high-dose beta-blockers on the day of surgery (POISE — Class III Harm)!',
    commonExaminationTrap:
      'Ordering routine preoperative stress testing or starting perioperative metoprolol on the morning of surgery in a well-functioning patient.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', section: 'Preoperative ECG and perioperative hs-cTn surveillance' },
      { id: 'aha-acc-2024-perioperative', section: 'Perioperative beta-blocker safety' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Baseline ECG + perioperative hs-cTn (pre-op, 24 h, 48 h); no routine stress imaging.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-021',
    caseKey: 'ECG_002',
    ecgDomain: 'diagnosis',
    title: 'Leftward Axis with Deep S Waves Across V1–V6 — Differentiating S1S2S3 Pattern & COPD',
    scenarioBody:
      'A 66-year-old man with severe emphysema undergoes an ECG review alongside a leftward-axis reference case (linked recording). His trace shows low limb-lead QRS voltages, prominent P waves (>2.5 mm) in lead II, persistent S waves across V1–V6 (delayed precordial transition), and predominantly negative S waves in leads I, II, and III (S1S2S3 pattern). What frontal QRS axis phenomenon does the S1S2S3 pattern represent?',
    patientDemographics: '66-year-old male with severe COPD/emphysema',
    medicalHistory: 'GOLD stage 3 COPD, 50 pack-year smoking history, exertional dyspnoea.',
    clinicalExamination: 'Barrel chest, distant heart sounds, hyperresonant percussion.',
    investigations: [
      { parameter: 'Limb lead voltages', siValue: '<5 mm in all limb leads, S waves in I, II, III', flag: 'Low' },
      { parameter: 'Lead II P wave', siValue: '2.8 mm peaked (P pulmonale)', flag: 'High' },
    ],
    options: [
      'Indeterminate / northwest frontal QRS axis ("pseudo-left axis" caused by posteriorly directed ventricular forces in hyperinflated COPD)',
      'Classic left ventricular hypertrophy with secondary strain',
      'Acute posterior myocardial infarction with reciprocal tall R waves in V1',
      'Left-sided accessory pathway pre-excitation',
      'Complete left bundle branch block',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Severe emphysema and pulmonary hyperinflation displace the heart vertically and posteriorly, directing the mean QRS vector nearly perpendicular to the frontal plane (posteriorly), producing an S1S2S3 pattern (indeterminate or northwest axis, −90° to ±180°), low limb-lead voltages, P pulmonale (peaked P >2.5 mm in II), and poor precordial R-wave progression.',
    incorrectOptionExplanations: {
      '0': 'Correct: S1S2S3 represents posteriorly directed QRS forces / indeterminate-northwest axis classic for severe COPD (and also seen in RVH/PE/normal variants).',
      '1': 'LVH increases QRS amplitude rather than producing low limb voltages and S1S2S3.',
      '2': 'Posterior MI produces tall broad R waves in V1–V2, whereas COPD produces deep persistent S waves in V1–V6.',
      '3': 'WPW requires short PR and delta waves.',
      '4': 'LBBB requires QRS >=120 ms with broad monophasic R in I, aVL, V5–V6.',
    },
    pathophysiology:
      'Hyperinflated air-filled lung parenchyma insulates surface potentials (low voltage) and rotates the heart clockwise/posteriorly around the longitudinal axis (delayed precordial R transition and S1S2S3).',
    clinicalManagementImplications:
      'Screen for pulmonary hypertension (group 3 PH) with echocardiography if dyspnoea is disproportionate, and avoid misdiagnosing anterior MI solely from COPD-related poor R-wave progression.',
    examinationPearl:
      'COPD ECG classic tetrad: (1) P pulmonale (tall P in II, rightward P axis >+60°), (2) Low limb voltages, (3) Poor precordial R-wave progression (clockwise rotation), (4) Right axis or S1S2S3 indeterminate axis.',
    commonExaminationTrap:
      'Mistaking COPD-related poor precordial R-wave progression for prior anterior myocardial infarction without checking P-wave axis and limb-lead voltages.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-ers-2022-ph', section: 'ECG features in lung disease and pulmonary hypertension' }],
    structuredOverrides: {
      cardiacAxis: 'Indeterminate/S1S2S3 pattern from posteriorly directed QRS vector in COPD.',
      pWaveMorphology: 'Peaked P wave >2.5 mm in lead II (P pulmonale / right atrial enlargement).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-022',
    caseKey: 'ECG_002',
    ecgDomain: 'measurement',
    title: 'Limb Lead aVL Voltage Criterion for LVH in Leftward Axis — Cornell Voltage & R in aVL',
    scenarioBody:
      'A 62-year-old woman with resistant hypertension has a resting ECG with leftward axis (linked recording) showing R wave in lead aVL of 13 mm and S wave in lead V3 of 12 mm (QRS duration 96 ms), while Sokolow-Lyon voltage (S in V1 + R in V5) is only 24 mm. Using sex-specific Cornell voltage and single-lead aVL criteria, does this patient meet ECG criteria for left ventricular hypertrophy (LVH)?',
    patientDemographics: '62-year-old female with resistant hypertension',
    medicalHistory: 'Hypertension on three agents; BMI 34 kg/m².',
    clinicalExamination: 'BP 158/94 mmHg, sustained apical impulse.',
    investigations: [
      { parameter: 'R in aVL', siValue: '13 mm (1.3 mV)', referenceRange: '<11 mm (LVH >=11 mm)', flag: 'High' },
      { parameter: 'S in V3', siValue: '12 mm (1.2 mV)', flag: 'Normal' },
      { parameter: 'Sokolow-Lyon (S V1 + R V5)', siValue: '24 mm', referenceRange: '<35 mm', flag: 'Normal' },
    ],
    options: [
      'No — Sokolow-Lyon <35 mm excludes ECG-LVH in all patients',
      'Yes — BOTH R in aVL >=11 mm (13 mm) and female Cornell voltage (R aVL + S V3 = 25 mm, threshold >20 mm in women) are positive for LVH',
      'No — Cornell voltage requires >35 mm in women',
      'Yes — ONLY because QRS duration is >90 ms',
      'No — leftward axis invalidates all frontal and precordial LVH criteria completely',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In women and obese patients, Sokolow-Lyon has low sensitivity because chest wall attenuation reduces precordial voltages. Cornell voltage (R in aVL + S in V3) has much higher sensitivity: threshold is >20 mm in women and >28 mm in men (here 13 + 12 = 25 mm -> positive!). In addition, R in aVL >=11 mm (13 mm here, in the absence of LAFB where threshold rises to >=13 mm) independently meets LVH criteria.',
    incorrectOptionExplanations: {
      '0': 'Sokolow-Lyon has notoriously low sensitivity (~20–30%), especially in obese patients and women; Cornell voltage is far more sensitive.',
      '1': 'Correct: female Cornell voltage = 25 mm (>20 mm) and R in aVL = 13 mm (>=11 mm) both satisfy ECG-LVH.',
      '2': 'Cornell voltage thresholds are >20 mm in women and >28 mm in men (35 mm is the Sokolow-Lyon threshold).',
      '3': 'QRS 96 ms is normal; Cornell product multiplies Cornell voltage by QRS duration (>2,440 mm·ms).',
      '4': 'True LAFB (axis <−45°) reduces specificity of R in aVL (raising the aVL threshold to >=13 mm), but Cornell voltage and echocardiography remain valuable; a mild leftward axis does not invalidate all criteria.',
    },
    pathophysiology:
      'Concentric LV wall thickening increases transmural electrical forces directed superiorly and posteriorly, captured effectively by R in aVL (high lateral) plus S in V3 (anterior-to-posterior vector).',
    clinicalManagementImplications:
      'ECG-LVH confirms hypertension-mediated organ damage (HMOD), classifying cardiovascular risk as high and warranting echocardiography, intensive BP control (<130/80 mmHg), and evaluation for secondary hypertension.',
    examinationPearl:
      'Cornell Voltage = R(aVL) + S(V3): >20 mm in Women, >28 mm in Men. More sensitive than Sokolow-Lyon in women and obese patients!',
    commonExaminationTrap:
      'Ruling out LVH solely because Sokolow-Lyon is <35 mm while overlooking a clearly positive Cornell voltage.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'ECG criteria for LVH as hypertension-mediated organ damage' },
      { id: 'aha-acc-2025-htn', section: 'Target organ damage assessment' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Positive female Cornell voltage (R aVL 13 mm + S V3 12 mm = 25 mm > 20 mm) indicating ECG-LVH.',
    },
    categoryOverride: 'Hypertension',
    subcategoryOverride: 'ECG Voltage Criteria for LVH',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-023',
    caseKey: 'ECG_002',
    ecgDomain: 'diagnosis',
    title: 'Leftward Axis with Low Voltage & Pseudo-Infarct Q Waves — Cardiac Amyloidosis Red Flag',
    scenarioBody:
      'A 74-year-old man with bilateral carpal tunnel syndrome and progressive heart failure with preserved ejection fraction (HFpEF) has an echocardiogram showing severe concentric LV wall thickening (interventricular septum 17 mm). His 12-lead ECG shows sinus rhythm with leftward axis (linked axis reference), limb-lead QRS amplitudes <=5 mm, and poor R-wave progression (QS complexes in V1–V3) despite no obstructive coronary artery disease on angiography. What is the single most specific ECG-echocardiographic discordance pattern illustrated?',
    patientDemographics: '74-year-old male with HFpEF and bilateral carpal tunnel syndrome',
    medicalHistory: 'Bilateral carpal tunnel surgery 4 years ago, lumbar spinal stenosis, exertional dyspnoea.',
    clinicalExamination: 'JVP elevated 6 cm, mild ankle oedema, BP 108/68 mmHg (previously hypertensive, now off antihypertensives).',
    investigations: [
      { parameter: 'IVS thickness (echo)', siValue: '17 mm', referenceRange: '6–10 mm', flag: 'High' },
      { parameter: 'ECG limb voltages', siValue: '<=5 mm in all limb leads', referenceRange: '>5 mm', flag: 'Low' },
      { parameter: 'NT-proBNP', siValue: '3,420 ng/L', referenceRange: '<125 ng/L', flag: 'High' },
    ],
    options: [
      'Hypertensive heart disease with concentric remodelling',
      'Low-to-normal ECG QRS voltage disproportionate to severe echocardiographic LV wall thickness ("voltage-to-mass discordance") with pseudo-infarct Q waves — hallmark of cardiac amyloidosis',
      'Apical hypertrophic cardiomyopathy (Yamaguchi variant)',
      'Constrictive pericarditis with normal myocardial wall thickness',
      'Fabry disease with classic short PR and massive voltage LVH',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Infiltration of the myocardium by electrically inert amyloid fibrils (ATTR or AL) thickens the ventricular wall on echocardiography WITHOUT increasing cardiomyocyte electrical mass. Consequently, ECG voltage is low or normal relative to severe echocardiographic LV wall thickness ("voltage-to-mass discordance"), often paired with pseudo-infarct Q waves in V1–V3 or inferior leads and conduction disease.',
    incorrectOptionExplanations: {
      '0': 'Hypertensive LVH increases myocyte mass and usually increases (or maintains) QRS voltage rather than showing profound voltage-to-mass discordance and spontaneous resolution of hypertension.',
      '1': 'Correct: voltage-to-mass discordance + pseudo-infarct Q waves + bilateral carpal tunnel syndrome is classic for cardiac amyloidosis.',
      '2': 'Apical HCM produces giant deep symmetric T-wave inversions (>10 mm) and massive LVH voltage in V3–V5, not low voltage.',
      '3': 'Constrictive pericarditis does not produce 17 mm concentric LV wall thickening.',
      '4': 'Fabry disease typically causes VERY HIGH ECG LVH voltages (and short PR early in disease), the opposite of amyloid low voltage.',
    },
    pathophysiology:
      'Extracellular deposition of misfolded transthyretin (ATTR) or immunoglobulin light-chain (AL) fibrils expands myocardial thickness while replacing electrically active myocytes, depressing surface QRS voltages and creating pseudo-infarct patterns.',
    clinicalManagementImplications:
      'Immediately exclude AL amyloidosis (serum free light chains, SPEP/UPEP with immunofixation) AND perform Tc-99m DPD/PYP/HMDP bone scintigraphy for ATTR-CM; avoid routine non-dihydropyridine CCBs and use caution with digoxin/beta-blockers.',
    examinationPearl:
      'Thick LV walls on echo (>=14–15 mm) + Low/Normal QRS voltage on ECG + Pseudo-infarct Q waves + Carpal tunnel / spinal stenosis = Cardiac Amyloidosis until proven otherwise!',
    commonExaminationTrap:
      'Ruling out cardiac amyloidosis because formal absolute low voltage (<5 mm) is absent — remember relative voltage-to-mass discordance (normal voltage despite 17 mm wall) is even more common in ATTR-CM (~70%) than strict low voltage (~30%).',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', section: 'Cardiac amyloidosis ECG red flags and diagnostic pathway' },
      { id: 'asnc-scmr-2019-amyloidosis-imaging', section: 'Multimodality amyloidosis diagnosis' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Voltage-to-mass discordance and anterior pseudo-infarct QS complexes in infiltrative cardiomyopathy.',
      nextManagementStep: 'Exclude AL amyloidosis (light chains + IFE) and perform Tc-99m bone scintigraphy for ATTR-CM.',
    },
    categoryOverride: 'Cardiomyopathies',
    subcategoryOverride: 'Infiltrative Cardiomyopathy — Cardiac Amyloidosis ECG Signatures',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-024',
    caseKey: 'ECG_002',
    ecgDomain: 'management',
    title: 'Leftward Axis & Asymptomatic Pre-Operative ECG — Timing of Non-Cardiac Surgery After DES PCI',
    scenarioBody:
      'A 66-year-old man who underwent uncomplicated drug-eluting stent (DES) implantation to the proximal RCA 4 months ago for chronic coronary syndrome is scheduled for elective hip arthroplasty. His resting 12-lead ECG shows stable sinus rhythm with mild leftward axis and no ischaemic changes (linked recording). He is currently taking aspirin and clopidogrel. According to the 2022 ESC Non-Cardiac Surgery Guidelines, what is the minimum recommended delay for elective non-cardiac surgery after DES implantation for CCS, and what is the antiplatelet plan?',
    patientDemographics: '66-year-old male 4 months post-elective DES PCI',
    medicalHistory: 'CCS with proximal RCA DES 4 months ago; no ACS, no stent thrombosis risk features.',
    clinicalExamination: 'Stable, asymptomatic, BP 126/74 mmHg, HR 64 bpm.',
    investigations: [
      { parameter: 'Pre-op ECG', siValue: 'Stable sinus rhythm, leftward axis, no new ST-T changes', flag: 'Normal' },
    ],
    options: [
      'Elective surgery must always be delayed for at least 12 months after any DES regardless of indication',
      'Discontinue both aspirin and clopidogrel 7 days before surgery and bridge with unfractionated heparin',
      'For time-sensitive surgery, delay at least 1 month (ideally 3–6 months for purely elective surgery after CCS DES); continue aspirin perioperatively and interrupt clopidogrel 5 days prior (resuming within 48 h)',
      'Proceed immediately while continuing full dual antiplatelet therapy without multidisciplinary review',
      'Switch clopidogrel to prasugrel 3 days before surgery for higher platelet stability',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Per the 2022 ESC Non-Cardiac Surgery Guidelines, elective non-cardiac surgery is ideally delayed for 6 months after elective PCI for CCS (minimum 1 month for time-sensitive surgery; 3 months for high-risk/recent PCI in modern DES), while continuing aspirin perioperatively (if bleeding risk permits) and pausing clopidogrel 5 days before surgery (ticagrelor 3–5 days, prasugrel 7 days). Heparin bridging does NOT protect against stent thrombosis.',
    incorrectOptionExplanations: {
      '0': 'With modern thin-strut DES, a mandatory 12-month delay is no longer required for CCS (6 months elective; >=1 month time-sensitive).',
      '1': 'Stopping both antiplatelets early carries catastrophic stent thrombosis risk, and UFH/LMWH bridging does NOT prevent platelet-mediated stent thrombosis.',
      '2': 'Correct: delay elective surgery 3–6 months post-CCS DES (minimum 1 month time-sensitive), continue aspirin, pause clopidogrel 5 days prior, and resume promptly.',
      '3': 'Major orthopaedic arthroplasty carries significant bleeding risk on DAPT and requires structured interruption of the P2Y12 inhibitor once past the critical early window.',
      '4': 'Prasugrel has a longer washout (7 days) and higher bleeding risk; it should never be substituted preoperatively.',
    },
    pathophysiology:
      'Endothelialisation of contemporary drug-eluting stents reduces peak thrombotic vulnerability substantially after 1–3 months, though surgical prothrombotic inflammation still mandates maintaining aspirin monotherapy whenever feasible.',
    clinicalManagementImplications:
      'Coordinate cardiology and surgical teams: respect P2Y12 washout windows (ticagrelor 3–5 d, clopidogrel 5 d, prasugrel 7 d), maintain aspirin, and NEVER substitute heparin for antiplatelet therapy.',
    examinationPearl:
      'Pre-op P2Y12 washout rule (ESC 2022): Ticagrelor 3–5 days, Clopidogrel 5 days, Prasugrel 7 days — KEEP aspirin on board and NEVER "bridge" stents with heparin!',
    commonExaminationTrap:
      'Stopping both aspirin and clopidogrel and using LMWH bridging to "protect" a coronary stent (ineffective against platelet-rich stent thrombosis).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', section: 'Timing of surgery after PCI and perioperative antiplatelet management' },
      { id: 'aha-acc-2024-perioperative', section: 'Perioperative DAPT management' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Coordinate elective surgery timing post-DES, continue aspirin, pause clopidogrel 5 days pre-op.',
    },
    categoryOverride: 'Coronary artery disease',
    subcategoryOverride: 'Perioperative Management Post-PCI',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-025',
    caseKey: 'ECG_003',
    ecgDomain: 'diagnosis',
    title: 'Atrial Fibrillation vs Multifocal Atrial Tachycardia — Key Surface ECG Discriminators',
    scenarioBody:
      'A 72-year-old woman with an acute exacerbation of COPD presents with an irregularly irregular narrow-complex tachycardia at 118 bpm. You compare her rhythm strip with a classic atrial fibrillation trace (linked recording). Which specific 12-lead ECG feature definitively establishes multifocal atrial tachycardia (MAT) rather than atrial fibrillation?',
    patientDemographics: '72-year-old female with acute COPD exacerbation',
    medicalHistory: 'Severe COPD on nebulised salbutamol; acute hypercapnic respiratory distress.',
    clinicalExamination: 'HR 118 bpm irregularly irregular, RR 28/min, SpO2 89% on room air, diffuse wheeze.',
    investigations: [
      { parameter: 'Arterial pH / PaCO2', siValue: '7.31 / 7.4 kPa', referenceRange: '7.35–7.45 / 4.7–6.0 kPa', flag: 'High' },
      { parameter: 'Serum potassium / magnesium', siValue: '3.2 / 0.62 mmol/L', flag: 'Low' },
    ],
    options: [
      'Ventricular rate >100 bpm with beat-to-beat variation in RR intervals',
      'Absence of discrete P waves with chaotic high-frequency fibrillatory (f) waves at 350–600/min',
      'At least three distinct discrete P-wave morphologies in the same lead, separated by isoelectric baselines, with varying PR and PP intervals and atrial rate >100 bpm',
      'Fixed 2:1 AV conduction with sawtooth negative atrial deflections in leads II, III, and aVF',
      'Narrow QRS complexes (<100 ms) in all precordial leads',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Both AF and MAT produce an irregularly irregular narrow-complex tachycardia. However, AF has NO discrete P waves and NO true isoelectric baseline (replaced by chaotic fibrillatory f-waves), whereas MAT is strictly defined by >=3 distinct P-wave morphologies in a single lead, discrete isoelectric baselines between P waves, varying PP/PR/RR intervals, and atrial rate >100 bpm.',
    incorrectOptionExplanations: {
      '0': 'Irregularly irregular rhythm >100 bpm occurs in both AF with rapid ventricular response and MAT.',
      '1': 'Absence of P waves with chaotic f-waves is the definition of atrial fibrillation, not MAT.',
      '2': 'Correct: >=3 distinct P-wave morphologies + isoelectric baselines + varying PR/PP + rate >100 bpm defines MAT.',
      '3': 'Sawtooth inferior waves with 2:1 conduction represent typical atrial flutter.',
      '4': 'Narrow QRS complexes occur in both AF and MAT unless aberrancy or bundle branch block is present.',
    },
    pathophysiology:
      'Hypoxia, hypercapnia, hypokalaemia, hypomagnesaemia, and beta-agonist therapy increase triggered automaticity across multiple competing atrial foci in COPD.',
    clinicalManagementImplications:
      'Treat the underlying respiratory failure and replete K+/Mg2+ first! Unlike AF, DC cardioversion is INEFFECTIVE in MAT (automatic mechanism, not re-entry); if rate control is still needed, use verapamil or selective beta-1 blockers (metoprolol) cautiously.',
    examinationPearl:
      'Irregularly irregular ≠ automatically AF! Always zoom in on leads II and V1 for >=3 distinct P waves with flat baselines (MAT) — DC cardioversion FAILS in MAT!',
    commonExaminationTrap:
      'Attempting electrical cardioversion or initiating long-term anticoagulation for misdiagnosed "AF" that is actually COPD-driven MAT.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'ECG confirmation of AF vs irregular atrial tachycardias' },
      { id: 'esc-2019-svt', section: 'Multifocal atrial tachycardia diagnosis and therapy' },
    ],
    structuredOverrides: {
      rhythm: 'Compare chaotic fibrillatory baseline of AF against >=3 discrete P-wave morphologies with isoelectric intervals in MAT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-026',
    caseKey: 'ECG_003',
    ecgDomain: 'management',
    title: 'ESC 2024 CHA2DS2-VA Score vs ACC/AHA 2023 CHA2DS2-VASc — Sex Category Removal in ESC 2024',
    scenarioBody:
      'A 63-year-old woman with newly confirmed non-valvular atrial fibrillation (linked ECG) has well-controlled hypertension on perindopril, no diabetes, no heart failure, no vascular disease, and no history of stroke/TIA. Her CHA2DS2-VASc score is 2 (1 for hypertension + 1 for female sex), whereas her CHA2DS2-VA score is 1 (hypertension alone). How do the 2024 ESC AF Guidelines and 2023 ACC/AHA AF Guidelines compare regarding oral anticoagulation in this patient?',
    patientDemographics: '63-year-old female with newly diagnosed paroxysmal AF',
    medicalHistory: 'Hypertension only; no DM, HF, stroke/TIA, or vascular disease; eGFR 82 mL/min/1.73m².',
    clinicalExamination: 'HR 78 bpm irregularly irregular, BP 128/76 mmHg.',
    investigations: [
      { parameter: 'CHA2DS2-VA (ESC 2024)', siValue: '1 (Hypertension)', flag: 'High' },
      { parameter: 'CHA2DS2-VASc (ACC/AHA 2023)', siValue: '2 (Hypertension + Female sex)', flag: 'High' },
    ],
    options: [
      'Both ESC 2024 and ACC/AHA 2023 give a Class I recommendation for mandatory oral anticoagulation because female sex independently doubles thromboembolic risk at age 63',
      'ESC 2024 removed sex category (adopting CHA2DS2-VA): score >=2 is Class I and score 1 is Class IIa ("should be considered"), aligning functionally with ACC/AHA 2023 where CHA2DS2-VASc 2 in women (1 non-sex risk factor) is Class IIa',
      'ESC 2024 recommends aspirin 75 mg daily as an acceptable alternative for CHA2DS2-VA = 1',
      'ACC/AHA 2023 recommends warfarin over DOACs whenever only 1 non-sex risk factor is present',
      'Neither guideline permits anticoagulation until age >=65 years',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A headline update in the 2024 ESC AF Guidelines is removal of the female sex criterion to create the sexless CHA2DS2-VA score (since female sex is an age-dependent risk modifier rather than an independent risk factor): OAC is Class I for CHA2DS2-VA >=2 and Class IIa ("should be considered") for CHA2DS2-VA = 1. This aligns clinically with the 2023 ACC/AHA AF Guidelines, where 1 non-sex risk factor (CHA2DS2-VASc = 1 in men, 2 in women) carries a Class IIa recommendation for OAC (DOAC preferred over VKA).',
    incorrectOptionExplanations: {
      '0': 'Female sex alone is not an independent stroke risk factor; 1 non-sex risk factor (hypertension) is Class IIa, not Class I.',
      '1': 'Correct: ESC 2024 CHA2DS2-VA = 1 (Class IIa) aligns clinically with ACC/AHA 2023 CHA2DS2-VASc = 2 in women (Class IIa).',
      '2': 'Antiplatelet monotherapy (aspirin) is explicitly Class III (not recommended) for stroke prevention in AF in both guidelines.',
      '3': 'DOACs are Class I preferred over VKAs in all eligible non-valvular AF patients (except mechanical valves and moderate-to-severe rheumatic mitral stenosis).',
      '4': 'Anticoagulation can be started at any age when thromboembolic risk factors are present (e.g. CHA2DS2-VA >=1–2).',
    },
    pathophysiology:
      'Left atrial appendage stasis, endothelial dysfunction, and hypercoagulability in AF drive cardioembolic stroke risk primarily via non-sex vascular/age/HF comorbidities.',
    clinicalManagementImplications:
      'Discuss Class IIa DOAC initiation (apixaban, rivaroxaban, edoxaban, or dabigatran) alongside strict BP control and modifiable bleeding risk optimisation; never prescribe aspirin for AF stroke prevention.',
    examinationPearl:
      '2024 ESC AF major change: CHA2DS2-VASc -> CHA2DS2-VA! Score >=2 = Class I OAC; Score 1 = Class IIa OAC. Aspirin for AF stroke prevention = Class III Harm/No Benefit.',
    commonExaminationTrap:
      'Treating female sex + 1 risk factor (old CHA2DS2-VASc = 2) as a Class I mandatory indication rather than Class IIa (1 non-sex risk factor / CHA2DS2-VA = 1).',
    difficulty: 'Advanced',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'CHA2DS2-VA stroke risk stratification' },
      { id: 'acc-aha-2023-af', section: 'Anticoagulation thresholds by annual stroke risk' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Assess CHA2DS2-VA (=1 -> Class IIa DOAC consideration) and optimise hypertension control.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-027',
    caseKey: 'ECG_003',
    ecgDomain: 'management',
    title: 'Early Rhythm Control in Recent-Onset Atrial Fibrillation — EAST-AFNET 4 Trial Evidence',
    scenarioBody:
      'A 68-year-old man with hypertension, diabetes, and mild HFrEF (LVEF 44%) presents with newly diagnosed atrial fibrillation (linked ECG) detected 6 weeks ago. His ventricular rate is controlled at 76 bpm on bisoprolol and he has minimal palpitations (EHRA class I–IIa). Based on the EAST-AFNET 4 trial and 2024 ESC / 2023 ACC/AHA AF Guidelines, what is the clinical benefit of initiating an early rhythm-control strategy (antiarrhythmic drugs or catheter ablation) in addition to anticoagulation and rate control?',
    patientDemographics: '68-year-old male with recent-onset AF (<1 year) and CV comorbidities',
    medicalHistory: 'Hypertension, type 2 diabetes, LVEF 44%; AF diagnosed 6 weeks ago.',
    clinicalExamination: 'HR 76 bpm irregularly irregular, BP 126/74 mmHg, euvolaemic.',
    investigations: [
      { parameter: 'LVEF', siValue: '44%', referenceRange: '>=55%', flag: 'Low' },
      { parameter: 'CHA2DS2-VA score', siValue: '4', flag: 'High' },
    ],
    options: [
      'Early rhythm control offers no prognostic benefit over rate control in asymptomatic or mildly symptomatic recent-onset AF',
      'Early rhythm control within 12 months of diagnosis reduces the composite risk of cardiovascular death, stroke, or hospitalisation for heart failure/ACS (HR 0.79 in EAST-AFNET 4) while anticoagulation is continued',
      'Early rhythm control permits safe discontinuation of oral anticoagulation after 3 months of sinus rhythm',
      'Flecainide is the preferred first-line antiarrhythmic drug in this patient despite LVEF 44%',
      'Early rhythm control is strictly reserved for patients younger than 60 years with EHRA class IV symptoms',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The landmark EAST-AFNET 4 trial demonstrated that early rhythm control (within 1 year of AF diagnosis) in patients with cardiovascular risk factors significantly reduced the primary composite endpoint of CV death, stroke, or hospitalisation for worsening HF/ACS (HR 0.79; P=0.005) compared with usual care — even in mildly symptomatic or asymptomatic patients — provided oral anticoagulation is maintained according to stroke risk.',
    incorrectOptionExplanations: {
      '0': 'Older trials (AFFIRM) did not mandate continued anticoagulation and enrolled chronic AF; EAST-AFNET 4 proved early rhythm control improves hard cardiovascular outcomes.',
      '1': 'Correct: EAST-AFNET 4 showed a 21% relative risk reduction in hard CV outcomes with early rhythm control + continued anticoagulation.',
      '2': 'Oral anticoagulation MUST be continued based on CHA2DS2-VA risk regardless of apparent sinus rhythm maintenance (Class I).',
      '3': 'Class IC agents (flecainide/propafenone) are strictly contraindicated in structural heart disease / LV systolic dysfunction (LVEF 44%) due to CAST proarrhythmic mortality risk.',
      '4': 'EAST-AFNET 4 specifically enrolled older patients with CV comorbidities (mean age 70) and showed benefit across asymptomatic and symptomatic subgroups.',
    },
    pathophysiology:
      'Early restoration of sinus rhythm halts progressive atrial electrical and structural remodelling ("AF begets AF"), preserves AV synchrony, and reduces heart failure progression and thromboembolic stasis.',
    clinicalManagementImplications:
      'Discuss early rhythm control (catheter ablation or amiodarone/dofetilide depending on LVEF and substrate; avoid Class IC in LVEF 44%) while maintaining lifelong DOAC therapy.',
    examinationPearl:
      'EAST-AFNET 4 transformed AF management: Recent-onset AF (<12 months) + CV risk factors = Early Rhythm Control reduces CV death/stroke/HF hospitalisation (HR 0.79), AND always KEEP the DOAC!',
    commonExaminationTrap:
      'Stopping DOAC therapy after successful cardioversion or ablation in a patient with CHA2DS2-VA >=2, or prescribing flecainide with LVEF 44%.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'Early rhythm control (EAST-AFNET 4)' },
      { id: 'acc-aha-2023-af', section: 'Early rhythm control in recent-onset AF' },
    ],
    trialReferenceIds: ['trial-east-afnet-4'],
    structuredOverrides: {
      nextManagementStep: 'Continue DOAC + GDMT for HFmrEF and consider early rhythm control (catheter ablation or safe AAD).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-028',
    caseKey: 'ECG_003',
    ecgDomain: 'measurement',
    title: 'Ventricular Rate Estimation in Irregular Atrial Fibrillation — Avoiding Single RR Interval Errors',
    scenarioBody:
      'A junior doctor attempts to estimate the mean ventricular rate on a standard 10-second 25 mm/s 12-lead ECG showing atrial fibrillation (linked recording) by measuring a single shortest RR interval of 3 large squares (600 ms) and reporting a resting rate of 100 bpm. However, counting all QRS complexes across the entire 10-second rhythm strip yields 13 QRS complexes. What is the true mean ventricular rate, and why is the 300/large-squares shortcut invalid in AF?',
    patientDemographics: '70-year-old male with persistent AF',
    medicalHistory: 'Persistent AF on bisoprolol 5 mg daily.',
    clinicalExamination: 'BP 128/76 mmHg, asymptomatic.',
    investigations: [
      { parameter: 'Total QRS complexes in 10 s strip', siValue: '13 complexes', flag: 'Normal' },
      { parameter: 'Shortest single RR interval', siValue: '600 ms (3 large squares)', flag: 'Normal' },
    ],
    options: [
      'True mean rate is 100 bpm; the shortest RR interval always defines clinical rate control',
      'True mean rate is 78 bpm (13 x 6); because RR intervals vary irregularly in AF, rate must be calculated by counting QRS complexes across a 10-second strip x 6 (or 6-second strip x 10)',
      'True mean rate is 130 bpm (13 x 10); standard 12-lead rhythm strips are 6 seconds long',
      'True mean rate is 65 bpm (13 x 5); 12-lead strips run for 12 seconds at 25 mm/s',
      'Ventricular rate cannot be measured on a 12-lead ECG in AF and requires an arterial line',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'A standard 25 mm/s 12-lead ECG spans 250 mm = 10 seconds (50 large squares). Because AF has continuously variable RR intervals, applying 300 / (single RR large squares) gives only an instantaneous beat-to-beat rate (here overestimating 100 bpm). Multiplying the total QRS complexes across the full 10-second rhythm strip by 6 (13 x 6 = 78 bpm) accurately estimates the mean ventricular rate — confirming lenient rate control (<110 bpm per RACE II).',
    incorrectOptionExplanations: {
      '0': 'Using the single shortest RR interval exaggerates the mean ventricular rate and risks unnecessary uptitration of beta-blockers causing symptomatic bradycardia.',
      '1': 'Correct: 13 complexes in 10 seconds x 6 = 78 bpm mean ventricular rate.',
      '2': 'Standard 12-lead ECG strips at 25 mm/s are 10 seconds (250 mm), not 6 seconds (multiplying by 10 applies only to a 6-second 30-large-square segment).',
      '3': '10 seconds x 6 = 60 seconds (not 12 seconds x 5).',
      '4': 'Surface ECG counting across 10 seconds (or 30–60 s rhythm strip) is the clinical standard.',
    },
    pathophysiology:
      'Variable concealed conduction of chaotic atrial impulses within the AV node produces irregular ventricular intervals; mean rate over >=10 seconds reflects true haemodynamic rate.',
    clinicalManagementImplications:
      'Accurate mean rate calculation avoids over-treating well-controlled AF (RACE II established lenient resting rate control <110 bpm as non-inferior to strict <80 bpm in asymptomatic patients with preserved LVEF).',
    examinationPearl:
      'Irregular rhythm (AF) = Count QRS complexes in full 10-second strip (50 large boxes at 25 mm/s) x 6! Never use 300/squares on a single RR interval in AF.',
    commonExaminationTrap:
      'Multiplying a 10-second ECG beat count by 10 instead of 6, or using the shortest single RR interval to diagnose "uncontrolled AF".',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2024-af', section: 'Heart rate measurement and lenient rate control (<110 bpm)' }],
    structuredOverrides: {
      heartRate: 'Mean rate = (QRS complexes in 10 s strip) x 6 = 78 bpm.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-029',
    caseKey: 'ECG_003',
    ecgDomain: 'diagnosis',
    title: 'Ashman Phenomenon in Atrial Fibrillation — Differentiating Aberrant Conduction from PVCs',
    scenarioBody:
      'A 67-year-old man with atrial fibrillation (linked recording) has a telemetry strip showing occasional isolated wide QRS complexes (132 ms) with a triphasic rSR′ morphology in V1, occurring consistently whenever a short RR interval immediately follows a long RR interval ("long–short" sequence), with no full compensatory pause and variable coupling intervals. What is the most likely electrophysiological mechanism of these wide beats?',
    patientDemographics: '67-year-old male with AF on cardiac telemetry',
    medicalHistory: 'Persistent AF, preserved LVEF 58%, no prior myocardial infarction.',
    clinicalExamination: 'Asymptomatic, BP 128/78 mmHg.',
    investigations: [
      { parameter: 'Wide beat morphology', siValue: 'rSR′ in V1 (RBBB pattern), QRS 132 ms', flag: 'Normal' },
      { parameter: 'Preceding cycle pattern', siValue: 'Long RR (1,080 ms) followed by short RR (460 ms)', flag: 'Normal' },
    ],
    options: [
      'Ashman phenomenon — physiological rate-dependent functional right bundle branch aberrancy following a long–short cycle sequence',
      'Polymorphic ventricular tachycardia requiring immediate IV magnesium and defibrillation',
      'Left ventricular papillary muscle PVCs requiring urgent catheter ablation',
      'Intermittent pre-excitation via a left lateral accessory pathway',
      'Brugada phenocopy induced by atrial fibrillation',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Ashman phenomenon is benign functional intraventricular aberration (most commonly RBBB morphology — triphasic rSR′ in V1 — because the right bundle branch has a longer refractory period than the left bundle branch). A preceding LONG RR cycle lengthens the His-Purkinje refractory period; an immediately following SHORT RR supraventricular impulse encounters the right bundle still refractory and conducts with RBBB aberrancy.',
    incorrectOptionExplanations: {
      '0': 'Correct: long–short RR cycle + RBBB (rSR′ in V1) + variable coupling + no full compensatory pause in AF = classic Ashman phenomenon.',
      '1': 'Polymorphic VT is a sustained/non-sustained multiform ventricular tachyarrhythmia with twisting axis, not isolated RBBB beats after long–short cycles.',
      '2': 'PVCs typically have fixed coupling intervals, monophasic/qR morphology in V1, and do not depend strictly on preceding long–short cycles.',
      '3': 'Pre-excitation shows slurred delta waves and short intervals without classic triphasic rSR′ aberrancy triggered specifically by long–short cycles.',
      '4': 'Brugada phenocopy causes coved ST elevation in V1–V2, not isolated long–short RBBB beats.',
    },
    pathophysiology:
      'Refractory period of the His-Purkinje system is directly proportional to the preceding cycle length; because the RBB normally has a longer refractory period than the LBB, a sudden long–short transition blocks the RBB transiently.',
    clinicalManagementImplications:
      'Recognise Ashman aberrancy as a benign consequence of AF cycle-length variability; do NOT prescribe antiarrhythmics (e.g. lidocaine/amiodarone) or activate VT protocols for Ashman beats.',
    examinationPearl:
      'Ashman phenomenon clues in AF: (1) Long–short preceding RR cycle, (2) RBBB morphology (triphasic rSR′ in V1), (3) Initial QRS vector identical to narrow beats, (4) No compensatory pause.',
    commonExaminationTrap:
      'Mistaking runs of Ashman aberrancy during rapid AF for non-sustained VT and giving IV amiodarone or lidocaine unnecessarily.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2024-af', section: 'Differential diagnosis of wide QRS complexes during AF' }],
    structuredOverrides: {
      qrsMorphology: 'Intermittent triphasic rSR′ beats in V1 following long–short cycles represent benign Ashman aberrancy.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-030',
    caseKey: 'ECG_003',
    ecgDomain: 'management',
    title: 'DOAC Dosing Precision in Atrial Fibrillation — Apixaban Two-of-Three Dose-Reduction Rule',
    scenarioBody:
      'An 81-year-old man weighing 74 kg with newly diagnosed atrial fibrillation (linked ECG) and hypertension has a serum creatinine of 115 µmol/L (1.30 mg/dL) and CrCl 56 mL/min. He has no prior major bleeding. You select apixaban for stroke prevention. What is the correct guideline-recommended apixaban dose for this patient?',
    patientDemographics: '81-year-old male, 74 kg, newly diagnosed AF',
    medicalHistory: 'Hypertension, CHA2DS2-VA 3; no history of GI bleed or intracranial haemorrhage.',
    clinicalExamination: 'BP 132/76 mmHg, HR 74 bpm irregularly irregular.',
    investigations: [
      { parameter: 'Serum creatinine', siValue: '115 µmol/L', conventionalValue: '1.30 mg/dL', referenceRange: '60–110 µmol/L', flag: 'High' },
      { parameter: 'Cockcroft-Gault CrCl', siValue: '56 mL/min', flag: 'Normal' },
    ],
    options: [
      'Apixaban 2.5 mg twice daily because age >=80 years alone mandates dose reduction',
      'Apixaban 2.5 mg twice daily because elderly men have higher bleeding risk on standard dose',
      'Apixaban 5 mg once daily to balance stroke and bleeding risk',
      'Apixaban 5 mg twice daily — he meets ONLY ONE of the three required dose-reduction criteria (age >=80 y, weight <=60 kg, creatinine >=133 µmol/L [1.5 mg/dL])',
      'Apixaban is contraindicated when CrCl is <60 mL/min; switch to warfarin',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Apixaban dose reduction to 2.5 mg twice daily requires AT LEAST TWO of three criteria: (1) Age >=80 years, (2) Body weight <=60 kg, (3) Serum creatinine >=133 µmol/L (1.5 mg/dL) — OR CrCl 15–29 mL/min. This patient meets only ONE criterion (age 81; weight is 74 kg >60 kg; creatinine is 115 µmol/L <133 µmol/L). Off-label under-dosing to 2.5 mg BD increases ischaemic stroke risk without reducing major bleeding (ESC 2024 & EHRA 2021 NOAC Guide).',
    incorrectOptionExplanations: {
      '0': 'Age >=80 alone does NOT qualify for apixaban 2.5 mg BD; >=2 of 3 criteria are strictly required.',
      '1': 'Inappropriate off-label dose reduction significantly increases stroke and all-cause mortality without protecting against major haemorrhage.',
      '2': 'Apixaban is strictly twice-daily due to its ~12-hour half-life; once-daily dosing causes prolonged subtherapeutic troughs.',
      '3': 'Correct: only 1 of 3 criteria met -> full standard dose apixaban 5 mg twice daily.',
      '4': 'Apixaban has the lowest renal clearance (~27%) of the DOACs and is approved down to CrCl 15 mL/min.',
    },
    pathophysiology:
      'Subtherapeutic Factor Xa inhibition from unjustified DOAC dose reduction leaves patients exposed to left atrial appendage thrombus formation and cardioembolic stroke.',
    clinicalManagementImplications:
      'Always verify strict label-based DOAC dosing criteria (using Cockcroft-Gault CrCl, NOT eGFR) and document weight, age, and creatinine explicitly.',
    examinationPearl:
      'Apixaban 2.5 mg BD requires >=2 of 3 "ABC" criteria: Age >=80, Body weight <=60 kg, Creatinine >=133 µmol/L (1.5 mg/dL) — or CrCl 15–29 mL/min. Only 1 criterion = FULL 5 mg BD!',
    commonExaminationTrap:
      'Reflexively reducing apixaban to 2.5 mg BD simply because the patient is over 80 years old (one of the commonest real-world prescribing errors tested on EECC/ABIM).',
    difficulty: 'Specialist',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'DOAC dose reduction criteria and avoiding off-label under-dosing' },
      { id: 'ehra-2021-noac-guide', section: 'Apixaban 2-of-3 dose reduction rules' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Initiate full-dose apixaban 5 mg twice daily (only 1/3 reduction criteria met).',
    },
  }),
];
