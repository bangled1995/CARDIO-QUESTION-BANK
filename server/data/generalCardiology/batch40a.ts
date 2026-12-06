import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const BATCH_40A_QUESTIONS: CardiologyQuestion[] = [
  buildGeneralCardiologyQuestion({
    id: 'GC-1951',
    batchId: 'phase-7a-batch-40',
    title: 'Recognition and danger of stress testing in Wellens syndrome',
    category: 'Acute coronary syndromes',
    subcategory: 'High-risk ECG patterns in NSTE-ACS',
    learningObjective: 'Recognise Wellens syndrome (biphasic or deeply inverted precordial T waves during pain-free intervals) as critical proximal LAD stenosis and prohibit exercise stress testing.',
    difficulty: 'Foundation',
    questionType: 'ECG interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '56-year-old man',
    medicalHistory: 'Hypertension and smoking. Experienced 30 minutes of crushing central chest pain at rest 2 hours earlier that resolved spontaneously before reaching hospital.',
    clinicalExamination: 'Completely pain-free now. Pulse 68 bpm regular, BP 134/78 mmHg, normal cardiorespiratory exam.',
    clinicalVignette: 'A 56-year-old man presents 2 hours after a severe episode of rest angina that has now completely resolved. His initial high-sensitivity troponin T is mildly elevated at 28 ng/L. His pain-free 12-lead ECG reveals normal precordial R-wave progression, minimal ST elevation (<1 mm), and strikingly biphasic (positive-then-negative) T waves in leads V2 and V3 (Wellens Type A pattern). What is the most appropriate next management step?',
    investigations: [
      { label: 'Pain-free 12-lead ECG', value: 'Biphasic T waves in V2-V3, normal R-wave progression, no Q waves (Wellens Type A)', abnormal: true },
      { label: 'High-sensitivity troponin T', value: '28 ng/L (mildly elevated)', abnormal: true }
    ],
    options: [
      'Admit on NSTE-ACS antithrombotic therapy and arrange early invasive coronary angiography (for critical proximal LAD stenosis) while strictly avoiding exercise or pharmacological stress testing',
      'Perform an immediate Bruce protocol treadmill exercise ECG because he is now pain-free',
      'Discharge home with outpatient rapid-access chest pain clinic review in 2 weeks',
      'Diagnose benign early repolarisation and stop antiplatelet therapy',
      'Administer intravenous tenecteplase thrombolysis in the emergency department'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Wellens syndrome — defined by biphasic T waves (Type A, ~25%) or deeply symmetrical inverted T waves (Type B, ~75%) in precordial leads V2-V3 (often extending to V4-V5) recorded during a PAIN-FREE period after recent unstable angina, with preserved R waves and absent pathological Q waves — is highly specific (>85%) for a critical (>85-95%) proximal left anterior descending (LAD) coronary stenosis undergoing transient spontaneous reperfusion. Exercise or pharmacological stress testing is STRICTLY CONTRAINDICATED because provoking demand ischaemia or catecholamine surge across a critical proximal LAD lesion precipitates catastrophic anterior STEMI and ventricular fibrillation. Admit immediately on guideline NSTE-ACS pharmacotherapy and proceed to early invasive coronary angiography and revascularisation.',
    incorrectOptionExplanations: {
      '1': 'Stress testing in Wellens syndrome carries an unacceptable risk of provoking acute massive anterior STEMI, cardiogenic shock, and sudden cardiac arrest.',
      '2': 'Untreated Wellens syndrome progresses to extensive anterior wall myocardial infarction in ~75% of patients within 1-2 weeks.',
      '3': 'Biphasic T waves in V2-V3 after rest chest pain represent critical proximal LAD reperfusion ischaemia, NOT benign early repolarisation.',
      '4': 'Fibrinolysis is contraindicated (Class III harm) in NSTE-ACS without persistent ST-segment elevation.'
    },
    pathophysiology: 'Transient occlusion followed by spontaneous reperfusion of a critically narrowed proximal LAD induces myocardial stunning and subepicardial action-potential prolongation, inscribing biphasic or deeply inverted precordial T waves during pain-free reperfusion (which paradoxically "pseudonormalise" upright if re-occlusion recurs).',
    clinicalReasoning: 'Recent rest angina + now pain-free + biphasic (Type A) or deep symmetrical inverted (Type B) T waves in V2-V3 + preserved R waves = Wellens syndrome = critical proximal LAD -> admit + NSTE-ACS therapy + early invasive angiography; NEVER stress test!',
    clinicalManagementImplications: 'Obtain serial ECGs immediately if pain recurs (watch for T-wave pseudonormalisation evolving into anterior ST elevation requiring immediate cath-lab activation) and proceed to early invasive angiography.',
    examinationPearl: 'Wellens syndrome (pain-free biphasic [Type A] or deep inverted [Type B] T waves in V2-V3 after angina) = critical proximal LAD stenosis. NEVER perform a stress test! Proceed to early invasive coronary angiography.',
    commonExaminationTrap: 'Sending a pain-free patient with biphasic V2-V3 T waves and minimally raised troponin for an outpatient or inpatient treadmill stress test.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'I', levelOfEvidence: 'A' }
    ],
    relatedModuleLinks: ['ecg', 'angiography', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1952',
    batchId: 'phase-7a-batch-40',
    title: 'Anatomical vulnerability and emergency management of post-MI papillary muscle rupture',
    category: 'Acute coronary syndromes',
    subcategory: 'Mechanical complications of myocardial infarction',
    learningObjective: 'Identify acute posteromedial papillary muscle rupture complicating inferior STEMI, explain its single-vessel PDA blood supply, and institute vasodilator/IABP unloading en route to emergency surgery.',
    difficulty: 'Advanced',
    questionType: 'Complication recognition',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '69-year-old woman',
    medicalHistory: 'Late-presenting inferior STEMI 4 days ago (presented 18 hours after pain onset; proximal RCA occluded).',
    clinicalExamination: 'Abrupt severe respiratory distress, BP 78/48 mmHg, HR 126 bpm, SpO2 84% on high-flow oxygen, diffuse florid pulmonary oedema crackles, only a soft grade 2/6 early systolic murmur at apex.',
    clinicalVignette: 'Four days after a late-presenting inferior STEMI, a 69-year-old woman abruptly develops fulminant flash pulmonary oedema and cardiogenic shock (BP 78/48 mmHg, HR 126 bpm). Auscultation detects only a soft grade 2/6 apical systolic murmur. Urgent bedside echocardiography demonstrates a hyperdynamic left ventricle with a mobile mass prolapsing into the left atrium during systole and an eccentric torrential jet of acute severe mitral regurgitation. Which anatomical structure has ruptured and what is the definitive treatment?',
    investigations: [
      { label: 'Bedside echocardiogram (TTE/TOE)', value: 'Flail mitral leaflet with prolapsing echogenic head into LA, eccentric torrential acute MR, hyperdynamic LV', abnormal: true },
      { label: 'Haemodynamics', value: 'BP 78/48 mmHg, HR 126 bpm, SpO2 84% (fulminant pulmonary oedema + cardiogenic shock)', abnormal: true }
    ],
    options: [
      'Anterolateral papillary muscle rupture (single blood supply from LAD) — manage conservatively with IV furosemide for 2 weeks before surgery',
      'Posteromedial papillary muscle rupture (single blood supply from the posterior descending artery) — urgent stabilisation (vasodilator/inotrope + IABP or temporary MCS afterload unloading) and IMMEDIATE emergency mitral valve surgery',
      'Interventricular septal rupture — perform immediate percutaneous ASD device closure',
      'Left ventricular free wall rupture — administer intravenous alteplase immediately',
      'Chronic functional mitral regurgitation — initiate oral ramipril and discharge for elective TEER in 3 months'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Acute papillary muscle rupture occurs typically 2-7 days after myocardial infarction and involves the POSTEROMEDIAL papillary muscle 6 to 12 times more frequently than the anterolateral papillary muscle because the posteromedial muscle receives a SINGLE coronary blood supply exclusively from the posterior descending artery (PDA, usually RCA), whereas the anterolateral muscle enjoys dual supply from both the LAD (diagonal) and left circumflex (obtuse marginal) arteries. Note a classic clinical trap: up to 50% of acute severe MR patients have a SOFT or even ABSENT murmur because rapid systolic pressure equalisation between the LV and small non-compliant LA limits jet turbulence! Medical therapy alone carries ~80% mortality within days; definitive treatment is immediate resuscitation (intubation, cautious vasodilator/inotrope + IABP/temporary MCS to lower systemic afterload and regurgitant fraction) followed by EMERGENCY surgical mitral valve replacement/repair (ESC 2023 ACS Class I; bailout TEER only if prohibitive surgical risk).',
    incorrectOptionExplanations: {
      '0': 'The anterolateral papillary muscle has DUAL blood supply (LAD + LCx) and rarely ruptures; moreover, delaying surgery for 2 weeks in complete papillary muscle rupture is almost uniformly fatal.',
      '2': 'VSR produces a loud harsh parasternal murmur with thrill and an oxygen saturation step-up from RA to RV/PA, not a flail mitral leaflet prolapsing into the LA.',
      '3': 'Free wall rupture causes sudden electromechanical dissociation (PEA) and haemopericardium/tamponade; fibrinolysis is lethal in mechanical complications.',
      '4': 'A mobile papillary head prolapsing into the LA with flash pulmonary oedema day 4 post-inferior MI is acute catastrophic mechanical rupture, NOT chronic functional MR.'
    },
    pathophysiology: 'Rupture of the single-supply posteromedial papillary muscle detaches chordae to both anterior and posterior mitral leaflets, flooding the unprepared non-compliant left atrium with >50% of LV stroke volume, skyrocketing pulmonary venous pressure (giant V waves on PAWP) while collapsing forward systemic output.',
    clinicalReasoning: 'Day 2-7 post-inferior STEMI + flash pulmonary oedema + shock + soft/absent murmur + hyperdynamic LV + flail leaflet mass in LA = Posteromedial papillary muscle rupture (single PDA supply) -> afterload reduction (IABP/MCS) + EMERGENCY mitral valve surgery.',
    clinicalManagementImplications: 'Obtain urgent TOE if transthoracic windows are limited, insert an IABP (or Impella/ECMO if refractory shock) for immediate afterload reduction, and expedite emergency surgical mitral valve replacement (+ CABG).',
    examinationPearl: 'Posteromedial papillary muscle ruptures ~10x more often than anterolateral (SINGLE supply from PDA vs DUAL supply LAD+LCx). Murmur is often SOFT or ABSENT due to rapid LA-LV pressure equalisation! Bridge with IABP/afterload unloading -> EMERGENCY surgery.',
    commonExaminationTrap: 'Excluding acute severe MR because the systolic murmur is only grade 2/6, or confusing which papillary muscle has the single blood supply.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'I', levelOfEvidence: 'C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'haemodynamics', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1953',
    batchId: 'phase-7a-batch-40',
    title: 'P2Y12 inhibitor selection and contraindications in ACS PCI (ISAR-REACT 5 / TRITON-TIMI 38)',
    category: 'Acute coronary syndromes',
    subcategory: 'Antiplatelet pharmacology in ACS',
    learningObjective: 'Distinguish prasugrel from ticagrelor in ACS PCI, enforcing prasugrel contraindication in prior stroke/TIA and avoiding routine prasugrel pre-treatment before NSTEMI angiography.',
    difficulty: 'Advanced',
    questionType: 'Treatment contraindication',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 90,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Ischaemic stroke 3 years ago (full motor recovery), hypertension, presenting with high-risk NSTEMI. Coronary angiography shows a critical 90% culprit proximal circumflex lesion suitable for immediate PCI.',
    clinicalExamination: 'Weight 78 kg, BP 132/76 mmHg, HR 74 bpm, neurologically intact.',
    clinicalVignette: 'A 68-year-old man (weight 78 kg) with a history of ischaemic stroke 3 years ago undergoes coronary angiography for NSTEMI, demonstrating a culprit 90% proximal left circumflex stenosis requiring immediate DES PCI. He has already received aspirin 300 mg and intravenous unfractionated heparin, with no P2Y12 pre-treatment. Which P2Y12 inhibitor is STRICTLY CONTRAINDICATED (Class III harm) in this patient, and which potent P2Y12 inhibitor should be chosen instead?',
    investigations: [
      { label: 'Critical past history', value: 'Prior ischaemic stroke 3 years ago; weight 78 kg; age 68', abnormal: true },
      { label: 'Coronary anatomy', value: '90% culprit proximal LCx stenosis proceeding to immediate DES PCI', abnormal: true }
    ],
    options: [
      'Ticagrelor is strictly contraindicated due to prior ischaemic stroke — administer prasugrel 60 mg loading dose instead',
      'Clopidogrel is strictly contraindicated in all NSTEMI patients — administer prasugrel 60 mg loading dose',
      'Prasugrel is strictly contraindicated (Class III harm) due to prior stroke/TIA (TRITON-TIMI 38 excess intracranial haemorrhage) — administer ticagrelor 180 mg load / 90 mg twice daily (or clopidogrel if high bleeding risk)',
      'Both prasugrel and ticagrelor are strictly contraindicated in prior ischaemic stroke — use aspirin monotherapy alone after DES PCI',
      'Administer prasugrel at half-dose (5 mg daily) because dose reduction eliminates stroke contraindication'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In TRITON-TIMI 38, patients with ANY history of prior ischaemic stroke or transient ischaemic attack (TIA) treated with prasugrel experienced net clinical HARM driven by a marked excess in fatal and non-fatal intracranial haemorrhage; therefore, prior stroke or TIA is an ABSOLUTE CONTRAINDICATION (Class III harm) to prasugrel at ANY dose! By contrast, ticagrelor is contraindicated in prior HAEMORRHAGIC stroke (ICH) but is NOT contraindicated in prior ischaemic stroke (and reduced mortality/MACE in PLATO without excess ICH in prior ischaemic stroke). Note also that in NSTEMI patients WITHOUT prior stroke/TIA proceeding to PCI after defining coronary anatomy, ESC 2023 ACS gives prasugrel preference over ticagrelor (Class IIa Level B, ISAR-REACT 5), while strictly forbidding routine prasugrel pre-treatment prior to angiography (ACCOAST, Class III).',
    incorrectOptionExplanations: {
      '0': 'This reverses the contraindication: prior ischaemic stroke or TIA is an absolute Class III contraindication to PRASUGREL, whereas ticagrelor is contraindicated in prior INTRACRANIAL HAEMORRHAGE.',
      '1': 'Clopidogrel is safe (used when potent P2Y12 inhibitors are contraindicated or HBR), while prasugrel is strictly contraindicated here.',
      '3': 'Ticagrelor is safe and guideline-recommended in prior ischaemic stroke (no prior ICH), and aspirin monotherapy immediately after ACS DES PCI causes catastrophic stent thrombosis.',
      '4': 'Prasugrel 5 mg maintenance is used for weight <60 kg or age >=75 years WITHOUT stroke history — prior stroke/TIA remains an absolute contraindication at ALL doses.'
    },
    pathophysiology: 'Prasugrel produces rapid, irreversible, intense P2Y12 platelet inhibition via hepatic CYP activation, conferring net haemorrhagic harm in damaged cerebrovascular beds after prior stroke or TIA.',
    clinicalReasoning: 'ACS PCI P2Y12 checklist: Prior stroke/TIA -> NEVER prasugrel (Class III)! Prior ICH -> NEVER ticagrelor or prasugrel (use clopidogrel)! No prior stroke/TIA & NSTE-ACS anatomy defined for PCI -> prasugrel preferred over ticagrelor (ISAR-REACT 5, ESC Class IIa), but NEVER pre-treat with prasugrel before cath (ACCOAST Class III).',
    clinicalManagementImplications: 'Load ticagrelor 180 mg (90 mg BD maintenance) plus low-dose aspirin 75-100 mg daily (note aspirin MUST be <=100 mg daily with ticagrelor, as higher aspirin doses blunt ticagrelor efficacy in PLATO) plus PPI gastroprotection.',
    examinationPearl: 'P2Y12 contraindications: Prasugrel = ABSOLUTE NO in prior stroke/TIA (Class III) & NO pre-treatment before NSTEMI cath (ACCOAST); dose-reduce to 5 mg if <60 kg or >=75 yr. Ticagrelor = NO in prior ICH & keep aspirin <=100 mg/day (PLATO).',
    commonExaminationTrap: 'Giving prasugrel after remembering ISAR-REACT 5 while overlooking the patient\'s prior ischaemic stroke 3 years ago.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'III', levelOfEvidence: 'B' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'III', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['angiography', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1954',
    batchId: 'phase-7a-batch-40',
    title: 'Diagnosis and antithrombotic management of post-STEMI left ventricular apical thrombus',
    category: 'Acute coronary syndromes',
    subcategory: 'Post-MI left ventricular thrombus',
    learningObjective: 'Confirm suspected post-anterior STEMI LV apical thrombus using contrast echocardiography or CMR and manage anticoagulation duration and concomitant PCI antiplatelet de-escalation.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '60-year-old man',
    medicalHistory: 'Large anterior STEMI treated with primary PCI (proximal LAD DES) 3 days ago. Currently on aspirin 75 mg and ticagrelor 90 mg twice daily.',
    clinicalExamination: 'BP 114/70 mmHg, HR 76 bpm, mild bibasal crackles, neurologically intact.',
    clinicalVignette: 'Three days after primary PCI of the proximal LAD for a large anterior STEMI, transthoracic echocardiography shows LVEF 32%, apical akinesis, and an equivocal apical density. Ultrasound-enhancing contrast echocardiography (and subsequent early gadolinium enhancement CMR) confirms a 15 mm sessile laminated left ventricular apical mural thrombus. What is the most appropriate antithrombotic adjustment and follow-up plan?',
    investigations: [
      { label: 'Contrast TTE / CMR', value: 'LVEF 32%, apical akinesis, confirmed 15 mm left ventricular apical mural thrombus', abnormal: true },
      { label: 'Current antithrombotics', value: 'Aspirin 75 mg OD + ticagrelor 90 mg BD (3 days post-LAD DES)', abnormal: false }
    ],
    options: [
      'Continue aspirin plus ticagrelor alone without oral anticoagulation because DAPT dissolves LV mural thrombi',
      'Perform immediate surgical left ventriculotomy and thrombectomy',
      'Start lifelong full-dose warfarin PLUS aspirin PLUS ticagrelor simultaneously for 12 months',
      'Initiate therapeutic oral anticoagulation (VKA targeting INR 2.0-3.0 or DOAC per contemporary AHA/ESC guidance) for at least 3-6 months, switch ticagrelor to clopidogrel with brief triple therapy (<=1-4 weeks) then dual therapy (OAC + clopidogrel) plus PPI, and confirm thrombus resolution on repeat contrast echo/CMR before stopping OAC',
      'Administer intravenous tenecteplase to lyse the mural thrombus'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Large anterior/apical STEMI satisfies all three limbs of Virchow\'s triad (apical akinesis/stasis, endocardial ischaemic injury, post-MI hypercoagulability), causing LV mural thrombus in ~5-15% of anterior STEMIs (best detected by contrast TTE or gold-standard CMR). Once confirmed, ESC 2023 ACS and AHA scientific statements recommend therapeutic oral anticoagulation (traditionally VKA INR 2.0-3.0, with increasing Class IIa/observational and RCT support for full-dose DOACs such as apixaban/rivaroxaban) for at least 3-6 months, guided by repeat contrast echocardiography or CMR confirming thrombus resolution prior to discontinuation. Because the patient has a fresh proximal LAD DES, AVOID ticagrelor or prasugrel alongside anticoagulation (excess fatal bleeding!) — switch P2Y12 inhibitor to CLOPIDOGREL, minimise triple therapy duration (<=1 week to 1 month), then continue OAC + clopidogrel (+ PPI) until thrombus resolution, after which anticoagulation stops and standard antiplatelet therapy resumes.',
    incorrectOptionExplanations: {
      '0': 'DAPT alone does NOT prevent systemic cardioembolic stroke (~10-15% stroke risk untreated) or dissolve fibrin-rich LV chamber thrombi.',
      '1': 'Open surgical LV thrombectomy carries high perioperative mortality in acute anterior MI and is reserved only for rare cases undergoing concomitant cardiac surgery.',
      '2': 'Combining oral anticoagulation with ticagrelor (and 12 months of triple therapy) causes severe, often fatal major bleeding (Class III harm).',
      '4': 'Systemic thrombolysis for a sessile mural thrombus risks fragmenting the clot into a massive embolic stroke and carries prohibitive bleeding risk.'
    },
    pathophysiology: 'Apical myocardial infarction creates a stagnant akinetic cavity lined by exposed subendothelial collagen and tissue factor, generating a fibrin-rich red mural thrombus analogous to LAA thrombus that responds to thrombin/Factor Xa anticoagulation rather than platelet blockade alone.',
    clinicalReasoning: 'Anterior STEMI + apical akinesis + confirmed LV thrombus -> add OAC (VKA INR 2-3 or DOAC) for 3-6 months + switch ticagrelor -> clopidogrel + keep triple therapy brief (<=1-4 weeks) + add PPI -> repeat contrast echo/CMR at 3-6 months before discontinuing OAC.',
    clinicalManagementImplications: 'If repeat imaging at 3-6 months shows complete thrombus resolution and recovered/stable apex, discontinue OAC and maintain antiplatelet therapy; if thrombus persists (especially mobile/protruding) or apical aneurysm persists, extend OAC.',
    examinationPearl: 'Post-anterior STEMI LV thrombus: Confirm with contrast echo or CMR (gold standard). Treat with OAC (VKA INR 2-3 or DOAC) for 3-6 months -> switch ticagrelor/prasugrel to CLOPIDOGREL, keep triple therapy short, add PPI -> repeat imaging before stopping OAC!',
    commonExaminationTrap: 'Continuing ticagrelor alongside warfarin/DOAC for 12 months of triple therapy, or failing to repeat contrast echo/CMR before stopping anticoagulation.',
    guidelineIds: [
      { id: 'esc-2023-acs', recommendationClass: 'IIa', levelOfEvidence: 'C' },
      { id: 'acc-aha-2025-acs', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['echo', 'cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1955',
    batchId: 'phase-7a-batch-40',
    title: 'Heart Team revascularisation strategy in unprotected left main coronary artery disease (EXCEL / NOBLE)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Left main coronary disease revascularisation',
    learningObjective: 'Integrate SYNTAX score, EXCEL, NOBLE, and individual-patient meta-analysis data to guide CABG vs PCI selection in unprotected left main coronary artery disease.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '66-year-old man',
    medicalHistory: 'Non-diabetic, stable exertional angina, low surgical risk (EuroSCORE II 1.2%), normal LVEF 60%.',
    clinicalExamination: 'BP 126/74 mmHg, HR 64 bpm, unremarkable examination.',
    clinicalVignette: 'A 66-year-old non-diabetic man with low surgical risk and stable angina undergoes coronary angiography revealing an isolated 75% ostial/mid-shaft left main stem stenosis plus a focal mid-RCA lesion (anatomical SYNTAX score 19, low complexity). The Heart Team discusses CABG versus contemporary drug-eluting stent PCI based on the 5-year EXCEL, NOBLE, and Sabatine individual-patient meta-analysis data as reflected in ESC 2024 CCS guidelines. Which counselling statement is MOST accurate?',
    investigations: [
      { label: 'Coronary angiography', value: '75% ostial/shaft left main stem stenosis + focal mid-RCA lesion (SYNTAX score 19)', abnormal: true },
      { label: 'Patient profile', value: 'Non-diabetic, LVEF 60%, EuroSCORE II 1.2% (low surgical risk)', abnormal: false }
    ],
    options: [
      'PCI is strictly contraindicated (Class III) for all left main coronary artery stenoses regardless of SYNTAX score',
      'Medical therapy alone without revascularisation is preferred over both CABG and PCI for 75% left main stenosis',
      'PCI provides significantly lower 5-year repeat revascularisation and spontaneous MI than CABG in left main disease',
      'CABG carries zero periprocedural stroke risk compared with PCI',
      'Both CABG (Class I) and PCI (Class I in low-complexity SYNTAX <=22 left main disease per ESC 2024 CCS) achieve comparable 5-year all-cause mortality in low-SYNTAX left main disease; PCI offers lower early periprocedural stroke/AF and faster recovery, whereas CABG offers lower 5-year spontaneous MI and repeat revascularisation'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'An individual-patient meta-analysis of the four major left main RCTs (SYNTAX, PRECOMBAT, NOBLE, EXCEL; 4,394 patients) showed NO statistically significant difference in 5-year all-cause mortality between contemporary DES PCI and CABG in low-to-intermediate complexity left main disease (11.2% vs 10.2%, HR 1.10, Bayesian absolute difference ~0.2%/year). However, each modality carries distinct trade-offs essential for Heart Team shared decision-making: CABG significantly reduces 5-year spontaneous MI and repeat revascularisation (and remains strongly superior Class I over PCI Class III when SYNTAX score is high >=33!), whereas PCI avoids sternotomy, speeds recovery, and lowers early periprocedural stroke and atrial fibrillation. Under ESC 2024 CCS guidelines, CABG is Class I Level A overall for LM disease, and PCI is Class I Level A as a recommended alternative in low-complexity LM disease (SYNTAX <=22) when equivalent completeness can be achieved.',
    incorrectOptionExplanations: {
      '0': 'PCI is Class III ONLY in high-complexity left main disease (SYNTAX >=33) when surgical risk is acceptable; in low-SYNTAX (<=22) ostial/shaft LM disease, PCI is a Class I alternative.',
      '1': 'Significant left main stem stenosis (>=50%) is a Class I prognostic revascularisation indication (excluded from ISCHEMIA!).',
      '2': 'Across both EXCEL and NOBLE, CABG — NOT PCI — had significantly lower rates of spontaneous MI and repeat revascularisation at 5 years.',
      '3': 'CABG carries a slightly higher early (first year) risk of stroke (and much higher postoperative AF) than PCI, though overall 5-year stroke rates converge.'
    },
    pathophysiology: 'The left main stem supplies >70-80% of left ventricular myocardial mass; ostial/shaft lesions have straightforward stent geometry (low SYNTAX), whereas diffuse complex distal trifurcations/multivessel disease (high SYNTAX >=33) favour surgical bypass.',
    clinicalReasoning: 'Unprotected Left Main >=50% -> NEVER leave medically managed (excluded from ISCHEMIA!) -> check SYNTAX score & surgical risk: Low SYNTAX (<=22, ostial/shaft) -> Heart Team shared decision between CABG (Class I, fewer late MIs/re-revasc) and PCI (Class I, less early stroke/faster recovery). High SYNTAX (>=33) -> CABG strongly preferred (Class I; PCI Class III).',
    clinicalManagementImplications: 'If PCI is selected by the patient and Heart Team, mandate intravascular imaging guidance (IVUS/OCT Class I Level A) to optimise left main stent expansion.',
    examinationPearl: 'Unprotected Left Main (excluded from ISCHEMIA -> always revascularise!): Low SYNTAX (<=22) -> CABG or PCI comparable 5-yr mortality (CABG = fewer spontaneous MIs & repeat revasc; PCI = faster recovery & less early stroke/AF). High SYNTAX (>=33) -> CABG Class I, PCI Class III.',
    commonExaminationTrap: 'Stating that PCI is prohibited for low-SYNTAX ostial/shaft left main disease, or conversely claiming PCI has lower repeat revascularisation than CABG.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'acc-aha-scai-2021-revasc', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-excel', 'trial-noble', 'trial-syntax'],
    relatedModuleLinks: ['angiography', 'trials', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1956',
    batchId: 'phase-7a-batch-40',
    title: 'Initial conservative vs routine invasive strategy in stable CAD with advanced CKD (ISCHEMIA-CKD)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Chronic coronary syndromes in chronic kidney disease',
    learningObjective: 'Apply ISCHEMIA-CKD results showing no mortality/MI benefit and higher stroke and dialysis-initiation risk from routine invasive management in stable CAD with advanced CKD (eGFR <30).',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 90,
    patientDemographics: '70-year-old man',
    medicalHistory: 'Stage 4 CKD (eGFR 21 mL/min/1.73 m2, not yet on dialysis), hypertension, diabetes. Mild CCS class I exertional angina well controlled on bisoprolol 5 mg and amlodipine 5 mg. LVEF 56%.',
    clinicalExamination: 'BP 124/72 mmHg, HR 62 bpm, euvolaemic, no angina at rest.',
    clinicalVignette: 'A 70-year-old man with stage 4 CKD (eGFR 21 mL/min/1.73 m2, pre-dialysis) and mild, well-controlled CCS class I angina undergoes myocardial perfusion scintigraphy showing moderate reversible inferolateral ischaemia (12% myocardium) with preserved LVEF (56%). Left main disease is not suspected clinically. Based on the ISCHEMIA-CKD randomised trial, what is the most appropriate initial management strategy?',
    investigations: [
      { label: 'Renal function', value: 'Stage 4 CKD, eGFR 21 mL/min/1.73 m2 (pre-dialysis)', abnormal: true },
      { label: 'Stress perfusion & LVEF', value: 'Moderate reversible ischaemia (12%), LVEF 56%, mild well-controlled symptoms', abnormal: true }
    ],
    options: [
      'Initial conservative guideline-directed medical therapy (optimising secondary prevention and antianginals) rather than routine invasive angiography, because ISCHEMIA-CKD showed zero reduction in death or MI with routine invasive strategy and significantly HIGHER stroke and death/dialysis initiation',
      'Immediate routine invasive coronary angiography and multivessel PCI to prevent progression to dialysis',
      'Mandatory prophylactic CABG to improve 3-year survival in asymptomatic stage 4 CKD',
      'Discontinue statins and SGLT2 inhibitors because lipid lowering is ineffective in stage 4 pre-dialysis CKD',
      'Perform routine invasive angiography specifically because ISCHEMIA-CKD demonstrated major angina quality-of-life gains in minimally symptomatic CKD patients'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'In the landmark ISCHEMIA-CKD randomised trial (777 patients with stable CAD, moderate-to-severe ischaemia, and advanced CKD with eGFR <30 mL/min/1.73 m2 or on dialysis), an initial routine invasive strategy (angiography + PCI/CABG) did NOT reduce all-cause death or non-fatal MI compared with optimal medical therapy alone (3-year event rate 36.4% vs 36.7%, HR 1.01, confirmed at 5-year ISCHEMIA-CKD EXTEND follow-up), did NOT improve angina quality of life (unlike the main ISCHEMIA trial!), AND significantly INCREASED stroke (HR 3.76) as well as the composite of death or new initiation of dialysis (HR 1.48) due to contrast-associated AKI and atheroembolism. Therefore, initial optimal medical therapy is strongly preferred in advanced CKD with stable/well-controlled symptoms, reserving ultra-low-contrast invasive angiography for refractory angina or ACS.',
    incorrectOptionExplanations: {
      '1': 'Routine invasive angiography actually INCREASED the risk of death or new dialysis initiation (HR 1.48) and nearly quadrupled stroke risk (HR 3.76) in ISCHEMIA-CKD.',
      '2': 'Prophylactic CABG offered no survival advantage over conservative therapy in ISCHEMIA-CKD.',
      '3': 'Statins + ezetimibe (SHARP trial) and SGLT2 inhibitors (DAPA-CKD, EMPA-KIDNEY) remain strongly beneficial in pre-dialysis stage 4 CKD (down to eGFR 20 mL/min).',
      '4': 'Unlike the main ISCHEMIA trial, ISCHEMIA-CKD showed NO significant angina or quality-of-life improvement with routine invasive management.'
    },
    pathophysiology: 'Advanced CKD promotes diffuse medial arterial calcification, severe microvascular rarefaction, and extreme vulnerability to contrast nephropathy and periprocedural atheroembolic stroke, shifting the risk-benefit ratio decisively against routine invasive intervention in stable patients.',
    clinicalReasoning: 'Stable CCS + moderate-severe ischaemia + eGFR <30 (pre-dialysis/dialysis) + controlled symptoms -> ISCHEMIA-CKD proves initial conservative GDMT is superior (routine invasive = neutral death/MI + 3.76x stroke + 1.48x death/dialysis).',
    clinicalManagementImplications: 'Optimise kidney- and cardio-protective GDMT (high-intensity statin/ezetimibe, SGLT2i if eGFR >=20, RAS blocker/BP control, antianginals) and reserve ultra-low-contrast angiography only for refractory limiting angina or ACS.',
    examinationPearl: 'ISCHEMIA-CKD (eGFR <30 or dialysis + stable moderate-severe ischaemia): Routine invasive strategy = NO mortality/MI benefit, NO QoL gain, and SIGNIFICANTLY HIGHER stroke (HR 3.76) & death/dialysis initiation (HR 1.48)! Treat medically first.',
    commonExaminationTrap: 'Assuming moderate-to-severe ischaemia on a nuclear stress test in stage 4 CKD mandates routine coronary angiography and stenting.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'A' },
      { id: 'aha-acc-2023-ccd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-ischemia-ckd', 'trial-ischemia'],
    relatedModuleLinks: ['qbank', 'trials', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1957',
    batchId: 'phase-7a-batch-40',
    title: 'PCI vs CABG and myocardial viability in ischaemic cardiomyopathy (REVIVED-BCIS2 vs STICHES)',
    category: 'Chronic coronary syndromes',
    subcategory: 'Revascularisation in ischaemic HFrEF',
    learningObjective: 'Contrast REVIVED-BCIS2 (PCI neutral vs optimal GDMT in ischaemic HFrEF despite viability) with STICHES (long-term survival benefit of CABG in multivessel ischaemic HFrEF).',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '68-year-old man',
    medicalHistory: 'Ischaemic HFrEF (LVEF 27%) with severe proximal 3-vessel CAD, minimal angina (CCS class 0-I), already stable on quadruple GDMT (sacubitril/valsartan, bisoprolol, eplerenone, dapagliflozin). High frailty/severe COPD makes him inoperable for CABG.',
    clinicalExamination: 'NYHA class II, BP 112/68 mmHg, HR 62 bpm, euvolaemic.',
    clinicalVignette: 'A 68-year-old man with ischaemic cardiomyopathy (LVEF 27%), multivessel CAD, and NO limiting angina is optimised on full quadruple GDMT. Because severe COPD and frailty make him prohibitively high risk for surgical CABG, the team considers multivessel PCI solely to improve survival and recover LVEF after cardiac MRI demonstrates 6 viable dysfunctional myocardial segments (with moderate patchy scar). Based on REVIVED-BCIS2 and its CMR viability substudy, what is the evidence-based conclusion?',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 27%, 6 viable dysfunctional segments (<=50% transmural LGE), total scar burden 18%', abnormal: true },
      { label: 'Clinical & Surgical status', value: 'Optimal quadruple GDMT, NO angina (CCS 0-I), prohibitive surgical risk for CABG', abnormal: false }
    ],
    options: [
      'Multivessel PCI in viable myocardium reduces all-cause mortality by 35% and doubles LVEF compared with quadruple GDMT alone',
      'Multivessel PCI added to optimal GDMT did NOT reduce all-cause death, heart failure hospitalisation, or improve LVEF in REVIVED-BCIS2 — EVEN in patients with extensive demonstrable myocardial viability (scar burden predicted prognosis, not PCI benefit); continue optimal GDMT (+ CRT/ICD as indicated) rather than performing prognostic PCI',
      'The presence of 6 viable segments mandates emergency PCI within 24 hours regardless of angina',
      'Discontinue quadruple GDMT because coronary revascularisation replaces medical therapy in HFrEF',
      'Viability on CMR guarantees complete LVEF normalisation after PCI in >90% of patients'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'In the landmark REVIVED-BCIS2 randomised trial (700 patients with severe ischaemic LV dysfunction LVEF <=35%, extensive multivessel CAD amenable to PCI, and demonstrable myocardial viability on CMR/DSE), multivessel PCI added to contemporary optimal medical therapy did NOT reduce the primary composite of all-cause death or heart failure hospitalisation (37.2% vs 38.0%, HR 0.99, p = 0.96) and produced ZERO incremental improvement in LVEF at 6 or 12 months compared with optimal medical therapy alone! Crucially, the REVIVED-BCIS2 CMR viability substudy (Perera et al., Circulation 2023) further showed that extent of viable myocardium did NOT interact with PCI benefit — instead, total CMR SCAR BURDEN predicted adverse outcomes and inverse LVEF recovery irrespective of PCI. By contrast, in surgically operable patients with ischaemic HFrEF and multivessel CAD, CABG reduced 10-year all-cause mortality in STICHES (ESC 2024 CCS Class I for CABG in surgical candidates; PCI only Class IIb / for refractory angina or ACS).',
    incorrectOptionExplanations: {
      '0': 'REVIVED-BCIS2 proved exactly the opposite: HR 0.99 (completely neutral) for death/HF hospitalisation and zero difference in LVEF recovery between PCI + GDMT and GDMT alone.',
      '2': 'Demonstrable viability does NOT confer a prognostic indication for PCI in angina-free ischaemic HFrEF.',
      '3': 'Quadruple GDMT is the foundation of survival and LVEF reverse remodelling in ischaemic HFrEF and is never replaced by PCI.',
      '4': 'Even with extensive viability, LVEF recovery was identical in the GDMT-only and PCI arms in REVIVED-BCIS2.'
    },
    pathophysiology: 'Whereas surgical CABG bypasses entire proximal epicardial conduits (protecting against future fatal plaque ruptures across diffuse atherosclerosis — STICHES), focal PCI does not prevent downstream fatal myocardial infarctions outside stented segments and adds periprocedural myocardial injury.',
    clinicalReasoning: 'Ischaemic HFrEF (LVEF <=35%) + multivessel CAD + optimal GDMT: (1) Surgical candidate -> Heart Team favours CABG (STICHES, ESC 2024 CCS Class I). (2) Inoperable/no angina -> Do NOT perform prognostic PCI based on viability (REVIVED-BCIS2 neutral HR 0.99; scar burden predicts prognosis, not viability-PCI interaction) -> maximise GDMT + ICD/CRT!',
    clinicalManagementImplications: 'Continue quadruple GDMT, ensure primary-prevention ICD/CRT evaluation after >=3 months GDMT, and reserve PCI strictly for refractory limiting angina or acute coronary syndrome.',
    examinationPearl: 'Ischaemic HFrEF (LVEF <=35%) revascularisation contrast: CABG = 10-yr survival benefit (STICHES, ESC Class I in surgical candidates). PCI + GDMT = NEUTRAL for death, HFH, and LVEF even WITH viability (REVIVED-BCIS2, HR 0.99; CMR scar burden predicts risk)!',
    commonExaminationTrap: 'Recommending multivessel PCI solely because CMR showed viable myocardium in an angina-free inoperable ischaemic HFrEF patient.',
    guidelineIds: [
      { id: 'esc-2024-ccs', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'IIb', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-revived-bcis2', 'study-revived-viability-2023', 'study-kim-2000-viability'],
    relatedModuleLinks: ['cmr', 'angiography', 'trials', 'qbank']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1958',
    batchId: 'phase-7a-batch-40',
    title: 'Intensive rapid GDMT initiation and post-discharge titration after acute heart failure (STRONG-HF)',
    category: 'Heart failure',
    subcategory: 'Acute heart failure discharge optimisation',
    learningObjective: 'Apply STRONG-HF and ESC 2023 Heart Failure Update Class I Level B recommendations for rapid pre-discharge initiation and intensive 6-week uptitration of quadruple GDMT.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 80,
    patientDemographics: '64-year-old man',
    medicalHistory: 'Admitted with de novo acute decompensated HFrEF (LVEF 29%). Successfully decongested with IV furosemide over 5 days; now clinically euvolaemic and ready for discharge.',
    clinicalExamination: 'BP 118/72 mmHg, HR 78 bpm sinus rhythm, clear lungs, no peripheral oedema.',
    clinicalVignette: 'A 64-year-old man admitted with de novo acute heart failure (LVEF 29%) is now clinically euvolaemic on oral furosemide 40 mg daily. His eGFR is 66 mL/min, potassium is 4.1 mmol/L, BP is 118/72 mmHg, and HR is 78 bpm. According to the STRONG-HF trial and ESC 2023 Focused Update on Heart Failure, what is the Class I Level B discharge and follow-up strategy for disease-modifying pharmacotherapy?',
    investigations: [
      { label: 'Discharge stability', value: 'Euvolaemic, BP 118/72 mmHg, HR 78 bpm, LVEF 29%', abnormal: true },
      { label: 'Biochemistry', value: 'eGFR 66 mL/min/1.73 m2, potassium 4.1 mmol/L, NT-proBNP falling', abnormal: false }
    ],
    options: [
      'Discharge on oral furosemide alone and ask his primary care physician to start one drug every 3 months over the next year',
      'Start only a beta-blocker before discharge and wait 6 months before considering an SGLT2 inhibitor or MRA',
      'Initiate all four guideline-directed HFrEF drug classes (ARNI/ACEi, beta-blocker, MRA, and SGLT2 inhibitor) at low doses BEFORE hospital discharge and schedule intensive structured follow-up visits within the first 6 weeks (monitoring symptoms, BP, HR, K+, eGFR, and NT-proBNP) to rapidly uptitrate toward target doses',
      'Withhold all GDMT until repeat echocardiography 6 months later confirms LVEF remains below 35%',
      'Discharge on digoxin and high-dose oral nitrates as sole disease-modifying therapy'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'The early post-discharge period ("vulnerable phase") carries the highest risk of heart failure readmission and mortality. In the landmark STRONG-HF randomised trial (stopped early for overwhelming efficacy), an intensive strategy of initiating oral GDMT BEFORE hospital discharge and rapidly uptitrating toward 100% target doses within 2-6 weeks alongside frequent structured safety visits (weeks 1, 2, 3, and 6 checking clinical congestion, BP, HR, serum creatinine, potassium, and NT-proBNP) reduced 180-day all-cause death or heart failure readmission by 34% (15.2% vs 23.3%, p = 0.0021) and significantly improved quality of life. Based directly on STRONG-HF, the ESC 2023 Heart Failure Update issued a NEW Class I Level B recommendation for intensive initiation and rapid uptitration of evidence-based treatment before discharge and during frequent careful follow-up visits in the first 6 weeks post-HF hospitalisation.',
    incorrectOptionExplanations: {
      '0': 'Traditional slow sequential titration over 6-12 months leaves patients unprotected during the highest-risk 90-day post-discharge window and leads to severe therapeutic inertia.',
      '1': 'Simultaneous low-dose initiation of all four pillars (ARNI/ACEi, BB, MRA, SGLT2i — noting SGLT2i and MRA have minimal BP-lowering effect!) delivers early additive mortality reduction within weeks.',
      '3': 'Delaying GDMT for 6 months violates Class I guidelines and prevents early LV reverse remodelling.',
      '4': 'Digoxin and nitrates are NOT replacements for the four Class I mortality-reducing pillars of HFrEF.'
    },
    pathophysiology: 'Each of the four HFrEF drug classes targets an independent neurohormonal/cardiometabolic pathway (RAAS/neprilysin, sympathetic nervous system, mineralocorticoid fibrosis, SGLT2 natriuresis/energetics), producing rapid additive reductions in sudden death and pump failure within 2-4 weeks of initiation.',
    clinicalReasoning: 'Acute HFrEF decongested & ready for discharge -> start low-dose quadruple therapy (ARNI/ACEi + BB + MRA + SGLT2i) IN HOSPITAL -> frequent safety visits weeks 1-6 (clinical exam + K+/eGFR + NT-proBNP) -> rapid uptitration to target doses (STRONG-HF, ESC 2023 Class I Level B).',
    clinicalManagementImplications: 'Book the first heart failure clinic review within 1-2 weeks of discharge with blood tests (creatinine, K+, NT-proBNP) to safely accelerate dosing toward target.',
    examinationPearl: 'STRONG-HF -> ESC 2023 HF Update Class I Level B: Initiate quadruple GDMT BEFORE discharge and rapidly uptitrate during frequent structured safety visits over the first 6 weeks (check BP, HR, K+, eGFR, NT-proBNP) -> cuts 180-day death/HF readmission by 34%!',
    commonExaminationTrap: 'Waiting months to sequentially add one HFrEF pillar at a time instead of starting all four pillars early before discharge with structured 6-week uptitration.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    trialIds: ['trial-dapa-hf', 'trial-paradigm-hf'],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1959',
    batchId: 'phase-7a-batch-40',
    title: 'Long-term continuation of GDMT in heart failure with improved ejection fraction (TRED-HF)',
    category: 'Heart failure',
    subcategory: 'HFimpEF and remission vs cure',
    learningObjective: 'Maintain full quadruple GDMT indefinitely in patients with HFimpEF (recovered LVEF >40-50%) based on the high relapse rate demonstrated in TRED-HF.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '47-year-old man',
    medicalHistory: 'Idiopathic non-ischaemic dilated cardiomyopathy diagnosed 2 years ago with baseline LVEF 24% and LVEDD 64 mm. Treated faithfully with sacubitril/valsartan, bisoprolol, eplerenone, and dapagliflozin. Now completely asymptomatic (NYHA class I).',
    clinicalExamination: 'BP 118/72 mmHg, HR 60 bpm, completely euvolaemic.',
    clinicalVignette: 'A 47-year-old man diagnosed 2 years ago with non-ischaemic dilated cardiomyopathy (initial LVEF 24%) has responded remarkably to quadruple GDMT. Today he is completely asymptomatic (NYHA class I), his NT-proBNP is completely normal (62 pg/mL), and cardiac MRI shows LVEF has improved to 56% with normalised LV end-diastolic volume. He asks if he can now stop his four heart failure medications because his heart has "healed". What is the Class I guideline recommendation?',
    investigations: [
      { label: 'Serial CMR LVEF & Volumes', value: 'LVEF improved from 24% to 56% (HFimpEF), normal LV volumes', abnormal: false },
      { label: 'NT-proBNP', value: '62 pg/mL (normal)', abnormal: false }
    ],
    options: [
      'Stop all four heart failure medications immediately because LVEF >50% proves permanent biological cure',
      'Discontinue sacubitril/valsartan, eplerenone, and dapagliflozin while keeping bisoprolol alone',
      'Stop all medications and repeat an echocardiogram in 3 years',
      'Continue full guideline-directed medical therapy indefinitely (Class I Level B) because LVEF normalisation represents pharmacological REMISSION rather than cure, and phased GDMT withdrawal caused ~40% cardiomyopathy relapse within 6 months in TRED-HF',
      'Switch from quadruple GDMT to oral furosemide 40 mg daily monotherapy'
    ],
    correctIndex: 3,
    correctAnswerExplanation: 'Heart failure with improved ejection fraction (HFimpEF — defined by prior LVEF <=40% improving by >=10 points to >40%) represents disease REMISSION maintained by continuous neurohormonal blockade, NOT permanent myocardial cure. In the landmark TRED-HF randomised trial (Lancet 2019), supervised phased withdrawal of GDMT in completely asymptomatic recovered DCM patients (LVEF >=50%, normal LV volumes, normal NT-proBNP) resulted in rapid cardiomyopathy relapse in 44% of patients within JUST 6 MONTHS (falling LVEF >=10%, rising LVEDV >10%, doubling NT-proBNP, or clinical HF), compared with 0% relapse in those who continued therapy! Accordingly, AHA/ACC/HFSA 2022 HF guidelines assign a Class I Level B recommendation (echoed by ESC guidelines) to CONTINUE GDMT indefinitely in patients with HFimpEF (diuretics may be reduced/stopped if euvolaemic, but neurohormonal pillars must continue).',
    incorrectOptionExplanations: {
      '0': 'Stopping GDMT in recovered DCM precipitates relapse in >40% of patients within 6 months (TRED-HF) and risks sudden death or irreversible deterioration.',
      '1': 'Partial withdrawal of RAAS/MRA/SGLT2i therapy removes key anti-remodelling protection and causes relapse.',
      '2': 'Abrupt cessation without follow-up is dangerous given the rapid 6-month relapse kinetics seen in TRED-HF.',
      '4': 'Loop diuretics have zero anti-remodelling benefit and can actually be tapered off in euvolaemic HFimpEF, whereas GDMT must be continued.'
    },
    pathophysiology: 'Even after macroscopic LV size and LVEF normalise, underlying sarcomeric/genetic susceptibility, microscopic myocardial fibrosis, and abnormal molecular stress signalling persist; removing neurohormonal suppression allows adrenergic/RAAS reactivation and rapid re-dilatation.',
    clinicalReasoning: 'Recovered DCM / HFimpEF (LVEF 24% -> 56%, normal NT-proBNP) -> remission, NOT cure! -> CONTINUE quadruple GDMT indefinitely (TRED-HF: 44% relapse within 6 months on withdrawal -> Class I Level B continuation).',
    clinicalManagementImplications: 'Educate the patient clearly that normalised LVEF proves his medications are actively working and must be continued long-term (loop diuretics may be weaned if no congestion), and arrange periodic surveillance.',
    examinationPearl: 'HFimpEF (LVEF recovered >40-50%) = REMISSION, NOT CURE! TRED-HF showed 44% relapse within 6 months of stopping GDMT -> Class I Level B recommendation to CONTINUE GDMT indefinitely (only loop diuretics can be weaned if euvolaemic).',
    commonExaminationTrap: 'De-escalating or stopping ARNI/beta-blocker/MRA/SGLT2i once LVEF recovers above 50% and NT-proBNP normalises.',
    guidelineIds: [
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'esc-2023-hf-update', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['cmr', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1960',
    batchId: 'phase-7a-batch-40',
    title: 'Ivabradine eligibility and sinus-rhythm requirement in symptomatic HFrEF (SHIFT)',
    category: 'Heart failure',
    subcategory: 'HFrEF second-line heart-rate modulation',
    learningObjective: 'Apply exact SHIFT trial criteria for ivabradine in HFrEF (LVEF <=35%, maximally tolerated beta-blocker, SINUS RHYTHM, resting HR >=70 bpm) and recognise its total ineffectiveness in atrial fibrillation.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 85,
    patientDemographics: '62-year-old man',
    medicalHistory: 'Ischaemic HFrEF (LVEF 31%), NYHA class III, taking maximally tolerated carvedilol 25 mg twice daily, sacubitril/valsartan, spironolactone, and empagliflozin. Persistent resting sinus tachycardia.',
    clinicalExamination: 'BP 106/66 mmHg, pulse 78 bpm regular, euvolaemic, clear lungs.',
    clinicalVignette: 'A 62-year-old man with NYHA class III HFrEF (LVEF 31%) is already on maximally tolerated quadruple GDMT including carvedilol 25 mg twice daily. His 12-lead ECG confirms SINUS RHYTHM at a resting heart rate of 78 bpm (QRS 102 ms), and his BP is 106/66 mmHg. Which targeted pharmacological agent inhibits the sinoatrial If "funny" current to reduce heart failure hospitalisations and cardiovascular death (SHIFT trial) without lowering blood pressure — and would be completely INEFFECTIVE if he were in atrial fibrillation?',
    investigations: [
      { label: '12-lead ECG', value: 'Sinus rhythm at 78 bpm (>=70 bpm), narrow QRS 102 ms', abnormal: true },
      { label: 'Current therapy & LVEF', value: 'Maximally tolerated carvedilol 25 mg BD + ARNI + MRA + SGLT2i; LVEF 31%', abnormal: true }
    ],
    options: [
      'Diltiazem 240 mg daily added to carvedilol',
      'Oral amiodarone 200 mg daily to slow the sinus rate',
      'CRT-D implantation despite narrow QRS 102 ms',
      'Ranolazine 500 mg twice daily to lower resting sinus heart rate',
      'Ivabradine 5 mg twice daily (titrated up to 7.5 mg twice daily targeting resting sinus HR 50-60 bpm), Class IIa in sinus rhythm with HR >=70 bpm and LVEF <=35% despite maximally tolerated beta-blocker'
    ],
    correctIndex: 4,
    correctAnswerExplanation: 'Ivabradine selectively inhibits the hyperpolarisation-activated cyclic nucleotide-gated If ("funny") pacemaker channel located exclusively in SINOATRIAL NODE cells, slowing diastolic phase-4 depolarisation and lowering heart rate WITHOUT negative inotropy, AV nodal blockade, or blood pressure reduction. In the landmark SHIFT randomised trial (6,558 HFrEF patients with LVEF <=35%, sinus rhythm, resting HR >=70 bpm despite maximally tolerated beta-blocker), ivabradine reduced the primary composite of cardiovascular death or heart failure hospitalisation by 18% (HR 0.82, p < 0.0001). Both ESC and AHA/ACC HF guidelines assign ivabradine a Class IIa Level B recommendation ONLY in SINUS RHYTHM with resting HR >=70 bpm, LVEF <=35%, and maximally tolerated beta-blocker (or beta-blocker intolerance). Because If channels act on the SA node, ivabradine has ZERO rate-lowering effect in atrial fibrillation (and actually slightly increases incident AF risk) and can cause transient luminous visual phenomena (phosphenes) via retinal Ih channels.',
    incorrectOptionExplanations: {
      '0': 'Non-dihydropyridine calcium-channel blockers (diltiazem, verapamil) are strictly CONTRAINDICATED (Class III harm) in HFrEF due to negative inotropy.',
      '1': 'Amiodarone is not indicated for sinus tachycardia in HFrEF and carries severe extracardiac toxicity.',
      '2': 'CRT is Class III HARM in HFrEF with narrow QRS <130 ms (EchoCRT).',
      '3': 'Ranolazine inhibits late INa and does NOT lower sinus heart rate.'
    },
    pathophysiology: 'Resting sinus tachycardia >=70 bpm in HFrEF elevates myocardial oxygen demand, shortens diastolic coronary perfusion, and impairs force-frequency contractility; selective SA-nodal If blockade reduces HR cleanly without reducing systemic BP or LV contractility.',
    clinicalReasoning: 'Symptomatic HFrEF (LVEF <=35%) + maximally tolerated BB + SINUS RHYTHM + resting HR >=70 bpm (78 bpm) -> ivabradine (SHIFT, Class IIa Level B). Check: NEVER use ivabradine in AF; ALWAYS maximise beta-blocker first (beta-blockers reduce all-cause mortality!).',
    clinicalManagementImplications: 'Warn the patient about transient benign visual brightness phenomena (phosphenes) and monitor for symptomatic bradycardia or new-onset atrial fibrillation (stop ivabradine if permanent AF develops).',
    examinationPearl: 'Ivabradine (SHIFT, Class IIa): Symptomatic HFrEF + LVEF <=35% + MAX beta-blocker + SINUS RHYTHM + HR >=70 bpm. Acts ONLY on SA node If channel (useless in AF!); does NOT lower BP; unique side effect = visual phosphenes.',
    commonExaminationTrap: 'Prescribing ivabradine to a patient in atrial fibrillation or before maximising beta-blocker dosage.',
    guidelineIds: [
      { id: 'esc-2023-hf-update', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1961',
    batchId: 'phase-7a-batch-40',
    title: 'Antithrombotic optimisation and acquired von Willebrand GI bleeding in HeartMate 3 LVAD (ARIES-HM3)',
    category: 'Heart failure',
    subcategory: 'Durable mechanical circulatory support (LVAD)',
    learningObjective: 'Recognise continuous-flow LVAD-induced acquired von Willebrand syndrome / GI angiodysplasia bleeding and apply ARIES-HM3 trial evidence allowing safe aspirin omission on HeartMate 3 LVADs.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'International / General',
    estimatedTimeSec: 95,
    patientDemographics: '63-year-old man',
    medicalHistory: 'Destination-therapy HeartMate 3 fully magnetically levitated centrifugal-flow LVAD implanted 9 months ago for end-stage ischaemic HFrEF. Taking warfarin (target INR 2.0-3.0) plus aspirin 100 mg daily. Two recent episodes of iron-deficiency melaena from jejunal angiodysplasia.',
    clinicalExamination: 'No palpable radial pulse (continuous flow), Doppler MAP 76 mmHg, normal LVAD hum, pump power 4.4 W, LDH normal 210 U/L.',
    clinicalVignette: 'A 63-year-old man supported on a HeartMate 3 fully magnetically levitated LVAD experiences recurrent gastrointestinal bleeding from small-bowel arteriovenous malformations (angiodysplasia) while taking warfarin (INR 2.3) plus aspirin 100 mg daily. Pump parameters are completely normal with no elevation in LDH or plasma-free haemoglobin (excluding pump thrombosis). Based on the ARIES-HM3 randomised trial (JAMA 2023) and ISHLT 2023 MCS guidelines, what is the pathophysiology of his GI bleeding and the best evidence-based antithrombotic modification?',
    investigations: [
      { label: 'LVAD telemetry & Haemolysis screen', value: 'HeartMate 3 normal power (4.4 W) & pulsatility index; normal LDH 210 U/L (no pump thrombosis)', abnormal: false },
      { label: 'Capsule endoscopy & Coagulation', value: 'Jejunal angiodysplasia; INR 2.3 on warfarin + aspirin 100 mg OD; reduced high-molecular-weight vWF multimers', abnormal: true }
    ],
    options: [
      'Continuous-flow shear stress cleaves high-molecular-weight von Willebrand factor multimers (acquired vWS) while low pulsatility promotes GI angiodysplasia — DISCONTINUE aspirin and maintain warfarin alone (INR 2.0-3.0), which ARIES-HM3 proved reduces non-surgical bleeding by 34% without increasing pump thrombosis or stroke',
      'Discontinue warfarin permanently and continue aspirin 100 mg daily alone because HeartMate 3 requires no oral anticoagulation',
      'Switch warfarin to dabigatran 150 mg twice daily plus clopidogrel',
      'Increase target warfarin INR to 3.5-4.5 to prevent micro-angiodysplasia formation',
      'Explant the HeartMate 3 LVAD immediately because GI angiodysplasia always indicates imminent pump thrombosis'
    ],
    correctIndex: 0,
    correctAnswerExplanation: 'Continuous-flow LVADs create a classic Heyde-syndrome-like bleeding diathesis via two mechanisms: (1) supraphysiological impeller shear stress unfolds and exposes high-molecular-weight von Willebrand factor (vWF) multimers to ADAMTS13 proteolysis (acquired von Willebrand syndrome), AND (2) narrow arterial pulse pressure stimulates mucosal hypoperfusion and VEGF/angiopoietin-2-driven gastrointestinal angiodysplasia. Historically, warfarin + aspirin was standard, causing frequent GI bleeding. In the landmark ARIES-HM3 double-blind RCT (628 HeartMate 3 LVAD patients), omitting aspirin (placebo + warfarin INR 2.0-3.0 vs aspirin 100 mg + warfarin) was NON-INFERIOR for thrombotic safety (ZERO excess pump thrombosis or stroke!) and significantly REDUCED non-surgical bleeding events by 34% (rate ratio 0.66, p = 0.002), establishing warfarin monotherapy as the modern HeartMate 3 standard (with octreotide/thalidomide/digoxin/pump-speed adjustment for refractory GI AVM bleeding).',
    incorrectOptionExplanations: {
      '1': 'Warfarin (VKA) remains MANDATORY for HeartMate 3 LVADs; stopping warfarin completely risks catastrophic thromboembolic stroke and inflow/outflow graft thrombosis.',
      '2': 'DOACs (dabigatran/apixaban) are NOT proven safe in durable LVADs (similar to mechanical heart valves — dabigatran failed in small LVAD trials).',
      '3': 'Raising INR to 3.5-4.5 massively worsens life-threatening GI and intracranial haemorrhage.',
      '4': 'Normal pump power and normal LDH (210 U/L) cleanly rule out pump thrombosis (which manifests as power spikes, LDH >2.5x ULN, haemoglobinuria, and recurrent HF).'
    },
    pathophysiology: 'Just like severe aortic stenosis (Heyde syndrome), continuous-flow LVAD shear stress degrades high-molecular-weight vWF multimers needed for platelet adhesion at fragile low-pulsatility GI mucosal angiodysplasias.',
    clinicalReasoning: 'HeartMate 3 LVAD + recurrent GI AVM bleeding + normal pump power/LDH -> mechanism = acquired vWS + low-pulsatility angiodysplasia -> ARIES-HM3: STOP aspirin, KEEP warfarin (INR 2.0-3.0) -> 34% fewer bleeding events with zero excess pump thrombosis!',
    clinicalManagementImplications: 'Target Doppler MAP 70-80 mmHg (hypertension increases LVAD stroke and aortic regurgitation), monitor LDH regularly for haemolysis, and consider endoscopic argon plasma coagulation or octreotide/digoxin if GI bleeding persists despite stopping aspirin.',
    examinationPearl: 'HeartMate 3 LVAD GI bleeding = shear-induced acquired vWS + low-pulsatility GI angiodysplasia. ARIES-HM3 trial: Omitting aspirin (warfarin INR 2.0-3.0 ALONE) cuts non-surgical bleeding by 34% with ZERO excess pump thrombosis or stroke! (Pump thrombosis triad: power spikes + LDH >2.5x ULN + haemoglobinuria.)',
    commonExaminationTrap: 'Stopping warfarin instead of aspirin on a HeartMate 3 LVAD, or misdiagnosing benign GI bleeding with normal LDH as pump thrombosis.',
    guidelineIds: [
      { id: 'ishlt-2023-mcs-guidelines', recommendationClass: 'I', levelOfEvidence: 'B' },
      { id: 'aha-acc-hfsa-2022-hf', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1962',
    batchId: 'phase-7a-batch-40',
    title: 'Multimodality diagnosis, immunosuppression, and ICD strategy in cardiac sarcoidosis',
    category: 'Cardiomyopathies',
    subcategory: 'Cardiac sarcoidosis',
    learningObjective: 'Diagnose active cardiac sarcoidosis using CMR LGE plus fasting FDG-PET, initiate corticosteroid immunosuppression, and implant an ICD rather than a simple pacemaker when pacing is needed.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    estimatedTimeSec: 95,
    patientDemographics: '49-year-old man',
    medicalHistory: 'Previously healthy, non-smoker. Presented with presyncope and newly diagnosed complete heart block at age 49. Coronary angiography completely normal.',
    clinicalExamination: 'Pulse 38 bpm escape rhythm, BP 118/70 mmHg, clear lungs, no rash or uveitis.',
    clinicalVignette: 'A 49-year-old previously healthy man presents with unexplained complete AV block and normal coronary arteries. Cardiac MRI reveals LVEF 46% with patchy mid-wall and subepicardial late gadolinium enhancement in the basal interventricular septum and anterior wall. After a 24-hour high-fat/zero-carbohydrate preparation diet, cardiac 18F-FDG PET demonstrates intense focal myocardial FDG uptake in the basal septum matching the LGE plus avid hilar/mediastinal lymphadenopathy (EBUS biopsy confirms non-caseating epithelioid granulomas). What is the most appropriate combined medical and device management?',
    investigations: [
      { label: 'Cardiac MRI', value: 'LVEF 46%, patchy basal septal and anterior mid-wall/subepicardial LGE', abnormal: true },
      { label: 'Cardiac 18F-FDG PET & EBUS biopsy', value: 'Focal active basal septal FDG inflammation + mediastinal non-caseating granulomas (cardiac sarcoidosis)', abnormal: true },
      { label: '12-lead ECG', value: 'Complete (third-degree) AV block with escape rate 38 bpm', abnormal: true }
    ],
    options: [
      'Implant a simple dual-chamber pacemaker without defibrillator capability and observe without immunosuppression because LVEF is 46%',
      'Initiate corticosteroid immunosuppression (e.g. prednisolone with steroid-sparing methotrexate) to suppress active myocardial FDG inflammation AND implant a transvenous ICD/CRT-D (NOT a simple pacemaker!) because cardiac sarcoidosis patients requiring permanent pacing carry a Class IIa/I indication for ICD regardless of LVEF >35%',
      'Start empirical anti-tuberculous quadruple therapy and defer pacing for 6 months',
      'Implant a subcutaneous ICD (S-ICD) alone without corticosteroids',
      'Start lifelong oral colchicine and ibuprofen monotherapy'
    ],
    correctIndex: 1,
    correctAnswerExplanation: 'Unexplained high-grade AV block or sustained VT in an adult under 60 years is a classic red flag for cardiac sarcoidosis — a granulomatous inflammatory cardiomyopathy affecting the basal septum and conduction system. Combining CMR (identifying fibrotic scar/LGE) with ketogenic-prepared cardiac 18F-FDG PET (identifying active macrophage inflammation, which also monitors treatment response) and extracardiac lymph node biopsy (much higher yield than blind endomyocardial biopsy, which misses patchy granulomas ~70-80% of the time!) establishes the diagnosis. Management requires BOTH: (1) Corticosteroid immunosuppression (prednisolone ~0.5 mg/kg/day tapered over months, often paired with steroid-sparing methotrexate/azathioprine/infliximab) to halt active granulomatous inflammation and preserve LVEF/conduction, AND (2) a TRANSVENOUS ICD (or CRT-D given high RV pacing burden + LVEF 46%!) — ESC 2022 VA/SCD and AHA/ACC/HRS guidelines specifically recommend an ICD (Class IIa / Class I) in ANY cardiac sarcoidosis patient with an indication for permanent pacing (complete AV block) OR significant CMR LGE with LVEF 35-50% / inducible VT, EVEN WHEN LVEF IS >35%!',
    incorrectOptionExplanations: {
      '0': 'Implanting a pacemaker without defibrillator capability in cardiac sarcoidosis with complete heart block leaves the patient exposed to high rates (~10%/year) of sudden arrhythmic death from scar-related VT/VF.',
      '2': 'Non-caseating granulomas with negative mycobacterial stains/cultures confirm sarcoidosis rather than tuberculosis (always exclude TB before steroids, of course).',
      '3': 'A subcutaneous ICD cannot provide permanent bradycardia pacing for complete heart block, and withholding steroids allows ongoing necrotising granulomatous fibrosis.',
      '4': 'Colchicine and NSAIDs treat pericarditis and have no efficacy against granulomatous myocardial sarcoidosis.'
    },
    pathophysiology: 'Non-caseating Th1-mediated epithelioid granulomas preferentially infiltrate the basal interventricular septum and epicardial LV free wall, disrupting the His bundle (AV block) and leaving patchy fibrogranulomatous scar circuits driving malignant monomorphic VT.',
    clinicalReasoning: 'Age <60 + unexplained complete AV block + normal coronaries -> suspect cardiac sarcoidosis -> CMR (basal septal LGE) + ketogenic-prep FDG-PET (active inflammation) + EBUS hilar node biopsy -> Prednisolone (+ methotrexate) + TRANSVENOUS ICD/CRT-D (NEVER a plain pacemaker in cardiac sarcoidosis with AV block!).',
    clinicalManagementImplications: 'Repeat cardiac 18F-FDG PET at 3-6 months to verify suppression of myocardial inflammation and guide corticosteroid tapering, and programme CRT-D if high ventricular pacing burden is anticipated with LVEF <50%.',
    examinationPearl: 'Unexplained AV block or VT in adult <60 -> think Cardiac Sarcoidosis (CMR LGE + high-fat/low-carb FDG-PET + extracardiac node biopsy). Rx: Prednisolone (+ methotrexate) + ICD/CRT-D whenever pacing is needed OR significant LGE/inducible VT exists — EVEN IF LVEF >35%!',
    commonExaminationTrap: 'Implanting a standard dual-chamber pacemaker instead of an ICD/CRT-D for complete heart block in cardiac sarcoidosis because LVEF is 46% (>35%).',
    guidelineIds: [
      { id: 'esc-2022-va-scd', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'aha-acc-hrs-2017-va-scd', recommendationClass: 'I', levelOfEvidence: 'B' }
    ],
    relatedModuleLinks: ['cmr', 'ecg', 'qbank', 'guidelines']
  }),

  buildGeneralCardiologyQuestion({
    id: 'GC-1963',
    batchId: 'phase-7a-batch-40',
    title: 'Extensive CMR late gadolinium enhancement (>=15%) and apical aneurysm in HCM sudden death risk stratification',
    category: 'Cardiomyopathies',
    subcategory: 'Hypertrophic cardiomyopathy SCD risk stratification',
    learningObjective: 'Integrate quantitative CMR LGE (>=15% of LV mass) and LV apical aneurysm as major SCD risk modifiers supporting primary-prevention ICD in hypertrophic cardiomyopathy.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Risk stratification',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    estimatedTimeSec: 95,
    patientDemographics: '42-year-old man',
    medicalHistory: 'Non-obstructive hypertrophic cardiomyopathy (MYBPC3 mutation). No prior syncope, no family history of SCD, no NSVT on 48-hour Holter. ESC HCM Risk-SCD 5-year estimated risk is intermediate at 4.4%.',
    clinicalExamination: 'Asymptomatic, BP 122/74 mmHg, HR 64 bpm, no LVOT murmur.',
    clinicalVignette: 'A 42-year-old man with non-obstructive hypertrophic cardiomyopathy has a calculated ESC HCM Risk-SCD 5-year risk of 4.4% (intermediate category, 4% to <6%) with maximal wall thickness 22 mm, no prior syncope, no NSVT, and no family history of SCD. Contrast cardiac MRI reveals an LVEF of 54%, a thin-walled discrete left ventricular apical aneurysm (2.2 cm), and extensive replacement late gadolinium enhancement quantifying 21% of total LV myocardial mass. How do these CMR findings impact his primary-prevention ICD recommendation under AHA/ACC 2024 HCM and ESC 2023 Cardiomyopathy guidelines?',
    investigations: [
      { label: 'ESC HCM Risk-SCD 5-year score', value: '4.4% (intermediate 4-6% band based on conventional echo/clinical variables)', abnormal: true },
      { label: 'Cardiac MRI tissue & morphology', value: 'Extensive LGE = 21% of LV mass (>=15% threshold) + discrete 2.2 cm LV apical aneurysm; LVEF 54%', abnormal: true }
    ],
    options: [
      'Ignore the CMR LGE and apical aneurysm because only the conventional 7-variable ESC Risk-SCD formula determines ICD eligibility',
      'Withhold ICD unless LVEF drops below 35%',
      'Both extensive LGE (>=15% of LV mass, Chan et al. 2014) AND LV apical aneurysm independently confer markedly elevated SCD risk — upgrading this patient to primary-prevention ICD recommendation (AHA/ACC 2024 Class IIa; ESC 2023 Cardiomyopathies Class IIa modifier in intermediate-risk patients) alongside anticoagulation evaluation for apical aneurysm thrombus risk',
      'Prescribe prophylactic oral amiodarone instead of ICD because amiodarone eliminates SCD in HCM',
      'Perform surgical septal myectomy specifically to eliminate his sudden cardiac death risk'
    ],
    correctIndex: 2,
    correctAnswerExplanation: 'In the landmark Chan et al. (Circulation 2014) multicentre HCM CMR cohort (1,293 patients), extensive late gadolinium enhancement >=15% of total LV mass conferred a >2-fold independent increase in sudden cardiac death even in patients otherwise classified as low/intermediate risk by conventional clinical variables. Likewise, an LV apical aneurysm (a discrete thin-walled dyskinetic/akinetic pouch with dense transmural scar rim) carries an ~3-5%/year risk of malignant monomorphic VT/SCD PLUS a high risk of apical thromboembolic stroke. Consequently, AHA/ACC 2024 HCM guidelines classify BOTH LV apical aneurysm AND extensive LGE >=15% (and LVEF <50% end-stage HCM) as major SCD risk markers supporting primary-prevention ICD (Class IIa/IIb), while ESC 2023 Cardiomyopathies & ESC 2022 VA/SCD guidelines explicitly incorporate extensive LGE >=15%, LVEF <50%, and LV apical aneurysm as decisive risk modifiers upgrading intermediate-risk (4-6%) — and even selected low-risk (<4%) — HCM patients to primary-prevention ICD (Class IIa/IIb)! Additionally, an LV apical aneurysm warrants consideration of oral anticoagulation for stroke prevention.',
    incorrectOptionExplanations: {
      '0': 'Both ESC 2023 Cardiomyopathies and AHA/ACC 2024 HCM explicitly integrate CMR extensive LGE >=15%, LV apical aneurysm, and LVEF <50% beyond the original 2014 ESC Risk-SCD calculator.',
      '1': 'In HCM, even LVEF <50% (NOT 35%) already signals high-risk "burnt-out" end-stage HCM warranting primary-prevention ICD, and extensive LGE >=15% + apical aneurysm warrant ICD even with preserved LVEF 54%.',
      '3': 'Antiarrhythmic drugs including amiodarone do NOT reliably prevent sudden cardiac death in HCM and are never a substitute for an ICD.',
      '4': 'Septal myectomy relieves symptomatic LVOT obstruction (absent here!) and is NOT a standalone substitute for ICD in patients with extensive LGE and apical aneurysm.'
    },
    pathophysiology: 'Extensive replacement fibrosis (>=15% LV mass) and the dense scarred neck of an LV apical aneurysm create slow-conduction anatomical channels sustaining lethal scar-related monomorphic VT/VF, while stasis inside the akinetic apical pouch promotes mural thrombus.',
    clinicalReasoning: 'HCM + intermediate 5-yr score (4.4%) + CMR shows LGE 21% (>=15%, Chan 2014) AND LV apical aneurysm -> upgraded to primary-prevention ICD (Class IIa) + assess for oral anticoagulation (apical aneurysm thromboembolism risk). Also remember HCM burnt-out LVEF cut-off is <50%, NOT <=35%!',
    clinicalManagementImplications: 'Engage in shared decision-making for primary-prevention ICD implantation, screen the apical aneurysm carefully for thrombus (and consider prophylactic OAC especially if aneurysm >=2 cm or thrombus/AF present), and perform cascade family screening.',
    examinationPearl: 'Three major HCM CMR/echo SCD risk modifiers beyond standard risk score: (1) Extensive LGE >=15% LV mass (Chan 2014), (2) LV apical aneurysm (also check OAC for thrombus/stroke!), (3) End-stage LVEF <50% (NOT 35%!).',
    commonExaminationTrap: 'Deferring an ICD in an HCM patient with 21% LGE and an LV apical aneurysm because the 5-year ESC score is 4.4% or LVEF is >35%.',
    guidelineIds: [
      { id: 'aha-acc-2024-hcm', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'esc-2023-cardiomyopathies', recommendationClass: 'IIa', levelOfEvidence: 'B' },
      { id: 'esc-2022-va-scd', recommendationClass: 'IIa', levelOfEvidence: 'B' }
    ],
    trialIds: ['study-chan-2014-hcm-lge'],
    relatedModuleLinks: ['cmr', 'trials', 'qbank', 'guidelines']
  })
];
