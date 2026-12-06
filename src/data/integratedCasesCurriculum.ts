/**
 * Cardiology Masterclass — Phase 5E: Integrated Multimodal Clinical Cases Curriculum,
 * 100-Question Blueprint, Multimodality Reasoning Framework, Acute Cardiology Priorities
 * & Heart Team Multidisciplinary Decision Matrices
 */

import type { IntegratedCurriculumCategory } from '../types/integratedClinicalCases.ts';

/* ============================================================================
 * FINAL 100-QUESTION CURRICULUM BLUEPRINT (60 PILOT AUTHORED / 40 DEFERRED)
 * ========================================================================== */

export const INTEGRATED_BLUEPRINT_TARGET_TOTAL = 100 as const;
export const INTEGRATED_PILOT_TARGET_CASES = 15 as const;
export const INTEGRATED_PILOT_TARGET_QUESTIONS = 60 as const;
export const INTEGRATED_REMAINING_DEFERRED_QUESTIONS = 40 as const;

export interface IntegratedBlueprintRow {
  category: IntegratedCurriculumCategory;
  targetQuestions: number;
  pilotAuthoredQuestions: number;
  focusAreas: string;
}

export const INTEGRATED_100_QUESTION_BLUEPRINT: IntegratedBlueprintRow[] = [
  {
    category: 'Acute coronary syndromes',
    targetQuestions: 12,
    pilotAuthoredQuestions: 8,
    focusAreas: 'STEMI primary PCI & LV remodelling, high-risk NSTEMI multivessel strategy, DAPT/antithrombotics',
  },
  {
    category: 'Chronic coronary syndromes',
    targetQuestions: 8,
    pilotAuthoredQuestions: 4,
    focusAreas: 'Anatomical vs physiological discordance (CCTA/angio vs stress perfusion & FFR/iFR), ISCHEMIA/FAME 2',
  },
  {
    category: 'Heart failure and cardiomyopathies',
    targetQuestions: 15,
    pilotAuthoredQuestions: 14,
    focusAreas: 'Acute decompensated HFrEF, GDMT & CRT, exercise HFpEF, obstructive HCM, cardiac amyloidosis',
  },
  {
    category: 'Valvular heart disease',
    targetQuestions: 12,
    pilotAuthoredQuestions: 6,
    focusAreas: 'Classical low-flow low-gradient AS (DSE, CT calcium), severe primary vs secondary MR (COAPT/TEER)',
  },
  {
    category: 'Arrhythmias and electrophysiology',
    targetQuestions: 10,
    pilotAuthoredQuestions: 8,
    focusAreas: 'AF with HF rhythm/rate/anticoagulation & LAAO, scar-related VT in structural heart disease & ICD/ablation',
  },
  {
    category: 'Pulmonary hypertension and RV failure',
    targetQuestions: 10,
    pilotAuthoredQuestions: 4,
    focusAreas: '2022 ESC/ERS & 2024 WSPH PH classification, RV–PA coupling, V/Q exclusion of CTEPH, vasoreactivity',
  },
  {
    category: 'Pericardial and inflammatory disease',
    targetQuestions: 8,
    pilotAuthoredQuestions: 8,
    focusAreas: 'Acute myocarditis (2018 Lake Louise CMR, 2025 ESC), constrictive pericarditis vs restrictive cardiomyopathy',
  },
  {
    category: 'Cardiogenic shock and cardiac emergencies',
    targetQuestions: 10,
    pilotAuthoredQuestions: 4,
    focusAreas: 'AMI-CS SCAI staging, CPO/PAPi phenotyping, CULPRIT-SHOCK culprit-only PCI, DanGer Shock vs ECLS-SHOCK/IABP-SHOCK II',
  },
  {
    category: 'Adult congenital heart disease',
    targetQuestions: 5,
    pilotAuthoredQuestions: 0,
    focusAreas: 'Deferred to remaining 40 questions: repaired ToF PR/PVR, ASD/shunt Eisenmenger, Fontan & TGA',
  },
  {
    category: 'Preventive cardiology and complex comorbidities',
    targetQuestions: 5,
    pilotAuthoredQuestions: 0,
    focusAreas: 'Deferred to remaining 40 questions: cardio-oncology, resistant HTN, FH/lipid intensification, CKD-CV',
  },
  {
    category: 'Structural interventions and multimodality assessment',
    targetQuestions: 5,
    pilotAuthoredQuestions: 4,
    focusAreas: 'Multimodality tissue/valve integration (CMR/scintigraphy amyloid, CT TAVI planning, Heart Team TEER/SAVR)',
  },
];

/* ============================================================================
 * MULTIMODALITY CLINICAL REASONING MATRIX (SECTION 17)
 * ========================================================================== */

export interface ModalityReasoningEntry {
  modality: string;
  primaryClinicalQuestionAnswered: string;
  strengths: string[];
  blindSpotsAndLimitations: string[];
  classicDiscordanceExamples: string[];
}

export const MULTIMODALITY_REASONING_MATRIX: ModalityReasoningEntry[] = [
  {
    modality: '12-Lead ECG & Rhythm Monitoring',
    primaryClinicalQuestionAnswered: 'Electrical activation, acute transmural ischaemia, rhythm mechanism, conduction block, repolarisation & channelopathies.',
    strengths: ['Instantaneous (<10 min) triage in ACS and unstable arrhythmias', 'Essential for STEMI activation, CRT eligibility (LBBB ≥150 ms), and VT localisation'],
    blindSpotsAndLimitations: ['Normal ECG never excludes NSTEMI, PE, myocarditis, or severe structural valve disease', 'Voltage criteria for LVH are confounded by amyloidosis (low voltage despite thick walls) and body habitus'],
    classicDiscordanceExamples: ['Thick LV walls on echo/CMR + low QRS voltage on ECG → cardiac amyloidosis', 'Diffuse ST elevation with PR depression + unobstructed coronaries → acute myopericarditis'],
  },
  {
    modality: 'Transthoracic & Transoesophageal Echocardiography',
    primaryClinicalQuestionAnswered: 'Bedside cardiac structure, chamber function, valve morphology, Doppler haemodynamics & diastolic filling.',
    strengths: ['First-line dynamic structural & Doppler valve assessment', 'Immediate bedside detection of tamponade, mechanical MI complications, and dynamic LVOT SAM'],
    blindSpotsAndLimitations: ['Acoustic window limitations and angle-dependent Doppler underestimation', 'Cannot definitively characterise myocardial tissue scar/oedema/infiltration'],
    classicDiscordanceExamples: ['Low-flow low-gradient AS: AVA <1.0 cm² yet mean gradient <40 mmHg due to low stroke volume (SVi <35 mL/m²) — requires DSE or CT aortic valve calcium score'],
  },
  {
    modality: 'Coronary CT Angiography (CCTA) & Structural Cardiac CT',
    primaryClinicalQuestionAnswered: 'Epicardial coronary plaque/stenosis exclusion, coronary calcium burden, pericardial calcification & TAVI/LAAO 3D geometry.',
    strengths: ['Very high negative predictive value for obstructive CAD (SCOT-HEART, DISCHARGE)', 'Gold standard for TAVI annular sizing, coronary ostial height, and calcific pericardium'],
    blindSpotsAndLimitations: ['Calcium blooming overestimates luminal stenosis severity', 'Anatomical stenosis does not equal inducible ischaemia (requires CT-FFR or functional testing)'],
    classicDiscordanceExamples: ['CAD-RADS 4A (70–99% visual stenosis on CCTA with heavy calcium) yet normal stress perfusion CMR and invasive FFR 0.86 → haemodynamically non-significant lesion managed medically'],
  },
  {
    modality: 'Invasive Coronary Angiography & Physiology (FFR/iFR)',
    primaryClinicalQuestionAnswered: 'Definitive epicardial lumenography, culprit plaque intervention (PCI), and lesion-specific functional significance.',
    strengths: ['Direct pathway to primary PCI in STEMI and high-risk ACS', 'FFR ≤0.80 / iFR ≤0.89 prevents unnecessary stenting (FAME, FAME 2, DEFINE-FLAIR)'],
    blindSpotsAndLimitations: ['2D luminogram misses diffuse remodelling, myocardial bridge dynamics, and microvascular dysfunction (INOCA)', 'Visual stenosis grading correlates poorly with FFR in 50–70% lesions'],
    classicDiscordanceExamples: ['Severe ischaemic-looking troponin rise + ST changes with unobstructed coronary angiogram (MINOCA) → CMR distinguishes myocarditis, Takotsubo, and embolic MI'],
  },
  {
    modality: 'Cardiac Magnetic Resonance (CMR)',
    primaryClinicalQuestionAnswered: 'Gold-standard biventricular volumes/EF, myocardial tissue characterisation (LGE, T1/T2 mapping, ECV), scar & stress perfusion.',
    strengths: ['Differentiates ischaemic (subendocardial/transmural) vs non-ischaemic (mid-wall/subepicardial) LGE', '2018 Lake Louise criteria for myocarditis and diffuse subendocardial LGE / elevated ECV for amyloidosis'],
    blindSpotsAndLimitations: ['Not appropriate in haemodynamically unstable emergencies', 'Device artefacts (require wideband LGE), severe claustrophobia, and arrhythmia gating challenges'],
    classicDiscordanceExamples: ['Normal epicardial coronaries on angiography + subepicardial lateral LGE & elevated T2 on CMR → acute myocarditis'],
  },
  {
    modality: 'Invasive Right & Left Heart Catheterisation',
    primaryClinicalQuestionAnswered: 'Direct intracardiac pressures, Fick/thermodilution flow, pulmonary vascular resistance, shunts, and exercise filling dynamics.',
    strengths: ['Mandatory reference standard for PH diagnosis/classification (2022 ESC/ERS & 2024 WSPH)', 'Definitive ventricular interdependence (Systolic Area Index >1.1) and occult exercise HFpEF (PAWP/CO >2)'],
    blindSpotsAndLimitations: ['Zeroing, damping, under-/over-wedging, and respiratory swing errors can misclassify PAWP', 'Invasive procedural risk requires clear indication and careful pre-test non-invasive work-up'],
    classicDiscordanceExamples: ['Normal resting PAWP (11 mmHg) with normal echo E/e′ yet steep exercise PAWP/CO slope (3.8 mmHg/L/min) and peak supine PAWP 31 mmHg → occult HFpEF'],
  },
];

/* ============================================================================
 * ACUTE CARDIOLOGY EDUCATIONAL PRIORITISATION GUIDE (SECTION 18)
 * ========================================================================== */

export interface AcuteCardiologyScenarioGuide {
  id: string;
  syndrome: string;
  immediateStabilisation: string[];
  timeCriticalAction: string;
  doNotDelayFor: string[];
  guidelineIds: string[];
}

export const ACUTE_CARDIOLOGY_SCENARIO_GUIDES: AcuteCardiologyScenarioGuide[] = [
  {
    id: 'acute-stemi',
    syndrome: 'ST-Elevation Myocardial Infarction (STEMI)',
    immediateStabilisation: ['12-lead ECG within 10 minutes of first medical contact', 'Continuous defibrillator-ready monitoring, IV access, aspirin + P2Y12 strategy per local PCI pathway', 'Oxygen ONLY if SpO2 <90%'],
    timeCriticalAction: 'Primary PCI within ≤90 min (≤120 min if transfer; otherwise fibrinolysis within 10 min of STEMI diagnosis).',
    doNotDelayFor: ['Waiting for high-sensitivity troponin results', 'Routine chest radiograph or formal transthoracic echocardiogram (unless mechanical complication/aortic dissection strongly suspected)'],
    guidelineIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
  },
  {
    id: 'acute-pulmonary-oedema',
    syndrome: 'Acute Cardiogenic Pulmonary Oedema',
    immediateStabilisation: ['Upright positioning & early non-invasive positive-pressure ventilation (CPAP/BiPAP) for respiratory distress', 'IV loop diuretic + IV vasodilator (nitroglycerin) if SBP >110 mmHg', 'Identify acute trigger (ACS, hypertensive crisis, acute MR, arrhythmia)'],
    timeCriticalAction: 'Rapid preload/afterload unloading and ventilatory support while excluding acute ischaemic/valvular catastrophe.',
    doNotDelayFor: ['Waiting for NT-proBNP before initiating NIV/diuresis in overt hypoxaemic pulmonary oedema', 'Routine invasive PA catheterisation in uncomplicated volume overload'],
    guidelineIds: ['esc-2023-hf-update', 'aha-acc-hfsa-2022-hf'],
  },
  {
    id: 'cardiogenic-shock',
    syndrome: 'Cardiogenic Shock (SCAI Stages C–E)',
    immediateStabilisation: ['Immediate bedside echo to exclude tamponade, acute MR, VSR, and severe RV failure', 'Arterial line, central access, lactate/ABG, vasoactive support (norepinephrine first-line vasopressor)', 'Early Shock Team activation & invasive haemodynamic phenotyping (CPO, PAPi, PAWP)'],
    timeCriticalAction: 'Immediate culprit-lesion-only primary PCI in AMI-CS (CULPRIT-SHOCK); selective microaxial LV unloading in STEMI-CS without hypoxic brain injury (DanGer Shock) — avoid routine IABP or routine VA-ECMO.',
    doNotDelayFor: ['Cardiac MRI or coronary CT angiography', 'Non-culprit multivessel PCI during the index shock procedure'],
    guidelineIds: ['scai-2022-shock-classification', 'aha-2017-cardiogenic-shock-statement', 'esc-2023-acs'],
  },
  {
    id: 'unstable-tachyarrhythmia',
    syndrome: 'Haemodynamically Unstable Tachyarrhythmia (VT / Fast AF)',
    immediateStabilisation: ['Assess pulse, BP, consciousness, ischaemic chest pain, and pulmonary oedema', 'Attach defibrillator pads & prepare brief procedural sedation if conscious'],
    timeCriticalAction: 'Immediate synchronised DC cardioversion (unsynchronised defibrillation if pulseless VT/VF); afterwards investigate ischaemia, electrolytes, and scar substrate.',
    doNotDelayFor: ['Full 12-lead ECG morphology algorithm debates or amiodarone loading in a hypotensive/obtunded patient'],
    guidelineIds: ['esc-2022-va-scd', 'esc-2024-af'],
  },
  {
    id: 'unstable-bradyarrhythmia',
    syndrome: 'Haemodynamically Unstable Complete Heart Block / Bradyarrhythmia',
    immediateStabilisation: ['Atropine 0.5–1 mg IV (noting infranodal wide-QRS block often fails to respond)', 'Immediate transcutaneous pacing pads ready; IV chronotrope infusion if refractory', 'Check K+, digoxin/beta-blocker/CCB toxicity, and inferior/anterior MI'],
    timeCriticalAction: 'Transcutaneous → transvenous temporary pacing if refractory instability, followed by reversible-cause correction or permanent pacing.',
    doNotDelayFor: ['Outpatient Holter monitoring or elective electrophysiology study'],
    guidelineIds: ['esc-2021-pacing-crt', 'acc-aha-hrs-2018-bradycardia'],
  },
  {
    id: 'acute-rv-failure',
    syndrome: 'Acute Right Ventricular Failure (RV MI / Massive PE / Decompensated PH)',
    immediateStabilisation: ['Avoid excessive fluid loading once RAP >12–15 mmHg (worsens septal bowing & LV filling)', 'Maintain systemic MAP ≥ RV systolic pressure with norepinephrine/vasopressin to preserve RCA perfusion', 'Correct hypoxaemia and hypercapnia (potent pulmonary vasoconstrictors)'],
    timeCriticalAction: 'Target primary cause urgently (reperfusion in RV MI, systemic/catheter thrombolysis in high-risk PE, inhaled pulmonary vasodilator in acute PH crisis).',
    doNotDelayFor: ['Cardiac MRI or aggressive diuresis without preload assessment in acute RV infarction'],
    guidelineIds: ['esc-ers-2022-ph', 'scai-2022-shock-classification'],
  },
  {
    id: 'acute-severe-mr-mech-mi',
    syndrome: 'Acute Severe Mitral Regurgitation & Mechanical Complications of MI (Papillary Muscle Rupture / VSR)',
    immediateStabilisation: ['Urgent bedside TTE/TOE confirming flail leaflet, papillary rupture, or ventricular septal defect', 'Afterload reduction (IV nitroprusside/nitroglycerin if BP allows) + mechanical circulatory support bridge (IABP/Impella) for surgical stabilisation'],
    timeCriticalAction: 'Emergent Heart Team & Cardiothoracic Surgery activation for definitive repair/replacement.',
    doNotDelayFor: ['Prolonged medical stabilisation trials in papillary muscle rupture (very high untreated mortality)'],
    guidelineIds: ['esc-2023-acs', 'esc-eacts-2025-vhd', 'acc-aha-2020-vhd'],
  },
  {
    id: 'cardiac-tamponade',
    syndrome: 'Cardiac Tamponade',
    immediateStabilisation: ['Bedside echo confirming pericardial effusion with RA/RV diastolic collapse & plethoric IVC', 'Cautious small fluid bolus only if hypovolaemic; avoid vasodilators/diuretics and avoid PPV intubation before drainage whenever possible'],
    timeCriticalAction: 'Urgent echo- or fluoroscopy-guided pericardiocentesis (or surgical window if aortic dissection / free-wall rupture — NEVER needle-drain Type A aortic dissection haemopericardium unless peri-arrest!).',
    doNotDelayFor: ['Cardiac MRI or right heart catheterisation when clinical and echocardiographic tamponade is obvious'],
    guidelineIds: ['esc-2025-myo-peri'],
  },
  {
    id: 'acute-fulminant-myocarditis',
    syndrome: 'Acute / Fulminant Myocarditis',
    immediateStabilisation: ['Exclude acute epicardial CAD (coronary angiography or CCTA per pretest risk)', 'Monitor closely for high-grade AV block, malignant VT, and rapid shock progression', 'Early transfer to MCS-capable centre if haemodynamic compromise or giant-cell suspicion'],
    timeCriticalAction: 'Endomyocardial biopsy (EMB) indicated in fulminant/shock myocarditis, ventricular arrhythmia/high-grade AV block, or failure to respond to therapy; CMR (2018 Lake Louise) in stable patients.',
    doNotDelayFor: ['Waiting for outpatient CMR in a rapidly deteriorating fulminant myocarditis patient'],
    guidelineIds: ['esc-2025-myo-peri', 'lake-louise-2018-myocarditis-cmr'],
  },
];

/* ============================================================================
 * HEART TEAM MULTIDISCIPLINARY REFERENCE TEMPLATES (SECTION 19)
 * ========================================================================== */

export interface HeartTeamReferenceDomain {
  id: string;
  title: string;
  disciplines: string[];
  comparisonDimensions: Array<{
    strategy: string;
    favouredWhen: string;
    avoidOrCautionWhen: string;
    keyEvidence: string;
  }>;
  educationalDisclaimer: string;
}

export const HEART_TEAM_REFERENCE_DOMAINS: HeartTeamReferenceDomain[] = [
  {
    id: 'ht-multivessel-lm-cad',
    title: 'Left Main & Complex Multivessel Coronary Disease (OMT vs PCI vs CABG)',
    disciplines: ['General Cardiology', 'Interventional Cardiology', 'Cardiothoracic Surgery', 'Cardiac Imaging'],
    comparisonDimensions: [
      {
        strategy: 'Optimal Medical Therapy (OMT) Alone',
        favouredWhen: 'Stable CCS without left main ≥50%, preserved LVEF, tolerable angina, or high FFR (>0.80) lesions.',
        avoidOrCautionWhen: 'Significant left main disease, acute coronary syndromes, or refractory limiting angina.',
        keyEvidence: 'ISCHEMIA (2020), COURAGE (2007), FAME 2 (2012), REVIVED-BCIS2 (2022)',
      },
      {
        strategy: 'Percutaneous Coronary Intervention (PCI)',
        favouredWhen: 'Low-to-intermediate anatomical complexity (SYNTAX ≤22–32 in LM), high surgical risk/frailty, or acute STEMI/NSTEMI culprit stabilisation.',
        avoidOrCautionWhen: 'Diabetic 3-vessel disease with high SYNTAX score (>32) where complete revascularisation is unachievable.',
        keyEvidence: 'SYNTAX, EXCEL, NOBLE, COMPLETE, IVUS-XPL / ULTIMATE / OCTOBER',
      },
      {
        strategy: 'Coronary Artery Bypass Grafting (CABG)',
        favouredWhen: 'Diabetes with multivessel CAD (especially proximal LAD), high SYNTAX (>32), ischaemic HFrEF (LVEF ≤35% with surgical candidacy), or concomitant surgical valve disease.',
        avoidOrCautionWhen: 'Extreme frailty, porcelain aorta, severe prohibitive pulmonary/hepatic comorbidity, or poor distal targets.',
        keyEvidence: 'FREEDOM (2012), SYNTAX (2009), STICHES, 2024 ESC CCS & 2021 ACC/AHA/SCAI Revasc',
      },
    ],
    educationalDisclaimer: 'Educational multidisciplinary framework only — never generates definitive patient-specific procedural orders from incomplete educational scenarios.',
  },
  {
    id: 'ht-aortic-stenosis',
    title: 'Severe Aortic Stenosis (SAVR vs TAVI vs Conservative Management)',
    disciplines: ['Interventional Cardiology', 'Cardiothoracic Surgery', 'Cardiac Imaging (Echo & CT)', 'Geriatrics / Anaesthesia'],
    comparisonDimensions: [
      {
        strategy: 'Surgical Aortic Valve Replacement (SAVR)',
        favouredWhen: 'Younger patients (<65–70 y, ESC <70 / ACC <65) with low surgical risk, bicuspid aortopathy requiring root repair, severe concomitant multivessel CAD/mitral disease, or unfavourable TAVI femoral/coronary anatomy.',
        avoidOrCautionWhen: 'Prohibitive surgical risk, frailty, porcelain aorta, prior chest irradiation, or hostile mediastinum.',
        keyEvidence: '2025 ESC/EACTS VHD & 2020 ACC/AHA VHD Guidelines',
      },
      {
        strategy: 'Transcatheter Aortic Valve Implantation (TAVI)',
        favouredWhen: 'Older patients (ESC ≥70–75 y, ACC >80 y; shared decision 65–80 y), elevated surgical risk, transfemoral suitability, verified CT annular sizing & safe coronary heights.',
        avoidOrCautionWhen: 'Active infective endocarditis, LV thrombus, short life expectancy (<1 y) with unlikely quality-of-life benefit, or severe coronary obstruction risk without protection.',
        keyEvidence: 'PARTNER 3 (2019), EARLY TAVR (2024), 2019 SCCT TAVI CT Consensus',
      },
      {
        strategy: 'Conservative / Palliative Management',
        favouredWhen: 'Futility (expected survival <1 year despite valve correction or advanced dementia/non-cardiac terminal illness) aligned with patient goals.',
        avoidOrCautionWhen: 'Symptomatic severe AS in patients with meaningful reversible functional capacity.',
        keyEvidence: '2025 ESC/EACTS VHD & 2020 ACC/AHA VHD Guidelines',
      },
    ],
    educationalDisclaimer: 'Educational multidisciplinary framework only — institutional Heart Team review with full CT, echo, frailty, and patient preference assessment is mandatory in clinical practice.',
  },
  {
    id: 'ht-mitral-regurgitation',
    title: 'Severe Mitral Regurgitation (GDMT vs Surgical Repair/Replacement vs TEER)',
    disciplines: ['Heart Failure Specialist', 'Cardiac Imaging (3D TTE/TOE)', 'Interventional Cardiology', 'Cardiothoracic Surgery'],
    comparisonDimensions: [
      {
        strategy: 'Maximised GDMT + CRT (Secondary / Functional MR)',
        favouredWhen: 'Mandatory FIRST step in all ventricular secondary MR before considering transcatheter or surgical intervention.',
        avoidOrCautionWhen: 'Primary organic degenerative MR (flail/prolapse) where surgery should not be delayed once triggers are met.',
        keyEvidence: '2023 ESC HF Update, 2022 AHA/ACC/HFSA HF Guideline',
      },
      {
        strategy: 'Surgical Mitral Valve Repair (Preferred) / Replacement',
        favouredWhen: 'Severe PRIMARY MR (symptomatic, or asymptomatic with LVEF ≤60%, LVESD ≥40 mm, new AF, or PASP >50 mmHg) at experienced repair centres with durable repair likelihood.',
        avoidOrCautionWhen: 'Isolated ventricular secondary MR without CABG indication (high recurrence/operative risk) or prohibitive surgical risk.',
        keyEvidence: '2025 ESC/EACTS VHD & 2020 ACC/AHA VHD Guidelines',
      },
      {
        strategy: 'Transcatheter Edge-to-Edge Repair (M-TEER)',
        favouredWhen: 'Severe secondary MR remaining symptomatic despite optimised GDMT/CRT fitting COAPT-like anatomy (LVEF 20–50%, LVESD ≤70 mm, severe disproportionate MR), or prohibitive-risk primary MR with suitable leaflet anatomy.',
        avoidOrCautionWhen: 'End-stage severely dilated LV with modest MR (MITRA-FR profile), mitral stenosis (MVA <3.5–4 cm²), active endocarditis, or ungraspable calcified leaflets.',
        keyEvidence: 'COAPT (2018), 2025 ESC/EACTS VHD & 2020 ACC/AHA VHD Guidelines',
      },
    ],
    educationalDisclaimer: 'Educational multidisciplinary framework only — anatomical TOE assessment and GDMT optimisation must precede structural procedural decisions.',
  },
  {
    id: 'ht-advanced-hf-shock-ph',
    title: 'Advanced Heart Failure, Cardiogenic Shock & Severe Pulmonary Hypertension',
    disciplines: ['Advanced Heart Failure / Transplant', 'Interventional Cardiology', 'Pulmonary Hypertension Specialist', 'Cardiothoracic Surgery', 'Electrophysiology'],
    comparisonDimensions: [
      {
        strategy: 'Device Therapy (ICD / CRT-D / Catheter Ablation)',
        favouredWhen: 'HFrEF LVEF ≤35% despite ≥3 months GDMT (primary ICD; CRT if LBBB ≥150 ms); recurrent scar VT or AF-mediated cardiomyopathy.',
        avoidOrCautionWhen: 'Within 40 days of acute MI or 90 days of revascularisation for primary-prevention ICD; non-ischaemic elderly high competing risk (DANISH).',
        keyEvidence: 'DANISH (2016), EAST-AFNET 4 (2020), 2022 ESC VA/SCD & 2021 ESC Pacing/CRT',
      },
      {
        strategy: 'Temporary MCS / Durable LVAD / Heart Transplantation',
        favouredWhen: 'SCAI Stage C–E shock refractory to inotropes, INTERMACS 1–3 advanced HFrEF, haemodynamic low CPO (<0.6 W) with multidisciplinary exit strategy (bridge to recovery, LVAD, or transplant).',
        avoidOrCautionWhen: 'Irreversible neurological injury, fixed irreversible severe PH (PVR >5 WU unresponsive to vasodilator/unloading for isolated OHT), or unaddressed RV failure post-LVAD.',
        keyEvidence: 'DanGer Shock (2024), ECLS-SHOCK (2023), IABP-SHOCK II (2012), 2023 ISHLT MCS Guidelines',
      },
    ],
    educationalDisclaimer: 'Educational multidisciplinary framework only — real-world shock and transplant eligibility requires accredited centre evaluation.',
  },
];
