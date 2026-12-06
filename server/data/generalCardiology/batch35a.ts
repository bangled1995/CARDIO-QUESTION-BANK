import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_35A_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1701',
    batchId: 'phase-7a-batch-35',
    title: 'Wellens syndrome ECG pattern: critical proximal LAD stenosis and contraindication to stress testing',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk unstable angina ECG recognition',
    learningObjective: 'Recognise Wellens Type A/B precordial T-wave patterns during a pain-free interval as critical proximal LAD stenosis requiring early inpatient angiography and avoiding provocative stress testing.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 80,
    patientDemographics: '57-year-old man',
    medicalHistory: 'Hypertension and smoking; experienced 25 minutes of severe substernal chest tightness at rest 3 hours ago, now completely pain-free in the emergency department.',
    clinicalExamination: 'Pain-free, BP 132/78 mmHg, HR 68 bpm, normal heart sounds, clear chest.',
    clinicalVignette: 'The pain-free 12-lead ECG reveals normal sinus rhythm, preserved precordial R-wave progression without pathologic Q waves, minimal ST-segment elevation (<1 mm), and strikingly deep, symmetrical T-wave inversions across leads V1 through V4 (preceded on an ambulance strip by biphasic plus-minus T waves in V2–V3). High-sensitivity troponin I is only mildly elevated at 42 ng/L (ULN <34).',
    investigations: [
      { label: 'Pain-free 12-lead ECG', value: 'Deep symmetrical T-wave inversions V1–V4 (Wellens Type B, evolved from biphasic Type A V2–V3); preserved R waves, no Q waves', abnormal: true },
      { label: 'High-sensitivity troponin I', value: '42 ng/L (borderline/mildly elevated)', abnormal: true }
    ],
    options: [
      'Admit for dual antiplatelet/anticoagulant ACS therapy and early inpatient invasive coronary angiography for suspected critical proximal LAD stenosis (Wellens syndrome), while STRICTLY AVOIDING provocative exercise or pharmacologic stress testing',
      'Discharge home directly with an outpatient Bruce protocol treadmill stress test tomorrow because he is completely pain-free with near-normal troponin',
      'Perform immediate high-dose dobutamine stress echocardiography in the emergency department to verify reversible anterior ischaemia',
      'Reassure that deep precordial T-wave inversion during pain resolution represents benign pericarditis resolution',
      'Administer intravenous tenecteplase immediately because Wellens pattern is a contraindication to angiography'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Wellens syndrome — biphasic (positive-then-negative) T waves in V2–V3 (Type A) or deep, symmetrical T-wave inversions in V1–V4 (Type B) recorded during a PAIN-FREE interval with preserved R waves, absent Q waves, and normal or minimally elevated troponin — is highly specific (~86–90%) for critical (>=90%) proximal left anterior descending artery stenosis with transient spontaneous reperfusion. Provocative stress testing (exercise treadmill or dobutamine) is strictly CONTRAINDICATED because demand surge can precipitate acute proximal LAD re-occlusion, massive anterior STEMI, and sudden cardiac arrest; early inpatient invasive coronary angiography and revascularisation are indicated.',
    incorrectOptionExplanations: {
      '1': 'Sending a patient with Wellens syndrome for an exercise treadmill test risks fatal acute proximal LAD occlusion and anterior STEMI/VF arrest.',
      '2': 'Dobutamine stress testing carries the same catastrophic risk of precipitating acute anterior infarction in critical proximal LAD stenosis.',
      '3': 'Pericarditis produces diffuse concave ST elevation followed by diffuse T-wave inversions across limb and precordial leads rather than localised deep symmetrical V1–V4 T-wave inversions following unstable angina.',
      '4': 'Fibrinolysis is contraindicated in NSTE-ACS / Wellens syndrome (harmful, Class III) and angiography is the definitive diagnostic and therapeutic pathway.'
    },
    pathophysiology: 'Transient subtotal occlusion and spontaneous partial reperfusion of a critical proximal LAD plaque induce anterior subepicardial myocardial oedema and delayed repolarisation that manifests as deep T-wave inversions once pain subsides (pseudonormalising back to upright T waves if angina recurs!).',
    clinicalReasoning: 'Recent rest angina + pain-free interval + biphasic Type A -> deep symmetric Type B T-wave inversions V1–V4 + near-normal troponin = Wellens syndrome -> admit + ACS therapy + early inpatient angiography; NEVER stress test.',
    clinicalManagementImplications: 'Be alert to "pseudonormalisation" of Wellens T waves if chest pain recurs — upright T waves during recurrent pain actually signify acute proximal LAD re-occlusion requiring immediate cath lab activation!',
    examinationPearl: 'Wellens syndrome (pain-free biphasic V2–V3 or deep symmetrical inverted V1–V4 T waves, preserved R waves) = critical proximal LAD stenosis -> early angiography, NEVER stress test!',
    commonExaminationTrap: 'Ordering an exercise stress test because the patient is currently pain-free with near-normal troponin.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1702',
    batchId: 'phase-7a-batch-35',
    title: 'Modified Smith-Sgarbossa criteria for diagnosing acute STEMI in pre-existing left bundle branch block',
    category: 'Acute coronary syndromes',
    subcategory: 'Conduction-disturbed STEMI ECG diagnosis',
    learningObjective: 'Apply Sgarbossa and modified Smith-Sgarbossa proportionality criteria (concordant STE >=1 mm, concordant STD V1–V3 >=1 mm, or discordant ST/S ratio <=-0.25) to diagnose acute coronary occlusion in LBBB.',
    difficulty: 'Advanced',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '74-year-old woman',
    medicalHistory: 'Chronic stable left bundle branch block (documented on clinic ECG 2 years ago); presents with 40 minutes of severe crushing chest pain, nausea, and diaphoresis.',
    clinicalExamination: 'BP 102/64 mmHg, HR 98 bpm, clammy, mild bibasal crackles.',
    clinicalVignette: 'The emergency 12-lead ECG demonstrates her baseline LBBB (QRS 148 ms). In leads V2 and V3, deep S waves measure 12 mm with 4 mm of discordant ST-segment elevation (ST/S ratio = -0.33). Additionally, lead V5 shows 1.5 mm of ST-segment elevation concordant with the predominantly positive upright QRS complex.',
    investigations: [
      { label: 'Lead V5 (positive QRS)', value: '1.5 mm CONCORDANT ST-segment elevation (Sgarbossa 5 points)', abnormal: true },
      { label: 'Leads V2–V3 (negative S wave 12 mm)', value: '4 mm discordant ST elevation -> ST/S ratio = 4 / -12 = -0.33 (modified Smith-Sgarbossa <=-0.25 positive)', abnormal: true },
      { label: 'Prior ECG comparison', value: 'LBBB is chronic (present 2 years ago), NOT new-onset', abnormal: false }
    ],
    options: [
      'Exclude STEMI because LBBB is pre-existing rather than new-onset and wait 6 hours for serial troponin trends',
      'Activate the primary PCI catheterisation laboratory immediately because BOTH concordant ST elevation >=1 mm in lead V5 AND excessive discordant ST elevation (ST/S ratio <=-0.25 in V2–V3) meet Sgarbossa / modified Smith-Sgarbossa criteria for acute coronary occlusion',
      'Require discordant ST elevation to exceed 10 mm in V2 before considering acute myocardial infarction in LBBB',
      'Diagnose benign secondary repolarisation abnormality of chronic LBBB because concordant ST elevation in V5 is normal in LBBB',
      'Perform urgent outpatient CT coronary angiography once pain resolves'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In uncomplicated LBBB, repolarisation follows the rule of "appropriate discordance" — ST segments deviate modestly OPPOSITE to the terminal QRS vector (never concordantly, and generally <25% of the preceding S-wave depth). Per ESC 2023 and ACC/AHA 2025 ACS guidelines, chronic LBBB NEVER excludes STEMI; instead, Sgarbossa / modified Smith-Sgarbossa criteria identify acute occlusion with >90% specificity and ~80% sensitivity: (1) concordant ST elevation >=1 mm in any lead with positive QRS (5 points — present in V5!), (2) concordant ST depression >=1 mm in V1–V3 (3 points), OR (3) proportionally excessive discordant ST elevation with ST/S ratio <=-0.25 (here 4/-12 = -0.33, much more sensitive than the original fixed >=5 mm rule). Immediate primary PCI activation is mandatory.',
    incorrectOptionExplanations: {
      '0': 'Chronic LBBB does not protect against acute coronary occlusion, and modern guidelines discarded "new LBBB = automatic STEMI" in favour of Sgarbossa / Smith-Sgarbossa criteria plus clinical ischaemia/haemodynamic instability.',
      '2': 'Waiting for 10 mm discordant elevation misses most occlusions; modified Smith-Sgarbossa replaces the insensitive fixed 5 mm rule with the proportional ST/S ratio <=-0.25.',
      '3': 'ST elevation CONCORDANT with an upright QRS complex in LBBB is NEVER normal — it carries 5 Sgarbossa points and ~98% specificity for acute coronary occlusion.',
      '4': 'CT angiography has zero role in acute ongoing STEMI with hypotension and positive Sgarbossa criteria.'
    },
    pathophysiology: 'Transmural injury currents from acute epicardial coronary occlusion override the secondary opposite-polarity repolarisation forces of LBBB, pulling the ST segment concordantly upward in lateral leads or pushing precordial discordant elevation past 25% of the S-wave amplitude.',
    clinicalReasoning: 'Ongoing crushing pain + chronic LBBB + 1.5 mm concordant STE in V5 (5 pts) + V2–V3 ST/S ratio -0.33 (<= -0.25) = unequivocal acute occlusion STEMI -> activate cath lab immediately.',
    clinicalManagementImplications: 'The same modified Smith-Sgarbossa criteria also apply reliably to right ventricular-paced rhythms (where Barcelona / Smith-Sgarbossa algorithms detect acute occlusion without delaying PCI).',
    examinationPearl: 'Modified Smith-Sgarbossa criteria in LBBB / RV-paced rhythm: (1) concordant STE >=1 mm, (2) concordant STD >=1 mm in V1–V3, OR (3) discordant ST/S ratio <=-0.25 -> IMMEDIATE primary PCI!',
    commonExaminationTrap: 'Dismissing STEMI because LBBB is "old" or failing to recognise that concordant ST elevation in V5 is always pathological in LBBB.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1703',
    batchId: 'phase-7a-batch-35',
    title: 'Antithrombotic management and imaging surveillance for acute post-STEMI left ventricular mural thrombus',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-infarction thromboembolic complications',
    learningObjective: 'Initiate therapeutic oral anticoagulation (VKA or DOAC) for at least 3–6 months alongside abbreviated triple therapy and repeat imaging reassessment for post-STEMI LV thrombus.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Late-presenting anterior STEMI (11 hours from symptom onset) treated with primary PCI (DES) to the proximal LAD; currently taking aspirin 75 mg and ticagrelor 90 mg twice daily.',
    clinicalExamination: 'Pain-free, BP 114/70 mmHg, HR 72 bpm, no neurological deficit.',
    clinicalVignette: 'Predischarge contrast-enhanced transthoracic echocardiography on Day 3 reveals akinesis of the LV apex and distal anterior wall (LVEF 34%) with a newly formed 18 x 12 mm mobile protruding mural thrombus adherent to the LV apex.',
    investigations: [
      { label: 'Contrast echocardiography', value: 'LVEF 34%, apical akinesis, 18 x 12 mm protruding apical LV mural thrombus', abnormal: true },
      { label: 'Current antiplatelets', value: 'Aspirin 75 mg + ticagrelor 90 mg BD (fresh proximal LAD DES)', abnormal: false }
    ],
    options: [
      'Continue aspirin plus ticagrelor dual antiplatelet therapy alone without anticoagulation because ticagrelor dissolves intraventricular fibrin clots',
      'Stop all antiplatelet therapy immediately on Day 3 post-LAD DES and give warfarin monotherapy alone',
      'Initiate therapeutic oral anticoagulation (VKA target INR 2.0–3.0 or DOAC per ESC 2023 / AHA 2022 scientific statement) for at least 3–6 months with repeat contrast echo or CMR before stopping, while switching ticagrelor to clopidogrel and keeping triple therapy brief (<=1–4 weeks) followed by OAC + clopidogrel + PPI to minimise bleeding',
      'Perform urgent surgical open left ventriculotomy and thrombectomy on Day 3 post-STEMI as first-line therapy',
      'Administer full-dose systemic intravenous alteplase to lyse the apical thrombus'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Acute anterior STEMI with apical akinesis (Virchow triad: stasis, endothelial injury, hypercoagulability) carries ~5–15% risk of LV mural thrombus and ~10–15% risk of embolic stroke without anticoagulation. ESC 2023 ACS guidelines (Class IIa) and AHA guidance recommend therapeutic oral anticoagulation (either VKA target INR 2.0–3.0 or a DOAC, which shows comparable thrombus resolution with lower bleeding in contemporary randomised/meta-analytic cohorts) for 3–6 months, guided by repeat contrast echocardiography or CMR (the gold standard for LV thrombus) before cessation. Because the patient has a fresh proximal LAD DES, switching potent ticagrelor to clopidogrel and limiting triple therapy (OAC + aspirin + clopidogrel) to a short duration (typically 1 week up to 1 month depending on ischaemic/bleeding balance) followed by OAC + clopidogrel plus a PPI prevents both stent thrombosis and fatal bleeding.',
    incorrectOptionExplanations: {
      '0': 'Antiplatelet therapy alone does NOT prevent fibrin-rich ventricular mural thrombus embolisation or achieve reliable thrombus resolution.',
      '1': 'Stopping all antiplatelet therapy 3 days after proximal LAD DES implantation causes catastrophic acute stent thrombosis.',
      '3': 'Surgical thrombectomy in acute STEMI carries prohibitively high perioperative mortality and is reserved only for rare cases already undergoing urgent cardiac surgery.',
      '4': 'Systemic thrombolysis for an 18 mm mobile LV thrombus risks fragmenting the clot into a massive embolic stroke and severe intracranial haemorrhage.'
    },
    pathophysiology: 'Apical dyskinesis/akinesis creates stagnant blood pooling over necrotic subendocardial collagen, activating the coagulation cascade to form fibrin-rich mural thrombus susceptible to systemic arterial embolisation.',
    clinicalReasoning: 'Fresh proximal LAD DES + protruding 18 mm apical LV thrombus = initiate OAC (VKA or DOAC) for 3–6 mo + switch ticagrelor -> clopidogrel + brief triple therapy -> OAC + clopidogrel + PPI + repeat contrast echo/CMR before stopping OAC.',
    clinicalManagementImplications: 'If repeat imaging at 3–6 months confirms complete thrombus resolution AND improved apical contractility, OAC can be discontinued while continuing antiplatelet therapy; if thrombus persists or severe apical aneurysm/akinesis remains, consider extended OAC.',
    examinationPearl: 'Post-anterior STEMI LV thrombus + fresh DES: give OAC (VKA or DOAC) x 3–6 mo + repeat contrast echo/CMR; step down ticagrelor/prasugrel -> clopidogrel with brief triple therapy + PPI!',
    commonExaminationTrap: 'Keeping potent ticagrelor in triple therapy with OAC (major bleeding hazard!) or treating an apical LV thrombus with DAPT alone.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['echo', 'cmr', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1704',
    batchId: 'phase-7a-batch-35',
    title: 'Early cardiac MRI as the pivotal diagnostic test in working-diagnosis MINOCA',
    category: 'Acute coronary syndromes',
    subcategory: 'MINOCA diagnostic algorithm',
    learningObjective: 'Prioritise early cardiac MRI within 1–2 weeks in working-diagnosis MINOCA to distinguish true ischaemic infarction from myocarditis and Takotsubo syndrome and avoid inappropriate lifelong DAPT.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate next investigation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '44-year-old woman',
    medicalHistory: 'No traditional cardiovascular risk factors; presented with acute substernal chest pain, dynamic anterolateral T-wave inversion, and a rise-and-fall high-sensitivity troponin I peaking at 1,850 ng/L.',
    clinicalExamination: 'Pain-free, BP 116/72 mmHg, HR 72 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Urgent invasive coronary angiography reveals completely smooth, unobstructed epicardial coronary arteries (<20% luminal irregularities) with TIMI 3 flow and no visible dissection or distal embolus. Transthoracic echocardiography shows normal LV wall thickness and preserved LVEF (56%) without clear regional wall-motion abnormality. She carries a working diagnosis of MINOCA.',
    investigations: [
      { label: 'High-sensitivity troponin I', value: 'Rise-and-fall pattern peaking at 1,850 ng/L', abnormal: true },
      { label: 'Coronary angiography', value: 'Unobstructed smooth epicardial coronary arteries (<20% stenosis)', abnormal: false },
      { label: 'Echocardiography', value: 'LVEF 56%, no obvious wall-motion defect', abnormal: false }
    ],
    options: [
      'Prescribe empiric 12-month dual antiplatelet therapy (aspirin plus ticagrelor) and discharge without further diagnostic imaging',
      'Perform routine repeat coronary angiography in 4 weeks without myocardial tissue characterisation',
      'Stop all investigation and reassure that unobstructed coronaries prove non-cardiac musculoskeletal pain',
      'Perform early cardiac MRI (with T2 oedema, T1/ECV mapping, and LGE, ideally within 7–14 days) as the Class I pivotal investigation to reclassify working-diagnosis MINOCA into true ischaemic infarction (subendocardial/transmural LGE), acute myocarditis (subepicardial/mid-wall LGE), or Takotsubo syndrome (diffuse oedema without LGE), tailoring therapy strictly to the final aetiology',
      'Initiate empirical lifelong therapeutic warfarin for presumed coronary thromboembolism without further imaging'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'MINOCA is a WORKING DIAGNOSIS, never a final diagnosis! Per ESC 2023 ACS guidelines (Class I, Level B), early cardiac MRI (ideally within 1–2 weeks before transient myocardial oedema resolves) is the single highest-yield diagnostic test, establishing a definitive diagnosis in ~75–85% of cases: subendocardial/transmural LGE proves true ischaemic MI (prompting OCT/vasospasm/thrombophilia evaluation and secondary CAD prevention), subepicardial/mid-wall LGE with T2 oedema diagnoses acute myocarditis (excluding true ischaemic MINOCA and avoiding unnecessary DAPT!), and circumferential apical/mid-ventricular oedema with NO LGE confirms Takotsubo syndrome.',
    incorrectOptionExplanations: {
      '0': 'Blindly giving 12 months of potent DAPT without knowing whether the cause is myocarditis, Takotsubo, vasospasm, or plaque disruption exposes non-ischaemic patients to avoidable bleeding while missing targeted disease therapy.',
      '1': 'Repeating plain angiography cannot visualise myocardial tissue oedema or non-ischaemic LGE scar patterns.',
      '2': 'A rise-and-fall troponin of 1,850 ng/L proves acute myocardial injury and carries real prognostic risk; dismissing it as musculoskeletal pain is dangerous.',
      '4': 'Empirical lifelong warfarin without proving thromboembolism or atrial fibrillation is inappropriate and risky.'
    },
    pathophysiology: 'LGE distribution directly mirrors pathophysiology: coronary ischaemia marches outward from the subendocardium (wavefront phenomenon), myocarditis targets the subepicardium/mid-wall, and Takotsubo causes reversible catecholamine-mediated myocardial oedema without myocyte necrosis (no LGE).',
    clinicalReasoning: 'Working-diagnosis MINOCA (rise/fall troponin + <50% unobstructed coronaries) -> Class I early CMR (within 1–2 weeks) to separate true ischaemic MINOCA from myocarditis/Takotsubo before committing to long-term treatment.',
    clinicalManagementImplications: 'If CMR confirms true ischaemic subendocardial LGE, combine intravascular imaging (OCT for occult plaque rupture/erosion/SCAD) and/or functional spasm/microvascular testing as indicated.',
    examinationPearl: 'MINOCA is a WORKING diagnosis! Class I next test = early Cardiac MRI (within 1–2 weeks): subendocardial LGE = ischaemic MI; subepicardial/mid-wall LGE = myocarditis; diffuse oedema/no LGE = Takotsubo.',
    commonExaminationTrap: 'Treating all working-diagnosis MINOCA empirically with 12-month aspirin + ticagrelor without performing early CMR.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'lake-louise-2018-myocarditis-cmr', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['cmr', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1705',
    batchId: 'phase-7a-batch-35',
    title: 'CABG versus multivessel PCI in diabetic multivessel coronary artery disease (FREEDOM trial)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation in diabetes mellitus',
    learningObjective: 'Apply FREEDOM trial evidence and Class I ESC/ACC-AHA guidelines recommending CABG over PCI for patients with diabetes and complex multivessel CAD involving the LAD.',
    difficulty: 'Foundation',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Type 2 diabetes mellitus (HbA1c 64 mmol/mol) on metformin, empagliflozin, and semaglutide; persistent CCS Class III angina on optimal antianginal therapy; low surgical risk (STS score 1.4%).',
    clinicalExamination: 'BP 128/76 mmHg, HR 62 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Coronary angiography demonstrates diffuse three-vessel coronary artery disease involving a 90% proximal LAD lesion, an 85% proximal LCx lesion, and an 85% mid-RCA lesion (SYNTAX score 29). Echocardiography shows preserved LVEF of 56%. The Heart Team discusses CABG versus multivessel drug-eluting stent PCI.',
    investigations: [
      { label: 'Coronary anatomy', value: 'Diffuse three-vessel CAD involving proximal LAD, LCx, and RCA; SYNTAX score 29', abnormal: true },
      { label: 'Comorbidities & surgical risk', value: 'Type 2 diabetes mellitus; low surgical risk (STS 1.4%), LVEF 56%', abnormal: true }
    ],
    options: [
      'Multivessel drug-eluting stent PCI is superior to CABG for reducing all-cause mortality and myocardial infarction in diabetic three-vessel CAD',
      'CABG and PCI have identical 5-year all-cause mortality and MI rates across all diabetic three-vessel CAD regardless of SYNTAX score',
      'Diabetes mellitus is an absolute contraindication to left internal mammary artery (LIMA) grafting',
      'Perform balloon angioplasty without stents to avoid diabetic in-stent restenosis',
      'Recommend CABG (with LIMA-to-LAD grafting) over multivessel PCI (Class I, Level A), because the FREEDOM trial and long-term follow-up demonstrated significantly lower all-cause mortality and myocardial infarction with CABG despite a modestly higher early stroke rate'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'In the landmark FREEDOM trial (n=1,900 diabetic patients with multivessel CAD, predominantly 3-vessel disease), surgical CABG significantly reduced the primary composite of all-cause death, non-fatal MI, or non-fatal stroke at 5 years (18.7% vs 26.6%, p=0.005) — driven by large reductions in BOTH myocardial infarction (6.0% vs 13.9%) and all-cause mortality (10.9% vs 16.3%, sustained at 8-year FREEDOM Follow-On) — outweighing a modest increase in stroke (5.2% vs 2.4%). Both ESC 2024 CCS and AHA/ACC 2023 CCD guidelines assign CABG a Class I (Level A) recommendation over PCI in diabetic patients with multivessel CAD (especially involving the LAD) who are suitable surgical candidates.',
    incorrectOptionExplanations: {
      '0': 'FREEDOM proved the exact opposite: CABG beat DES PCI convincingly for both all-cause death and myocardial infarction in diabetic multivessel CAD.',
      '1': 'The survival and MI advantage of CABG in FREEDOM persisted across ALL SYNTAX score tertiles in diabetic multivessel disease.',
      '2': 'Left internal mammary artery (LIMA)-to-LAD grafting is the gold-standard conduit with >90% 10-year patency in diabetic patients (note: skeletonised single LIMA reduces sternal wound risk compared with pedicled bilateral IMA in obese poorly controlled diabetics).',
      '3': 'Plain balloon angioplasty has unacceptable acute recoil and >40% restenosis in diabetic CAD.'
    },
    pathophysiology: 'Diabetic atherosclerosis is characteristically diffuse, lipid-rich, and accelerates neoatherosclerosis/in-stent restenosis; a surgical bypass graft (especially LIMA-to-LAD) protects the entire distal vessel against future upstream proximal plaque ruptures, whereas focal stents only scaffold individual stenoses.',
    clinicalReasoning: 'Diabetes mellitus + diffuse 3-vessel CAD involving proximal LAD + SYNTAX 29 + low surgical risk = textbook FREEDOM Class I indication for CABG (with LIMA-to-LAD).',
    clinicalManagementImplications: 'Pair CABG with lifelong high-intensity statin, SGLT2i/GLP-1 RA, antiplatelet therapy, and strict glycaemic/BP optimisation.',
    examinationPearl: 'FREEDOM trial (Diabetes + multivessel CAD): CABG beats PCI for all-cause mortality and MI (Class I, Level A), at a small trade-off of higher perioperative stroke.',
    commonExaminationTrap: 'Choosing multivessel PCI over CABG in a low-surgical-risk diabetic patient with diffuse three-vessel CAD including proximal LAD.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-freedom', 'trial-syntax'],
    relatedModuleLinks: ['trials', 'angiography', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1706',
    batchId: 'phase-7a-batch-35',
    title: 'Anatomical complexity (SYNTAX score) guiding CABG versus PCI in unprotected left main coronary artery disease (EXCEL / NOBLE)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Left main coronary artery revascularisation',
    learningObjective: 'Integrate SYNTAX score, EXCEL, and NOBLE findings to counsel accurately on PCI versus CABG in unprotected left main CAD across low versus high anatomical complexity.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 100,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Non-diabetic with stable CCS Class II angina; LVEF 58%; low surgical risk (EuroSCORE II 1.1%).',
    clinicalExamination: 'BP 124/74 mmHg, HR 62 bpm, normal cardiopulmonary exam.',
    clinicalVignette: 'Coronary angiography reveals a critical 80% ostial-to-mid-shaft unprotected left main stem stenosis with NO significant distal bifurcation or multivessel disease (SYNTAX score 16). In contrast, the next patient on the Heart Team list has distal left main trifurcation disease plus calcified three-vessel disease (SYNTAX score 38) and low surgical risk.',
    investigations: [
      { label: 'Patient 1 (ostial/shaft LM)', value: 'Isolated 80% ostial-shaft LM stenosis; SYNTAX score 16 (low <=22)', abnormal: true },
      { label: 'Patient 2 (complex LM + 3VD)', value: 'Distal LM trifurcation + calcified 3-vessel CAD; SYNTAX score 38 (high >=33)', abnormal: true }
    ],
    options: [
      'For Patient 1 (low SYNTAX <=22, ostial/shaft LM), BOTH CABG and PCI are Class I options with comparable 5-year all-cause mortality (PCI offering faster recovery/lower periprocedural stroke, CABG offering lower spontaneous MI and repeat revascularisation); whereas for Patient 2 (high SYNTAX >=33), CABG is Class I preferred over PCI (ESC Class III against PCI if surgical candidate)',
      'Unprotected left main PCI is strictly prohibited (Class III) regardless of SYNTAX score or ostial/shaft anatomy',
      'PCI is superior to CABG for reducing spontaneous MI and repeat revascularisation in high SYNTAX (>=33) complex left main plus 3-vessel disease',
      'Both patients should be managed with optimal medical therapy alone because ISCHEMIA proved left main stenosis does not benefit from revascularisation',
      'In the NOBLE trial, PCI proved superior to CABG for 5-year MACCE in left main disease'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Anatomical complexity (SYNTAX score) and Heart Team shared decision-making govern unprotected left main revascularisation (supported by the individual-patient meta-analysis of SYNTAX, PRECOMBAT, NOBLE, and EXCEL, plus ESC 2024 CCS guidelines): in low anatomical complexity (SYNTAX <=22, especially ostial/mid-shaft LM like Patient 1), 5-year all-cause mortality is virtually identical between PCI and CABG (both Class I in ESC 2024), with PCI providing less invasive recovery/lower early AF and stroke while CABG achieves lower 5-year spontaneous MI and repeat revascularisation. Conversely, in high anatomical complexity (SYNTAX >=33 like Patient 2), CABG delivers superior survival and markedly fewer ischaemic/revascularisation events (Class I for CABG; PCI avoided if surgically eligible).',
    incorrectOptionExplanations: {
      '1': 'ESC 2024 CCS guidelines endorse BOTH CABG (Class I, Level A) and PCI (Class I, Level A) for low-complexity (SYNTAX <=22) unprotected left main CAD in suitable patients.',
      '2': 'In high-complexity SYNTAX >=33 disease, CABG clearly outperforms PCI for mortality, spontaneous MI, and repeat revascularisation.',
      '3': 'The ISCHEMIA trial EXPLICITLY EXCLUDED >=50% unprotected left main stenosis using pre-randomisation blinded CCTA; left main stenosis >=50% remains a Class I prognostic indication for revascularisation!',
      '4': 'In NOBLE, CABG was superior to PCI for 5-year MACCE (driven by lower non-procedural MI and lower repeat revascularisation), while all-cause mortality was similar.'
    },
    pathophysiology: 'The left main stem supplies >70% of left ventricular myocardial mass; focal ostial/shaft plaques can be scaffolded durably under IVUS guidance with single-stent PCI, whereas complex calcified distal trifurcation plus diffuse 3VD is more completely and durably protected by surgical bypass conduits.',
    clinicalReasoning: 'Low SYNTAX (16, ostial/shaft LM) -> CABG or IVUS-guided PCI (both Class I; shared decision-making on trade-offs); High SYNTAX (38, distal LM + 3VD) -> CABG Class I (avoid PCI if operable).',
    clinicalManagementImplications: 'Whenever left main PCI is selected, intracoronary imaging (IVUS/OCT) is a Class I recommendation to optimise stent sizing, expansion, and ostial coverage.',
    examinationPearl: 'Unprotected Left Main CAD (excluded from ISCHEMIA!): SYNTAX <=22 -> CABG or IVUS-guided PCI (similar 5-yr mortality; CABG less spontaneous MI/revasc); SYNTAX >=33 -> CABG Class I!',
    commonExaminationTrap: 'Claiming ISCHEMIA supports medical therapy alone for left main stenosis (left main >=50% was strictly EXCLUDED from ISCHEMIA!).',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-excel', 'trial-noble', 'trial-syntax', 'trial-ischemia'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1707',
    batchId: 'phase-7a-batch-35',
    title: 'Initial conservative versus invasive strategy in stable CAD with advanced CKD (ISCHEMIA-CKD)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Chronic coronary disease in advanced renal failure',
    learningObjective: 'Apply ISCHEMIA-CKD trial findings showing no reduction in death or MI — and higher stroke and dialysis initiation — with a routine early invasive strategy in advanced CKD (eGFR <30) with stable ischaemia.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 100,
    patientDemographics: '67-year-old man',
    medicalHistory: 'Stage 4 chronic kidney disease (eGFR 21 mL/min/1.73 m2, not yet on dialysis), hypertension, and mild exertional angina (CCS Class I–II) well controlled on amlodipine, bisoprolol, aspirin, and atorvastatin.',
    clinicalExamination: 'BP 126/74 mmHg, HR 62 bpm, euvolaemic, normal heart sounds.',
    clinicalVignette: 'As part of pre-transplant evaluation, a myocardial perfusion scan shows moderate reversible inferior ischaemia (~10% LV myocardium) with normal LVEF of 58%. He has NO acute coronary syndrome, NO heart failure, and NO refractory angina. A colleague suggests urgent routine coronary angiography and PCI to prevent death or MI before he progresses to dialysis.',
    investigations: [
      { label: 'Renal function', value: 'eGFR 21 mL/min/1.73 m2 (Stage 4 CKD, non-dialysis)', abnormal: true },
      { label: 'Myocardial perfusion scan', value: 'Moderate reversible inferior ischaemia (10% LV); LVEF 58%', abnormal: true },
      { label: 'Angina burden', value: 'Mild CCS Class I–II, well controlled on medical therapy', abnormal: false }
    ],
    options: [
      'Proceed directly to routine invasive coronary angiography and multivessel PCI because ISCHEMIA-CKD proved a 30% reduction in death or MI in Stage 4–5 CKD',
      'Pursue an initial conservative guideline-directed medical therapy strategy rather than routine invasive angiography, because the ISCHEMIA-CKD trial (n=777, eGFR <30 or dialysis with moderate-to-severe ischaemia) demonstrated NO reduction in death or MI and significantly HIGHER rates of stroke and death/initiation of dialysis with an initial invasive strategy',
      'Discontinue statins and antiplatelets because medical therapy is ineffective in Stage 4 CKD',
      'Perform routine surgical CABG immediately solely on the basis of 10% inferior ischaemia to preserve renal function',
      'Administer prophylactic intravenous N-acetylcysteine and sodium bicarbonate before routine angiography because these agents prevent contrast nephropathy completely'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In the landmark ISCHEMIA-CKD trial (n=777 patients with eGFR <30 mL/min/1.73 m2 or on dialysis and moderate-to-severe ischaemia on stress testing, excluding ACS, LVEF <35%, and severe refractory angina), an initial invasive strategy (angiography + revascularisation) plus OMT did NOT reduce the primary endpoint of all-cause death or non-fatal MI over median 2.2 years (36.4% vs 36.7%, HR 1.01, p=0.95) and did NOT even meaningfully improve angina quality of life compared with conservative OMT alone — while causing significantly MORE strokes (HR 3.76, p=0.004) and a higher composite of death or initiation of dialysis (HR 1.48, p=0.02)!',
    incorrectOptionExplanations: {
      '0': 'ISCHEMIA-CKD was completely neutral for death/MI (HR 1.01) while increasing stroke and dialysis initiation.',
      '2': 'Optimised guideline-directed medical therapy (BP, lipids, antianginals, SGLT2i/cardiorenal protection) is the cornerstone of management in Stage 4 CKD.',
      '3': 'Cardiopulmonary bypass carries high perioperative AKI and stroke risk in Stage 4 CKD and has no indication for mild well-controlled CCS with 10% inferior ischaemia and normal LVEF.',
      '4': 'The PRESERVE trial proved neither oral N-acetylcysteine nor IV sodium bicarbonate reduces contrast-associated AKI compared with isotonic saline — and avoiding unnecessary angiography altogether is the best nephroprotection!'
    },
    pathophysiology: 'Advanced CKD drives diffuse medial vascular calcification, microvascular dysfunction, uraemic cardiomyopathy, and contrast/atheroembolic vulnerability, blunting any prognostic gain from focal epicardial revascularisation while magnifying periprocedural stroke and AKI-to-dialysis risk.',
    clinicalReasoning: 'Stage 4 CKD (eGFR 21, pre-dialysis) + mild controlled angina + moderate inferior ischaemia + normal LVEF -> ISCHEMIA-CKD strongly favours initial conservative OMT over routine invasive angiography (reserving angiography for ACS, refractory angina, or high-risk clinical instability).',
    clinicalManagementImplications: 'If invasive angiography ever becomes mandatory (e.g. ACS or refractory angina), use ultra-low/zero-contrast techniques, IVUS guidance, radial access, and isotonic saline hydration.',
    examinationPearl: 'ISCHEMIA-CKD (eGFR <30 / dialysis + moderate-severe stable ischaemia): routine invasive strategy = NO death/MI benefit (HR 1.01), NO meaningful QoL gain, and MORE stroke + dialysis initiation!',
    commonExaminationTrap: 'Sending an asymptomatic/mildly symptomatic Stage 4 CKD patient with 10% ischaemia for routine angiography, accelerating progression to dialysis.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    trialIds: ['trial-ischemia-ckd', 'trial-ischemia'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1708',
    batchId: 'phase-7a-batch-35',
    title: 'Mandatory 36-hour ACE inhibitor washout before initiating sacubitril/valsartan (PARADIGM-HF)',
    category: 'Heart failure',
    subcategory: 'HFrEF neurohormonal pharmacotherapy safety',
    learningObjective: 'Enforce the mandatory 36-hour washout period when switching from an ACE inhibitor to sacubitril/valsartan to prevent life-threatening bradykinin-mediated angioedema, while recognising no washout is required from an ARB.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Symptomatic HFrEF (LVEF 30%, NYHA Class II) currently taking ramipril 10 mg daily, bisoprolol 10 mg, eplerenone 50 mg, and empagliflozin 10 mg; took his morning dose of ramipril 2 hours ago.',
    clinicalExamination: 'BP 118/72 mmHg, HR 62 bpm, euvolaemic, clear lungs, no prior history of angioedema.',
    clinicalVignette: 'In heart failure clinic, you decide to transition him from ramipril to sacubitril/valsartan (ARNI) based on the PARADIGM-HF trial (20% reduction in CV death or HF hospitalisation). He asks whether he can take his first tablet of sacubitril/valsartan tonight alongside or right after stopping ramipril.',
    investigations: [
      { label: 'Current ACE inhibitor', value: 'Ramipril 10 mg taken 2 hours ago', abnormal: false },
      { label: 'Renal function & potassium', value: 'eGFR 68 mL/min/1.73 m2, K+ 4.4 mmol/L', abnormal: false }
    ],
    options: [
      'Take sacubitril/valsartan tonight alongside ramipril for 1 week so RAAS blockade never dips',
      'Take sacubitril/valsartan 12 hours after ramipril because valsartan blocks bradykinin breakdown',
      'Withhold ramipril for a MANDATORY 36-hour washout period before taking the first dose of sacubitril/valsartan (to prevent dual ACE + neprilysin inhibition of bradykinin degradation causing life-threatening angioedema), whereas switching from an ARB (e.g. candesartan/losartan) requires NO 36-hour washout',
      'Require a 14-day washout period regardless of whether switching from an ACE inhibitor or an ARB',
      'Avoid sacubitril/valsartan permanently because patients already tolerating ramipril 10 mg derive no incremental survival benefit'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Both angiotensin-converting enzyme (ACE) AND neprilysin (neutral endopeptidase) degrade circulating bradykinin. Overlapping an ACE inhibitor with sacubitril (neprilysin inhibitor) blocks BOTH bradykinin clearance pathways simultaneously — reproducing the severe airway angioedema seen in the historical omapatrilat trials! Therefore, ESC and AHA/ACC guidelines mandate a strict 36-hour washout period after the last ACE inhibitor dose (Class III Harm if co-administered or <36 h washout) AND strictly contraindicate ARNI in anyone with a prior history of angioedema. By contrast, ARBs do NOT inhibit ACE/bradykinin breakdown, so switching from an ARB to sacubitril/valsartan (or initiating ARNI de novo in hospitalised/outpatient HFrEF) requires ZERO washout.',
    incorrectOptionExplanations: {
      '0': 'Co-administering an ACE inhibitor with sacubitril/valsartan is strictly CONTRAINDICATED (Class III Harm) due to severe bradykinin-mediated airway angioedema.',
      '1': '12 hours is inadequate for ramiprilat clearance; the mandatory safety washout is >=36 hours.',
      '3': '14 days leaves the patient unnecessarily unblocked for nearly two weeks (risking decompensation), and ARBs require no washout at all.',
      '4': 'In PARADIGM-HF, switching patients already on target-dose enalapril 10 mg BD to sacubitril/valsartan cut CV death by 20%, HF hospitalisation by 21%, and all-cause mortality by 16%.'
    },
    pathophysiology: 'Neprilysin inhibition raises beneficial natriuretic peptides (ANP/BNP/CNP) promoting natriuresis and reverse remodelling, but also slows bradykinin proteolysis; concurrent ACE inhibition eliminates the backup bradykinin degradation enzyme, causing explosive capillary permeability and oropharyngeal/laryngeal angioedema.',
    clinicalReasoning: 'Ramipril (ACEi) -> sacubitril/valsartan (ARNI) = MANDATORY 36-hour washout; ARB -> ARNI = NO washout needed; history of prior angioedema = permanent contraindication to ARNI.',
    clinicalManagementImplications: 'Also remember that neprilysin degrades BNP (not NT-proBNP!), so BNP levels rise pharmacologically after starting sacubitril/valsartan — use NT-proBNP (which reliably drops with decongestion) to monitor patients on ARNI!',
    examinationPearl: 'ARNI transition rules: ACEi -> ARNI = mandatory 36-hour washout (dual bradykinin angioedema risk!); ARB -> ARNI = NO washout; monitor NT-proBNP (NOT BNP, because neprilysin degrades BNP!).',
    commonExaminationTrap: 'Starting sacubitril/valsartan the same evening after an ACE inhibitor, or applying a 36-hour washout unnecessarily when switching from candesartan/losartan.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-paradigm-hf'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1709',
    batchId: 'phase-7a-batch-35',
    title: 'Interpreting the benign early haemodynamic eGFR dip after initiating an SGLT2 inhibitor in HFrEF (DAPA-HF)',
    category: 'Heart failure',
    subcategory: 'Cardiorenal physiology of SGLT2 inhibitors',
    learningObjective: 'Recognise that an initial modest (<30%) eGFR decline within 2–4 weeks of starting dapagliflozin or empagliflozin reflects protective intraglomerular pressure reduction and should not trigger drug cessation.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Non-diabetic HFrEF (LVEF 32%, NYHA Class II) started on dapagliflozin 10 mg daily 2 weeks ago alongside sacubitril/valsartan, bisoprolol, and eplerenone.',
    clinicalExamination: 'Feels well, euvolaemic, BP 116/70 mmHg, HR 64 bpm, normal urine output, no signs of dehydration or infection.',
    clinicalVignette: 'Repeat blood tests at Week 2 show serum creatinine increased modestly from 118 to 132 umol/L, corresponding to an eGFR drop from 55 to 48 mL/min/1.73 m2 (-7 mL/min/1.73 m2, ~13% decline). Serum potassium is 4.4 mmol/L and bicarbonate is normal.',
    investigations: [
      { label: 'eGFR trend (2 weeks post-dapagliflozin)', value: '55 -> 48 mL/min/1.73 m2 (-13% modest early haemodynamic dip)', abnormal: true },
      { label: 'Volume status & potassium', value: 'Euvolaemic, BP 116/70 mmHg, K+ 4.4 mmol/L', abnormal: false }
    ],
    options: [
      'Permanently discontinue dapagliflozin immediately because any fall in eGFR confirms acute tubular necrosis',
      'Double the loop diuretic dose to wash out tubular glucose crystals',
      'Withhold dapagliflozin in all non-diabetic HFrEF patients because DAPA-HF only showed benefit in type 2 diabetes',
      'Continue dapagliflozin 10 mg daily without interruption and recheck renal function clinically as needed, because a modest (<30%) early reversible eGFR dip within 2–4 weeks reflects protective tubuloglomerular feedback lowering intraglomerular hyperfiltration pressure and is associated with slower long-term renal decline and full cardiovascular benefit',
      'Reduce dapagliflozin to 2.5 mg on alternate days until eGFR exceeds 60 mL/min/1.73 m2'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Upon initiating an SGLT2 inhibitor (dapagliflozin or empagliflozin), inhibiting proximal tubular Na+/glucose cotransport increases distal NaCl delivery to the macula densa, activating tubuloglomerular feedback (adenosine-mediated afferent arteriolar vasoconstriction). This reduces damaging intraglomerular capillary pressure, producing an expected, modest, reversible early eGFR dip (~3–5 mL/min/1.73 m2 or <30%) over the first 2–4 weeks — followed by a markedly FLATTENED long-term eGFR slope and profound cardiorenal protection! Per DAPA-HF, EMPEROR-Reduced, and ESC/AHA guidelines, an asymptomatic early eGFR dip <30% in a euvolaemic patient must NOT trigger SGLT2i cessation (instead check volume status and adjust excess loop diuretics only if hypovolaemic).',
    incorrectOptionExplanations: {
      '0': 'Stopping an SGLT2 inhibitor for a benign 13% haemodynamic eGFR dip deprives the patient of proven CV mortality, HF hospitalisation, and long-term nephroprotection (DAPA-HF, DAPA-CKD, EMPA-KIDNEY).',
      '1': 'Escalating loop diuretics in a euvolaemic patient would cause genuine prerenal volume depletion and worsen creatinine.',
      '2': 'DAPA-HF and EMPEROR-Reduced proved identical ~25–26% reductions in CV death/worsening HF in patients WITHOUT diabetes as in those WITH diabetes.',
      '4': 'SGLT2 inhibitors in HFrEF are fixed-dose (dapagliflozin 10 mg or empagliflozin 10 mg once daily) and safe down to eGFR >=20–25 mL/min/1.73 m2.'
    },
    pathophysiology: 'Proximal tubular SGLT2 blockade increases macula densa sodium delivery -> adenosine release -> afferent arteriolar vasoconstriction -> lowered intraglomerular filtration pressure -> transient reversible dip in eGFR paired with long-term preservation of nephrons.',
    clinicalReasoning: 'Euvolaemic HFrEF patient + 2 weeks post-dapagliflozin + eGFR 55 -> 48 (-13%, well under 30% threshold) + normal K+ = classic benign protective tubuloglomerular dip -> CONTINUE dapagliflozin 10 mg unchanged.',
    clinicalManagementImplications: 'Only hold SGLT2 inhibitors temporarily during acute intercurrent dehydration/sepsis/surgery/prolonged fasting ("sick-day rules" to prevent euglycaemic ketoacidosis) or if acute eGFR drop exceeds >30% with hypovolaemia.',
    examinationPearl: 'SGLT2i early eGFR dip (<30% in first 2–4 weeks) = protective macula densa afferent arteriolar constriction (NOT tubular injury!) -> DO NOT STOP the SGLT2 inhibitor!',
    commonExaminationTrap: 'Panicking over a 13% eGFR dip (55 -> 48) at Week 2 and permanently stopping life-saving dapagliflozin.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level A' }
    ],
    trialIds: ['trial-dapa-hf'],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1710',
    batchId: 'phase-7a-batch-35',
    title: 'Mandatory continuation of quadruple GDMT in heart failure with improved ejection fraction (TRED-HF)',
    category: 'Heart failure',
    subcategory: 'HFimpEF long-term management',
    learningObjective: 'Counsel patients with recovered/improved LVEF (HFimpEF) to continue guideline-directed medical therapy indefinitely because GDMT withdrawal causes high rates of rapid cardiomyopathy relapse (TRED-HF).',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '49-year-old woman',
    medicalHistory: 'Idiopathic non-ischaemic dilated cardiomyopathy diagnosed 2 years ago with LVEF 26% and NYHA Class III symptoms; adhered diligently to sacubitril/valsartan, carvedilol, spironolactone, and dapagliflozin.',
    clinicalExamination: 'Completely asymptomatic (NYHA Class I), BP 114/70 mmHg, HR 62 bpm, euvolaemic.',
    clinicalVignette: 'Repeat cardiac MRI confirms normalisation of left ventricular dimensions and full recovery of LVEF from 26% to 56%, with normal NT-proBNP of 58 pg/mL. Feeling completely cured, she asks to taper off all four heart failure medications over the next 3 months.',
    investigations: [
      { label: 'Serial LVEF recovery', value: 'Improved from 26% -> 56% (HFimpEF: prior <=40%, now >40% with >=10% increase)', abnormal: false },
      { label: 'NT-proBNP & symptoms', value: 'NT-proBNP 58 pg/mL; NYHA Class I', abnormal: false }
    ],
    options: [
      'Taper and discontinue all four GDMT medications over 3 months because normalised LVEF proves permanent myocardial cure',
      'Stop sacubitril/valsartan, spironolactone, and dapagliflozin immediately and keep only low-dose carvedilol for 6 months',
      'Discontinue GDMT permanently because TRED-HF showed <5% relapse after stopping therapy in recovered DCM',
      'Switch all four medications to low-dose loop diuretic monotherapy',
      'Continue guideline-directed medical therapy indefinitely (Class I recommendation), because HFimpEF represents treatment-induced remission rather than permanent cure — withdrawing GDMT caused a 44% relapse of dilated cardiomyopathy within just 6 months in the TRED-HF trial'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Heart failure with improved ejection fraction (HFimpEF: baseline LVEF <=40%, >=10-point increase, and second LVEF >40%) reflects pharmacological remission rather than permanent biological cure — persistent microscopic transcriptional and fibrotic myocardial vulnerability remains. In the landmark open-label randomised TRED-HF trial (n=51 recovered DCM patients with LVEF >=50%, normal LV volumes, and normal NT-proBNP), phased withdrawal of HF medications resulted in a striking 44% relapse of dilated cardiomyopathy (LVEF drop >10% to <50%, LV dilatation, or rising NT-proBNP) within just 6 months, compared with 0% in those who continued therapy! Consequently, AHA/ACC/HFSA 2022 (Class I, Level B-R) and ESC guidelines firmly recommend continuing GDMT indefinitely in HFimpEF.',
    incorrectOptionExplanations: {
      '0': 'Stopping GDMT triggers rapid ventricular re-dilatation and LVEF relapse in nearly half of patients within 6 months (TRED-HF).',
      '1': 'Partial withdrawal of RAAS/MRA/SGLT2i therapy removes neurohormonal unloading and precipitates relapse.',
      '2': 'TRED-HF showed a 44% (NOT <5%) relapse rate at 6 months upon GDMT withdrawal versus 0% with continuation.',
      '3': 'Loop diuretics can be cautiously tapered/stopped once euvolaemic, NOT disease-modifying neurohormonal GDMT.'
    },
    pathophysiology: 'Even after macroscopic LVEF and chamber size normalise on GDMT, persistent sarcomeric/genetic stress pathways and epigenetic remodelling leave cardiomyocytes hypersensitive to renewed adrenergic and RAAS haemodynamic load.',
    clinicalReasoning: 'DCM LVEF 26% -> 56% + normal NT-proBNP = HFimpEF (remission, not cure) -> Class I continue GDMT indefinitely per TRED-HF (though loop diuretics can be stopped if euvolaemic).',
    clinicalManagementImplications: 'If a patient must temporarily stop an individual agent (e.g. ACEi/ARNI/MRA/SGLT2i for planned pregnancy), perform strict multidisciplinary surveillance with serial echocardiography and beta-blocker continuation.',
    examinationPearl: 'TRED-HF: HFimpEF (recovered LVEF >50%) is REMISSION, not cure — stopping GDMT caused 44% relapse within 6 months (vs 0% continuing)! Class I: continue GDMT indefinitely.',
    commonExaminationTrap: 'Tapering off HFrEF medications after LVEF normalises to 56% and NT-proBNP normalises.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['trials', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1711',
    batchId: 'phase-7a-batch-35',
    title: 'High-output heart failure secondary to a high-flow haemodialysis arteriovenous fistula and the Nicoladoni-Branham sign',
    category: 'Heart failure',
    subcategory: 'High-output heart failure physiology',
    learningObjective: 'Diagnose high-output heart failure driven by a high-flow haemodialysis AV fistula using cardiac index >4.0 L/min/m2, fistula flow/CO ratio, and Nicoladoni-Branham compression test, and select surgical flow reduction.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ACC/AHA',
    estimatedTimeSec: 105,
    patientDemographics: '58-year-old man',
    medicalHistory: 'End-stage kidney disease on haemodialysis via an aneurysmal left brachiocephalic arteriovenous fistula created 5 years ago; progressive dyspnoea, orthopnoea, and peripheral oedema despite aggressive ultrafiltration to dry weight.',
    clinicalExamination: 'Warm bounding wide pulse pressure (BP 152/62 mmHg), resting HR 96 bpm, displaced hyperdynamic apex, JVP +8 cm, giant pulsatile upper-arm AV fistula with loud continuous machinery thrill. Manual compression of the AV fistula causes his heart rate to drop abruptly from 96 to 76 bpm and diastolic BP to rise from 62 to 76 mmHg.',
    clinicalVignette: 'Echocardiography shows four-chamber dilatation, hyperdynamic LVEF of 68%, and high stroke volume. Right heart catheterisation confirms elevated filling pressures (PAWP 24 mmHg, RAP 16 mmHg, mPAP 42 mmHg) paired with an extraordinarily high cardiac output of 10.2 L/min (cardiac index 5.4 L/min/m2) and low systemic vascular resistance (540 dyn·s/cm5). Duplex ultrasound measures brachial AV fistula flow (Qa) at 3.2 L/min (31% of total cardiac output).',
    investigations: [
      { label: 'Right heart catheterisation', value: 'CO 10.2 L/min (CI 5.4 L/min/m2), PAWP 24 mmHg, RAP 16 mmHg, SVR 540 dyn·s/cm5', abnormal: true },
      { label: 'AV fistula duplex flow (Qa)', value: '3.2 L/min (Qa/CO ratio = 31%; high-output HF risk >2.0 L/min or >20–30% CO)', abnormal: true },
      { label: 'Nicoladoni-Branham sign', value: 'Positive: manual fistula occlusion drops HR 96 -> 76 bpm and raises diastolic BP', abnormal: true }
    ],
    options: [
      'Refer to vascular surgery for arteriovenous fistula flow reduction (precision banding, RUDI/MILLER banding, or surgical ligation with alternative access) alongside volume optimisation, while avoiding peripheral arterial vasodilators',
      'Initiate high-dose hydralazine plus amlodipine to further lower systemic vascular resistance below 400 dyn·s/cm5',
      'Start intravenous dobutamine infusion to augment cardiac index above 7.0 L/min/m2',
      'Implant a durable LVAD immediately for presumed low-output end-stage cardiogenic shock',
      'Prescribe high-dose oral sildenafil monotherapy as definitive treatment for the aneurysmal AV fistula'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'A large upper-arm (especially brachiocephalic) haemodialysis AV fistula with flow Qa >2.0 L/min or Qa/CO ratio >20–30% acts as a massive low-resistance left-to-right systemic arteriovenous shunt, dropping systemic vascular resistance (540 dyn·s/cm5), activating RAAS/sympathetic volume expansion, and driving high-output biventricular heart failure (CI >4.0 L/min/m2, wide pulse pressure, warm extremities, elevated PAWP/mPAP). Manual compression of the fistula transiently restores SVR, provoking baroreceptor-mediated reflex bradycardia (positive Nicoladoni-Branham sign) and confirming haemodynamic causality. Definitive therapy is surgical fistula flow reduction (banding/RUDI) or ligation with alternative dialysis access — NOT arterial vasodilators, which worsen low SVR and neurohormonal activation!',
    incorrectOptionExplanations: {
      '1': 'Arterial vasodilators (hydralazine, amlodipine, ACEi/ARBs at vasodilatory doses) further drop already pathologically low SVR (540 dyn·s/cm5), worsening reflex sympathetic drive, salt/water retention, and high-output congestion.',
      '2': 'Cardiac output is already supraphysiological at 10.2 L/min; inotropes worsen tachycardia and myocardial oxygen demand.',
      '3': 'LVAD treats refractory LOW-output HFrEF, not reversible hyperdynamic high-output AV shunt failure (LVEF 68%, CO 10.2 L/min).',
      '4': 'Pulmonary hypertension here is driven by high-flow volume overload and elevated PAWP (24 mmHg); PDE5 inhibitors are inappropriate and do not reduce the 3.2 L/min brachial shunt.'
    },
    pathophysiology: 'Bypassing peripheral arteriolar resistance through a 3.2 L/min low-resistance AV fistula slashes SVR and diastolic perfusion pressure, inducing chronic volume overload, eccentric biventricular hypertrophy, elevated filling pressures, and high-flow pulmonary hypertension.',
    clinicalReasoning: 'Wide pulse pressure + warm extremities + CI 5.4 L/min/m2 + SVR 540 + PAWP 24 + AV fistula Qa 3.2 L/min (31% CO) + positive Nicoladoni-Branham sign = AV-fistula high-output HF -> surgical fistula flow reduction/banding (avoid arterial vasodilators!).',
    clinicalManagementImplications: 'Always screen the differential of high-output HF (CI >4.0 L/min/m2, low SVR): AV fistula/shunts, severe obesity, cirrhosis/liver disease, thyrotoxicosis, severe anaemia, Paget disease, and wet beriberi (thiamine deficiency).',
    examinationPearl: 'High-output HF (CI >4.0 L/min/m2, low SVR) + upper-arm dialysis AV fistula (Qa >2.0 L/min or >20–30% CO) + positive Nicoladoni-Branham sign -> surgical fistula flow reduction/banding; AVOID arterial vasodilators!',
    commonExaminationTrap: 'Prescribing arterial vasodilators (hydralazine/amlodipine) for high-output HF, which lowers SVR further and worsens decompensation.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
      { id: 'esc-2023-hf-update', recommendationClass: 'Class I', levelOfEvidence: 'Level C' }
    ],
    relatedModuleLinks: ['haemodynamics', 'echo', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1712',
    batchId: 'phase-7a-batch-35',
    title: 'Anderson-Fabry cardiomyopathy: diagnostic CMR low native T1 signature, short PR interval, and enzyme/chaperone therapy',
    category: 'Cardiomyopathies',
    subcategory: 'Infiltrative and storage phenocopies of LVH',
    learningObjective: 'Differentiate Anderson-Fabry disease from sarcomeric HCM and cardiac amyloidosis using low CMR native T1, basal inferolateral mid-wall LGE, short PR interval, and alpha-galactosidase A / GLA testing.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '46-year-old man',
    medicalHistory: 'Unexplained concentric LV hypertrophy (wall thickness 16 mm) without hypertension; history of painful burning hands and feet (acroparaesthesiae) in adolescence, hypohidrosis, mild proteinuria (eGFR 64), and a cryptogenic lacunar stroke at age 41.',
    clinicalExamination: 'Dark-red clustered punctate angiokeratomas across the bathing-trunk/umbilical area; BP 122/74 mmHg, HR 60 bpm.',
    clinicalVignette: 'ECG shows marked left ventricular hypertrophy voltage with a noticeably SHORT PR interval (112 ms) without a delta wave. Cardiac MRI reveals concentric LV hypertrophy with preserved LVEF (62%), a focal patch of mid-wall late gadolinium enhancement in the basal inferolateral wall, and markedly REDUCED septal native T1 relaxation time (840 ms; local normal 960–1,030 ms at 1.5T).',
    investigations: [
      { label: 'CMR native T1 mapping (1.5T)', value: 'Markedly LOW septal native T1 (840 ms; normal 960–1,030 ms)', abnormal: true },
      { label: 'CMR LGE distribution', value: 'Focal mid-wall LGE in the basal inferolateral LV wall', abnormal: true },
      { label: 'ECG & extracardiac clues', value: 'LVH + short PR interval (112 ms, no delta wave); angiokeratomas, acroparaesthesiae, proteinuria', abnormal: true }
    ],
    options: [
      'Wild-type transthyretin cardiac amyloidosis (ATTRwt)',
      'Anderson-Fabry disease (X-linked GLA alpha-galactosidase A deficiency) — confirm with leukocyte alpha-galactosidase A enzyme activity and GLA genetic sequencing, and initiate disease-specific enzyme replacement therapy (agalsidase alfa/beta) or oral chaperone therapy (migalastat for amenable variants)',
      'Sarcomeric MYBPC3 hypertrophic cardiomyopathy with myocardial fibrosis',
      'Cardiac haemochromatosis requiring urgent deferoxamine plus deferiprone chelation',
      'Athlete\'s heart physiological remodelling requiring no therapy'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Anderson-Fabry disease is an X-linked lysosomal storage disorder caused by GLA mutations reducing alpha-galactosidase A activity, leading to intracellular globotriaosylceramide (Gb3) glycosphingolipid accumulation in cardiomyocytes, endothelium, kidneys, and peripheral nerves. Its pathognomonic cardiology hallmarks are: (1) unexplained concentric LVH with a SHORT PR interval (without delta wave — accelerated AV nodal conduction early, progressing to AV block later), (2) focal mid-wall LGE in the BASAL INFEROLATERAL wall, (3) uniquely LOW native T1 on CMR (intracellular lipid lowers T1 — contrasting sharply with amyloidosis, HCM, and myocarditis which all RAISE native T1!), and (4) extracardiac clues (angiokeratomas, acroparaesthesiae, cornea verticillata, proteinuria, early stroke). Confirm in males by low alpha-Gal A enzyme activity + GLA sequencing (in females, enzyme activity can be normal due to X-inactivation, so GLA genotyping is mandatory!) and initiate ERT (agalsidase) or oral migalastat (if amenable GLA mutation).',
    incorrectOptionExplanations: {
      '0': 'Cardiac amyloidosis markedly INCREASES native T1 and ECV with diffuse subendocardial/transmural LGE and LOW ECG voltage (not LVH voltage, short PR, angiokeratomas, and low native T1).',
      '2': 'Sarcomeric HCM displays normal or ELEVATED native T1 (fibrosis), RV insertion-point/hypertrophied-septum LGE, and lacks angiokeratomas, acroparaesthesiae, and markedly low T1.',
      '3': 'Myocardial iron overload lowers BOTH T1 and T2* dramatically without concentric LVH, basal inferolateral LGE, short PR, or angiokeratomas.',
      '4': 'Athlete\'s heart never produces 16 mm wall thickness with basal inferolateral LGE, low native T1, proteinuria, and angiokeratomas.'
    },
    pathophysiology: 'Intracellular sphingolipid (Gb3) accumulation shortens myocardial longitudinal relaxation time (low native T1) while triggering secondary hypertrophy, microvascular ischaemia, and characteristic basal inferolateral replacement fibrosis (where T1 may pseudonormalise inside the scarred segment).',
    clinicalReasoning: 'Concentric LVH + short PR (no delta wave) + basal inferolateral mid-wall LGE + LOW native T1 (840 ms) + angiokeratomas/acroparaesthesiae/proteinuria = Anderson-Fabry disease -> alpha-Gal A + GLA genetics -> ERT or migalastat.',
    clinicalManagementImplications: 'Avoid amiodarone in Fabry disease (amiodarone itself induces phospholipidosis and impairs lysosomal function/ERT efficacy!), and ALWAYS perform GLA genetic testing in female relatives because leukocyte enzyme levels can be falsely normal in heterozygous women.',
    examinationPearl: 'Only TWO myocardial pathologies markedly LOWER native T1 on CMR: intracellular lipid (Anderson-Fabry disease — with basal inferolateral LGE & short PR) and myocardial iron overload (also low T2*). Avoid amiodarone in Fabry!',
    commonExaminationTrap: 'Ordering only alpha-Gal A enzyme assay in female family members (misses ~40% of heterozygous carriers; always genotype GLA!) or confusing Fabry with amyloidosis (high T1/ECV).',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'scmr-eacvi-2017-mapping-consensus', recommendationClass: 'Class I', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['cmr', 'guidelines', 'qbank']
  }),
  buildGeneralCardiologyQuestion({
    id: 'GC-1713',
    batchId: 'phase-7a-batch-35',
    title: 'Lamin A/C (LMNA) cardiomyopathy: early conduction block, LMNA-risk VTA score, and early ICD/CRT-D implantation above LVEF 35%',
    category: 'Cardiomyopathies',
    subcategory: 'High-risk genetic dilated cardiomyopathy',
    learningObjective: 'Recognise LMNA cardiomyopathy from early AV conduction disease, atrial arrhythmias, and mild LV dysfunction, and apply ESC 2023 genotype-guided primary-prevention ICD criteria (5-year VTA risk >=10% with manifest phenotype) well above LVEF 35%.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 105,
    patientDemographics: '41-year-old man',
    medicalHistory: 'Father received a pacemaker at age 43 and died suddenly at age 49; patient presents with progressive fatigue, paroxysmal atrial fibrillation, and mildly elevated resting creatine kinase (480 U/L) with subtle proximal limb weakness.',
    clinicalExamination: 'BP 118/72 mmHg, HR 48 bpm, mild proximal hip-flexor weakness, clear lungs.',
    clinicalVignette: 'ECG shows first-degree AV block (PR 260 ms) progressing on Holter to intermittent Mobitz Type II second-degree AV block plus two 8-beat episodes of non-sustained ventricular tachycardia (180 bpm). Echocardiography and CMR reveal mild LV systolic impairment (LVEF 44%) with subtle basal mid-septal LGE. Genetic testing identifies a pathogenic non-missense (truncating) LMNA variant. His calculated 5-year LMNA-risk VTA score is 26%.',
    investigations: [
      { label: 'Genetic testing', value: 'Pathogenic truncating (non-missense) LMNA variant', abnormal: true },
      { label: 'Conduction & Holter', value: 'PR 260 ms + intermittent Mobitz II AV block + recurrent NSVT (180 bpm)', abnormal: true },
      { label: 'CMR & LMNA-risk VTA score', value: 'LVEF 44%, basal mid-septal LGE; 5-year life-threatening VTA risk = 26% (>=10% ESC threshold)', abnormal: true }
    ],
    options: [
      'Implant a standard dual-chamber permanent pacemaker alone without defibrillator capability because LVEF is 44% (>35%)',
      'Defer all cardiac implantable electronic devices until LVEF drops below 35% after 6 months of GDMT',
      'Implant a primary-prevention ICD (or CRT-D given high-grade AV block requiring ventricular pacing and LVEF 44%) now despite LVEF >35% — per ESC 2022/2023 Class IIa recommendations for LMNA carriers with estimated 5-year VTA risk >=10% plus manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction delay) — alongside anticoagulation for AF and avoidance of competitive sports',
      'Perform AV nodal ablation and implant a single-chamber VVI pacemaker',
      'Reassure that non-missense truncating LMNA variants carry lower arrhythmic risk than missense variants'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'Lamin A/C (LMNA) cardiomyopathy is the archetypal malignant arrhythmogenic dilated cardiomyopathy: patients classically develop early AV conduction disease (first-degree -> Mobitz II/CHB), atrial fibrillation, basal septal fibrosis, and skeletal myopathy/mildly raised CK BEFORE severe LV dilatation occurs — and suffer lethal VT/VF at LVEF values of 40–50%! Implanting a standard pacemaker ALONE in an LMNA patient with AV block is a notorious fatal error because sudden ventricular fibrillation still kills them! Per ESC 2022 VA/SCD and ESC 2023 Cardiomyopathy guidelines (Class IIa, Level B), primary-prevention ICD implantation should be considered in LMNA carriers with a 5-year LMNA-risk VTA score >=10% AND a manifest cardiac phenotype (NSVT, LVEF <50%, or AV conduction block) — and if high-grade AV block requires high RV pacing burden with reduced LVEF (44%), a CRT-D (defibrillator + biventricular/conduction-system pacing) is preferred over RV-only pacing.',
    incorrectOptionExplanations: {
      '0': 'Implanting a pacemaker without ICD backup in an LMNA patient with Mobitz II block, NSVT, non-missense mutation, and LVEF 44% leaves him unprotected against a 26% 5-year risk of sudden ventricular fibrillation.',
      '1': 'Standard LVEF <=35% thresholds FAIL catastrophically in LMNA cardiomyopathy, where up to half of sudden cardiac deaths occur with LVEF >35%.',
      '3': 'VVI pacing without ICD protection worsens dyssynchrony and ignores lethal VT/VF risk.',
      '4': 'The exact opposite is true: non-missense (truncating/frameshift/splice) LMNA mutations, male sex, LVEF <45%, NSVT, and AV block are the FIVE core high-risk predictors in the validated Wahbi LMNA-risk VTA score!'
    },
    pathophysiology: 'Lamin A/C nuclear envelope defects cause nuclear fragility under mechanical strain, driving premature cardiomyocyte apoptosis and dense basal interventricular septal fibrosis that simultaneously destroys the His-Purkinje conduction axis and generates reentrant ventricular arrhythmias.',
    clinicalReasoning: 'Male + non-missense LMNA + AV block (Mobitz II) + NSVT + LVEF 44% + 5-year risk 26% (>=10%) -> implant ICD/CRT-D NOW (NEVER a pacemaker alone!), anticoagulate AF, restrict competitive exercise, cascade screen family.',
    clinicalManagementImplications: 'Also remember that LMNA carries elevated thromboembolic risk even at low CHA2DS2-VA scores when atrial fibrillation develops, and competitive endurance exercise accelerates LV deterioration in LMNA carriers.',
    examinationPearl: 'LMNA cardiomyopathy: NEVER implant a pacemaker alone when AV block develops — implant an ICD or CRT-D! Five LMNA-risk VTA predictors: Male sex, Non-missense mutation, AV block, NSVT, LVEF <45% (ESC 2023 cutoff >=10% 5-yr risk + manifest phenotype).',
    commonExaminationTrap: 'Implanting a dual-chamber pacemaker without ICD therapy for Mobitz II AV block in an LMNA carrier because LVEF is 44%.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'Class IIa', levelOfEvidence: 'Level B' }
    ],
    relatedModuleLinks: ['ecg', 'cmr', 'qbank']
  })
];
