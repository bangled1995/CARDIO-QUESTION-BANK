import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 11 (15 questions: ECG-EXP-151 to ECG-EXP-165)
 * Cases covered: ECG_013 (6 questions -> 12/12) & ECG_014 (9 questions)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 */
export const ECG_EXPANSION_BATCH_11: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-151',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'Masquerading Bundle Branch Block — High-Risk Variant of Bifascicular Block Mimicking LBBB in Limb Leads',
    scenarioBody:
      'A 78-year-old man with hypertension and exertional presyncope has a resting 12-lead ECG (compare linked ECG_013 bifascicular block) showing a classic **RBBB pattern in V1–V2** (tall broad R′ wave, QRS 146 ms), YET in the limb leads (**I and aVL**) and lateral precordial leads (**V5–V6**) there is **NO terminal S wave at all** — instead showing broad monophasic R waves mimicking LBBB alongside marked left axis deviation (−65°). What is this rare high-risk ECG entity called?',
    patientDemographics: '78-year-old male with presyncope and RBBB in V1 but LBBB-like limb/lateral leads',
    medicalHistory: 'Hypertension, severe calcific aortic sclerosis, recent presyncope.',
    clinicalExamination: 'BP 134/76 mmHg, HR 58 bpm regular.',
    investigations: [
      { parameter: 'Precordial vs Limb lead pattern', siValue: 'RBBB (broad R′) in V1 + absent S wave (LBBB-like) in I, aVL, V5–V6 + axis −65°', flag: 'Critical' },
    ],
    options: [
      'Benign incomplete RBBB with normal sinus axis',
      'Standard uncomplicated right bundle branch block',
      'Right-arm–left-arm electrode reversal',
      'Pure isolated left anterior fascicular block',
      '**Masquerading Bundle Branch Block** — complete RBBB combined with high-degree LAFB and severe concomitant LVH/LV myocardial fibrosis/left bundle delay (masking the terminal rightward S wave in I, aVL, and V5–V6), carrying an exceptionally high risk of sudden progression to complete AV block and poor cardiovascular prognosis!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Masquerading Bundle Branch Block** is a classic specialist fellowship board pattern: the precordial right leads (V1–V2) clearly show **RBBB**, while the limb leads (I, aVL — "standard masquerading") and/or V5–V6 ("precordial masquerading") lose their expected terminal RBBB S wave and mimic **LBBB**! Mechanistically, severe concomitant **LAFB + LVH / LV lateral scar / distal left bundle delay** generates massive leftward-superior terminal forces that cancel out the terminal rightward RBBB vector in leads I, aVL, and V5–V6. It signals advanced diffuse biventricular/trifascicular disease with high risk of complete AV block!',
    incorrectOptionExplanations: {
      '0': 'QRS is 146 ms with marked LAD (−65°) and lost lateral S waves — never benign incomplete RBBB.',
      '1': 'Standard RBBB ALWAYS displays a broad slurred terminal S wave (>40 ms) in leads I and V6.',
      '2': 'RA–LA swap inverts lead I (negative P and QRS), whereas here lead I has a tall broad positive R wave.',
      '3': 'Isolated LAFB has QRS <120 ms without an RBBB pattern in V1.',
      '4': 'Correct: Masquerading BBB (RBBB in V1 + LBBB-like absent S waves in I/aVL/V5–V6) signifies severe RBBB + LAFB + LVH/LV disease with high risk of progression to complete heart block!',
    },
    pathophysiology:
      'Severe left ventricular hypertrophy/fibrosis and high-grade LAFB shift late terminal ventricular forces superiorly and leftward, completely cancelling the usual terminal rightward RBBB S wave in leads I, aVL, and V5–V6.',
    clinicalManagementImplications:
      'Perform urgent echocardiography (high prevalence of severe LVH/cardiomyopathy/CAD) and evaluate presyncope promptly per the bifascicular block EPS (HV >=70 ms) / pacing pathway.',
    examinationPearl:
      'RBBB in V1 (tall R′) + LBBB appearance (NO S wave!) in I, aVL, V5–V6 + Left Axis Deviation = **Masquerading Bundle Branch Block** -> Severe RBBB + LAFB + LVH/LV scar -> Very high risk of Complete Heart Block!',
    commonExaminationTrap:
      'Misclassifying Masquerading BBB as "LBBB" by glancing only at leads I/aVL/V6 and missing the tall R′ in V1, or assuming it is simple benign RBBB.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'High-risk intraventricular conduction defects and syncope workup' }],
    structuredOverrides: {
      qrsMorphology: 'RBBB in V1 with absent terminal S waves (LBBB-like) in I, aVL, V5–V6 = Masquerading Bundle Branch Block.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-152',
    caseKey: 'ECG_013',
    ecgDomain: 'management',
    title: 'Pre-Existing Complete RBBB + LAFB Prior to TAVI — Highest Baseline Predictor of Post-TAVI Pacemaker Need',
    scenarioBody:
      'An 82-year-old man with severe symptomatic aortic stenosis and baseline **bifascicular block (CRBBB + LAFB; linked ECG_013)** is evaluated by the Heart Team for transcatheter aortic valve implantation (TAVI). Compared with a patient having a normal narrow baseline ECG, how does his pre-existing CRBBB affect procedural planning and post-TAVI conduction risk?',
    patientDemographics: '82-year-old male with severe AS and baseline CRBBB + LAFB referred for TAVI',
    medicalHistory: 'Severe symptomatic calcific AS (AVA 0.7 cm²); baseline CRBBB + LAFB (1:1 conduction).',
    clinicalExamination: 'Late-peaking ejection systolic murmur radiating to carotids, soft S2.',
    investigations: [
      { parameter: 'Pre-TAVI ECG', siValue: 'Baseline complete RBBB + LAFB (PR 190 ms)', flag: 'High' },
    ],
    options: [
      'Baseline RBBB completely protects against post-TAVI AV block because the TAVI frame only compresses the right bundle',
      'Baseline RBBB is an absolute contraindication to TAVI; only medical therapy is permitted',
      'Prophylactic permanent pacemaker MUST be implanted 1 month BEFORE TAVI in every patient with baseline RBBB',
      'No telemetry is required after TAVI if 1:1 conduction persists at the end of the case',
      'Pre-existing **RBBB is the #1 baseline ECG predictor of post-TAVI complete AV block** (~25–40% pacemaker rate, because the TAVI valve frame mechanically injures the adjacent LEFT bundle branch in the membranous septum — leaving zero functioning bundles!); **do NOT implant a prophylactic pacemaker pre-TAVI (Class III)**, but DO keep continuous telemetry >=48 h (high vigilance for immediate/delayed CHB) and consider high valve implantation / balloon-expandable prosthesis selection!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Anatomically, the TAVI stent frame sits directly against the **left bundle branch** beneath the non-coronary/right-coronary aortic cusps! If the patient ALREADY has a blocked **right bundle branch (RBBB)** before TAVI, any procedural compression of the left bundle causes INSTANT complete third-degree AV block! Consequently, pre-existing RBBB is the single strongest baseline predictor of post-TAVI pacemaker need (25–40%). Per **2021 ESC Pacing Guidelines**, routine prophylactic pacemaker implantation BEFORE TAVI is NOT recommended (Class III unless already indicated), while Heart Teams optimise implantation depth (cusp-overlap/higher implant), favour lower-radial-force valves when appropriate, retain temporary pacing wire backup as needed, and monitor closely >=48 h (with Class IIa pacing if new PR/QRS progression develops in pre-existing RBBB!).',
    incorrectOptionExplanations: {
      '0': 'The TAVI frame compresses the LEFT bundle branch beneath the aortic annulus — when the RIGHT bundle is already blocked, complete heart block occurs immediately!',
      '1': 'Baseline RBBB is NOT a contraindication to life-saving TAVI; it simply guides valve choice, implant height, and post-TAVI rhythm surveillance.',
      '2': 'Pre-TAVI prophylactic permanent pacemaker in asymptomatic RBBB is Class III (60–75% still do NOT need permanent pacing!).',
      '3': 'Pre-existing RBBB patients have high risk of delayed complete heart block over the first 48–72 hours post-TAVI and strictly require >=48 h telemetry.',
      '4': 'Correct: baseline RBBB is the #1 predictor of post-TAVI complete AV block -> optimise valve/implant height, maintain close telemetry >=48 h, and avoid routine pre-TAVI prophylactic pacing!',
    },
    pathophysiology:
      'Aortic annular expansion compresses the proximal left bundle branch directly below the membranous septum; in pre-existing RBBB, unilateral left bundle injury immediately severs the sole remaining AV-to-ventricular pathway.',
    clinicalManagementImplications:
      'Counsel the patient transparently pre-TAVI about elevated pacemaker probability (~25–40%), utilise cusp-overlap high-implantation technique, keep temporary backup pacing readiness, and follow the 2021 ESC Post-TAVI Conduction Algorithm closely.',
    examinationPearl:
      '#1 Baseline ECG Predictor of Post-TAVI Complete Heart Block = **Pre-existing RBBB** (because TAVI compresses the LEFT bundle)! Do NOT pace prophylactically pre-TAVI; monitor closely >=48 h (if pre-existing RBBB develops further PR/QRS increase >=20 ms post-TAVI -> ESC 2021 Class IIa pacing/EP study)!',
    commonExaminationTrap:
      'Thinking pre-existing LBBB carries a higher post-TAVI complete AV block risk than pre-existing RBBB (it is the exact opposite: RBBB is #1!).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Pre-existing RBBB as strongest predictor of post-TAVI pacing' },
      { id: 'esc-eacts-2025-vhd', section: 'TAVI pre-procedural conduction risk assessment' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Pre-existing CRBBB + LAFB is the #1 baseline predictor of complete AV block during/after TAVI.',
    },
    categoryOverride: 'Valvular heart disease',
    subcategoryOverride: 'Pre-TAVI Conduction Risk Stratification',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-153',
    caseKey: 'ECG_013',
    ecgDomain: 'measurement',
    title: 'Measuring Frontal QRS Axis in Complete RBBB — Why You Use Only the Initial 60–80 ms (Unblocked LV Forces)',
    scenarioBody:
      'A cardiology trainee evaluates a patient with bifascicular block (CRBBB + LAFB; linked ECG_013) where lead I shows a tall narrow initial R wave (+7 mm, 45 ms) followed by a broad slurred terminal S wave (−5 mm, 75 ms), while lead aVF shows a tiny initial r (+1 mm) followed by a deep S wave (−10 mm). Why can blindly trusting the automated total QRS axis in RBBB sometimes misdiagnose right axis deviation, and how do you accurately verify concomitant LAFB in complete RBBB?',
    patientDemographics: '70-year-old male with CRBBB + LAFB axis measurement evaluation',
    medicalHistory: 'Routine ECG teaching case with complete RBBB + LAFB.',
    clinicalExamination: 'Normal cardiovascular exam.',
    investigations: [
      { parameter: 'Lead I & aVF initial vs terminal components', siValue: 'Lead I: initial +7 mm R / terminal −5 mm slurred S; Lead aVF: rS (+1 / −10 mm); Lead II: rS (+1 / −8 mm)', flag: 'High' },
    ],
    options: [
      'Measure ONLY the terminal 60 ms of the QRS complex in all limb leads to determine LAFB',
      'Ignore lead II and lead aVF completely whenever RBBB is present',
      'In complete RBBB, the **initial 60–80 ms** of the QRS reflects unobstructed LEFT ventricular/fascicular activation while the **terminal 40–80 ms** reflects delayed right ventricular depolarisation (the slurred S in I/V6); therefore, diagnose concomitant **LAFB** using the **initial (first 60–80 ms) frontal QRS axis** (between −45° and −90°, with qR in I/aVL and deep rS in II, III, aVF) rather than letting the broad terminal RBBB S wave skew the axis rightward!',
      'LAFB cannot coexist with complete RBBB',
      'Left axis deviation in RBBB always requires an axis of +120°',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In complete RBBB, left ventricular activation finishes normally during the **first ~60–80 ms** of the QRS complex, while delayed right ventricular activation produces the slurred terminal rightward vector (broad S in lead I, broad R′ in aVR/V1). If the terminal RBBB S wave in lead I is very wide/deep, an automated total-area axis calculation can be pulled rightward, masking LAFB! Inspecting the **initial 60–80 ms vector** (qR in I/aVL + deep rS in II, III, aVF -> initial axis <−45°) accurately identifies concomitant LAFB (bifascicular block)!',
    incorrectOptionExplanations: {
      '0': 'The terminal 60 ms represents delayed RV depolarisation (always rightward toward V1/aVR in RBBB), NOT left fascicular axis!',
      '1': 'Leads II, III, and aVF (deep rS complexes with S_III > S_II) are essential to confirm LAFB.',
      '2': 'Correct: assess the initial 60–80 ms LV activation vector (qR in I/aVL, deep rS in II/III/aVF, axis <−45°) to diagnose LAFB accurately beneath complete RBBB.',
      '3': 'CRBBB + LAFB is in fact the SINGLE MOST COMMON bifascicular block in clinical cardiology!',
      '4': '+120° is marked RIGHT axis deviation (LPFB/RVH), not left axis deviation.',
    },
    pathophysiology:
      'Because LV activation via the intact left posterior fascicle occurs completely within the first 60–80 ms before delayed transmyocardial RV spread dominates the final 60 ms, separating initial vs terminal vectors cleanly isolates left fascicular block from right bundle block.',
    clinicalManagementImplications:
      'Always evaluate initial LV depolarisation forces (leads I, aVL, II, III, aVF) in complete RBBB so concomitant LAFB (bifascicular block) is never missed.',
    examinationPearl:
      'In Complete RBBB: **First 60–80 ms = LV (Fascicular Axis!)**; **Last 60 ms = Delayed RV (Terminal S in I/V6, R′ in V1)**! Use the initial 60–80 ms vector to diagnose LAFB (<−45°) or LPFB (>+90°–120°)!',
    commonExaminationTrap:
      'Letting an automated ECG machine’s total-QRS-area axis reading (skewed rightward by a giant terminal RBBB S wave in lead I) fool you into missing bifascicular block (CRBBB + LAFB).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Axis determination in complete RBBB with fascicular block' }],
    structuredOverrides: {
      cardiacAxis: 'Initial 60–80 ms LV vector confirms LAFB (<−45°: qR in I/aVL, rS in II/III/aVF) beneath complete RBBB.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-154',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'Bifascicular Block + Pulmonary Embolism / Acute Cor Pulmonale vs Chronic Degenerative RBBB',
    scenarioBody:
      'A 66-year-old man presents with acute dyspnoea and syncope 10 days after colorectal surgery. His 12-lead ECG reveals a **NEW complete RBBB** (not present on his preoperative ECG 2 weeks ago!) accompanied by sinus tachycardia at 118 bpm, T-wave inversions in V1–V4, and rightward shift compared with baseline (contrast with chronic stable CRBBB + LAFB in linked ECG_013). What acute life-threatening diagnosis does NEW RBBB + sinus tachycardia + post-op syncope most urgently suggest?',
    patientDemographics: '66-year-old male 10 days post-colectomy with syncope, sinus tachycardia 118 bpm, and new RBBB',
    medicalHistory: 'Colorectal cancer resection 10 days ago; baseline narrow-QRS ECG preoperatively.',
    clinicalExamination: 'BP 96/60 mmHg, HR 118 bpm regular, SpO2 89% on air, distended neck veins, clear lungs.',
    investigations: [
      { parameter: 'ECG comparison vs pre-op', siValue: 'NEW complete RBBB + sinus tachycardia 118 bpm + V1–V4 TWI', flag: 'Critical' },
    ],
    options: [
      'Chronic benign Lenègre degenerative conduction disease',
      'Uncomplicated vasovagal syncope',
      'Isolated left anterior fascicular block',
      'Acute high-risk / massive **pulmonary embolism** causing sudden acute RV dilation and mechanical stretch/ischaemia of the subendocardial right bundle branch (which runs superficially along the RV septal endocardium!) -> initiate immediate anticoagulation, bedside echo/CTPA, and evaluate for systemic thrombolysis / PERT intervention!',
      'Benign post-surgical hypomagnesaemia',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Because the right bundle branch courses superficially along the subendocardium of the right ventricular septum, abrupt massive RV pressure overload and acute RV chamber dilation during **acute massive/submassive pulmonary embolism** directly stretches and renders ischaemic the right bundle branch — producing a **NEW complete (or incomplete) RBBB**! Paired with post-surgical malignancy, syncope, hypoxia (89%), hypotension (96/60), elevated JVP, and sinus tachycardia (118 bpm), acute high-risk PE is the #1 life-threatening diagnosis!',
    incorrectOptionExplanations: {
      '0': 'Degenerative Lenègre disease develops gradually over years, never acutely with post-op hypoxia, hypotension, and sinus tachycardia.',
      '1': 'Hypoxia (89%), JVP distension, hypotension, and new RBBB 10 days post-cancer surgery is obstructive shock from PE, not vasovagal syncope.',
      '2': 'New RBBB + tachycardia + V1–V4 TWI reflects acute RV strain, not isolated LAFB.',
      '3': 'Correct: acute post-op PE stretches the superficial RV subendocardial right bundle -> new RBBB + tachycardia + V1–V4 TWI + shock!',
      '4': 'Hypomagnesaemia prolongs QT/provokes torsades rather than acute obstructive shock and new RBBB.',
    },
    pathophysiology:
      'Sudden thromboembolic obstruction of >50% of the pulmonary vascular bed skyrockets RV systolic pressure and wall tension, compressing subendocardial RV septal perfusion and stretching the superficial right bundle branch.',
    clinicalManagementImplications:
      'Start immediate IV unfractionated heparin (do NOT delay for CTPA in high probability!), perform bedside POCUS (RV dilation/D-sign/mobile RV thrombus), obtain urgent CTPA if stable enough, and activate Pulmonary Embolism Response Team (PERT) for systemic thrombolysis / catheter thrombectomy if haemodynamically unstable (2019 ESC Acute PE Guidelines).',
    examinationPearl:
      'Post-op Syncope + Hypoxia + Sinus Tachycardia + **NEW RBBB** (absent on pre-op ECG!) = **Acute Massive/High-Risk PE** until proven otherwise! (Why? The RBB runs superficially right under the RV septal endocardium and stretches immediately when the RV balloons!)',
    commonExaminationTrap:
      'Focusing solely on the new RBBB as a "primary bradyarrhythmic syncope" and missing acute massive PE in a tachycardic, hypoxic, post-operative patient!',
    difficulty: 'Foundation',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2019-acute-pe', section: 'New RBBB and RV strain ECG signs in acute pulmonary embolism' }],
    structuredOverrides: {
      finalInterpretation: 'NEW complete RBBB + sinus tachycardia (118 bpm) + V1–V4 TWI post-colectomy = acute high-risk pulmonary embolism.',
      nextManagementStep: 'Immediate anticoagulation (UFH), bedside echo, urgent CTPA / PERT evaluation for reperfusion.',
    },
    categoryOverride: 'Pulmonary hypertension',
    subcategoryOverride: 'Acute Pulmonary Embolism — New RBBB & Obstructive Shock',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-155',
    caseKey: 'ECG_013',
    ecgDomain: 'management',
    title: 'Class IC & Sodium-Channel Toxicity in Bifascicular Block — QRS Widening >25% Rule & Sodium Bicarbonate',
    scenarioBody:
      'A 68-year-old man with baseline complete RBBB + LAFB (baseline QRS 134 ms; linked ECG_013) was inadvertently started on oral flecainide 150 mg twice daily for paroxysmal AF. Four days later he presents with dizziness and a repeat 12-lead ECG shows his sinus QRS has widened dramatically to **184 ms (+37% increase from baseline!)** with a bizarre broad rightward terminal wave in aVR. What is the mandatory rule for QRS widening on Class IC drugs and the emergency antidote for severe sodium-channel blocker cardiotoxicity?',
    patientDemographics: '68-year-old male with bifascicular block and severe flecainide-induced QRS widening (184 ms)',
    medicalHistory: 'Baseline CRBBB + LAFB (QRS 134 ms); inadvertently prescribed high-dose flecainide.',
    clinicalExamination: 'BP 96/58 mmHg, HR 62 bpm, dizzy.',
    investigations: [
      { parameter: 'QRS duration (baseline -> now)', siValue: '134 ms -> 184 ms (+37% widening — far exceeding 25% toxicity threshold)', flag: 'Critical' },
    ],
    options: [
      'Continue flecainide unchanged because QRS widening is harmless until >250 ms',
      'Give IV amiodarone to narrow the QRS complex',
      'Give IV procainamide to displace flecainide from sodium channels',
      'QRS widening **>=25% above baseline** on Class IC drugs indicates severe sodium-channel toxicity mandating immediate drug cessation (and Class IC drugs should be avoided in bifascicular block due to risk of complete AV block/proarrhythmia!); acute severe Na+-channel cardiotoxicity (QRS >120–160 ms, hypotension, VT) is treated immediately with **IV hypertonic sodium bicarbonate (1–2 mEq/kg boluses, target pH 7.50–7.55)** to overcome Na+-channel blockade via sodium load and alkalinisation!',
      'Give IV calcium gluconate as the sole specific antidote for flecainide toxicity',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Two essential clinical pharmacology ECG rules: (1) On Class IC drugs (flecainide, propafenone), **>=25% QRS widening** over baseline mandates immediate dose reduction or discontinuation (and Class IC drugs are contraindicated/avoided in bifascicular block without a pacemaker because they can precipitate complete infranodal block and ventricular fibrillation!). (2) The specific life-saving antidote for severe sodium-channel blocker toxicity (flecainide, propafenone, tricyclic antidepressants, cocaine) is **IV hypertonic SODIUM BICARBONATE** (1–2 mEq/kg IV bolus targeting arterial pH 7.50–7.55): raising extracellular Na+ outcompetes drug binding AND alkalinisation unprotonates the drug off the Na+ channel, rapidly narrowing the QRS!',
    incorrectOptionExplanations: {
      '0': 'QRS widening >=25% (+37% here, 184 ms!) predicts imminent incessant wide-complex VT/VF and cardiogenic shock.',
      '1': 'Amiodarone does NOT reverse Na+-channel blockade and worsens bradycardia/hypotension.',
      '2': 'Procainamide is ANOTHER sodium-channel blocker (Class IA) — giving it compounds Na+-channel toxicity fatally!',
      '3': 'Correct: stop flecainide (>=25% QRS widening cutoff) and administer IV hypertonic sodium bicarbonate (target pH 7.50–7.55) to narrow QRS and prevent lethal VT/VF!',
      '4': 'IV calcium is the antidote for hyperkalaemia and calcium-channel blocker toxicity, NOT sodium-channel blocker (flecainide/TCA) toxicity!',
    },
    pathophysiology:
      'Flecainide binds tightly to open cardiac Nav1.5 sodium channels (slow unbinding kinetics); serum alkalinisation (pH 7.50–7.55) increases the neutral uncharged drug fraction (promoting dissociation) while hypertonic Na+ increases the inward Na+ electrochemical gradient.',
    clinicalManagementImplications:
      'Always check an ECG 3–5 days after starting Class IC therapy (stop if QRS widens >=25%), avoid Class IC drugs in bifascicular block/structural heart disease, and treat acute Na+-channel QRS widening with IV sodium bicarbonate (plus IV lipid emulsion / VA-ECMO if refractory shock!).',
    examinationPearl:
      'Class IC (Flecainide/Propafenone) Safety Rule: Stop if QRS widens **>=25%**! Antidote for Flecainide / TCA / Na+-Channel Toxicity (wide QRS + terminal R in aVR) = **IV Sodium Bicarbonate** (target pH 7.50–7.55)!',
    commonExaminationTrap:
      'Treating flecainide-induced wide QRS or VT with procainamide or lidocaine instead of IV hypertonic sodium bicarbonate.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-af', section: 'QRS monitoring (>25% widening rule) during Class IC antiarrhythmic therapy' },
      { id: 'esc-2022-va-scd', section: 'Sodium-channel blocker proarrhythmia and bicarbonate rescue' },
    ],
    structuredOverrides: {
      qrsDuration: 'Acute +37% QRS widening (134 -> 184 ms) = severe flecainide sodium-channel toxicity.',
      nextManagementStep: 'Stop flecainide immediately and administer IV hypertonic sodium bicarbonate (target pH 7.50–7.55).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-156',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'Fixed Bifascicular Block vs Intermittent Rate-Dependent Bundle Branch Block — Phase-3 vs Phase-4 Aberrancy',
    scenarioBody:
      'A 67-year-old man with intermittent complete RBBB (compare linked ECG_013) undergoes ambulatory Holter monitoring. Every time his heart rate rises **above 115 bpm**, his QRS widens abruptly into complete RBBB (138 ms); remarkably, during deep sleep at **42 bpm** following a 1.5-second sinus pause, a SINGLE beat ALSO conducts with complete RBBB before narrowing again at 65 bpm! What two distinct electrophysiological mechanisms explain conduction block at BOTH **tachycardia (>115 bpm)** and **bradycardia/pauses (42 bpm)**?',
    patientDemographics: '67-year-old male with both tachycardia-dependent and pause-dependent RBBB',
    medicalHistory: 'Intermittent RBBB on Holter at heart rate extremes (>115 bpm and post-pause 42 bpm).',
    clinicalExamination: 'Normal baseline cardiovascular exam.',
    investigations: [
      { parameter: 'Holter RBBB appearance', siValue: 'Appears at HR >115 bpm AND after a 1.5 s pause at HR 42 bpm; narrow at 65–100 bpm', flag: 'Normal' },
    ],
    options: [
      'Both tachycardia and bradycardia BBB are caused strictly by hyperkalaemia',
      'Tachycardia-dependent BBB (>115 bpm) is **Phase-3 block** (impulse arrives early while the bundle is still in its phase-3 refractory period), whereas bradycardia/pause-dependent BBB (42 bpm) is **Phase-4 block** (spontaneous phase-4 diastolic depolarisation during a long pause partially inactivates Na+ channels in a diseased His-Purkinje bundle — almost ALWAYS indicating underlying structural conduction disease!)',
      'Phase-4 block occurs strictly during fast tachycardia >150 bpm and is always benign',
      'Phase-3 block occurs strictly after prolonged pauses >2 seconds',
      'Both represent ventricular pre-excitation via dual accessory pathways',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Classic cardiac electrophysiology distinction: (1) **Phase-3 (tachycardia-dependent / acceleration-dependent) block**: an early impulse arrives before the bundle branch finishes phase-3 repolarisation (still refractory). (2) **Phase-4 (bradycardia-dependent / deceleration-dependent) block**: during a prolonged diastole/pause, diseased His-Purkinje cells undergo abnormal spontaneous phase-4 diastolic depolarisation toward less negative potentials, inactivating voltage-gated Na+ channels so the next late beat blocks! Unlike Phase-3 block (which can occur in normal hearts at fast rates), **Phase-4 block is ALWAYS pathological** (signifying intrinsic His-Purkinje disease)!',
    incorrectOptionExplanations: {
      '0': 'Phase-3 and Phase-4 rate-dependent blocks occur with completely normal serum potassium.',
      '1': 'Correct: fast-rate block = Phase-3 (incomplete repolarisation); slow-rate/pause block = Phase-4 (diastolic depolarisation Na+ inactivation -> always pathological!).',
      '2': 'This reverses Phase-3 and Phase-4 completely.',
      '3': 'This reverses Phase-3 and Phase-4 completely.',
      '4': 'WPW causes short PR + delta waves, not tachycardia/bradycardia-dependent RBBB.',
    },
    pathophysiology:
      'Action potential Phase 3 = repolarisation (refractory to early/fast beats); Phase 4 = diastolic resting potential (abnormal upward drift during pauses inactivates Na+ channels in diseased Purkinje fibres).',
    clinicalManagementImplications:
      'Recognise Phase-4 (bradycardia/pause-dependent) BBB as a red flag for intrinsic His-Purkinje disease (warranting echocardiography and vigilant monitoring if syncope/presyncope ever develops).',
    examinationPearl:
      'Rate-Dependent Block Memory Key: **Phase-3 = Fast (Tachycardia)** (hits repolarising Phase-3 tail); **Phase-4 = Slow/Pause (Bradycardia)** (drifts up during resting Phase-4 diastole — ALWAYS pathological His-Purkinje disease!)',
    commonExaminationTrap:
      'Reversing Phase-3 and Phase-4 block on electrophysiology questions.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Electrophysiology of rate-dependent bundle branch block' }],
    structuredOverrides: {
      qrsMorphology: 'Tachycardia-induced RBBB = Phase-3 block; pause-induced RBBB = Phase-4 block (intrinsic His-Purkinje disease).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-157',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'Four Formal AHA/ACC/HRS Diagnostic Criteria for Left Anterior Fascicular Block (LAFB)',
    scenarioBody:
      'A 64-year-old man has a resting 12-lead ECG showing isolated **left anterior fascicular block (LAFB)** (linked ECG_014). According to the official AHA/ACC/HRS ECG Standardisation Guidelines, which exact quartet of criteria is required to formally diagnose isolated LAFB?',
    patientDemographics: '64-year-old male with isolated left anterior fascicular block',
    medicalHistory: 'Hypertension, asymptomatic.',
    clinicalExamination: 'Normal physical examination.',
    investigations: [
      { parameter: 'ECG LAFB features', siValue: 'Frontal axis −55°, qR in aVL, rS in II/III/aVF, QRS 104 ms, aVL R-peak time 50 ms', flag: 'High' },
    ],
    options: [
      'Frontal QRS axis between −15° and −30° with QRS >=140 ms and tall R waves in II, III, and aVF',
      'Frontal QRS axis between +90° and +180° with rS in I/aVL and qR in II/III/aVF',
      'Frontal QRS axis between **−45° and −90°**, **qR pattern in lead aVL** (and I), **rS pattern in leads II, III, and aVF** (with S in III deeper than S in II), **R-peak time (intrinsicoid deflection) in lead aVL >=45 ms**, and **QRS duration <120 ms** (in isolated LAFB)',
      'Pathological Q waves (>=40 ms) in II, III, and aVF with ST elevation >=2 mm',
      'PR interval <120 ms with slurred delta waves in V1–V6',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'The official **AHA/ACC/HRS 4-point definition of isolated LAFB** is: (1) **Frontal plane axis between −45° and −90°**, (2) **qR pattern in lead aVL** (initial small septal/inferior q followed by tall R), (3) **R-peak time (QRS onset to peak of R wave) in lead aVL >=45 ms** (reflecting delayed activation of the anterosuperior LV wall), and (4) **QRS duration <120 ms** (usually 100–115 ms; if >=120 ms, concomitant RBBB or IVCD is present) — paired characteristically with **rS complexes in II, III, and aVF** (S_III > S_II)!',
    incorrectOptionExplanations: {
      '0': '−15° to −30° is normal axis, and QRS >=140 ms violates isolated LAFB (<120 ms).',
      '1': 'RAD (+90° to +180°) with rS in I/aVL and qR in II/III/aVF defines Left POSTERIOR Fascicular Block (LPFB), the exact mirror image of LAFB!',
      '2': 'Correct: exact AHA/ACC/HRS LAFB criteria: axis −45° to −90°, qR in aVL, aVL R-peak time >=45 ms, QRS <120 ms (plus rS in II/III/aVF with S_III > S_II)!',
      '3': 'Broad Q waves without initial r in II/III/aVF signify inferior MI, not isolated LAFB.',
      '4': 'Short PR + delta waves represent WPW pre-excitation.',
    },
    pathophysiology:
      'Block in the thin slender left anterior fascicle forces initial activation inferiorly via the left posterior fascicle (small q in I/aVL, small r in II/III/aVF), followed by delayed superior-leftward wave propagation across the anterolateral wall (tall delayed R in aVL >=45 ms and deep S in II/III/aVF).',
    clinicalManagementImplications:
      'Isolated asymptomatic LAFB has a benign prognosis and requires NO pacemaker (Class III); simply ensure inferior MI and LVH are properly differentiated.',
    examinationPearl:
      'AHA/ACC/HRS LAFB 4 Criteria: (1) Axis **−45° to −90°** (note −45°, NOT −30°!), (2) **qR in aVL** (and rS in II/III/aVF with S_III > S_II), (3) **R-peak time in aVL >=45 ms**, (4) **QRS <120 ms**!',
    commonExaminationTrap:
      'Using −30° instead of −45° as the formal LAFB axis cutoff, or forgetting the >=45 ms R-peak time in lead aVL!',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Formal AHA/ACC/HRS diagnostic criteria for LAFB' }],
    structuredOverrides: {
      cardiacAxis: 'Axis −55° (−45° to −90°), qR in aVL (R-peak time 50 ms >=45 ms), rS in II/III/aVF, QRS <120 ms = classic LAFB.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-158',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'LAFB Precordial Confounders — Why LAFB Causes Deep S Waves in V5–V6 and Small q Waves in V1–V3',
    scenarioBody:
      'A 66-year-old asymptomatic man with isolated **left anterior fascicular block (LAFB; linked ECG_014)** has a resting 12-lead ECG showing **persistent deep S waves in leads V5 and V6** and tiny **narrow q waves (qrS pattern) in leads V2–V3**, causing the automated computer algorithm to print **"Cannot rule out prior anteroseptal myocardial infarction & RVH."** Why does pure LAFB commonly produce BOTH of these precordial pseudo-abnormalities?',
    patientDemographics: '66-year-old asymptomatic male with isolated LAFB and computer-flagged "septal MI"',
    medicalHistory: 'Hypertension, normal echocardiogram with zero regional wall motion abnormalities.',
    clinicalExamination: 'Normal cardiovascular exam.',
    investigations: [
      { parameter: 'Precordial leads V2–V3 & V5–V6', siValue: 'Tiny q waves (<25 ms) in V2–V3 + deep terminal S waves in V5–V6; normal echo', flag: 'Normal' },
    ],
    options: [
      'In LAFB, late ventricular forces travel markedly **SUPERIORLY** (above the horizontal plane of precordial leads V5–V6 -> producing persistent deep **S waves in V5–V6**!) while initial inferiorly directed septal forces move slightly away from slightly high-placed V2–V3 electrodes -> producing **tiny pseudo-septal q waves (<30 ms) in V2–V3** that vanish when V2–V3 are placed one intercostal space lower!',
      'LAFB always proves silent transmural anteroseptal infarction',
      'Deep S waves in V5–V6 in LAFB always confirm severe pulmonary arterial hypertension',
      'Tiny q waves in V2–V3 confirm acute anterior STEMI requiring emergency PCI',
      'LAFB eliminates all S waves across V1–V6 completely',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Pure **LAFB** creates TWO notorious precordial computer misdiagnoses: (1) **Persistent deep S waves in V5–V6** (because late anterosuperior activation moves *upward/superiorly* away from the lower-placed V5–V6 electrodes — mimicking RVH or delayed precordial transition!), and (2) **Small narrow non-pathological q waves in V1–V3** (if V2–V3 sit slightly superior to the initial inferiorly directed septal vector — mimicking "old anteroseptal MI"!). Re-recording V2–V3 one intercostal space lower immediately restores normal initial r waves and disproves anteroseptal MI!',
    incorrectOptionExplanations: {
      '0': 'Correct: superior late forces cause persistent S waves in V5–V6, and initial inferior vector relative to V2–V3 creates pseudo-septal tiny q waves in pure LAFB!',
      '1': 'Normal echocardiogram confirms zero anteroseptal scar; tiny <30 ms q waves in V2–V3 in LAFB are positional/vectorial pseudo-infarction.',
      '2': 'Deep S waves in V5–V6 in LAFB reflect superior-leftward LAFB forces, NOT right ventricular hypertrophy (which causes RAD, not LAD!).',
      '3': 'Asymptomatic tiny narrow q waves without ST elevation are never acute STEMI.',
      '4': 'LAFB characteristically DEEPENS (not eliminates) S waves in V5–V6!',
    },
    pathophysiology:
      'Delayed activation of the anterosuperior LV wall directs the final QRS dipole steeply upward (negative in inferior leads AND negative/S-wave in lower-plane precordial leads V5–V6).',
    clinicalManagementImplications:
      'Recognise LAFB-induced V2–V3 pseudo-q waves and V5–V6 deep S waves to prevent alarming automated misdiagnoses of "old anterior MI" or "RVH".',
    examinationPearl:
      'LAFB Precordial Mimics: (1) **Deep S waves in V5–V6** (superior late vector moves away from V5–V6!), (2) **Small narrow q waves in V2–V3** (disappear if you move V2–V3 one space LOWER -> disproving old septal MI!), (3) **Masks/exaggerates LVH voltage** (raises R in aVL, lowers R in V5–V6)!',
    commonExaminationTrap:
      'Diagnosing "prior anteroseptal MI" in a patient with pure LAFB based solely on tiny narrow q waves in V2–V3 and an automated computer header.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Precordial manifestations and confounders of LAFB' }],
    structuredOverrides: {
      rWaveProgression: 'LAFB produces deep persistent S waves in V5–V6 and positional narrow pseudo-q waves in V2–V3.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-159',
    caseKey: 'ECG_014',
    ecgDomain: 'measurement',
    title: 'Diagnosing LVH in the Presence of LAFB — Why R in aVL Alone Overcalls LVH & Which Criterion Remains Accurate',
    scenarioBody:
      'A 68-year-old man with hypertension and isolated **LAFB (axis −62°; linked ECG_014)** has R in lead aVL = 12 mm, S in lead III = 16 mm, S in V1 = 10 mm, R in V5 = 14 mm, and S in V3 = 18 mm. Why does the standard **R in aVL >=11 mm** LVH criterion lose specificity in LAFB, and which modified voltage criteria accurately detect true concomitant LVH in the presence of LAFB?',
    patientDemographics: '68-year-old male with hypertension and LAFB evaluated for ECG-LVH',
    medicalHistory: 'Hypertension; LAFB (axis −62°).',
    clinicalExamination: 'BP 146/86 mmHg, HR 68 bpm.',
    investigations: [
      { parameter: 'Lead voltages in LAFB', siValue: 'R aVL 12 mm, S III 16 mm, S V3 18 mm (Cornell = 30 mm; Gertsch S III + max(R+S precordial) >=30 mm)', flag: 'High' },
    ],
    options: [
      'LAFB decreases R-wave amplitude in aVL, so R in aVL >=6 mm diagnoses LVH',
      'LAFB redirects late ventricular forces markedly toward lead aVL (artificially inflating R in aVL even WITHOUT LVH!) while REDUCING precordial R in V5–V6 (falsely lowering Sokolow-Lyon); therefore in LAFB, standard R aVL >=11 mm is unreliable — instead use **male Cornell voltage (R aVL + S V3 >28 mm, here 30 mm -> positive!)**, **R in aVL >=13 mm**, or **Gertsch criterion (S in III + maximal precordial R+S >=30 mm)**, confirmed by echocardiography!',
      'Sokolow-Lyon voltage (S V1 + R V5 >=35 mm) has 99% sensitivity in LAFB',
      'LVH cannot exist in any patient who has LAFB',
      'Lead V1 R wave >5 mm is the primary LVH criterion in LAFB',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Because LAFB steers late LV forces steeply superiorly and leftward toward **lead aVL (−30°)** and away from the lower precordial plane (V5–V6), isolated LAFB **artificially INFLATES R in aVL** (false-positive LVH with the standard 11 mm cutoff!) while **artificially SHRINKING R in V5–V6** (false-negative Sokolow-Lyon!). In LAFB, validated LVH criteria are: (1) **Cornell voltage** (R aVL + S V3 >28 mm men / >20 mm women — here 12 + 18 = 30 mm!), (2) Higher **R in aVL >=13 mm** (or R I + S III >=25 mm), and (3) **Gertsch criterion (S in III + max[R+S] in any precordial lead >=30 mm)** — with echocardiography as gold standard!',
    incorrectOptionExplanations: {
      '0': 'LAFB INCREASES (not decreases) R-wave amplitude in lead aVL.',
      '1': 'Correct: LAFB inflates R aVL (false-positive 11 mm rule) and shrinks R V5–V6 (false-negative Sokolow-Lyon); Cornell voltage (>28 mm M / >20 mm F) and Gertsch criterion (>=30 mm) retain accuracy!',
      '2': 'LAFB lowers R waves in V5–V6 (creating deep S waves there), severely reducing Sokolow-Lyon sensitivity!',
      '3': 'Hypertensive LVH is in fact one of the commonest causes of LAFB!',
      '4': 'Tall R wave in V1 indicates RVH, posterior MI, or RBBB — never LVH.',
    },
    pathophysiology:
      'Superior-leftward redirection of terminal depolarisation in LAFB boosts frontal projection onto aVL (−30°) and diminishes horizontal projection onto V5–V6.',
    clinicalManagementImplications:
      'Do not rely on standard R aVL >=11 mm or Sokolow-Lyon alone when LAFB is present; apply Cornell voltage / Gertsch criterion and obtain echocardiography when LVH detection alters clinical risk management.',
    examinationPearl:
      'LVH in LAFB Trap: LAFB inflates **R in aVL** (false-positive!) and shrinks **R in V5–V6** (false-negative Sokolow-Lyon!). Use **Cornell voltage** (R aVL + S V3 >28 M / >20 F) or **Gertsch** (S_III + max precordial [R+S] >=30 mm)!',
    commonExaminationTrap:
      'Diagnosing LVH solely from R in aVL = 12 mm in a patient with LAFB, or excluding LVH solely because Sokolow-Lyon is 24 mm.',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'ECG-LVH assessment and confounders' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'AHA/ACC/HRS criteria for LVH in fascicular block' },
    ],
    structuredOverrides: {
      qrsMorphology: 'In LAFB, Cornell voltage (30 mm > 28 mm) and Gertsch criterion reliably identify concomitant LVH.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-160',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'LAFB Masking & Mimicking Inferior Myocardial Infarction — Coexisting LAFB + Prior Inferior MI (qrS vs QrS)',
    scenarioBody:
      'A 69-year-old man with known prior inferior myocardial infarction develops **new left anterior fascicular block (LAFB)** (compare linked ECG_014). How can coexisting LAFB **MASK** a prior inferior MI on the surface ECG, and what subtle lead II/III/aVF sign reveals that **BOTH inferior MI AND LAFB** are present simultaneously?',
    patientDemographics: '69-year-old male with prior inferior MI who develops concomitant LAFB',
    medicalHistory: 'Prior RCA inferior STEMI 3 years ago; now presents with axis −65°.',
    clinicalExamination: 'Stable, BP 130/78 mmHg.',
    investigations: [
      { parameter: 'Leads II, III, aVF morphology', siValue: 'Initial Q wave followed by tiny r or notched QS/QrS in II, III, aVF with qR in I/aVL and axis −65°', flag: 'High' },
    ],
    options: [
      'Coexisting LAFB can either re-introduce a small initial r wave in II/III/aVF (masking old inferior Q waves!) OR combine with inferior scar to yield a **QrS / broad QS complex in II, III, aVF** alongside a **qR complex in aVL (R-peak >=45 ms) and axis −45° to −90°** (whereas isolated inferior MI lacks the delayed qR in aVL and rarely shifts axis past −45° alone!)',
      'Inferior MI ALWAYS shifts the frontal QRS axis to +120°',
      'Isolated LAFB produces 60 ms broad QS complexes across II, III, and aVF',
      'Coexisting LAFB + inferior MI ALWAYS produces a short PR interval <110 ms',
      'Inferior MI and LAFB are mutually exclusive and cannot occur in the same patient',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'A classic advanced ECG interaction: (1) **Isolated LAFB** produces **rS** (small initial r!) in II/III/aVF + **qR** (R-peak >=45 ms) in aVL + axis −45° to −90°; (2) **Isolated inferior MI** produces broad **Q (QS/Qr)** in II/III/aVF but usually preserves axis between −30° and +30° without delayed aVL R-peak; (3) When **BOTH coexist**, LAFB’s initial inferiorly directed septal vector can occasionally *mask* inferior Q waves (creating tiny r waves!), OR inferior scar wipes out LAFB’s initial r wave leaving **Qr/QS in II, III, aVF PLUS delayed qR in aVL and axis −60°**!',
    incorrectOptionExplanations: {
      '0': 'Correct: coexisting LAFB + inferior MI can either partially mask inferior Q waves or combine broad inferior Q/QrS with delayed qR in aVL and axis <−45°.',
      '1': 'Inferior MI directs initial forces superiorly (leftward), NOT rightward (+120°).',
      '2': 'Isolated LAFB has an initial small r wave (rS), NOT broad 60 ms QS waves in II, III, aVF.',
      '3': 'PR shortening (<120 ms) is WPW pre-excitation, not LAFB + inferior MI.',
      '4': 'Inferior MI + LAFB frequently coexist in multivessel coronary artery disease.',
    },
    pathophysiology:
      'Dual pathology superimposes inferior transmural loss of initial forces (inferior Q wave) onto delayed anterosuperior LV activation (delayed tall R in aVL and deep terminal S in II/III/aVF).',
    clinicalManagementImplications:
      'Correlate inferior Q/QS + marked LAD (<−45°) with echocardiography (inferior wall motion) rather than attributing inferior QS complexes purely to benign LAFB.',
    examinationPearl:
      'Pure LAFB = **rS** in II/III/aVF + **qR** in aVL (axis −45° to −90°). Inferior QS + delayed qR in aVL + axis −65° = **BOTH Prior Inferior MI AND LAFB**!',
    commonExaminationTrap:
      'Dismissing broad QS complexes in II, III, aVF as "just LAFB" and missing a prior inferior myocardial infarction!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2024-ccs', section: 'ECG recognition of prior MI in intraventricular conduction defects' }],
    structuredOverrides: {
      qrsMorphology: 'Inferior Qr/QS combined with delayed qR in aVL and axis −65° indicates BOTH prior inferior MI and LAFB.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-161',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'Isolated Left Anterior Fascicular Block in Acute Chest Pain — New LAFB & Proximal LAD / Diagonal Artery Localisation',
    scenarioBody:
      'A 57-year-old man presents with 60 minutes of severe crushing chest pain. His 12-lead ECG shows **NEW-ONSET left anterior fascicular block (axis shifted from +30° to −60°; compare linked ECG_014)** together with subtle ST-segment elevation in **leads I, aVL, and V2** and reciprocal ST-segment depression in **leads III and aVF** ("South African Flag" sign!). Which specific coronary branch occlusion classically produces this exact combination of **new LAFB + STE in I, aVL, V2 + STD in III**?',
    patientDemographics: '57-year-old male with acute chest pain, new LAFB, and STE in I, aVL, V2',
    medicalHistory: 'Hypertension, smoker; baseline ECG 1 year ago had normal axis +30°.',
    clinicalExamination: 'BP 138/84 mmHg, HR 88 bpm, diaphoretic, ongoing severe chest pain.',
    investigations: [
      { parameter: 'ECG acute ischaemic pattern', siValue: 'New LAFB (−60°) + STE in I, aVL, V2 + reciprocal STD in III & aVF', flag: 'Critical' },
    ],
    options: [
      'Distal right coronary artery occlusion',
      'First diagonal branch (D1) of the LAD (or proximal LAD involving D1) — supplying the high anterolateral LV wall and left anterior fascicle, generating the classic **"South African Flag" high-lateral STEMI pattern** (STE in I, aVL, V2 + reciprocal STD in III) -> immediate primary PCI!',
      'Isolated right ventricular marginal branch occlusion',
      'Acute pericarditis Stage 1',
      'Benign early repolarisation variant',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Occlusion of the **first diagonal branch (D1)** of the LAD (or proximal LAD involving D1) infarcts the high anterolateral wall and often triggers **new LAFB** (since the left anterior fascicle is perfused by LAD septal/diagonal branches). On a standard 3×4 ECG layout, ST elevation appears in **I (top left), aVL (top middle-left), and V2 (middle right)** with reciprocal ST depression in **III (bottom left)** — visually tracing the exact shape of the **South African Flag**! Because leads I, aVL, and V2 are NOT adjacent on a standard printout, this high-lateral STEMI is notoriously missed unless recognised!',
    incorrectOptionExplanations: {
      '0': 'Distal RCA produces inferior STEMI (STE in III > II, aVF + reciprocal STD in I/aVL — the exact mirror opposite!).',
      '1': 'Correct: D1 / proximal LAD occlusion causes high anterolateral STEMI ("South African Flag" = STE in I, aVL, V2 + STD in III) often paired with new LAFB -> immediate primary PCI!',
      '2': 'RV marginal occlusion causes isolated V1–V3/V4R STE without high-lateral I/aVL STE.',
      '3': 'Acute pericarditis NEVER causes prominent reciprocal ST depression in lead III/aVF.',
      '4': 'New LAFB + regional STE in I/aVL/V2 + reciprocal STD in III + acute crushing chest pain is acute OMI, never benign early repolarisation.',
    },
    pathophysiology:
      'The first diagonal (D1) supplies the high anterolateral LV wall; acute epicardial injury directs the ST vector superiorly-leftward-anteriorly (toward I, aVL, V2) and directly away from lead III (+120° -> deep reciprocal STD in III!).',
    clinicalManagementImplications:
      'Activate emergency primary PCI immediately — do NOT dismiss isolated aVL/I/V2 ST elevation because the leads look "non-contiguous" on a 3×4 ECG sheet!',
    examinationPearl:
      '**"South African Flag" STEMI (D1 Diagonal / Proximal LAD)**: STE in **I, aVL, V2** + Reciprocal STD in **III** (+ often **new LAFB**)! Always check **lead aVL** whenever you see ST depression in **lead III**!',
    commonExaminationTrap:
      'Missing a high-lateral D1 STEMI because I, aVL, and V2 are scattered across different columns of a standard 3×4 ECG layout, or misreading the prominent reciprocal ST depression in III/aVF as "inferior NSTEMI"!',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'High lateral / diagonal branch STEMI and reciprocal ST depression' },
      { id: 'acc-aha-2025-acs', section: 'Acute coronary occlusion patterns beyond classic contiguous leads' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'STE in I, aVL, V2 + reciprocal STD in III + new LAFB = high-lateral D1/proximal LAD STEMI ("South African Flag").',
      nextManagementStep: 'Immediate emergency primary PCI activation.',
    },
    categoryOverride: 'Acute coronary syndromes',
    subcategoryOverride: 'High-Lateral (D1) STEMI & New LAFB ("South African Flag")',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-162',
    caseKey: 'ECG_014',
    ecgDomain: 'management',
    title: 'Isolated Asymptomatic LAFB — Pacing & Risk Stratification Guidance (ESC 2021 & ACC/AHA 2018)',
    scenarioBody:
      'A 61-year-old completely asymptomatic man with controlled hypertension is found on routine ECG to have isolated **left anterior fascicular block (axis −55°, QRS 104 ms, PR 166 ms; linked ECG_014)**. He exercises vigorously 5 days a week with zero syncope, dizziness, or chest pain. What is the prognosis of isolated LAFB and the guideline-recommended action?',
    patientDemographics: '61-year-old asymptomatic male with incidental isolated LAFB',
    medicalHistory: 'Controlled hypertension; active runner; no syncope or HF.',
    clinicalExamination: 'BP 126/76 mmHg, HR 64 bpm regular, normal cardiovascular exam.',
    investigations: [
      { parameter: 'ECG', siValue: 'Isolated LAFB (axis −55°, QRS 104 ms, PR 166 ms)', flag: 'Normal' },
    ],
    options: [
      'Urgent invasive electrophysiology study and HV interval measurement',
      'Prophylactic dual-chamber pacemaker implantation within 30 days',
      'Permanent disqualification from all recreational aerobic exercise',
      'Isolated asymptomatic LAFB is common with ageing/hypertension, carries a very low risk of progression to complete AV block, requires **NO permanent pacing (Class III)** and **NO invasive EP study** — simply manage cardiovascular risk factors (hypertension) and consider baseline echocardiography only if LVH/structural heart disease is clinically suspected!',
      'Mandatory lifelong oral anticoagulation',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Because the left posterior fascicle and right bundle branch remain completely intact, isolated asymptomatic **LAFB** has a negligible progression rate to high-grade AV block! Both ESC 2021 and ACC/AHA/HRS 2018 assign **Class III (Not Recommended)** to permanent pacing or EP study in isolated asymptomatic fascicular block. Management focuses purely on controlling underlying hypertension/CV risk factors (and standard HMOD evaluation if hypertensive).',
    incorrectOptionExplanations: {
      '0': 'Invasive EP study is unindicated in asymptomatic isolated LAFB.',
      '1': 'Permanent pacing is strictly Class III in asymptomatic isolated LAFB.',
      '2': 'Asymptomatic isolated LAFB in a structurally normal heart does NOT restrict aerobic exercise.',
      '3': 'Correct: benign progression rate -> NO pacing (Class III), NO EP study; optimise hypertension and routine CV risk factors.',
      '4': 'LAFB has zero association with cardioembolic stroke and never requires anticoagulation.',
    },
    pathophysiology:
      'The slender anterior fascicle is prone to mild age- or hypertension-related fibrosis while robust right bundle and dual-perfused left posterior fascicle conduction remain completely secure.',
    clinicalManagementImplications:
      'Reassure the patient, optimise blood pressure/lipids, and avoid unnecessary pacing, EP studies, or exercise restrictions.',
    examinationPearl:
      'Isolated Asymptomatic LAFB = Very common, benign conduction risk, **Class III against pacing/EPS**! (Just remember: unlike isolated LAFB, **LPFB** is rare and should trigger a search for underlying structural/ischaemic heart disease!)',
    commonExaminationTrap:
      'Over-investigating incidental isolated LAFB with Holter monitors, EP studies, or exercise restrictions.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Class III against pacing in asymptomatic fascicular block' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Management of isolated asymptomatic LAFB' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Reassure and optimise hypertension; permanent pacing and EP study are Class III (not indicated).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-163',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'LAFB + Right Ventricular Hypertrophy or Prior Lateral MI — Why a Normal Axis Does NOT Rule Out Dual Pathology',
    scenarioBody:
      'A 66-year-old man with severe COPD and pulmonary hypertension (causing right ventricular hypertrophy) ALSO has concomitant left anterior fascicular block (compare linked ECG_014). How do the opposing electrical vectors of **LAFB (strongly leftward/superior)** and **RVH (strongly rightward)** interact on the frontal plane 12-lead ECG?',
    patientDemographics: '66-year-old male with concomitant LAFB and severe pulmonary hypertension / RVH',
    medicalHistory: 'Severe COPD + group 3 pulmonary hypertension + baseline LAFB.',
    clinicalExamination: 'Loud P2, RV heave, elevated JVP.',
    investigations: [
      { parameter: 'Frontal QRS axis', siValue: 'Apparent pseudo-normal / indeterminate axis despite severe RVH and LAFB', flag: 'Normal' },
    ],
    options: [
      'Their opposing leftward (LAFB) and rightward (RVH) frontal vectors **partially cancel each other out** ("electrical cancellation / pseudo-normalisation"), potentially yielding a deceptively normal or indeterminate axis (S1S2S3) — reminding clinicians NEVER to exclude RVH solely because right axis deviation is absent!',
      'LAFB and RVH multiply together to produce an axis of −180° exclusively',
      'RVH permanently cures LAFB by regenerating Purkinje fibres',
      'Dual LAFB + RVH always produces a PR interval of 90 ms',
      'Opposing ventricular forces have zero effect on the frontal QRS axis',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Vector cancellation is a fundamental ECG principle! When a strongly **leftward** condition (LAFB or severe LVH) coexists with a strongly **rightward** condition (RVH or lateral MI), their opposing frontal electrical vectors partially cancel each other — producing a **pseudo-normal** or **S1S2S3 indeterminate** axis! Thus, absence of right axis deviation NEVER rules out severe pulmonary hypertension/RVH when LAFB or LVH is present (inspect V1 R/S ratio, P pulmonale, and echocardiography!).',
    incorrectOptionExplanations: {
      '0': 'Correct: opposing leftward (LAFB) and rightward (RVH) vectors cancel on the frontal plane -> pseudo-normal or S1S2S3 axis!',
      '1': 'Opposing vectors subtract/cancel rather than doubling to −180°.',
      '2': 'RVH cannot anatomically reverse left anterior fascicular fibrosis.',
      '3': 'Concomitant LAFB + RVH does not shorten the PR interval.',
      '4': 'Surface ECG reflects the net algebraic vector sum of all simultaneous myocardial dipoles.',
    },
    pathophysiology:
      'Simultaneous superior-leftward depolarisation (LAFB) and anterior-rightward hypertrophied RV forces subtract algebraically in the frontal plane while remaining detectable in right precordial leads (V1) and echocardiography.',
    clinicalManagementImplications:
      'Never exclude significant RVH/pulmonary hypertension merely because frontal axis is normal or leftward when LAFB or hypertensive LVH coexists.',
    examinationPearl:
      'Electrical Cancellation Rule: **LAFB (leftward) + RVH (rightward) = Pseudo-Normal or S1S2S3 Axis**! Always look at V1 (tall R/S >1), P pulmonale, and echocardiography!',
    commonExaminationTrap:
      'Ruling out pulmonary hypertension/RVH in a patient with COPD + hypertension simply because the frontal QRS axis is normal instead of >+90°.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-ers-2022-ph', section: 'ECG limitations and sensitivity in pulmonary hypertension' }],
    structuredOverrides: {
      cardiacAxis: 'Opposing LAFB (leftward) and RVH (rightward) vectors undergo electrical cancellation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-164',
    caseKey: 'ECG_014',
    ecgDomain: 'measurement',
    title: 'Hyperkalaemia-Induced Reversible Left Anterior Fascicular Block — Electrolyte Mimic of Structural Conduction Disease',
    scenarioBody:
      'A 64-year-old woman with stage 5 CKD misses two dialysis sessions and presents with malaise. Her resting 12-lead ECG reveals a **BRAND-NEW left anterior fascicular block (axis shifted abruptly from +40° to −65°; compare linked ECG_014)**, PR 218 ms, mild QRS widening to 124 ms, and narrow symmetrically peaked T waves in V2–V4. Serum potassium is **6.7 mmol/L**. One hour after IV calcium gluconate, insulin-dextrose, and urgent haemodialysis (K+ now 4.4 mmol/L), her frontal axis returns cleanly to +40° and the LAFB disappears completely! What explains this rapid reversibility?',
    patientDemographics: '64-year-old female with missed dialysis (K+ 6.7 mmol/L) and transient new LAFB',
    medicalHistory: 'ESKD on haemodialysis, missed 2 sessions; prior normal axis +40°.',
    clinicalExamination: 'BP 144/82 mmHg, HR 64 bpm, mild fatigue.',
    investigations: [
      { parameter: 'Serum potassium (pre -> post-HD)', siValue: '6.7 mmol/L -> 4.4 mmol/L (complete resolution of LAFB)', flag: 'Critical' },
    ],
    options: [
      'Hyperkalaemia permanently scars the left anterior fascicle within 30 minutes',
      'Elevated extracellular K+ depolarises resting membrane potential and reversibly inactivates voltage-gated Na+ channels in the vulnerable slender left anterior fascicle (producing reversible "metabolic" LAFB, LPFB, or BBB that vanishes completely once K+ normalises!)',
      'Haemodialysis cures structural myocardial infarction scar',
      'Transient axis shifts from +40° to −65° are always caused by lead misplacement',
      'This pattern proves acute anteroseptal STEMI',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Severe **hyperkalaemia** is famous as the "great ECG imitator": beyond peaked T waves and sine waves, hyperkalaemic Na+-channel inactivation frequently produces **reversible fascicular blocks (LAFB or LPFB), reversible RBBB/LBBB, and even Brugada phenocopy**! Whenever a dialysis/CKD patient presents with a sudden NEW fascicular block or bundle branch block plus narrow peaked T waves, ALWAYS check serum potassium STAT — correcting K+ resolves the conduction block completely!',
    incorrectOptionExplanations: {
      '0': 'Hyperkalaemic conduction depression is purely ionic/electrophysiological and completely reversible upon K+ normalisation.',
      '1': 'Correct: hyperkalaemia reversibly inactivates Nav1.5 channels in the vulnerable left anterior fascicle, causing transient LAFB that resolves cleanly after haemodialysis.',
      '2': 'Dialysis cannot reverse structural infarct scar; full resolution proves an ionic metabolic cause.',
      '3': 'Paired with K+ 6.7 mmol/L, PR 218 ms, QRS 124 ms, and peaked T waves resolving post-dialysis, this is true hyperkalaemic conduction block.',
      '4': 'No ischaemic ST elevation or acute coronary syndrome is present.',
    },
    pathophysiology:
      'Extracellular K+ elevation lowers resting membrane potential (from −90 toward −70 mV), inactivating fast Na+ channels and preferentially blocking conduction in thin His-Purkinje fascicles.',
    clinicalManagementImplications:
      'Always check point-of-care/serum K+ immediately whenever a renal failure patient exhibits a NEW fascicular block, bundle branch block, or AV block before attributing it to structural heart disease or permanent pacing!',
    examinationPearl:
      'Hyperkalaemia = "The Great ECG Imitator": Can cause **reversible LAFB, LPFB, RBBB, LBBB, complete AV block, and Brugada phenocopy**! Always check K+ STAT in any new conduction block before implanting a pacemaker!',
    commonExaminationTrap:
      'Failing to recognise hyperkalaemia as the reversible trigger of a new fascicular/bundle branch block or AV block in a CKD/dialysis patient.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'Exclusion of reversible metabolic/electrolyte conduction blocks (hyperkalaemia)' }],
    structuredOverrides: {
      cardiacAxis: 'Reversible new LAFB (−65°) with peaked T waves at K+ 6.7 mmol/L resolving completely to +40° post-dialysis.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-165',
    caseKey: 'ECG_014',
    ecgDomain: 'diagnosis',
    title: 'Left Anterior Fascicular Block vs Left Posterior Fascicular Block — Comparing Frontal Lead Mirror Images',
    scenarioBody:
      'During an ECG viva exam anchored on an LAFB recording (linked ECG_014), the examiner asks you to contrast **isolated LAFB** directly against **isolated Left Posterior Fascicular Block (LPFB)** across limb leads I, aVL, II, III, and aVF. Which exact mirror-image pair accurately compares LAFB vs LPFB?',
    patientDemographics: 'Postgraduate ECG viva comparison of LAFB vs LPFB',
    medicalHistory: 'Direct electrophysiological comparison of left hemiblocks.',
    clinicalExamination: 'Structured ECG limb-lead pattern analysis.',
    investigations: [
      { parameter: 'Frontal plane QRS comparison', siValue: 'LAFB (LAD −45° to −90°) vs LPFB (RAD +90° to +180°)', flag: 'Normal' },
    ],
    options: [
      'LAFB shows RAD (+120°) with rS in I/aVL and qR in II/III/aVF; LPFB shows LAD (−60°) with qR in I/aVL and rS in II/III/aVF',
      'Both LAFB and LPFB produce QRS >=140 ms and tall R′ waves in lead V1',
      'LAFB shows **LAD (−45° to −90°), qR in I & aVL, and rS in II, III & aVF** ("up in I/aVL, down in II/III/aVF"); LPFB is its exact mirror image showing **RAD (+90° to +180°), rS in I & aVL, and qR in II, III & aVF** ("down in I/aVL, up in II/III/aVF") — both with QRS <120 ms when isolated, and LPFB strictly requiring exclusion of RVH/PE/COPD/lateral MI!',
      'LAFB is always a diagnosis of exclusion, whereas LPFB is a common benign normal variant',
      'Both LAFB and LPFB cause pathological ST-segment elevation in V1–V3',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'LAFB and LPFB are exact electrical mirror images in the frontal plane (both with QRS <120 ms when isolated!): (1) **LAFB** (very common!): Axis **−45° to −90°**, **qR in I/aVL**, **rS in II/III/aVF** (R-peak in aVL >=45 ms); (2) **LPFB** (rare, diagnosis of exclusion after ruling out RVH, PE, COPD, lateral MI, thin vertical habitus!): Axis **+90° to +180°** (often >+110°–120°), **rS in I/aVL**, **qR in II/III/aVF** (R-peak in aVF >=45 ms)!',
    incorrectOptionExplanations: {
      '0': 'This reverses LAFB and LPFB completely!',
      '1': 'Isolated hemiblocks ALWAYS have QRS <120 ms and no tall R′ in V1 (which would mean RBBB!).',
      '2': 'Correct: exact mirror images — LAFB = LAD + qR(I/aVL) + rS(II/III/aVF); LPFB = RAD + rS(I/aVL) + qR(II/III/aVF) after excluding RVH/PE/COPD/lateral MI!',
      '3': 'The exact opposite: LAFB is common/benign when isolated, whereas LPFB is rare and strictly a diagnosis of exclusion!',
      '4': 'Neither hemiblock causes V1–V3 ST-segment elevation.',
    },
    pathophysiology:
      'Blocking the anterior fascicle directs final activation superiorly-leftward (toward aVL); blocking the posterior fascicle directs final activation inferiorly-rightward (toward III/aVF).',
    clinicalManagementImplications:
      'Recognise both hemiblocks instantaneously and remember to screen thoroughly for RVH/PE/COPD/CAD before calling isolated LPFB.',
    examinationPearl:
      'Hemiblock Mirror Mnemonic: **LAFB** = "Left/Up" (qR in **I/aVL**, rS in **II/III/aVF**, axis −45° to −90°); **LPFB** = "Right/Down" (rS in **I/aVL**, qR in **II/III/aVF**, axis +90° to +180°, rule out RVH/PE/COPD/Lateral MI!).',
    commonExaminationTrap:
      'Reversing the qR/rS limb lead patterns of LAFB vs LPFB during timed exam recall.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Diagnostic comparison of LAFB and LPFB' }],
    structuredOverrides: {
      cardiacAxis: 'LAFB (−45° to −90°: qR in I/aVL, rS in II/III/aVF) vs LPFB (+90° to +180°: rS in I/aVL, qR in II/III/aVF).',
    },
  }),
];
