import type {
  CardiologyCurriculumDomain,
  CardiologyModuleId,
  CardiologyNavItem,
  CardiologyTopic,
} from '../types/cardiology.ts';

/**
 * Curriculum blueprint note:
 * The 22 category targets match the exact Phase 2 specialty allocation table.
 * Their arithmetic sum is 2,100 (against the stated 2,000 programme headline).
 * Separate from the dedicated 300 ECG and 200 echocardiography visual case libraries.
 */
export const CARDIOLOGY_HEADLINE_TARGET_QUESTIONS = 2000;
export const CARDIOLOGY_TARGET_ECG_CASES = 300;
export const CARDIOLOGY_TARGET_ECHO_CASES = 200;
export const CARDIOLOGY_PILOT_TARGET_TOTAL = 100;

export const CARDIOLOGY_CURRICULUM_DOMAINS: readonly CardiologyCurriculumDomain[] = [
  {
    id: 'cardio_01_acs',
    number: 1,
    topic: 'Acute coronary syndromes',
    targetQuestions: 160,
    pilotTargetQuestions: 10,
    blueprintWeightPct: 7.6,
    escCoreSection: 'ESC Core Curriculum — Acute Coronary Syndromes',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Acute Coronary Syndromes & MI',
    summary:
      'STEMI, NSTEMI, unstable angina, hs-cTn algorithms, antithrombotic selection, invasive timing, complete revascularisation, and post-MI mechanical/arrhythmic complications.',
    subtopics: [
      'STEMI reperfusion, primary PCI systems, and fibrinolysis triage',
      'NSTE-ACS risk stratification (GRACE) and early vs immediate invasive strategy',
      'DAPT selection, de-escalation, high bleeding risk (ARC-HBR), and oral anticoagulation overlap',
      'Multivessel disease in ACS (COMPLETE) and cardiogenic shock culprit-only strategy',
      'MINOCA, SCAD, and post-infarction mechanical complications',
    ],
    europeanGuidanceScope: '2023 ESC Acute Coronary Syndromes Guidelines',
    americanGuidanceScope: '2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS Guideline',
    hasVisualMasterclassLink: 'ecg',
  },
  {
    id: 'cardio_02_ccs',
    number: 2,
    topic: 'Chronic coronary syndromes',
    targetQuestions: 120,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 5.7,
    escCoreSection: 'ESC Core Curriculum — Chronic Coronary Syndromes',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Chronic Coronary Disease',
    summary:
      'Clinical likelihood estimation, CCTA vs functional testing, anti-anginal titration, ANOCA/INOCA, microvascular/vasospastic angina, and medical therapy vs revascularisation.',
    subtopics: [
      'Risk-factor weighted clinical likelihood and diagnostic modality selection',
      'Guideline-directed medical therapy and step-wise anti-anginal regimens',
      'ANOCA / INOCA, coronary microvascular dysfunction, and epicardial vasospasm',
      'Revascularisation vs optimal medical therapy (ISCHEMIA, FAME, left main/3VD)',
      'Long-term dual antithrombotic therapy in high ischaemic risk CCS',
    ],
    europeanGuidanceScope: '2024 ESC Chronic Coronary Syndromes Guidelines',
    americanGuidanceScope: '2023 AHA/ACC Chronic Coronary Disease Guideline',
    hasVisualMasterclassLink: 'angiography',
  },
  {
    id: 'cardio_03_hf',
    number: 3,
    topic: 'Heart failure',
    targetQuestions: 140,
    pilotTargetQuestions: 10,
    blueprintWeightPct: 6.7,
    escCoreSection: 'ESC Core Curriculum — Acute & Chronic Heart Failure',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Heart Failure & Transplant',
    summary:
      'HFrEF four-pillar GDMT, HFmrEF and HFpEF diagnosis and pharmacotherapy, acute decompensated HF decongestion, iron deficiency, and advanced mechanical support/transplant.',
    subtopics: [
      'HFrEF foundational four-pillar therapy (ARNI/ACEi, BB, MRA, SGLT2i) and rapid uptitration',
      'HFmrEF and HFpEF diagnosis (H2FPEF, HFA-PEFF) and SGLT2i / ns-MRA therapy',
      'Acute decompensated heart failure decongestive strategies and diuretic resistance',
      'Intravenous iron repletion, hyperkalaemia management, and worsening HF therapies',
      'Advanced heart failure referral criteria, LVAD, and cardiac transplantation',
    ],
    europeanGuidanceScope: '2021 ESC HF Guidelines & 2023 ESC HF Focused Update',
    americanGuidanceScope: '2022 AHA/ACC/HFSA Heart Failure Guideline',
    hasVisualMasterclassLink: 'echo',
  },
  {
    id: 'cardio_04_cardiomyopathies',
    number: 4,
    topic: 'Cardiomyopathies',
    targetQuestions: 100,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 4.8,
    escCoreSection: 'ESC Core Curriculum — Cardiomyopathies',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Cardiomyopathies & Infiltrative Disease',
    summary:
      'Phenotype-guided cardiomyopathy diagnosis (HCM, DCM, NDLVC, ARVC, RCM), genetic testing, SCD risk stratification, cardiac myosin inhibitors, ATTR/AL amyloidosis, and sarcoidosis.',
    subtopics: [
      'Hypertrophic cardiomyopathy: LVOT obstruction, mavacamten, septal reduction, SCD risk',
      'Dilated and non-dilated LV cardiomyopathy (LMNA, FLNC, DSP, TTN genotypes)',
      'Arrhythmogenic right ventricular cardiomyopathy (ARVC) diagnosis and exercise restriction',
      'Cardiac amyloidosis (ATTR vs AL diagnostic pathway, bone scintigraphy, TTR stabilisers)',
      'Cardiac sarcoidosis, Fabry disease, haemochromatosis, and Takotsubo syndrome',
    ],
    europeanGuidanceScope: '2023 ESC Cardiomyopathies Guidelines',
    americanGuidanceScope: '2024 AHA/ACC Hypertrophic Cardiomyopathy Guideline',
    hasVisualMasterclassLink: 'imaging',
  },
  {
    id: 'cardio_05_arrhythmias',
    number: 5,
    topic: 'Arrhythmias',
    targetQuestions: 160,
    pilotTargetQuestions: 10,
    blueprintWeightPct: 7.6,
    escCoreSection: 'ESC Core Curriculum — Supraventricular & Ventricular Arrhythmias',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Clinical Arrhythmias',
    summary:
      'Atrial fibrillation anticoagulation and rhythm/rate strategies, SVT mechanisms, atrial flutter, ventricular tachycardia, electrical storm, and inherited channelopathies.',
    subtopics: [
      'Atrial fibrillation thromboembolic risk (CHA2DS2-VA vs CHA2DS2-VASc) and DOAC dosing',
      'Early rhythm control (EAST-AFNET 4), cardioversion, and antiarrhythmic drug selection',
      'SVT differentiation (AVNRT, AVRT, pre-excited AF/WPW, focal atrial tachycardia)',
      'Ventricular tachycardia in structural heart disease, electrical storm, and idiopathic VT',
      'Inherited channelopathies: Long QT, Brugada, CPVT, and Short QT syndromes',
    ],
    europeanGuidanceScope: '2024 ESC/EACTS AF & 2022 ESC Ventricular Arrhythmias Guidelines',
    americanGuidanceScope: '2023 ACC/AHA/ACCP/HRS AF & ACC/AHA/HRS VA Guidelines',
    hasVisualMasterclassLink: 'ecg',
  },
  {
    id: 'cardio_06_ep_devices',
    number: 6,
    topic: 'Electrophysiology and cardiac devices',
    targetQuestions: 120,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 5.7,
    escCoreSection: 'ESC Core Curriculum — Cardiac Pacing, CRT, ICD & Catheter Ablation',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Electrophysiology & CIEDs',
    summary:
      'Permanent pacing indications, conduction system pacing, CRT selection, primary/secondary ICD indications, catheter ablation, device troubleshooting, and lead extraction.',
    subtopics: [
      'Sinus node dysfunction, AV block, and permanent pacemaker mode selection',
      'Cardiac resynchronisation therapy (LBBB vs non-LBBB QRS thresholds, ESC vs ACC/AHA)',
      'Primary and secondary prevention ICD indications (ischaemic vs non-ischaemic, DANISH)',
      'Catheter ablation indications for AF, flutter, SVT, PVC-induced cardiomyopathy, and VT',
      'CIED interrogation, inappropriate shocks, MRI compatibility, and infection management',
    ],
    europeanGuidanceScope: '2021 ESC Cardiac Pacing/CRT & 2022 ESC VA/SCD Guidelines',
    americanGuidanceScope: '2018 ACC/AHA/HRS Bradycardia & 2022 AHA/ACC/HFSA HF Device Guidance',
    hasVisualMasterclassLink: 'ecg',
  },
  {
    id: 'cardio_07_vhd',
    number: 7,
    topic: 'Valvular heart disease',
    targetQuestions: 180,
    pilotTargetQuestions: 10,
    blueprintWeightPct: 8.6,
    escCoreSection: 'ESC Core Curriculum — Valvular Heart Disease',
    accAhaBlueprintArea: 'ABIM CVD Blueprint — Valvular Heart Disease',
    summary:
      'Aortic stenosis and regurgitation, mitral stenosis and primary/secondary MR, tricuspid regurgitation, TAVI vs SAVR Heart Team decisions, and prosthetic valve management.',
    subtopics: [
      'Severe, asymptomatic (EARLY TAVR), and low-flow low-gradient aortic stenosis',
      'TAVI vs SAVR age/anatomical thresholds (2025 ESC/EACTS vs 2020 ACC/AHA)',
      'Primary vs secondary mitral regurgitation, surgical repair triggers, and TEER (COAPT)',
      'Rheumatic mitral stenosis, aortic regurgitation, and tricuspid regurgitation interventions',
      'Prosthetic valve antithrombotic therapy, thrombosis, pannus, and paravalvular leak',
    ],
    europeanGuidanceScope: '2025 ESC/EACTS Valvular Heart Disease Guidelines',
    americanGuidanceScope: '2020 ACC/AHA Valvular Heart Disease Guideline',
    hasVisualMasterclassLink: 'echo',
  },
  {
    id: 'cardio_08_echo_principles',
    number: 8,
    topic: 'Echocardiography principles',
    targetQuestions: 100,
    pilotTargetQuestions: 10,
    blueprintWeightPct: 4.8,
    escCoreSection: 'ESC/EACVI Core Curriculum — Echocardiography',
    accAhaBlueprintArea: 'ASE / ABIM — Echocardiography & Doppler Haemodynamics',
    summary:
      'Ultrasound physics and artefacts, chamber quantification, diastolic function grading, Doppler continuity/Bernoulli/PISA calculations, GLS, stress echo, and TOE.',
    subtopics: [
      'Continuity equation AVA, dimensionless index, and pressure recovery pitfalls',
      'Diastolic dysfunction grading (E/A, e′, E/e′, LAVI, TR Vmax) and special populations',
      'PISA EROA, regurgitant volume, vena contracta, and eccentric jet limitations',
      'RV systolic assessment (TAPSE, S′, FAC), PASP estimation, and IVC collapsibility',
      'Dobutamine stress echo for low-flow low-gradient AS, speckle-tracking GLS, and TOE views',
    ],
    europeanGuidanceScope: 'EACVI / ASE Chamber Quantification & Valve Assessment Recommendations',
    americanGuidanceScope: 'ASE Chamber, Diastolic Function, Valve Stenosis & Regurgitation Guidelines',
    hasVisualMasterclassLink: 'echo',
  },
  {
    id: 'cardio_09_adv_imaging',
    number: 9,
    topic: 'Advanced cardiac imaging',
    targetQuestions: 80,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 3.8,
    escCoreSection: 'ESC/EACVI — CMR, Cardiac CT & Nuclear Cardiology',
    accAhaBlueprintArea: 'ABIM / SCCT / SCMR — Multimodality Cardiac Imaging',
    summary:
      'CMR late gadolinium enhancement patterns, T1/T2/ECV/T2* mapping, coronary CTA & CAD-RADS, calcium scoring, TAVI CT sizing, SPECT/PET perfusion, and FDG-PET inflammation.',
    subtopics: [
      'CMR LGE ischaemic vs non-ischaemic scar patterns and myocardial viability',
      'Parametric T1/T2 mapping, ECV, and T2* iron overload quantification',
      'Coronary CTA interpretation, CAD-RADS 2.0, CT-FFR, and Agatston calcium scoring',
      'Pre-procedural TAVI / LAAO / structural CT planning and aortic annulus sizing',
      'PET myocardial blood flow reserve and 18F-FDG PET for sarcoidosis and prosthetic IE',
    ],
    europeanGuidanceScope: 'EACVI / ESC Multimodality Imaging Recommendations',
    americanGuidanceScope: 'SCMR / SCCT / ASNC / ACC Appropriate Use Criteria',
    hasVisualMasterclassLink: 'imaging',
  },
  {
    id: 'cardio_10_interventional',
    number: 10,
    topic: 'Interventional cardiology',
    targetQuestions: 120,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 5.7,
    escCoreSection: 'ESC / EAPCI — Invasive & Interventional Cardiology',
    accAhaBlueprintArea: 'ABIM / SCAI — Interventional & Structural Cardiology',
    summary:
      'Coronary physiology (FFR, iFR/NHPR), intravascular imaging (IVUS/OCT), left main/bifurcation/calcified PCI, periprocedural complications, and structural interventions.',
    subtopics: [
      'FFR, iFR/RFR, IMR/CFR physiological lesion assessment and grey-zone interpretation',
      'IVUS and OCT guidance in left main, stent under-expansion, malapposition, and ISR',
      'Left main and multivessel PCI vs CABG (SYNTAX, diabetes, Heart Team)',
      'Cath lab complications: coronary perforation, no-reflow, dissection, stent thrombosis',
      'Structural interventions: TAVI access/conduction risk, LAAO, and PFO closure',
    ],
    europeanGuidanceScope: '2024 ESC CCS / 2023 ESC ACS & EAPCI Consensus Guidance',
    americanGuidanceScope: '2021 ACC/AHA/SCAI Coronary Artery Revascularization Guideline',
    hasVisualMasterclassLink: 'angiography',
  },
  {
    id: 'cardio_11_prevention',
    number: 11,
    topic: 'Preventive cardiology and dyslipidaemia',
    targetQuestions: 100,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 4.8,
    escCoreSection: 'ESC/EAS — Cardiovascular Prevention & Dyslipidaemias',
    accAhaBlueprintArea: 'AHA/ACC — Prevention, Lipids & Cardiometabolic Risk',
    summary:
      'SCORE2/SCORE2-OP vs PREVENT risk estimation, LDL-C goals vs threshold strategies, statins, ezetimibe, PCSK9/inclisiran, bempedoic acid, Lp(a), triglycerides, and GLP-1 RA.',
    subtopics: [
      'Risk estimation frameworks (SCORE2 / SCORE2-OP vs AHA PREVENT) and risk modifiers',
      'Intensive LDL-C targets (2025 ESC/EAS Focused Update vs AHA/ACC thresholds)',
      'Non-statin escalation: ezetimibe, evolocumab/alirocumab (FOURIER), inclisiran, bempedoic acid',
      'Familial hypercholesterolaemia, elevated Lp(a), and severe hypertriglyceridaemia',
      'Cardiometabolic prevention: GLP-1 RAs in obesity without diabetes (SELECT) and SGLT2i',
    ],
    europeanGuidanceScope: '2025 ESC/EAS Dyslipidaemias Focused Update & 2021 ESC Prevention',
    americanGuidanceScope: '2018 AHA/ACC Blood Cholesterol & 2019 ACC/AHA Prevention Guidelines',
  },
  {
    id: 'cardio_12_htn',
    number: 12,
    topic: 'Hypertension',
    targetQuestions: 80,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 3.8,
    escCoreSection: 'ESC Core Curriculum — Elevated Blood Pressure & Hypertension',
    accAhaBlueprintArea: 'AHA/ACC — High Blood Pressure Management',
    summary:
      'Office/ABPM/HBPM thresholds, 2024 ESC vs 2025 AHA/ACC diagnostic categories and BP targets, single-pill combination therapy, resistant hypertension, secondary causes, and emergencies.',
    subtopics: [
      '2024 ESC Elevated BP/Hypertension vs 2025 AHA/ACC BP thresholds and targets (SPRINT)',
      'First-line dual/triple single-pill combination therapy and compelling indications',
      'True resistant hypertension workup, spironolactone, and renal denervation criteria',
      'Secondary hypertension: primary aldosteronism, FMD/RAS, phaeochromocytoma, OSA',
      'Hypertensive emergencies: aortic dissection, encephalopathy, acute pulmonary oedema',
    ],
    europeanGuidanceScope: '2024 ESC Elevated Blood Pressure and Hypertension Guidelines',
    americanGuidanceScope: '2025 AHA/ACC High Blood Pressure Guideline',
  },
  {
    id: 'cardio_13_ph',
    number: 13,
    topic: 'Pulmonary hypertension',
    targetQuestions: 70,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 3.3,
    escCoreSection: 'ESC/ERS — Pulmonary Hypertension & RV Failure',
    accAhaBlueprintArea: 'ABIM — Pulmonary Vascular Disease & Acute PE',
    summary:
      'Updated mPAP >20 mmHg & PVR >2 WU haemodynamic definitions, WHO Groups 1–5 differentiation, PAH risk stratification and combination therapy, CTEPH, and acute PE.',
    subtopics: [
      'Haemodynamic classification (pre-capillary, IpcPH, CpcPH) using PAWP 15 mmHg & PVR 2 WU',
      'PAH diagnostic algorithm, vasoreactivity testing, and 3/4-strata risk assessment',
      'Targeted PAH combination pharmacotherapy (ERA, PDE5i, prostacyclin pathway, sotatercept)',
      'CTEPH V/Q screening, pulmonary endarterectomy, BPA, and riociguat',
      'Acute PE risk stratification, systemic thrombolysis, catheter therapies, and PERT',
    ],
    europeanGuidanceScope: '2022 ESC/ERS Pulmonary Hypertension & 2019 ESC Acute PE Guidelines',
    americanGuidanceScope: 'ACC/AHA / CHEST Pulmonary Hypertension & VTE Guidance',
    hasVisualMasterclassLink: 'haemodynamics',
  },
  {
    id: 'cardio_14_achd',
    number: 14,
    topic: 'Adult congenital heart disease',
    targetQuestions: 80,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 3.8,
    escCoreSection: 'ESC Core Curriculum — Adult Congenital Heart Disease',
    accAhaBlueprintArea: 'ABIM — Adult Congenital Heart Disease (ACHD)',
    summary:
      'Shunt lesions (ASD, VSD, PDA), coarctation, repaired tetralogy of Fallot, TGA, Fontan circulation, Ebstein anomaly, Eisenmenger physiology, and pregnancy/arrhythmia care.',
    subtopics: [
      'ASD, VSD, and PDA closure criteria, Qp/Qs ratios, and PVR contraindications',
      'Aortic coarctation surveillance, re-coarctation, and bicuspid aortopathy',
      'Repaired tetralogy of Fallot: pulmonary valve replacement thresholds and VT risk',
      'D-TGA (Mustard/Senning vs arterial switch), ccTGA, and Fontan-associated complications',
      'Eisenmenger syndrome management, erythrocytosis pitfalls, and IE prophylaxis',
    ],
    europeanGuidanceScope: '2020 ESC Adult Congenital Heart Disease Guidelines',
    americanGuidanceScope: '2018 AHA/ACC Adult Congenital Heart Disease Guideline',
    hasVisualMasterclassLink: 'haemodynamics',
  },
  {
    id: 'cardio_15_pericardial_myo',
    number: 15,
    topic: 'Pericardial diseases and myocarditis',
    targetQuestions: 70,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 3.3,
    escCoreSection: 'ESC Core Curriculum — Myocarditis & Pericarditis (IMPS)',
    accAhaBlueprintArea: 'ABIM — Pericardial Disease & Myocarditis',
    summary:
      'Inflammatory myopericardial syndrome (2025 ESC), acute/recurrent pericarditis, colchicine & anti-IL-1 therapy, tamponade, constrictive vs restrictive physiology, and fulminant myocarditis.',
    subtopics: [
      'Acute and recurrent pericarditis: NSAIDs, colchicine, corticosteroid pitfalls, IL-1 blockers',
      'Cardiac tamponade recognition, pulsus paradoxus, and pericardiocentesis indications',
      'Constrictive pericarditis vs restrictive cardiomyopathy (annulus reversus, ventricular interdependence)',
      'Myocarditis CMR Lake Louise criteria, exercise restriction, and biopsy indications',
      'Giant cell, eosinophilic, and fulminant myocarditis acute management',
    ],
    europeanGuidanceScope: '2025 ESC Myocarditis and Pericarditis Guidelines',
    americanGuidanceScope: 'ACC/AHA Pericardial Disease & Myocarditis Expert Consensus',
    hasVisualMasterclassLink: 'haemodynamics',
  },
  {
    id: 'cardio_16_aortic_pad',
    number: 16,
    topic: 'Aortic and peripheral vascular diseases',
    targetQuestions: 70,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 3.3,
    escCoreSection: 'ESC Core Curriculum — Peripheral Arterial & Aortic Diseases',
    accAhaBlueprintArea: 'ACC/AHA — Aortic & Lower Extremity Vascular Disease',
    summary:
      'Acute aortic syndromes, thoracic/abdominal aneurysm surgical thresholds, heritable thoracic aortic diseases, lower extremity PAD, carotid stenosis, and renal/mesenteric disease.',
    subtopics: [
      'Type A vs Type B acute aortic dissection, IMH, PAU, and anti-impulse therapy',
      'Thoracic and abdominal aortic aneurysm surgical/EVAR diameter thresholds',
      'Marfan, Loeys-Dietz, and bicuspid aortopathy medical and surgical management',
      'Lower extremity PAD: ABI/TBI, dual-pathway antithrombotic therapy, and CLTI care',
      'Symptomatic vs asymptomatic carotid stenosis and subclavian artery disease',
    ],
    europeanGuidanceScope: '2024 ESC Peripheral Arterial and Aortic Diseases Guidelines',
    americanGuidanceScope: '2022 ACC/AHA Aortic Disease & 2024 ACC/AHA PAD Guidelines',
  },
  {
    id: 'cardio_17_pregnancy',
    number: 17,
    topic: 'Cardiovascular disease in pregnancy',
    targetQuestions: 50,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 2.4,
    escCoreSection: 'ESC Core Curriculum — Cardiovascular Diseases During Pregnancy',
    accAhaBlueprintArea: 'ABIM / AHA — Cardio-Obstetrics',
    summary:
      'Modified WHO risk classification, mechanical heart valve anticoagulation across trimesters, peripartum cardiomyopathy, pregnancy-associated SCAD, aortopathies, and safe drugs.',
    subtopics: [
      'Haemodynamic physiology of pregnancy and mWHO maternal risk stratification',
      'Mechanical valve anticoagulation (low-dose VKA vs anti-Xa-monitored LMWH)',
      'Peripartum cardiomyopathy diagnosis, bromocriptine, and future pregnancy counselling',
      'Aortopathies, pulmonary hypertension (mWHO IV), and SCAD in pregnancy',
      'Safe vs teratogenic cardiovascular medications during pregnancy and lactation',
    ],
    europeanGuidanceScope: 'ESC Cardiovascular Diseases During Pregnancy Guidelines',
    americanGuidanceScope: 'AHA/ACC Cardio-Obstetrics Scientific Statements',
  },
  {
    id: 'cardio_18_oncology',
    number: 18,
    topic: 'Cardio-oncology',
    targetQuestions: 40,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 1.9,
    escCoreSection: 'ESC Core Curriculum — Cardio-Oncology',
    accAhaBlueprintArea: 'ABIM / IC-OS — Cardio-Oncology',
    summary:
      'Baseline HFA-ICOS risk assessment, anthracycline and HER2 CTRCD surveillance and cardioprotection, ICI myocarditis, BTK inhibitor AF/bleeding, QTc thresholds, and radiation heart disease.',
    subtopics: [
      'HFA-ICOS baseline risk assessment and troponin/BNP/GLS surveillance schedules',
      'Anthracycline and anti-HER2 CTRCD grading and continuation vs interruption thresholds',
      'Immune checkpoint inhibitor myocarditis urgent high-dose corticosteroid protocol',
      'VEGF inhibitor hypertension, BTK inhibitor AF, and fluoropyrimidine coronary spasm',
      'Late radiation-induced valvular, coronary, and constrictive pericardial disease',
    ],
    europeanGuidanceScope: '2022 ESC Cardio-Oncology Guidelines',
    americanGuidanceScope: 'AHA/ACC & IC-OS Cardio-Oncology Consensus Statements',
  },
  {
    id: 'cardio_19_endocarditis',
    number: 19,
    topic: 'Infective endocarditis',
    targetQuestions: 60,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 2.9,
    escCoreSection: 'ESC Core Curriculum — Infective Endocarditis',
    accAhaBlueprintArea: 'AHA/ACC — Infective Endocarditis & CIED Infections',
    summary:
      '2023 ESC / Duke-ISCVID criteria, multimodality imaging (TOE, cardiac CT, FDG-PET), antimicrobial therapy and partial oral switch (POET), surgical timing, and CIED extraction.',
    subtopics: [
      '2023 ESC / Duke-ISCVID diagnostic criteria and blood-culture-negative IE workup',
      'TTE, TOE, cardiac CT, and 18F-FDG PET/CT roles in native and prosthetic valve IE',
      'Organism-directed IV regimens and partial oral switch eligibility (POET trial)',
      'Emergent vs urgent surgical indications: HF, uncontrolled infection, embolism >10 mm',
      'CIED endocarditis, complete lead extraction, and antibiotic prophylaxis indications',
    ],
    europeanGuidanceScope: '2023 ESC Endocarditis Guidelines',
    americanGuidanceScope: 'AHA/ACC Infective Endocarditis Scientific Statements',
    hasVisualMasterclassLink: 'echo',
  },
  {
    id: 'cardio_20_emergencies',
    number: 20,
    topic: 'Cardiac emergencies and critical care',
    targetQuestions: 60,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 2.9,
    escCoreSection: 'ESC / ACVC — Acute Cardiovascular Care',
    accAhaBlueprintArea: 'ABIM / SCAI — Cardiac Critical Care & Shock',
    summary:
      'SCAI cardiogenic shock staging, temporary MCS (DanGer Shock, IABP-SHOCK II, ECLS-SHOCK), post-cardiac arrest angiography timing, electrical storm, and acute pulmonary oedema.',
    subtopics: [
      'Cardiogenic shock phenotyping, SCAI stages A–E, and vasoactive agent selection',
      'Temporary MCS evidence: microaxial pump (DanGer Shock), IABP, and VA-ECMO',
      'Out-of-hospital cardiac arrest: immediate vs delayed angiography without ST elevation',
      'Acute mechanical catastrophes (papillary muscle rupture, VSR, free wall rupture)',
      'Refractory electrical storm, acute severe hypertension, and RV cardiogenic shock',
    ],
    europeanGuidanceScope: 'ESC / ACVC Acute Cardiovascular Care & 2023 ESC ACS Guidelines',
    americanGuidanceScope: '2025 ACC/AHA ACS & SCAI Cardiogenic Shock Guidance',
    hasVisualMasterclassLink: 'cases',
  },
  {
    id: 'cardio_21_pharmacology',
    number: 21,
    topic: 'Cardiovascular pharmacology',
    targetQuestions: 40,
    pilotTargetQuestions: 0,
    blueprintWeightPct: 1.9,
    escCoreSection: 'ESC Core Curriculum — Clinical Cardiovascular Pharmacology',
    accAhaBlueprintArea: 'ABIM — Cardiovascular Pharmacology & Drug Safety',
    summary:
      'Antiarrhythmic mechanisms and organ toxicities, DOAC/VKA/P2Y12 renal dosing and reversal, drug-induced TdP, CYP/P-gp interactions, and novel cardiomyopathy therapeutics.',
    subtopics: [
      'Antiarrhythmic drug selection, amiodarone toxicity surveillance, and digoxin toxicity',
      'DOAC renal dose reductions, specific reversal agents, and perioperative interruption',
      'P2Y12 inhibitor pharmacology (clopidogrel, prasugrel, ticagrelor, cangrelor) and contraindications',
      'Drug-induced QTc prolongation, electrolyte interaction, and P-gp / CYP3A4 interactions',
      'Novel agents: mavacamten CYP2C19/LVEF monitoring, tafamidis, vericiguat, finerenone',
    ],
    europeanGuidanceScope: 'ESC Working Group on Cardiovascular Pharmacotherapy Guidance',
    americanGuidanceScope: 'ACC/AHA Clinical Pharmacology & Antithrombotic Guidance',
  },
  {
    id: 'cardio_22_haemodynamics',
    number: 22,
    topic: 'Haemodynamics and cardiac catheterisation',
    targetQuestions: 100,
    pilotTargetQuestions: 5,
    blueprintWeightPct: 4.8,
    escCoreSection: 'ESC Core Curriculum — Invasive Haemodynamics & Catheterisation',
    accAhaBlueprintArea: 'ABIM / SCAI — Invasive Haemodynamics & Pressure Tracings',
    summary:
      'Right and left heart pressure waveform analysis, Fick and thermodilution cardiac output, PVR/SVR, Gorlin valve area, Qp/Qs shunt runs, and tamponade/constriction/HCM tracings.',
    subtopics: [
      'Pressure waveforms: giant v-waves, prominent x/y descents, square-root sign, Brockenbrough-Braunwald',
      'Fick cardiac output, cardiac power output (CPO), PAPi, PVR (Wood units), and SVR',
      'Gorlin aortic and mitral valve area calculations and Hakki approximation',
      'Oximetry step-up shunt localisation and Qp/Qs calculation',
      'Constrictive pericarditis (ventricular discordance) vs restrictive cardiomyopathy vs tamponade',
    ],
    europeanGuidanceScope: 'ESC/ERS PH & 2025 ESC Myocarditis/Pericarditis Haemodynamic Standards',
    americanGuidanceScope: 'SCAI / AHA Invasive Haemodynamics Core Standards',
    hasVisualMasterclassLink: 'haemodynamics',
  },
];

export const CARDIOLOGY_TARGET_TOTAL_QUESTIONS = CARDIOLOGY_CURRICULUM_DOMAINS.reduce(
  (sum, d) => sum + d.targetQuestions,
  0
);

export const CARDIOLOGY_CURRICULUM_BY_TOPIC: Record<CardiologyTopic, CardiologyCurriculumDomain> =
  CARDIOLOGY_CURRICULUM_DOMAINS.reduce(
    (acc, item) => {
      acc[item.topic] = item;
      return acc;
    },
    {} as Record<CardiologyTopic, CardiologyCurriculumDomain>
  );

export const CARDIOLOGY_NAV_ITEMS: readonly CardiologyNavItem[] = [
  {
    id: 'dashboard',
    order: 1,
    label: 'Dashboard',
    shortLabel: 'Dashboard',
    group: 'core',
    phase: 1,
    description: 'Readiness analytics, study targets, visual accuracy, and examination countdown.',
  },
  {
    id: 'qbank',
    order: 2,
    label: 'Cardiology Question Bank',
    shortLabel: 'Question Bank',
    group: 'core',
    phase: 2,
    description:
      'Specialist-level Best-of-Five vignettes across 22 curriculum categories with Tutor & Examination modes.',
  },
  {
    id: 'ecg',
    order: 3,
    label: 'ECG Masterclass',
    shortLabel: 'ECG Masterclass',
    group: 'visual',
    phase: 3,
    description:
      'Target 300 12-lead ECG cases with interactive calipers and 11-step structured interpretation.',
  },
  {
    id: 'echo',
    order: 4,
    label: 'Echocardiography Masterclass',
    shortLabel: 'Echocardiography',
    group: 'visual',
    phase: 4,
    description:
      'Target 200 TTE/TOE, Doppler, strain, and valve quantification teaching cases.',
  },
  {
    id: 'angiography',
    order: 5,
    label: 'Coronary Angiography & PCI',
    shortLabel: 'Angiography & PCI',
    group: 'visual',
    phase: 5,
    description:
      'Coronary anatomy, angiographic projections, clinical viewer, QCA/FFR/CFR/IMR lab, IVUS/OCT, and PCI.',
  },
  {
    id: 'cmr',
    order: 6,
    label: 'Cardiac MRI Masterclass',
    shortLabel: 'Cardiac MRI',
    group: 'visual',
    phase: 5,
    description:
      'CMR physics, standard planes, clinical cine/LGE viewer, ventricular volumetry, T1/T2/ECV/T2*, and safety.',
  },
  {
    id: 'ct',
    order: 7,
    label: 'Cardiac CT Masterclass',
    shortLabel: 'Cardiac CT',
    group: 'visual',
    phase: 5,
    description:
      'CT physics, CCTA viewer, 18-segment coronary anatomy, Agatston CAC, CAD-RADS 2.0, plaque/HRP, CT-FFR, TAVI & radiation safety.',
  },
  {
    id: 'imaging',
    order: 8,
    label: 'Advanced Cardiac Imaging',
    shortLabel: 'Cardiac Imaging',
    group: 'visual',
    phase: 4,
    description:
      'Cardiac MRI LGE/T1/T2 mapping, CT coronary angiography (CAD-RADS), SPECT, and PET.',
  },
  {
    id: 'haemodynamics',
    order: 8,
    label: 'Invasive Haemodynamics Masterclass',
    shortLabel: 'Haemodynamics',
    group: 'visual',
    phase: 5,
    description:
      'Pressure waveform lab, RHC/LHC, Fick & thermodilution CO, 2022 ESC/ERS PH, shunts, Gorlin valves, constriction, shock/MCS & exercise HFpEF.',
  },
  {
    id: 'cases',
    order: 8,
    label: 'Integrated Clinical Case Masterclass',
    shortLabel: 'Integrated Cases',
    group: 'core',
    phase: 5,
    description:
      'Stage-gated multimodality cardiology scenarios combining ECG, echo, angiography, CMR, CT, invasive haemodynamics, Heart Team, and clinical viva.',
  },
  {
    id: 'exam',
    order: 9,
    label: 'Mock Examinations',
    shortLabel: 'Mock Exams',
    group: 'core',
    phase: 2,
    description:
      'Configurable timed EECC-style, topic, visual-only, trial, and guideline comparison mocks.',
  },
  {
    id: 'evidence-masterclass',
    order: 10,
    label: 'Evidence-Based Cardiology Masterclass',
    shortLabel: 'Evidence Masterclass',
    group: 'evidence',
    phase: 6,
    description:
      '12-section Guidelines & Landmark Trials hub: ESC vs ACC/AHA comparisons, recommendations, algorithms, PICO trials, statistics lab, critical appraisal, flashcards, question bank & update monitor.',
  },
  {
    id: 'guidelines',
    order: 11,
    label: 'Guidelines Library',
    shortLabel: 'Guidelines',
    group: 'evidence',
    phase: 2,
    description:
      'Verified ESC, EACVI, EHRA, ACC/AHA, ASE, and HRS guidelines with European vs American comparisons.',
  },
  {
    id: 'trials',
    order: 11,
    label: 'Landmark Clinical Trials',
    shortLabel: 'Landmark Trials',
    group: 'evidence',
    phase: 2,
    description:
      'Searchable library of verified landmark trials across heart failure, CAD, lipids, AF, valves, and devices.',
  },
  {
    id: 'calculators',
    order: 12,
    label: 'Cardiology Calculators',
    shortLabel: 'Calculators',
    group: 'evidence',
    phase: 5,
    description:
      'Validated clinical risk scores and echocardiographic/haemodynamic calculators with guideline sources.',
  },
  {
    id: 'tutor',
    order: 13,
    label: 'AI Cardiology Tutor',
    shortLabel: 'AI Tutor',
    group: 'core',
    phase: 5,
    description:
      'Server-side Gemini specialist tutor for viva prep, ECG/echo discussion, and ESC vs ACC/AHA review.',
  },
  {
    id: 'flashcards',
    order: 14,
    label: 'Flashcards',
    shortLabel: 'Flashcards',
    group: 'revision',
    phase: 2,
    description:
      'Spaced-repetition cardiology flashcards created from Tutor Mode explanations and missed vignettes.',
  },
  {
    id: 'revision',
    order: 15,
    label: 'Revision Centre',
    shortLabel: 'Revision Centre',
    group: 'revision',
    phase: 5,
    description:
      'Personalised daily study schedule, spaced-repetition queue, and exam readiness pacing.',
  },
  {
    id: 'weakness',
    order: 16,
    label: 'Weakness Tracker',
    shortLabel: 'Weakness Tracker',
    group: 'revision',
    phase: 2,
    description:
      'Adaptive performance breakdown by category, subcategory, difficulty, guideline framework, and trials.',
  },
  {
    id: 'curriculum',
    order: 17,
    label: 'Curriculum Tracker',
    shortLabel: 'Curriculum',
    group: 'revision',
    phase: 1,
    description:
      'Complete 22-category ESC Core Curriculum and ACC/AHA cardiovascular examination syllabus map.',
  },
  {
    id: 'bookmarks',
    order: 18,
    label: 'Bookmarks',
    shortLabel: 'Bookmarks',
    group: 'revision',
    phase: 2,
    description:
      'Saved high-yield cardiology vignettes, personal notes, and flagged examination questions.',
  },
  {
    id: 'evidence-updates',
    order: 19,
    label: 'Evidence Updates',
    shortLabel: 'Evidence Updates',
    group: 'evidence',
    phase: 6,
    description:
      'Automated cardiology evidence surveillance for ESC, ACC/AHA, PubMed, EHJ, JACC, Circulation, and NEJM.',
  },
  {
    id: 'admin',
    order: 20,
    label: 'Admin Portal',
    shortLabel: 'Admin Portal',
    group: 'governance',
    phase: 2,
    description:
      'Specialist governance workflow, AI Question Generator, pilot batch checkpoints, and isolation audit.',
  },
];

export const CARDIOLOGY_NAV_BY_ID: Record<CardiologyModuleId, CardiologyNavItem> =
  CARDIOLOGY_NAV_ITEMS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<CardiologyModuleId, CardiologyNavItem>
  );

export const CARDIOLOGY_NAV_GROUPS: {
  id: CardiologyNavItem['group'];
  label: string;
}[] = [
  { id: 'core', label: 'Core Study' },
  { id: 'visual', label: 'Visual & Procedural' },
  { id: 'evidence', label: 'Evidence & Tools' },
  { id: 'revision', label: 'Progress & Revision' },
  { id: 'governance', label: 'Administration' },
];
