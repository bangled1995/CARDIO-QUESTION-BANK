/**
 * Protected Server-Side General Cardiology Question Bank — Batch 1D (GC-0039 to GC-0050)
 * Categories: Pericardial Diseases & Myocarditis (2), Aortic & Peripheral Vascular Diseases (2),
 * Cardiovascular Disease in Pregnancy (1), Cardio-Oncology (1), Infective Endocarditis (2),
 * Cardiac Emergencies & Critical Care (1), Cardiovascular Pharmacology (1),
 * Haemodynamics & Cardiac Catheterisation (2).
 * Strictly server-only unpublished Draft records pending human specialist review.
 */

import type { CardiologyQuestion } from '../../../src/types/cardiology.ts';
import { buildGeneralCardiologyQuestion } from './generalCardiologyHelpers.ts';

export const GENERAL_CARDIOLOGY_BATCH_01D: CardiologyQuestion[] = [
  // GC-0039 | Pericardial & Myocarditis | Foundation | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0039',
    batchId: 'phase-7a-batch-01',
    title: 'First-Line Acute Idiopathic Pericarditis Pharmacotherapy and Recurrence Prevention',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Acute and recurrent pericarditis pharmacotherapy',
    learningObjective:
      'Select high-dose NSAID/aspirin plus weight-adjusted colchicine for 3 months as first-line acute pericarditis therapy and avoid corticosteroids first-line.',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '34-year-old man with acute pleuritic positional chest pain',
    medicalHistory: 'Mild viral coryza 5 days ago; no renal impairment, no peptic ulcer disease, weight 78 kg.',
    clinicalExamination:
      'Afebrile (37.3°C), BP 124/76 mmHg, HR 86 bpm, sharp scratchy pericardial friction rub best heard leaning forward; no pulsus paradoxus.',
    clinicalVignette:
      'A 34-year-old man (weight 78 kg) presents with sharp retrosternal chest pain worse on inspiration and lying supine, relieved by sitting upright. Examination reveals a triphasic pericardial rub. ECG shows diffuse concave ST-segment elevation with PR-segment depression across precordial and limb leads (and reciprocal PR elevation in aVR). High-sensitivity troponin I is normal, CRP is 68 mg/L, and TTE shows a trivial 4 mm pericardial effusion without tamponade. What is the most appropriate first-line pharmacological regimen under the 2025 ESC Myocarditis and Pericarditis Guidelines?',
    investigations: [
      { parameter: 'CRP', siValue: '68 mg/L', conventionalValue: '6.8 mg/dL', referenceRange: '<5 mg/L', flag: 'High' },
      { parameter: 'hs-cTnI', siValue: '6 ng/L', referenceRange: '<16 ng/L', flag: 'Normal' },
      { parameter: 'TTE effusion', siValue: '4 mm (trivial), no chamber collapse, LVEF 62%', flag: 'Normal' },
    ],
    options: [
      'Oral prednisolone 40 mg daily for 2 weeks as first-line monotherapy',
      'Ibuprofen 400 mg as needed for 5 days without colchicine',
      'Subcutaneous anakinra (IL-1 receptor antagonist) immediately as first-line treatment',
      'High-dose NSAID (e.g. ibuprofen 600 mg three times daily with gastroprotection, tapered by CRP) PLUS colchicine 0.5 mg twice daily for 3 months, with temporary exercise restriction',
      'Therapeutic low-molecular-weight heparin plus aspirin 75 mg daily',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'First-line therapy for uncomplicated acute idiopathic/viral pericarditis under the 2025 ESC Myocarditis and Pericarditis Guidelines (Class I, Level A) is high-dose NSAID (e.g. ibuprofen 600 mg TDS or aspirin 750–1,000 mg TDS with PPI) guided by symptoms and CRP normalisation PLUS weight-adjusted colchicine (0.5 mg BD for ≥70 kg; 0.5 mg OD for <70 kg) for 3 months, which halves recurrence rates (ICAP trial), accompanied by exercise restriction until clinical/CRP remission.',
    incorrectOptionExplanations: {
      '0': 'Corticosteroids as first-line therapy are Class III (not recommended) in uncomplicated viral/idiopathic pericarditis because they promote viral persistence and markedly increase chronic steroid-dependent recurrences.',
      '1': 'Low-dose short-course NSAID alone without colchicine carries a ~30% recurrence risk.',
      '2': 'Anti-IL-1 agents (anakinra, rilonacept) are reserved for corticosteroid-dependent, colchicine-resistant recurrent pericarditis (AIRTRIP, RHAPSODY), not first-episode acute pericarditis.',
      '4': 'Anticoagulation is contraindicated unless strictly required for another indication because it increases haemorrhagic pericardial tamponade risk.',
    },
    pathophysiology:
      'NLRP3 inflammasome activation in pericardial mesothelial cells drives IL-1-mediated acute serosal inflammation; colchicine inhibits tubulin polymerisation and inflammasome assembly, preventing recurrent flares.',
    clinicalReasoning:
      'Confirm uncomplicated low-risk acute pericarditis (afebrile, normal troponin, trivial effusion, no immunosuppression/anticoagulation) -> outpatient high-dose NSAID + PPI + 3 months weight-dosed colchicine + rest.',
    clinicalManagementImplications:
      'Verify CRP normalisation prior to tapering NSAID, complete full 3 months of colchicine, and restrict strenuous physical exercise until symptoms and CRP resolve.',
    examinationPearl:
      'Colchicine dosing in pericarditis: 0.5 mg BD if ≥70 kg (or 0.5 mg OD if <70 kg) for 3 months in acute pericarditis and ≥6 months in recurrent pericarditis.',
    commonExaminationTrap:
      'Prescribing oral prednisolone first-line for uncomplicated acute pericarditis — dramatically increases relapse rate.',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level A' },
    ],
    relatedModuleLinks: ['ecg', 'cmr'],
  }),

  // GC-0040 | Pericardial & Myocarditis | Advanced | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0040',
    batchId: 'phase-7a-batch-01',
    title: 'Haemodynamic and Echocardiographic Differentiation of Constriction vs Restriction',
    category: 'Pericardial diseases and myocarditis',
    subcategory: 'Constrictive pericarditis vs restrictive cardiomyopathy',
    learningObjective:
      'Identify ventricular interdependence (discordant LV/RV systolic pressure swings on inspiration) and annulus reversus as pathognomonic of constrictive pericarditis.',
    difficulty: 'Advanced',
    questionType: 'Most likely diagnosis',
    guidelineFramework: 'ESC',
    patientDemographics: '61-year-old man with progressive ascites, peripheral oedema, and raised JVP 4 years post-CABG',
    medicalHistory: 'Prior CABG 4 years ago; persistent right-sided congestion despite high-dose furosemide.',
    clinicalExamination:
      'BP 112/72 mmHg, HR 82 bpm, JVP elevated to earlobe with inspiratory rise (Kussmaul sign) and sharp y descent, early diastolic pericardial knock, hepatomegaly and ascites.',
    clinicalVignette:
      'A 61-year-old man who underwent CABG 4 years ago presents with refractory peripheral oedema, ascites, and Kussmaul sign. Transthoracic echocardiography reveals septal bounce, expiratory hepatic vein diastolic flow reversal, medial (septal) e′ velocity 13 cm/s exceeding lateral e′ velocity 8 cm/s ("annulus reversus"), and preserved LVEF 60%. Simultaneous LV and RV catheterisation demonstrates equalised end-diastolic pressures (22 mmHg), a dip-and-plateau ("square-root") RV tracing, and discordant inspiratory ventricular systolic pressures (RV systolic pressure rises while LV systolic pressure falls, systolic area index 1.32). What is the diagnosis?',
    investigations: [
      { parameter: 'Medial e′ / Lateral e′ (TTE)', siValue: '13 cm/s / 8 cm/s (annulus reversus)', referenceRange: 'Lateral e′ > Medial e′', flag: 'High' },
      { parameter: 'LVEDP / RVEDP', siValue: '22 mmHg / 22 mmHg (equalised)', referenceRange: 'LVEDP > RVEDP by >5 mmHg', flag: 'Critical' },
      { parameter: 'Systolic Area Index (SAI)', siValue: '1.32 (discordant RV/LV systolic pressures)', referenceRange: '<1.1', flag: 'Critical' },
    ],
    options: [
      'Cardiac AL amyloidosis (restrictive cardiomyopathy)',
      'Idiopathic pulmonary arterial hypertension with RV failure',
      'Endomyocardial fibrosis',
      'Right ventricular outflow tract obstruction',
      'Chronic constrictive pericarditis',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The constellation of post-cardiac-surgery right heart failure, Kussmaul sign, septal bounce, expiratory hepatic vein diastolic flow reversal, annulus reversus (preserved/augmented medial e′ > lateral e′ because lateral wall is tethered by rigid pericardium), and discordant inspiratory RV/LV systolic pressure swings (Systolic Area Index >1.1, sensitivity 97% and specificity 100% in Talreja et al.) is diagnostic of constrictive pericarditis.',
    incorrectOptionExplanations: {
      '0': 'Restrictive cardiomyopathy shows CONCORDANT inspiratory decreases in both LV and RV systolic pressures (SAI <1.1), severely reduced BOTH septal and lateral e′ (<6 cm/s), LVEDP > RVEDP by >5 mmHg, and severe pulmonary hypertension (>50 mmHg).',
      '1': 'PAH produces severe PASP elevation, RV hypertrophy, and no diastolic equalisation of LV and RV pressures or annulus reversus.',
      '2': 'Endomyocardial fibrosis causes restrictive myocardial physiology with concordant respiratory ventricular pressures and apical obliteration.',
      '3': 'RVOT obstruction produces a systolic pressure gradient across the RVOT/pulmonary valve, not equalised biventricular diastolic pressures and septal bounce.',
    },
    pathophysiology:
      'A rigid fibrotic pericardial shell isolates cardiac chambers from intrathoracic respiratory pressure swings and fixes total cardiac volume, forcing inspiratory RV filling to shift the septum leftward and impair LV filling (enhanced ventricular interdependence).',
    clinicalReasoning:
      'Separate constriction from restriction on the two most reliable discriminators: (1) Echo: annulus reversus (septal e′ > lateral e′) + septal bounce + expiratory hepatic vein reversal; (2) Cath: discordant RV/LV systolic pressures (SAI >1.1).',
    clinicalManagementImplications:
      'Obtain cardiac CT (calcification) and CMR (pericardial LGE inflammation): if transient inflammatory constriction (active LGE + elevated CRP), trial anti-inflammatory therapy (NSAID + colchicine); if chronic calcific/burnt-out constriction (4 years post-CABG), definitive radical pericardiectomy is the only cure.',
    examinationPearl:
      'Discordant inspiratory RV↑ / LV↓ systolic pressures (Systolic Area Index >1.1) and annulus reversus (septal e′ > lateral e′) are the gold-standard signatures of constrictive pericarditis.',
    commonExaminationTrap:
      'Relying on the "square-root" (dip-and-plateau) sign alone to diagnose constriction — it occurs in BOTH constrictive pericarditis AND restrictive cardiomyopathy!',
    guidelineIds: [
      { id: 'esc-2025-myo-peri', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
    ],
    trialIds: ['study-talreja-2008-constriction-sai'],
    relatedModuleLinks: ['haemodynamics', 'echo', 'cmr'],
  }),

  // GC-0041 | Aortic & PAD | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0041',
    batchId: 'phase-7a-batch-01',
    title: 'Acute Stanford Type A Aortic Dissection Emergency Anti-Impulse and Surgical Care',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Acute aortic syndromes and anti-impulse therapy',
    learningObjective:
      'Prioritise immediate beta-blocker-first anti-impulse therapy (HR ≤60 bpm, SBP 100–120 mmHg) and emergent open surgical repair for acute Stanford Type A aortic dissection.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '58-year-old man with sudden ripping interscapular chest pain',
    medicalHistory: 'Poorly controlled hypertension, bicuspid aortic valve; non-adherent to medications.',
    clinicalExamination:
      'Severe distress. Right arm BP 192/106 mmHg, left arm BP 156/88 mmHg, HR 108 bpm, new early diastolic decrescendo murmur along left sternal border.',
    clinicalVignette:
      'A 58-year-old man presents with abrupt tearing chest pain radiating between the scapulae. Right arm BP is 192/106 mmHg (left arm 156/88 mmHg), HR 108 bpm, with an acute early diastolic murmur. Emergent ECG-gated CT angiography reveals an intimal dissection flap originating 2 cm above the sinotubular junction extending through the aortic arch to the iliac bifurcation (Stanford Type A), with a small haemopericardium. While activating emergent cardiothoracic surgery, what is the most appropriate immediate medical therapy?',
    investigations: [
      { parameter: 'ECG-gated CTA aorta', siValue: 'Stanford Type A aortic dissection starting 2 cm above STJ; small haemopericardium', flag: 'Critical' },
      { parameter: 'BP (right / left arm)', siValue: '192/106 mmHg / 156/88 mmHg', flag: 'Critical' },
      { parameter: 'Heart rate', siValue: '108 bpm', flag: 'High' },
    ],
    options: [
      'Intravenous short-acting beta-blocker first (esmolol or labetalol) plus IV opioid analgesia targeting HR ≤60 bpm and SBP 100–120 mmHg as an immediate bridge to emergent open surgical repair',
      'Intravenous sodium nitroprusside or nicardipine monotherapy first to lower BP rapidly before considering beta-blockade',
      'Intravenous aspirin, unfractionated heparin, and ticagrelor loading for acute coronary ischaemia',
      'Conservative medical management with repeat CTA in 7 days because he is neurologically intact',
      'Urgent bedside pericardiocentesis draining 300 mL prior to surgical transfer',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'Acute Stanford Type A aortic dissection carries ~1–2% per hour mortality untreated and mandates EMERGENT open surgical repair (Class I, Level B under 2024 ESC PAAD and 2022 ACC/AHA Aortic Guidelines). Immediate anti-impulse medical stabilisation MUST initiate an intravenous beta-blocker FIRST (esmolol or labetalol) plus IV opiate pain control to lower dP/dt (target HR ≤60 bpm) BEFORE adding any arterial vasodilator (e.g. nicardipine/clevidipine) to reach SBP 100–120 mmHg.',
    incorrectOptionExplanations: {
      '1': 'Administering an arterial vasodilator (nitroprusside/nicardipine) BEFORE beta-blockade triggers reflex tachycardia and increases aortic shear stress (dP/dt), propagating the dissection tear.',
      '2': 'Antithrombotic therapy (aspirin/heparin/P2Y12) is catastrophic in acute aortic dissection and accelerates fatal aortic rupture/surgical bleeding.',
      '3': 'Conservative management is only for uncomplicated Type B dissection, NEVER Type A.',
      '4': 'Aggressive pericardiocentesis in Type A dissection haemopericardium acutely raises systemic BP and commonly precipitates catastrophic free intrapericardial rupture; transfer immediately to the operating theatre (only minimal drainage if pulseless/moribund shock prevents reaching theatre).',
    },
    pathophysiology:
      'High heart rate and rapid left ventricular ejection velocity (dP/dt) drive pulsatile hydraulic shear forces across the intimal tear, propagating false-lumen expansion into the coronary ostia, aortic valve commissures, and pericardium.',
    clinicalReasoning:
      'Type A dissection = immediate cardiac surgery + beta-blocker FIRST (HR ≤60) THEN vasodilator if needed (SBP 100–120) + IV analgesia + NEVER vasodilator-first or aggressive pericardiocentesis.',
    clinicalManagementImplications:
      'Transfer immediately to the operating theatre for ascending aortic replacement/valve resuspension; use arterial line in the higher-reading limb.',
    examinationPearl:
      'In acute aortic dissection, ALWAYS give IV beta-blocker BEFORE vasodilator to prevent reflex tachycardia and increased dP/dt shear stress.',
    commonExaminationTrap:
      'Starting IV nicardipine/nitroprusside first without beta-blockade, or performing routine aggressive pericardiocentesis for Type A haemopericardium.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class 1', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['ct'],
  }),

  // GC-0042 | Aortic & PAD | Advanced | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0042',
    batchId: 'phase-7a-batch-01',
    title: 'Surgical Thresholds for Bicuspid Aortic Valve Aortopathy',
    category: 'Aortic and peripheral vascular diseases',
    subcategory: 'Bicuspid aortopathy and thoracic aortic aneurysm thresholds',
    learningObjective:
      'Apply 2024 ESC PAAD and 2022 ACC/AHA Aortic Disease Guideline diameter thresholds (≥55 mm general, ≥50 mm with risk factors, ≥45 mm at concomitant AVR) for bicuspid aortopathy.',
    difficulty: 'Advanced',
    questionType: 'Guideline indication',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '49-year-old man with bicuspid aortic valve and ascending aortic dilatation',
    medicalHistory: 'Congenital bicuspid aortic valve with severe symptomatic aortic stenosis (AVA 0.75 cm², mean gradient 52 mmHg); no Marfan or Loeys-Dietz syndrome; no family history of dissection.',
    clinicalExamination:
      'BP 126/74 mmHg, HR 68 bpm, harsh ejection systolic murmur radiating to carotids.',
    clinicalVignette:
      'A 49-year-old man with a congenital bicuspid aortic valve is scheduled for surgical aortic valve replacement (SAVR) for severe symptomatic aortic stenosis (AVA 0.75 cm², mean gradient 52 mmHg). Preoperative ECG-gated CT aortography reveals a maximal tubular ascending aortic diameter of 47 mm (aortic root 38 mm). He has no connective tissue disorder and no family history of aortic dissection. What is the most appropriate surgical recommendation regarding his ascending aorta during SAVR?',
    investigations: [
      { parameter: 'Aortic valve (TTE)', siValue: 'Bicuspid severe AS: AVA 0.75 cm², mean gradient 52 mmHg', flag: 'Critical' },
      { parameter: 'Tubular ascending aorta (CTA)', siValue: '47 mm', referenceRange: '<38 mm', flag: 'High' },
    ],
    options: [
      'Perform isolated SAVR and defer ascending aortic repair until diameter reaches ≥55 mm',
      'Perform concomitant replacement of the ascending aorta at the time of SAVR because maximal aortic diameter is ≥45 mm',
      'Cancel surgery and manage medically with losartan alone',
      'Perform transfemoral TAVI and ignore the 47 mm ascending aorta',
      'Perform prophylactic thoracic endovascular aortic repair (TEVAR) of the ascending aorta',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'When a patient with a bicuspid aortic valve is ALREADY undergoing surgical aortic valve replacement for severe AS or AR, both 2024 ESC PAAD Guidelines and 2022 ACC/AHA Aortic Disease Guidelines recommend concomitant replacement of the ascending aorta at a lowered threshold of ≥45 mm (Class IIa, Level B/C), preventing future re-sternotomy for progressive aneurysmal dilation or dissection.',
    incorrectOptionExplanations: {
      '0': '≥55 mm is the threshold for ISOLATED ascending aortic surgery in bicuspid aortopathy without risk factors (or ≥50 mm with risk factors such as coarctation, family history of dissection, rapid growth ≥3 mm/yr, or root phenotype) — when undergoing concomitant SAVR, the threshold drops to ≥45 mm.',
      '2': 'Symptomatic severe AS requires prompt AVR; medical therapy alone carries high mortality.',
      '3': 'At age 49 with bicuspid AS and a 47 mm ascending aneurysm, SAVR + concomitant ascending aortic replacement is definitively superior to TAVI.',
      '4': 'TEVAR is not standard therapy for ascending aortic aneurysms in surgical candidates.',
    },
    pathophysiology:
      'Bicuspid aortic valve creates eccentric helical systolic wall shear stress combined with intrinsic medial elastin degeneration, predisposing the tubular ascending aorta to progressive dilatation even after valve replacement.',
    clinicalReasoning:
      'Memorise the 3-tier BAV aortic diameter ladder: ≥55 mm (isolated BAV, no risk factors) -> ≥50 mm (isolated BAV with risk factors or root phenotype) -> ≥45 mm (concomitant SAVR). Here 47 mm + scheduled SAVR -> concomitant ascending aortic replacement.',
    clinicalManagementImplications:
      'Coordinate SAVR plus supracoronary ascending aortic replacement, screen first-degree relatives with TTE for BAV/aortopathy, and maintain strict BP control post-operatively.',
    examinationPearl:
      'Bicuspid aortic valve surgical thresholds: ≥55 mm (standard), ≥50 mm (risk factors/root phenotype), ≥45 mm (when already undergoing SAVR).',
    commonExaminationTrap:
      'Applying the 55 mm isolated threshold and leaving a 47 mm bicuspid ascending aorta behind during open SAVR.',
    guidelineIds: [
      { id: 'esc-2024-paad', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'acc-aha-2022-aortic', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-NR' },
    ],
    relatedModuleLinks: ['ct', 'echo'],
  }),

  // GC-0043 | Pregnancy | Specialist | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0043',
    batchId: 'phase-7a-batch-01',
    title: 'First-Trimester Anticoagulation for Mechanical Heart Valve on Low-Dose Warfarin',
    category: 'Cardiovascular disease in pregnancy',
    subcategory: 'Mechanical heart valve anticoagulation in pregnancy',
    learningObjective:
      'Apply 2025 ESC Cardiovascular Disease in Pregnancy Guidelines for mechanical heart valves when required daily warfarin dose is ≤5 mg/day.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'ESC',
    patientDemographics: '31-year-old woman at 6 weeks gestation with mechanical aortic valve prosthesis',
    medicalHistory: 'Mechanical bileaflet aortic valve implanted 3 years ago; stably maintained in target INR 2.0–3.0 on warfarin 3.5 mg daily. Normal valve function and LVEF 62%.',
    clinicalExamination:
      'Well, BP 112/68 mmHg, HR 76 bpm, crisp metallic S2 click.',
    clinicalVignette:
      'A 31-year-old woman with a mechanical bileaflet aortic valve prosthesis presents at 6 weeks gestation. Her INR has been stably maintained within 2.0–3.0 on a low daily warfarin dose of 3.5 mg/day. She attends the Pregnancy Heart Team clinic to decide her first-trimester anticoagulation regimen (weeks 6–12). Under the 2025 ESC Guidelines for the Management of Cardiovascular Disease and Pregnancy, which regimen carries the lowest maternal valve thrombosis risk and a Class IIa recommendation when daily warfarin requirement is ≤5 mg/day?',
    investigations: [
      { parameter: 'Stable warfarin requirement', siValue: '3.5 mg/day (low-dose: ≤5 mg/day)', flag: 'Normal' },
      { parameter: 'Current INR', siValue: '2.4', referenceRange: 'Target 2.0–3.0', flag: 'Normal' },
    ],
    options: [
      'Switch immediately to apixaban 5 mg twice daily throughout pregnancy',
      'Stop all anticoagulation during weeks 6–12 and treat with aspirin 75 mg daily alone',
      'Continue low-dose vitamin K antagonist (warfarin 3.5 mg/day) through the first trimester (Class IIa) with weekly/biweekly INR monitoring, after informed counselling comparing low teratogenic risk (<2%) vs higher valve thrombosis risk on LMWH',
      'Switch to fixed-dose once-daily prophylactic enoxaparin 40 mg without anti-Xa monitoring',
      'Switch to clopidogrel 75 mg plus aspirin 75 mg until week 36',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Pregnancy in women with mechanical heart valves is mWHO Class III (high risk of catastrophic valve thrombosis). Because warfarin embryopathy is dose-dependent (<2% risk when warfarin ≤5 mg/day vs significantly higher valve thrombosis and maternal mortality with heparin), the 2025 ESC Pregnancy Guidelines give a Class IIa recommendation to CONTINUE low-dose VKA (warfarin ≤5 mg/day) throughout the first trimester with strict INR monitoring (alternative: twice-daily therapeutic LMWH with mandatory peak AND trough anti-Xa monitoring). If warfarin dose >5 mg/day, switching to strict anti-Xa-monitored LMWH or UFH during weeks 6–12 is recommended (Class IIa).',
    incorrectOptionExplanations: {
      '0': 'DOACs are doubly contraindicated — strictly contraindicated in mechanical valves AND contraindicated in pregnancy.',
      '1': 'Stopping anticoagulation leads to rapid fatal mechanical valve thrombosis.',
      '3': 'Fixed-dose once-daily prophylactic LMWH causes catastrophic valve thrombosis; any LMWH regimen in mechanical valves MUST be twice-daily therapeutic with weekly peak (0.8–1.2 IU/mL) and pre-dose trough (≥0.6 IU/mL) anti-Xa monitoring.',
      '4': 'Antiplatelet therapy never prevents mechanical valve thrombosis.',
    },
    pathophysiology:
      'Pregnancy induces a marked hypercoagulable state (elevated fibrinogen, factors VII/VIII/X, reduced protein S) amplifying mechanical valve thrombosis risk; warfarin crosses the placenta with dose-dependent teratogenicity above 5 mg/day during organogenesis (weeks 6–12).',
    clinicalReasoning:
      'Check daily warfarin dose threshold (≤5 mg/day = low dose -> continue VKA in T1 is Class IIa; >5 mg/day -> switch to strictly anti-Xa-monitored BD LMWH in weeks 6–12). Switch to UFH/LMWH at week 36 prior to planned delivery to prevent fetal intracranial haemorrhage.',
    clinicalManagementImplications:
      'Manage via multidisciplinary Pregnancy Heart Team, monitor INR every 1–2 weeks, switch from VKA to IV UFH or anti-Xa-monitored LMWH at 36 weeks prior to planned delivery (never allow vaginal delivery on therapeutic VKA due to fetal intracranial bleed risk).',
    examinationPearl:
      'Mechanical valve in pregnancy cut-off: Warfarin ≤5 mg/day -> continuing VKA in 1st trimester is Class IIa; Warfarin >5 mg/day -> switch to anti-Xa-monitored BD LMWH during weeks 6–12. NEVER use fixed-dose unmonitored LMWH or DOACs.',
    commonExaminationTrap:
      'Prescribing once-daily or unmonitored LMWH for a pregnant woman with a mechanical heart valve.',
    guidelineIds: [
      { id: 'esc-2025-pregnancy', recommendationClass: 'Class IIa', levelOfEvidence: 'Level C' },
      { id: 'aha-2020-pregnancy-statement' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  // GC-0044 | Cardio-oncology | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0044',
    batchId: 'phase-7a-batch-01',
    title: 'Fulminant Immune Checkpoint Inhibitor Myocarditis Immediate Management',
    category: 'Cardio-oncology',
    subcategory: 'Immune checkpoint inhibitor myocarditis',
    learningObjective:
      'Recognise immune checkpoint inhibitor (ICI) myocarditis and immediately interrupt ICI therapy and administer high-dose intravenous methylprednisolone within 24 hours.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate immediate management',
    guidelineFramework: 'ESC',
    patientDemographics: '65-year-old man receiving combination nivolumab + ipilimumab for metastatic melanoma',
    medicalHistory: 'Completed cycle 2 of nivolumab + ipilimumab 18 days ago; no prior CAD or myasthenia gravis.',
    clinicalExamination:
      'Fatigued with mild bilateral ptosis, dyspnoea on minimal exertion; BP 106/64 mmHg, HR 48 bpm, bibasal crackles.',
    clinicalVignette:
      'A 65-year-old man receives his second cycle of combination nivolumab plus ipilimumab for metastatic melanoma. Three weeks after starting therapy, he presents with fatigue, diplopia/ptosis, dyspnoea, and new Mobitz type II AV block with intermittent complete heart block on ECG. High-sensitivity troponin I is 4,200 ng/L and creatine kinase is 2,850 U/L. Urgent coronary angiography excludes obstructive CAD and TTE shows mildly reduced LVEF (46%). Under the 2022 ESC Cardio-Oncology Guidelines, what is the most critical immediate management?',
    investigations: [
      { parameter: 'hs-cTnI / Creatine kinase', siValue: '4,200 ng/L / 2,850 U/L', referenceRange: '<16 ng/L / <200 U/L', flag: 'Critical' },
      { parameter: '12-lead ECG', siValue: 'New Mobitz II / intermittent complete AV block, wide QRS', flag: 'Critical' },
      { parameter: 'Coronary angiography', siValue: 'No obstructive coronary disease', flag: 'Normal' },
    ],
    options: [
      'Continue nivolumab monotherapy while observing troponin serially',
      'Start oral ibuprofen 600 mg three times daily plus colchicine and discharge with Holter',
      'Delay immunosuppression until endomyocardial biopsy pathology returns in 5 days',
      'Immediately interrupt ICI therapy, admit to telemetry/CCU (with pacing backup), and initiate high-dose intravenous methylprednisolone (500–1,000 mg daily for 3–5 days) within 24 hours without waiting for confirmatory biopsy',
      'Administer low-dose oral prednisolone 20 mg daily for 1 week',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'ICI myocarditis — especially with dual PD-1 + CTLA-4 blockade (nivolumab + ipilimumab) and concomitant myositis/myasthenia gravis overlap ("triple M" syndrome: myocarditis, myositis, myasthenia) — carries 25–50% mortality and progresses rapidly to complete heart block and cardiogenic shock. Under the 2022 ESC Cardio-Oncology Guidelines (Class I, Level C), management requires IMMEDIATE ICI interruption, continuous ECG monitoring, and immediate high-dose IV methylprednisolone 500–1,000 mg/day for 3–5 days within 24 hours (NEVER delay steroids while awaiting CMR or biopsy), escalating promptly to second-line immunosuppression (e.g. mycophenolate, abatacept, ATG) if steroid-refractory.',
    incorrectOptionExplanations: {
      '0': 'Continuing ICI in fulminant/conduction-disease myocarditis is fatal; permanent ICI discontinuation is indicated.',
      '1': 'NSAIDs/colchicine do not treat T-cell-mediated ICI myocarditis and discharging a patient with Mobitz II/CHB risks sudden asystole.',
      '2': 'Delaying IV pulse corticosteroids >24 hours dramatically increases MACE and death; treat immediately upon high clinical suspicion.',
      '4': 'Low-dose oral steroids (20 mg/day) are grossly inadequate for severe ICI myocarditis.',
    },
    pathophysiology:
      'Checkpoint blockade unleashes autoreactive CD8+ T lymphocytes against shared cardiac and skeletal muscle antigens (such as alpha-myosin), causing necrotising myocarditis, conduction system destruction, and myositis/myasthenia overlap.',
    clinicalReasoning:
      'Dual ICI + early presentation (~3 weeks) + troponin/CK surge + AV block + ptosis ("triple M") -> immediate ICI hold + CCU/pacing readiness + IV methylprednisolone 500–1,000 mg/day immediately.',
    clinicalManagementImplications:
      'Monitor troponin daily and assess for steroid-refractory course within 24–72 hours (adding second-line immunosuppression such as abatacept/MMF); permanently discontinue ICI after severe/fulminant myocarditis.',
    examinationPearl:
      'ICI myocarditis peaks within the first 4–6 weeks (especially dual ICI) and frequently overlaps with myositis and myasthenia gravis ("triple M"); give IV methylprednisolone 500–1,000 mg/day IMMEDIATELY without waiting for biopsy.',
    commonExaminationTrap:
      'Waiting for cardiac MRI or endomyocardial biopsy confirmation before starting high-dose IV corticosteroids.',
    guidelineIds: [
      { id: 'esc-2022-cardio-oncology', recommendationClass: 'Class I', levelOfEvidence: 'Level C' },
    ],
    relatedModuleLinks: ['cmr', 'ecg'],
  }),

  // GC-0045 | Infective endocarditis | Foundation | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0045',
    batchId: 'phase-7a-batch-01',
    title: 'Urgent Surgical Indications in Left-Sided Native Valve Infective Endocarditis',
    category: 'Infective endocarditis',
    subcategory: 'Emergent vs urgent surgical indications',
    learningObjective:
      'Recognise the three core Class I indications for early cardiac surgery in left-sided infective endocarditis: heart failure, uncontrolled infection, and embolism prevention (>10 mm vegetation).',
    difficulty: 'Foundation',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '55-year-old man with Staphylococcus aureus native mitral valve endocarditis',
    medicalHistory: 'No prior cardiac disease; admitted 4 days ago with fever and methicillin-sensitive Staphylococcus aureus bacteraemia; receiving IV flucloxacillin.',
    clinicalExamination:
      'Febrile 38.4°C, BP 112/68 mmHg, HR 102 bpm, loud apical pansystolic murmur, new Janeway lesions.',
    clinicalVignette:
      'A 55-year-old man receiving targeted IV flucloxacillin for methicillin-sensitive Staphylococcus aureus native mitral valve infective endocarditis suffers an acute non-haemorrhagic embolic splenic infarction on day 4 of therapy. Transoesophageal echocardiography shows a 15 mm highly mobile anterior mitral leaflet vegetation with moderate-to-severe mitral regurgitation and preserved LVEF (60%). Brain MRI shows no intracranial haemorrhage and no large ischaemic stroke. Under the 2023 ESC Endocarditis Guidelines, what is the most appropriate management?',
    investigations: [
      { parameter: 'Blood cultures (3/3 sets)', siValue: 'Methicillin-sensitive Staphylococcus aureus', flag: 'Critical' },
      { parameter: 'TOE finding', siValue: '15 mm mobile AML vegetation + moderate-to-severe MR', flag: 'Critical' },
      { parameter: 'Brain MRI', siValue: 'No intracranial haemorrhage or large territorial stroke', flag: 'Normal' },
    ],
    options: [
      'Complete 6 weeks of IV flucloxacillin conservatively and repeat TTE at 6 weeks',
      'Initiate therapeutic enoxaparin to prevent further septic emboli',
      'Switch immediately to oral linezolid monotherapy and discharge home',
      'Perform urgent percutaneous mitral edge-to-edge clip repair',
      'Refer for urgent cardiac surgery (within 3–5 days) alongside continued targeted IV antimicrobial therapy',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'Under the 2023 ESC Endocarditis Guidelines, urgent surgery (within 3–5 days) is a Class I, Level B indication for embolism prevention in aortic or mitral infective endocarditis with persistent vegetations ≥10 mm after one or more embolic episodes despite appropriate antibiotic therapy (here 15 mm mobile S. aureus vegetation + splenic embolism + no haemorrhagic neurological contraindication).',
    incorrectOptionExplanations: {
      '0': 'Deferring surgery with a 15 mm mobile S. aureus mitral vegetation after embolism carries extreme risk of catastrophic cerebral embolism and valve destruction.',
      '1': 'Anticoagulation does NOT prevent septic emboli in IE and dramatically increases mycotic aneurysm / haemorrhagic transformation risk.',
      '2': 'POET oral switch requires ≥10 days of IV therapy with clinical stability, negative repeat cultures, and NO surgical indication — completely inappropriate on day 4 with a 15 mm embolising S. aureus vegetation.',
      '3': 'Percutaneous valve devices/clips are strictly contraindicated in active infective endocarditis.',
    },
    pathophysiology:
      'Large (>10 mm), mobile vegetations on the anterior mitral leaflet (especially S. aureus) carry the highest risk of systemic septic embolisation and rapid leaflet perforation/abscess formation.',
    clinicalReasoning:
      'Apply the 3 surgical pillars of IE (HF / Uncontrolled infection / Embolism prevention): ≥10 mm vegetation + embolic event despite antibiotics + no ICH on brain MRI -> Class I B urgent surgery (3–5 days).',
    clinicalManagementImplications:
      'Engage the Endocarditis Team immediately, perform coronary assessment (CCTA preferred over invasive angiography if aortic vegetation present), proceed with urgent mitral valve repair/replacement, and continue targeted IV antimicrobials.',
    examinationPearl:
      'Three surgical pillars of IE: (1) Heart failure (acute severe AR/MR/obstruction), (2) Uncontrolled infection (abscess, false aneurysm, fistula, fungi/MDR, persistent bacteraemia), (3) Embolism prevention (vegetation ≥10 mm + embolism or isolated ≥10 mm with severe valve dysfunction / low surgical risk).',
    commonExaminationTrap:
      'Starting anticoagulation to "prevent further emboli" in infective endocarditis — anticoagulation increases fatal intracranial haemorrhage without stopping septic embolisation.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class I', levelOfEvidence: 'Level B' },
      { id: 'duke-iscvid-2023-ie-criteria' },
    ],
    relatedModuleLinks: ['echo'],
  }),

  // GC-0046 | Infective endocarditis | Advanced | correctIndex 0
  buildGeneralCardiologyQuestion({
    id: 'GC-0046',
    batchId: 'phase-7a-batch-01',
    title: 'Partial Oral Antibiotic Switch Eligibility in Left-Sided IE (POET Trial)',
    category: 'Infective endocarditis',
    subcategory: 'Antimicrobial therapy and partial oral switch (POET)',
    learningObjective:
      'Apply POET trial and 2023 ESC Endocarditis Guidelines criteria to identify clinically stable left-sided IE patients eligible for step-down dual oral antibiotic therapy.',
    difficulty: 'Advanced',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'ESC',
    patientDemographics: '63-year-old woman on day 14 of IV therapy for Streptococcus mitis aortic IE',
    medicalHistory: 'Native aortic valve Streptococcus mitis endocarditis; afebrile for 10 days, CRP fallen from 140 to 12 mg/L, normal GI absorption, reliable home support.',
    clinicalExamination:
      'Afebrile 36.7°C, BP 124/72 mmHg, HR 66 bpm, soft aortic regurgitant murmur, no HF signs.',
    clinicalVignette:
      'A 63-year-old woman with native aortic valve Streptococcus mitis infective endocarditis has completed 14 days of targeted intravenous benzylpenicillin plus gentamicin. She has been afebrile for 10 days, repeat blood cultures are sterile, CRP has fallen to 12 mg/L, and repeat TOE on day 14 confirms no perivalvular abscess, no surgical indication, and a shrinking 4 mm vegetation with mild AR. She has intact oral absorption and strong medication adherence. Based on the POET trial and 2023 ESC Endocarditis Guidelines, what is an evidence-based next step?',
    investigations: [
      { parameter: 'Day-14 TOE', siValue: '4 mm shrinking vegetation, mild AR, NO abscess/fistula', flag: 'Normal' },
      { parameter: 'CRP / WBC', siValue: '12 mg/L / 6.4 × 10⁹/L (down from 140 mg/L)', flag: 'Normal' },
      { parameter: 'Repeat blood cultures', siValue: 'Sterile × 3 sets', flag: 'Normal' },
    ],
    options: [
      'Transition to an outpatient combination of TWO oral antibiotics from different classes (e.g. amoxicillin + rifampicin or moxifloxacin per susceptibility) to complete the remaining 2 weeks of therapy under close follow-up',
      'Stop all antibiotics at day 14 because repeat blood cultures are sterile',
      'Switch to single-agent oral amoxicillin monotherapy because two oral drugs are unnecessary',
      'Mandatory continuation of inpatient IV therapy for a full 6 weeks because oral therapy failed non-inferiority in POET',
      'Refer immediately for aortic valve replacement before completing antibiotics',
    ],
    correctIndex: 0,
    correctAnswerExplanation:
      'In the POET trial (n=400; stabilised left-sided IE caused by Streptococcus, Enterococcus faecalis, S. aureus, or coagulase-negative staphylococci after ≥10 days of IV therapy), switching to an outpatient regimen of TWO oral antibiotics from different classes (to ensure bioavailability and prevent resistance) was non-inferior to continued IV therapy for the primary composite of all-cause mortality, unplanned cardiac surgery, embolic events, or relapse at 6 months (9.0% vs 12.1%; HR 0.72, non-inferiority met, and sustained at 5-year follow-up). The 2023 ESC Endocarditis Guidelines endorse outpatient parenteral or dual-oral switch (Class IIa, Level A) after TOE excludes abscess/surgical indications.',
    incorrectOptionExplanations: {
      '1': 'Stopping antibiotics at 14 days for standard left-sided IE risks high bacteriological relapse.',
      '2': 'POET specifically mandated TWO oral agents from different antimicrobial classes with verified susceptibilities to safeguard against variable oral absorption and resistance.',
      '3': 'POET clearly met non-inferiority (with numerically lower events in the oral switch group at both 6 months and 5 years).',
      '4': 'There is no HF, no uncontrolled infection, no abscess, and only a 4 mm vegetation — no surgical indication exists.',
    },
    pathophysiology:
      'Once initial IV bactericidal therapy achieves rapid bacterial clearance, valve sterilisation, and resolution of systemic inflammation, high-bioavailability dual oral regimens maintain therapeutic tissue concentrations while avoiding prolonged indwelling-catheter complications.',
    clinicalReasoning:
      'Verify POET checklist: (1) ≥10 days IV therapy completed, (2) susceptible organism (Strep/E. faecalis/MSSA/CoNS), (3) clinically stable/afebrile >2 days/falling CRP, (4) repeat TOE excludes abscess or surgical need, (5) intact GI absorption -> dual oral regimen.',
    clinicalManagementImplications:
      'Confirm Endocarditis Team sign-off, prescribe susceptibility-guided dual oral regimen, and review clinically/biochemically 1–3 times weekly until treatment completion.',
    examinationPearl:
      'POET oral switch requires: ≥10 days IV therapy + clinical stability + repeat TOE excluding abscess/surgical need + TWO oral antibiotics from different classes.',
    commonExaminationTrap:
      'Using oral MONOTHERAPY or switching without performing a repeat TOE to exclude perivalvular abscess.',
    guidelineIds: [
      { id: 'esc-2023-endocarditis', recommendationClass: 'Class IIa', levelOfEvidence: 'Level A' },
    ],
    trialIds: ['trial-poet'],
    relatedModuleLinks: ['echo', 'evidence-masterclass'],
  }),

  // GC-0047 | Cardiac emergencies & critical care | Specialist | correctIndex 1
  buildGeneralCardiologyQuestion({
    id: 'GC-0047',
    batchId: 'phase-7a-batch-01',
    title: 'Temporary Mechanical Circulatory Support Selection in STEMI Cardiogenic Shock (DanGer Shock)',
    category: 'Cardiac emergencies and critical care',
    subcategory: 'Cardiogenic shock and temporary MCS (DanGer Shock / ECLS-SHOCK / IABP-SHOCK II)',
    learningObjective:
      'Synthesise DanGer Shock, ECLS-SHOCK, and IABP-SHOCK II to distinguish which STEMI cardiogenic shock patients derive survival benefit from microaxial flow pump support.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Landmark trial interpretation',
    guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
    patientDemographics: '64-year-old awake man in SCAI Stage C/D cardiogenic shock from anterior STEMI',
    medicalHistory: 'No out-of-hospital cardiac arrest; alert and conversant; proximal LAD occlusion presenting 3 hours after pain onset.',
    clinicalExamination:
      'Cool mottled extremities, BP 82/52 mmHg on noradrenaline 0.25 µg/kg/min, HR 116 bpm, pulmonary crackles, oliguria (15 mL/h).',
    clinicalVignette:
      'A 64-year-old man presents with an acute anterior STEMI (proximal LAD occlusion) complicated by SCAI Stage C/D cardiogenic shock (BP 82/52 mmHg on noradrenaline, arterial lactate 4.8 mmol/L, LVEF 22%, normal RV function). He did NOT suffer out-of-hospital cardiac arrest and is fully awake and oriented. Based on contemporary randomised trials (IABP-SHOCK II, ECLS-SHOCK, and DanGer Shock), which temporary mechanical circulatory support device has demonstrated a statistically significant reduction in 180-day all-cause mortality in this specific phenotype?',
    investigations: [
      { parameter: 'Arterial lactate', siValue: '4.8 mmol/L', conventionalValue: '43.2 mg/dL', referenceRange: '<2.0 mmol/L', flag: 'Critical' },
      { parameter: 'LVEF (bedside TTE)', siValue: '22% (LV-predominant shock, preserved RV)', flag: 'Critical' },
      { parameter: 'Neurological status', siValue: 'GCS 15 (no OHCA)', flag: 'Normal' },
    ],
    options: [
      'Routine intra-aortic balloon pump (IABP) counterpulsation',
      'Microaxial transvalvular LV flow pump (Impella CP) alongside culprit-lesion primary PCI, recognising higher bleeding, limb ischaemia, and renal replacement therapy risks',
      'Routine upfront veno-arterial extracorporeal membrane oxygenation (VA-ECMO) in all AMI cardiogenic shock',
      'High-dose intravenous adrenaline infusion alone as superior to noradrenaline and MCS',
      'Routine multivessel immediate PCI of all chronic non-culprit stenoses during the index shock procedure',
    ],
    correctIndex: 1,
    correctAnswerExplanation:
      'In the DanGer Shock trial (n=355; strictly selected STEMI cardiogenic shock with LVEF <45%, lactate ≥2.5 mmol/L, EXCLUDING comatose OHCA and RV failure), routine microaxial flow pump (Impella CP) significantly reduced 180-day all-cause mortality compared with standard care alone (45.8% vs 58.5%; HR 0.74, 95% CI 0.55–0.99, p=0.04; NNT ≈ 8), at the cost of increased severe bleeding, limb ischaemia, sepsis, and renal replacement therapy. By contrast, both IABP-SHOCK II (IABP) and ECLS-SHOCK (routine VA-ECMO) showed NO mortality reduction.',
    incorrectOptionExplanations: {
      '0': 'IABP-SHOCK II proved routine IABP does not reduce 30-day, 1-year, or 6-year mortality in AMI cardiogenic shock (Class III).',
      '2': 'ECLS-SHOCK (n=420) demonstrated no reduction in 30-day mortality with routine upfront VA-ECMO in AMI cardiogenic shock (47.8% vs 49.0%), with significantly more moderate/severe bleeding and peripheral vascular complications.',
      '3': 'Noradrenaline is the preferred first-line vasopressor over adrenaline (OptimaCC showed adrenaline increased refractory shock and lactic acidosis).',
      '4': 'CULPRIT-SHOCK proved culprit-lesion-only index PCI reduced 30-day death or severe renal failure versus immediate multivessel PCI in AMI cardiogenic shock.',
    },
    pathophysiology:
      'A transvalvular microaxial pump directly unloads the left ventricle (reducing LVEDP, LV wall stress, and myocardial oxygen demand) while augmenting systemic perfusion, unlike VA-ECMO which increases LV afterload unless actively vented.',
    clinicalReasoning:
      'Check DanGer Shock strict eligibility (STEMI + LV-predominant shock LVEF <45% + lactate ≥2.5 + EXCLUDES comatose OHCA/brain injury and isolated RV shock) -> microaxial pump reduced 180-day mortality; contrast with neutral IABP-SHOCK II and ECLS-SHOCK.',
    clinicalManagementImplications:
      'Perform culprit-only primary PCI, consider microaxial flow pump in carefully selected non-comatose STEMI LV-shock patients at experienced centres with meticulous large-bore vascular/limb perfusion and anticoagulation surveillance.',
    examinationPearl:
      'AMI Cardiogenic Shock RCT Scorecard: IABP-SHOCK II = Neutral; ECLS-SHOCK (VA-ECMO) = Neutral; CULPRIT-SHOCK = Culprit-only PCI wins; DanGer Shock (Impella CP in non-comatose STEMI LV shock) = Lower 180-day mortality (45.8% vs 58.5%, p=0.04) with higher bleeding/RRT/limb ischaemia.',
    commonExaminationTrap:
      'Generalising DanGer Shock to comatose post-cardiac-arrest shock or NSTEMI/RV shock, which were explicitly excluded from DanGer Shock.',
    guidelineIds: [
      { id: 'acc-aha-2025-acs', recommendationClass: 'Class 2a', levelOfEvidence: 'LOE B-R' },
      { id: 'scai-2022-shock-classification' },
      { id: 'ishlt-2023-mcs-guidelines' },
    ],
    trialIds: ['trial-danger-shock', 'study-ecls-shock-2023', 'study-iabp-shock-ii-2012', 'trial-culprit-shock'],
    relatedModuleLinks: ['haemodynamics', 'cases'],
  }),

  // GC-0048 | Cardiovascular pharmacology | Advanced | correctIndex 2
  buildGeneralCardiologyQuestion({
    id: 'GC-0048',
    batchId: 'phase-7a-batch-01',
    title: 'Amiodarone-Induced Thyrotoxicosis Type 1 vs Type 2 Differentiation',
    category: 'Cardiovascular pharmacology',
    subcategory: 'Antiarrhythmic organ toxicities and amiodarone surveillance',
    learningObjective:
      'Distinguish destructive thyroiditis (AIT Type 2) from iodine-induced hyperthyroidism (AIT Type 1) using colour-flow Doppler ultrasound and select targeted therapy.',
    difficulty: 'Advanced',
    questionType: 'Most appropriate definitive treatment',
    guidelineFramework: 'International / General',
    patientDemographics: '66-year-old man on chronic amiodarone 200 mg daily for recurrent VT',
    medicalHistory: 'Ischaemic cardiomyopathy with ICD, on amiodarone 200 mg daily for 22 months; no prior goitre or thyroid disease.',
    clinicalExamination:
      'Weight loss of 6 kg over 2 months, fine tremor, sinus tachycardia 106 bpm with recent recurrent ICD shocks for VT; non-tender normal-sized thyroid gland without bruit.',
    clinicalVignette:
      'A 66-year-old man with ischaemic cardiomyopathy on amiodarone 200 mg daily for 22 months presents with weight loss, tremor, and recurrent ventricular tachycardia. Laboratory tests show suppressed TSH (<0.01 mIU/L), markedly elevated free T4 (54 pmol/L), elevated free T3 (14.2 pmol/L), and negative TSH-receptor and anti-TPO antibodies. Colour-flow Doppler thyroid ultrasound shows a normal-sized, non-nodular gland with ABSENT internal vascularity (Pattern 0). What is the most likely mechanism and first-line endocrine treatment?',
    investigations: [
      { parameter: 'TSH / Free T4 / Free T3', siValue: '<0.01 mIU/L / 54 pmol/L / 14.2 pmol/L', referenceRange: '0.4–4.0 / 12–22 / 3.1–6.8', flag: 'Critical' },
      { parameter: 'TRAb / Anti-TPO', siValue: 'Negative / Negative', flag: 'Normal' },
      { parameter: 'Thyroid colour-flow Doppler', siValue: 'Normal gland size, ABSENT vascularity (Pattern 0)', flag: 'High' },
    ],
    options: [
      'AIT Type 1 (Jod-Basedow); treat with carbimazole monotherapy alone',
      'Amiodarone-induced hypothyroidism; start levothyroxine 100 µg daily',
      'AIT Type 2 (destructive thyroiditis); initiate oral glucocorticoids (e.g. prednisolone 30–40 mg daily) alongside cardiology/endocrinology review of amiodarone continuation vs safe substitution',
      'Radioactive iodine (I-131) ablation immediately as first-line treatment',
      'Subclinical hyperthyroidism; observe without treatment',
    ],
    correctIndex: 2,
    correctAnswerExplanation:
      'Amiodarone-induced thyrotoxicosis Type 2 (AIT 2) occurs in a structurally normal gland without thyroid antibodies due to direct drug-mediated destructive thyroiditis releasing preformed hormone, classically showing ABSENT vascularity on colour-flow Doppler (Pattern 0). Because hormone release is destructive rather than hyper-synthetic, oral glucocorticoids (prednisolone 30–40 mg/day) are the first-line treatment (thionamides alone are ineffective).',
    incorrectOptionExplanations: {
      '0': 'AIT Type 1 (Jod-Basedow iodine-driven hyper-synthesis) occurs in underlying nodular goitre or latent Graves disease with INCREASED colour-flow Doppler vascularity and responds to thionamides (carbimazole/methimazole ± potassium perchlorate).',
      '1': 'Suppressed TSH (<0.01) with free T4 54 pmol/L is overt thyrotoxicosis, not hypothyroidism.',
      '3': 'Radioactive iodine uptake is severely suppressed by amiodarone’s massive iodine load (~37% iodine by weight), rendering I-131 ineffective.',
      '4': 'Overt thyrotoxicosis is actively triggering life-threatening VT/ICD shocks and demands immediate treatment.',
    },
    pathophysiology:
      'Each 200 mg amiodarone tablet contains ~75 mg organic iodine (yielding ~6 mg free iodine/day) and exerts direct cytotoxic lysosomal injury to thyroid follicular cells (AIT 2) while also inhibiting peripheral T4-to-T3 deiodination.',
    clinicalReasoning:
      'Normal gland + negative antibodies + ABSENT Doppler flow = AIT Type 2 (destructive thyroiditis) -> oral glucocorticoids. Contrast with nodular/Graves + HIGH Doppler flow = AIT Type 1 -> thionamides. (If mixed/indeterminate, combine both.)',
    clinicalManagementImplications:
      'Start prednisolone (with endocrinology co-management), monitor free T4/T3 every 1–2 weeks, maintain beta-blockade for VT suppression, and weigh whether amiodarone can be safely transitioned (recognising its 40–100 day half-life) or requires urgent thyroidectomy if refractory.',
    examinationPearl:
      'AIT Type 1 = underlying goitre/Graves + HIGH Doppler vascularity -> Thionamides. AIT Type 2 = normal gland + ABSENT Doppler vascularity -> Prednisolone.',
    commonExaminationTrap:
      'Treating destructive AIT Type 2 with carbimazole monotherapy (ineffective because preformed hormone is leaking from lysed follicles rather than newly synthesised).',
    guidelineIds: [
      { id: 'esc-2022-va-scd' },
      { id: 'esc-2024-af' },
    ],
    relatedModuleLinks: ['ecg'],
  }),

  // GC-0049 | Haemodynamics & Cath | Advanced | correctIndex 3
  buildGeneralCardiologyQuestion({
    id: 'GC-0049',
    batchId: 'phase-7a-batch-01',
    title: 'Fick Cardiac Output and Cardiac Power Output Calculation in Cardiogenic Shock',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Fick cardiac output, CPO, and PAPi calculations',
    learningObjective:
      'Calculate deterministic Fick cardiac output (CO) and cardiac power output (CPO) and recognise CPO <0.6 W as a critical marker of cardiogenic shock severity.',
    difficulty: 'Advanced',
    questionType: 'Clinical calculation',
    guidelineFramework: 'International / General',
    patientDemographics: '66-year-old man in cardiogenic shock undergoing pulmonary artery catheterisation',
    medicalHistory: 'Decompensated ischaemic HFrEF (LVEF 20%) admitted with hypotension and worsening renal function.',
    clinicalExamination:
      'Cool extremities, BP 80/50 mmHg (MAP 60 mmHg), HR 110 bpm, JVP +10 cm.',
    clinicalVignette:
      'A 66-year-old man in suspected cardiogenic shock undergoes right heart catheterisation. Measured parameters are: oxygen consumption (VO2) = 240 mL/min, haemoglobin = 120 g/L (12.0 g/dL), arterial oxygen saturation (SaO2) = 95%, mixed venous pulmonary artery oxygen saturation (SvO2) = 45%, and mean arterial pressure (MAP) = 60 mmHg. Neglecting dissolved plasma oxygen (using 1.36 mL O2/g Hb), what are his Fick cardiac output (CO) and cardiac power output (CPO)?',
    investigations: [
      { parameter: 'VO2 / Haemoglobin', siValue: '240 mL/min / 120 g/L (12.0 g/dL)', flag: 'Low' },
      { parameter: 'SaO2 / SvO2', siValue: '95% / 45%', referenceRange: '>95% / 65–75%', flag: 'Critical' },
      { parameter: 'MAP', siValue: '60 mmHg', referenceRange: '70–100 mmHg', flag: 'Low' },
    ],
    options: [
      'CO = 5.20 L/min; CPO = 0.69 W (normal cardiac output)',
      'CO = 4.41 L/min; CPO = 0.59 W',
      'CO = 1.96 L/min; CPO = 0.26 W',
      'CO = 2.94 L/min; CPO = 0.39 W (severe cardiogenic shock)',
      'CO = 3.68 L/min; CPO = 0.49 W',
    ],
    correctIndex: 3,
    correctAnswerExplanation:
      'Using the Fick equation: CaO2 − CvO2 = 1.36 × Hb (g/dL) × (SaO2 − SvO2) × 10 (to convert mL/dL to mL/L) = 1.36 × 12.0 × (0.95 − 0.45) × 10 = 1.36 × 12.0 × 0.50 × 10 = 81.6 mL O2/L. Therefore CO = VO2 / (CaO2 − CvO2) = 240 / 81.6 = 2.94 L/min. Cardiac Power Output (CPO) = (MAP × CO) / 451 = (60 × 2.94) / 451 = 176.4 / 451 = 0.39 W (severely depressed; CPO <0.6 W strongly predicts in-hospital mortality in cardiogenic shock).',
    incorrectOptionExplanations: {
      '0': '5.20 L/min ignores the severe widening of the arteriovenous oxygen difference (SaO2 − SvO2 = 50%).',
      '1': '4.41 L/min results from plugging Hb 8 g/dL or using an erroneous SaO2 − SvO2 difference.',
      '2': '1.96 L/min underestimates CO by miscomputing 1.36 × 12 × 0.5.',
      '4': '3.68 L/min does not match 240 / (13.6 × 12 × 0.50).',
    },
    pathophysiology:
      'Low forward cardiac output forces peripheral tissues to extract a high fraction of delivered oxygen, depressing mixed venous SvO2 to 45% and widening CaO2 − CvO2; CPO integrates both pressure (MAP) and flow (CO) into hydraulic pump power in Watts.',
    clinicalReasoning:
      'Step 1: Arteriovenous O2 diff = 13.6 × Hb (g/dL) × (SaO2 − SvO2) = 13.6 × 12 × 0.50 = 81.6 mL/L. Step 2: CO = 240 / 81.6 = 2.94 L/min. Step 3: CPO = (60 × 2.94) / 451 = 0.39 W (<0.6 W = high mortality shock).',
    clinicalManagementImplications:
      'Escalate vasoactive/inotropic support promptly, evaluate PAWP and PAPi ((PASP − PADP)/RAP) to distinguish LV vs biventricular failure, and assess early candidacy for temporary mechanical circulatory support.',
    examinationPearl:
      'Key shock haemodynamic formulas: Fick CO = VO2 / [13.6 × Hb(g/dL) × (SaO2 − SvO2)]; CPO = (MAP × CO) / 451 (<0.6 W = critical); PAPi = (PASP − PADP) / RAP (<0.9–1.0 = RV failure).',
    commonExaminationTrap:
      'Forgetting the factor of 10 when converting mL O2 per dL into mL O2 per L (yielding 29.4 L/min instead of 2.94 L/min), or using SI Hb (120 g/L) without converting to g/dL (12.0).',
    guidelineIds: [
      { id: 'scai-2022-shock-classification' },
      { id: 'aha-2017-cardiogenic-shock-statement' },
    ],
    relatedModuleLinks: ['haemodynamics'],
  }),

  // GC-0050 | Haemodynamics & Cath | Specialist | correctIndex 4
  buildGeneralCardiologyQuestion({
    id: 'GC-0050',
    batchId: 'phase-7a-batch-01',
    title: 'Brockenbrough-Braunwald-Morrow Sign on Left Heart Catheterisation Tracing',
    category: 'Haemodynamics and cardiac catheterisation',
    subcategory: 'Dynamic LVOT obstruction vs fixed aortic stenosis tracings',
    learningObjective:
      'Interpret post-extrasystolic potentiation on simultaneous LV and aortic pressure tracings to differentiate dynamic hypertrophic obstructive cardiomyopathy from fixed valvar aortic stenosis.',
    difficulty: 'Specialist / Board Examination',
    questionType: 'Haemodynamic waveform interpretation',
    guidelineFramework: 'International / General',
    patientDemographics: '57-year-old man undergoing invasive left heart catheterisation for severe systolic outflow gradient',
    medicalHistory: 'Exertional presyncope and chest pain; diagnostic uncertainty on transthoracic echo regarding valvar vs subvalvar outflow obstruction.',
    clinicalExamination:
      'BP 122/74 mmHg, HR 66 bpm, brisk bifid carotid pulse, systolic murmur increasing on standing.',
    clinicalVignette:
      'During simultaneous left ventricular and ascending aortic pressure recording in a 57-year-old man, baseline sinus beats show LV systolic pressure 176 mmHg and aortic pressure 122/74 mmHg (pulse pressure 48 mmHg, peak-to-peak gradient 54 mmHg). Immediately following a single premature ventricular contraction and compensatory pause, the post-PVC beat demonstrates LV systolic pressure rising to 228 mmHg while the aortic systolic pressure FALLS to 108/72 mmHg (pulse pressure narrows to 36 mmHg, peak-to-peak gradient surges to 120 mmHg) with a "spike-and-dome" aortic contour. What is the pathognomonic mechanism of this finding?',
    investigations: [
      { parameter: 'Baseline sinus beat (LV / Ao)', siValue: '176 mmHg / 122/74 mmHg (PP 48, gradient 54 mmHg)', flag: 'High' },
      { parameter: 'Post-PVC beat (LV / Ao)', siValue: '228 mmHg / 108/72 mmHg (PP 36, gradient 120 mmHg)', flag: 'Critical' },
    ],
    options: [
      'Severe fixed calcific valvar aortic stenosis',
      'Supravalvular aortic stenosis (Williams syndrome)',
      'Severe acute aortic regurgitation',
      'Coarctation of the descending thoracic aorta',
      'Dynamic subaortic LVOT obstruction (hypertrophic obstructive cardiomyopathy — Brockenbrough-Braunwald-Morrow sign)',
    ],
    correctIndex: 4,
    correctAnswerExplanation:
      'The Brockenbrough-Braunwald-Morrow sign is pathognomonic of dynamic subaortic LVOT obstruction (hypertrophic obstructive cardiomyopathy). After a PVC and compensatory pause, post-extrasystolic potentiation markedly augments LV contractility; in FIXED valvar AS, this increases BOTH the transvalvular gradient AND the aortic pulse pressure, whereas in DYNAMIC HOCM the surge in contractility intensifies mitral systolic anterior motion (SAM), narrowing the LVOT so severely that aortic systolic and pulse pressure PARADOXICALLY FALL (48 -> 36 mmHg) with a classic spike-and-dome contour.',
    incorrectOptionExplanations: {
      '0': 'In fixed valvar aortic stenosis, the post-PVC beat increases LV systolic pressure AND increases aortic systolic/pulse pressure (wider pulse pressure), because the fixed orifice passes higher stroke volume.',
      '1': 'Supravalvular aortic stenosis is a fixed anatomical narrowing showing widened post-PVC pulse pressure without spike-and-dome collapse.',
      '2': 'Severe AR causes wide pulse pressure and low aortic diastolic pressure, not a 120 mmHg systolic LV-to-Ao gradient.',
      '3': 'Aortic coarctation produces a gradient between ascending and descending aorta, not between LV cavity and ascending aorta.',
    },
    pathophysiology:
      'Increased intracellular calcium release after a post-PVC pause boosts contractile force (Frank-Starling + post-extrasystolic potentiation), generating greater drag/Venturi pull of the anterior mitral leaflet against the hypertrophied basal septum, acutely choking mid-to-late systolic ejection.',
    clinicalReasoning:
      'Post-PVC beat: Gradient increases in BOTH fixed AS and HOCM — the decisive discriminator is AORTIC PULSE PRESSURE: Widens = Fixed AS; Narrows/Drops = Dynamic HOCM (Brockenbrough-Braunwald-Morrow sign).',
    clinicalManagementImplications:
      'Avoid aortic valve replacement for a normal aortic valve; treat dynamic HOCM with beta-blockers/verapamil, mavacamten or disopyramide, and surgical myectomy/alcohol septal ablation if refractory.',
    examinationPearl:
      'Brockenbrough-Braunwald-Morrow sign = post-PVC ↑ LVOT gradient + ↓ aortic pulse pressure + spike-and-dome aortic waveform = Dynamic HOCM.',
    commonExaminationTrap:
      'Focusing only on the rise in LV-Ao gradient post-PVC — the gradient rises in BOTH fixed AS and HOCM; only the paradoxical DROP in aortic pulse pressure proves dynamic HOCM.',
    guidelineIds: [
      { id: 'esc-2023-cardiomyopathies' },
      { id: 'aha-acc-2024-hcm' },
    ],
    relatedModuleLinks: ['haemodynamics', 'echo'],
  }),
];
