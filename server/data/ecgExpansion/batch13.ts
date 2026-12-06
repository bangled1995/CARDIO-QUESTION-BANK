import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 13 (15 questions: ECG-EXP-181 to ECG-EXP-195)
 * Cases covered: ECG_016 (12 questions -> 12/12) & ECG_017 (3 questions)
 * Difficulty balance: 2 Foundation, 7 Advanced, 6 Specialist
 */
export const ECG_EXPANSION_BATCH_13: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-181',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Inferior STEMI Culprit Localisation — Right Coronary Artery (RCA) vs Left Circumflex (LCx) Algorithm',
    scenarioBody:
      'A 61-year-old man presents 70 minutes after onset of crushing retrosternal chest pain with diaphoresis. His 12-lead ECG shows acute inferior STEMI (compare inferior MI pattern in linked ECG_016): ST elevation **3.5 mm in lead III** and **2.0 mm in lead II** (ST-III > ST-II), reciprocal ST depression **2.5 mm in lead aVL** and **1.5 mm in lead I**, and isoelectric/mildly elevated ST in V1 with mild ST depression in V2. Which culprit coronary artery and segment is overwhelmingly predicted by this ECG algorithm?',
    patientDemographics: '61-year-old male with acute inferior STEMI (ST-III > ST-II, reciprocal ST depression in I & aVL)',
    medicalHistory: 'Hypertension, hyperlipidaemia, active smoker; 70 min acute chest pain.',
    clinicalExamination: 'BP 98/64 mmHg, HR 56 bpm, clear lungs, JVP elevated to 11 cm H2O.',
    investigations: [
      { parameter: '12-lead ECG inferior/lateral ratios', siValue: 'ST-III (3.5 mm) > ST-II (2.0 mm); ST depression in I (1.5 mm) and aVL (2.5 mm); V1 ST +0.5 mm', flag: 'Critical' },
    ],
    options: [
      'Distal left circumflex (LCx) obtuse marginal branch occlusion',
      'First diagonal branch (D1) of the LAD occlusion',
      'Isolated left main ostial occlusion',
      '**Proximal right coronary artery (RCA) occlusion** — ST-III > ST-II (mean ST injury vector directed rightward toward +120°), deep reciprocal ST depression in leads I and aVL (>1 mm), and ST elevation/isoelectric V1 strongly predict proximal RCA occlusion with likely right ventricular involvement!',
      'Mid-LAD occlusion with wrap-around apex',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'In acute inferior STEMI, **ST-segment elevation in lead III > lead II** (pointing the injury vector rightward toward +120° rather than leftward toward +60°) PLUS **reciprocal ST depression in lead I and lead aVL** predicts **right coronary artery (RCA) occlusion** with ~90% specificity! Furthermore, **ST elevation in V1** (or V4R >=1 mm) localises the occlusion **PROXIMAL to the right ventricular marginal branch** of the RCA, signaling acute RV myocardial infarction! Conversely, **LCx occlusion** directs the injury vector leftward/posteriorly: **ST-II >= ST-III**, isoelectric or elevated ST in I/aVL, and prominent ST depression in V1–V3 (reciprocal to posterior/lateral injury).',
    incorrectOptionExplanations: {
      '0': 'LCx occlusion typically shows ST-II >= ST-III, isoelectric/elevated ST in I/aVL/V5–V6, and deeper V1–V3 ST depression.',
      '1': 'D1 occlusion produces high lateral STEMI (ST elevation in I and aVL — opposite to the deep ST depression seen here).',
      '2': 'Left main occlusion causes diffuse ST depression across >=6–8 leads with ST elevation in aVR and V1.',
      '3': 'Correct: ST-III > ST-II + deep reciprocal ST depression in I/aVL + V1 ST elevation/elevated JVP -> classic proximal RCA occlusion with RV involvement!',
      '4': 'Wrap-around LAD produces concurrent anterior (V1–V4) and inferior ST elevation, not isolated inferior STEMI with I/aVL reciprocal depression.',
    },
    pathophysiology:
      'Proximal RCA occlusion creates an injury vector directed inferiorly and rightward (+120°, aligning with lead III and opposite aVL/I) while jeopardising the RV free wall.',
    clinicalManagementImplications:
      'Immediately record **right-sided precordial leads (V3R–V4R)** and **posterior leads (V7–V9)** before administering nitroglycerin or morphine, and activate primary PCI!',
    examinationPearl:
      'RCA vs LCx in Inferior STEMI: **RCA = III > II + STD in I/aVL + V4R STE**; **LCx = II >= III + STE/isoelectric I/aVL + V5–V6 STE + V1–V3 STD**!',
    commonExaminationTrap:
      'Administering sublingual nitroglycerin in an inferior STEMI with ST-III > ST-II and elevated JVP before checking V4R — precipitating catastrophic RV preload collapse.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Inferior STEMI culprit localisation and right-sided leads V3R–V4R' },
      { id: 'acc-aha-2025-acs', section: 'ECG acquisition of V4R and posterior leads in inferior STEMI' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Inferior STEMI with ST-III > ST-II and reciprocal ST depression in I/aVL -> proximal RCA occlusion pattern.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-182',
    caseKey: 'ECG_016',
    ecgDomain: 'management',
    title: 'Acute Right Ventricular Myocardial Infarction (V4R >=1 mm) — Haemodynamic Shock & Strict Nitrate Contraindication',
    scenarioBody:
      'In the same acute inferior STEMI patient (linked ECG_016), right-sided lead **V4R demonstrates 2.0 mm ST-segment elevation** (confirming acute RV myocardial infarction). Before catheterisation lab transfer, a junior doctor asks to give intravenous glyceryl trinitrate (nitroglycerin) and IV furosemide because the JVP is 14 cm H2O, while the blood pressure is **84/52 mmHg**, heart rate is 58 bpm, and lung fields are completely clear on auscultation and bedside ultrasound (A-lines only). What is the single most critical haemodynamic management principle?',
    patientDemographics: '61-year-old male with acute inferior + RV STEMI (V4R +2.0 mm), hypotension, elevated JVP, clear lungs',
    medicalHistory: 'Proximal RCA occlusion awaiting immediate primary PCI.',
    clinicalExamination: 'BP 84/52 mmHg, HR 58 bpm, JVP 14 cm H2O with positive Kussmaul sign, completely clear lungs.',
    investigations: [
      { parameter: 'Right precordial lead V4R', siValue: 'ST elevation +2.0 mm (acute RV infarction)', flag: 'Critical' },
      { parameter: 'Lung ultrasound', siValue: 'Diffuse A-lines bilaterally (no pulmonary oedema)', flag: 'Normal' },
    ],
    options: [
      'Administer IV furosemide 80 mg to reduce the elevated JVP of 14 cm H2O',
      'Start IV nitroglycerin infusion to unload the ischaemic right ventricle',
      'Administer IV morphine 10 mg + metoprolol 5 mg IV for chest pain and rate control',
      'Insert an intra-aortic balloon pump and defer coronary angiography for 24 hours',
      '**Strictly AVOID nitrates, diuretics, and excessive opioids** (preload-dependent ischaemic RV!), administer **cautious isotonic IV crystalloid boluses** (250–500 mL guided by haemodynamic response, avoiding overdistension/septal shift!), maintain **AV synchrony** (dual-chamber pacing if complete AV block develops), add **dobutamine/noradrenaline** if shock persists, and proceed to **immediate primary PCI of the proximal RCA**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The classic triad of **acute RV MI** is **hypotension + elevated JVP (with Kussmaul sign) + clear lung fields** accompanied by **V4R ST elevation >=1 mm** (which is often transient and resolves within 10–12 hours, so acquire V4R EARLY!). Because the stunned/infarcted RV acts as a passive conduit relying on high filling pressures to drive blood across the pulmonary vascular bed into the LV, **venodilators (nitrates, morphine) and diuretics (furosemide)** slash RV preload and trigger lethal cardiovascular collapse! Management is **early RCA reperfusion (primary PCI)**, **cautious IV fluid loading** (titrated carefully so you do not overdistend the RV and shift the septum into the LV), **preservation of AV synchrony** (atrial kick contributes up to 30–40% of RV output!), and **inotropes/vasopressors (dobutamine/noradrenaline)** if refractory.',
    incorrectOptionExplanations: {
      '0': 'Diuretics deplete RV preload and cause profound cardiogenic shock in RV MI despite high JVP.',
      '1': 'Nitrates are strictly contraindicated in acute RV MI (Class III) due to catastrophic venodilation and preload collapse.',
      '2': 'IV beta-blockers worsen bradycardia/AV block and depress RV contractility; heavy morphine causes venodilation and hypotension.',
      '3': 'Never defer primary PCI — rapid RCA reperfusion is the single most effective therapy for RV recovery.',
      '4': 'Correct: avoid nitrates/diuretics, give cautious fluid boluses, preserve AV synchrony, support with dobutamine/noradrenaline if needed, and perform immediate primary PCI!',
    },
    pathophysiology:
      'Acute RV free-wall ischaemia impairs systolic ejection and diastolic compliance, making LV preload critically dependent on RV filling pressure and atrial contraction.',
    clinicalManagementImplications:
      'V4R ST elevation >=1 mm has ~88% sensitivity and ~78% specificity for RV infarction in acute inferior STEMI — obtain V4R immediately before giving ANY vasodilator!',
    examinationPearl:
      'Acute RV MI Classic Triad = **Hypotension + Elevated JVP (Kussmaul sign) + Clear Lungs** + **V4R STE >=1 mm**! Rx: **NO nitrates/diuretics**, cautious fluids, preserve AV synchrony, immediate RCA PCI!',
    commonExaminationTrap:
      'Mistaking elevated JVP in RV MI for "LV volume overload" and administering furosemide or IV nitroglycerin.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Right ventricular myocardial infarction management' },
      { id: 'acc-aha-2025-acs', section: 'Haemodynamic management of acute RV MI' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V4R ST elevation >=1 mm confirms acute RV myocardial infarction complicating proximal RCA inferior STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-183',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'True Posterior (Inferobasal) STEMI Equivalent — V1–V3 Horizontal ST Depression, Tall R Waves & Posterior Leads V7–V9',
    scenarioBody:
      'A 57-year-old man presents with 90 minutes of severe crushing chest pain. His standard 12-lead ECG shows NO limb-lead ST elevation, ONLY **horizontal ST-segment depression of 3.0 mm maximal in leads V1–V3** accompanied by **prominent R waves (R/S >1 in V2)** and upright terminal T waves in V2–V3 (compare inferior-posterior myocardial injury spectrum in linked ECG_016). Emergency posterior leads V7–V9 are immediately acquired and show **1.0 mm ST-segment elevation in V7, V8, and V9**. What is the exact diagnosis and reperfusion threshold?',
    patientDemographics: '57-year-old male with isolated acute posterior (inferobasal) STEMI equivalent',
    medicalHistory: 'Hyperlipidaemia, diabetes; acute crushing chest pain x 90 min.',
    clinicalExamination: 'BP 132/84 mmHg, HR 88 bpm, diaphoretic, clear lungs.',
    investigations: [
      { parameter: 'Standard leads V1–V3', siValue: '3.0 mm horizontal ST depression V1–V3 + tall R waves V2–V3 + upright T waves', flag: 'Critical' },
      { parameter: 'Posterior leads V7–V9', siValue: 'ST elevation +1.0 mm in V7, V8, and V9 (culprit: dominant LCx)', flag: 'Critical' },
    ],
    options: [
      'Low-risk NSTE-ACS suitable for delayed angiography within 72 hours',
      'Anterior subendocardial ischaemia only — treat with beta-blocker and heparin without emergent catheterisation',
      'Benign early repolarisation inverted in anterior leads',
      'Isolated acute pulmonary embolism S1Q3T3 variant',
      '**Acute Isolated Posterior (Inferobasal) STEMI** — a **STEMI-equivalent (acute coronary occlusion, typically dominant LCx)**! Because posterior leads V7–V9 sit farther from the myocardium through the lung/chest wall, **>=0.5 mm ST elevation in >=2 contiguous posterior leads V7–V9** (or >=1.0 mm in men <40 years per ESC 2023 ACS) mandates **emergent primary PCI** identically to classic STEMI!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Isolated **posterior (inferobasal) STEMI** (~4–7% of acute coronary occlusions, most often dominant LCx or obtuse marginal) is one of the most dangerous missed STEMI equivalents because standard 12-lead ECGs show **ST depression maximal in V1–V3** (the exact mirror image of posterior ST elevation, often accompanied by tall R waves = mirror image of posterior Q waves, and upright T waves)! Per **2023 ESC ACS Guidelines**, posterior leads **V7–V9** require a **LOWER diagnostic cutoff of >=0.5 mm ST elevation** in >=2 contiguous leads (V7–V9; >=1.0 mm in men <40) to trigger **immediate primary PCI**!',
    incorrectOptionExplanations: {
      '0': 'Delaying angiography for 72 hours allows complete transmural posterior-lateral necrosis and ischaemic papillary muscle rupture!',
      '1': 'Horizontal ST depression maximal in V1–V3 (rather than V4–V6) with V7–V9 STE >=0.5 mm is transmural posterior STEMI, NOT simple subendocardial ischaemia.',
      '2': 'Early repolarisation causes concave J-point elevation in V2–V5, never 3 mm horizontal V1–V3 ST depression with V7–V9 elevation.',
      '3': 'Acute PE causes T-wave inversions in V1–V3/inferior leads, not horizontal 3 mm ST depression with +1 mm V7–V9 ST elevation.',
      '4': 'Correct: Isolated posterior (inferobasal) STEMI — >=0.5 mm STE in V7–V9 triggers immediate primary PCI!',
    },
    pathophysiology:
      'Transmural ischaemia of the inferobasal (posterior) LV wall projects its injury vector posteriorly away from V1–V3 (producing reciprocal ST depression anteriorly) and directly toward posterior leads V7–V9.',
    clinicalManagementImplications:
      'Whenever you see isolated ST depression maximal in V1–V3 (or V1–V4) in an acute chest pain patient, ALWAYS apply **posterior leads V7–V9** immediately and activate the cath lab for **>=0.5 mm STE**!',
    examinationPearl:
      'Posterior Leads V7–V9 Threshold (ESC 2023 ACS): **>=0.5 mm ST elevation** in V7–V9 (only half a small box! Or >=1.0 mm in men <40) = **Acute Posterior STEMI -> Immediate Primary PCI**! Flip the ECG upside-down and look through the paper to see V1–V3 transform into classic STEMI!',
    commonExaminationTrap:
      'Waiting for >=1.0–2.0 mm ST elevation in V7–V9 or misclassifying V1–V3 reciprocal ST depression as "non-urgent NSTEMI".',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Posterior (inferobasal) MI V7–V9 >=0.5 mm diagnostic threshold' },
      { id: 'acc-aha-2025-acs', section: 'STEMI equivalents and emergent reperfusion for posterior occlusion' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V1–V3 horizontal ST depression + tall R waves + V7–V9 ST elevation >=0.5 mm = acute posterior (inferobasal) STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-184',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Lead aVL Reciprocal ST Depression — Earliest & Most Sensitive ECG Marker of Impending Inferior STEMI',
    scenarioBody:
      'A 53-year-old man presents 25 minutes after sudden chest tightness. His initial ECG shows **barely 0.5 mm subtle ST straightening in lead III** (NOT yet meeting classic 1.0 mm STEMI criteria in two contiguous inferior leads), YET **lead aVL already displays striking 1.5 mm downsloping ST depression with T-wave inversion** (compare reciprocal lateral changes in linked ECG_016). No LVH or LBBB is present. What is the single most critical diagnostic significance of isolated new ST depression/T-wave inversion in lead aVL?',
    patientDemographics: '53-year-old male 25 minutes into chest pain with isolated aVL ST depression/TWI',
    medicalHistory: 'Hypertension, smoker; 25 min acute chest pain, normal baseline ECG 6 months ago.',
    clinicalExamination: 'BP 138/86 mmHg, HR 72 bpm, anxious and diaphoretic.',
    investigations: [
      { parameter: 'Initial ECG (25 min)', siValue: 'Lead aVL: 1.5 mm ST depression + TWI; Lead III: 0.5 mm subtle ST straightening', flag: 'Critical' },
    ],
    options: [
      'Benign positional axis shift with zero ischaemic relevance',
      'Classic acute pericarditis stage 1',
      'Specific sign of acute right bundle branch block',
      '**Reciprocal early sign of acute inferior coronary occlusion (hyperacute inferior STEMI)** — lead aVL sits directly 150° opposite lead III (+120° vs −30°), so subtle reciprocal ST depression/T-wave inversion in aVL frequently precedes overt >=1 mm inferior ST elevation; obtain **serial ECGs every 5–10 minutes** and prepare for emergent reperfusion!',
      'Diagnostic of isolated apical hypertrophic cardiomyopathy',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Lead **aVL (−30°)** is the exact electrical mirror of **lead III (+120°)** (150° apart!). In **~90–99% of acute inferior STEMIs**, reciprocal **ST depression and/or T-wave flattening/inversion in lead aVL** appears **BEFORE** inferior ST elevation reaches traditional 1 mm thresholds — AND is the #1 way to differentiate acute inferior STEMI from acute pericarditis (pericarditis almost NEVER produces reciprocal ST depression in aVL!). Never discharge or delay serial ECGs when new aVL ST depression/TWI appears in acute chest pain — repeat the 12-lead ECG every 5–10 minutes and inspect lead III/aVF closely!',
    incorrectOptionExplanations: {
      '0': 'New 1.5 mm ST depression in aVL during acute chest pain in a patient with a normal baseline ECG is NEVER benign.',
      '1': 'Acute pericarditis produces diffuse concave ST elevation WITHOUT reciprocal ST depression in aVL (only aVR/V1 show reciprocal changes in pericarditis).',
      '2': 'RBBB manifests with rSR′ in V1 and wide slurred S in I/V6, not isolated aVL ST depression.',
      '3': 'Correct: Lead aVL reciprocal ST depression/TWI is the earliest, ultra-sensitive marker of acute inferior coronary occlusion and distinguishes inferior STEMI from pericarditis!',
      '4': 'Apical HCM produces giant symmetric deep T-wave inversions in V3–V5 with high precordial voltages, not isolated acute aVL ST depression.',
    },
    pathophysiology:
      'Lead aVL (−30°) sits almost diametrically opposite the inferior injury vector (+120°), registering reciprocal negative ST displacement before lead III exceeds 1.0 mm.',
    clinicalManagementImplications:
      'Perform serial 12-lead ECGs every 5–10 minutes (and bedside echo for inferior wall motion abnormality) whenever new isolated aVL ST depression occurs with acute ischaemic symptoms.',
    examinationPearl:
      'Board Gold Rule: **ANY ST depression in lead aVL during acute chest pain = Impending Inferior STEMI until proven otherwise** — and it virtually EXCLUDES acute pericarditis!',
    commonExaminationTrap:
      'Dismissing an ECG as "non-STEMI" because leads II/III/aVF have <1 mm elevation while overlooking glaring 1.5 mm reciprocal ST depression in aVL.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Serial ECGs and reciprocal lead aVL changes in evolving STEMI' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Isolated new 1.5 mm ST depression in aVL = earliest reciprocal mirror of evolving acute inferior STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-185',
    caseKey: 'ECG_016',
    ecgDomain: 'management',
    title: 'Complete AV Block Complicating Acute Inferior STEMI — Supra-Hisian Escape Rhythm & Expectant vs Temporary Pacing Strategy',
    scenarioBody:
      'A 66-year-old woman with acute **inferior STEMI** (proximal RCA occlusion, linked ECG_016) develops **complete (third-degree) AV block** in the emergency department 3 hours after symptom onset. Her escape rhythm is **narrow-complex (QRS 92 ms) at 48 bpm**, blood pressure is **112/68 mmHg**, and she is alert and warm without syncope or cardiogenic shock. What is the anatomical mechanism of AV block in inferior STEMI and the correct pacing strategy?',
    patientDemographics: '66-year-old female with acute inferior STEMI and haemodynamically stable narrow-complex complete AV block (48 bpm)',
    medicalHistory: 'Acute inferior STEMI en route to primary PCI.',
    clinicalExamination: 'BP 112/68 mmHg, HR 48 bpm regular, warm peripheries, alert, GCS 15.',
    investigations: [
      { parameter: 'Rhythm strip', siValue: 'Complete AV dissociation; narrow junctional escape QRS 92 ms at 48 bpm', flag: 'High' },
    ],
    options: [
      'Infranodal His-Purkinje necrosis requiring immediate permanent dual-chamber pacemaker implantation prior to angiography',
      'Immediate IV isoproterenol high-dose infusion to force ventricular rate >110 bpm',
      'Immediate transvenous pacing lead insertion delaying primary PCI by 45 minutes',
      '**Supra-Hisian (AV nodal) ischaemia/adenosine/vagal tone from RCA AV nodal artery occlusion** — typically produces a **narrow junctional escape (45–55 bpm)** that is usually **transient and resolves within 2–7 days after RCA reperfusion**; proceed straight to **immediate primary PCI** with transcutaneous pacing pads on standby (atropine 0.5–1 mg IV if symptomatic hypotension/bradycardia), and **DO NOT implant a permanent pacemaker acutely** (wait >=5–7 days post-reperfusion per ESC 2021 Pacing Guidelines)!',
      'Permanent single-chamber VVI pacemaker immediately after PCI regardless of AV recovery',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The **AV nodal artery arises from the RCA in ~85–90% of people**. Therefore, complete AV block in **inferior STEMI** is **SUPRA-HISIAN (AV nodal)** — mediated by AV nodal ischaemia, local adenosine release, and Bezold-Jarisch vagal tone! It characteristically displays a **stable narrow-complex junctional escape (45–60 bpm)**, responds to **atropine** (early) or **aminophylline** (adenosine antagonist in late >24h block), and **almost always resolves spontaneously within 2–7 days after RCA reperfusion**! By sharp contrast, complete AV block in **ANTERIOR STEMI** signifies massive **INFRA-HISIAN septal necrosis** with an unstable **wide-complex escape (<40 bpm)**, does NOT respond to atropine, and carries high mortality requiring immediate temporary pacing and often permanent pacing/ICD! Per **2021 ESC Pacing Guidelines**, wait **at least 5 days** post-MI before considering a permanent pacemaker (Class I).',
    incorrectOptionExplanations: {
      '0': 'Infranodal His-Purkinje necrosis is the mechanism in ANTERIOR STEMI, NOT inferior STEMI, and permanent pacing is NEVER implanted acutely before waiting >=5 days.',
      '1': 'Isoproterenol dramatically increases myocardial oxygen demand and triggers VT/VF in acute STEMI — strictly avoided!',
      '2': 'Never delay primary PCI for unnecessary transvenous pacing when a patient has a stable narrow junctional escape at 48 bpm and BP 112/68 mmHg.',
      '3': 'Correct: Supra-Hisian AV nodal block in inferior STEMI -> narrow junctional escape, transient post-reperfusion, immediate primary PCI + pads standby, wait >=5 days before PPM!',
      '4': 'Single-chamber VVI pacing destroys AV synchrony (catastrophic if concurrent RV MI!) and premature PPM implantation is contraindicated when AV block is transient.',
    },
    pathophysiology:
      'Proximal RCA occlusion compromises the AV nodal artery and triggers vagal/adenosine-mediated nodal block above the His bundle, leaving an intact junctional pacemaker.',
    clinicalManagementImplications:
      'Prioritise rapid RCA primary PCI; keep transcutaneous pacing pads applied; use atropine 0.5–1 mg IV (up to 3 mg) for symptomatic bradycardia; wait >=5 days post-MI before considering a permanent pacemaker.',
    examinationPearl:
      'Inferior vs Anterior STEMI AV Block: **Inferior = AV nodal (Supra-Hisian), narrow escape, atropine-responsive, TRANSIENT (wait >=5 days!)** vs **Anterior = Infranodal septal necrosis, wide escape, atropine-UNRESPONSIVE, high mortality**!',
    commonExaminationTrap:
      'Implanting a permanent pacemaker on Day 1–2 of an inferior STEMI before waiting the mandatory >=5-day recovery window (ESC 2021 Pacing Guidelines).',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'AV block after acute myocardial infarction — 5-day waiting period' },
      { id: 'esc-2023-acs', section: 'Management of bradyarrhythmias and AV block in inferior STEMI' },
    ],
    structuredOverrides: {
      rhythm: 'Complete AV block with narrow junctional escape (92 ms, 48 bpm) -> supra-Hisian AV nodal ischaemia in inferior STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-186',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Bezold-Jarisch Reflex in Acute Inferior STEMI vs Hypovolaemic/Cardiogenic Shock',
    scenarioBody:
      'Ten minutes after successful wire crossing and balloon inflation of a thrombotic proximal RCA occlusion for acute **inferior STEMI** (linked ECG_016), the patient suddenly develops severe nausea, diaphoresis, **sinus bradycardia at 38 bpm**, and blood pressure dropping to **72/44 mmHg**, while the ST segments are rapidly resolving and TIMI-3 flow is restored. What physiological reflex explains sudden reperfusion hypotension + bradycardia in inferior STEMI?',
    patientDemographics: '59-year-old male with abrupt hypotension and sinus bradycardia immediately upon RCA reperfusion',
    medicalHistory: 'Acute inferior STEMI undergoing primary PCI; TIMI-3 flow restored.',
    clinicalExamination: 'Sudden nausea, diaphoresis, HR 38 bpm, BP 72/44 mmHg; no pericardial effusion on emergency fluoro/echo.',
    investigations: [
      { parameter: 'Cath lab haemodynamics', siValue: 'Abrupt HR 38 bpm + BP 72/44 mmHg immediately after RCA recanalisation; TIMI-3 flow; no wire perforation', flag: 'Critical' },
    ],
    options: [
      'Cushing reflex from acute intracranial haemorrhage',
      'Bainbridge reflex from right atrial stretch',
      'Hyperadrenergic storm from anterior wall reperfusion',
      'Acute aortic root dissection',
      '**Bezold-Jarisch cardioinhibitory-vasodepressor reflex** — dense parasympathetic (vagal) unmyelinated C-fibre mechanoreceptors/chemoreceptors concentrated in the **inferoposterior LV wall** fire explosively upon inferior ischaemia/reperfusion, causing abrupt **vagal bradycardia + peripheral vasodilation/hypotension** that responds rapidly to **IV atropine + IV fluid bolus** (after ruling out coronary perforation/tamponade)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The **inferoposterior wall of the left ventricle** contains a far higher density of **vagal afferent C-fibre receptors** than the anterior wall. Ischaemia or sudden reperfusion of the RCA stimulates these receptors, activating the **Bezold-Jarisch reflex**: sudden medullary parasympathetic surge (sinus bradycardia/AV block) PLUS sympathetic withdrawal (peripheral vasodilation -> hypotension). After immediately excluding coronary perforation/tamponade on fluoroscopy/echo, treatment is **IV atropine (0.5–1 mg)** + **IV crystalloid bolus** (and transient phenylephrine/noradrenaline if needed).',
    incorrectOptionExplanations: {
      '0': 'Cushing reflex causes HYPERTENSION + bradycardia (not hypotension + bradycardia).',
      '1': 'Bainbridge reflex causes reflex TACHYCARDIA in response to right atrial stretch/volume loading.',
      '2': 'Anterior wall MI predominantly excites sympathetic afferents (causing tachycardia and hypertension, opposite of inferior MI).',
      '3': 'Aortic dissection would not occur instantaneously on benign RCA recanalisation with resolving ST elevation and clear echo/fluoro.',
      '4': 'Correct: Bezold-Jarisch reflex from inferoposterior LV vagal afferents -> sudden bradycardia + hypotension upon RCA reperfusion, responsive to IV atropine + fluids!',
    },
    pathophysiology:
      'Stimulation of dense vagal afferent C-fibres in the inferoposterior myocardium inhibits brainstem sympathetic outflow and augments vagal efferent tone to the SA/AV nodes.',
    clinicalManagementImplications:
      'Always exclude mechanical cath-lab catastrophes (coronary perforation/tamponade, no-reflow, aortic dissection) while administering IV atropine and fluid bolus for Bezold-Jarisch reperfusion collapse.',
    examinationPearl:
      'Inferior MI = **Parasympathetic (Bezold-Jarisch: bradycardia + hypotension)**; Anterior MI = **Sympathetic (tachycardia + hypertension)**!',
    commonExaminationTrap:
      'Mistaking the transient atropine-responsive Bezold-Jarisch reperfusion reflex for irreversible cardiogenic shock requiring immediate mechanical circulatory support.',
    difficulty: 'Advanced',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Autonomic reflexes and bradyarrhythmias in inferior STEMI' },
    ],
    structuredOverrides: {
      rhythm: 'Abrupt sinus bradycardia (38 bpm) + hypotension during RCA reperfusion -> Bezold-Jarisch reflex.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-187',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Acute Posteromedial Papillary Muscle Rupture — Single-Vessel RCA/LCx Supply & Mechanical Complication of Inferior MI',
    scenarioBody:
      'Four days after a late-presenting **inferior myocardial infarction** (pathological Q waves and inverted T waves in II, III, aVF; linked ECG_016), a 71-year-old woman suddenly develops flash pulmonary oedema, hypotension (78/46 mmHg), and a new soft mid-systolic murmur (often quiet due to rapid LA–LV pressure equalisation!). Bedside echocardiography shows a flail posterior mitral leaflet with severe eccentric anterior-directed mitral regurgitation and a **hyperdynamic LV (LVEF 65%)**. Why does papillary muscle rupture occur 6–12× more commonly in inferior MI than anterior MI?',
    patientDemographics: '71-year-old female Day 4 post-inferior MI with flash pulmonary oedema, shock, and flail mitral leaflet',
    medicalHistory: 'Late-presenting inferior MI (36 hours after symptom onset) with pathological inferior Q waves.',
    clinicalExamination: 'BP 78/46 mmHg, HR 122 bpm, SpO2 82% on 15L O2, bilateral crackles, soft grade 2/6 systolic murmur.',
    investigations: [
      { parameter: 'Bedside TTE', siValue: 'Ruptured posteromedial papillary muscle head, flail PML, torrential MR, hyperdynamic LVEF 65%', flag: 'Critical' },
    ],
    options: [
      'The anterolateral papillary muscle has a single blood supply from the RCA',
      'Inferior MI causes systemic hypertension that tears the mitral annulus',
      'Posterior mitral valve prolapse is present in 90% of inferior MI patients',
      '**The posteromedial papillary muscle has a SINGLE coronary blood supply (exclusively from the PDA — usually RCA or dominant LCx)**, making it acutely vulnerable to rupture during inferior MI, whereas the anterolateral papillary muscle enjoys a **DUAL blood supply (LAD + LCx)**! Definitive therapy is **emergent cardiac surgery (mitral valve replacement/repair + CABG)** bridged with **afterload reduction (if BP permits) / IABP or Impella**!',
      'Conservative diuretic therapy alone for 6 weeks to allow fibrotic scarring before surgery',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Classic cardiovascular anatomy & ACS board question: **Posteromedial papillary muscle = SINGLE supply (PDA)** -> ruptures overwhelmingly in **inferior/posterior MI** (Day 2–7)! **Anterolateral papillary muscle = DUAL supply (LAD + LCx)** -> rarely ruptures! Crucial bedside trap: the systolic murmur is often **SOFT or ABSENT** because massive acute MR rapidly equalises LV and LA systolic pressures (giant V waves on PCWP!). **Medical therapy alone carries ~80% mortality** -> requires **emergent surgical mitral valve intervention** (with IABP/MCS bridge; TEER/MitraClip only as salvage if prohibitive surgical risk)!',
    incorrectOptionExplanations: {
      '0': 'Exact reversal: the ANTEROLATERAL papillary muscle has DUAL supply (LAD + LCx), while the POSTEROMEDIAL papillary muscle has SINGLE supply (PDA).',
      '1': 'Rupture is due to coagulative ischaemic necrosis of the posteromedial papillary muscle, not systemic hypertension.',
      '2': 'Primary myxomatous MVP is unrelated to ischaemic papillary muscle rupture.',
      '3': 'Correct: Posteromedial papillary muscle has a single PDA supply -> acute rupture in inferior MI -> emergent surgical MV repair/replacement!',
      '4': 'Waiting 6 weeks medically yields ~75–80% early mortality; unlike stable VSR where delayed repair may occasionally be debated, acute PMR with shock requires emergent surgery!',
    },
    pathophysiology:
      'Single-vessel PDA perfusion leaves the posteromedial papillary muscle without collateral reserve during inferior MI, leading to coagulative necrosis and rupture on Days 2–7.',
    clinicalManagementImplications:
      'Perform immediate bedside TTE/TOE in ANY post-inferior MI patient with sudden pulmonary oedema or hypotension — do NOT be fooled by a soft/absent murmur!',
    examinationPearl:
      '**P**osteromedial = **P**DA (**1** artery -> ruptures in Inferior MI!); **A**nterolateral = **L**AD + **L**Cx (**2** arteries -> protected!). Acute severe MR murmur can be **SILENT** due to rapid LA–LV pressure equalisation!',
    commonExaminationTrap:
      'Ruling out acute papillary muscle rupture because no loud pansystolic murmur is audible on auscultation.',
    difficulty: 'Advanced',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Mechanical complications — acute papillary muscle rupture' },
      { id: 'acc-aha-2025-acs', section: 'Mechanical complications of acute myocardial infarction' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Established pathological inferior Q waves (II, III, aVF) correlating with Day-4 posteromedial papillary muscle rupture.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-188',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Pathological Q Waves vs Physiological Isolated Q Wave in Lead III (Respiration / Q-III-Only Trap)',
    scenarioBody:
      'A healthy 34-year-old asymptomatic marathon runner undergoes a routine pre-employment 12-lead ECG that shows an **isolated 35 ms Q wave in lead III alone**, while leads **II and aVF have completely normal tall R waves with ZERO Q waves** and completely normal ST-T segments (compare true contiguous pathological inferior Q waves in II, III, aVF of linked ECG_016). Repeating lead III during **deep inspiration** causes the isolated Q wave in lead III to **completely vanish**! What is the correct interpretation?',
    patientDemographics: '34-year-old healthy asymptomatic runner with isolated lead III Q wave disappearing on deep inspiration',
    medicalHistory: 'Asymptomatic, runs 70 km/week, no cardiovascular risk factors or family history.',
    clinicalExamination: 'BP 114/70 mmHg, HR 50 bpm, normal heart sounds.',
    investigations: [
      { parameter: 'Lead III on deep inspiration', siValue: 'Isolated Q wave in III disappears completely; leads II and aVF have NO Q waves', flag: 'Normal' },
    ],
    options: [
      'Silent old inferior myocardial infarction requiring immediate coronary angiography',
      'Pathognomonic for hypertrophic cardiomyopathy regardless of lead II/aVF',
      'Acute massive pulmonary embolism (S1Q3T3)',
      'Left posterior fascicular block',
      '**Benign physiological positional Q wave in lead III** — an isolated Q wave restricted to **lead III alone** (with NO Q wave in contiguous lead aVF or II) that narrows or vanishes on **deep inspiration** (as the diaphragm descends and heart rotates vertically) is a **normal variant** and does NOT meet Fourth Universal Definition criteria for prior inferior MI!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the **Fourth Universal Definition of Myocardial Infarction**, pathological inferior Q waves indicating prior MI require Q waves **>=30 ms wide and >=1 mm deep (or QS complex)** in **at least TWO contiguous inferior leads (II, III, aVF)** — critically including **lead aVF**! An **isolated Q wave in lead III alone** (often with an isolated inverted T wave in III) is a classic **normal positional variant** that characteristically **disappears during deep inspiration** as diaphragmatic descent shifts the heart vertically!',
    incorrectOptionExplanations: {
      '0': 'True prior inferior MI requires pathological Q waves in >=2 contiguous inferior leads (especially aVF + III or II).',
      '1': 'HCM produces deep narrow "dagger" Q waves in lateral leads (I, aVL, V5–V6) or multiple contiguous inferior leads alongside LVH/TWI, not an isolated inspiratory-vanishing Q in III.',
      '2': 'Acute PE is a clinical-haemodynamic diagnosis; an isolated benign Q in III in a healthy runner is NOT PE.',
      '3': 'LPFB requires marked right axis deviation (>+90°/+120°) with rS in I/aVL and qR in II/III/aVF.',
      '4': 'Correct: Isolated Q wave in lead III alone (absent in aVF/II) vanishing on deep inspiration is a classic benign physiological variant!',
    },
    pathophysiology:
      'Horizontal cardiac lie elevates the inferior axis perpendicular to lead III (+120°), producing a benign initial negative deflection that normalises when deep inspiration verticalises the heart.',
    clinicalManagementImplications:
      'Reassure the patient and avoid unnecessary invasive angiography or anxiety from automated ECG machine over-reads ("Cannot rule out inferior infarct, age undetermined").',
    examinationPearl:
      'Prior Inferior MI Rule: Always verify a pathological Q wave in **aVF** (contiguous with III or II)! An **isolated Q in lead III alone** that **disappears on deep inspiration** = **Normal positional variant**!',
    commonExaminationTrap:
      'Accepting the ECG computer printout "Old Inferior MI" triggered solely by a benign isolated Q wave in lead III.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-sports-cardiology', section: 'Physiological vs pathological Q waves on athletic/screening ECG' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Isolated Q wave in lead III alone vanishing on deep inspiration = benign positional variant (contrast true contiguous II/III/aVF Q waves of prior MI).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-189',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'South African Flag Sign — High Lateral (D1 / First Diagonal) STEMI vs Inferior STEMI Trap',
    scenarioBody:
      'A 54-year-old man presents with acute severe chest pain. His 12-lead ECG shows **ST-segment elevation in leads I, aVL, and V2**, paired with **marked reciprocal ST-segment depression in lead III** (and subtle ST depression in aVF/V4–V6). When the 12-lead ECG is laid out in the standard 4×3 format, the ST deviations form a distinctive Y-shaped pattern across **I, aVL, V2 (up)** and **III (down)** — the exact mirror image of the inferior STEMI pattern in linked ECG_016! What is this named ECG pattern and its specific culprit vessel?',
    patientDemographics: '54-year-old male with acute high lateral STEMI (ST elevation I, aVL, V2 + reciprocal ST depression III)',
    medicalHistory: 'Hyperlipidaemia, hypertension; 45 min crushing chest pain.',
    clinicalExamination: 'BP 146/90 mmHg, HR 84 bpm, diaphoretic, clear lungs.',
    investigations: [
      { parameter: '4×3 12-lead ECG layout', siValue: 'ST elevation in I, aVL, and V2; deep reciprocal ST depression in III', flag: 'Critical' },
    ],
    options: [
      'Proximal right coronary artery occlusion',
      'Distal right ventricular marginal occlusion',
      'Isolated acute pericarditis',
      '**South African Flag Sign — Acute High Lateral STEMI caused by occlusion of the First Diagonal branch (D1) of the LAD** (or proximal LAD/ramus/high OM1), where ST elevation in **I, aVL, and V2** paired with **deep reciprocal ST depression in III** is frequently missed because ST elevation in I/aVL can be subtle and non-contiguous with V2 on the paper layout!',
      'Posterior descending artery occlusion',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The **South African Flag Sign** (described by Littmann) is a high-yield fellowship STEMI equivalent caused by **acute occlusion of the First Diagonal branch (D1) of the LAD**! Because the high anterolateral wall projects directly onto **I, aVL, and V2** while sitting directly opposite **lead III**, the standard 4×3 ECG grid displays ST elevation in top-left (**I**), middle-second-column (**aVL**), and middle-third-column (**V2**), with ST depression in bottom-left (**III**) — tracing the green "Y" of the South African flag! Recognition prevents fatal misdiagnosis as "NSTEMI with inferior ST depression"!',
    incorrectOptionExplanations: {
      '0': 'Proximal RCA occlusion produces the exact OPPOSITE vector: ST elevation in III/aVF/II and ST depression in I/aVL.',
      '1': 'Isolated RV marginal occlusion produces ST elevation in V1–V3/V4R without I/aVL elevation and lead III depression.',
      '2': 'Pericarditis does not cause localised I/aVL/V2 ST elevation with deep reciprocal ST depression in lead III.',
      '3': 'Correct: South African Flag Sign (STE in I, aVL, V2 + reciprocal STD in III) -> acute First Diagonal (D1) occlusion requiring immediate primary PCI!',
      '4': 'PDA occlusion produces classic inferior STEMI (STE II/III/aVF, STD I/aVL).',
    },
    pathophysiology:
      'High anterolateral transmural injury (D1 territory) directs the ST injury vector superiorly, leftward, and slightly anteriorly toward I, aVL, and V2 and directly away from lead III.',
    clinicalManagementImplications:
      'Immediately activate primary PCI whenever ST elevation in I, aVL, and V2 is paired with reciprocal ST depression in III — even if ST elevation in I/aVL is only 1 mm!',
    examinationPearl:
      '**South African Flag Sign** = **ST Elevation in I, aVL, V2 + Reciprocal ST Depression in III** -> **First Diagonal (D1) Occlusion** (High Lateral STEMI -> Immediate Primary PCI)!',
    commonExaminationTrap:
      'Focusing solely on the deep ST depression in lead III and misdiagnosing a high-lateral D1 STEMI as "inferior ischaemia / NSTEMI".',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'High lateral / diagonal branch STEMI recognition' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'South African Flag Sign: ST elevation in I, aVL, V2 + reciprocal ST depression in III -> First Diagonal (D1) STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-190',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Wrap-Around LAD ("Type III LAD") — Simultaneous Anterior AND Inferior ST-Segment Elevation',
    scenarioBody:
      'A 62-year-old man presents with acute severe chest pain. His 12-lead ECG shows **ST-segment elevation in BOTH anterior precordial leads (V2–V5, up to 4 mm) AND inferior leads (II, III, aVF, up to 2 mm)** simultaneously, with NO ST elevation in V1 and reciprocal ST depression in aVR and aVL (contrast isolated inferior STEMI in linked ECG_016). Emergency coronary angiography shows single-vessel culprit occlusion. Which anatomical coronary variant explains simultaneous anterior + inferior STEMI from ONE single occlusion?',
    patientDemographics: '62-year-old male with simultaneous anterior (V2–V5) and inferior (II, III, aVF) ST elevation',
    medicalHistory: 'Hypertension, smoker; 50 min severe chest pain.',
    clinicalExamination: 'BP 118/76 mmHg, HR 96 bpm, mild bibasal crackles.',
    investigations: [
      { parameter: '12-lead ECG', siValue: 'ST elevation V2–V5 (4 mm) + ST elevation II, III, aVF (2 mm); ST depression aVL', flag: 'Critical' },
    ],
    options: [
      'Simultaneous acute thromboembolism to both RCA and LCx in every case',
      'Isolated acute viral pericarditis (since >2 territories show ST elevation)',
      'Isolated proximal RCA occlusion supplying a non-dominant heart',
      'Mid-to-distal **wrap-around LAD (Type III LAD)** occlusion — a long LAD that wraps around the LV apex to supply the **apical inferior wall**, causing concurrent anterior (V2–V5) and inferior (II, III, aVF) ST elevation (typically distal to D1, sparing aVL/V1)!',
      'Right ventricular marginal branch occlusion',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A **wrap-around (Type III) LAD** courses around the cardiac apex to perfuse the distal inferior wall. Occlusion **distal to the first diagonal branch (D1)** produces a striking **simultaneous anterior (V2–V5) AND inferior (II, III, aVF) STEMI**! Crucially, distinguish this from acute pericarditis: wrap-around LAD STEMI displays **convex/tombstone ST elevation**, **ST-V3 > ST-II**, **reciprocal ST depression in aVL/aVR**, and NO PR depression in II/V5! Because a wrap-around LAD supplies a large apical-inferior territory, it carries an elevated risk of **LV apical thrombus** and **cardiogenic shock**!',
    incorrectOptionExplanations: {
      '0': 'Dual simultaneous vessel occlusion is rare compared to a single wrap-around LAD occlusion.',
      '1': 'Deadly trap! Misdiagnosing simultaneous anterior + inferior STEMI (with convex STE and reciprocal aVL depression) as "diffuse pericarditis" delays primary PCI catastrophically!',
      '2': 'Isolated RCA occlusion produces inferior +/- V1/V4R STE (rarely V2–V3 in massive RV MI, where V1 > V2 > V3 — opposite to wrap-around LAD where V3–V4 are tallest!).',
      '3': 'Correct: Distal wrap-around (Type III) LAD occlusion produces simultaneous anterior (V2–V5) + inferior (II, III, aVF) STEMI!',
      '4': 'RV marginal occlusion elevates V1–V3 (V1 > V2 > V3) without V4–V5 and II/III/aVF apical-inferior STEMI.',
    },
    pathophysiology:
      'Type III LAD anatomy wraps around the cardiac apex to supply both the anteroseptal/apical and distal inferior LV walls, generating dual-territory ST elevation from a single distal LAD lesion.',
    clinicalManagementImplications:
      'Never assume "anterior + inferior ST elevation = pericarditis"! Look for convex morphology, regional predominance (V2–V5 > inferior), and reciprocal aVL depression -> immediate cath lab activation!',
    examinationPearl:
      'Simultaneous Anterior + Inferior ST Elevation = **Wrap-Around (Type III) LAD Occlusion** (NOT pericarditis!) — check for reciprocal aVL depression and convex ST elevation!',
    commonExaminationTrap:
      'Dismissing simultaneous anterior + inferior ST elevation as "diffuse acute pericarditis" and withholding emergent primary PCI.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'STEMI regional ECG patterns and pericarditis differentiation' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Simultaneous anterior (V2–V5) and inferior (II, III, aVF) ST elevation + aVL reciprocal depression -> wrap-around LAD STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-191',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'RV Infarction Mimicking Anterior STEMI (V1–V3 ST Elevation with V1 > V2 > V3 Gradient)',
    scenarioBody:
      'A 68-year-old man undergoes elective PCI of a dominant RCA complicated by accidental side-branch occlusion of a large **right ventricular (RV) marginal branch** (TIMI-3 flow preserved in the main PDA). Immediately post-stenting he develops chest pain and striking **precordial ST-segment elevation in leads V1–V3** — yet surprisingly the ST elevation is **HIGHEST in V1 (3.5 mm), decreasing sequentially in V2 (2.0 mm) and V3 (1.0 mm)**, with completely **normal LAD** on angiography (compare RV/inferior injury vectors in linked ECG_016). What explains anterior precordial V1–V3 ST elevation from isolated RV infarction?',
    patientDemographics: '68-year-old male post-RCA PCI with isolated RV marginal occlusion causing V1 > V2 > V3 ST elevation',
    medicalHistory: 'RCA PCI with jailed large RV marginal branch; angiographically pristine LAD.',
    clinicalExamination: 'BP 92/60 mmHg, HR 64 bpm, rising JVP, clear lungs.',
    investigations: [
      { parameter: 'Precordial ST elevation gradient', siValue: 'V1 (+3.5 mm) > V2 (+2.0 mm) > V3 (+1.0 mm); V4R (+3.0 mm); normal LAD', flag: 'Critical' },
    ],
    options: [
      'Acute proximal LAD thromboembolism',
      'Brugada Type 1 phenocopy from contrast allergy',
      'Left circumflex posterior infarction',
      'Acute hyperkalaemia',
      '**Isolated Right Ventricular Infarction** — because the **right ventricular anterior free wall lies directly beneath precordial leads V1–V3**, isolated RV marginal occlusion produces **precordial ST elevation with a decreasing gradient V1 > V2 > V3** (plus strong V4R elevation), whereas LAD anterior STEMI characteristically shows an **INCREASING gradient V1 < V2 < V3**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Anatomically, the **right ventricle is the most anterior chamber of the heart**, sitting directly behind leads **V1, V2, and V3**! Normally, when the proximal RCA occludes, the huge inferior LV vector cancels out RV precordial ST elevation; however, when a **large RV marginal branch occludes in isolation** (or RV injury dominates), it produces dramatic **ST elevation in V1–V3** that mimics anterior LAD STEMI! The board-winning differentiator is the **precordial gradient**: **RV MI = V1 > V2 > V3** (maximal in V1 and V4R!), whereas **LAD Anterior STEMI = V1 < V2 < V3** (maximal in V2–V4)!',
    incorrectOptionExplanations: {
      '0': 'LAD occlusion was excluded angiographically AND typically exhibits V1 < V2 < V3 (maximal ST elevation in V2–V4).',
      '1': 'Brugada phenocopy does not occur acutely from jailing an RV marginal branch with +3.0 mm V4R elevation and rising JVP.',
      '2': 'LCx posterior MI causes ST DEPRESSION (not elevation) in V1–V3.',
      '3': 'Hyperkalaemia produces peaked T waves and QRS widening, not acute V1 > V2 > V3 + V4R focal ST elevation.',
      '4': 'Correct: Isolated RV infarction causes V1–V3 ST elevation with classic decreasing gradient V1 > V2 > V3 (+ V4R elevation)!',
    },
    pathophysiology:
      'Because the RV free wall sits directly retrosternally under V1–V3, unopposed RV transmural injury generates ST elevation peaking in V1/V4R and decaying leftward across V2–V3.',
    clinicalManagementImplications:
      'When V1–V3 ST elevation peaks in V1 (V1 > V2 > V3), immediately record V4R and inspect the RV marginal branch rather than assuming a left anterior descending culprit!',
    examinationPearl:
      'Precordial STE Gradient Pearl: **V1 > V2 > V3 + V4R STE = Isolated Right Ventricular MI**! **V1 < V2 < V3 = Anterior LAD STEMI**!',
    commonExaminationTrap:
      'Mistaking isolated RV marginal occlusion (V1 > V2 > V3) for an LAD STEMI and giving nitroglycerin.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Right ventricular infarction ECG variants' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'V1 (+3.5 mm) > V2 (+2.0 mm) > V3 (+1.0 mm) + V4R (+3.0 mm) = isolated RV marginal infarction mimicking anterior STEMI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-192',
    caseKey: 'ECG_016',
    ecgDomain: 'diagnosis',
    title: 'Post-Inferior MI Ventricular Septal Rupture (VSR) — Inferobasal Complex Serpiginous Tear & Surgical Timing',
    scenarioBody:
      'Five days after a missed inferior STEMI (Q waves in II, III, aVF; linked ECG_016), a 74-year-old man deteriorates into cardiogenic shock (BP 76/44 mmHg) with a **loud harsh grade 4/6 holosystolic murmur and palpable thrill** at the left lower sternal border. Pulmonary artery catheterisation shows a **right-sided oxygen saturation step-up from 54% in the right atrium to 82% in the right ventricle/pulmonary artery (Qp:Qs = 3.1:1)**. Compared with anterior MI VSR, what is the unique anatomical and prognostic hallmark of **inferior MI ventricular septal rupture**?',
    patientDemographics: '74-year-old male Day 5 post-inferior MI with new harsh holosystolic murmur, thrill, and RA->RV O2 step-up',
    medicalHistory: 'Late-presenting inferior STEMI 5 days ago; sudden biventricular shock.',
    clinicalExamination: 'BP 76/44 mmHg, HR 118 bpm, harsh 4/6 holosystolic murmur + thrill at LLSB, elevated JVP + pulmonary crackles.',
    investigations: [
      { parameter: 'PA catheter oximetry', siValue: 'RA SpO2 54% -> RV/PA SpO2 82% (28% step-up; Qp:Qs 3.1:1)', flag: 'Critical' },
    ],
    options: [
      'Simple small apical through-and-through defect with low operative mortality (<5%)',
      'Spontaneous closure occurs in >70% of patients treated with ACE inhibitors alone',
      'Always associated with absence of an oxygen step-up between RA and RV',
      '**Complex, serpiginous inferobasal (posterior) septal rupture** often accompanied by concurrent RV infarction and mitral regurgitation — carrying **significantly HIGHER surgical complexity and mortality** than simple apical anterior-MI VSR, requiring **immediate Heart Team evaluation, MCS/IABP afterload reduction**, and urgent/early surgical (or selected transcatheter) repair because medical therapy alone is >90% fatal!',
      'Immediate high-dose vasopressor-only increase in SVR to force more blood across the septum',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Unlike anterior-MI VSR (which tends to be a simpler, discrete apical through-and-through tear), **inferior-MI VSR** tears through the **basal inferoposterior septum** in a **complex, serpiginous, haemorrhagic track** right adjacent to the posteromedial papillary muscle and RV free wall! It produces a classic **harsh holosystolic murmur + thrill** and an **O2 saturation step-up (>7–10%) from RA to RV/PA** (distinguishing it from acute papillary muscle rupture, which shows NO O2 step-up and giant V waves on PCWP!). **Increasing SVR worsens left-to-right shunting** — therefore, **afterload reduction (IABP / VA-ECMO or Impella bridge)** + **Heart Team surgical repair** (balancing emergent surgery in refractory shock vs brief MCS stabilisation for friable tissue maturation per **2023 ESC ACS Guidelines**) is essential!',
    incorrectOptionExplanations: {
      '0': 'Simple apical defects occur in ANTERIOR MI; inferior-MI VSR is basal, complex, serpiginous, and carries markedly HIGHER operative mortality.',
      '1': 'Post-MI VSR almost never closes spontaneously; conservative medical therapy has >90% mortality.',
      '2': 'VSR classically shows a large RA-to-RV/PA oxygen saturation step-up (>7–10%); absence of step-up + giant V wave points to papillary muscle rupture.',
      '3': 'Correct: Inferior-MI VSR is a complex serpiginous inferobasal tear with higher surgical risk than apical anterior VSR, managed via Heart Team MCS/afterload unloading + surgical/transcatheter closure!',
      '4': 'Pure vasoconstriction increases SVR and WORSENS left-to-right shunting across the VSR!',
    },
    pathophysiology:
      'Transmural necrosis of the basal posterior septum (PDA supply) creates a complex serpiginous left-to-right shunt overloading the RV and pulmonary circulation while collapsing systemic cardiac output.',
    clinicalManagementImplications:
      'Differentiate VSR (harsh thrill + RA->RV O2 step-up) from PMR (often soft murmur + NO O2 step-up + giant PCWP V wave) immediately on TTE and engage Heart Team for MCS + repair.',
    examinationPearl:
      'Post-MI VSR vs PMR: **VSR = Harsh murmur + thrill + RA->RV O2 step-up (>7%)** (Inferior VSR = complex basal serpiginous, worst prognosis!). **PMR = Soft/absent murmur + NO O2 step-up + giant PCWP V wave**! Vasopressors alone worsen VSR shunt — unload afterload (IABP/MCS)!',
    commonExaminationTrap:
      'Confusing inferior-MI VSR as "easier to repair" than anterior-MI VSR — the exact opposite is true anatomically!',
    difficulty: 'Specialist',
    questionType: 'Pathophysiology and mechanism',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Mechanical complications — post-MI ventricular septal rupture' },
      { id: 'acc-aha-2025-acs', section: 'Ventricular septal rupture management and MCS bridging' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Established inferior MI Q waves (II, III, aVF) complicated on Day 5 by basal posterior VSR.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-193',
    caseKey: 'ECG_017',
    ecgDomain: 'diagnosis',
    title: 'Persistent Anterior ST Elevation >2 Weeks Post-MI — Left Ventricular Aneurysm vs Acute Re-Infarction (Smith T/QRS Ratio)',
    scenarioBody:
      'A 69-year-old man with a large prior **multiterritory anterior + inferior myocardial infarction** 14 months ago (LVEF 28%; compare linked ECG_017) presents to the emergency department with mild atypical sharp pleuritic chest twinges lasting 5 seconds. His 12-lead ECG shows **deep QS complexes across V1–V4 with persistent 2.0 mm coved ST-segment elevation and shallow/biphasic T waves (T-wave amplitude 1.5 mm in V3; QRS depth 14 mm; ratio T/QRS = 0.11)**, which are **completely unchanged** from his clinic ECG 6 months ago, and high-sensitivity troponin T is flat (18 -> 19 ng/L). What is the classic ECG diagnosis and the **Smith T/QRS ratio rule** distinguishing chronic LV aneurysm from acute anterior STEMI?',
    patientDemographics: '69-year-old male with prior multiterritory MI, deep V1–V4 QS waves, and chronic persistent ST elevation',
    medicalHistory: 'Large anterior/inferior MI 14 months ago; known apical akinetic/dyskinetic LV aneurysm, LVEF 28%.',
    clinicalExamination: 'BP 116/72 mmHg, HR 70 bpm, displaced double apical impulse, clear lungs.',
    investigations: [
      { parameter: 'Leads V1–V4 T/QRS ratio', siValue: 'Deep QS V1–V4 + 2.0 mm ST elevation + small T waves (max T/QRS = 0.11; unchanged from prior ECG)', flag: 'High' },
      { parameter: '0h / 1h hs-cTnT', siValue: '18 ng/L -> 19 ng/L (chronic stable myocardial injury)', flag: 'High' },
    ],
    options: [
      'Acute hyperacute LAD STEMI requiring immediate fibrinolysis',
      'Brugada Type 1 pattern',
      'Acute myopericarditis',
      '**Chronic Left Ventricular Aneurysm** — deep established QS waves with persistent ST elevation (>2–4 weeks post-MI) and **small T waves** where the **Smith T-wave-to-QRS amplitude ratio is <=0.36 in every lead V1–V4** (acute anterior STEMI typically exhibits tall/hyperacute T waves with **T/QRS >0.36** in at least one lead V1–V4, dynamic evolution on serial ECGs, and rising troponin)!',
      'Early repolarisation variant',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Persistent **ST-segment elevation >2–4 weeks after anterior MI** accompanied by **deep QS waves (V1–V4)** is the hallmark ECG pattern of a **chronic LV aneurysm** (akinetic/dyskinetic scarred apex). When a prior ECG is unavailable, the **Smith Rule (T/QRS ratio)** helps separate chronic LV aneurysm from acute anterior STEMI: in **chronic LV aneurysm**, T waves are small/inverted and **T/QRS <=0.36 in ALL leads V1–V4** (and sum of T/QRS across V1–V4 <=0.22 per original Smith validation); in **acute anterior STEMI**, hyperacute tall T waves yield **T/QRS >0.36 in at least one lead V1–V4**! Always compare with prior ECGs, perform serial ECGs + bedside echo, and check serial hs-cTn!',
    incorrectOptionExplanations: {
      '0': 'Unchanged chronic QS + STE with flat hs-cTnT (18->19 ng/L) and T/QRS 0.11 represents chronic LV aneurysm — giving fibrinolysis would risk fatal haemorrhage!',
      '1': 'Brugada pattern affects V1–V2 without deep multiterritory QS waves across V1–V4 and established LV aneurysm.',
      '2': 'Myopericarditis does not cause chronic unchanged deep QS waves with flat troponin.',
      '3': 'Correct: Chronic LV aneurysm — established QS waves + persistent STE + small T waves (T/QRS <=0.36 across V1–V4) unchanged from prior ECG!',
      '4': 'Early repolarisation has narrow tall R waves with J-point notching, NEVER deep V1–V4 QS complexes.',
    },
    pathophysiology:
      'Fibrotic dyskinetic bulging of an infarcted LV apex creates chronic mechanical stretch and systolic current of injury at the scar border zone, producing persistent ST elevation.',
    clinicalManagementImplications:
      'Always retrieve prior ECGs, check serial ECGs/troponin, and image the apex (contrast TTE or CMR) to exclude **LV mural thrombus** (which requires oral anticoagulation if present)!',
    examinationPearl:
      'LV Aneurysm vs Acute Anterior STEMI (**Smith Rule**): **Chronic LV Aneurysm** = Deep QS + small T waves (**T/QRS <=0.36 in ALL of V1–V4**); **Acute STEMI** = Tall hyperacute T waves (**T/QRS >0.36 in >=1 of V1–V4**)!',
    commonExaminationTrap:
      'Activating thrombolysis or emergent cath lab for chronic unchanged LV aneurysm ST elevation without comparing to prior ECGs or checking T/QRS morphology.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Differential diagnosis of persistent ST-segment elevation — LV aneurysm' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Deep QS V1–V4 with persistent 2 mm STE and small T waves (T/QRS = 0.11 <=0.36) unchanged from baseline -> chronic LV aneurysm.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-194',
    caseKey: 'ECG_017',
    ecgDomain: 'management',
    title: 'Primary Prevention ICD Timing Post-MI — Mandatory >=40-Day Waiting Period (DINAMIT & IRIS Trials)',
    scenarioBody:
      'A 63-year-old man is ready for hospital discharge **12 days after a large multiterritory myocardial infarction** (anterior + inferior Q waves; linked ECG_017) treated with primary PCI. His pre-discharge echocardiogram shows **LVEF 28%** (NYHA Class II) and he has had NO sustained VT or VF beyond the first 48 hours. He is initiated on quadruple GDMT (ARNI, bisoprolol, eplerenone, dapagliflozin). Should he receive a **primary prevention ICD** today before hospital discharge?',
    patientDemographics: '63-year-old male Day 12 post-MI with LVEF 28%, NYHA II, no late sustained VA',
    medicalHistory: 'Large anterior/inferior STEMI 12 days ago; primary PCI completed; on quadruple HFrEF GDMT.',
    clinicalExamination: 'BP 114/70 mmHg, HR 66 bpm, euvolaemic, NYHA II.',
    investigations: [
      { parameter: 'Day-12 TTE LVEF', siValue: '28% (large akinetic scar; no sustained VT/VF >48h post-MI)', flag: 'Critical' },
    ],
    options: [
      'Yes — implant a single-chamber primary prevention ICD prior to discharge on Day 12',
      'Yes — implant a dual-chamber ICD immediately on Day 12 to prevent all-cause death',
      'No — primary prevention ICD is permanently contraindicated in ischaemic cardiomyopathy',
      'No — wait 12 full months before reassessing LVEF',
      '**No — primary prevention ICD implantation is CONTRAINDICATED (Class III) within 40 days of acute MI** (and within 90 days of revascularisation in ACC/AHA guidelines)! Both **DINAMIT** and **IRIS** proved zero all-cause mortality benefit from early (<40-day) post-MI ICDs (sudden arrhythmic death reduction was offset by non-arrhythmic death); optimise quadruple GDMT and **reassess LVEF after >=40 days (ESC 2022 VA-SCD: >=6 weeks / >=3 months GDMT)** -> implant primary prevention ICD if **LVEF remains <=35% with NYHA II–III** (or <=30% NYHA I)!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'A quintessential cardiology board rule backed by **DINAMIT** and **IRIS**: **NEVER implant a primary prevention ICD within 40 days of acute MI** (Class III harm/no benefit — early ICD reduced arrhythmic death but increased non-arrhythmic cardiac death, yielding ZERO all-cause survival benefit)! Furthermore, stunned myocardium frequently recovers LVEF >35% on modern quadruple GDMT! Reassess LVEF at **>=40 days (ESC 2022 VA-SCD: >=6 weeks post-MI; >=3 months optimal GDMT)** — if LVEF remains **<=35% (NYHA II–III)** (or <=30% NYHA I per ACC/AHA / MADIT-II), proceed to **Class I primary prevention ICD**! (Note: Wearable cardioverter-defibrillator [LifeVest] may be considered [Class IIb] in selected high-risk patients during the 40-day wait, though VEST showed neutral arrhythmic death primary endpoint).',
    incorrectOptionExplanations: {
      '0': 'Class III! Both DINAMIT and IRIS proved early (<40 days post-MI) primary prevention ICD fails to reduce all-cause mortality.',
      '1': 'Dual-chamber ICD offers no survival benefit over single-chamber ICD without a pacing indication, AND <40 days post-MI is Class III.',
      '2': 'Ischaemic cardiomyopathy with persistent LVEF <=35% at >=40 days post-MI is the #1 Class I indication for primary prevention ICD (MADIT-II, SCD-HeFT)!',
      '3': 'Waiting 12 months leaves high-risk post-MI patients unprotected long after the 40-day/3-month reassessment window.',
      '4': 'Correct: Class III within 40 days post-MI (DINAMIT, IRIS); optimise quadruple GDMT and reassess LVEF at >=40 days (>=6 weeks ESC) -> primary prevention ICD if LVEF <=35% (NYHA II–III)!',
    },
    pathophysiology:
      'Early (<40 days) post-MI mortality is driven heavily by pump failure, myocardial rupture, and recurrent ischaemia rather than shockable arrhythmias alone, while stunned myocardium may still recover LVEF >35%.',
    clinicalManagementImplications:
      'Titrate quadruple GDMT (ARNI, beta-blocker, MRA, SGLT2i) aggressively and schedule repeat echocardiography at 6–12 weeks (>=40 days post-MI / >=90 days post-revascularisation) to evaluate ICD eligibility.',
    examinationPearl:
      'Post-MI Primary Prevention ICD Waiting Periods: **>=40 days post-MI** (**DINAMIT & IRIS** = Class III before 40 days!) AND **>=90 days post-CABG/PCI** (ACC/AHA)! **Exception**: Sustained VT/VF >48h post-MI (without reversible cause) = **Secondary Prevention ICD** (do NOT wait 40 days!).',
    commonExaminationTrap:
      'Implanting a primary prevention ICD at hospital discharge (Day 5–14) after STEMI, or confusing secondary prevention (sustained VT/VF >48h) with primary prevention.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Primary prevention ICD post-MI >=40 days / >=6 weeks waiting period' },
      { id: 'aha-acc-hrs-2017-va-scd', section: '40-day post-MI and 90-day post-revascularisation ICD waiting period' },
    ],
    trialReferenceIds: ['dinamit', 'madit-ii', 'scd-heft'],
    structuredOverrides: {
      finalInterpretation: 'Multiterritory prior MI scar with LVEF 28% at Day 12 -> defer primary prevention ICD until >=40 days post-MI on GDMT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-195',
    caseKey: 'ECG_017',
    ecgDomain: 'diagnosis',
    title: 'Fragmented QRS (fQRS) in Chronic Myocardial Scar — Marker of Slow Heterogeneous Conduction & Sudden Cardiac Death Risk',
    scenarioBody:
      'A 66-year-old man 2 years after a multiterritory myocardial infarction (LVEF 36%, narrow QRS 104 ms; compare chronic scar morphology in linked ECG_017) has a 12-lead ECG displaying **additional R′ waves and distinct notching at the nadir of the S wave (RSR′, notched R, and notched S morphologies) across contiguous inferior (II, III, aVF) and lateral (V4–V6) leads**, despite a QRS duration <120 ms and NO bundle branch block. What is this ECG phenomenon (**fragmented QRS / fQRS**) and its electrophysiologic significance?',
    patientDemographics: '66-year-old male 2 years post-MI with narrow QRS (104 ms) showing notched R/S waves across contiguous leads',
    medicalHistory: 'Prior multiterritory MI 2 years ago; LVEF 36%; mild palpitations.',
    clinicalExamination: 'BP 122/74 mmHg, HR 64 bpm, euvolaemic.',
    investigations: [
      { parameter: 'Contiguous leads II, III, aVF & V4–V6', siValue: 'Distinct notching of R wave and nadir of S wave (RSR′ / fQRS), QRS duration 104 ms (no BBB)', flag: 'High' },
    ],
    options: [
      'Purely a 50/60 Hz AC electrical interference artefact',
      'Benign athletic early repolarisation in inferior leads',
      'Diagnostic of acute hypocalcaemia',
      'Pathognomonic for pre-excited WPW syndrome',
      '**Fragmented QRS (fQRS)** — presence of an additional R′ wave or notching of the R wave/S wave nadir in >=2 contiguous leads (narrow QRS <120 ms, or >2 notches in wide QRS/BBB) signifying **patchy myocardial fibrosis/scar with zigzag slow anisotropic conduction**, which has higher sensitivity than Q waves for detecting myocardial scar and independently predicts **ventricular arrhythmias (scar-mediated re-entry VT) and mortality**!',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      '**Fragmented QRS (fQRS)** (Das criteria: additional R′, notched R, or notched S nadir in **>=2 contiguous leads** in a narrow QRS <120 ms; or >2 notches in wide QRS/BBB/paced QRS) is a high-yield fellowship marker of **myocardial scar and heterogeneous slow conduction** (islands of surviving myocytes interspersed within dense fibrosis)! Even when Q waves regress over years post-MI, **fQRS persists** with high sensitivity for myocardial scar (confirmed on LGE-CMR) and is an independent risk marker for **scar-related re-entrant ventricular tachycardia, ICD shocks, and sudden cardiac death** across ischaemic cardiomyopathy, ARVC, cardiac sarcoidosis, and Brugada syndrome!',
    incorrectOptionExplanations: {
      '0': 'AC mains interference is continuous uniform 50/60 Hz baseline fuzz across the entire tracing, not reproducible discrete QRS notching in contiguous myocardial territories.',
      '1': 'Early repolarisation is terminal J-point notching/slurring at the QRS–ST junction, not intra-QRS R/S fragmentation across infarct territories.',
      '2': 'Hypocalcaemia prolongs the ST segment and QT interval without producing intra-QRS fragmentation.',
      '3': 'WPW causes short PR + slurred initial QRS upstroke (delta wave), not intra-QRS fragmentation with normal PR.',
      '4': 'Correct: Fragmented QRS (fQRS) reflects patchy myocardial fibrosis and zigzag slow conduction — a sensitive scar marker and independent predictor of re-entrant VT/SCD!',
    },
    pathophysiology:
      'Surviving strands of myocardium embedded in post-infarction collagen scar conduct impulses slowly and asynchronously, creating high-frequency phase-shifted notches within the QRS complex.',
    clinicalManagementImplications:
      'Recognise fQRS as an ECG marker of significant myocardial fibrosis/arrhythmic substrate warranting LGE-CMR scar assessment and ambulatory monitoring when patients have borderline LVEF (35–45%) or palpitations/syncope.',
    examinationPearl:
      '**Fragmented QRS (fQRS)** = Notched R, notched S, or extra R′ in **>=2 contiguous leads** (QRS <120 ms) -> **Myocardial Scar & Zigzag Slow Conduction** -> heightened risk of scar-re-entrant VT/SCD!',
    commonExaminationTrap:
      'Overlooking intra-QRS fragmentation because the automated QRS duration reads normal (<120 ms) and Q waves have partially regressed.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'ECG risk markers and myocardial scar substrate for ventricular arrhythmias' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Fragmented QRS (notched R/S waves in >=2 contiguous leads, QRS 104 ms) indicating patchy post-MI myocardial scar.',
    },
  }),
];
