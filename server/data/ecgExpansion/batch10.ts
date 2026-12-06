import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 10 (15 questions: ECG-EXP-136 to ECG-EXP-150)
 * Cases covered: ECG_012 (9 questions -> 12/12) & ECG_013 (6 questions)
 * Difficulty balance: 2 Foundation, 8 Advanced, 5 Specialist
 */
export const ECG_EXPANSION_BATCH_10: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-136',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'Non-Invasive Stress Testing in Complete LBBB — Why Exercise ECG & Exercise MPI Fail (False-Positive Septal Defects)',
    scenarioBody:
      'A 63-year-old man with chronic complete LBBB (linked ECG_012) and intermediate pre-test probability of chronic coronary syndrome presents with typical exertional angina. You need to choose a non-invasive diagnostic test to evaluate myocardial ischaemia or obstructive CAD. Which two non-invasive tests should be **AVOIDED** in complete LBBB (and why)?',
    patientDemographics: '63-year-old male with chronic complete LBBB and stable exertional angina',
    medicalHistory: 'Hypertension, hyperlipidaemia, known chronic LBBB (QRS 152 ms), normal resting LVEF 58%.',
    clinicalExamination: 'BP 134/78 mmHg, HR 68 bpm regular.',
    investigations: [
      { parameter: 'Resting ECG', siValue: 'Complete LBBB (QRS 152 ms) with secondary discordant ST-T changes', flag: 'High' },
    ],
    options: [
      'Avoid BOTH **exercise treadmill ECG** (uninterpretable ST segments due to secondary LBBB repolarisation) AND **exercise or dobutamine nuclear myocardial perfusion imaging (SPECT/PET)** (tachycardia-induced asynchronous septal contraction creates classic **FALSE-POSITIVE reversible septal perfusion defects** mimicking LAD ischaemia!); prefer **vasodilator stress imaging** (adenosine/regadenoson/dipyridamole CMR or SPECT) or **coronary CT angiography (CCTA)**!',
      'Exercise treadmill ECG alone is Class I first-line in complete LBBB',
      'Dobutamine SPECT nuclear imaging is superior to vasodilator stress SPECT in complete LBBB',
      'Coronary CT angiography is strictly contraindicated in complete LBBB',
      'Vasodilator stress CMR (adenosine/regadenoson) produces more false-positive septal defects than exercise SPECT',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Complete LBBB causes TWO classic stress-testing traps tested relentlessly on EECC/ABIM: (1) **Exercise ECG** is uninterpretable (Class III) because LBBB secondary ST-T discordance masks ischaemic ST depression; (2) **Exercise or Dobutamine nuclear MPI (SPECT/PET)** markedly increases heart rate, causing asynchronous delayed septal contraction and shortened septal diastole — generating **FALSE-POSITIVE reversible septal perfusion defects** in up to 50–70% of patients with completely NORMAL LAD arteries! Therefore, **VASODILATOR stress imaging** (adenosine/regadenoson/dipyridamole — keeps heart rate low!) OR **CCTA** (anatomical) is strictly preferred (2024 ESC CCS & 2023 AHA/ACC CCD Guidelines)!',
    incorrectOptionExplanations: {
      '0': 'Correct: avoid exercise ECG AND exercise/dobutamine MPI (false-positive septal defects!); choose vasodilator stress imaging (adenosine/regadenoson CMR/SPECT) or CCTA!',
      '1': 'Exercise ECG is Class III uninterpretable in complete LBBB.',
      '2': 'Dobutamine elevates heart rate strongly, provoking the exact same false-positive septal perfusion artefact on SPECT as exercise!',
      '3': 'CCTA is an excellent, guideline-endorsed anatomical test unaffected by LBBB dyssynchrony.',
      '4': 'Vasodilator stress (adenosine/regadenoson) avoids tachycardia and preserves high specificity (~85–90%) in LBBB.',
    },
    pathophysiology:
      'In LBBB, late asynchronous septal relaxation during rapid heart rates compresses septal perforators in diastole and lowers regional septal blood flow reserve relative to the lateral wall, causing false-positive septal defects on exercise/dobutamine SPECT.',
    clinicalManagementImplications:
      'Order **vasodilator stress CMR/SPECT** (adenosine/regadenoson/dipyridamole) or **CCTA** for CAD workup in LBBB (and RV-paced rhythms) — never exercise ECG or exercise/dobutamine nuclear MPI!',
    examinationPearl:
      'Complete LBBB (or RV-Paced) Stress Test Rule: NEVER Exercise ECG (uninterpretable) and NEVER Exercise/Dobutamine SPECT (false-positive SEPTAL defect)! ALWAYS choose **Vasodilator Stress (Adenosine/Regadenoson)** imaging OR **CCTA**!',
    commonExaminationTrap:
      'Ordering an exercise SPECT nuclear scan in a patient with LBBB and then performing unnecessary invasive angiography for an isolated false-positive septal perfusion defect.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2024-ccs', section: 'Diagnostic test selection in patients with complete LBBB' },
      { id: 'aha-acc-2023-ccd', section: 'Vasodilator stress imaging vs exercise MPI in LBBB' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Choose vasodilator stress imaging (adenosine/regadenoson CMR/SPECT) or CCTA; avoid exercise ECG and exercise/dobutamine SPECT.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-137',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'T-Wave Memory (Chatterjee Phenomenon) Following Intermittent LBBB — Distinguishing from Wellens LAD Ischaemia',
    scenarioBody:
      'A 58-year-old woman with **rate-dependent intermittent LBBB** (QRS widens to LBBB whenever HR >95 bpm, linked ECG_012; narrows completely when HR <85 bpm) undergoes a resting ECG in narrow-QRS sinus rhythm at 64 bpm 2 hours after a benign brisk walk. She is completely pain-free with negative serial hs-cTnT (<5 ng/L). Her narrow-QRS ECG shows deep symmetric T-wave inversions in **V1–V4, II, III, and aVF** (mirroring the exact direction of the prior negative LBBB QRS vector!), while **leads I and aVL show UPRIGHT POSITIVE T waves**. What benign electrophysiological phenomenon explains these T-wave inversions?',
    patientDemographics: '58-year-old asymptomatic female with intermittent LBBB showing narrow-QRS TWI',
    medicalHistory: 'Known rate-dependent intermittent LBBB; completely normal coronary CT angiogram 6 months ago.',
    clinicalExamination: 'Pain-free, BP 124/74 mmHg, HR 64 bpm regular.',
    investigations: [
      { parameter: 'Narrow-QRS T-wave polarity', siValue: 'Deep TWI in V1–V4 + II/III/aVF; POSITIVE upright T waves in I and aVL; hs-cTnT <5 ng/L', flag: 'High' },
    ],
    options: [
      'Acute proximal LAD Wellens Type B syndrome requiring urgent coronary stenting',
      'Cardiac memory (Chatterjee T-wave memory phenomenon) — persistence of altered ventricular repolarisation polarity following intermittent LBBB, RV pacing, WPW ablation, or VT, characterised by T-wave inversion in the EXACT vector of the prior abnormal QRS (classic clue vs LAD ischaemia: POSITIVE T wave in aVL + positive/isoelectric T in I + deeper TWI in V1–V4 than III!)',
      'Apical hypertrophic cardiomyopathy',
      'Acute subarachnoid haemorrhage cerebral T waves',
      'Severe hyperkalaemia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      '**Cardiac T-wave memory (Chatterjee phenomenon)** occurs after prolonged abnormal ventricular activation — classically **RV pacing, intermittent LBBB, post-WPW ablation, or post-VT** — causing persistent deep symmetric T-wave inversions once normal narrow QRS resumes, which can last days to weeks and eerily mimic Wellens LAD ischaemia! The validated Shvilkin surface ECG triad distinguishing **Cardiac Memory** from **Proximal LAD/Wellens ischaemia** (>90% accuracy!) is: **(1) Positive T wave in aVL, (2) Positive or isoelectric T wave in lead I, and (3) Maximal precordial TWI > TWI in lead III** (because LAD ischaemia typically inverts T in aVL and I alongside V2–V4!).',
    incorrectOptionExplanations: {
      '0': 'Wellens LAD ischaemia occurs after ischaemic angina, typically inverts T waves in aVL/I alongside V2–V4, and has positive/rising troponin or obstructive proximal LAD stenosis (here CCTA was normal and hs-cTnT <5 ng/L).',
      '1': 'Correct: cardiac T-wave memory (Chatterjee phenomenon) following intermittent LBBB — confirmed by positive T in aVL and I + pain-free + normal troponin!',
      '2': 'Apical HCM shows fixed massive LVH voltage + giant TWI in V3–V5 that never fluctuates with intermittent LBBB.',
      '3': 'Cerebral T waves accompany catastrophic intracranial haemorrhage with severe QTc prolongation.',
      '4': 'Hyperkalaemia produces tall peaked positive T waves, not deep precordial TWI.',
    },
    pathophysiology:
      'Altered mechanical stretch and electrical activation downregulate epicardial Ito potassium channel expression (CREB-mediated transcriptional remodelling), causing the T-wave axis to "remember" and align with the preceding wide QRS axis long after normal conduction returns.',
    clinicalManagementImplications:
      'Always ask about recent intermittent LBBB, RV pacing (e.g. AAI/DDD mode switching), or recent WPW/VT ablation before diagnosing Wellens syndrome in an asymptomatic patient with deep precordial TWI and upright T in I/aVL!',
    examinationPearl:
      'Cardiac Memory (Post-RV pacing / Intermittent LBBB / Post-WPW ablation) vs Wellens LAD Ischaemia: Look at leads **I and aVL**! **Positive T in aVL + Positive/flat T in I** + precordial TWI > lead III TWI = **Cardiac Memory (>90% accurate)**!',
    commonExaminationTrap:
      'Performing unnecessary emergency coronary angiography on a pain-free pacemaker or intermittent-LBBB patient with classic cardiac T-wave memory.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2023-acs', section: 'Differential diagnosis of deep anterior T-wave inversions (cardiac memory vs Wellens)' }],
    structuredOverrides: {
      tWaveAbnormalities: 'Deep V1–V4 TWI with upright T in I and aVL after intermittent LBBB = Chatterjee cardiac T-wave memory.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-138',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'LBBB-Induced Cardiomyopathy ("Dyssynchronopathy") — Reversible HFrEF Cured by CRT / LBBAP',
    scenarioBody:
      'A 59-year-old woman with longstanding isolated complete LBBB (QRS 164 ms, Strauss strict criteria, linked ECG_012) develops progressive exertional dyspnoea over 2 years, with LVEF declining from 60% to 32%. Comprehensive evaluation reveals completely unobstructed coronary arteries on angiography, NO late gadolinium enhancement (0% scar) on cardiac MRI, negative cardiomyopathy genetics, and classic echocardiographic "septal flash" and "apical rocking". After 3 months of maximal four-pillar GDMT, LVEF remains 33%. What distinct clinical entity does she have and what is her expected response to CRT?',
    patientDemographics: '59-year-old female with strict LBBB (164 ms), 0% LGE on CMR, septal flash, LVEF 33%',
    medicalHistory: 'Longstanding isolated LBBB; unobstructed coronaries; 0% scar on CMR; persistent LVEF 33% on GDMT.',
    clinicalExamination: 'BP 114/72 mmHg, HR 66 bpm regular, NYHA II–III.',
    investigations: [
      { parameter: 'Cardiac MRI & Echo', siValue: 'LVEF 33%, 0% LGE scar, marked septal flash and apical rocking', flag: 'High' },
    ],
    options: [
      'End-stage irreversible ischaemic cardiomyopathy unlikely to improve with CRT',
      'Pure **LBBB-induced cardiomyopathy (dyssynchronopathy)** — characterised by strict LBBB (>=150 ms), septal flash/apical rocking, and absence of myocardial scar on CMR; associated with an exceptionally high rate of **CRT "super-response"** (near-complete LVEF normalisation to >=50% with CRT or LBBAP!)',
      'Cardiac amyloidosis requiring tafamidis rather than CRT',
      'Hypertrophic cardiomyopathy requiring septal myectomy',
      'CRT is contraindicated because cardiac MRI shows 0% LGE scar',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      '**LBBB-induced cardiomyopathy** is a distinct reversible form of non-ischaemic HFrEF driven purely by chronic mechanical dyssynchrony from isolated complete LBBB (classic echocardiographic **septal flash** and **apical rocking**, **0% LGE scar** on CMR, female sex, strict LBBB >=150 ms). These patients are the ultimate **CRT SUPER-RESPONDERS** — frequently normalising LVEF back to >50–55% after CRT (or physiological LBBAP) because resynchronisation removes the sole primary cause of LV dysfunction!',
    incorrectOptionExplanations: {
      '0': 'Unobstructed coronaries and 0% scar on CMR exclude ischaemic cardiomyopathy and predict SUPER-response to CRT!',
      '1': 'Correct: LBBB-induced cardiomyopathy (strict LBBB >=150 ms + septal flash + 0% CMR scar) predicts dramatic CRT super-response!',
      '2': '0% LGE and dilated thin walls with septal flash exclude cardiac amyloidosis.',
      '3': 'HCM shows severe wall thickening, not dilated LBBB-induced LVEF 33%.',
      '4': 'Absence of scar (especially lateral wall scar!) is a STRONG POSITIVE predictor of CRT response — lateral scar prevents effective LV pacing capture.',
    },
    pathophysiology:
      'Early unopposed septal contraction against a relaxed lateral wall wastes myocardial work ("septal flash"), followed by late high-stress lateral contraction against a stiffened septum, triggering asymmetric hypertrophy, septal hypoperfusion, and progressive LV dilation reversible upon resynchronisation.',
    clinicalManagementImplications:
      'Implant Class I CRT (after >=3 months GDMT, LVEF <=35%, LBBB >=150 ms); note also that even after CRT super-response (LVEF normalises to >50%), guideline GDMT should generally be maintained (TRED-HF principle) and continuous near-100% biventricular pacing preserved.',
    examinationPearl:
      'Predictors of CRT **SUPER-RESPONSE**: (1) Female sex, (2) Non-ischaemic aetiology (0% CMR LGE scar!), (3) Strict LBBB with QRS >=150 ms, (4) Echo "Septal Flash" & "Apical Rocking", (5) Smaller LA / sinus rhythm!',
    commonExaminationTrap:
      'Assuming absence of LGE scar means CRT will not work (the exact opposite: 0% scar — especially NO posterolateral scar — predicts the BEST CRT response!).',
    difficulty: 'Advanced',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Predictors of CRT response and LBBB-induced cardiomyopathy' },
      { id: 'esc-2023-cardiomyopathies', section: 'Non-ischaemic DCM and CRT super-response' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Isolated strict LBBB (164 ms) + septal flash + 0% CMR scar = classic CRT super-responder phenotype.',
      nextManagementStep: 'Class I CRT implantation (expecting high likelihood of LVEF normalisation).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-139',
    caseKey: 'ECG_012',
    ecgDomain: 'measurement',
    title: 'Evaluating CRT Biventricular Pacing Capture on Surface 12-Lead ECG — Loss of LV Capture Recognition',
    scenarioBody:
      'A 67-year-old man who received a biventricular CRT-D 6 months ago for HFrEF and complete LBBB (linked ECG_012) returns with worsening dyspnoea. At his 1-month post-implant visit (when he felt great), his BiV-paced 12-lead ECG showed a narrow QRS (124 ms) with a **tall positive R wave in lead V1** and a **negative QS/rS complex in lead I** (confirming left-to-right epicardial LV lateral capture!). Today, his device still reports "99% BiV pacing", yet his 12-lead ECG suddenly shows a **VERY WIDE QRS (178 ms) with deep QS in V1 and tall monophasic R in lead I** (classic pure RV apical pacing!). What has happened?',
    patientDemographics: '67-year-old male with CRT-D returning with recurrent HF and widened paced QRS',
    medicalHistory: 'CRT-D implanted 6 months ago; initial narrow BiV QRS 124 ms -> now wide 178 ms QRS despite "99% BiV" counter.',
    clinicalExamination: 'Elevated JVP, mild bilateral ankle oedema, HR 72 bpm paced.',
    investigations: [
      { parameter: 'Paced 12-lead ECG (1 m vs today)', siValue: '1 m: QRS 124 ms (+R in V1, −QS in I) -> Today: QRS 178 ms (−QS in V1, +R in I)', flag: 'Critical' },
    ],
    options: [
      'Normal CRT progression requiring no device interrogation',
      '**Loss of LEFT VENTRICULAR (coronary sinus) lead capture** (or LV lead dislodgement / elevated LV capture threshold) — the generator still delivers LV pacing pulses (so device counters falsely read "99% BiV pacing"!), leaving the patient effectively RV-only paced (wide LBBB: deep QS in V1 + positive R in lead I)!',
      'Loss of right ventricular lead capture with isolated LV capture',
      'Spontaneous cure of complete LBBB',
      'Normal pseudofusion with intrinsic sinus rhythm',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'One of the highest-yield device ECG pearls in cardiology! Device counters only count LV pacing PULSES DELIVERED — they cannot automatically prove myocardial LV capture if threshold rises or the CS lead dislodges! Look at **Lead V1 and Lead I**: (1) **Effective BiV (LV+RV) capture** activates the LV lateral wall from left-to-right -> **POSITIVE R wave in V1** AND **NEGATIVE/qS in Lead I** (with narrowed QRS)! (2) **Loss of LV capture (RV-only pacing)** reverts immediately to right-to-left activation -> **NEGATIVE QS in V1** AND **POSITIVE broad R in Lead I** (very wide QRS 178 ms) -> acute HF decompensation!',
    incorrectOptionExplanations: {
      '0': 'Sudden jump from 124 ms (+V1, −I) to 178 ms (−V1, +I) with HF decompensation proves acute loss of LV capture!',
      '1': 'Correct: loss of LV (coronary sinus) capture -> reverts to pure RV-only pacing (QS in V1, tall R in I, wide QRS 178 ms) despite fake "99% BiV" counter!',
      '2': 'Isolated LV-only capture would show an EVEN STRONGER RBBB pattern (tall R in V1 + deeply negative QS in lead I), the exact opposite of what is seen today.',
      '3': 'A 178 ms paced QRS is RV-only pacing, not normal intrinsic narrow rhythm.',
      '4': 'Pseudofusion looks like the patient’s narrow/intrinsic QRS, not a 178 ms RV-apical LBBB pattern.',
    },
    pathophysiology:
      'Epicardial coronary sinus LV lead stimulation creates a left-to-right vector (positive V1, negative I); if the CS lead dislodges or exceeds capture threshold, unopposed RV apical pacing produces a right-to-left vector (negative V1, positive I) and acute dyssynchronous heart failure.',
    clinicalManagementImplications:
      'Interrogate the CRT-D immediately: test LV capture threshold across all quadripolar vectors (electronic repositioning often restores LV capture non-invasively!), check chest radiograph for CS lead dislodgement, and revise lead if all vectors fail.',
    examinationPearl:
      'CRT 12-Lead ECG Check (Lead I & V1): Good BiV Capture = **Negative Lead I + Positive R in V1** (narrower QRS)! Suddenly switches to **Positive Lead I + Negative QS in V1** (wider QRS) = **LOSS OF LV CAPTURE** (even if device says "99% BiV"!) -> Interrogate & reprogramme quadripolar LV vector!',
    commonExaminationTrap:
      'Trusting a device print-out stating "99% biventricular pacing" without inspecting Leads I and V1 on the actual 12-lead ECG!',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2021-pacing-crt', section: 'ECG verification of effective biventricular capture and CRT non-response troubleshooting' }],
    structuredOverrides: {
      qrsMorphology: 'Shift from (+V1, −I, 124 ms) to (−V1, +I, 178 ms) proves acute loss of LV lead capture (RV-only pacing).',
      nextManagementStep: 'Interrogate CRT-D, test quadripolar LV vectors/capture thresholds, obtain CXR to check CS lead position.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-140',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'Cabrera Sign & Chapman Sign — Historical vs Contemporary Signs of Prior Myocardial Infarction in Chronic LBBB',
    scenarioBody:
      'A 72-year-old man with chronic complete LBBB (linked ECG_012) undergoes a routine clinic ECG. You note a distinct >=40 ms sharp notching on the **ASCENDING limb of the S wave in leads V3 and V4** (Cabrera sign) and a distinct >=40 ms notching on the **ASCENDING limb of the R wave in leads I, aVL, and V6** (Chapman sign). What underlying structural pathology do Cabrera and Chapman signs specifically suggest in the presence of chronic LBBB?',
    patientDemographics: '72-year-old male with chronic LBBB showing Cabrera and Chapman notches',
    medicalHistory: 'Hypertension, hyperlipidaemia, ex-smoker; suspected prior silent myocardial infarction.',
    clinicalExamination: 'BP 134/78 mmHg, HR 66 bpm regular.',
    investigations: [
      { parameter: 'LBBB QRS notching', siValue: '45 ms notch on upslope of S in V3–V4 (Cabrera) and upslope of R in I/aVL/V6 (Chapman)', flag: 'High' },
    ],
    options: [
      'Acute hyperkalaemia',
      'Right ventricular outflow tract tachycardia',
      'Prior (chronic) **anteroseptal / anterior myocardial infarction** (scar) concealed beneath complete LBBB — high specificity (~85–90%) though low sensitivity (~25–45%)!',
      'Acute pericarditis Stage 1',
      'Congenital ostium secundum ASD',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'In uncomplicated LBBB, septal activation reverses (right-to-left), erasing normal septal Q waves in I/aVL/V5–V6 and creating deep QS complexes in V1–V3 that mask prior MI. Two classic high-specificity ECG clues to **PRIOR (chronic) MI in LBBB** are: (1) **Cabrera sign**: >=40–50 ms notching on the **ascending limb of the S wave** in V3–V4; (2) **Chapman sign**: >=40–50 ms notching on the **ascending limb of the R wave** in I, aVL, or V6 (plus abnormal Q waves in I, aVL, V5, or V6!). Note: Cabrera/Chapman indicate **PRIOR/OLD** scar (not acute OMI, which uses Sgarbossa/Smith-modified criteria!).',
    incorrectOptionExplanations: {
      '0': 'Hyperkalaemia produces diffuse QRS widening and peaked T waves, not Cabrera/Chapman ascending-limb notches.',
      '1': 'RVOT VT is a wide-complex tachycardia, not sinus LBBB.',
      '2': 'Correct: Cabrera sign (S-wave upslope notch in V3–V4) and Chapman sign (R-wave upslope notch in I/aVL/V6) indicate PRIOR myocardial infarction in chronic LBBB (high specificity, low sensitivity).',
      '3': 'Pericarditis alters ST and PR segments, not chronic QRS notches.',
      '4': 'Ostium secundum ASD produces incomplete RBBB + right axis + inferior crochetage notch (not LBBB Cabrera/Chapman).',
    },
    pathophysiology:
      'Transmural anteroseptal/lateral fibrotic scar interrupts the normally smooth right-to-left LBBB depolarisation wavefront, carving discrete >=40 ms notches into the ascending S limb (V3–V4) or ascending R limb (I/aVL/V6).',
    clinicalManagementImplications:
      'Perform echocardiography (and CMR LGE if indicated) to confirm regional wall motion abnormality/scar, assess LVEF, and initiate aggressive secondary cardiovascular prevention.',
    examinationPearl:
      'MI in LBBB Split: **ACUTE MI** = Sgarbossa / Smith-Modified Sgarbossa (ST segments!). **OLD/PRIOR MI** = **Cabrera** (notch on UPstroke of S in V3–V4), **Chapman** (notch on UPstroke of R in I/aVL/V6), or Q wave in I/aVL/V5/V6!',
    commonExaminationTrap:
      'Confusing Cabrera/Chapman signs (chronic/prior MI scar) with Sgarbossa criteria (acute coronary occlusion!).',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2024-ccs', section: 'ECG clues to prior myocardial infarction in LBBB' }],
    structuredOverrides: {
      qrsMorphology: 'Cabrera (V3–V4 S-upslope notch) and Chapman (I/aVL/V6 R-upslope notch) signs indicate prior MI scar in LBBB.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-141',
    caseKey: 'ECG_012',
    ecgDomain: 'management',
    title: 'CRT + AV Node Ablation ("Pace and Abulate") in Persistent AF with HFrEF & Suboptimal BiV Pacing (<90%)',
    scenarioBody:
      'A 71-year-old man with HFrEF (LVEF 28%, NYHA III), complete LBBB (linked ECG_012), and **permanent atrial fibrillation** received a CRT-D 9 months ago. Despite maximal bisoprolol and digoxin, his device interrogation reveals only **78% biventricular pacing** (with frequent rapid intrinsically conducted AF fusion/pseudofusion beats at 95–115 bpm) and persistent NYHA III symptoms without LVEF improvement. According to the **2021 ESC Pacing & CRT Guidelines** (and APAF-CRT trial), what is the Class IIa/I definitive intervention to achieve near-100% biventricular capture?',
    patientDemographics: '71-year-old male with permanent AF, CRT-D, LVEF 28%, and only 78% BiV pacing',
    medicalHistory: 'Permanent AF + HFrEF (LVEF 28%) + CRT-D; failed medical rate control (BiV pacing only 78%).',
    clinicalExamination: 'HR 98 bpm irregular, mild ankle oedema, NYHA III.',
    investigations: [
      { parameter: 'CRT-D interrogation', siValue: 'BiV pacing burden 78% (target >=95–98%) due to conducted AF beats', flag: 'Critical' },
    ],
    options: [
      'Accept 78% BiV pacing as fully therapeutic — CRT benefit requires only >50% BiV pacing',
      'Switch the CRT-D to VVI 40 bpm backup pacing only',
      '**AV junction (AV node) catheter ablation** — guarantees 100% true biventricular pacing capture, eliminates irregular fusion beats, and is **Class IIa** recommended in ESC 2021 for incomplete BiV pacing (<90–95%) in permanent AF patients with CRT (and **APAF-CRT** demonstrated a major mortality reduction with AV node ablation + CRT in severely symptomatic permanent AF + HF!)',
      'Initiate oral flecainide 150 mg twice daily in permanent AF with LVEF 28%',
      'Explant the CRT-D completely because CRT does not work in atrial fibrillation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Effective CRT requires **>=95–98% true biventricular capture**! At 78% BiV pacing, intrinsic conducted AF beats constantly interrupt resynchronisation, abolishing CRT mortality/remodelling benefit. When rate-control drugs fail to maintain >=90–95% BiV pacing in permanent AF, **AV junction (AV node) catheter ablation** is **Class IIa** recommended in the 2021 ESC Pacing & CRT Guidelines — achieving immediate 100% pure BiV capture, regularising ventricular rate, and improving survival and HF hospitalisation (powerfully reinforced by the **APAF-CRT** randomised trial!).',
    incorrectOptionExplanations: {
      '0': 'CRT mortality benefit drops steeply whenever BiV pacing falls below ~92–95%; 78% is grossly inadequate.',
      '1': 'VVI 40 bpm removes CRT resynchronisation entirely and causes severe HF deterioration.',
      '2': 'Correct: AV node ablation achieves 100% pure BiV capture (Class IIa ESC 2021; APAF-CRT mortality benefit!).',
      '3': 'Flecainide is Class III Harm in both HFrEF (LVEF 28%) AND permanent AF.',
      '4': 'CRT works excellently in permanent AF ONCE near-100% BiV capture is secured via rate control or AV node ablation.',
    },
    pathophysiology:
      'Rapid irregular intrinsic AV nodal conduction during AF competes with biventricular stimulation, creating pseudofusion/fusion beats that fail to resynchronise the LV; AV node ablation eliminates competing intrinsic impulses completely.',
    clinicalManagementImplications:
      'Check BiV pacing percentage (and confirm true capture on 12-lead ECG!) at every CRT clinic visit; if <90–95% in permanent AF despite maximally tolerated rate control, perform AV junction ablation (and keep pacemaker lower rate at 80–90 bpm for the first 4–6 weeks post-AVN ablation to prevent sudden post-ablation bradycardia-induced torsades/VF!).',
    examinationPearl:
      'CRT in Permanent AF requires **>=95–98% BiV pacing**! If BiV% <90–95% despite drugs -> **AV Node Ablation** (ESC 2021 Class IIa / APAF-CRT mortality win)! Bonus pearl: programme pacing rate **80–90 bpm** for the first 1–2 months after AVN ablation to prevent sudden post-ablation VF!',
    commonExaminationTrap:
      'Accepting 75–85% BiV pacing in a CRT patient with permanent AF or forgetting to raise the initial pacing base rate (80–90 bpm) immediately after AV node ablation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'AV junction ablation for incomplete BiV pacing (<90–95%) in AF patients with CRT' },
      { id: 'esc-2024-af', section: 'Pace-and-ablate (APAF-CRT) strategy in HF and permanent AF' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Perform AV junction catheter ablation to guarantee 100% pure biventricular pacing capture (Class IIa ESC 2021).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-142',
    caseKey: 'ECG_012',
    ecgDomain: 'measurement',
    title: 'QTc Interval Measurement in Complete LBBB — Applying the Bogossian / Rautaharju QRS-Adjustment Formula',
    scenarioBody:
      'A 67-year-old woman with chronic complete LBBB (QRS duration **160 ms**, linked ECG_012) is being evaluated for sotalol or antipsychotic safety. Her automated ECG readout flags a "critical prolonged QTcB of **524 ms**" (raw measured QT = 500 ms, HR 66 bpm, RR = 910 ms -> raw Fridericia QTcF = 516 ms). Why does standard unadjusted QTc OVERESTIMATE true repolarisation duration in complete LBBB, and what is her **Bogossian-adjusted true JT/QTc**?',
    patientDemographics: '67-year-old female with chronic complete LBBB (QRS 160 ms) and automated QTc 524 ms',
    medicalHistory: 'Chronic complete LBBB (QRS 160 ms); no syncope or congenital LQTS.',
    clinicalExamination: 'BP 128/76 mmHg, HR 66 bpm regular.',
    investigations: [
      { parameter: 'Raw QT / QRS / RR', siValue: 'QT 500 ms / QRS 160 ms / RR 910 ms (QTcF unadjusted = 516 ms)', flag: 'High' },
    ],
    options: [
      'Complete LBBB artificially adds ~50% of the widened QRS duration directly into the total QT interval (depolarisation delay, NOT prolonged repolarisation!); applying the validated **Bogossian formula [QT_modified = QT − 0.485 × QRS = 500 − 78 = 422 ms -> QTcF_modified = 435 ms]** (or measuring the **JT interval = QT − QRS = 340 ms**) proves her true ventricular repolarisation is **NORMAL**!',
      'Raw automated QTc of 524 ms proves life-threatening acquired Long QT Syndrome regardless of QRS duration',
      'In complete LBBB, you must ADD 50% of the QRS duration to the measured QT interval',
      'Repolarisation duration cannot be assessed in any patient with QRS >120 ms',
      'Only lead V1 should be used to measure QTc in complete LBBB',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Because the QT interval encompasses **BOTH depolarisation (QRS) AND repolarisation (JT)**, a wide LBBB QRS (160 ms) automatically inflates the measured QT by ~60–80 ms even when actual repolarisation (action potential duration) is completely normal! Validated clinical formulas correct for this: (1) **Bogossian formula** (widely endorsed for LBBB/RV pacing): **QT_m = QT_measured − (0.485 × QRS)** -> here 500 − (0.485 × 160) = **422 ms**, giving **QTcF_m = 435 ms** (completely normal!), OR (2) **JT interval = QT − QRS** (340 ms; normal JTc <360–370 ms)!',
    incorrectOptionExplanations: {
      '0': 'Correct: wide LBBB inflates total QT via depolarisation widening; Bogossian adjustment (QT − 0.485×QRS = 422 ms -> QTcF_m 435 ms) confirms completely normal repolarisation!',
      '1': 'Treating unadjusted 524 ms in a 160 ms LBBB as "critical long QT" leads to unwarranted discontinuation of vital medications.',
      '2': 'You SUBTRACT (not add) ~48.5% of the QRS duration (or subtract [QRS − 100 ms]).',
      '3': 'Bogossian QT modification and JT/JTc intervals are specifically validated to assess repolarisation accurately in LBBB and RV-paced rhythms.',
      '4': 'Measure in the lead with the clearest T-wave end (typically II or V5/V6), not exclusively V1.',
    },
    pathophysiology:
      'QT = QRS (depolarisation) + JT (repolarisation). Complete LBBB lengthens QRS by ~60–80 ms without proportionally prolonging cellular action potential duration, falsely elevating raw QTc unless QRS-corrected.',
    clinicalManagementImplications:
      'Always apply the **Bogossian formula (QT − ~0.5 × QRS)** or **JTc** before withholding necessary oncology, psychiatric, or cardiac medications based on a scary automated QTc printout in LBBB or RV-paced patients!',
    examinationPearl:
      'Wide QRS (LBBB / RV-Paced) QTc Trap: Automated QTc is FALSELY HIGH! Use **Bogossian Rule**: **Modified QT = Measured QT − (0.5 × QRS)**, then correct for heart rate (or check **JT = QT − QRS**, normal JTc <360–370 ms)!',
    commonExaminationTrap:
      'Cancelling essential cancer therapy or psychiatric medications because an automated ECG header reads "QTc 524 ms" in a patient with a 160 ms LBBB or RV-paced rhythm!',
    difficulty: 'Specialist',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', section: 'QTc correction in wide QRS / LBBB (Bogossian and JT interval)' },
      { id: 'esc-2022-va-scd', section: 'QT interval measurement in intraventricular conduction delay' },
    ],
    structuredOverrides: {
      qtAndQtc: 'Raw QT 500 ms inflated by 160 ms LBBB; Bogossian QT_m = 422 ms (QTcF_m = 435 ms = normal repolarisation).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-143',
    caseKey: 'ECG_012',
    ecgDomain: 'diagnosis',
    title: 'Painful LBBB Syndrome — Exercise-Induced Rate-Dependent LBBB Mimicking Acute Coronary Ischaemia',
    scenarioBody:
      'A 53-year-old woman with normal resting narrow-QRS ECG and completely normal coronary arteries on invasive angiography develops sudden sharp substernal chest pain EVERY TIME her heart rate crosses **104 bpm** on exercise stress testing. Simultaneously at 104 bpm, her ECG switches abruptly from narrow QRS into **complete LBBB** (compare linked ECG_012) with an **inferior QRS axis** and a low S/T amplitude ratio (<1.8); the instant her heart rate falls below 96 bpm in recovery and LBBB disappears, her chest pain vanishes completely! What distinct clinical syndrome is this?',
    patientDemographics: '53-year-old female with rate-dependent LBBB and reproducible angina despite normal coronaries',
    medicalHistory: 'Normal invasive coronary angiogram, normal LVEF 62%, normal CMR without scar.',
    clinicalExamination: 'Pain starts strictly at onset of LBBB (HR 104 bpm) and resolves instantly upon QRS narrowing (HR 96 bpm).',
    investigations: [
      { parameter: 'Exercise ECG correlation', siValue: 'Exact temporal coincidence of pain onset/offset with rate-dependent LBBB; normal coronaries', flag: 'High' },
    ],
    options: [
      'Variant Prinzmetal coronary vasospasm requiring high-dose nitrates',
      'Acute aortic dissection',
      '**Painful Left Bundle Branch Block Syndrome** — a benign non-ischaemic dyssynchrony-mediated pain syndrome occurring in structurally normal hearts with normal coronaries, treated with graded aerobic conditioning (to raise the LBBB rate threshold), ivabradine/beta-blockers, or **His-bundle / Left Bundle Branch Area Pacing (LBBAP)** in refractory disabling cases!',
      'Microvascular coronary occlusion requiring emergency LAD stenting',
      'Primary pulmonary hypertension',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      '**Painful LBBB Syndrome** is a classic specialist board diagnosis: reproducible chest pain occurring at the **exact instant** rate-dependent LBBB develops (and vanishing the instant narrow QRS returns!) in a patient with **unobstructed coronary arteries**, **normal LVEF**, and often an **inferior QRS axis** and **low S/T ratio (<1.8)** during LBBB. Management focuses on reassurance, aerobic exercise training (raises the LBBB onset HR), rate-limiting agents (beta-blocker/ivabradine), or **conduction system pacing (His/LBBAP)** in severely disabling refractory cases!',
    incorrectOptionExplanations: {
      '0': 'Vasospasm produces transient ST elevation at rest (often early morning), not exact beat-to-beat coincidence with rate-dependent LBBB onset/offset at 104 bpm.',
      '1': 'Aortic dissection is acute and catastrophic, not reproducible benign exercise LBBB.',
      '2': 'Correct: Painful LBBB Syndrome (dyssynchrony-mediated visceral chest pain with normal coronaries -> reassurance, conditioning, rate control, or His/LBBAP if disabling).',
      '3': 'Coronary arteries are angiographically unobstructed; stenting is contraindicated.',
      '4': 'Normal echo/LVEF with rate-dependent LBBB pain does not reflect PH.',
    },
    pathophysiology:
      'Abrupt onset of interventricular mechanical dyssynchrony upon left bundle phase-3 block generates abnormal myocardial mechanoreceptor/nociceptor firing perceived as visceral chest pain without myocardial ischaemia.',
    clinicalManagementImplications:
      'Exclude obstructive CAD once (angiography/CCTA), reassure the patient regarding benign prognosis, use graded aerobic training / beta-blocker / ivabradine, and consider physiological conduction system pacing (LBBAP) if quality of life remains severely impaired.',
    examinationPearl:
      'Chest pain starting on the EXACT BEAT rate-dependent LBBB turns ON and stopping on the EXACT BEAT LBBB turns OFF + Normal Coronaries + Normal LVEF = **Painful LBBB Syndrome** (reassurance, conditioning, or LBBAP if disabling)!',
    commonExaminationTrap:
      'Subjecting a patient with classic Painful LBBB Syndrome to repeated negative coronary angiograms or inappropriate nitrates.',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'International / General',
    guidelineIds: [
      { id: 'esc-2024-ccs', section: 'Non-ischaemic chest pain differentials (rate-dependent LBBB)' },
      { id: 'hrs-2023-physiologic-pacing', section: 'Conduction system pacing in painful LBBB syndrome' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Exact beat-to-beat correlation of chest pain with rate-dependent LBBB and unobstructed coronaries = Painful LBBB Syndrome.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-144',
    caseKey: 'ECG_012',
    ecgDomain: 'management',
    title: 'Isolated Asymptomatic New LBBB in an Adult — Essential Structural Heart Disease Evaluation',
    scenarioBody:
      'A 61-year-old asymptomatic man with mild hypertension attends a routine health check and is found to have a **NEW isolated complete LBBB** (QRS 144 ms, linked ECG_012; previous ECG 3 years ago was narrow). He has NO chest pain, NO syncope, NO dyspnoea, and normal blood pressure (130/78 mmHg). What is the single most appropriate initial diagnostic workup?',
    patientDemographics: '61-year-old asymptomatic male with incidental newly discovered complete LBBB',
    medicalHistory: 'Hypertension; completely asymptomatic; normal ECG 3 years ago.',
    clinicalExamination: 'BP 130/78 mmHg, HR 68 bpm regular, paradoxically split S2, no murmurs or oedema.',
    investigations: [
      { parameter: 'Resting ECG', siValue: 'New isolated complete LBBB (QRS 144 ms), PR 166 ms', flag: 'High' },
    ],
    options: [
      'Activate the emergency STEMI primary PCI catheterisation laboratory immediately',
      'Implant a prophylactic permanent dual-chamber pacemaker today',
      'Perform a **transthoracic echocardiogram** (Class I — mandatory in ALL newly detected LBBB to evaluate LVEF, cardiomyopathy, aortic stenosis, and structural heart disease!) and consider non-invasive CAD/CMR evaluation if clinically indicated; do NOT implant a pacemaker for isolated asymptomatic LBBB',
      'Order an exercise treadmill ECG to screen for silent coronary disease',
      'No cardiac imaging is ever required for newly discovered LBBB',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Unlike isolated RBBB (which is often benign in healthy individuals), newly detected **complete LBBB** has a strong association with underlying structural heart disease (cardiomyopathy, ischaemic heart disease, severe aortic stenosis, hypertensive LVH, infiltrative disease). Therefore, **transthoracic echocardiography is Class I recommended** in ALL patients with newly detected LBBB (2018 ACC/AHA/HRS & 2021 ESC Pacing Guidelines)! Conversely, asymptomatic isolated LBBB with 1:1 AV conduction is **Class III (NOT recommended)** for permanent pacing, and asymptomatic new LBBB is NOT a STEMI emergency.',
    incorrectOptionExplanations: {
      '0': 'Asymptomatic incidental new LBBB is NOT a STEMI equivalent — emergency cath-lab activation is strictly reserved for acute ischaemic symptoms + clinical/Sgarbossa suspicion of occlusion MI.',
      '1': 'Permanent pacing is Class III (Not Recommended) in asymptomatic isolated LBBB with normal 1:1 AV conduction.',
      '2': 'Correct: Class I transthoracic echocardiography to assess LVEF and structural heart disease; NO routine pacemaker!',
      '3': 'Exercise ECG is uninterpretable (Class III) in complete LBBB.',
      '4': 'Newly discovered LBBB MUST ALWAYS receive echocardiography (Class I) to exclude silent HFrEF, cardiomyopathy, or valvular disease.',
    },
    pathophysiology:
      'The left bundle branch fans out broadly across the left septum and LV myocardium, so complete disruption usually signifies diffuse myocardial, fibrotic, valvular, or ischaemic pathology rather than an isolated focal defect.',
    clinicalManagementImplications:
      'Always order a Class I transthoracic echocardiogram for every newly discovered LBBB (and note paradoxical splitting of S2 on auscultation due to delayed aortic valve closure!).',
    examinationPearl:
      'New Asymptomatic LBBB Checklist: (1) Transthoracic Echocardiogram = **Class I** (exclude HFrEF/AS/DCM!), (2) Permanent Pacemaker = **Class III** (never pace isolated asymptomatic LBBB!), (3) Emergency PCI = **NO** (only if acute ischaemic symptoms/Sgarbossa!), (4) Auscultation pearl = **Paradoxical splitting of S2**!',
    commonExaminationTrap:
      'Failing to order an echocardiogram for incidental LBBB, or conversely sending an asymptomatic clinic patient to the emergency cath lab solely because the LBBB is "new".',
    difficulty: 'Foundation',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Class I transthoracic echocardiography for newly detected LBBB' },
      { id: 'esc-2021-pacing-crt', section: 'Class III against pacing in asymptomatic isolated BBB' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Perform Class I transthoracic echocardiogram; do not implant a pacemaker or activate emergency PCI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-145',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'Bifascicular Block (CRBBB + LAFB) & Unexplained Syncope — ESC 2021 EP Study (HV >=70 ms) vs ILR Algorithm',
    scenarioBody:
      'A 73-year-old man with **bifascicular block (complete RBBB + left anterior fascicular block, axis −60°; linked ECG_013)** and preserved LVEF (58%) presents after a sudden unheralded syncopal episode with facial laceration. Inpatient 48-hour telemetry shows persistent 1:1 sinus rhythm with bifascicular block and NO recorded pauses or arrhythmias. According to the **2021 ESC Pacing & Syncope Guidelines**, what is the Class I / Class IIa structured diagnostic pathway?',
    patientDemographics: '73-year-old male with bifascicular block (CRBBB + LAFB), LVEF 58%, and injurious syncope',
    medicalHistory: 'Sudden unheralded syncope with facial injury; baseline CRBBB + LAFB; normal LVEF 58%.',
    clinicalExamination: 'BP 132/76 mmHg, HR 66 bpm regular, no orthostatic drop, no aortic stenosis murmur.',
    investigations: [
      { parameter: 'ECG & 48 h telemetry', siValue: 'CRBBB + LAFB (QRS 138 ms, axis −60°); no pauses captured on 48 h telemetry', flag: 'High' },
    ],
    options: [
      'Reassure and discharge without follow-up because 48-hour telemetry was normal',
      'Perform an **electrophysiology study (EPS) first** (Class I/IIa): if **HV interval >=70 ms** OR pacing-induced second-/third-degree infra-Hisian block occurs -> implant **Class I permanent pacemaker**; if EPS is negative -> implant an **implantable loop recorder (ILR)** (Class I), OR in elderly frail patients with recurrent high-risk syncope consider empiric pacing (Class IIb)!',
      'Implant a primary-prevention ICD immediately despite LVEF 58% and no VT',
      'Initiate oral metoprolol to prevent syncope',
      'Perform tilt-table testing as the sole definitive investigation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Unexplained syncope in a patient with **bifascicular block** (CRBBB + LAFB, CRBBB + LPFB, or LBBB) is a premier ESC Pacing/Syncope board algorithm! Because two of the three fascicles are ALREADY blocked, the entire ventricular conduction depends on one remaining fascicle (risking sudden intermittent complete heart block). Per **2021 ESC Pacing Guidelines**: (1) If LVEF <=35% -> ICD/CRT-D directly; (2) If LVEF >35% -> perform **EP study (Class IIa/I)**: **HV >=70 ms** OR infra-Hisian block on incremental atrial pacing/ajmaline -> **Class I Permanent Pacemaker!** (3) If EPS is negative -> **Implantable Loop Recorder (ILR, Class I)**! (Note: empiric pacemaker in elderly/frail high-risk syncope with BBB is Class IIb!)',
    incorrectOptionExplanations: {
      '0': 'Normal 48-hour telemetry NEVER excludes paroxysmal complete AV block in bifascicular block + injurious syncope.',
      '1': 'Correct: ESC 2021 Syncope + BBB pathway -> EPS (HV >=70 ms or infra-Hisian block = Class I pacemaker) -> if negative, Class I ILR (or Class IIb empiric pacemaker in selected elderly/frail)!',
      '2': 'LVEF is 58% with no cardiomyopathy/VT; ICD is not indicated.',
      '3': 'Beta-blockers worsen AV conduction and can precipitate fatal complete AV block in bifascicular block!',
      '4': 'Tilt testing has low specificity and must never replace EPS/ILR evaluation in high-risk bifascicular block syncope.',
    },
    pathophysiology:
      'With complete RBBB + LAFB, the single remaining left posterior fascicle maintains 1:1 conduction; an HV interval >=70 ms proves severe diffuse His-Purkinje fibrosis predicting imminent paroxysmal complete heart block.',
    clinicalManagementImplications:
      'Exclude severe aortic stenosis and LV systolic dysfunction (LVEF <=35%) by echo first, then execute the ESC 2021 EPS (HV >=70 ms -> Class I pacemaker) -> ILR pathway.',
    examinationPearl:
      'Syncope + Bifascicular Block (LVEF >35%) — ESC 2021 Algorithm: **EP Study** -> **HV >=70 ms** (or infra-Hisian pacing block) = **Class I Permanent Pacemaker**! Negative EPS -> **Class I ILR**! (Remember: **Asymptomatic** bifascicular block = **Class III** — DO NOT pace!)',
    commonExaminationTrap:
      'Using an outdated HV threshold of >=100 ms (ESC 2021 cutoff is **HV >=70 ms**!) OR pacing an *asymptomatic* bifascicular block patient (Class III!).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Syncope and bifascicular block — EPS (HV >=70 ms) and ILR algorithm' },
      { id: 'esc-2018-syncope', section: 'Management of unexplained syncope with bundle branch block' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Perform EP study (HV >=70 ms -> Class I pacemaker); if negative, implant Class I ILR.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-146',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'Alternating Bundle Branch Block (Alternating RBBB & LBBB) — Immediate Class I Pacing Even When Asymptomatic',
    scenarioBody:
      'A 76-year-old man with known baseline bifascicular block (CRBBB + LAFB; linked ECG_013) is admitted for an elective hernia repair. On routine preoperative telemetry, you observe completely ASYMPTOMATIC **beat-to-beat alternating bundle branch block**: 5 consecutive beats conduct with complete RBBB (QRS 144 ms, rsR′ in V1), then the next 5 beats conduct with complete LBBB (QRS 152 ms, deep QS in V1), alternating repeatedly with 1:1 AV conduction. He has NEVER fainted. According to the 2021 ESC Pacing and 2018 ACC/AHA/HRS Bradycardia Guidelines, what is the mandatory action?',
    patientDemographics: '76-year-old asymptomatic male with documented alternating RBBB and LBBB',
    medicalHistory: 'Elective hernia repair; completely asymptomatic; documented alternating RBBB and LBBB.',
    clinicalExamination: 'BP 134/78 mmHg, HR 64 bpm regular, asymptomatic.',
    investigations: [
      { parameter: 'Telemetry rhythm strip', siValue: 'Documented alternating complete RBBB and complete LBBB (1:1 conduction)', flag: 'Critical' },
    ],
    options: [
      'Reassure and proceed with hernia surgery because he is completely asymptomatic with 1:1 AV conduction',
      'Wait for syncope or documented third-degree AV block before considering a pacemaker',
      'Start oral digoxin to stabilise bundle branch refractoriness',
      '**Class I indication for IMMEDIATE permanent pacemaker implantation EVEN IN THE COMPLETE ABSENCE OF SYMPTOMS** — alternating bundle branch block proves severe unstable disease of BOTH main bundle branches (trifascicular failure) with an extremely high imminent rate of progression to sudden complete AV block and asystole!',
      'Discharge with a 14-day outpatient Holter patch',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Memorise this high-stakes **Class I** board exception! While isolated asymptomatic RBBB, LBBB, or bifascicular block (CRBBB + LAFB) are all **Class III** (DO NOT pace), **ALTERNATING BUNDLE BRANCH BLOCK** (documented switching between RBBB and LBBB — or RBBB switching between LAFB and LPFB!) proves severe critical conduction instability across **ALL THREE FASCICLES**! Progression to sudden complete AV block / Stokes-Adams cardiac arrest is imminent, earning a **Class I recommendation for permanent pacemaker implantation EVEN IF 100% ASYMPTOMATIC** in BOTH ESC 2021 and ACC/AHA/HRS 2018!',
    incorrectOptionExplanations: {
      '0': 'Proceeding to surgery without pacing risks fatal intraoperative complete heart block/asystole!',
      '1': 'Waiting for syncope in alternating BBB is dangerous because the first clinical event can be sudden asystolic death.',
      '2': 'Digoxin has no stabilising effect on diseased His-Purkinje bundle branches.',
      '3': 'Correct: alternating BBB is a **Class I** permanent pacemaker indication **regardless of symptoms** in both ESC 2021 and ACC/AHA/HRS 2018!',
      '4': 'Discharge with an outpatient patch risks sudden out-of-hospital asystole.',
    },
    pathophysiology:
      'Intermittent failure of BOTH the right bundle and the left bundle proves bilateral infranodal His-Purkinje degeneration hanging by a thread; synchronous failure of both bundles causes abrupt ventricular standstill without reliable escape.',
    clinicalManagementImplications:
      'Postpone elective hernia surgery, keep on continuous telemetry with backup pacing pads, and implant a Class I permanent pacemaker promptly!',
    examinationPearl:
      'Asymptomatic Conduction Pacing Split (ESC 2021 & ACC/AHA 2018): Asymptomatic 1st-deg / RBBB / LBBB / Bifascicular Block = **Class III (NO PACE)**! Asymptomatic **Alternating BBB** (or Mobitz II / 3rd-deg / High-grade AV block) = **Class I (PACE IMMEDIATELY EVEN IF ASYMPTOMATIC)**!',
    commonExaminationTrap:
      'Applying the "no symptoms = no pacemaker" rule to alternating bundle branch block or asymptomatic Mobitz Type II block!',
    difficulty: 'Foundation',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2021-pacing-crt', section: 'Class I permanent pacing for alternating bundle branch block regardless of symptoms' },
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Alternating bundle branch block (Class I)' },
    ],
    structuredOverrides: {
      rhythm: 'Alternating complete RBBB and complete LBBB = critical bilateral infranodal failure.',
      nextManagementStep: 'Defer elective surgery and implant Class I permanent pacemaker immediately (even if asymptomatic).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-147',
    caseKey: 'ECG_013',
    ecgDomain: 'measurement',
    title: 'Precision Terminology — Why "Trifascicular Block" Is Frequently Misused for RBBB + LAFB + First-Degree AV Block',
    scenarioBody:
      'A 72-year-old asymptomatic man has a resting 12-lead ECG showing **complete RBBB + left anterior fascicular block (axis −60°; linked ECG_013) + first-degree AV block (PR 226 ms)** with 1:1 AV conduction. A junior colleague writes "Complete trifascicular block — needs urgent pacemaker today." Why is this terminology technically imprecise and why is urgent pacing NOT automatically indicated in this asymptomatic patient?',
    patientDemographics: '72-year-old asymptomatic male with CRBBB + LAFB + PR 226 ms',
    medicalHistory: 'Hypertension, completely asymptomatic (zero syncope/presyncope); normal LVEF 60%.',
    clinicalExamination: 'BP 132/76 mmHg, HR 64 bpm regular.',
    investigations: [
      { parameter: 'ECG conduction triad', siValue: 'CRBBB + LAFB + PR 226 ms (1:1 conduction, asymptomatic)', flag: 'High' },
    ],
    options: [
      'CRBBB + LAFB + PR 226 ms ALWAYS guarantees complete block of all three fascicles and mandates emergency pacing today',
      'True complete trifascicular block would produce **complete third-degree AV block** (zero conducted beats!); in CRBBB + LAFB + first-degree AV block with 1:1 conduction, the PR prolongation is most often located in the **AV node (prolonged AH)** rather than the third fascicle (HV) — therefore, AHA/ACC/HRS discourages calling it "trifascicular block" (preferring "bifascicular block + first-degree AV block"), and in an **asymptomatic** patient permanent pacing is **Class III (NOT indicated)**!',
      'First-degree AV block proves the right bundle branch is actually intact',
      'CRBBB + LAFB + PR 226 ms requires immediate catheter ablation of the left posterior fascicle',
      'Prophylactic pacing is Class I for every adult over age 70 with PR >200 ms and RBBB',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'One of the favourite cardiology fellowship exam nuances! Calling **RBBB + LAFB + 1st-degree AV block** "trifascicular block" is technically a misnomer discouraged by AHA/ACC/HRS standardisation guidelines because: (1) If all three fascicles were truly blocked, the patient would be in **complete (3rd-degree) AV block**, NOT 1:1 conduction! (2) You CANNOT prove on a surface ECG whether PR 226 ms represents slow conduction in the third fascicle (prolonged HV) vs simple benign **AV nodal delay (prolonged AH)**! Crucially, in an **ASYMPTOMATIC** patient with bifascicular block + first-degree AV block, progression to complete AV block is low (~1–2%/year) and permanent pacing is **Class III (NOT recommended)**!',
    incorrectOptionExplanations: {
      '0': '1:1 conduction proves the third fascicle is STILL conducting, and asymptomatic bifascicular block + 1st-degree AV block is Class III against pacing.',
      '1': 'Correct: prefer "bifascicular block + first-degree AV block" (PR delay is frequently AV nodal AH, not third-fascicle HV) -> asymptomatic = Class III against permanent pacing!',
      '2': 'The complete RBBB morphology clearly confirms right bundle block.',
      '3': 'Ablating the sole remaining left posterior fascicle would immediately cause fatal complete heart block!',
      '4': 'Asymptomatic bifascicular block + 1st-degree AV block has no Class I/IIa pacing indication.',
    },
    pathophysiology:
      'Surface PR interval = PA + AH (AV node) + HV (His-Purkinje). Prolongation of PR in bifascicular block frequently reflects benign AH delay in the AV node rather than critical HV delay in the remaining left posterior fascicle.',
    clinicalManagementImplications:
      'Use precise terminology ("bifascicular block [CRBBB + LAFB] with first-degree AV block"), avoid unnecessary pacing when completely asymptomatic, counsel on syncope red flags, and avoid unnecessary combinations of multiple AV-nodal blockers.',
    examinationPearl:
      '"Bifascicular Block + 1st-Degree AV Block" ≠ Automatic Pacemaker! Do NOT call it "trifascicular block" (true complete trifascicular block = Complete Heart Block!). Asymptomatic = **Class III (NO PACE)**; Syncope = **EPS (HV >=70 ms -> Class I Pace)**!',
    commonExaminationTrap:
      'Implanting an unnecessary pacemaker in an asymptomatic patient simply because the ECG computer printed "TRIFASCICULAR BLOCK".',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Asymptomatic bifascicular block with first-degree AV block (Class III against pacing)' },
      { id: 'esc-2021-pacing-crt', section: 'Bifascicular block terminology and pacing rules' },
    ],
    structuredOverrides: {
      finalInterpretation: 'Bifascicular block (CRBBB + LAFB) with first-degree AV block (avoid imprecise "trifascicular block" label); asymptomatic = Class III against pacing.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-148',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'RBBB + Left Posterior Fascicular Block (LPFB) — The Highest-Risk Bifascicular Block Variant',
    scenarioBody:
      'A 75-year-old man presents with presyncope and a resting 12-lead ECG showing complete RBBB (QRS 140 ms, rSR′ in V1, broad S in I and V6) paired with marked **RIGHT AXIS DEVIATION (+118°)**, rS complexes in leads I and aVL, and qR complexes in leads II, III, and aVF — with NO evidence of right ventricular hypertrophy, pulmonary embolism, COPD, or lateral myocardial infarction on echo/CXR (contrasting with CRBBB + LAFB in linked ECG_013). What is this rare bifascicular block combination and its clinical significance?',
    patientDemographics: '75-year-old male with CRBBB + marked right axis deviation (+118°) and presyncope',
    medicalHistory: 'Presyncope; normal RV size/pressure on echo, no COPD, no lateral MI.',
    clinicalExamination: 'BP 130/76 mmHg, HR 58 bpm regular.',
    investigations: [
      { parameter: 'ECG morphology & axis', siValue: 'CRBBB (140 ms) + RAD (+118°) + rS in I/aVL + qR in II/III/aVF', flag: 'Critical' },
    ],
    options: [
      'Normal physiological vertical heart axis associated with isolated complete RBBB',
      'Bifascicular block: **Complete RBBB + Left Posterior Fascicular Block (LPFB)** — because the left posterior fascicle is thick, short, and has a dual blood supply (LAD + PDA), LPFB is rare and signifies extensive severe structural/conduction disease carrying an **even higher risk of progression to complete AV block** than CRBBB + LAFB!',
      'Classic left anterior fascicular block (LAFB)',
      'Benign right-arm–left-arm electrode reversal',
      'Hyperkalaemia',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Isolated complete RBBB does **NOT** cause right axis deviation! When complete RBBB is accompanied by **right axis deviation (+90° to +180°, typically >+110°–120°)** with **rS in I/aVL** and **qR in II/III/aVF** — AFTER excluding RVH, COPD, PE, lateral MI, and vertical thin habitus — the diagnosis is **Complete RBBB + Left Posterior Fascicular Block (LPFB)**! Because the left posterior fascicle is broad, short, and enjoys a rich dual blood supply (LAD + RCA/PDA), damaging it implies severe widespread conduction/myocardial pathology and carries the highest progression rate to complete AV block among bifascicular blocks!',
    incorrectOptionExplanations: {
      '0': 'Isolated RBBB preserves a normal frontal QRS axis; marked RAD (+118°) with rS in I/aVL and qR in II/III/aVF signals LPFB (once RVH/PE/COPD/lateral MI are excluded).',
      '1': 'Correct: CRBBB + LPFB (diagnosis of exclusion after RVH/PE/COPD/lateral MI) — implies extensive disease and high progression risk to complete AV block!',
      '2': 'LAFB causes LEFT axis deviation (<−45°), not right axis deviation (+118°).',
      '3': 'RA–LA reversal inverts the P wave in lead I (absent here).',
      '4': 'Hyperkalaemia does not cause chronic CRBBB + LPFB bifascicular block.',
    },
    pathophysiology:
      'The left posterior fascicle is anatomically broad and dually perfused by LAD and PDA septal branches; its failure alongside the right bundle leaves only the fragile slender left anterior fascicle sustaining ventricular activation.',
    clinicalManagementImplications:
      'Always exclude RVH, PE, COPD, and prior lateral MI first (LPFB is a diagnosis of exclusion!), then perform prompt syncope/presyncope workup (echo + EPS [HV >=70 ms -> Class I pacemaker] / ILR).',
    examinationPearl:
      'LPFB = Diagnosis of EXCLUSION (rule out RVH, PE, COPD, Lateral MI first!): RAD >+90°–120° + rS in I/aVL + qR in II/III/aVF! CRBBB + LPFB is rarer and HIGHER RISK than CRBBB + LAFB because the posterior fascicle is thick with dual blood supply!',
    commonExaminationTrap:
      'Forgetting that isolated RBBB does NOT cause right axis deviation, or diagnosing LPFB before ruling out RVH/PE/COPD/lateral MI.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'acc-aha-hrs-2018-bradycardia', section: 'Diagnostic criteria for LPFB and bifascicular block (RBBB + LPFB)' },
      { id: 'esc-2021-pacing-crt', section: 'Risk stratification of bifascicular block with presyncope/syncope' },
    ],
    structuredOverrides: {
      cardiacAxis: 'Marked RAD (+118°) with rS in I/aVL + qR in II/III/aVF + CRBBB = RBBB + LPFB bifascicular block.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-149',
    caseKey: 'ECG_013',
    ecgDomain: 'diagnosis',
    title: 'New Bifascicular Block (RBBB + LAFB) in Acute Anterior Chest Pain — Proximal LAD Occlusion Marker',
    scenarioBody:
      'A 64-year-old man presents with 50 minutes of severe crushing chest pain, diaphoresis, and hypotension (BP 94/60 mmHg). His admission 12-lead ECG reveals **NEW complete RBBB + LAFB** (compare linked ECG_013) WITH **concordant 2.0 mm ST-segment elevation in V1–V3** (notice: in uncomplicated RBBB, V1–V3 should show discordant ST DEPRESSION and inverted T waves, NOT ST elevation!). What coronary lesion is virtually certain and what is the Class I action under the 2023 ESC ACS Guidelines?',
    patientDemographics: '64-year-old male with acute chest pain, shock, new RBBB + LAFB, and STE in V1–V3',
    medicalHistory: 'Smoker, hyperlipidaemia; normal narrow-QRS ECG 6 months ago.',
    clinicalExamination: 'BP 94/60 mmHg, HR 104 bpm, diaphoretic, bibasal crackles.',
    investigations: [
      { parameter: 'ECG V1–V3 ST segment in RBBB', siValue: 'New CRBBB + LAFB with concordant 2.0 mm ST elevation in V1–V3', flag: 'Critical' },
    ],
    options: [
      'Benign non-specific secondary ST elevation expected in every complete RBBB',
      'Isolated distal right coronary artery occlusion',
      'Acute **proximal LAD occlusion (proximal to the first septal perforator!)** — because the first septal perforator of the LAD supplies BOTH the right bundle branch AND the left anterior fascicle; new RBBB + LAFB + ischaemic chest pain (especially with concordant V1–V3 STE!) is an **ESC 2023 Class I STEMI-equivalent** carrying the HIGHEST mortality in STEMI -> activate immediate primary PCI!',
      'Acute benign viral pericarditis',
      'Wait 3 hours for serial hs-cTnT before activating the catheterisation lab',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A landmark teaching point explicitly highlighted in the **2023 ESC ACS Guidelines**: patients with **new RBBB** (especially **RBBB + LAFB**) and ongoing ischaemic symptoms have a **HIGHER mortality and larger infarct size than LBBB STEMI**! Anatomically, the **first septal perforator of the proximal LAD** supplies both the right bundle branch and the left anterior fascicle. Moreover, unlike LBBB, **RBBB does NOT obscure acute MI**: normal RBBB shows ST DEPRESSION + negative T in V1–V3, so ANY ST elevation (or even upright T/pseudonormalisation!) in V1–V3 in RBBB screams acute **proximal LAD STEMI** -> immediate primary PCI!',
    incorrectOptionExplanations: {
      '0': 'Normal RBBB shows ST DEPRESSION and T-wave inversion in V1–V3 — ST elevation in V1–V3 in RBBB is ALWAYS abnormal/ischaemic!',
      '1': 'Distal RCA supplies the inferior wall/AV node, not the right bundle + left anterior fascicle + anterior V1–V3.',
      '2': 'Correct: proximal LAD occlusion (before S1 septal perforator) causes new RBBB + LAFB + V1–V3 STE -> immediate Class I primary PCI!',
      '3': 'Regional V1–V3 STE + new RBBB + LAFB + cardiogenic shock is proximal LAD STEMI, never benign pericarditis.',
      '4': 'Waiting 3 hours for troponin in proximal LAD occlusion with shock is catastrophic.',
    },
    pathophysiology:
      'Occlusion of the proximal LAD upstream of the first septal perforator (S1) infarcts the anterior septum housing both the right bundle branch and left anterior fascicle, causing extensive anterior necrosis and high risk of sudden complete AV block and cardiogenic shock.',
    clinicalManagementImplications:
      'Activate the primary PCI laboratory IMMEDIATELY (Class I ESC 2023 for suspected OMI with RBBB), prepare temporary pacing capability for impending infranodal AV block, and anticipate haemodynamic support.',
    examinationPearl:
      'ESC 2023 ACS Pearl: **New RBBB (+ LAFB) + Ischaemic Chest Pain** = Proximal LAD Occlusion (before 1st septal perforator!) — **HIGHER mortality than LBBB!** Normal RBBB has STD/TWI in V1–V3 -> STE in V1–V3 in RBBB is **ALWAYS** an immediate primary PCI emergency!',
    commonExaminationTrap:
      'Forgetting that RBBB is an explicit ESC 2023 ACS high-risk STEMI-equivalent (not just LBBB!), or being distracted by the wide RBBB QRS and missing obvious V1–V3 ST elevation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'RBBB with ischaemic symptoms as Class I primary PCI indication' },
      { id: 'acc-aha-2025-acs', section: 'High-risk proximal LAD STEMI with new RBBB' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'Concordant 2.0 mm ST elevation in V1–V3 + new CRBBB + LAFB = acute proximal LAD occlusion (before S1).',
      nextManagementStep: 'Immediate emergency primary PCI (Class I ESC 2023) with temporary pacing readiness.',
    },
    categoryOverride: 'Acute coronary syndromes',
    subcategoryOverride: 'Acute Proximal LAD Occlusion with New RBBB + LAFB',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-150',
    caseKey: 'ECG_013',
    ecgDomain: 'management',
    title: 'Perioperative Management of Asymptomatic Bifascicular Block (CRBBB + LAFB) Before Major Non-Cardiac Surgery',
    scenarioBody:
      'A 70-year-old completely asymptomatic man with known chronic **bifascicular block (CRBBB + LAFB; linked ECG_013)** and normal LVEF (60%) is scheduled for elective open abdominal aortic aneurysm repair (high-risk non-cardiac surgery). He has zero history of syncope, presyncope, or second-/third-degree AV block. Should a prophylactic temporary transvenous pacemaker be inserted before anaesthesia induction?',
    patientDemographics: '70-year-old asymptomatic male with chronic CRBBB + LAFB scheduled for AAA repair',
    medicalHistory: 'Chronic CRBBB + LAFB for 6 years; zero syncope; normal LVEF 60%.',
    clinicalExamination: 'BP 130/78 mmHg, HR 66 bpm regular.',
    investigations: [
      { parameter: 'Preoperative ECG', siValue: 'Stable chronic CRBBB + LAFB (1:1 conduction)', flag: 'High' },
    ],
    options: [
      'Yes — routine prophylactic temporary transvenous pacing is Class I mandatory for all bifascicular block patients undergoing general anaesthesia',
      'Yes — implant a permanent dual-chamber pacemaker 2 weeks prior to surgery even though he is asymptomatic',
      'No — progression of chronic asymptomatic bifascicular block to perioperative complete heart block during non-cardiac surgery is very rare (<1–2%); routine prophylactic temporary transvenous pacing is **Class III (NOT recommended)** due to lead/perforation/arrhythmia hazards — simply have **external transcutaneous pacing pads** readily available in the operating room!',
      'Cancel abdominal aortic aneurysm repair permanently because bifascicular block contraindicates general anaesthesia',
      'Administer prophylactic IV atropine 2 mg prior to induction in all bifascicular block patients',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'A classic perioperative cardiology board question! Multiple prospective studies proved that patients with chronic **asymptomatic** bifascicular block (CRBBB + LAFB, even with 1st-degree AV block) have a **<1–2% risk** of progressing to complete AV block during general anaesthesia! Inserting a prophylactic invasive temporary transvenous pacing wire causes far more complications (RV perforation, tamponade, VT/VF, infection) than benefit — earning a **Class III (Not Recommended)** rating in both ESC 2022 Non-Cardiac Surgery and AHA/ACC 2024 Perioperative Guidelines! Simply keep **transcutaneous pacing pads** immediately available on standby!',
    incorrectOptionExplanations: {
      '0': 'Routine invasive prophylactic temporary pacing in asymptomatic bifascicular block is explicitly Class III (Harm/No Benefit).',
      '1': 'Permanent pacing is strictly Class III in asymptomatic chronic bifascicular block.',
      '2': 'Correct: <1–2% risk of perioperative complete block -> NO routine prophylactic transvenous wire (Class III); keep external transcutaneous pads available on standby!',
      '3': 'Chronic asymptomatic bifascicular block is never a contraindication to life-saving AAA surgery.',
      '4': 'Prophylactic IV atropine does not prevent infranodal block and provokes perioperative tachycardia/ischaemia.',
    },
    pathophysiology:
      'Anaesthetic agents predominantly modulate autonomic/AV nodal tone rather than intrinsic His-Purkinje refractoriness, leaving chronic stable bifascicular conduction intact in >98% of surgical cases.',
    clinicalManagementImplications:
      'Reassure anaesthesiology and surgery, avoid invasive prophylactic temporary transvenous pacing wires, place/keep external transcutaneous pacing pads ready, and avoid excessive perioperative hypothermia/hyperkalaemia.',
    examinationPearl:
      'Asymptomatic Bifascicular Block + Major Surgery = **NO prophylactic transvenous temporary pacemaker** (Class III! Risk of CHB <1–2%) -> Just have **external transcutaneous pacing pads** ready in theatre!',
    commonExaminationTrap:
      'Inserting a risky invasive temporary transvenous pacing wire preoperatively for chronic asymptomatic CRBBB + LAFB.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', section: 'Perioperative management of chronic asymptomatic bifascicular block' },
      { id: 'aha-acc-2024-perioperative', section: 'Avoidance of routine prophylactic temporary pacing in asymptomatic BBB' },
    ],
    structuredOverrides: {
      nextManagementStep: 'Avoid routine prophylactic temporary transvenous pacing (Class III); keep external transcutaneous pacing pads on standby.',
    },
  }),
];
