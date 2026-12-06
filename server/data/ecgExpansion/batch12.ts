import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 12 (15 questions: ECG-EXP-166 to ECG-EXP-180)
 * Cases covered: ECG_014 (3 questions -> 12/12) & ECG_015 (12 questions -> 12/12)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 */
export const ECG_EXPANSION_BATCH_12: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-166',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'Left Septal Fascicular Block (LSFB) — The "Third Left Fascicle" Causing Prominent Anterior Forces (Tall R in V1–V2)',
    scenarioBody:
      'A 64-year-old man with severe proximal LAD stenosis (90% proximal to the first septal perforator) has a resting 12-lead ECG showing intermittent **tall, prominent R waves in leads V1 and V2** (R >=15 mm in V2, R/S >1 in V1–V2, ABSENCE of normal septal q waves in V5–V6) that appear transiently during angina and disappear completely after LAD PCI — with ZERO evidence of posterior MI, RVH, WPW, or RBBB on echo/ECG (compare left anterior fascicle conduction in linked ECG_014). What under-recognised "trifascicular left bundle" conduction defect explains transient prominent anterior QRS forces?',
    patientDemographics: '64-year-old male with proximal LAD stenosis and transient tall R waves in V1–V2',
    medicalHistory: 'Critical proximal LAD stenosis; normal RV pressure, no posterior MI scar on CMR, no delta waves.',
    clinicalExamination: 'Normal cardiac exam between episodes.',
    investigations: [
      { parameter: 'Leads V1–V2 & V5–V6 during LAD ischaemia', siValue: 'Transient tall R in V1–V2 (R/S >1), absent septal q in V5–V6, QRS <120 ms', flag: 'High' },
    ],
    options: [
      'Isolated benign incomplete RBBB',
      'Right-arm–left-arm electrode reversal',
      'Classic left anterior fascicular block alone',
      'Hyperkalaemia',
      '**Left Septal Fascicular Block (LSFB)** — block of the middle/septal fascicle of the left bundle (supplied exclusively by LAD septal perforators!), shifting ventricular depolarisation unopposed anteriorly toward V1–V2 (**prominent anterior QRS forces** with tall R in V1–V2, QRS <120 ms, absent septal q in V5–V6) — a high-yield ischaemic clue to critical proximal LAD disease!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Anatomically, the left bundle divides into THREE fascicles in most humans: anterior, posterior, and **left septal (middle) fascicle** (perfused by LAD septal perforators). **Left Septal Fascicular Block (LSFB)** eliminates normal left-to-right mid-septal forces (erasing normal q waves in V5–V6) and leaves unopposed anteriorly directed ventricular forces -> **Prominent Anterior Forces (tall R in V1–V2, R/S >1, QRS <120 ms)**! Transient LSFB during chest pain/exercise is a high-specificity marker of **critical proximal LAD stenosis** (after ruling out posterior MI, RVH, WPW Type A, and HCM)!',
    incorrectOptionExplanations: {
      '0': 'iRBBB shows rsr′ (terminal r′) rather than a tall monophasic/dominant R wave in V1–V2 vanishing post-LAD PCI.',
      '1': 'RA–LA swap affects limb leads I/aVR, not precordial V1–V2 tall R waves.',
      '2': 'LAFB shifts the FRONTAL axis superiorly-leftward rather than creating tall prominent R waves in V1–V2.',
      '3': 'Hyperkalaemia widens QRS and peaks T waves without causing transient isolated tall R in V1–V2 resolving post-PCI.',
      '4': 'Correct: Left Septal Fascicular Block (LSFB) causes transient prominent anterior forces (tall R in V1–V2, absent septal q in V5–V6, QRS <120 ms) strongly linked to critical proximal LAD stenosis!',
    },
    pathophysiology:
      'LAD septal perforator ischaemia transiently blocks the left septal fascicle, re-routing ventricular activation predominantly anteriorly toward V1–V2.',
    clinicalManagementImplications:
      'Include LSFB (critical proximal LAD ischaemia!) on your fellowship differential of **Tall R wave in V1–V2** alongside: Posterior MI, RVH, RBBB, WPW (left lateral), HCM, Duchenne muscular dystrophy, and Dextrocardia/V1–V2 misplacement!',
    examinationPearl:
      'Tall R wave in V1–V2 Differential ("PR-W-H-L-D"): **P**osterior MI, **R**VH / **R**BBB, **W**PW (left lateral), **H**CM, **L**eft Septal Fascicular Block (proximal LAD!), **D**uchenne / Lead swap!',
    commonExaminationTrap:
      'Forgetting Left Septal Fascicular Block (proximal LAD ischaemia) when a patient has transient tall R waves in V1–V2 with normal posterior wall motion and no RVH or WPW.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2023-acs', section: 'ECG markers of proximal LAD ischaemia' }],
    structuredOverrides: {
      rWaveProgression: 'Transient tall R in V1–V2 (prominent anterior forces) + absent septal q in V5–V6 = Left Septal Fascicular Block (proximal LAD).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-167',
    caseKey: 'ECG_014',
    ecgDomain: 'management',
    title: 'LAFB + Syncope with Normal LVEF — Contrasting Risk Against Bifascicular Block (CRBBB + LAFB)',
    scenarioBody:
      'A 55-year-old woman with isolated **left anterior fascicular block (axis −55°, QRS 102 ms; linked ECG_014)** and normal LVEF (62%) faints once after standing for 40 minutes in a hot crowded train, preceded by 2 minutes of nausea, warmth, yawning, diaphoresis, and tunnel vision, recovering within 15 seconds upon lying flat. Her baseline ECG shows normal PR (156 ms) and NO right bundle branch block. What is the single most appropriate management?',
    patientDemographics: '55-year-old female with isolated LAFB and textbook vasovagal syncope',
    medicalHistory: 'Single classic vasovagal syncope with prolonged standing and classic autonomic prodrome; isolated LAFB.',
    clinicalExamination: 'BP 120/74 mmHg, HR 68 bpm regular, normal heart exam, no orthostatic drop.',
    investigations: [
      { parameter: 'Resting ECG', siValue: 'Isolated LAFB (axis −55°, QRS 102 ms, PR 156 ms, no RBBB)', flag: 'Normal' },
    ],
    options: [
      'Urgent inpatient electrophysiology study and HV interval measurement',
      'Immediate dual-chamber permanent pacemaker implantation',
      'Implantable loop recorder implantation today',
      'Diagnose **classic reflex (vasovagal) syncope** — isolated LAFB (single fascicle!) does NOT constitute bifascicular block and carries low arrhythmic syncope risk when history is unmistakably vasovagal; provide reassurance, trigger avoidance, fluid/salt hydration, and physical counter-pressure manoeuvres (Class I ESC 2018 Syncope Guidelines)!',
      'Initiate oral midodrine + fludrocortisone + beta-blocker immediately',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Unlike **bifascicular block** (CRBBB + LAFB or LBBB), **isolated LAFB** blocks only ONE tiny fascicle while both the right bundle AND the robust left posterior fascicle remain completely intact! Combined with a textbook vasovagal syncope history (prolonged standing in heat + 2-minute nausea/warmth/diaphoresis/tunnel-vision prodrome + rapid recovery), per **2018 ESC Syncope Guidelines**, she is low-risk reflex syncope requiring **Class I education, reassurance, hydration, and physical counter-pressure manoeuvres** — NOT EPS, ILR, or pacing!',
    incorrectOptionExplanations: {
      '0': 'EPS is indicated in unexplained syncope with BIFASCICULAR block (or prior MI scar), NOT classic vasovagal syncope with isolated LAFB.',
      '1': 'Permanent pacing is Class III in single-episode classic vasovagal syncope with isolated LAFB.',
      '2': 'ILR is reserved for recurrent unexplained syncope or high-risk syncope, not a single textbook vasovagal episode.',
      '3': 'Correct: isolated LAFB + unmistakable vasovagal syncope -> Class I education, reassurance, hydration, and physical counter-pressure manoeuvres!',
      '4': 'Beta-blockers are Class III (ineffective!) for vasovagal syncope, and pharmacotherapy is unnecessary after a single typical episode.',
    },
    pathophysiology:
      'Orthostatic venous pooling in a warm environment triggers the Bezold-Jarisch/vasovagal cardioinhibitory-vasodepressor reflex independently of her benign incidental LAFB.',
    clinicalManagementImplications:
      'Take a meticulous syncope history first (prodrome, trigger, posture) and distinguish single-fascicle LAFB from true bifascicular block (CRBBB + LAFB or LBBB).',
    examinationPearl:
      'Isolated LAFB is ONLY a unifascicular block (NOT bifascicular!) — do not over-test a textbook vasovagal faint! Bonus ESC 2018 Syncope pearl: Beta-blockers are **Class III (NOT recommended)** for vasovagal syncope!',
    commonExaminationTrap:
      'Treating isolated LAFB as "bifascicular block" and subjecting a low-risk vasovagal syncope patient to invasive EPS or pacing.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2018-syncope', section: 'Risk stratification of classic vasovagal syncope vs bifascicular block' },
      { id: 'acc-aha-hrs-2017-syncope', section: 'Conservative first-line management of vasovagal syncope' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Reassure (classic vasovagal syncope with benign isolated LAFB); teach physical counter-pressure manoeuvres and hydration.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-168',
    caseKey: 'ECG_014',
    ecgDomain: 'measurement',
    title: 'Calculating Exact R-Peak Time (Intrinsicoid Deflection) in Lead aVL for LAFB Confirmation',
    scenarioBody:
      'On a standard 25 mm/s 12-lead ECG showing suspected isolated LAFB (linked ECG_014), you place your calipers on lead aVL to measure the **R-peak time** (also called ventricular activation time or intrinsicoid deflection — from the very **ONSET of the QRS complex [beginning of the small q wave]** to the **PEAK of the R wave**). The measured horizontal distance is exactly **1.3 small squares (1.3 mm)**. What is the exact R-peak time in milliseconds, and does it meet the AHA/ACC/HRS criterion for LAFB?',
    patientDemographics: '65-year-old male undergoing precision caliper verification of LAFB',
    medicalHistory: 'Hypertension; frontal QRS axis −52°, qR in aVL, rS in II/III/aVF, QRS 106 ms.',
    clinicalExamination: 'Normal cardiovascular exam.',
    investigations: [
      { parameter: 'Lead aVL QRS-onset to R-peak distance (25 mm/s)', siValue: '1.3 mm (1.3 small squares)', referenceRange: 'LAFB criterion >=45 ms', flag: 'High' },
    ],
    options: [
      '26 ms — fails LAFB criterion',
      '39 ms — fails LAFB criterion',
      '52 ms (1.3 mm × 40 ms/mm = 52 ms) — MEETS the AHA/ACC/HRS LAFB criterion of **>=45 ms** in lead aVL!',
      '65 ms — confirms complete LBBB regardless of total QRS duration',
      '130 ms — confirms ventricular tachycardia',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'At standard 25 mm/s paper speed, 1.0 mm = 40 ms. Therefore, **1.3 mm × 40 ms/mm = 52 ms**, which clearly exceeds the formal AHA/ACC/HRS LAFB threshold of **R-peak time in lead aVL >=45 ms** (reflecting delayed electrical activation of the anterosuperior LV wall after initial septal/inferior activation via the left posterior fascicle)!',
    incorrectOptionExplanations: {
      '0': '26 ms would correspond to 50 mm/s paper speed (20 ms/mm), not standard 25 mm/s.',
      '1': '1.3 × 40 = 52 ms (not 39 ms).',
      '2': 'Correct: 1.3 mm × 40 ms/mm = 52 ms >= 45 ms -> meets formal AHA/ACC/HRS LAFB criterion!',
      '3': 'Total QRS duration is 106 ms (<120 ms), excluding complete LBBB.',
      '4': '1.3 × 40 = 52 ms (not 130 ms).',
    },
    pathophysiology:
      'Because depolarisation must detour inferiorly via the posterior fascicle before sweeping upward into the high lateral wall beneath aVL, peak R-wave arrival in aVL is delayed >=45 ms.',
    clinicalManagementImplications:
      'Measure aVL R-peak time (>=45 ms) alongside axis (−45° to −90°), qR in aVL, and QRS <120 ms for textbook-grade LAFB verification.',
    examinationPearl:
      'At 25 mm/s: 1 mm = 40 ms -> LAFB R-peak time threshold in aVL (**>=45 ms**) is just over **1.1 small squares** from QRS onset (start of q) to peak of R!',
    commonExaminationTrap:
      'Measuring from the nadir of the q wave instead of the ONSET of the QRS complex (start of the q wave) when calculating R-peak time.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Quantitative R-peak time (>=45 ms in aVL) for LAFB' }],
    structuredOverrides: {
      qrsMorphology: 'Lead aVL R-peak time = 52 ms (1.3 mm at 25 mm/s) >= 45 ms threshold confirming LAFB.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-169',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'De Winter T-Wave Pattern — Critical Anterior STEMI-Equivalent Indicating Acute Proximal LAD Occlusion',
    scenarioBody:
      'A 54-year-old male smoker presents with 40 minutes of crushing substernal chest pain and diaphoresis. His 12-lead ECG (compare anteroseptal LAD territory in linked ECG_015) shows **NO classic ST-segment elevation in V1–V6** — instead, leads **V2–V5** exhibit **1.5–2.5 mm UPSLOPING ST-segment DEPRESSION at the J-point** transitioning seamlessly into **tall, prominent, symmetrically peaked POSITIVE hyperacute T waves**, accompanied by **1.0 mm ST-segment elevation in lead aVR** and loss of precordial R waves! What is this high-stakes ECG pattern and immediate management?',
    patientDemographics: '54-year-old male with acute crushing chest pain and V2–V5 upsloping STD + tall symmetric T waves',
    medicalHistory: 'Heavy smoker, dyslipidaemia; 40 minutes of ongoing severe chest pain.',
    clinicalExamination: 'BP 134/82 mmHg, HR 94 bpm, diaphoretic, anxious.',
    investigations: [
      { parameter: 'ECG V2–V5 & aVR pattern', siValue: '1.5–2.5 mm upsloping J-point STD into tall symmetric upright T waves in V2–V5 + 1.0 mm STE in aVR', flag: 'Critical' },
    ],
    options: [
      'Benign early repolarisation variant — discharge after pain settles',
      'Severe hyperkalaemia — give calcium gluconate and cancel angiography',
      'Low-risk NSTE-ACS — manage medically with aspirin and outpatient stress test in 4 weeks',
      '**De Winter T-wave pattern** — a classic **proximal LAD occlusion STEMI-equivalent** (~2% of acute LAD occlusions, ~95–100% positive predictive value for acute proximal LAD occlusion!) requiring **IMMEDIATE emergency primary PCI catheterisation lab activation (Class I)**!',
      'Subacute Stage 2 pericarditis',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The **de Winter T-wave pattern** is one of the most critical **STEMI-equivalents** explicitly emphasised in modern ACS guidelines (ESC 2023 / ACC/AHA 2025): **1–3 mm upsloping ST-segment depression at the J-point** across the precordial leads (V1–V6, maximal V2–V4) continuing directly into **tall, prominent, symmetric upright T waves**, plus **0.5–1.5 mm ST elevation in lead aVR**! It carries a **~95–100% positive predictive value for acute proximal LAD occlusion** (often static without evolving into classic STE!) and mandates **IMMEDIATE primary PCI** — NOT delayed NSTEMI observation!',
    incorrectOptionExplanations: {
      '0': 'Upsloping J-point depression + giant hyperacute symmetric T waves + aVR STE + crushing angina is acute proximal LAD occlusion, NEVER benign early repolarisation.',
      '1': 'Hyperkalaemia produces diffuse narrow tented T waves WITHOUT regional V2–V5 upsloping J-point ST depression + aVR STE + acute crushing chest pain.',
      '2': 'Treating de Winter pattern as routine NSTEMI delays reperfusion of a totally occluded proximal LAD, causing massive irreversible anterior infarction!',
      '3': 'Correct: de Winter pattern = acute proximal LAD occlusion STEMI-equivalent -> immediate emergency primary PCI!',
      '4': 'Pericarditis causes diffuse concave ST elevation + PR depression + aVR ST depression (not V2–V5 STD + aVR STE).',
    },
    pathophysiology:
      'Transmural proximal LAD ischaemia with endocardial/Purkinje ATP-sensitive K+-channel activation produces a paradoxical J-point depression followed by giant hyperacute transmural T-wave positivity.',
    clinicalManagementImplications:
      'Activate the primary PCI catheterisation laboratory IMMEDIATELY upon recognising de Winter T waves (just like classic anterior STEMI!); do NOT wait for troponin elevation or classic ST elevation to appear!',
    examinationPearl:
      '**De Winter Sign (Proximal LAD Occlusion STEMI-Equivalent!)**: **Upsloping J-point ST DEPRESSION (1–3 mm)** in V1–V6 + **Tall Symmetric Hyperacute T waves** + **0.5–1.5 mm STE in aVR** -> **CATH LAB STAT!**',
    commonExaminationTrap:
      'Misreading de Winter T waves as "subendocardial NSTEMI" or "hyperkalaemia" because there is ST *depression* instead of ST elevation in V2–V5!',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'STEMI-equivalents — de Winter pattern and urgent primary PCI' },
      { id: 'acc-aha-2025-acs', section: 'High-risk acute coronary occlusion ECG equivalents' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V2–V5 upsloping J-point ST depression into tall symmetric T waves + aVR STE = de Winter proximal LAD occlusion.',
      nextManagementStep: 'Activate emergency primary PCI immediately (STEMI-equivalent).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-170',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'Wellens Syndrome Type A vs Type B — Critical Proximal LAD Stenosis & Strict Contraindication to Stress Testing',
    scenarioBody:
      'A 59-year-old man presents to the emergency department 3 hours AFTER a 25-minute episode of severe substernal chest pain that has now **COMPLETELY RESOLVED** (currently 0/10 pain). His pain-free 12-lead ECG (compare anteroseptal LAD territory in linked ECG_015) shows **normal/preserved R-wave progression in V1–V4**, NO pathological Q waves, minimal (<1 mm) ST elevation, and striking **biphasic (positive-then-deeply-negative) T waves in leads V2 and V3**. Initial hs-cTnT is borderline at 18 ng/L (URL 14 ng/L). What is the diagnosis and what common test is **STRICTLY CONTRAINDICATED**?',
    patientDemographics: '59-year-old pain-free male post-angina with biphasic V2–V3 T waves',
    medicalHistory: 'Severe 25-minute chest pain 3 hours ago, now completely pain-free; hypertension, smoker.',
    clinicalExamination: 'Pain-free, BP 132/78 mmHg, HR 68 bpm regular.',
    investigations: [
      { parameter: 'Pain-free ECG leads V2–V3', siValue: 'Biphasic (+/−) T waves in V2–V3, preserved R waves, no Q waves', flag: 'Critical' },
      { parameter: 'hs-cTnT', siValue: '18 ng/L', referenceRange: '<14 ng/L', flag: 'High' },
    ],
    options: [
      '**Wellens Syndrome Type A** (biphasic +/− T waves in V2–V3, ~25% of Wellens; Type B is deep symmetric TWI, ~75%) — indicates spontaneous reperfusion of a **CRITICAL (>90%) PROXIMAL LAD STENOSIS**! **Exercise or pharmacological STRESS TESTING is STRICTLY CONTRAINDICATED** (risk of provoking abrupt complete proximal LAD re-occlusion, massive anterior STEMI, and cardiac arrest!) -> admit for early invasive coronary angiography!',
      'Benign resolved atypical chest pain — discharge immediately for outpatient Bruce treadmill stress test next week',
      'Wellens Syndrome Type B — perform urgent dobutamine stress echo to confirm ischaemia first',
      'Normal repolarisation variant — prescribe NSAIDs and discharge',
      'Confirmed old transmural anterior scar with no viable myocardium',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      '**Wellens Syndrome** (diagnostic criteria: prior ischaemic chest pain NOW RESOLVED/pain-free + preserved R waves / no anterior Q waves + no/minimal STE + normal or mildly elevated troponin + **V2–V3 T-wave pattern**: **Type A [25%] = biphasic positive-then-negative**; **Type B [75%] = deeply symmetrically inverted T waves**!) reflects transient spontaneous reperfusion of a **critical proximal LAD stenosis**! Without urgent invasive revascularisation, ~75% progress to massive anterior STEMI within days — and sending a Wellens patient for a **STRESS TEST** is a classic fatal trap (precipitates acute proximal LAD occlusion and VF arrest)!',
    incorrectOptionExplanations: {
      '0': 'Correct: Wellens Type A (biphasic V2–V3 T waves in a pain-free patient post-angina) -> critical proximal LAD stenosis -> EARLY INVASIVE ANGIOGRAPHY; NEVER perform a stress test!',
      '1': 'Putting a Wellens syndrome patient on a treadmill causes acute massive anterior STEMI and ventricular fibrillation!',
      '2': 'Biphasic (+/−) is Type A (deep symmetric inverted T is Type B), and ANY stress test (exercise or dobutamine!) is strictly contraindicated!',
      '3': 'NSAIDs increase thrombotic MI risk and discharging Wellens syndrome leads to massive anterior MI within days.',
      '4': 'Preserved R waves and absent Q waves confirm VIABLE anterior myocardium at extreme jeopardy, NOT old scar!',
    },
    pathophysiology:
      'Spontaneous partial lysis of a critical proximal LAD thrombus restores brief reperfusion, causing reperfusion myocardial oedema that flips T waves biphasic (Type A) then deeply inverted (Type B) — while the unstable ulcerated plaque remains poised to re-occlude completely.',
    clinicalManagementImplications:
      'Admit on continuous telemetry, administer ACS antithrombotic therapy (aspirin + anticoagulation), arrange **early invasive coronary angiography (<24 h)** (or immediate if pain recurs — note during recurrent pain the inverted T waves will paradoxically flip UPRIGHT = **"pseudonormalisation"** -> acute re-occlusion!), and STRICTLY FORBID stress testing!',
    examinationPearl:
      'Wellens Syndrome (Critical Proximal LAD): Pain-FREE ECG with preserved R waves in V2–V3! **Type A (25%) = Biphasic (+/−)**; **Type B (75%) = Deep Symmetric TWI**! **NEVER STRESS TEST!** Bonus pearl: If pain returns and T waves turn UPRIGHT -> that is **Pseudonormalisation = Acute LAD Re-Occlusion -> Cath Lab STAT!**',
    commonExaminationTrap:
      'Ordering an exercise treadmill test or dobutamine stress echo because the patient is currently pain-free with a nearly normal troponin (18 ng/L)!',
    difficulty: 'Foundation',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'High-risk NSTE-ACS (Wellens syndrome) and early invasive angiography' },
      { id: 'acc-aha-2025-acs', section: 'Wellens T-wave pattern and contraindication to stress testing' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Biphasic (+/−) T waves in V2–V3 with preserved R waves in pain-free post-angina patient = Wellens Type A (critical proximal LAD).',
      nextManagementStep: 'Admit for early invasive coronary angiography (<24 h); STRICTLY AVOID any stress test.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-171',
    caseKey: 'ECG_015',
    ecgDomain: 'measurement',
    title: '4th Universal Definition Sex- & Age-Specific ST-Elevation Thresholds in Precordial Leads V2–V3',
    scenarioBody:
      'A 36-year-old man presents with acute ischaemic chest pain and ST-segment elevation isolated to leads **V2 and V3** (compare anteroseptal territory in linked ECG_015). According to the **4th Universal Definition of Myocardial Infarction** and **2023 ESC / 2025 ACC/AHA ACS Guidelines**, what are the EXACT minimum J-point ST-elevation thresholds required in leads **V2–V3** across (a) Men <40 years, (b) Men >=40 years, (c) Women of any age, and (d) All other standard leads?',
    patientDemographics: '36-year-old male with acute chest pain and J-point ST elevation in V2–V3',
    medicalHistory: 'Acute ischaemic chest pain, smoker.',
    clinicalExamination: 'BP 134/82 mmHg, HR 86 bpm.',
    investigations: [
      { parameter: 'J-point STE in V2–V3', siValue: 'Evaluating age- and sex-specific STEMI diagnostic cutoffs', flag: 'High' },
    ],
    options: [
      'Uniform >=1.0 mm in all leads regardless of age or sex',
      'Men <40 y: **>=2.5 mm** in V2–V3; Men >=40 y: **>=2.0 mm** in V2–V3; Women (any age): **>=1.5 mm** in V2–V3; All other standard leads: **>=1.0 mm** in >=2 contiguous leads (and posterior leads V7–V9 or right-sided V3R–V4R: **>=0.5 mm**, or >=1.0 mm in V7–V9 in men <40 y)!',
      'Men <40 y: >=1.5 mm; Men >=40 y: >=2.5 mm; Women: >=3.0 mm in V2–V3',
      'Uniform >=2.0 mm across all 12 leads including limb leads II, III, and aVF',
      'Posterior leads V7–V9 require >=2.0 mm ST elevation to diagnose posterior STEMI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Because young men physiologically exhibit higher baseline benign concave ST elevation in V2–V3 ("normal male pattern"), the **4th Universal Definition of MI** sets precise J-point cutoffs in **V2–V3**: **>=2.5 mm in men <40 years**, **>=2.0 mm in men >=40 years**, and **>=1.5 mm in women of ANY age**! In all other standard leads (I, II, III, aVL, aVF, V1, V4–V6): **>=1.0 mm** in >=2 contiguous leads! And in supplemental leads **V7–V9 (posterior)** and **V3R–V4R (RV)**: **>=0.5 mm** (or >=1.0 mm in V7–V9 in men <40 y)!',
    incorrectOptionExplanations: {
      '0': 'A uniform 1.0 mm cutoff in V2–V3 would generate massive false-positive STEMI activations in young healthy men.',
      '1': 'Correct: exact 4th UDMI / ESC 2023 cutoffs: V2–V3 >=2.5 mm (M <40), >=2.0 mm (M >=40), >=1.5 mm (Women); other leads >=1.0 mm; V7–V9 & V3R–V4R >=0.5 mm!',
      '2': 'This inverts the age/sex thresholds (young men have the HIGHEST cutoff, women have the LOWEST in V2–V3!).',
      '3': 'Limb leads require >=1.0 mm (not 2.0 mm).',
      '4': 'Posterior V7–V9 sit farther from the posterior LV wall, so the STEMI threshold is LOWER (**>=0.5 mm**, not 2.0 mm!).',
    },
    pathophysiology:
      'High-voltage early repolarisation in healthy young adult male V2–V3 myocardium elevates baseline J-points physiologically, requiring a higher J-point threshold (2.5 mm) alongside morphological inspection (convexity, terminal QRS distortion, reciprocal STD, serial evolution).',
    clinicalManagementImplications:
      'Apply the exact 4th UDMI cutoffs — while remembering that subtle evolving OMI (<2.5 mm) with reciprocal ST depression, terminal QRS distortion, or serial progression STILL warrants urgent primary PCI!',
    examinationPearl:
      '4th UDMI STEMI Cutoffs (J-point): V2–V3 = **2.5 mm** (Men <40) / **2.0 mm** (Men >=40) / **1.5 mm** (Women) | All other standard leads = **1.0 mm** | Posterior **V7–V9** & Right **V3R–V4R** = **0.5 mm**!',
    commonExaminationTrap:
      'Applying >=1.0 mm to V7–V9 or V4R (missing posterior/RV STEMI at 0.6–0.8 mm!) or forgetting the 2.5 mm V2–V3 threshold in men <40 years.',
    difficulty: 'Foundation',
    questionType: 'Clinical calculation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2023-acs', section: '4th Universal Definition J-point STEMI thresholds' },
      { id: 'acc-aha-2025-acs', section: 'Sex- and age-specific STEMI ECG criteria' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V2–V3 J-point thresholds: >=2.5 mm (M <40), >=2.0 mm (M >=40), >=1.5 mm (F); other leads >=1.0 mm; V7–V9/V3R–V4R >=0.5 mm.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-172',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'Localising Exact Site of LAD Occlusion — Proximal (Before S1/D1) vs Mid/Distal ("Wrap-Around") LAD',
    scenarioBody:
      'A 62-year-old man presents with acute anterior STEMI (ST elevation V1–V4; linked ECG_015). In addition to V1–V4 ST elevation, his ECG shows **ST elevation in leads I and aVL**, **ST elevation in lead aVR (>=0.5 mm)**, **ST elevation in V1 >2.5 mm**, AND **deep reciprocal ST-segment DEPRESSION in leads II, III, and aVF** (with new RBBB!). Where along the LAD is the acute occlusion most likely located?',
    patientDemographics: '62-year-old male with acute anterior STEMI and inferior reciprocal ST depression',
    medicalHistory: 'Hypertension, smoker; 30 minutes of severe chest pain.',
    clinicalExamination: 'BP 108/68 mmHg, HR 98 bpm, diaphoretic.',
    investigations: [
      { parameter: 'ECG territory markers', siValue: 'STE V1–V4 + I + aVL + aVR + V1 (>2.5 mm) + NEW RBBB + deep reciprocal STD in II, III, aVF', flag: 'Critical' },
    ],
    options: [
      'Distal "wrap-around" LAD occlusion (distal to both S1 and D1 — which produces SIMULTANEOUS ST elevation in V2–V4 AND inferior leads II, III, aVF without reciprocal inferior depression!)',
      '**Proximal LAD occlusion (UPSTREAM of BOTH the first septal perforator [S1] and first diagonal branch [D1]!)** — injuring the basal septum (STE in aVR/V1 + new RBBB) AND high lateral wall (STE in I/aVL -> deep reciprocal STD in II, III, aVF!)',
      'Isolated mid-LAD occlusion strictly distal to D1 and S1',
      'Distal left circumflex obtuse marginal branch occlusion',
      'Distal right coronary artery posterior descending branch occlusion',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Pinpoint LAD culprit localisation is a classic fellowship cardiology skill: (1) **Proximal LAD (BEFORE S1 & D1)** = Anterior V1–V4 STE **PLUS** basal septal injury (**STE in aVR**, **V1 >2.5 mm**, **new RBBB**) **PLUS** high lateral injury (**STE in I & aVL** -> causing **deep reciprocal ST DEPRESSION in II, III, aVF**)! (2) **Distal LAD (AFTER S1 & D1, especially "wrap-around" LAD curling around the apex to supply the inferior wall)** = Anterior V2–V5 STE **PLUS** simultaneous **ST ELEVATION in II, III, aVF** (with NO STE in aVR/V1/aVL and NO inferior ST depression)!',
    incorrectOptionExplanations: {
      '0': 'A distal "wrap-around" LAD produces simultaneous anterior AND inferior ST ELEVATION (not inferior ST depression, aVR STE, or new RBBB!).',
      '1': 'Correct: STE in V1–V4 + I/aVL + aVR + V1 (>2.5 mm) + new RBBB + reciprocal STD in II/III/aVF = textbook PROXIMAL LAD occlusion (before S1 and D1)!',
      '2': 'Mid-LAD distal to D1/S1 spares aVL/I (causing mild ST depression in aVL!) and spares the basal septum (no aVR STE / no RBBB).',
      '3': 'LCx OM occlusion affects lateral/posterior leads without anterior V1–V4 STE and RBBB.',
      '4': 'RCA PDA occlusion causes inferior ST elevation, not anterior V1–V4 + aVL STE.',
    },
    pathophysiology:
      'Proximal LAD occlusion upstream of S1 and D1 produces a massive superior-anterior-septal injury current pointing straight toward V1, aVR, I, and aVL and directly away from inferior leads II, III, and aVF.',
    clinicalManagementImplications:
      'Anticipate large anterior infarct at extreme risk of cardiogenic shock, pump failure, malignant VT/VF, and infranodal AV block — expedite immediate primary PCI (<60–90 min) with haemodynamic support readiness.',
    examinationPearl:
      'LAD Occlusion Localiser: **Proximal LAD (before S1 & D1)** = STE in **aVR, V1 (>2.5 mm), I, aVL** + New RBBB + **Inferior STD (II, III, aVF)**! **Distal "Wrap-Around" LAD** = STE in **V2–V5 AND Inferior II, III, aVF** simultaneously (NO aVR/aVL STE)!',
    commonExaminationTrap:
      'Confusing simultaneous anterior + inferior ST elevation ("wrap-around" distal LAD!) with acute pericarditis or proximal LAD occlusion.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2023-acs', section: 'Culprit localisation in anterior STEMI' }],
    structuredOverrides: {
      stSegmentAbnormalities: 'STE V1–V4 + I/aVL + aVR + deep inferior reciprocal STD + new RBBB = proximal LAD occlusion upstream of S1 & D1.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-173',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'Hyperacute T Waves & Terminal QRS Distortion (Sclarovsky-Birnbaum Grade 3 Ischaemia) — Earliest Sign of LAD Occlusion',
    scenarioBody:
      'A 51-year-old man arrives 20 minutes after sudden crushing chest pain. His very first 12-lead ECG (anteroseptal territory; compare linked ECG_015) shows **broad, bulky, asymmetric-base, high-amplitude POSITIVE T waves** in leads V2–V4 that tower taller than the entire QRS complex, with **complete disappearance of the S wave in leads V2–V3** (J-point pulled smoothly up to >50% of the R-wave height — **"tombstoning" / terminal QRS distortion**) and ZERO pathological Q waves yet. What stage of STEMI and prognostic grade does this represent?',
    patientDemographics: '51-year-old male presenting 20 minutes after chest pain onset',
    medicalHistory: 'Smoker, hyperlipidaemia; 20 minutes of severe crushing chest pain.',
    clinicalExamination: 'BP 130/80 mmHg, HR 96 bpm, severe pain and diaphoresis.',
    investigations: [
      { parameter: 'ECG V2–V3 early features', siValue: 'Giant bulky hyperacute T waves + loss of S wave in V2–V3 (terminal QRS distortion)', flag: 'Critical' },
    ],
    options: [
      'Benign early repolarisation in a healthy adult',
      'Subacute healed anterior MI (>2 weeks old)',
      '**Hyperacute phase of acute proximal LAD occlusion with Grade 3 ischaemia (terminal QRS distortion — disappearance of the S wave in V2–V3)** — virtually NEVER seen in benign early repolarisation, predicts **rapid infarct progression, larger infarct size, and higher mortality** if reperfusion is delayed -> activate immediate emergency primary PCI!',
      'Mild hypokalaemia',
      'Chronic left ventricular aneurysm',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      '**Hyperacute T waves** (broad-based, bulky, symmetric/tall T waves disproportionate to QRS size — unlike the narrow, thin, pinched "Eiffel Tower" T waves of hyperkalaemia!) are the **VERY FIRST ECG sign of acute coronary occlusion** (appearing within minutes, BEFORE frank ST elevation matures!). Furthermore, **Terminal QRS Distortion** (Sclarovsky-Birnbaum Grade 3 ischaemia: emergence of the J-point at >=50% of the R wave in leads with qR OR **complete disappearance of the S wave in V2–V3**) NEVER occurs in benign early repolarisation and identifies **absent collateral protection + rapid massive myocardial necrosis** -> cath lab STAT!',
    incorrectOptionExplanations: {
      '0': 'Terminal QRS distortion (loss of S wave in V2–V3) is ~100% specific AGAINST benign early repolarisation (which preserves crisp S waves and J-notches in V2–V3!).',
      '1': 'Healed MI shows pathological Q waves and inverted/normalised T waves, not hyperacute T waves + terminal QRS distortion at 20 minutes.',
      '2': 'Correct: hyperacute T waves + Grade 3 terminal QRS distortion (loss of S in V2–V3) = earliest ultra-high-risk phase of acute LAD occlusion -> immediate primary PCI!',
      '3': 'Hypokalaemia flattens T waves and creates U waves.',
      '4': 'Chronic LV aneurysm shows deep established QS waves with persistent mild coved STE, not giant hyperacute T waves with preserved R waves at 20 minutes.',
    },
    pathophysiology:
      'Acute total coronary occlusion without collaterals causes ischaemic Purkinje conduction delay at the end of depolarisation (erasing the terminal S wave in V2–V3 -> Grade 3 ischaemia) and regional extracellular K+ accumulation shortening local repolarisation (giant bulky hyperacute T waves).',
    clinicalManagementImplications:
      'Activate primary PCI immediately — do NOT wait for "classic 2 mm ST elevation" or troponin positivity (which is often STILL NORMAL at 20 minutes!).',
    examinationPearl:
      'Benign Early Repolarisation vs Hyperacute Anterior STEMI: Check **Terminal QRS Distortion** (loss of S wave in V2–V3 -> NEVER benign early repol!) AND broad bulky T-wave area (hyperacute T = broad fat base; hyperkalaemia T = narrow pinched tent)!',
    commonExaminationTrap:
      'Sending a patient with hyperacute anterior T waves back to the waiting room because "ST elevation is not quite 2 mm yet and the first troponin is normal".',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Hyperacute T waves as immediate STEMI-equivalent' },
      { id: 'acc-aha-2025-acs', section: 'Early ECG recognition of acute coronary occlusion' },
    ],
    structuredOverrides: {
      tWaveAbnormalities: 'Giant broad-based hyperacute T waves + Grade 3 terminal QRS distortion (loss of S in V2–V3) = acute proximal LAD occlusion.',
      nextManagementStep: 'Immediate emergency primary PCI activation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-174',
    caseKey: 'ECG_015',
    ecgDomain: 'management',
    title: 'Primary PCI vs Fibrinolysis Time Cutoff (120 Minutes) & Pharmacoinvasive Strategy — ESC 2023 ACS Guidelines',
    scenarioBody:
      'A 60-year-old man presents to a rural non-PCI hospital 75 minutes after onset of acute anterior STEMI (4 mm ST elevation V1–V4; linked ECG_015). Because of severe winter road closures, estimated time from **STEMI ECG diagnosis to wire crossing** at the nearest primary PCI centre is **165 minutes**. He has NO contraindications to fibrinolysis. According to the **2023 ESC ACS Guidelines** and **2025 ACC/AHA ACS Guidelines**, what is the Class I immediate reperfusion strategy?',
    patientDemographics: '60-year-old male at non-PCI hospital 75 min into anterior STEMI (PCI transfer 165 min)',
    medicalHistory: 'Smoker, hyperlipidaemia; zero bleeding/stroke/surgery contraindications to fibrinolysis.',
    clinicalExamination: 'BP 136/84 mmHg, HR 90 bpm, severe ongoing chest pain.',
    investigations: [
      { parameter: 'Estimated STEMI diagnosis -> PCI wire crossing', siValue: '165 minutes (exceeds 120-minute threshold)', flag: 'Critical' },
    ],
    options: [
      'Transfer for delayed primary PCI at 165 minutes without giving fibrinolysis because primary PCI is always superior regardless of delay',
      'Administer **IMMEDIATE fibrinolysis (within 10 minutes of STEMI diagnosis** — e.g. weight-adjusted IV **tenecteplase** + aspirin + clopidogrel + enoxaparin/UFH!) because anticipated diagnosis-to-wire-crossing exceeds **120 minutes**, FOLLOWED by **immediate transfer to a PCI centre** for routine angiography/PCI within **2–24 hours** (or **IMMEDIATE rescue PCI** if ST-elevation fails to resolve by **>=50% at 60–90 minutes**!)',
      'Administer fibrinolysis plus ticagrelor + prasugrel upfront and cancel transfer if pain improves',
      'Manage conservatively with heparin alone because he presented >60 minutes after onset',
      'Give half-dose tenecteplase (even though he is 60 years old!) and defer angiography for 7 days',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Memorise the exact **2023 ESC ACS Reperfusion Time Metrics**: (1) **Primary PCI** is Class I preferred ONLY if expected **STEMI diagnosis -> wire crossing <=120 minutes**! (2) When expected delay is **>120 minutes** (here 165 min!), administer **IMMEDIATE fibrinolysis within <=10 minutes** of diagnosis (tenecteplase/alteplase/reteplase + aspirin + **clopidogrel** [NEVER prasugrel/ticagrelor acutely with lysis!] + enoxaparin [preferred over UFH] -> note **HALF-DOSE tenecteplase** is used ONLY in patients **>=75 years** per STREAM!), followed by **mandatory transfer to a PCI centre** for **routine angiography at 2–24 hours** (pharmacoinvasive strategy, Class I) — or **IMMEDIATE RESCUE PCI** if <50% ST resolution at 60–90 min or ongoing pain/shock!',
    incorrectOptionExplanations: {
      '0': 'Beyond 120 minutes diagnosis-to-wire-crossing, fibrinolysis + pharmacoinvasive transfer beats delayed primary PCI (especially in early presenters <2–3 h with massive anterior myocardium at risk!).',
      '1': 'Correct: >120 min expected delay -> fibrinolysis within <=10 min (with aspirin + clopidogrel + enoxaparin) + immediate transfer for 2–24 h routine PCI (or immediate rescue PCI if <50% ST resolution at 60–90 min)!',
      '2': 'Potent P2Y12 inhibitors (prasugrel/ticagrelor) are NOT given with acute fibrinolysis (excess ICH — use CLOPIDOGREL!), and routine 2–24 h angiography is Class I even after successful lysis!',
      '3': 'Fibrinolysis is Class I indicated up to 12 hours from symptom onset when PCI >120 min.',
      '4': 'Half-dose tenecteplase applies to age >=75 years (STREAM trial), NOT a 60-year-old, and angiography must occur within 2–24 h (not 7 days).',
    },
    pathophysiology:
      'In the first 2 hours of anterior LAD occlusion, fresh fibrin-rich thrombus is maximally susceptible to fibrin-specific thrombolysis, salvaging massive myocardium when PCI transport exceeds 120 minutes.',
    clinicalManagementImplications:
      'Follow the exact pharmacoinvasive checklist: >120 min PCI delay -> Lyse within 10 min (full-dose TNK if <75 y, half-dose TNK if >=75 y) + Aspirin + Clopidogrel + Enoxaparin -> Transfer IMMEDIATELY -> Repeat ECG at 60–90 min (<50% ST resolution = Rescue PCI STAT; >=50% ST resolution = Routine angiography 2–24 h)!',
    examinationPearl:
      'ESC 2023 STEMI Clocks: **ECG <=10 min** | **Primary PCI if <=120 min** (door-to-wire <=60 min at PCI centre, <=90 min transfer) | **If >120 min -> Lyse within <=10 min** (Clopidogrel, NEVER prasugrel/ticagrelor acutely; **Half-dose TNK if >=75 y**) -> Transfer -> **<50% ST resolution at 60–90 min = Rescue PCI STAT**, else **Routine PCI 2–24 h**!',
    commonExaminationTrap:
      'Giving ticagrelor or prasugrel alongside acute fibrinolysis, forgetting half-dose tenecteplase is for >=75 y (not 60 y), or waiting for lysis to fail before calling the ambulance to transfer the patient!',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Reperfusion timelines (120-min cutoff, fibrinolysis <=10 min, 2–24 h pharmacoinvasive & rescue PCI)' },
      { id: 'acc-aha-2025-acs', section: 'Fibrinolytic and pharmacoinvasive reperfusion in STEMI' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Immediate fibrinolysis (<=10 min, full-dose TNK + aspirin + clopidogrel + enoxaparin) + immediate transfer for 2–24 h PCI (or rescue PCI if <50% ST resolution at 60–90 min).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-175',
    caseKey: 'ECG_015',
    ecgDomain: 'measurement',
    title: 'Evaluating Reperfusion Success Post-Fibrinolysis / Post-PCI — The >=50% ST-Segment Resolution Criterion & No-Reflow',
    scenarioBody:
      'A 64-year-old woman receives IV tenecteplase for an acute anterior STEMI (maximal initial ST elevation in lead V3 = **5.0 mm**; linked ECG_015). Exactly 60 minutes after fibrinolysis, her repeat 12-lead ECG shows lead V3 ST elevation is still **3.4 mm** (reduction of only 32%) and she reports persistent mild chest discomfort. According to the **2023 ESC ACS Guidelines**, what is the exact quantitative ECG threshold defining FAILED fibrinolysis and what is the Class I immediate action?',
    patientDemographics: '64-year-old female 60 min post-tenecteplase for anterior STEMI (V3 STE 5.0 -> 3.4 mm)',
    medicalHistory: 'Acute anterior STEMI lysed 60 minutes ago; arrival at PCI centre completed.',
    clinicalExamination: 'BP 118/72 mmHg, HR 94 bpm, persistent 4/10 chest discomfort.',
    investigations: [
      { parameter: 'Lead V3 ST elevation (0 -> 60 min)', siValue: '5.0 mm -> 3.4 mm (only 32% reduction; threshold >=50%)', flag: 'Critical' },
    ],
    options: [
      'A 32% ST reduction confirms successful reperfusion — wait 24 hours for routine angiography',
      'Administer a second full dose of IV tenecteplase immediately (repeat thrombolysis is Class I)',
      'Failed fibrinolysis is defined strictly as **<50% ST-segment resolution in the single lead with maximal baseline ST elevation at 60–90 minutes** (here 32% < 50%, requiring V3 to fall to <=2.5 mm!) -> **IMMEDIATE RESCUE PCI is Class I recommended**!',
      'Failed fibrinolysis requires ST elevation to rise above 10.0 mm',
      'Observe with oral nitrates for 6 more hours before deciding on angiography',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Per the **2023 ESC ACS Guidelines** (and REACT trial), failed fibrinolysis is objectively defined as **<50% ST-segment resolution** in the single lead with highest baseline ST elevation at **60–90 minutes** post-lysis (here 5.0 -> 3.4 mm is only 32% resolution, well short of <=2.5 mm!), OR haemodynamic/electrical instability, OR worsening ischaemia! **IMMEDIATE RESCUE PCI is Class I**, whereas **repeat fibrinolysis is Class III (Harm — REACT trial proved rescue PCI vastly outperforms repeat lysis/conservative care with fewer strokes/deaths)**!',
    incorrectOptionExplanations: {
      '0': 'Only 32% resolution (<50%) at 60 min with ongoing pain = FAILED reperfusion; waiting 24 hours sacrifices the anterior wall!',
      '1': 'Repeat thrombolysis increases fatal intracranial haemorrhage with poor patency and is NOT recommended (REACT trial proved rescue PCI is far superior!).',
      '2': 'Correct: <50% ST resolution at 60–90 min (32% < 50%) defines failed fibrinolysis -> **Class I immediate rescue PCI**!',
      '3': 'Threshold is failure to drop by >=50% (not rising to 10 mm).',
      '4': 'Delaying rescue PCI worsens infarct size and mortality.',
    },
    pathophysiology:
      'Persistent ST elevation (<50% drop) at 60–90 min indicates either persistent epicardial occlusion (TIMI 0–1) or severe microvascular obstruction ("no-reflow"), both predicting large infarct size and heart failure unless promptly reperfused.',
    clinicalManagementImplications:
      'Always compare the 60–90 min post-lysis ECG directly against the pre-lysis lead of maximal STE: <50% drop -> immediate rescue PCI (Class I)!',
    examinationPearl:
      'Failed Fibrinolysis = **<50% ST-segment resolution at 60–90 min** (or shock/instability/worsening pain) -> **IMMEDIATE RESCUE PCI (Class I)**! NEVER give a second dose of thrombolytic (REACT trial)!',
    commonExaminationTrap:
      'Administering a second bolus of fibrinolytic instead of proceeding immediately to Class I rescue PCI.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Rescue PCI for <50% ST-segment resolution at 60–90 min post-fibrinolysis' },
      { id: 'acc-aha-2025-acs', section: 'Failed fibrinolysis and immediate rescue PCI' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V3 STE decreased only 32% (5.0 -> 3.4 mm; <50% threshold) at 60 min = failed fibrinolysis.',
      nextManagementStep: 'Proceed immediately to Class I rescue PCI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-176',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'Post-Anterior STEMI Re-Elevation of ST Segments on Day 2 — Acute Stent Thrombosis vs Post-MI Pericarditis vs Ventricular Rupture',
    scenarioBody:
      'A 61-year-old man underwent successful primary PCI with a proximal LAD drug-eluting stent 28 hours ago for an anteroseptal STEMI (linked ECG_015), achieving initial complete pain relief and >70% ST resolution (V1–V4 down to 0.5 mm). Suddenly at hour 28, he develops severe recurrent crushing chest pain, diaphoresis, and **abrupt new 4.5 mm convex ST-segment RE-ELEVATION strictly in leads V1–V4 with new reciprocal ST depression in II, III, aVF** (no PR depression, no friction rub). What is the single most likely diagnosis and mandatory action?',
    patientDemographics: '61-year-old male 28 hours post-LAD primary PCI with abrupt recurrent pain & V1–V4 STE',
    medicalHistory: 'Proximal LAD DES 28 hours ago; initial complete ST resolution.',
    clinicalExamination: 'BP 110/68 mmHg, HR 102 bpm, severe crushing chest pain, diaphoretic.',
    investigations: [
      { parameter: 'ECG change at hour 28', siValue: 'Abrupt regional convex STE re-elevation (0.5 -> 4.5 mm) in V1–V4 + inferior reciprocal STD', flag: 'Critical' },
    ],
    options: [
      'Early post-MI epistenocardiac pericarditis — treat with ibuprofen and colchicine',
      'Dressler autoimmune pericarditis — start corticosteroids',
      'Expected benign normal evolution of healed anterior MI — reassure',
      '**Subacute/Acute Stent Thrombosis** of the freshly implanted proximal LAD stent (regional re-elevation in the exact stented territory + reciprocal STD + severe recurrent crushing pain!) -> **IMMEDIATE emergency return to the catheterisation laboratory for repeat angiography/PCI (Class I)**!',
      'Stable chronic left ventricular aneurysm',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Abrupt recurrent severe ischaemic chest pain paired with **regional convex ST re-elevation in the exact culprit territory (V1–V4) + reciprocal inferior ST depression** within 24–72 hours of primary PCI is **ACUTE/SUBACUTE STENT THROMBOSIS** until proven otherwise! It carries a 20–40% mortality rate and demands **IMMEDIATE emergency return to the cath lab** (checking stent under-expansion/malapposition/edge dissection with **IVUS or OCT** and verifying P2Y12 compliance/potency)! By contrast, early post-MI pericarditis is pleuritic/positional, lacks reciprocal ST depression, and causes diffuse concave STE or failure of T waves to invert ("persistent upright T waves"!).',
    incorrectOptionExplanations: {
      '0': 'Early post-MI pericarditis causes pleuritic positional pain and diffuse concave changes WITHOUT acute regional convex 4.5 mm re-elevation + reciprocal STD; moreover NSAIDs (ibuprofen) are Class III HARM post-MI (impair scar healing/increase rupture)!',
      '1': 'Dressler syndrome occurs WEEKS to MONTHS (2–10 weeks) post-MI, never at 28 hours, and corticosteroids impair post-MI myocardial healing.',
      '2': 'Abrupt 0.5 -> 4.5 mm regional re-elevation with crushing pain is acute re-occlusion, never normal evolution.',
      '3': 'Correct: acute/subacute proximal LAD stent thrombosis -> emergency repeat cath/PCI + intracoronary imaging (IVUS/OCT) to fix mechanical cause!',
      '4': 'LV aneurysm develops over weeks, not abruptly with crushing pain at hour 28 after initial resolution.',
    },
    pathophysiology:
      'Stent under-expansion, edge dissection, geographic miss, or inadequate platelet inhibition triggers abrupt platelet-rich thrombotic re-occlusion of the freshly deployed LAD stent.',
    clinicalManagementImplications:
      'Activate the cath lab IMMEDIATELY, administer IV anticoagulation/cangrelor or GP IIb/IIIa rescue as appropriate, perform **IVUS/OCT** to identify and correct mechanical stent issues, and remember **NSAIDs (except aspirin!) are strictly Class III Harm** in early post-MI pericarditis!',
    examinationPearl:
      'Hour 2–72 post-PCI + Severe Crushing Pain + **Regional Convex ST Re-Elevation + Reciprocal STD** = **Stent Thrombosis -> Cath Lab STAT (+ IVUS/OCT)**! Bonus pearl: Early post-MI pericarditis is treated with **high-dose ASPIRIN + Colchicine** — NEVER ibuprofen/NSAIDs/steroids (impair scar healing -> LV rupture)!',
    commonExaminationTrap:
      'Treating acute stent thrombosis conservatively as "post-MI pericarditis" (or giving ibuprofen/NSAIDs to a post-MI patient!).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Acute stent thrombosis emergency management and post-MI pericarditis (avoid NSAIDs)' },
      { id: 'eapci-2019-intracoronary-imaging-p2', section: 'IVUS/OCT guidance for stent thrombosis mechanical cause' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Abrupt regional 4.5 mm convex ST re-elevation in V1–V4 + inferior reciprocal STD at 28 h = LAD stent thrombosis.',
      nextManagementStep: 'Emergency repeat coronary angiography/PCI with IVUS/OCT to identify and correct mechanical cause.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-177',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'Spontaneous Coronary Artery Dissection (SCAD) Presenting as Anterior STEMI — Angiographic & Conservative Management Nuances',
    scenarioBody:
      'A 41-year-old previously healthy woman with NO traditional atherosclerotic risk factors (non-smoker, normal lipids, history of migraines) presents 10 days postpartum with acute crushing chest pain and 3.5 mm ST-segment elevation in leads V1–V4 (compare linked ECG_015 anteroseptal STEMI). Emergency coronary angiography reveals a long, smooth diffuse tubular narrowing of the mid-to-distal LAD with TIMI 3 flow and completely normal smooth walls in the RCA and LCx — classic **Type 2 Spontaneous Coronary Artery Dissection (SCAD)**, and her chest pain has now completely settled with stable haemodynamics. What is the preferred management strategy in stable SCAD with preserved TIMI 3 flow?',
    patientDemographics: '41-year-old postpartum female with Type 2 LAD SCAD, TIMI 3 flow, now pain-free and stable',
    medicalHistory: '10 days postpartum, migraines, zero atherosclerotic risk factors.',
    clinicalExamination: 'BP 120/74 mmHg, HR 74 bpm regular, pain resolved, stable.',
    investigations: [
      { parameter: 'Coronary angiography', siValue: 'Long smooth diffuse mid-distal LAD narrowing (Type 2 SCAD) with TIMI 3 flow', flag: 'Critical' },
    ],
    options: [
      'Routine aggressive PCI stenting of the entire dissected LAD segment even with TIMI 3 flow and resolved pain',
      'Administer systemic IV tenecteplase immediately to dissolve the intramural haematoma',
      '**Conservative medical management** (beta-blocker + aspirin; avoid unnecessary PCI because wiring/stenting fragile SCAD arteries carries high risk of iatrogenic dissection propagation, intramural haematoma extrusion, and stent malapposition — >80–90% heal spontaneously within 1–3 months!; reserve PCI strictly for ongoing ischaemia, TIMI 0–1 occlusion, LMS involvement, or haemodynamic instability) + screen for **fibromuscular dysplasia (FMD)** from brain-to-pelvis!',
      'Emergency surgical triple-vessel CABG despite TIMI 3 flow and resolved pain',
      'Lifelong triple therapy with warfarin, prasugrel, and aspirin',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      '**SCAD** accounts for ~25–35% of MI in women <50 years and is the #1 cause of pregnancy/postpartum MI (strongly linked to **fibromuscular dysplasia [FMD]**!). Crucially, unlike atherosclerotic plaque rupture: (1) **Fibrinolysis is CONTRAINDICATED** (expands intramural haematoma -> vessel rupture/tamponade!); (2) **Conservative therapy is STRONGLY PREFERRED** when the patient is stable, pain-free, with preserved TIMI 3 flow (and no LMS/proximal occlusion), because PCI in SCAD has high technical failure (~30–50% dissection propagation!) whereas >85% heal completely on their own! (3) **Beta-blockers** specifically reduce recurrent SCAD, and **brain-to-pelvis CT/MR angiography** is recommended to screen for FMD / cerebral aneurysms!',
    incorrectOptionExplanations: {
      '0': 'Routine PCI in stable TIMI-3 SCAD propagates the intramural haematoma and causes late stent malapposition once the haematoma resorbs!',
      '1': 'Thrombolysis is HARMFUL in SCAD because it bleeds into and expands the intramural haematoma!',
      '2': 'Correct: conservative management (beta-blocker + aspirin, inpatient monitoring 3–5 d) + FMD screening in stable TIMI-3 SCAD; reserve PCI strictly for shock, LMS, TIMI 0–1, or refractory ischaemia!',
      '3': 'CABG is reserved for LMS/extensive multivessel SCAD with failed PCI/instability (grafts often occlude later once native SCAD heals!).',
      '4': 'Anticoagulation/warfarin is AVOIDED in SCAD once diagnosed because it expands the intramural haematoma!',
    },
    pathophysiology:
      'Spontaneous tearing of the intima or rupture of vasa vasorum creates an intramural haematoma compressing the true coronary lumen; avoiding instrumentation/anticoagulation allows natural resorption and healing over 4–12 weeks.',
    clinicalManagementImplications:
      'Observe inpatient 3–5 days (highest risk of early extension), start beta-blocker (reduces SCAD recurrence!) + aspirin, STOP heparin/anticoagulation once SCAD is confirmed without thrombus, and screen brain-to-pelvis for fibromuscular dysplasia (FMD).',
    examinationPearl:
      'SCAD Board Rules: Young/postpartum woman + Anterior STEMI -> **Conservative therapy preferred if stable & TIMI 3** (avoid routine PCI — propagates haematoma!) | **NO Thrombolysis & STOP Heparin** | **Beta-blockers** cut recurrence | **Screen brain-to-pelvis for FMD!**',
    commonExaminationTrap:
      'Stenting a stable TIMI-3 distal LAD SCAD automatically or continuing therapeutic heparin/thrombolysis after SCAD is recognised.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Spontaneous coronary artery dissection (SCAD) conservative management and FMD screening' },
      { id: 'esc-2025-pregnancy', section: 'Pregnancy-associated SCAD management' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Conservative management (beta-blocker + aspirin, stop heparin, monitor 3–5 d) + screen brain-to-pelvis for FMD.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-178',
    caseKey: 'ECG_015',
    ecgDomain: 'management',
    title: 'Primary Prevention ICD Timing After Acute Anterior STEMI — Mandatory 40-Day Waiting Period (DINAMIT / IRIS Trials)',
    scenarioBody:
      'A 63-year-old man survives an extensive anteroseptal STEMI (linked ECG_015) treated with primary PCI to the proximal LAD. Five days post-MI, prior to hospital discharge, his transthoracic echocardiogram shows **LVEF 31%** with anterior akinesia. He had one episode of VF at hour 2 BEFORE primary PCI (promptly defibrillated) and has had ZERO sustained ventricular arrhythmias since hour 48. According to the **2022 ESC VA/SCD Guidelines** and **DINAMIT / IRIS trials**, should a permanent ICD be implanted BEFORE hospital discharge on day 5?',
    patientDemographics: '63-year-old male day 5 post-anterior STEMI with LVEF 31% and early (<48 h) VF',
    medicalHistory: 'Extensive anterior STEMI treated with primary PCI; early VF at hour 2 only; now day 5.',
    clinicalExamination: 'Stable on optimal four-pillar GDMT, BP 114/70 mmHg, HR 64 bpm.',
    investigations: [
      { parameter: 'Day 5 pre-discharge LVEF', siValue: '31%', referenceRange: '>=55%', flag: 'Low' },
    ],
    options: [
      'Yes — implant permanent ICD on day 5 because early VF at hour 2 qualifies as secondary-prevention ICD',
      'Yes — implant permanent ICD on day 5 whenever pre-discharge LVEF is <=35%',
      'No — **VF/VT occurring strictly within the first 48 hours of acute MI** is acute ischaemia-driven and does NOT mandate a secondary-prevention ICD! Moreover, **DINAMIT & IRIS** proved early routine primary-prevention ICD implantation within **<40 days post-MI** does NOT improve total survival (**Class III!**) — optimise four-pillar GDMT and **re-evaluate LVEF at >=6–12 weeks (>=40 days post-MI, or >=90 days post-revascularisation in ACC/AHA)** before implanting a primary-prevention ICD if LVEF remains <=35%!',
      'No — ICD is never indicated post-MI unless LVEF drops below 15%',
      'Replace beta-blocker with oral amiodarone for 6 months instead of reassessing LVEF',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Two golden post-MI ICD rules tested on EVERY cardiology board exam: (1) **Early VT/VF within <48 hours of acute MI** (prior to/during acute reperfusion) reflects acute reversible ischaemia and does **NOT** trigger a secondary-prevention ICD (unlike sustained VT/VF occurring **>48 hours** post-MI without reversible ischaemia -> Class I secondary-prevention ICD!); (2) **DINAMIT & IRIS trials** proved that routine early primary-prevention ICD implantation **<40 days after MI** fails to reduce all-cause mortality (Class III) because many stunned ventricles recover LVEF >35% on GDMT and early non-arrhythmic death (rupture/re-infarction/HF) predominates! Therefore: optimise 4-pillar GDMT and **reassess LVEF >=6 weeks (40 days) post-MI** (ESC 2022: **>=6 weeks**; ACC/AHA: >=40 d post-MI & >=90 d post-revascularisation)!',
    incorrectOptionExplanations: {
      '0': 'Early VF at hour 2 (<48 h post-MI) is ischaemia-mediated and does NOT warrant secondary-prevention ICD once culprit artery is revascularised!',
      '1': 'Day 5 routine primary-prevention ICD is Class III (DINAMIT & IRIS trials showed zero overall mortality benefit!).',
      '2': 'Correct: early <48 h VF ≠ secondary ICD; wait >=40 days / >=6 weeks on optimal GDMT and repeat LVEF before primary-prevention ICD (if still <=35% + NYHA II–III)!',
      '3': 'Primary-prevention post-MI ICD cutoff is LVEF <=35% (NYHA II–III) or <=30% (NYHA I) at >=40–90 days post-MI.',
      '4': 'Prophylactic amiodarone does not reduce total mortality post-MI and never replaces beta-blockers or proper LVEF reassessment.',
    },
    pathophysiology:
      'Stunned peri-infarct myocardium frequently recovers systolic function significantly over 6–12 weeks of neurohormonal blockade (ARNI/ACEi, BB, MRA, SGLT2i), while early post-MI mortality within 40 days is heavily driven by non-arrhythmic mechanical/pump failure.',
    clinicalManagementImplications:
      'Discharge on full four-pillar HFrEF GDMT + DAPT + high-intensity statin, consider wearable cardioverter-defibrillator (WCD, Class IIb in selected very-high-risk patients), and schedule repeat LVEF echocardiography at 6–12 weeks!',
    examinationPearl:
      'Post-MI ICD Rules: (1) **<48 h VT/VF** = Reversible acute ischaemia (NO secondary ICD!); **>48 h sustained VT/VF** = **Class I Secondary ICD**! (2) Primary-prevention ICD = **WAIT >=40 days (>=6 weeks ESC / 90 days post-revasc ACC/AHA)** on GDMT (**DINAMIT/IRIS** proved <40 d ICD = Class III!).',
    commonExaminationTrap:
      'Implanting an ICD on Day 5 post-STEMI because of either LVEF 31% or an episode of VF at Hour 2 before primary PCI!',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Post-MI ICD timing (>=6 weeks / 40 days — DINAMIT/IRIS) and <48 h VF rule' },
      { id: 'esc-2023-acs', section: 'Post-STEMI ventricular arrhythmias and LVEF reassessment' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Optimise 4-pillar GDMT and reassess LVEF >=6 weeks (40 days) post-MI before primary-prevention ICD; <48 h VF does not mandate immediate ICD.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-179',
    caseKey: 'ECG_015',
    ecgDomain: 'diagnosis',
    title: 'Post-Anterior MI Persistent ST Elevation at 3 Months — Differentiating LV Aneurysm vs Acute Re-Infarction (T/QRS Ratio)',
    scenarioBody:
      'A 66-year-old man who sustained a large anteroseptal STEMI 6 months ago (linked ECG_015) presents to clinic completely pain-free for routine follow-up. His resting 12-lead ECG reveals deep **pathological QS complexes in V1–V4** with **persistent 2.5 mm ST-segment elevation in V2–V3** and shallow inverted/flat T waves (amplitude of T wave in V3 = 2.0 mm; QRS amplitude in V3 = 12 mm -> **T/QRS ratio = 0.17**). Serial hs-cTnT is stable at 12 ng/L. How does the **Smith T/QRS ratio rule** help distinguish chronic **left ventricular aneurysm** from **acute anterior STEMI**?',
    patientDemographics: '66-year-old pain-free male 6 months post-anterior MI with persistent V2–V3 STE',
    medicalHistory: 'Prior large anterior STEMI 6 months ago; asymptomatic; stable hs-cTnT 12 ng/L.',
    clinicalExamination: 'Double systolic precordial impulse, BP 124/76 mmHg, HR 66 bpm, completely pain-free.',
    investigations: [
      { parameter: 'V1–V4 T/QRS amplitude ratio', siValue: 'Maximal T/QRS = 0.17 (<0.36) and sum(T)/sum(QRS) = 0.14 (<0.22); deep QS waves', flag: 'Normal' },
    ],
    options: [
      'Persistent ST elevation >=6 weeks post-MI with deep QS waves ALWAYS confirms acute re-occlusion requiring emergency fibrinolysis',
      'In **chronic LV aneurysm**, T waves are relatively small/shallow compared with deep QS complexes (**T/QRS ratio <0.36 in EVERY lead V1–V4** and **sum of T / sum of QRS in V1–V4 <=0.22**), whereas **acute anterior STEMI** exhibits tall hyperacute T waves (**T/QRS >0.36 in >=1 lead V1–V4**)! Confirm LV aneurysm (and screen for mural **apical LV thrombus**!) by echocardiography!',
      'Acute anterior STEMI always has T/QRS ratio <0.10',
      'Left ventricular aneurysm eliminates all Q waves across V1–V4',
      'No echocardiogram is ever needed when chronic LV aneurysm is suspected',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Persistent ST elevation weeks to months after anterior STEMI paired with deep QS waves in V1–V4 is the classic ECG signature of a **chronic left ventricular anterior/apical aneurysm**! When a patient with prior anterior MI presents with chest symptoms, the validated **Smith LV Aneurysm vs Acute Anterior STEMI Rule** distinguishes them with >90% accuracy: if **T-wave amplitude / QRS amplitude >0.36** in ANY lead V1–V4 (or sum T / sum QRS >0.22 across V1–V4), favour **ACUTE anterior STEMI** (tall hyperacute T waves!); if **<0.36 in ALL V1–V4** (here 0.17!), favour **chronic LV aneurysm**! Always perform **contrast echocardiography / CMR** to exclude **apical LV mural thrombus**!',
    incorrectOptionExplanations: {
      '0': 'Chronic LV aneurysm produces lifelong persistent ST elevation in V1–V4 without acute coronary occlusion; fibrinolysis would be harmful!',
      '1': 'Correct: T/QRS <0.36 in all V1–V4 (and sum <0.22) + deep QS + pain-free/flat troponin = chronic LV aneurysm -> echo to evaluate LVEF & apical thrombus!',
      '2': 'Acute anterior STEMI features TALL hyperacute T waves (T/QRS >0.36), NOT <0.10.',
      '3': 'Chronic LV aneurysm classically displays DEEP established QS complexes in V1–V4.',
      '4': 'Echocardiography (ideally with ultrasound enhancing agent / contrast) is essential to detect apical LV thrombus (which warrants therapeutic anticoagulation!) and quantify LVEF.',
    },
    pathophysiology:
      'Thin, dyskinetic fibrous scar tissue in an anterior LV aneurysm bulges paradoxically during systole, creating persistent mechanical/electrical systolic injury currents (fixed ST elevation) without fresh hyperacute T-wave currents.',
    clinicalManagementImplications:
      'Always compare against old baseline ECGs, apply the Smith T/QRS (>0.36) rule when acute vs chronic STE is uncertain, and screen for apical LV mural thrombus with contrast echocardiography or CMR.',
    examinationPearl:
      'Persistent STE Post-Anterior MI = **LV Aneurysm** (screen for **apical LV thrombus**!). **Smith Rule (Acute STEMI vs Old LV Aneurysm)**: **T/QRS >0.36** in any lead V1–V4 (tall T!) = **ACUTE STEMI**; **T/QRS <0.36** in all V1–V4 (small/flat T + deep QS!) = **Chronic LV Aneurysm**!',
    commonExaminationTrap:
      'Activating emergency thrombolysis/PCI for a pain-free patient’s chronic baseline LV aneurysm ECG without checking prior ECGs or the T/QRS ratio.',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Complications of anterior MI (LV aneurysm and LV thrombus)' },
      { id: 'acc-aha-2025-acs', section: 'Differentiating acute anterior STEMI from chronic LV aneurysm' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Deep V1–V4 QS waves + persistent STE + T/QRS 0.17 (<0.36) = chronic anterior LV aneurysm.',
      nextManagementStep: 'Compare with baseline ECG and perform contrast echocardiography to evaluate LVEF and exclude apical LV thrombus.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-180',
    caseKey: 'ECG_015',
    ecgDomain: 'management',
    title: 'Multivessel Non-Culprit Revascularisation After Anterior STEMI — COMPLETE Trial & ESC 2023 Class I Recommendation',
    scenarioBody:
      'A 62-year-old man WITHOUT cardiogenic shock undergoes successful primary PCI of an acute proximal LAD occlusion for anteroseptal STEMI (linked ECG_015). Angiography also reveals a severe 85% non-culprit stenosis in the mid-RCA. According to the **COMPLETE trial** and **2023 ESC ACS Guidelines**, what is the Class I recommendation regarding this severe non-culprit RCA lesion?',
    patientDemographics: '62-year-old haemodynamically stable male post-primary LAD PCI with 85% non-culprit RCA stenosis',
    medicalHistory: 'Anterior STEMI (no cardiogenic shock); successful culprit LAD primary PCI; bystander 85% mid-RCA lesion.',
    clinicalExamination: 'Haemodynamically stable, BP 126/76 mmHg, HR 72 bpm, pain-free.',
    investigations: [
      { parameter: 'Non-culprit coronary anatomy', siValue: '85% mid-RCA stenosis (haemodynamically stable, no cardiogenic shock)', flag: 'High' },
    ],
    options: [
      'Complete revascularisation of the non-culprit RCA lesion is **Class I recommended** (either during the index PCI procedure or staged within **45 days**, guided by angiography — COMPLETE trial demonstrated a significant 26% reduction in CV death or MI! — contrasting sharply with **cardiogenic shock**, where **CULPRIT-SHOCK** mandates **culprit-only index PCI [Class I]**!)',
      'Never revascularise non-culprit lesions in STEMI regardless of severity or stability (Class III)',
      'Immediate surgical CABG during the index night is Class I mandatory for every bystander RCA stenosis',
      'Perform culprit-only PCI in stable STEMI and complete multi-vessel index PCI ONLY in cardiogenic shock',
      'Defer all non-culprit assessment for 2 years',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'One of the cleanest trial-driven contrasts in interventional cardiology: (1) **STEMI WITHOUT cardiogenic shock (COMPLETE trial / 2023 ESC ACS Class I Level A!)**: **Complete revascularisation** of significant non-culprit lesions (during index procedure OR staged within **45 days**!) significantly reduces cardiovascular death or myocardial infarction (HR 0.74)! (2) **STEMI WITH cardiogenic shock (CULPRIT-SHOCK trial / 2023 ESC ACS Class I!)**: Perform **CULPRIT-ONLY PCI** during the index procedure (routine immediate multivessel PCI in shock INCREASED death/renal failure -> **Class III Harm**!), reserving staged non-culprit PCI for later once shock resolves!',
    incorrectOptionExplanations: {
      '0': 'Correct: Stable STEMI = **Complete revascularisation** during index PCI or staged <=45 days (**COMPLETE trial, Class I**); Cardiogenic shock = **Culprit-only** index PCI (**CULPRIT-SHOCK, Class I**)!',
      '1': 'Ignoring significant non-culprit lesions in stable STEMI worsens CV death and recurrent MI (COMPLETE trial).',
      '2': 'Emergency CABG is unnecessary when a straightforward 85% RCA stenosis is easily treated by staged PCI.',
      '3': 'This completely reverses COMPLETE (stable -> complete!) and CULPRIT-SHOCK (shock -> culprit-only index!).',
      '4': 'Staged revascularisation in COMPLETE and ESC 2023 is recommended within **45 days** (not 2 years).',
    },
    pathophysiology:
      'Non-culprit vulnerable plaques in acute STEMI exhibit pan-coronary inflammatory instability; complete revascularisation in stable patients prevents recurrent plaque rupture, whereas prolonged contrast/procedural stress in cardiogenic shock worsens kidney injury and shock mortality.',
    clinicalManagementImplications:
      'Complete revascularisation (index or staged within 45 days, Class I ESC 2023) for stable STEMI without shock; culprit-only index PCI (Class I) for STEMI with cardiogenic shock.',
    examinationPearl:
      'STEMI Multivessel Revascularisation Split (ESC 2023): **No Shock** -> **COMPLETE Trial (Class I)**: Complete revascularisation (index or staged <=45 days)! **Cardiogenic Shock** -> **CULPRIT-SHOCK (Class I)**: **Culprit-ONLY** index PCI (immediate multivessel = Class III Harm)!',
    commonExaminationTrap:
      'Applying CULPRIT-SHOCK (culprit-only) to a stable non-shock STEMI patient, or performing immediate multivessel PCI in cardiogenic shock!',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Complete revascularisation in stable STEMI (COMPLETE) vs culprit-only in shock (CULPRIT-SHOCK)' },
      { id: 'acc-aha-2025-acs', section: 'Multivessel PCI in STEMI' },
    ],
    trialReferenceIds: ['trial-complete', 'trial-culprit-shock'],
    structuredOverrides: {
      nextManagementStep: 'Perform complete revascularisation of the 85% mid-RCA lesion (index or staged <=45 days, Class I per COMPLETE / ESC 2023).',
    },
  }),
];
