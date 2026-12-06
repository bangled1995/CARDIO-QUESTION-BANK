import type { CardiologyEcgQuestionRecord } from '../types/ecg.ts';
import { buildPilotEcgQuestion, type PilotRecordingLink } from './ecgPilotDraftsHelpers.ts';

const LINK_006: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_006',
  caseCode: 'ECG-P3B-006',
  opaqueAssetId: 'ecg_a5b658f03daed',
  ecgCategory: 'Other supraventricular tachycardia',
  category: 'Arrhythmias',
  subcategory: 'Regular Supraventricular Tachycardia & Secondary ST Changes',
};

const LINK_007: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_007',
  caseCode: 'ECG-P3B-007',
  opaqueAssetId: 'ecg_a88d55476fab3',
  ecgCategory: 'Other supraventricular tachycardia',
  category: 'Electrophysiology and cardiac devices',
  subcategory: 'Paroxysmal SVT Mechanisms & Catheter Ablation',
};

const LINK_008: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_008',
  caseCode: 'ECG-P3B-008',
  opaqueAssetId: 'ecg_a7a03837edb86',
  ecgCategory: 'Ventricular ectopy or ventricular rhythm abnormality',
  category: 'Arrhythmias',
  subcategory: 'Premature Ventricular Complexes & Ectopy Burden',
};

const LINK_009: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_009',
  caseCode: 'ECG-P3B-009',
  opaqueAssetId: 'ecg_a3c46911632ae',
  ecgCategory: 'Ventricular ectopy or ventricular rhythm abnormality',
  category: 'Arrhythmias',
  subcategory: 'Ventricular Ectopy with Conduction Delay & Structural Risk',
};

const LINK_010: PilotRecordingLink = {
  caseId: 'cardio_ecg_pilot_010',
  caseCode: 'ECG-P3B-010',
  opaqueAssetId: 'ecg_abf3a3b1712e9',
  ecgCategory: 'AV conduction abnormality',
  category: 'Electrophysiology and cardiac devices',
  subcategory: 'First-Degree AV Block & Conduction Delay',
};

export const ECG_PILOT_DRAFTS_PART1B: CardiologyEcgQuestionRecord[] = [
  // RECORDING 006 — SVT WITH ST-T DEPRESSION
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_006_a',
    link: LINK_006,
    ecgDomain: 'diagnosis',
    title: 'Supraventricular Tachycardia with Secondary ST-Segment Depression',
    scenarioBody:
      'A 56-year-old woman presents to the emergency department with sudden-onset rapid palpitations and mild chest tightness beginning 45 minutes ago. She is alert and normotensive. Review the 12-lead ECG. How should ST-segment depression occurring DURING an episode of supraventricular tachycardia be interpreted?',
    patientDemographics: '56-year-old female presenting with sudden palpitations (simulated vignette)',
    medicalHistory: 'Episodic palpitations since age 40; non-smoker; no diabetes or prior CAD.',
    clinicalExamination: 'BP 118/74 mmHg, SpO2 99%, clear lungs.',
    investigations: [],
    options: [
      'Rate-related ST-segment depression during SVT is common and has low positive predictive value for obstructive CAD; repeat the 12-lead ECG after restoration of sinus rhythm',
      'ST-segment depression during SVT is pathognomonic for acute left main coronary occlusion requiring immediate fibrinolysis',
      'ST depression during SVT excludes AV nodal re-entrant tachycardia and proves ventricular tachycardia',
      'The ECG confirms benign sinus arrhythmia requiring no acute rhythm management',
      'ST depression during SVT mandates emergency coronary angiography before terminating the tachycardia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Diffuse or lateral ST-segment depression occurs frequently during rapid SVT due to subendocardial supply–demand mismatch and atrial repolarisation (Ta wave) overlap. It has low specificity for obstructive CAD in low-to-intermediate risk patients; terminate the tachycardia first and inspect the post-conversion 12-lead ECG.',
    incorrectOptionExplanations: {
      '0': 'Correct: terminate the SVT first and reassess symptoms, post-conversion ECG, and clinical CAD pretest probability.',
      '1': 'Fibrinolysis is contraindicated for ST depression and rate-related SVT repolarisation changes.',
      '2': 'Rate-related ST depression occurs frequently in AVNRT and AVRT and does not imply VT.',
      '3': 'This represents a supraventricular tachyarrhythmia with repolarisation shifts, not benign sinus arrhythmia.',
      '4': 'Terminating the SVT is the immediate priority; persistent post-conversion ischaemia or high risk guides subsequent CAD workup.',
    },
    pathophysiology:
      'Shortened diastole during rapid SVT reduces subendocardial perfusion time while increasing oxygen demand, causing transient ST depression even with unobstructed epicardial coronaries.',
    clinicalManagementImplications:
      'Obtain a 12-lead ECG immediately post-conversion; pursue CAD testing selectively if symptoms/ST changes persist in sinus rhythm or high baseline CV risk exists.',
    examinationPearl:
      'Rate-related ST depression and modest hs-troponin rise during uncomplicated SVT do NOT automatically signify Type 1 MI.',
    commonExaminationTrap:
      'Loading full ACS antithrombotic therapy for transient rate-related ST depression during paroxysmal SVT before restoring sinus rhythm.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Acute evaluation of SVT' },
      { id: 'esc-2023-acs', section: 'Type 2 MI vs Type 1 ACS' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Supraventricular tachycardia (with associated repolarisation/ectopic findings; verify on trace).',
      stSegmentAbnormalities: 'ST-segment depression present — reassess on post-conversion sinus ECG.',
      finalInterpretation: 'SVT with secondary/ischaemic-appearing ST-T changes requiring clinical correlation post-termination.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_006_b',
    link: LINK_006,
    ecgDomain: 'measurement',
    title: 'SVT Cycle Length (RR Interval) & RP Classification Measurement (Template)',
    scenarioBody:
      'On this authentic SVT tracing, use the digital calipers to measure the dominant RR interval (cycle length in ms) and inspect P-wave position relative to adjacent QRS complexes. How does the RP-to-PR relationship guide SVT mechanism classification?',
    patientDemographics: '56-year-old female with SVT (simulated vignette)',
    medicalHistory: 'Recurrent paroxysmal palpitations.',
    clinicalExamination: 'Haemodynamically stable.',
    investigations: [],
    options: [
      'Short-RP tachycardia (RP < PR) favours typical AVNRT or orthodromic AVRT, whereas long-RP tachycardia (RP > PR) favours atrial tachycardia, atypical AVNRT, or PJRT',
      'Short-RP tachycardia is diagnostic exclusively of sinus tachycardia',
      'RP interval is measured from the T-wave peak to the next S-wave nadir',
      'RR interval in ms is converted to bpm by dividing RR by 60',
      'RP classification is only valid when QRS duration exceeds 180 ms',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Dividing regular narrow-complex SVT into short-RP (RP < PR; RP <90 ms favouring typical AVNRT, RP ≥90 ms favouring orthodromic AVRT) versus long-RP (RP > PR: focal atrial tachycardia, atypical AVNRT, PJRT) rapidly narrows the electrophysiological differential.',
    incorrectOptionExplanations: {
      '0': 'Correct: short-RP vs long-RP classification systematically differentiates narrow-complex SVT mechanisms.',
      '1': 'Sinus tachycardia is a long-RP rhythm (normal PR shorter than RP).',
      '2': 'RP interval is measured from QRS onset (or R peak) to onset of the retrograde/atrial P wave.',
      '3': 'Heart rate (bpm) = 60,000 / RR (ms).',
      '4': 'RP classification applies primarily to regular narrow-complex SVTs.',
    },
    pathophysiology:
      'Retrograde atrial activation timing relative to ventricular depolarisation reflects fast-pathway versus accessory-pathway conduction time.',
    clinicalManagementImplications:
      'Record a continuous 12-lead ECG during vagal manoeuvres or adenosine to observe termination mechanics.',
    examinationPearl:
      'Specialist caliper validation of the RR cycle length on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Overlooking subtle pseudo-r′ in V1 or pseudo-S in inferior leads representing buried retrograde P waves.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Differential diagnosis of narrow QRS tachycardia' }],
    structuredInterpretationOverrides: {
      heartRate: 'Requires specialist RR interval measurement on calibrated trace.',
      finalInterpretation: 'SVT — awaiting specialist reference RR interval measurement.',
    },
    measurementChallenge: {
      parameter: 'rr_interval',
      unit: 'ms',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 20,
      specialistReferenceValidated: false,
      instruction:
        'Measure the cycle length (RR interval in ms) between two consecutive conducted supraventricular QRS complexes.',
      clinicalInterpretationGuidance:
        'Convert cycle length to bpm via 60,000 / RR (ms) and inspect V1/II/III/aVF for pseudo-r′/pseudo-S retrograde P waves.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_006_c',
    link: LINK_006,
    ecgDomain: 'management',
    title: 'Acute Step-Wise Termination of Haemodynamically Stable Regular SVT',
    scenarioBody:
      'A 56-year-old woman presents with regular narrow-complex supraventricular tachycardia (ECG shown). She is alert, BP 120/76 mmHg, SpO2 99%, without shock, acute pulmonary oedema, or ongoing severe ischaemia. What is the recommended first-line acute termination sequence?',
    patientDemographics: '56-year-old female in acute ED presentation (simulated vignette)',
    medicalHistory: 'No asthma or known pre-excitation; recurrent self-terminating palpitations.',
    clinicalExamination: 'Alert, BP 120/76 mmHg, warm extremities, clear chest.',
    investigations: [],
    options: [
      'Modified Valsalva manoeuvre first, followed by rapid IV adenosine bolus (6 mg, then 12 mg) with continuous 12-lead ECG recording if vagal manoeuvre fails',
      'Immediate unsynchronised 200 J defibrillation without sedation',
      'IV amiodarone 300 mg infusion over 20 minutes as first-line therapy',
      'Oral digoxin loading over 24 hours as first-line acute termination',
      'IV lidocaine bolus 100 mg because SVT responds preferentially to Class IB blockade',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2019 SVT and ACC/AHA/HRS 2015 SVT guidelines recommend vagal manoeuvres (specifically modified Valsalva, Class I) first for haemodynamically stable regular narrow-complex SVT, followed by rapid IV adenosine (6 mg → 12 mg, up to 18 mg per ESC) with continuous 12-lead ECG recording.',
    incorrectOptionExplanations: {
      '0': 'Correct: modified Valsalva (Class I) → IV adenosine (Class I) → IV verapamil/diltiazem or beta-blocker → synchronised cardioversion if refractory.',
      '1': 'Unsynchronised shocks risk R-on-T VF; synchronised cardioversion is for instability or drug-refractory SVT.',
      '2': 'Amiodarone is not first-line for stable narrow-complex SVT.',
      '3': 'Digoxin has slow onset and poor acute conversion efficacy.',
      '4': 'Lidocaine targets ventricular myocardium, not AV-nodal-dependent SVT.',
    },
    pathophysiology:
      'Vagal tone and adenosine A1-receptor stimulation transiently block AV nodal conduction, interrupting AVNRT and orthodromic AVRT.',
    clinicalManagementImplications:
      'Warn the patient of transient flushing/dyspnoea before adenosine, keep a defibrillator ready, and capture a continuous 12-lead strip.',
    examinationPearl:
      'Modified Valsalva (semi-recumbent strain + supine leg raise) roughly doubles acute conversion success compared with standard Valsalva.',
    commonExaminationTrap:
      'Failing to run a continuous 12-lead ECG during adenosine bolus, forfeiting valuable diagnostic unmasking of atrial flutter or AT.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Acute management of narrow QRS tachycardia' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Vagal manoeuvres and IV adenosine' },
    ],
    guidelineComparisonId: 'cmp-svt-ablation',
    structuredInterpretationOverrides: {
      rhythm: 'Regular narrow-complex SVT.',
      nextManagementStep: 'Modified Valsalva manoeuvre (Class I), followed by IV adenosine if persistent.',
    },
  }),

  // RECORDING 007 — PAROXYSMAL SVT
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_007_a',
    link: LINK_007,
    ecgDomain: 'diagnosis',
    title: 'Paroxysmal Supraventricular Tachycardia — Typical AVNRT vs Orthodromic AVRT',
    scenarioBody:
      'A 32-year-old woman experiences abrupt-onset, abrupt-offset episodes of rapid regular palpitations accompanied by prominent neck pounding ("frog sign"). Review this authentic paroxysmal SVT recording. Which mechanism most commonly accounts for regular short-RP narrow-complex PSVT with simultaneous atrial and ventricular activation?',
    patientDemographics: '32-year-old female graphic designer (simulated vignette)',
    medicalHistory: 'Recurrent paroxysmal palpitations since age 22; normal resting sinus ECG without delta waves.',
    clinicalExamination: 'BP 114/70 mmHg, rapid regular pulse, prominent jugular venous pulsations.',
    investigations: [],
    options: [
      'Typical slow-fast atrioventricular nodal re-entrant tachycardia (AVNRT)',
      'Antidromic atrioventricular re-entrant tachycardia',
      'Pre-excited atrial fibrillation over a manifest accessory pathway',
      'Idiopathic fascicular ventricular tachycardia',
      'Inappropriate sinus tachycardia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Typical slow-fast AVNRT is the commonest PSVT in young adults (~60%). Antegrade slow-pathway and rapid retrograde fast-pathway conduction activate atria and ventricles nearly simultaneously, generating cannon A waves ("frog sign") and retrograde P waves buried in or just after the QRS (pseudo-r′ in V1, pseudo-S in II/III/aVF).',
    incorrectOptionExplanations: {
      '0': 'Correct: typical slow-fast AVNRT produces near-simultaneous atrial and ventricular contraction ("frog sign").',
      '1': 'Antidromic AVRT conducts antegrade over an accessory pathway, yielding a maximally pre-excited WIDE QRS tachycardia.',
      '2': 'Pre-excited AF is an irregularly irregular wide-complex tachycardia.',
      '3': 'Fascicular VT is a wide-complex tachycardia with RBBB + left axis and AV dissociation.',
      '4': 'Inappropriate sinus tachycardia exhibits gradual warm-up and cool-down rather than abrupt paroxysmal onset.',
    },
    pathophysiology:
      'Dual AV nodal physiology enables a premature atrial beat to block in the fast pathway, conduct slowly down the slow pathway, and re-enter retrogradely up the recovered fast pathway.',
    clinicalManagementImplications:
      'Compare tachycardia and sinus ECGs side by side to detect subtle terminal QRS notches confirming retrograde P waves.',
    examinationPearl:
      'Neck pounding ("frog sign") from regular cannon A waves strongly favours typical AVNRT.',
    commonExaminationTrap:
      'Assuming absence of visible P waves rules out AVNRT when retrograde P waves are hidden inside the QRS in >50% of cases.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'AVNRT mechanism and ECG features' },
      { id: 'acc-aha-hrs-2015-svt', section: 'AVNRT clinical presentation' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Paroxysmal supraventricular tachycardia (narrow QRS; inspect V1/inferior leads for retrograde P waves).',
      finalInterpretation: 'Paroxysmal supraventricular tachycardia (typical AVNRT vs orthodromic AVRT).',
      differentialDiagnoses: 'Typical AVNRT; orthodromic AVRT; focal atrial tachycardia.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_007_b',
    link: LINK_007,
    ecgDomain: 'measurement',
    title: 'Paroxysmal SVT — Precise Ventricular Heart Rate Measurement (Template)',
    scenarioBody:
      'Measure the regular ventricular rate on this authentic paroxysmal SVT recording using the digital calipers (RR interval → 60,000 / RR). Why is exact tachycardia rate documentation valuable alongside 12-lead morphology?',
    patientDemographics: '32-year-old female with PSVT (simulated vignette)',
    medicalHistory: 'Recurrent PSVT episodes; awaiting electrophysiology consultation.',
    clinicalExamination: 'Stable, alert, BP 116/72 mmHg.',
    investigations: [],
    options: [
      'A regular narrow-complex rate strictly near 150 bpm raises strong suspicion for 2:1 atrial flutter, whereas typical AVNRT/AVRT commonly spans 150–220 bpm',
      'Any tachycardia faster than 130 bpm is automatically ventricular tachycardia',
      'Heart rate measurement eliminates the need to check QRS duration',
      'Sinus tachycardia cannot exceed 120 bpm in a 32-year-old adult',
      'Exact rate determines the CHA2DS2-VA anticoagulation score in AVNRT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Exact rate measurement guides differential prioritisation: a fixed ventricular rate near 150 bpm (RR ~400 ms) should always trigger a search for 2:1 typical atrial flutter, whereas AVNRT/AVRT commonly cycles between 150 and 220 bpm.',
    incorrectOptionExplanations: {
      '0': 'Correct: precise rate + morphology distinguishes 2:1 flutter from AVNRT/AVRT and sinus tachycardia.',
      '1': 'SVTs routinely exceed 150–200 bpm in young adults.',
      '2': 'QRS width is always essential to distinguish narrow-complex from wide-complex tachycardia.',
      '3': 'Maximal sinus rate in a 32-year-old approaches ~188 bpm.',
      '4': 'Isolated AVNRT without AF/AFL does not use CHA2DS2-VA anticoagulation.',
    },
    pathophysiology:
      'Tachycardia cycle length equals the sum of antegrade and retrograde limb conduction times in re-entrant SVTs.',
    clinicalManagementImplications:
      'Documenting tachycardia rate and ECG pattern informs EP study planning and reproducibility verification.',
    examinationPearl:
      'Specialist caliper validation of exact heart rate on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Estimating rate by eyeballing squares at 50 mm/s paper speed without verifying calibration.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    guidelineIds: [{ id: 'esc-2019-svt', section: 'Diagnostic evaluation of PSVT' }],
    structuredInterpretationOverrides: {
      heartRate: 'Requires specialist RR/heart rate measurement on calibrated trace.',
      finalInterpretation: 'Paroxysmal SVT — awaiting specialist reference heart rate validation.',
    },
    measurementChallenge: {
      parameter: 'heart_rate',
      unit: 'bpm',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 3,
      specialistReferenceValidated: false,
      instruction:
        'Use the digital calipers to measure RR interval (ms) during tachycardia and report ventricular heart rate (bpm = 60,000 / RR).',
      clinicalInterpretationGuidance:
        'Regular rate near 150 bpm warrants careful inspection for 2:1 atrial flutter waves; AVNRT/AVRT typically presents at 150–220 bpm.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_007_c',
    link: LINK_007,
    ecgDomain: 'management',
    title: 'Definitive PSVT Catheter Ablation & Pre-Excited AF Contraindications',
    scenarioBody:
      'A 32-year-old woman has recurrent symptomatic paroxysmal SVT (ECG shown) causing three ED visits in 6 months despite oral beta-blocker therapy. She plans pregnancy next year and desires a curative option. Her baseline sinus ECG is also screened for pre-excitation (delta waves). What is the most appropriate long-term management recommendation?',
    patientDemographics: '32-year-old female planning pregnancy with recurrent PSVT (simulated vignette)',
    medicalHistory: 'Three ED visits requiring IV adenosine; wishes to avoid chronic drugs during pregnancy.',
    clinicalExamination: 'Normal cardiovascular exam in sinus rhythm.',
    investigations: [],
    options: [
      'Recommend elective electrophysiology study and catheter ablation (Class I, >95% cure rate), noting that AV nodal blockers (adenosine/verapamil/diltiazem/digoxin) are strictly contraindicated if pre-excited AF ever occurs',
      'Advise lifelong amiodarone prior to conception as first-line curative therapy',
      'Treat exclusively with IV verapamil if she ever develops irregular wide-complex pre-excited AF',
      'Defer catheter ablation indefinitely because success rates for AVNRT/AVRT ablation are below 50%',
      'Initiate lifelong DOAC anticoagulation for uncomplicated AVNRT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2019 SVT and ACC/AHA/HRS 2015 SVT guidelines strongly recommend (Class I) catheter ablation as first-line definitive therapy for symptomatic recurrent AVNRT or AVRT (>95% cure rate, especially helpful before pregnancy). If manifest WPW is present and pre-excited AF occurs, AV nodal blockers (adenosine, verapamil, diltiazem, digoxin, beta-blockers, and IV amiodarone per ESC 2019) are Class III Harm because they can precipitate VF.',
    incorrectOptionExplanations: {
      '0': 'Correct: catheter ablation is Class I curative therapy, and AV nodal blockers are strictly avoided in pre-excited AF.',
      '1': 'Amiodarone is teratogenic and inappropriate for benign PSVT in a woman planning pregnancy.',
      '2': 'IV verapamil in pre-excited AF risks precipitating VF (Class III Harm).',
      '3': 'Catheter ablation achieves >95% long-term cure for typical AVNRT and orthodromic AVRT.',
      '4': 'Anticoagulation is not indicated for isolated AVNRT/AVRT without AF/AFL.',
    },
    pathophysiology:
      'Slow-pathway modification or accessory-pathway ablation eliminates the re-entry substrate permanently.',
    clinicalManagementImplications:
      'Always obtain a post-conversion sinus rhythm 12-lead ECG to screen for manifest ventricular pre-excitation.',
    examinationPearl:
      'In pre-excited AF, use synchronised DC cardioversion (unstable) or IV procainamide/ibutilide (stable)—NEVER verapamil, diltiazem, digoxin, or adenosine.',
    commonExaminationTrap:
      'Forgetting ESC 2019 SVT specifically downgraded IV amiodarone to Class III (harm) in acute pre-excited AF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2019-svt', section: 'Catheter ablation of AVNRT/AVRT & pre-excited AF' },
      { id: 'acc-aha-hrs-2015-svt', section: 'Catheter ablation in recurrent PSVT' },
    ],
    guidelineComparisonId: 'cmp-svt-ablation',
    structuredInterpretationOverrides: {
      rhythm: 'Paroxysmal SVT.',
      nextManagementStep: 'Refer for Class I catheter ablation prior to pregnancy; verify baseline sinus ECG for delta waves.',
    },
  }),

  // RECORDING 008 — PREMATURE VENTRICULAR COMPLEXES
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_008_a',
    link: LINK_008,
    ecgDomain: 'diagnosis',
    title: 'Premature Ventricular Complexes — Wide Ectopic Beats & Compensatory Pause',
    scenarioBody:
      'A 49-year-old man reports intermittent sensations of a "skipped beat" or brief thump in the chest, mainly at rest in the evening. Inspect the rhythm strip and corresponding 12-lead morphology carefully. What is the key electrocardiographic finding?',
    patientDemographics: '49-year-old male accountant (simulated vignette)',
    medicalHistory: 'No syncope, angina, or family history of SCD; drinks 4 espressos daily.',
    clinicalExamination: 'BP 124/78 mmHg, regular baseline pulse with occasional premature beat followed by a brief pause.',
    investigations: [],
    options: [
      'Sinus rhythm with premature ventricular complexes (PVCs) showing wide bizarre QRS morphology, discordant ST-T segments, and no preceding premature P wave',
      'Second-degree Mobitz type II AV block with dropped narrow QRS complexes',
      'Atrial fibrillation with rapid ventricular response',
      'Intermittent pre-excitation with progressively shortening PR intervals',
      'Sinus arrest with prolonged asystolic pauses >3 seconds',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Baseline sinus rhythm is interrupted by premature wide QRS complexes lacking a preceding premature atrial P wave, accompanied by discordant ST-T polarity and a compensatory pause—diagnostic of premature ventricular complexes (PVCs).',
    incorrectOptionExplanations: {
      '0': 'Correct: premature wide ectopic QRS without preceding premature P wave and discordant ST-T confirms PVCs.',
      '1': 'Mobitz II presents as non-conducted sinus P waves with dropped QRS complexes, not premature wide complexes.',
      '2': 'Baseline rhythm is regular sinus rhythm with intact P waves, not AF.',
      '3': 'Intermittent WPW displays a preceding sinus P wave with a short PR interval and delta wave.',
      '4': 'The pause after a PVC is a compensatory pause because the sinus node is not reset, not sinus arrest.',
    },
    pathophysiology:
      'PVCs arise from ectopic ventricular foci depolarising myocardium outside the His-Purkinje system, producing slow cell-to-cell conduction (wide QRS) and secondary repolarisation discordance.',
    clinicalManagementImplications:
      'Document PVC morphology on a 12-lead ECG because outflow-tract versus non-outflow-tract origin informs structural risk and ablation planning.',
    examinationPearl:
      'A full compensatory pause occurs when the PVC fails to reset the sinus node, so the interval enclosing the PVC equals 2 × baseline sinus PP.',
    commonExaminationTrap:
      'Confusing a PVC compensatory pause with sinus arrest or AV block.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Diagnostic evaluation of PVCs' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'PVC evaluation' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Sinus rhythm with premature ventricular complexes (PVCs).',
      qrsMorphology: 'Narrow baseline sinus QRS with intermittent wide ectopic ventricular complexes.',
      finalInterpretation: 'Sinus rhythm with premature ventricular complexes.',
      differentialDiagnoses: 'Premature ventricular complexes; aberrantly conducted premature atrial complexes.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_008_b',
    link: LINK_008,
    ecgDomain: 'measurement',
    title: 'PVC QRS Duration & Coupling Interval Measurement (Template)',
    scenarioBody:
      'Using the digital calipers on this authentic ECG recording, measure the QRS duration of the ectopic complex and compare it against the baseline sinus QRS duration. Why is measuring ectopic QRS width clinically important in PVC risk stratification?',
    patientDemographics: '49-year-old male with symptomatic PVCs (simulated vignette)',
    medicalHistory: 'Intermittent palpitations; undergoing baseline ECG and Holter evaluation.',
    clinicalExamination: 'Normal cardiovascular examination.',
    investigations: [],
    options: [
      'Wider ectopic QRS duration (especially >150 ms) and epicardial/non-outflow-tract morphology correlate with higher risk of PVC-induced cardiomyopathy when burden is high',
      'Ectopic QRS duration <80 ms confirms ventricular origin over supraventricular origin',
      'QRS duration should be measured strictly from P-wave onset to T-wave peak',
      'At 25 mm/s paper speed, 3 small squares equal 200 ms',
      'QRS duration has no diagnostic relevance once a single PVC is seen',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Prolonged PVC QRS duration (particularly >150 ms), interpolated beats, high daily burden (>10–15%), and epicardial origin increase ventricular dyssynchrony and predict PVC-induced LV systolic dysfunction.',
    incorrectOptionExplanations: {
      '0': 'Correct: wider PVC QRS duration (>150 ms) amplifies mechanical dyssynchrony and cardiomyopathy risk.',
      '1': 'QRS <80 ms is narrow and supraventricular; ventricular ectopy characteristically widens QRS ≥120 ms.',
      '2': 'QRS duration is measured strictly from earliest QRS onset to the J-point.',
      '3': 'At 25 mm/s, 3 small squares = 120 ms (5 small squares = 200 ms).',
      '4': 'PVC QRS width, coupling interval, and axis provide vital mechanistic and prognostic clues.',
    },
    pathophysiology:
      'Slow transmyocardial spread away from the specialised conduction system prolongs QRS duration and causes dyssynchronous LV contraction.',
    clinicalManagementImplications:
      'Combine 12-lead ectopic morphology/QRS width with 24-hour ambulatory Holter burden and transthoracic echocardiography.',
    examinationPearl:
      'Specialist caliper validation of exact QRS duration on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Measuring QRS duration in only one lead where the initial or terminal vector is isoelectric.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 120,
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'PVC-induced cardiomyopathy risk factors' }],
    structuredInterpretationOverrides: {
      qrsDuration: 'Requires specialist measurement of baseline sinus and ectopic PVC QRS durations (ms).',
      finalInterpretation: 'Sinus rhythm with PVCs — awaiting specialist QRS duration validation.',
    },
    measurementChallenge: {
      parameter: 'qrs_duration',
      unit: 'ms',
      targetLead: 'V2',
      referenceValue: null,
      toleranceAbs: 12,
      specialistReferenceValidated: false,
      instruction:
        'Measure the ectopic PVC QRS duration from earliest deflection to J-point using the digital calipers (ms).',
      clinicalInterpretationGuidance:
        'PVCs typically have QRS ≥120 ms; PVC QRS >150 ms alongside burden >10% increases risk of reversible PVC-induced LV dysfunction.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_008_c',
    link: LINK_008,
    ecgDomain: 'management',
    title: 'Management of High-Burden Monomorphic PVCs & PVC-Induced Cardiomyopathy',
    scenarioBody:
      'A 51-year-old man with monomorphic PVCs (ECG shown) undergoes 24-hour Holter monitoring demonstrating an 18% monomorphic PVC burden. Transthoracic echocardiography reveals newly reduced LVEF of 43% with mild LV dilatation; coronary CT angiography shows normal coronaries and cardiac MRI shows no late gadolinium enhancement. What is the most appropriate next management step?',
    patientDemographics: '51-year-old male with 18% PVC burden and LVEF 43% (simulated vignette)',
    medicalHistory: 'Mild exertional fatigue; no coronary artery disease or myocardial scar on CMR.',
    clinicalExamination: 'BP 126/78 mmHg, frequent ectopy, euvolaemic.',
    investigations: [
      { parameter: '24-h Holter PVC Burden', siValue: '18%', referenceRange: '<1% (cardiomyopathy risk >10%)', flag: 'High' },
      { parameter: 'LVEF (TTE)', siValue: '43%', referenceRange: '≥55%', flag: 'Low' },
      { parameter: 'Cardiac MRI LGE', siValue: 'Absent (no myocardial scar)', referenceRange: 'Absent', flag: 'Normal' },
    ],
    options: [
      'Recommend catheter ablation of the dominant monomorphic PVC focus (Class I in ESC 2022) alongside guideline-directed heart failure medical therapy',
      'Reassure and discharge without follow-up because PVCs never impair LV systolic function',
      'Implant a primary prevention dual-chamber ICD immediately before treating the reversible PVC burden',
      'Start flecainide monotherapy without evaluating LV recovery',
      'Prescribe digoxin to suppress ventricular ectopy',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In unexplained LV systolic dysfunction (LVEF <50%) with high monomorphic PVC burden (>10%, here 18%) and no myocardial scar, PVC-induced cardiomyopathy is strongly suspected. ESC 2022 VA/SCD guidelines assign a Class I recommendation for catheter ablation of the predominant PVC focus (and AHA/ACC/HRS 2017 recommends ablation or suppression), frequently normalising LVEF.',
    incorrectOptionExplanations: {
      '0': 'Correct: catheter ablation is Class I for cardiomyopathy suspected to be predominantly caused by frequent monomorphic PVCs.',
      '1': 'High PVC burden (>10–15%) is an established reversible cause of cardiomyopathy requiring intervention.',
      '2': 'LVEF is 43% (above ≤35% primary prevention threshold) and the cause is potentially reversible.',
      '3': 'Class IC drugs are cautioned in reduced LVEF when catheter ablation offers curative Class I therapy.',
      '4': 'Digoxin does not suppress PVCs and may worsen ventricular ectopy.',
    },
    pathophysiology:
      'Chronic ventricular dyssynchrony and abnormal calcium handling induce adverse LV remodelling that typically reverses once PVC burden falls below 5–10%.',
    clinicalManagementImplications:
      'Obtain 24-h Holter + TTE in frequent PVCs; monitor serially if burden >10% with normal LVEF, and pursue ablation if LVEF declines.',
    examinationPearl:
      'PVC burden >10% is the key threshold for screening/monitoring PVC-induced cardiomyopathy; catheter ablation is Class I when monomorphic PVCs drive LV dysfunction.',
    commonExaminationTrap:
      'Rushing to ICD implantation or dismissing frequent PVCs without quantifying 24-hour burden and LVEF.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 125,
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'PVC-induced cardiomyopathy — Class I catheter ablation' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'PVC-induced cardiomyopathy management' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Sinus rhythm with frequent monomorphic PVCs.',
      nextManagementStep: 'Catheter ablation of dominant PVC focus (Class I) + HF GDMT and repeat LVEF assessment.',
    },
  }),

  // RECORDING 009 — PVC + INCOMPLETE RBBB
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_009_a',
    link: LINK_009,
    ecgDomain: 'diagnosis',
    title: 'Ventricular Ectopy Superimposed on Baseline Incomplete Right Bundle Branch Block',
    scenarioBody:
      'A 57-year-old man presents for evaluation of intermittent palpitations. Inspect both the baseline conducted beats (especially lead V1) and the premature ectopic beats across the 12-lead ECG. Which paired interpretation best describes this tracing?',
    patientDemographics: '57-year-old male outpatient (simulated vignette)',
    medicalHistory: 'Hypertension; intermittent palpitations; no syncope.',
    clinicalExamination: 'BP 132/80 mmHg, normal S1/S2 without fixed wide splitting.',
    investigations: [],
    options: [
      'Sinus rhythm with baseline incomplete right bundle branch block pattern (rSr′ in V1 with QRS <120 ms) and premature ventricular complexes',
      'Complete left bundle branch block with Mobitz type II AV block',
      'Atrial flutter with 3:1 AV conduction and normal intraventricular conduction',
      'Persistent hyperkalaemia with sine-wave QRS complexes',
      'Ventricular demand pacing (VVI) with 100% capture',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Baseline conducted sinus complexes exhibit an rSr′ / rSR′ pattern in V1 with QRS duration <120 ms (incomplete RBBB), punctuated by premature wide ventricular complexes (PVCs) lacking preceding premature P waves.',
    incorrectOptionExplanations: {
      '0': 'Correct: baseline incomplete RBBB coexists with premature ventricular ectopy.',
      '1': 'LBBB produces a broad monophasic R wave in I/V6 and deep rS/QS in V1 with QRS ≥120 ms.',
      '2': 'Baseline sinus P waves are present, excluding atrial flutter.',
      '3': 'Sine-wave hyperkalaemia is a life-threatening diffuse ultra-wide rhythm.',
      '4': 'No ventricular pacing spikes precede the QRS complexes.',
    },
    pathophysiology:
      'Incomplete RBBB reflects modest delay in right bundle conduction while PVCs originate from an independent ectopic ventricular focus.',
    clinicalManagementImplications:
      'Verify whether an rSr′ in V1 represents benign IRBBB, high V1/V2 lead placement, Brugada pattern, or RV volume overload (e.g., secundum ASD).',
    examinationPearl:
      'Check for high V1/V2 lead placement (inverted P wave in V2) before diagnosing true incomplete RBBB, and auscultate for fixed S2 splitting.',
    commonExaminationTrap:
      'Misidentifying a baseline rSr′ in V1 as a Type 2 Brugada saddleback pattern.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 110,
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'ECG evaluation of PVCs and baseline conduction' }],
    structuredInterpretationOverrides: {
      rhythm: 'Sinus rhythm with premature ventricular complexes.',
      qrsMorphology: 'Baseline rSr′ pattern in V1 (incomplete RBBB) plus intermittent wide ectopic ventricular beats.',
      finalInterpretation: 'Sinus rhythm with incomplete RBBB and premature ventricular complexes.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_009_b',
    link: LINK_009,
    ecgDomain: 'measurement',
    title: 'Differentiating Incomplete vs Complete RBBB by Caliper QRS Duration (Template)',
    scenarioBody:
      'Use the digital calipers on the baseline conducted sinus complexes of this authentic ECG to measure QRS duration. What exact QRS duration cutoff separates incomplete RBBB from complete RBBB in adults?',
    patientDemographics: '57-year-old male outpatient (simulated vignette)',
    medicalHistory: 'Asymptomatic baseline conduction variant with occasional PVCs.',
    clinicalExamination: 'Normal cardiovascular exam.',
    investigations: [],
    options: [
      'Incomplete RBBB has QRS duration 110–119 ms (or <120 ms) with rsr′/rSr′ in V1–V2, whereas complete RBBB requires QRS ≥120 ms',
      'Incomplete RBBB requires QRS ≥150 ms, whereas complete RBBB requires QRS ≥200 ms',
      'Incomplete and complete RBBB are distinguished solely by PR interval length',
      'Any QRS duration >80 ms defines complete RBBB',
      'QRS duration is irrelevant if lead V1 has a positive R wave',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Complete RBBB requires QRS duration ≥120 ms with rsr′/rsR′/rSR′ in V1–V2 and wide slurred S waves (>40 ms) in I and V6. The same morphology with QRS duration <120 ms (110–119 ms) is classified as incomplete RBBB.',
    incorrectOptionExplanations: {
      '0': 'Correct: 120 ms (3 small squares at 25 mm/s) is the diagnostic boundary between incomplete and complete RBBB.',
      '1': '150 ms is a CRT response threshold for LBBB, not the incomplete vs complete RBBB boundary.',
      '2': 'PR interval reflects AV conduction, not bundle branch block completeness.',
      '3': 'Normal adult QRS duration spans 70–100 ms (up to <110 ms).',
      '4': 'Isolated tall R in V1 without QRS ≥120 ms may represent RVH, posterior MI, or WPW.',
    },
    pathophysiology:
      'Partial slowing in the right bundle delays terminal RV depolarisation slightly without extending total ventricular activation to ≥120 ms.',
    clinicalManagementImplications:
      'Accurate caliper measurement distinguishes benign IRBBB from complete RBBB (important when paired with fascicular block or syncope).',
    examinationPearl:
      'Specialist caliper validation of baseline sinus QRS duration on this authentic recording is required before numerical grading.',
    commonExaminationTrap:
      'Measuring the ectopic PVC QRS width instead of the conducted sinus QRS width when assessing baseline bundle branch block.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 115,
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Intraventricular conduction delay definitions' }],
    structuredInterpretationOverrides: {
      qrsDuration: 'Requires specialist measurement of conducted sinus QRS duration (ms) to verify <120 ms IRBBB threshold.',
      finalInterpretation: 'Incomplete RBBB + PVCs — awaiting specialist QRS duration validation.',
    },
    measurementChallenge: {
      parameter: 'qrs_duration',
      unit: 'ms',
      targetLead: 'V1',
      referenceValue: null,
      toleranceAbs: 12,
      specialistReferenceValidated: false,
      instruction:
        'Measure the QRS duration of a conducted baseline sinus complex in lead V1 using the digital calipers (ms).',
      clinicalInterpretationGuidance:
        'Confirm QRS <120 ms (<3 small squares at 25 mm/s) for incomplete RBBB versus ≥120 ms for complete RBBB.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_009_c',
    link: LINK_009,
    ecgDomain: 'management',
    title: 'PVC Risk Stratification & Contraindication to Class IC Drugs in Structural Heart Disease',
    scenarioBody:
      'A 62-year-old man with prior anterior MI (LVEF 38%) has symptomatic frequent PVCs (ECG shown). He takes bisoprolol, ramipril, eplerenone, and dapagliflozin. He asks whether a "stronger rhythm tablet" can eliminate his palpitations. Which pharmacologic strategy is CONTRAINDICATED (Class III Harm) for suppressing PVCs in this patient?',
    patientDemographics: '62-year-old male with ischaemic cardiomyopathy (simulated vignette)',
    medicalHistory: 'Prior anterior MI 2 years ago, LVEF 38%, symptomatic PVCs without sustained VT.',
    clinicalExamination: 'BP 118/72 mmHg, euvolaemic.',
    investigations: [
      { parameter: 'LVEF (TTE)', siValue: '38%', referenceRange: '≥55%', flag: 'Low' },
    ],
    options: [
      'Flecainide or propafenone (Class IC sodium-channel blockers)',
      'Optimising beta-blocker therapy',
      'Catheter ablation if symptomatic frequent monomorphic PVCs persist despite beta-blocker',
      'Amiodarone if symptomatic frequent PVCs remain refractory and ablation is unsuitable',
      'Checking and correcting serum potassium and magnesium plus excluding ongoing myocardial ischaemia',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Based on CAST and both ESC 2022 VA/SCD and AHA/ACC/HRS 2017 VA/SCD guidelines, Class IC sodium-channel blockers (flecainide, propafenone) are strictly contraindicated (Class III Harm) in ischaemic heart disease or structural myocardial scar because they significantly increase arrhythmic mortality despite suppressing PVCs.',
    incorrectOptionExplanations: {
      '0': 'Correct: Class IC drugs increase sudden cardiac death in post-MI/structural heart disease (CAST paradigm).',
      '1': 'Beta-blockers reduce both symptoms and mortality in ischaemic HFrEF.',
      '2': 'Catheter ablation is effective for refractory symptomatic monomorphic PVCs.',
      '3': 'Amiodarone has neutral mortality risk in HFrEF and may be used selectively.',
      '4': 'Reversible triggers (electrolytes, ischaemia) should always be addressed.',
    },
    pathophysiology:
      'Use-dependent sodium channel blockade slows conduction asymmetrically across healed infarct border zones, converting benign ectopy into lethal sustained re-entrant VT/VF.',
    clinicalManagementImplications:
      'Never chase cosmetic PVC suppression with Class IC agents in patients with CAD or reduced LVEF.',
    examinationPearl:
      'Remember CAST: "Suppressing post-MI PVCs with Class IC drugs killed patients." Always check for CAD/scar first.',
    commonExaminationTrap:
      'Treating symptomatic PVCs in a post-MI patient with flecainide because it works well in idiopathic RVOT PVCs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 120,
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Antiarrhythmic drug safety in CAD' },
      { id: 'aha-acc-hrs-2017-va-scd', section: 'Contraindications to Class IC agents' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Sinus rhythm with PVCs and baseline incomplete RBBB.',
      nextManagementStep: 'Strictly avoid Class IC drugs; optimise beta-blocker/GDMT, check electrolytes/ischaemia, consider ablation if refractory.',
    },
  }),

  // RECORDING 010 — FIRST-DEGREE AV BLOCK
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_010_a',
    link: LINK_010,
    ecgDomain: 'diagnosis',
    title: 'First-Degree AV Block — Fixed Prolonged PR Interval with 1:1 Conduction',
    scenarioBody:
      'A 64-year-old man taking verapamil for hypertension attends routine outpatient review. He feels completely well with no dizziness, presyncope, or exertional dyspnoea. Review the P-wave-to-QRS relationship across the rhythm strip. What is the primary conduction abnormality?',
    patientDemographics: '64-year-old male with hypertension (simulated vignette)',
    medicalHistory: 'Hypertension treated with verapamil SR 240 mg daily; no syncope.',
    clinicalExamination: 'BP 130/78 mmHg, regular pulse, normal heart sounds.',
    investigations: [],
    options: [
      'First-degree atrioventricular block (prolonged constant PR interval >200 ms with 1:1 AV conduction)',
      'Second-degree Mobitz type I (Wenckebach) AV block',
      'Second-degree Mobitz type II AV block',
      'Third-degree (complete) AV block with AV dissociation',
      'Accelerated junctional rhythm with retrograde P waves',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Every sinus P wave conducts to the ventricles (1:1 AV relationship) with a constant prolonged PR interval exceeding 200 ms (>1 large square at 25 mm/s), defining first-degree AV block.',
    incorrectOptionExplanations: {
      '0': 'Correct: constant PR >200 ms with every P wave followed by a QRS complex defines first-degree AV block.',
      '1': 'Mobitz I shows progressive PR lengthening until a P wave fails to conduct.',
      '2': 'Mobitz II shows intermittent non-conducted P waves with constant preceding PR intervals.',
      '3': 'Complete AV block shows complete dissociation between atrial P waves and an independent slower ventricular escape rhythm.',
      '4': 'Accelerated junctional rhythm lacks preceding sinus P waves driving each QRS.',
    },
    pathophysiology:
      'First-degree AV block usually reflects suprahisian AV nodal slowing (AH prolongation), often augmented by vagal tone or AV nodal blockers.',
    clinicalManagementImplications:
      'Distinguish benign asymptomatic first-degree AV delay from severe PR prolongation (≥300 ms causing AV dyssynchrony) or infranodal delay (coexisting wide QRS).',
    examinationPearl:
      'First-degree AV block is technically a conduction delay because 100% of atrial impulses still reach the ventricles.',
    commonExaminationTrap:
      'Missing a buried P wave inside the preceding T wave when PR is markedly prolonged (>300 ms).',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'First-degree AV block classification' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'AV block definitions' },
    ],
    structuredInterpretationOverrides: {
      rhythm: 'Sinus rhythm with 1:1 AV conduction.',
      prInterval: 'Prolonged >200 ms (requires specialist caliper measurement on calibrated trace).',
      finalInterpretation: 'Sinus rhythm with first-degree AV block.',
      differentialDiagnoses: 'First-degree AV block; high-grade AV delay; concealed non-conducted P waves.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_010_b',
    link: LINK_010,
    ecgDomain: 'measurement',
    title: 'First-Degree AV Block — Caliper PR Interval Measurement (Template)',
    scenarioBody:
      'Use the digital calipers in lead II to measure the PR interval from earliest P-wave onset to earliest QRS deflection on this authentic recording. Which time threshold defines first-degree AV block and which threshold flags symptomatic "pseudo-pacemaker syndrome" risk?',
    patientDemographics: '64-year-old male outpatient (simulated vignette)',
    medicalHistory: 'Hypertension on non-DHP calcium channel blocker.',
    clinicalExamination: 'Asymptomatic, normotensive.',
    investigations: [],
    options: [
      'PR >200 ms (>5 small squares at 25 mm/s) defines first-degree AV block; marked PR ≥300 ms may cause symptomatic AV dyssynchrony ("pseudo-pacemaker syndrome")',
      'PR >120 ms defines first-degree AV block and requires urgent pacing',
      'PR interval is measured from the END of the P wave to the peak of the R wave',
      'At 25 mm/s paper speed, 200 ms equals 2 small squares',
      'PR interval shortens physiologically when verapamil is added',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Normal adult PR interval is 120–200 ms (3–5 small squares at 25 mm/s). PR >200 ms defines first-degree AV block, and marked prolongation (≥300 ms) can cause atrial systole against closed AV valves, producing fatigue, dyspnoea, and cannon A waves.',
    incorrectOptionExplanations: {
      '0': 'Correct: >200 ms is diagnostic of first-degree AV block, and ≥300 ms is the threshold for potential AV-dyssynchrony symptoms.',
      '1': '120 ms is the LOWER limit of normal PR.',
      '2': 'PR interval spans from P-wave ONSET to QRS ONSET.',
      '3': 'At 25 mm/s, 200 ms = 5 small squares (1 large square).',
      '4': 'Verapamil slows AV nodal conduction and prolongs the PR interval.',
    },
    pathophysiology:
      'Excessive PR delay shifts atrial systole prematurely into late ventricular systole, impairing ventricular preload.',
    clinicalManagementImplications:
      'Measure exact PR interval with calipers and review reversible AV nodal blockers before considering pacing.',
    examinationPearl:
      'Specialist caliper validation of exact PR interval on this authentic recording is required before automated numerical grading.',
    commonExaminationTrap:
      'Measuring the PR segment (end of P to QRS) instead of the PR interval (onset of P to QRS).',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 110,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Marked first-degree AV block ≥300 ms' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'First-degree AV block thresholds' },
    ],
    structuredInterpretationOverrides: {
      prInterval: 'Requires specialist caliper measurement (ms) on calibrated trace.',
      finalInterpretation: 'First-degree AV block — awaiting specialist reference PR interval validation.',
    },
    measurementChallenge: {
      parameter: 'pr_interval',
      unit: 'ms',
      targetLead: 'II',
      referenceValue: null,
      toleranceAbs: 15,
      specialistReferenceValidated: false,
      instruction:
        'Measure the PR interval in lead II from P-wave onset to QRS onset using the digital calipers (ms).',
      clinicalInterpretationGuidance:
        'Normal PR is 120–200 ms; >200 ms confirms first-degree AV block, and ≥300 ms with exertional fatigue/dyspnoea merits evaluation for AV dyssynchrony.',
    },
  }),
  buildPilotEcgQuestion({
    id: 'cardio_ecg_q_010_c',
    link: LINK_010,
    ecgDomain: 'management',
    title: 'Management of Asymptomatic vs Marked Symptomatic First-Degree AV Block',
    scenarioBody:
      'A 64-year-old man has isolated asymptomatic first-degree AV block (PR 230 ms, narrow QRS) discovered incidentally on an annual check while taking verapamil SR 240 mg daily for hypertension. He has no syncope, presyncope, or exercise intolerance. What is the most appropriate management?',
    patientDemographics: '64-year-old male with asymptomatic first-degree AV block (simulated vignette)',
    medicalHistory: 'Hypertension; zero cardiac symptoms; normal echocardiogram.',
    clinicalExamination: 'BP 128/78 mmHg, regular pulse 66 bpm, normal exam.',
    investigations: [],
    options: [
      'No permanent pacemaker is indicated (Class III); reassure and review AV nodal-blocking medications if PR progressively lengthens or symptoms develop',
      'Implant a dual-chamber permanent pacemaker immediately to prevent sudden complete heart block',
      'Admit to coronary care unit for temporary transvenous pacing and IV isoprenaline',
      'Perform urgent electrophysiology study in all asymptomatic patients with PR 230 ms and narrow QRS',
      'Start lifelong oral atropine to normalise the PR interval',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Both ESC 2021 Pacing and ACC/AHA/HRS 2018 Bradycardia guidelines state that permanent pacing is NOT indicated (Class III) for isolated asymptomatic first-degree AV block. Reassure, review AV nodal blockers if PR worsens, and consider pacing (Class IIa) only for marked PR ≥300 ms with clear AV-dyssynchrony symptoms.',
    incorrectOptionExplanations: {
      '0': 'Correct: asymptomatic isolated first-degree AV block never warrants permanent pacing.',
      '1': 'Permanent pacing is Class III in asymptomatic mild first-degree AV block.',
      '2': 'Temporary pacing and isoprenaline are reserved for unstable symptomatic high-grade or complete AV block.',
      '3': 'Routine EP study is unnecessary in asymptomatic narrow-QRS first-degree AV block.',
      '4': 'Oral atropine has no role in chronic outpatient AV delay management.',
    },
    pathophysiology:
      'Isolated suprahisian AV nodal delay with narrow QRS rarely progresses abruptly to complete heart block.',
    clinicalManagementImplications:
      'Distinguish isolated first-degree AV block (no pacing) from marked PR ≥300 ms with pacemaker-syndrome symptoms (Class IIa dual-chamber pacing after excluding reversible drugs).',
    examinationPearl:
      'Asymptomatic first-degree AV block = NO pacemaker (Class III). Marked PR ≥300 ms with clear symptoms = Class IIa dual-chamber pacing.',
    commonExaminationTrap:
      'Recommending permanent pacing for a benign asymptomatic PR of 220–250 ms.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 105,
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Indications for pacing in AV block' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'First-degree AV block management' },
    ],
    guidelineComparisonId: 'cmp-bradycardia-pacing',
    structuredInterpretationOverrides: {
      prInterval: 'First-degree AV block.',
      nextManagementStep: 'Reassure; avoid unnecessary permanent pacing; review AV nodal blocking medications.',
    },
  }),
];
