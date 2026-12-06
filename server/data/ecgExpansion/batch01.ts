import { buildExpansionEcgQuestion } from './ecgExpansionHelpers.ts';
import type { CardiologyEcgQuestionRecord } from '../../../src/types/ecg.ts';

/**
 * Phase 7B ECG Masterclass Expansion — Batch 01 (15 questions: ECG-EXP-001 to ECG-EXP-015)
 * Cases covered: ECG_001 (10 questions) & ECG_002 (5 questions)
 * Difficulty balance: 3 Foundation, 7 Advanced, 5 Specialist
 * Option balance: [3, 3, 3, 3, 3] across indices 0–4
 */
export const ECG_EXPANSION_BATCH_01: CardiologyEcgQuestionRecord[] = [
  buildExpansionEcgQuestion({
    id: 'ECG-EXP-001',
    caseKey: 'ECG_001',
    ecgDomain: 'diagnosis',
    title: 'Athlete Pre-Participation Screening — Normal Training-Related ECG Findings',
    scenarioBody:
      'A 23-year-old male competitive collegiate rower undergoes routine pre-participation cardiovascular screening. He is asymptomatic with no family history of premature sudden cardiac death or cardiomyopathy. His resting 12-lead ECG (linked recording) demonstrates normal sinus rhythm without pathological ST-T or conduction changes; he also exhibits training-related sinus bradycardia (48 bpm) and isolated early repolarisation in V3–V5 on repeat sports clinic review. According to the 2020 ESC Sports Cardiology Guidelines and International Criteria for ECG Interpretation in Athletes, which ECG finding is classified as a normal training-related adaptation that requires no further investigation in an asymptomatic athlete?',
    patientDemographics: '23-year-old male endurance athlete',
    medicalHistory: 'No syncope, chest pain, palpitations, or family history of SCD or inherited cardiomyopathy.',
    clinicalExamination: 'HR 48 bpm regular, BP 114/68 mmHg, normal S1/S2, no murmurs with Valsalva or standing.',
    investigations: [
      { parameter: 'Resting heart rate', siValue: '48 bpm', referenceRange: '30–60 bpm in endurance athletes', flag: 'Normal' },
      { parameter: 'PR interval', siValue: '215 ms', referenceRange: 'Up to 240 ms physiological in athletes', flag: 'Normal' },
    ],
    options: [
      'First-degree AV block (PR 215 ms) and isolated QRS voltage criteria for LVH without repolarisation abnormalities',
      'Deep T-wave inversion (>=0.1 mV) across leads V4–V6 with ST-segment depression',
      'Complete left bundle branch block (QRS 138 ms)',
      'Pathological Q waves (>=40 ms duration and >=25% of R-wave amplitude) in leads II, III, and aVF',
      'Ventricular pre-excitation with PR 100 ms and delta waves in V2–V6',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Under the International Criteria endorsed by the 2020 ESC Sports Cardiology Guidelines, sinus bradycardia (>=30 bpm), first-degree AV block, Mobitz I second-degree AV block, incomplete RBBB, early repolarisation, and isolated QRS voltage criteria for LVH/RVH are normal physiological adaptations to endurance training requiring no further testing in asymptomatic athletes.',
    incorrectOptionExplanations: {
      '0': 'Correct: first-degree AV block and isolated QRS voltage criteria for LVH without ST-T changes are normal training-related ECG findings.',
      '1': 'Lateral T-wave inversion in V4–V6 is an abnormal (training-unrelated) finding strongly associated with hypertrophic or arrhythmogenic cardiomyopathy and mandates echocardiography/CMR.',
      '2': 'Complete LBBB is always abnormal in an athlete and requires structural heart disease evaluation.',
      '3': 'Pathological Q waves warrant investigation for hypertrophic cardiomyopathy, prior infarction, or anomalous coronary artery.',
      '4': 'Ventricular pre-excitation (WPW pattern) is abnormal and requires risk stratification of accessory pathway refractoriness.',
    },
    pathophysiology:
      'High resting vagal tone and physiological eccentric cardiac chamber remodelling in endurance athletes slow sinoatrial and AV nodal conduction and increase surface QRS voltage without myocardial fibrosis or repolarisation pathology.',
    clinicalManagementImplications:
      'Clear the asymptomatic athlete for full competitive sport without unnecessary echocardiography, CMR, or detraining when only normal training-related ECG features are present.',
    examinationPearl:
      'Isolated voltage LVH is normal in athletes; LVH PLUS lateral T-wave inversion, ST depression, or pathological Q waves is abnormal and mandates imaging.',
    commonExaminationTrap:
      'Ordering routine echocardiography or disqualifying an athlete solely for asymptomatic sinus bradycardia (35–50 bpm), Mobitz I, or isolated Sokolow-Lyon voltage.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2020-sports-cardiology', section: 'Pre-participation ECG screening' }],
    structuredOverrides: {
      rhythm: 'Sinus rhythm without pathological ectopy.',
      finalInterpretation: 'Normal physiological ECG profile in an asymptomatic endurance athlete.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-002',
    caseKey: 'ECG_001',
    ecgDomain: 'measurement',
    title: 'QTc Correction Formula Selection — Fridericia vs Bazett at Tachycardia and Bradycardia',
    scenarioBody:
      'A 46-year-old woman with normal baseline 12-lead ECG morphology (linked recording) is commenced on sotalol for paroxysmal symptomatic atrial fibrillation and presents with sinus bradycardia at 46 bpm (RR interval 1,304 ms) and a manually measured QT interval of 490 ms using the tangent method in lead V5. Which QTc calculation method is recommended as the most accurate standard across extremes of heart rate (<60 bpm or >90 bpm) to avoid systematic over- or under-correction?',
    patientDemographics: '46-year-old female on antiarrhythmic initiation',
    medicalHistory: 'Paroxysmal AF, structurally normal heart on echocardiography, normal renal function.',
    clinicalExamination: 'HR 46 bpm regular, BP 118/72 mmHg, asymptomatic.',
    investigations: [
      { parameter: 'Measured QT (lead V5)', siValue: '490 ms', referenceRange: '350–450 ms', flag: 'High' },
      { parameter: 'RR interval', siValue: '1,304 ms (1.304 s)', referenceRange: '600–1,000 ms', flag: 'High' },
      { parameter: 'Serum potassium', siValue: '4.3 mmol/L', referenceRange: '3.5–5.1 mmol/L', flag: 'Normal' },
    ],
    options: [
      'Bazett formula (QT / RR^0.5 = 429 ms), which accurately eliminates heart rate dependence at 46 bpm',
      'Fridericia formula (QT / RR^(1/3) = 448 ms), which reduces Bazett under-correction in bradycardia and over-correction in tachycardia',
      'Uncorrected raw QT interval alone, because heart rate has negligible effect on ventricular repolarisation',
      'Automated machine QTc only, because manual tangent measurement cannot handle U waves',
      'Bazett formula applied to lead aVR, adding 40 ms for female sex',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Bazett formula (QT / sqrt(RR)) systematically under-corrects QTc during bradycardia (giving a falsely reassuring 429 ms here) and over-corrects during tachycardia (>90–100 bpm). Fridericia (QT / RR^(1/3) = 490 / 1.304^0.333 = 448 ms) or Framingham/Hodges linear formulas are preferred at extremes of heart rate and in cardio-oncology/antiarrhythmic safety protocols.',
    incorrectOptionExplanations: {
      '0': 'Bazett under-corrects at heart rates <60 bpm, potentially masking drug-induced QT prolongation on class III antiarrhythmics.',
      '1': 'Correct: Fridericia cube-root correction (448 ms) is far more accurate than Bazett at slow and fast heart rates.',
      '2': 'Ventricular action potential duration lengthens physiologically as cycle length increases; rate correction is essential.',
      '3': 'Automated algorithms frequently misidentify flat or biphasic T-U complexes; manual verification using the tangent method in lead II or V5 is mandatory when QTc is borderline or prolonged.',
      '4': 'Lead II or V5 (not aVR) is standard for QT measurement, and sex thresholds (e.g. >460 ms women, >450 ms men) are applied to the threshold, not added to the value.',
    },
    pathophysiology:
      'The hyperbolic square-root relationship assumed by Bazett diverges significantly from physiological QT-RR adaptation outside 60–90 bpm; cube-root (Fridericia) and linear (Framingham) models match physiological restitution far more closely.',
    clinicalManagementImplications:
      'Use manual tangent QT measurement in lead II or V5 with Fridericia QTcF correction when monitoring QT-prolonging drugs (sotalol, dofetilide, amiodarone, tyrosine kinase inhibitors) during bradycardia or tachycardia.',
    examinationPearl:
      'Bazett = Biased at extremes: Over-estimates QTc in tachycardia, Under-estimates QTc in bradycardia. Remember "Fridericia for Fast or Few (slow) beats".',
    commonExaminationTrap:
      'Accepting a Bazett QTc of 429 ms at HR 46 bpm as completely reassuring without noticing the raw QT is 490 ms and Fridericia QTcF is 448 ms.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'Long QT measurement and QTcF' },
      { id: 'esc-2022-cardio-oncology', section: 'QTc monitoring with Fridericia formula' },
    ],
    structuredOverrides: {
      qtInterval: 'Raw QT 490 ms at RR 1.304 s (simulated sotalol initiation scenario).',
      qtAndQtc: 'QTcF = 448 ms (Fridericia) vs QTcB = 429 ms (Bazett under-correction in bradycardia).',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-003',
    caseKey: 'ECG_001',
    ecgDomain: 'diagnosis',
    title: 'Right-Left Arm Electrode Reversal vs True Dextrocardia Recognition',
    scenarioBody:
      'A 55-year-old man attends a preoperative clinic and has a normal baseline ECG (linked recording). A repeat trace obtained by a junior technician shows inverted P waves, negative QRS complexes, and inverted T waves in lead I, a positive upright P-QRS-T complex in lead aVR, apparent reversal of leads II and III, yet completely normal R-wave progression across precordial leads V1–V6. What is the single most accurate explanation for this repeat ECG?',
    patientDemographics: '55-year-old male attending preoperative assessment',
    medicalHistory: 'Hypertension; prior normal chest radiograph showing left-sided cardiac apex.',
    clinicalExamination: 'Apex beat palpable in the 5th left intercostal space, midclavicular line.',
    investigations: [
      { parameter: 'Lead I polarity (repeat trace)', siValue: 'Negative P, negative QRS, negative T', flag: 'High' },
      { parameter: 'Lead aVR polarity (repeat trace)', siValue: 'Positive P, positive QRS', flag: 'High' },
      { parameter: 'Precordial V1–V6 R-wave progression', siValue: 'Normal progressive R-wave increase V1 to V5', flag: 'Normal' },
    ],
    options: [
      'Situs inversus totalis with mirror-image dextrocardia',
      'Right arm–right leg (RA–RL) electrode swap producing a near-flatline lead II',
      'Right arm–left arm (RA–LA) limb-lead electrode reversal',
      'Acute high lateral myocardial infarction with reciprocal changes in aVR',
      'Left posterior fascicular block with extreme right axis deviation',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'RA–LA electrode reversal inverts lead I (negative P, QRS, T), flips aVR and aVL (making aVR upright/positive), and swaps leads II and III, while leaving precordial V1–V6 R-wave progression completely normal. In true mirror-image dextrocardia, precordial R waves regress progressively from V1 to V6 (diminishing voltage across the left chest).',
    incorrectOptionExplanations: {
      '0': 'True dextrocardia produces both inverted lead I AND reverse precordial R-wave progression (decreasing R waves from V1 to V6) unless right-sided chest leads are recorded.',
      '1': 'RA–RL reversal creates a near-zero flatline in lead II because the potential difference between the right and left legs is minimal.',
      '2': 'Correct: inverted P-QRS-T in lead I + positive aVR + normal V1–V6 progression is pathognomonic for RA–LA limb electrode reversal.',
      '3': 'High lateral MI does not invert sinus P waves in lead I or make the P wave positive in aVR.',
      '4': 'Left posterior fascicular block alters the QRS axis (>+90° to +120°) but never inverts the sinus P wave in lead I.',
    },
    pathophysiology:
      'Lead I measures (LA − RA); swapping RA and LA reverses polarity by 180° in lead I and transposes leads II↔III and aVR↔aVL, without altering the Wilson central terminal enough to reverse precordial R-wave progression.',
    clinicalManagementImplications:
      'Immediately verify electrode placement and repeat the 12-lead ECG rather than initiating cardiac workup for lateral Q waves or right axis deviation.',
    examinationPearl:
      'Check lead I P wave and V1–V6 progression together: Negative P/QRS in I + NORMAL V1–V6 = RA–LA swap; Negative P/QRS in I + REGRESSING V1–V6 = true dextrocardia.',
    commonExaminationTrap:
      'Diagnosing dextrocardia or lateral myocardial infarction from a routine RA–LA lead reversal without inspecting the P wave in lead I and precordial progression.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-noncardiac-surgery', section: 'Preoperative 12-lead ECG quality and interpretation' }],
    structuredOverrides: {
      recordingQuality: 'Always inspect lead I P-wave polarity and aVR to exclude RA–LA limb lead reversal.',
      rWaveProgression: 'Normal precordial R-wave progression distinguishes RA–LA swap from dextrocardia.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-004',
    caseKey: 'ECG_001',
    ecgDomain: 'management',
    title: 'Baseline Normal 12-Lead ECG in Suspected Brugada Syndrome — High Precordial Lead & Provocation Strategy',
    scenarioBody:
      'A 34-year-old man presents after an episode of nocturnal agonal breathing and unexplained syncope while asleep. His standard resting 12-lead ECG (linked recording) shows normal sinus rhythm without spontaneous Type 1 coved ST elevation in V1–V2. His brother died suddenly in his sleep at age 29 with a negative forensic autopsy. According to the 2022 ESC Guidelines on Ventricular Arrhythmias and SCD, what is the most appropriate next diagnostic step?',
    patientDemographics: '34-year-old male with nocturnal syncope and family history of unexplained SCD',
    medicalHistory: 'No structural heart disease; brother died suddenly during sleep at age 29 (negative autopsy).',
    clinicalExamination: 'Normal cardiovascular and neurological examination; afebrile.',
    investigations: [
      { parameter: 'Transthoracic echocardiogram', siValue: 'Normal biventricular size and LVEF 62%', flag: 'Normal' },
      { parameter: 'Standard 12-lead ECG (V1–V2 at 4th ICS)', siValue: 'Normal sinus rhythm, no spontaneous Type 1 pattern', flag: 'Normal' },
    ],
    options: [
      'Reassure and discharge because a single normal standard resting 12-lead ECG excludes Brugada syndrome',
      'Perform immediate empirical amiodarone loading without further diagnostic testing',
      'Implant a dual-chamber permanent pacemaker for nocturnal vagal syncope',
      'Record high precordial leads (V1–V2 in the 2nd and 3rd intercostal spaces) and consider a supervised sodium-channel blocker (ajmaline/flecainide) provocation test',
      'Perform exercise treadmill stress testing as the primary diagnostic test to provoke Type 1 Brugada ECG',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'The Brugada ECG pattern is dynamic and often concealed on standard 4th-intercostal-space leads. The 2022 ESC VA/SCD Guidelines recommend placing V1–V2 in higher intercostal spaces (2nd and 3rd ICS) and performing a supervised sodium-channel blocker test (ajmaline preferred, or flecainide/procainamide) in patients with suspected Brugada syndrome (e.g. arrhythmic syncope or family history of SADS) without a spontaneous Type 1 pattern.',
    incorrectOptionExplanations: {
      '0': 'A normal resting 12-lead ECG does NOT exclude concealed Brugada syndrome; spontaneous Type 1 changes fluctuate with vagal tone and fever.',
      '1': 'Amiodarone is not indicated and Class IC sodium-channel blockers are contraindicated for chronic therapy; quinidine is used if recurrent ICD shocks occur.',
      '2': 'Pacemaker therapy does not prevent polymorphic VT/VF in Brugada syndrome.',
      '3': 'Correct: high right precordial lead placement (2nd/3rd ICS) plus supervised ajmaline/sodium-channel blocker provocation is the guideline-endorsed diagnostic strategy.',
      '4': 'Exercise testing is primarily used for CPVT and LQTS (recovery QT), not as the primary diagnostic provocation for Brugada syndrome (though ST elevation may occasionally emerge in early recovery).',
    },
    pathophysiology:
      'Loss-of-function variants (commonly SCN5A) reduce inward sodium current (INa) in the right ventricular outflow tract (RVOT) epicardium, creating transmural dispersion and delayed epicardial conduction best sampled by placing V1–V2 directly over the RVOT (2nd–3rd ICS).',
    clinicalManagementImplications:
      'Combine high precordial ECG recording, supervised sodium-channel blocker challenge, genetic counselling/testing, and strict fever/drug avoidance advice; ICD implantation is indicated if arrhythmic syncope is confirmed with Type 1 Brugada pattern (Class IIa).',
    examinationPearl:
      'A single normal 4th-ICS 12-lead ECG never excludes Brugada syndrome; always move V1–V2 up to the 2nd and 3rd intercostal spaces over the RVOT.',
    commonExaminationTrap:
      'Dismissing nocturnal syncope with agonal breathing as benign vasovagal syncope because the routine resting ECG appears normal.',
    difficulty: 'Specialist',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Brugada syndrome diagnosis and provocation testing' }],
    structuredOverrides: {
      stSegmentAbnormalities: 'Standard 4th-ICS leads show no spontaneous Type 1 coved ST elevation; high precordial leads (2nd/3rd ICS) required.',
      nextManagementStep: 'High precordial ECG leads + supervised ajmaline challenge + genetic evaluation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-005',
    caseKey: 'ECG_001',
    ecgDomain: 'management',
    title: 'ESC vs ACC/AHA Preoperative 12-Lead ECG Indications Before Non-Cardiac Surgery',
    scenarioBody:
      'A 52-year-old woman with well-controlled essential hypertension on amlodipine and no diabetes, renal impairment, or cardiovascular symptoms is scheduled for elective low-risk cataract extraction under local anaesthesia. She has excellent functional capacity (>8 METs). Her linked ECG is completely normal, obtained only because a junior clinician ordered a routine screening trace. According to the 2022 ESC and 2024 AHA/ACC Perioperative Cardiovascular Guidelines, what is the recommendation regarding routine preoperative 12-lead ECG before low-risk non-cardiac surgery in asymptomatic patients?',
    patientDemographics: '52-year-old female scheduled for elective cataract surgery',
    medicalHistory: 'Controlled hypertension; no CAD, HF, arrhythmia, or cerebrovascular disease; >8 METs.',
    clinicalExamination: 'HR 68 bpm regular, BP 126/76 mmHg, normal heart sounds.',
    investigations: [
      { parameter: 'Surgical cardiac risk category', siValue: 'Low-risk (<1% 30-day MACE)', flag: 'Normal' },
    ],
    options: [
      'Routine preoperative ECG is Class I recommended for all patients aged >50 years regardless of surgical risk',
      'Routine preoperative ECG is Class IIa recommended whenever the patient has treated hypertension before cataract surgery',
      'Routine preoperative ECG is only omitted if a normal transthoracic echocardiogram was performed within 6 months',
      'Routine preoperative ECG is mandatory in ESC guidelines but not recommended in ACC/AHA guidelines',
      'Routine preoperative ECG is NOT recommended (Class III: No Benefit) in asymptomatic patients undergoing low-risk non-cardiac surgery',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Both the 2022 ESC Guidelines on Cardiovascular Assessment and Management of Patients Undergoing Non-Cardiac Surgery and the 2024 AHA/ACC Perioperative Guidelines give a Class III (not recommended / no benefit) recommendation against routine preoperative 12-lead ECG in asymptomatic patients undergoing low-risk surgery (e.g. cataract, minor dermatologic/breast procedures).',
    incorrectOptionExplanations: {
      '0': 'Age alone without symptoms or elevated surgical risk does not justify routine ECG before low-risk procedures.',
      '1': 'Stable treated hypertension in an asymptomatic patient undergoing low-risk surgery (<1% MACE) does not require a preoperative ECG.',
      '2': 'Echocardiography is likewise not indicated before low-risk surgery in asymptomatic patients.',
      '3': 'Both ESC 2022 and AHA/ACC 2024 agree on Class III against routine preoperative ECG in asymptomatic low-risk surgery.',
      '4': 'Correct: Class III (No Benefit / Not Recommended) in both ESC 2022 and AHA/ACC 2024 perioperative guidelines.',
    },
    pathophysiology:
      'Low-risk non-cardiac surgery carries minimal haemodynamic stress (<1% MACE); incidental baseline ECG variants rarely alter management and trigger unnecessary delays or cascade testing.',
    clinicalManagementImplications:
      'Reserve preoperative 12-lead ECG for patients with known CVD, symptoms, or cardiovascular risk factors undergoing intermediate- or high-risk surgery (Class I/IIa).',
    examinationPearl:
      'Low-risk surgery (cataract, superficial surgery) + asymptomatic patient = NO routine ECG, NO biomarkers, NO stress test (Class III in both ESC 2022 and AHA/ACC 2024).',
    commonExaminationTrap:
      'Ordering routine preoperative ECGs for every adult over age 50 undergoing cataract surgery.',
    difficulty: 'Foundation',
    questionType: 'ESC versus ACC/AHA recommendation comparison',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    guidelineIds: [
      { id: 'esc-2022-noncardiac-surgery', section: 'Preoperative ECG recommendations' },
      { id: 'aha-acc-2024-perioperative', section: 'Preoperative 12-lead ECG' },
    ],
    structuredOverrides: {
      clinicalSignificance: 'Normal baseline ECG; routine testing before low-risk surgery in asymptomatic patients is Class III.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-006',
    caseKey: 'ECG_001',
    ecgDomain: 'diagnosis',
    title: 'Normal Initial ECG in Acute Chest Pain — Avoiding Premature Exclusion of OMI/NSTE-ACS',
    scenarioBody:
      'A 61-year-old male smoker with type 2 diabetes presents to the emergency department 35 minutes after sudden-onset central crushing chest pain radiating to the jaw, now subsiding after sublingual nitroglycerin. His first 12-lead ECG (linked recording) taken 6 minutes after arrival appears normal without ST elevation, ST depression, or T-wave inversion. High-sensitivity cardiac troponin T at 0 h is 12 ng/L (URL 14 ng/L). According to the 2023 ESC ACS Guidelines, what is the critical interpretation regarding this normal initial ECG?',
    patientDemographics: '61-year-old male with acute ischaemic-sounding chest pain',
    medicalHistory: 'Type 2 diabetes, 35 pack-year smoking history, dyslipidaemia.',
    clinicalExamination: 'BP 148/86 mmHg, HR 78 bpm, mild diaphoresis, clear lungs.',
    investigations: [
      { parameter: 'hs-cTnT (0 h, 40 min post-onset)', siValue: '12 ng/L', referenceRange: '<14 ng/L', flag: 'Normal' },
      { parameter: 'Initial 12-lead ECG', siValue: 'No overt ST-T deviation at rest', flag: 'Normal' },
    ],
    options: [
      'A normal initial 12-lead ECG plus a single normal 0 h hs-cTnT rules out ACS in a patient presenting <1 hour from symptom onset',
      'A normal initial 12-lead ECG does NOT exclude acute coronary occlusion (especially LCx/posterior territory) or NSTE-ACS; serial ECGs every 15–30 min, posterior leads V7–V9, and 0 h/1 h hs-cTn algorithm are mandatory',
      'Proceed directly to outpatient exercise treadmill testing within 4 weeks without repeat troponin',
      'A normal initial ECG excludes circumflex occlusion because the lateral wall always produces ST elevation in V5–V6',
      'Administer intravenous fibrinolysis immediately based on symptoms despite a normal ECG',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Up to 30% of patients with NSTE-ACS and a significant minority of patients with acute LCx occlusion present with a normal or non-diagnostic initial 12-lead ECG. Furthermore, a single 0 h hs-cTn cannot rule out MI if chest pain onset was <3 hours (too early for biomarker rise). Serial ECGs (every 15–30 minutes or with recurrent pain), posterior leads V7–V9, and the ESC 0 h/1 h (or 0 h/2 h) serial hs-cTn algorithm are required.',
    incorrectOptionExplanations: {
      '0': 'Direct 0 h single-sample rule-out requires symptom onset >=3 hours AND hs-cTn below the very low limit of detection (e.g. <5 ng/L for Roche hs-cTnT), not merely <URL at 40 minutes.',
      '1': 'Correct: normal initial ECG never excludes ACS/LCx occlusion; serial ECGs, V7–V9 leads, and serial hs-cTn are essential.',
      '2': 'Discharging an early presenter with typical ischaemic pain after one troponin risks missing evolving MI.',
      '3': 'The posterior/inferolateral LV wall supplied by the LCx is electrically silent on standard 12-lead ECG in up to 30–50% of occlusions; leads V7–V9 are specifically needed.',
      '4': 'Fibrinolysis is strictly contraindicated without ST-elevation criteria (harmful in NSTE-ACS).',
    },
    pathophysiology:
      'Dynamic thrombus lysis/re-occlusion and electrically silent posterolateral LCx myocardial territories frequently yield transiently normal standard 12-lead traces early in ACS.',
    clinicalManagementImplications:
      'Repeat 12-lead ECG at 15–30 minute intervals and with any symptom recurrence, acquire V7–V9 leads, and complete the 0 h/1 h hs-cTn serial protocol.',
    examinationPearl:
      'Single-sample 0 h hs-cTn rule-out is INVALID if chest pain began <3 hours earlier, and a normal first ECG never rules out LCx occlusion.',
    commonExaminationTrap:
      'Applying the 0 h very-low troponin rule-out threshold to a patient presenting 40 minutes after pain onset.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2023-acs', section: 'Initial ECG, posterior leads V7–V9, and 0 h/1 h hs-cTn algorithm' },
      { id: 'acc-aha-2025-acs', section: 'Serial ECG and biomarker evaluation' },
    ],
    structuredOverrides: {
      stSegmentAbnormalities: 'No ST deviation on initial standard 12-lead ECG; does not exclude early NSTE-ACS or posterior/LCx occlusion.',
      nextManagementStep: 'Serial ECGs q15–30 min, add V7–V9 posterior leads, and repeat hs-cTn at 1 h.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-007',
    caseKey: 'ECG_001',
    ecgDomain: 'measurement',
    title: 'Early Repolarisation Pattern vs High-Risk Inferolateral J-Wave Syndrome',
    scenarioBody:
      'A 29-year-old male presents for evaluation of an incidental J-point elevation pattern noted during a routine insurance examination, compared against a normal sinus baseline (linked recording). He has never experienced syncope and has no family history of sudden cardiac death. Which morphological feature of early repolarisation is specifically associated with an increased risk of idiopathic ventricular fibrillation (high-risk Haïssaguerre/malignant ER pattern) rather than benign physiological early repolarisation?',
    patientDemographics: '29-year-old asymptomatic male undergoing insurance evaluation',
    medicalHistory: 'Healthy, no syncope, no family history of SCD.',
    clinicalExamination: 'Normal physical examination.',
    investigations: [
      { parameter: 'Resting ECG review', siValue: 'Evaluating J-point elevation morphology across leads', flag: 'Normal' },
    ],
    options: [
      'J-point elevation >=0.2 mV in inferior leads (II, III, aVF) followed by a horizontal or descending ST segment',
      'J-point elevation of 0.1 mV limited to leads V3–V4 with a rapidly ascending concave ST segment',
      'Benign early repolarisation with tall upright concordant T waves in V2–V5 in an endurance athlete',
      'Notched J point in V4 that normalises completely during exercise tachycardia',
      'Isolated physiological sinus arrhythmia with a J-point elevation <0.1 mV in V5',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Benign early repolarisation typically features an upsloping (rapidly ascending) concave ST segment, especially in anterolateral leads V3–V5. By contrast, J-point notching or slurring >=0.2 mV in the inferior (or inferolateral) leads followed by a HORIZONTAL or DESCENDING ST segment carries the highest relative risk for idiopathic VF in Early Repolarisation Syndrome (though absolute risk in an asymptomatic individual without syncope/family history remains very low and does not justify ICD).',
    incorrectOptionExplanations: {
      '0': 'Correct: inferior/inferolateral J-point elevation >=0.2 mV with a horizontal or descending ST segment is the higher-risk morphology.',
      '1': 'Rapidly ascending ST segments in V3–V4 represent classic benign physiological early repolarisation.',
      '2': 'Rapidly ascending ST segments with tall T waves in athletes are benign training-related variants.',
      '3': 'Disappearance of early repolarisation with increasing heart rate during exercise is a classic benign feature.',
      '4': 'Minimal J-point elevation <0.1 mV with sinus arrhythmia is entirely benign.',
    },
    pathophysiology:
      'Prominent transient outward potassium current (Ito) notch in the inferior ventricular epicardium produces J-waves; horizontal/descending ST morphology reflects delayed epicardial repolarisation that facilitates phase-2 re-entry.',
    clinicalManagementImplications:
      'Asymptomatic individuals with an incidental early repolarisation pattern require reassurance only (NO EP study and NO ICD); reserve ICD strictly for aborted cardiac arrest or high-risk arrhythmic syncope with family history (2022 ESC VA/SCD Guidelines).',
    examinationPearl:
      'Ascending ST = benign; Inferior >=0.2 mV + Horizontal/Descending ST = higher-risk ER morphology (but still NEVER implant an ICD in an asymptomatic patient!).',
    commonExaminationTrap:
      'Recommending electrophysiology study or prophylactic ICD for an asymptomatic patient with incidental early repolarisation.',
    difficulty: 'Specialist',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Early repolarisation syndrome risk stratification' }],
    structuredOverrides: {
      stSegmentAbnormalities: 'Differentiate benign rapidly ascending ST-segment early repolarisation from horizontal/descending inferior J-waves.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-008',
    caseKey: 'ECG_001',
    ecgDomain: 'measurement',
    title: 'Standard Calibration Verification — Effect of Accidental 50 mm/s Paper Speed & 5 mm/mV Gain',
    scenarioBody:
      'A cardiology registrar reviews a 12-lead ECG recorded from a healthy 40-year-old man (linked normal recording) and notices that the calibration pulse at the edge of the trace measures 5 mm tall and 10 mm wide instead of the standard 10 mm tall and 5 mm wide. Before applying diagnostic criteria, how will these non-standard settings distort visual inspection of the ECG if unrecognised?',
    patientDemographics: '40-year-old healthy male routine ECG',
    medicalHistory: 'No cardiac history.',
    clinicalExamination: 'Normal cardiovascular examination, HR 72 bpm.',
    investigations: [
      { parameter: 'Calibration pulse height', siValue: '5 mm (5 mm/mV half-gain)', flag: 'Low' },
      { parameter: 'Calibration pulse width', siValue: '10 mm (50 mm/s double paper speed)', flag: 'High' },
    ],
    options: [
      'Apparent tachycardia (doubled heart rate) and exaggerated LVH voltage',
      'Apparent severe bradycardia (halved heart rate), falsely wide QRS/PR/QT intervals, and falsely low QRS voltage mimicking pericardial effusion or amyloidosis',
      'Apparent normal heart rate with doubled ST-segment elevation',
      'Apparent complete AV block with normal QRS amplitudes',
      'Reversal of frontal QRS axis by 90 degrees with normal heart rate',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Standard ECG calibration is 25 mm/s paper speed and 10 mm/mV gain (pulse: 10 mm high x 5 mm wide = 0.20 s). Doubling paper speed to 50 mm/s doubles all horizontal distances (10 mm wide pulse), making the heart rate appear halved (pseudo-bradycardia) and PR/QRS/QT intervals appear twice as wide (pseudo-BBB/pseudo-long QT). Halving gain to 5 mm/mV halves vertical amplitude (5 mm high pulse), producing pseudo-low QRS voltage.',
    incorrectOptionExplanations: {
      '0': '50 mm/s stretches waveforms horizontally (pseudo-bradycardia, not tachycardia), and 5 mm/mV shrinks vertical voltage (low voltage, not LVH).',
      '1': 'Correct: 50 mm/s causes pseudo-bradycardia and pseudo-interval prolongation, while 5 mm/mV causes pseudo-low voltage.',
      '2': 'Both rate and voltage are halved in apparent measurement when 50 mm/s and 5 mm/mV are misread as standard.',
      '3': 'AV relationship (1:1 P-to-QRS conduction) is unchanged by paper speed; only interval widths stretch.',
      '4': 'Calibration changes scale all leads equally and do not rotate the frontal QRS axis.',
    },
    pathophysiology:
      'At 50 mm/s, each 1 mm small square represents 20 ms instead of 40 ms (each 5 mm large square = 100 ms instead of 200 ms); at 5 mm/mV, 10 mm equals 2.0 mV instead of 1.0 mV.',
    clinicalManagementImplications:
      'Always verify the calibration pulse and footer settings (25 mm/s, 10 mm/mV) as Step 1 of structured ECG interpretation to prevent catastrophic misdiagnosis of bradycardia, LBBB, long QT, or tamponade.',
    examinationPearl:
      'Standard calibration pulse = 10 mm tall (1 mV) x 5 mm wide (0.20 s). Double width (10 mm) = 50 mm/s (pseudo-slow/wide); half height (5 mm) = 5 mm/mV (pseudo-low voltage).',
    commonExaminationTrap:
      'Diagnosing "low QRS voltage and QTc 580 ms with bradycardia" without noticing the trace was printed at 50 mm/s and 5 mm/mV.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'esc-2022-va-scd', section: 'Standardised 12-lead ECG acquisition' }],
    structuredOverrides: {
      recordingQuality: 'Verify standard 25 mm/s and 10 mm/mV calibration (10 mm x 5 mm rectangular pulse) before measuring intervals or voltages.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-009',
    caseKey: 'ECG_001',
    ecgDomain: 'management',
    title: 'Anthracycline & Targeted Cancer Therapy — Baseline Normal ECG & Cardio-Oncology QTc Surveillance',
    scenarioBody:
      'A 58-year-old woman with HER2-negative metastatic breast cancer has a normal baseline 12-lead ECG (linked recording; baseline QTcF 412 ms) prior to starting ribociclib (a CDK4/6 inhibitor known to prolong QT). According to the 2022 ESC Cardio-Oncology Guidelines, what is the recommended ECG surveillance protocol and QTcF threshold for interrupting ribociclib therapy?',
    patientDemographics: '58-year-old female commencing ribociclib for breast cancer',
    medicalHistory: 'Metastatic ER+/HER2- breast cancer; normal baseline LVEF 64%, normal electrolytes.',
    clinicalExamination: 'HR 70 bpm regular, BP 124/78 mmHg.',
    investigations: [
      { parameter: 'Baseline QTcF', siValue: '412 ms', referenceRange: '<450 ms', flag: 'Normal' },
      { parameter: 'Serum K+ / Mg2+', siValue: '4.2 / 0.88 mmol/L', referenceRange: 'Normal', flag: 'Normal' },
    ],
    options: [
      'No follow-up ECGs are required if baseline QTcF is <450 ms',
      'Repeat 12-lead ECG at day 14 of cycle 1 and start of cycle 2 (using QTcF); temporarily interrupt therapy if QTcF >=500 ms (or >480 ms per ribociclib-specific guidance) and correct electrolytes',
      'Switch immediately to prophylactic amiodarone if QTcF rises above 450 ms',
      'Use Bazett QTcB exclusively and interrupt therapy only if QTcB exceeds 550 ms',
      'Permanently discontinue cancer therapy if QTcF increases by 20 ms from baseline even if absolute QTcF is 432 ms',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'The 2022 ESC Cardio-Oncology Guidelines recommend baseline ECG, repeat ECG at day 14 of cycle 1 and beginning of cycle 2 (and after dose increases) for CDK4/6 inhibitors like ribociclib using Fridericia QTcF. Temporary interruption is mandated when QTcF reaches >=500 ms (and specifically >480 ms for ribociclib) alongside electrolyte correction (K+ >4.0 mmol/L, Mg2+ >0.85 mmol/L) and removal of concomitant QT-prolonging drugs.',
    incorrectOptionExplanations: {
      '0': 'Ribociclib causes dose-dependent hERG channel blockade peaking within the first 2 cycles; early repeat ECGs are Class I recommended.',
      '1': 'Correct: early cycle ECG surveillance with QTcF and interruption at >=500 ms (>480 ms for ribociclib) with electrolyte optimisation.',
      '2': 'Amiodarone further prolongs QT and is never used for drug-induced QT prolongation.',
      '3': 'ESC Cardio-Oncology explicitly specifies Fridericia (QTcF), not Bazett, and threshold >=500 ms (not 550 ms).',
      '4': 'A 20 ms delta to 432 ms is well within safe limits; actionable delta is >60 ms increase from baseline (close monitoring/dose review) or absolute QTcF >=500 ms.',
    },
    pathophysiology:
      'Ribociclib inhibits cardiac IKr (hERG) potassium channels, prolonging phase 3 repolarisation and predisposing to early afterdepolarisations and torsades de pointes, especially during hypokalaemia or hypomagnesaemia.',
    clinicalManagementImplications:
      'Document baseline QTcF, check ECG at day 14 of cycle 1 and pre-cycle 2, avoid concurrent macrolides/ondansetron/fluoroquinolones, and maintain K+ >=4.0 mmol/L.',
    examinationPearl:
      'ESC Cardio-Oncology QTcF rules: QTcF <480 ms continue; 480–499 ms repeat ECG/electrolytes & consider dose adjustment; >=500 ms (or >480 ms for ribociclib) temporarily interrupt cancer drug.',
    commonExaminationTrap:
      'Using Bazett QTcB in tachycardic oncology patients, causing unnecessary premature cessation of life-prolonging cancer therapy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2022-cardio-oncology', section: 'CDK4/6 inhibitors and QTcF monitoring' }],
    structuredOverrides: {
      qtAndQtc: 'Baseline QTcF 412 ms; serial Fridericia monitoring mandated during ribociclib therapy.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-010',
    caseKey: 'ECG_001',
    ecgDomain: 'diagnosis',
    title: 'Normal Baseline 12-Lead ECG in Catecholaminergic Polymorphic Ventricular Tachycardia (CPVT)',
    scenarioBody:
      'A 16-year-old girl presents after two episodes of syncope occurring during competitive swimming and sprinting. Her resting 12-lead ECG (linked recording) is completely normal, including a normal QTcF of 405 ms, and her transthoracic echocardiogram shows structurally normal chambers and coronary origins. What is the single highest-yield diagnostic test to confirm the most likely inherited arrhythmia syndrome?',
    patientDemographics: '16-year-old female with exertional syncope',
    medicalHistory: 'Two syncopal episodes strictly during peak physical exertion; normal resting ECG and echocardiogram.',
    clinicalExamination: 'Normal cardiovascular exam, HR 62 bpm regular.',
    investigations: [
      { parameter: 'Resting QTcF', siValue: '405 ms', referenceRange: '<460 ms (female)', flag: 'Normal' },
      { parameter: 'Echocardiogram', siValue: 'Normal LV/RV function and proximal coronary origins', flag: 'Normal' },
    ],
    options: [
      'Tilt-table testing to reproduce vasovagal syncope',
      'Supervised graded exercise stress test (Bruce protocol) looking for progressive adrenergic polymorphic/bidirectional ventricular ectopy above 110–130 bpm',
      'Ajmaline sodium-channel blocker provocation test',
      '24-hour ambulatory Holter monitor at rest without exercise',
      'Invasive electrophysiology study with programmed ventricular stimulation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'Catecholaminergic polymorphic ventricular tachycardia (CPVT, most commonly RYR2 or CASQ2 variants) classically presents with exertional or emotional syncope, a completely NORMAL resting 12-lead ECG (normal QTc), and a structurally normal heart. Graded exercise stress testing is the Class I diagnostic test of choice, reproducibly provoking isolated PVCs -> bigeminy -> polymorphic or bidirectional VT as heart rate exceeds ~110–130 bpm, resolving during recovery.',
    incorrectOptionExplanations: {
      '0': 'Exertional syncope during peak exercise is a high-risk arrhythmic red flag, not benign vasovagal syncope.',
      '1': 'Correct: exercise stress testing reproducibly unmasks adrenergic bidirectional/polymorphic VT in CPVT.',
      '2': 'Ajmaline provocation diagnoses Brugada syndrome, not CPVT.',
      '3': 'Resting Holter has low sensitivity compared with maximal graded exercise testing.',
      '4': 'Programmed ventricular stimulation (EP study) is non-diagnostic in CPVT (Class III) because the mechanism is delayed afterdepolarisations (triggered activity), not scar re-entry.',
    },
    pathophysiology:
      'Gain-of-function RYR2 mutations cause diastolic sarcoplasmic reticulum Ca2+ leak during beta-adrenergic stimulation, activating NCX inward current and delayed afterdepolarisations (DADs) that trigger bidirectional/polymorphic VT.',
    clinicalManagementImplications:
      'Initiate non-selective beta-blocker (nadolol preferred over metoprolol, Class I), add flecainide if recurrent ectopy/arrhythmias persist, restrict competitive sport, and screen first-degree relatives.',
    examinationPearl:
      'Normal resting ECG + normal QTc + normal echo + syncope during swimming/sprinting = think CPVT (or concealed LQT1) -> perform Exercise Stress Test; treat CPVT with nadolol ± flecainide (EP study is useless!).',
    commonExaminationTrap:
      'Ordering an invasive EP study or tilt test instead of a graded exercise stress test in a young patient with exertional syncope and a normal resting ECG.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2022-va-scd', section: 'CPVT diagnosis and management' },
      { id: 'esc-2018-syncope', section: 'Exercise-induced syncope red flags' },
    ],
    structuredOverrides: {
      finalInterpretation: 'Normal resting ECG does not exclude CPVT; adrenergic exercise testing is required.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-011',
    caseKey: 'ECG_002',
    ecgDomain: 'measurement',
    title: 'Quantitative Frontal QRS Axis Calculation — Lead II Isoelectric Threshold (-30°)',
    scenarioBody:
      'A 64-year-old man has a resting 12-lead ECG (linked recording) showing sinus rhythm with a leftward frontal QRS axis. On close inspection, lead I is predominantly positive (+8 mm net), lead aVF is predominantly negative (−5 mm net), and lead II is exactly isoelectric (R wave = 4 mm, S wave = 4 mm). What is the exact frontal QRS axis, and does this meet criteria for pathological left axis deviation?',
    patientDemographics: '64-year-old male routine cardiology clinic assessment',
    medicalHistory: 'Mild obesity, controlled hypertension, no chest pain or syncope.',
    clinicalExamination: 'BP 132/80 mmHg, HR 66 bpm regular.',
    investigations: [
      { parameter: 'Net QRS in Lead I', siValue: '+8 mm (+0.8 mV)', flag: 'Normal' },
      { parameter: 'Net QRS in Lead II', siValue: '0 mm (isoelectric)', flag: 'Normal' },
      { parameter: 'Net QRS in Lead aVF', siValue: '−5 mm (−0.5 mV)', flag: 'Normal' },
    ],
    options: [
      'Frontal axis is 0°; strictly normal axis',
      'Frontal axis is −60°; meets pathological left axis deviation and mandates permanent pacing',
      'Frontal axis is −30°; lies precisely at the boundary between physiological leftward axis (0° to −30°) and pathological left axis deviation (<−30°)',
      'Frontal axis is +30°; physiological rightward shift',
      'Frontal axis is −120°; extreme northwest axis',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Lead II lies at +60° in the hexaxial reference system. When lead II is exactly isoelectric (net QRS = 0), the mean frontal QRS vector is perpendicular to +60°, which is either −30° or +150°. Because lead I (0°) is strongly positive (+8 mm), the vector points toward −30°. Normal adult frontal QRS axis spans −30° to +90°, so −30° is precisely the upper leftward normal boundary (pathological LAD is defined as strictly <−30°, i.e. lead II predominantly negative).',
    incorrectOptionExplanations: {
      '0': 'An axis of 0° requires lead aVF (+90°) to be isoelectric, whereas here aVF is negative and lead II is isoelectric.',
      '1': 'An axis of −60° requires lead aVR (−150°) to be isoelectric and lead II to be strongly negative; moreover isolated LAD never mandates pacing.',
      '2': 'Correct: isoelectric lead II + positive lead I = exactly −30°, the precise boundary of normal axis (−30° to +90°).',
      '3': 'An axis of +30° requires lead aVL (−30°) to be strongly positive and lead II to be strongly positive, not isoelectric.',
      '4': 'Extreme northwest axis (−90° to ±180°) requires both lead I and lead aVF to be negative.',
    },
    pathophysiology:
      'The hexaxial frontal plane places leads every 30°; an isoelectric limb lead locates the mean QRS vector at ±90° to that lead axis, resolved by checking polarity in an orthogonal or adjacent positive lead.',
    clinicalManagementImplications:
      'Use lead II polarity as the rapid bedside discriminator between physiological leftward axis (0° to −30°, positive/isoelectric lead II) and true pathological LAD (<−30°, predominantly negative lead II).',
    examinationPearl:
      'Rapid LAD check: Positive I + Negative aVF -> look at Lead II! If Lead II is positive = physiological (0° to −30°); if Lead II is negative = true pathological LAD (<−30°).',
    commonExaminationTrap:
      'Labelling any ECG with positive lead I and negative lead aVF as "left anterior fascicular block" without checking whether lead II is actually negative (axis <−45° for LAFB).',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    guidelineIds: [{ id: 'acc-aha-hrs-2018-bradycardia', section: 'Intraventricular conduction and frontal axis definitions' }],
    structuredOverrides: {
      cardiacAxis: 'Exactly −30° (isoelectric lead II, positive lead I) — boundary of normal frontal axis.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-012',
    caseKey: 'ECG_002',
    ecgDomain: 'diagnosis',
    title: 'Leftward Axis Shift Differential — Distinguishing Inferior MI from LAFB and Normal Horizontal Heart',
    scenarioBody:
      'A 68-year-old man with hypertension and hyperlipidaemia undergoes a routine 12-lead ECG (linked recording demonstrates leftward frontal axis). When evaluating a leftward QRS axis (−30° to −60°) on a 12-lead ECG, which limb-lead QRS morphology pattern specifically favours prior inferior myocardial infarction over isolated left anterior fascicular block (LAFB)?',
    patientDemographics: '68-year-old male cardiovascular risk clinic patient',
    medicalHistory: 'Hypertension, hyperlipidaemia, ex-smoker; remote episode of prolonged epigastric pain 3 years ago.',
    clinicalExamination: 'BP 138/82 mmHg, HR 64 bpm, normal S1/S2.',
    investigations: [
      { parameter: 'LDL-cholesterol', siValue: '3.6 mmol/L', referenceRange: '<1.8 mmol/L', flag: 'High' },
    ],
    options: [
      'Small initial r waves followed by deep S waves (rS pattern) in leads II, III, and aVF with small qR in I and aVL',
      'Initial broad pathological Q waves (>=40 ms duration, QS or Qr complex without an initial r wave) in leads II, III, and aVF',
      'QRS duration of 108 ms with R-peak time >=45 ms in lead aVL',
      'Normal positive P wave in lead II with PR interval 168 ms',
      'Sokolow-Lyon index of 28 mm in V1 and V5',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In isolated LAFB, initial septal and inferior-posterior activation via the intact left posterior fascicle produces an initial SMALL r wave in leads II, III, and aVF (rS pattern) and a small q wave in leads I and aVL (qR pattern). By contrast, transmural inferior myocardial infarction abolishes the initial inferior electrical forces, producing initial pathological Q waves (QS or Qr, >=40 ms wide) in leads II, III, and aVF that also shift the mean frontal QRS axis leftward.',
    incorrectOptionExplanations: {
      '0': 'rS in II, III, aVF and qR in I, aVL is the classic signature of LAFB, NOT prior inferior MI.',
      '1': 'Correct: initial pathological Q waves (loss of initial r wave) in II, III, and aVF point to prior inferior MI rather than isolated LAFB.',
      '2': 'Delayed intrinsicoid deflection (R-peak time >=45 ms) in aVL with QRS <120 ms is a formal AHA/ACC/HRS criterion for LAFB.',
      '3': 'Sinus P waves and normal PR occur in both conditions and do not differentiate them.',
      '4': 'Sokolow-Lyon 28 mm is below the 35 mm LVH threshold and does not distinguish inferior MI from LAFB.',
    },
    pathophysiology:
      'Transmural inferior scar creates an electrical window directed away from the inferior leads from the onset of ventricular depolarisation (initial Q wave), whereas LAFB preserves initial inferiorly directed r-wave depolarisation before superior-leftward terminal forces dominate.',
    clinicalManagementImplications:
      'Differentiating prior silent inferior MI from benign leftward axis/LAFB changes secondary prevention targets (strict LDL-C <1.4 mmol/L, antiplatelet therapy, and echocardiographic assessment of inferior wall motion and LVEF).',
    examinationPearl:
      'LAFB has an initial little "r" (rS) in II, III, aVF; Inferior MI wipes out that initial "r" leaving a broad Q (QS/Qr) in II, III, aVF!',
    commonExaminationTrap:
      'Calling an inferior QS pattern "LAFB" (pseudo-LAFB) or missing an inferior MI coexisting with LAFB.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    guidelineIds: [
      { id: 'aha-acc-2023-ccd', section: 'ECG evidence of prior myocardial infarction' },
      { id: 'esc-2024-ccs', section: 'Baseline ECG evaluation in suspected CCS' },
    ],
    structuredOverrides: {
      qrsMorphology: 'Inspect initial deflection in II, III, aVF: preserved small r (rS) = LAFB; absent r with broad Q (QS/Qr) = prior inferior MI.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-013',
    caseKey: 'ECG_002',
    ecgDomain: 'diagnosis',
    title: 'Leftward QRS Axis in Congenital Heart Disease — Ostium Primum ASD vs Ostium Secundum ASD',
    scenarioBody:
      'A 31-year-old woman with a fixed widely split second heart sound and a soft 2/6 systolic ejection murmur at the upper left sternal border has a resting 12-lead ECG showing sinus rhythm with a leftward frontal QRS axis (linked recording concept) alongside incomplete right bundle branch block and mild PR prolongation (210 ms). Which congenital cardiac lesion is most characteristically associated with this exact ECG triad of leftward/superior QRS axis + incomplete RBBB + first-degree AV block?',
    patientDemographics: '31-year-old female with fixed split S2',
    medicalHistory: 'Progressive mild exertional dyspnoea over 2 years; no prior cardiac surgery.',
    clinicalExamination: 'BP 116/72 mmHg, HR 74 bpm, fixed widely split S2, RV heave, soft systolic murmur at ULSB.',
    investigations: [
      { parameter: 'ECG frontal axis', siValue: 'Leftward / superior axis', flag: 'High' },
      { parameter: 'ECG conduction', siValue: 'Incomplete RBBB + PR 210 ms', flag: 'High' },
    ],
    options: [
      'Uncomplicated ostium secundum atrial septal defect',
      'Ostium primum atrial septal defect (partial atrioventricular septal defect)',
      'Sinus venosus atrial septal defect with partial anomalous pulmonary venous return',
      'Patent ductus arteriosus with small left-to-right shunt',
      'Isolated bicuspid aortic valve without coarctation',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'While ostium secundum ASD typically causes RIGHT axis deviation with incomplete RBBB (and crochetage notch in inferior leads), an ostium primum ASD (partial AVSD) displaces the AV node and His-Purkinje system inferiorly and posteriorly, resulting in early activation of the posterobasal LV and a characteristic LEFT/SUPERIOR frontal QRS axis combined with incomplete RBBB and first-degree AV block.',
    incorrectOptionExplanations: {
      '0': 'Ostium secundum ASD classically produces RIGHT axis deviation (not left axis deviation) with incomplete RBBB.',
      '1': 'Correct: ostium primum ASD (partial AVSD) classically shows left/superior QRS axis + incomplete RBBB + prolonged PR interval.',
      '2': 'Sinus venosus ASD classically shows low atrial/junctional P-wave axis (inverted P in II/III/aVF due to proximity to SA node) and rightward QRS axis.',
      '3': 'PDA produces LV volume overload/LVH with normal axis, not fixed split S2 and incomplete RBBB.',
      '4': 'Bicuspid aortic valve does not cause fixed split S2 or incomplete RBBB with superior axis.',
    },
    pathophysiology:
      'Endocardial cushion maldevelopment in ostium primum ASD elongates the His bundle and hypoplasia/displacement of the anterior-superior fascicular fibres causes counterclockwise frontal-plane activation (superior/leftward QRS axis).',
    clinicalManagementImplications:
      'Perform comprehensive echocardiography focusing on the cleft left AV valve ("mitral cleft") and AV valve regurgitation; ostium primum ASD is NOT amenable to percutaneous device closure and requires surgical repair (2020 ESC ACHD Guidelines).',
    examinationPearl:
      'ASD ECG board favourite: Secundum = Right axis + iRBBB; Primum (AVSD) = Left/superior axis + iRBBB + 1st-degree AV block (needs surgery, NOT percutaneous closure!).',
    commonExaminationTrap:
      'Referring an ostium primum ASD for percutaneous transcatheter device closure or confusing its axis with secundum ASD.',
    difficulty: 'Specialist',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2020-achd', section: 'Atrial septal defects and AVSD' },
      { id: 'aha-acc-2018-achd', section: 'Atrioventricular septal defect' },
    ],
    structuredOverrides: {
      cardiacAxis: 'Leftward/superior frontal QRS axis in a patient with fixed split S2 points strongly to ostium primum ASD (partial AVSD).',
    },
    categoryOverride: 'Congenital heart disease',
    subcategoryOverride: 'Adult Congenital Heart Disease — ASD & Partial AVSD ECG Signatures',
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-014',
    caseKey: 'ECG_002',
    ecgDomain: 'management',
    title: 'Asymptomatic Physiological Leftward Axis — Avoiding Unnecessary Electrophysiology Referral',
    scenarioBody:
      'A 59-year-old asymptomatic man with BMI 32 kg/m² and mild hypertension undergoes an annual occupational health ECG (linked recording) showing sinus rhythm at 68 bpm, PR 162 ms, QRS 94 ms, frontal QRS axis −20°, normal precordial R-wave progression, and no ST-T abnormalities. He walks 5 km daily without dyspnoea, dizziness, or syncope. What is the most appropriate next management step?',
    patientDemographics: '59-year-old asymptomatic male occupational screening',
    medicalHistory: 'Mild hypertension on ramipril 5 mg daily, BMI 32 kg/m²; no syncope or chest pain.',
    clinicalExamination: 'HR 68 bpm regular, BP 128/78 mmHg, normal cardiovascular exam.',
    investigations: [
      { parameter: 'QRS axis / duration', siValue: '−20° / 94 ms', referenceRange: '−30° to +90° / <120 ms', flag: 'Normal' },
    ],
    options: [
      'Refer urgently for diagnostic electrophysiology study and HV interval measurement',
      'Order 14-day ambulatory patch monitoring to screen for intermittent complete heart block',
      'Discontinue ramipril because ACE inhibitors worsen leftward axis deviation',
      'Reassure the patient that an axis of −20° with narrow QRS is within the normal adult range (−30° to +90°) and continue routine hypertension/weight management',
      'Implant an implantable loop recorder to exclude paroxysmal infranodal block',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'A frontal QRS axis of −20° lies strictly within the normal adult range (−30° to +90°). Mild physiological leftward shift is common with advancing age and elevated diaphragm/obesity (horizontal anatomical heart position). With a narrow QRS (<120 ms), normal PR, and zero symptoms, no further electrophysiological investigation is indicated.',
    incorrectOptionExplanations: {
      '0': 'Invasive EP study is completely unwarranted in an asymptomatic patient with a normal narrow-QRS ECG.',
      '1': 'Ambulatory monitoring is reserved for unexplained syncope, presyncope, or high-grade conduction disease.',
      '2': 'ACE inhibitors have no adverse effect on His-Purkinje conduction and remain first-line antihypertensive therapy.',
      '3': 'Correct: −20° is physiologically normal; reassure and focus on guideline cardiovascular risk factor control.',
      '4': 'ILR is indicated for unexplained recurrent syncope or high-risk bifascicular block with syncope, not a normal resting ECG.',
    },
    pathophysiology:
      'Elevated diaphragmatic contour in central adiposity and age-related leftward cardiac rotation orient the anatomical LV apex more horizontally without any His-Purkinje conduction pathology.',
    clinicalManagementImplications:
      'Avoid over-investigating physiological leftward axis (0° to −30°); focus clinical care on evidence-based BP and lipid/lifestyle management.',
    examinationPearl:
      'Normal adult frontal QRS axis extends all the way to −30° (not 0°); axes between 0° and −30° are physiological, not pathological LAD.',
    commonExaminationTrap:
      'Treating a frontal axis of −15° or −20° as pathological left axis deviation and initiating unnecessary rhythm surveillance.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    guidelineIds: [
      { id: 'esc-2024-htn', section: 'ECG target-organ assessment in hypertension' },
      { id: 'esc-2021-pacing-crt', section: 'Evaluation of asymptomatic conduction variants' },
    ],
    structuredOverrides: {
      cardiacAxis: '−20° (within normal −30° to +90° adult range).',
      nextManagementStep: 'Reassurance and routine blood pressure/weight optimisation.',
    },
  }),

  buildExpansionEcgQuestion({
    id: 'ECG-EXP-015',
    caseKey: 'ECG_002',
    ecgDomain: 'measurement',
    title: 'ECG Axis Assessment in Pregnancy — Physiological Leftward Shift vs Peripartum Pathology',
    scenarioBody:
      'A 32-year-old woman at 34 weeks of gestation in an uncomplicated singleton pregnancy undergoes a 12-lead ECG for brief benign palpitations. The trace shows sinus rhythm at 86 bpm with a mild leftward frontal QRS axis shift of ~15° compared with her pre-pregnancy baseline (linked leftward-axis reference concept), a small narrow Q wave (<30 ms) and flat/inverted T wave isolated to lead III, and normal PR/QRS/QTc intervals. According to the 2025 ESC Guidelines for Cardiovascular Diseases during Pregnancy, which statement accurately interprets these findings?',
    patientDemographics: '32-year-old pregnant female at 34 weeks gestation',
    medicalHistory: 'Healthy primigravida, normotensive, no dyspnoea, orthopnoea, or chest pain.',
    clinicalExamination: 'HR 86 bpm regular, BP 112/68 mmHg, soft 2/6 systolic flow murmur, clear lungs.',
    investigations: [
      { parameter: 'Frontal QRS axis', siValue: 'Leftward shift by 15° (axis −10°)', flag: 'Normal' },
      { parameter: 'Lead III finding', siValue: 'Small narrow Q wave and isolated T-wave inversion in lead III only', flag: 'Normal' },
    ],
    options: [
      'A 15° leftward frontal axis shift and small Q wave/T inversion isolated to lead III are normal physiological ECG changes of late pregnancy due to diaphragmatic elevation',
      'Any T-wave inversion in lead III during pregnancy is diagnostic of acute pulmonary embolism and mandates immediate CTPA',
      'A resting heart rate of 86 bpm in the third trimester indicates inappropriate sinus tachycardia requiring ivabradine',
      'Leftward axis shift in the third trimester is specific for peripartum cardiomyopathy and requires immediate delivery',
      'A narrow Q wave in lead III with normal leads II and aVF confirms silent prior inferior myocardial infarction',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In late pregnancy, upward displacement of the diaphragm by the gravid uterus rotates the heart horizontally and leftward, causing a physiological 15–20° leftward QRS axis shift, small narrow Q waves and T-wave inversion isolated to lead III (and sometimes aVF/V1–V2), and a physiological 10–20 bpm rise in resting sinus heart rate.',
    incorrectOptionExplanations: {
      '0': 'Correct: mild leftward axis shift (15–20°), modest resting sinus rate increase, and isolated lead III small Q/T-wave inversion are classic normal pregnancy ECG changes.',
      '1': 'Isolated lead III T-wave inversion is a normal positional variant in pregnancy; PE is considered when accompanied by tachycardia, hypoxia, dyspnoea, or V1–V4 T-wave inversions.',
      '2': 'Resting heart rate physiologically rises by 10–20 bpm in pregnancy; moreover ivabradine is contraindicated in pregnancy due to teratogenicity.',
      '3': 'Peripartum cardiomyopathy presents with HF symptoms, congestion, and reduced LVEF, not an isolated 15° positional axis shift.',
      '4': 'An isolated narrow Q wave (<30 ms) in lead III alone is positional (often disappearing on deep inspiration) and does not represent inferior MI.',
    },
    pathophysiology:
      'Gravid uterine elevation shifts the left hemidiaphragm superiorly, displacing the cardiac apex laterally and superiorly so the mean QRS vector shifts leftward by ~15–20°.',
    clinicalManagementImplications:
      'Reassure when clinical examination is normal and no red-flag symptoms (dyspnoea, orthopnoea, syncope, chest pain, sustained arrhythmia) are present; avoid teratogenic drugs such as ivabradine or ACEi/ARBs.',
    examinationPearl:
      'Normal late-pregnancy ECG = +10–20 bpm HR, ~15° leftward axis shift, small Q + inverted T in lead III (positional — improves with deep inspiration).',
    commonExaminationTrap:
      'Misinterpreting positional lead III Q/T-wave changes in a healthy 34-week pregnant woman as inferior MI or acute PE.',
    difficulty: 'Specialist',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    guidelineIds: [{ id: 'esc-2025-pregnancy', section: 'Physiological cardiovascular and ECG adaptations in pregnancy' }],
    structuredOverrides: {
      cardiacAxis: 'Physiological 15° leftward shift in late pregnancy (gravid diaphragmatic elevation).',
      tWaveAbnormalities: 'Isolated positional lead III T-wave inversion is a normal pregnancy variant.',
    },
    categoryOverride: 'Pregnancy and heart disease',
    subcategoryOverride: 'Physiological ECG Adaptations in Pregnancy',
  }),
];
