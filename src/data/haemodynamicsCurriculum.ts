import type { HaemodynamicCurriculumCategory } from '../types/haemodynamics.ts';

/* ============================================================================
 * PHASE 5D FINAL 50-QUESTION CURRICULUM BLUEPRINT (30-QUESTION PILOT)
 * ========================================================================== */

export const HAEMO_TARGET_QUESTION_COUNT = 50 as const;
export const HAEMODYNAMICS_BLUEPRINT_TARGET_TOTAL = HAEMO_TARGET_QUESTION_COUNT;
export const HAEMO_PILOT_TARGET_QUESTION_COUNT = 30 as const;

export const PHASE_5D_ADDED_GUIDELINE_IDS = [
  'wsph-2024-ph-definition-classification',
  'scai-2022-shock-classification',
  'aha-2017-cardiogenic-shock-statement',
  'ishlt-2023-mcs-guidelines',
  'esc-2020-achd',
  'aha-acc-2018-achd',
  'ers-2017-exercise-haemodynamics',
  'hfa-esc-2019-hfpef-consensus',
] as const;

export const PHASE_5D_ADDED_STUDY_IDS = [
  'study-escape-2005',
  'study-pac-man-2005',
  'study-shock-1999',
  'study-iabp-shock-ii-2012',
  'study-ecls-shock-2023',
  'study-champion-2011',
  'study-guide-hf-2021',
  'study-monitor-hf-2023',
  'study-borlaug-2010-exercise-hfpef',
  'study-talreja-2008-constriction-sai',
  'study-sitbon-2005-vasoreactivity',
] as const;

export interface HaemodynamicBlueprintRow {
  category: HaemodynamicCurriculumCategory;
  targetQuestions: number;
  pilotAuthoredQuestions: number;
  primaryDomains: string;
}

export const HAEMO_50_QUESTION_BLUEPRINT: HaemodynamicBlueprintRow[] = [
  {
    category: 'Pressure waveforms and catheterisation fundamentals',
    targetQuestions: 8,
    pilotAuthoredQuestions: 5,
    primaryDomains: 'RA/RV/PA/PAWP/LV/Ao morphology, zeroing, fast-flush damping, respiratory timing',
  },
  {
    category: 'Right heart catheterisation and cardiac output',
    targetQuestions: 8,
    pilotAuthoredQuestions: 5,
    primaryDomains: 'Direct vs estimated Fick, thermodilution pitfalls, PVR/SVR, wedge validation',
  },
  {
    category: 'Pulmonary hypertension',
    targetQuestions: 8,
    pilotAuthoredQuestions: 5,
    primaryDomains: '2022 ESC/ERS & 7th WSPH classification, WHO Groups 1–5, acute vasoreactivity',
  },
  {
    category: 'Valvular haemodynamics',
    targetQuestions: 6,
    pilotAuthoredQuestions: 4,
    primaryDomains: 'Gorlin AVA & MVA, Hakki approximation, pressure recovery, HOCM BBM sign',
  },
  {
    category: 'Intracardiac shunts and oximetry',
    targetQuestions: 5,
    pilotAuthoredQuestions: 3,
    primaryDomains: 'Oximetry step-up run, Flamm mixed venous, Qp:Qs, high-FiO2 dissolved O2, Eisenmenger',
  },
  {
    category: 'Constrictive pericarditis, restriction and tamponade',
    targetQuestions: 5,
    pilotAuthoredQuestions: 3,
    primaryDomains: 'Dip-and-plateau, ventricular interdependence, Systolic Area Index, tamponade y-descent',
  },
  {
    category: 'Cardiogenic shock and mechanical circulatory support',
    targetQuestions: 6,
    pilotAuthoredQuestions: 3,
    primaryDomains: 'SCAI staging, CPO/CPI, PAPi, Forrester profiles, IABP/Impella/VA-ECMO/LVAD physiology',
  },
  {
    category: 'Exercise haemodynamics and HFpEF',
    targetQuestions: 4,
    pilotAuthoredQuestions: 2,
    primaryDomains: 'mPAP/CO >3 & PAWP/CO >2 slopes, supine vs upright PAWP, fluid challenge occult HFpEF',
  },
];

/* ============================================================================
 * TRANSDUCER QUALITY, ZEROING, DAMPING & RESPIRATORY VARIATION MODULES
 * ========================================================================== */

export interface HaemodynamicTeachingModule {
  id: string;
  title: string;
  category: string;
  keyPrinciples: string[];
  commonPitfalls: string[];
  clinicalPearl: string;
}

export const TRANSDUCER_QUALITY_MODULES: HaemodynamicTeachingModule[] = [
  {
    id: 'zeroing-phlebostatic',
    title: 'Transducer Zeroing, Reference Level & Hydrostatic Error',
    category: 'Measurement Quality',
    keyPrinciples: [
      'Zero fluid-filled transducers to atmospheric pressure at the phlebostatic axis (mid-thoracic level: intersection of 4th intercostal space and mid-AP chest diameter in supine patient).',
      'Hydrostatic offset rule: every 10 cm vertical transducer error introduces ~7.4 mmHg pressure bias (1.36 cm H2O = 1 mmHg). Transducer TOO LOW → falsely HIGH pressure; transducer TOO HIGH → falsely LOW pressure.',
      'Re-zero whenever patient bed height or torso tilt changes (critical in upright exercise RHC).',
    ],
    commonPitfalls: [
      'Using sternal angle minus 5 cm instead of mid-thoracic level in obese patients can misclassify PAWP across the 15 mmHg PH boundary.',
      'Forgetting to re-zero after tilting the ergometer table during upright exercise catheterisation.',
    ],
    clinicalPearl: 'A 4 cm vertical zeroing error shifts PAWP by ~3 mmHg — enough to misclassify pre-capillary PH (PAWP 14) as post-capillary PH (PAWP 17).',
  },
  {
    id: 'damping-square-wave',
    title: 'Overdamping, Underdamping, Catheter Whip & Fast-Flush Square-Wave Test',
    category: 'Measurement Quality',
    keyPrinciples: [
      'Optimal damping coefficient (~0.6–0.7): fast-flush square-wave release shows 1–2 rapid oscillations before returning cleanly to baseline.',
      'Overdamping (air bubbles, clot, kinked catheter, excessively long/compliant tubing): sluggish upstroke, absent dicrotic notch, artificially LOW systolic / HIGH diastolic pressure (MAP usually preserved); square-wave flush returns slowly with 0 oscillations.',
      'Underdamping / resonance (stiff/long tubing, hyperdynamic circulation, catheter whip in PA): artificially HIGH systolic overshoot spikes, low diastolic pressure; square-wave flush shows >2 ringing oscillations.',
    ],
    commonPitfalls: [
      'Accepting underdamped systolic overshoot in LV/Ao pullback, leading to erroneous aortic stenosis gradient calculation.',
      'Failing to aspirate micro-bubbles from stopcocks when an overdamped arterial trace masks severe systolic hypotension.',
    ],
    clinicalPearl: 'Always inspect mean arterial pressure (less affected by damping) and perform a fast-flush square-wave test whenever pulse pressure looks unexpectedly wide or narrow.',
  },
  {
    id: 'respiratory-timing',
    title: 'Respiratory Variation, End-Expiratory Reading, PPV & Obesity',
    category: 'Measurement Quality',
    keyPrinciples: [
      'Standard quiet spontaneous breathing: measure RA, PA, and PAWP at END-EXPIRATION (functional residual capacity, when pleural pressure is closest to 0 mmHg).',
      'Positive-pressure ventilation (PPV): inspiration INCREASES intrathoracic pressure (opposite to spontaneous breathing); still read at end-expiration (lowest pressure point on PPV), noting PEEP transmits partially to intracardiac chambers.',
      'Large respiratory pressure swings (COPD, severe obesity, heavy exercise): intrathoracic pressure remains elevated even at end-expiration; 2022 ESC/ERS & 2019 ERS Exercise guidelines recommend averaging across several complete respiratory cycles rather than applying a universal arbitrary subtraction factor.',
    ],
    commonPitfalls: [
      'Applying a universal fixed respiratory correction factor (e.g., always subtracting half of PEEP or subtracting 5 mmHg in obesity) — physiologically invalid because lung/chest-wall compliance varies.',
      'Measuring single-beat pressures during atrial fibrillation instead of averaging 5–10 consecutive beats.',
    ],
    clinicalPearl: 'In COPD, morbid obesity, or heavy exercise, end-expiratory PAWP can overestimate true transmural LV filling pressure by 5–10 mmHg; report both end-expiratory and respiratory-averaged values with respiratory context.',
  },
];

/* ============================================================================
 * RIGHT HEART CATHETERISATION & WEDGE VALIDATION MODULES
 * ========================================================================== */

export const RHC_AND_WEDGE_MODULES: HaemodynamicTeachingModule[] = [
  {
    id: 'rhc-indications-access',
    title: 'RHC Indications, Venous Access & Chamber Progression',
    category: 'Right Heart Catheterisation',
    keyPrinciples: [
      'Core indications: definitive PH diagnosis/classification (ESC/ERS Class I), unexplained dyspnoea/occult HFpEF (exercise RHC), advanced HF / transplant / LVAD candidacy, cardiogenic shock phenotyping, shunt quantification, and constrictive vs restrictive assessment.',
      'Preferred access: ultrasound-guided right internal jugular vein (straight trajectory into RA/RV/PA, early ambulation), antecubital/brachial vein (ideal for supine/upright exercise RHC), or femoral vein (fluoroscopy-assisted).',
      'Chamber progression: RA (mean 2–6 mmHg, a/c/v waves) → inflate balloon 1.5 mL → RV (20–25 / 2–6 mmHg, rapid systolic rise & diastolic drop) → PA (22/10 mmHg, dicrotic notch, step-up in diastolic pressure) → PAWP (8–12 mmHg, damped atrial a/v waves with phase lag).',
    ],
    commonPitfalls: [
      'Advancing catheter with deflated balloon (risk of RV perforation/arrhythmia) or pulling back through RV/tricuspid apparatus with balloon inflated (risk of tricuspid chordal injury).',
      'Prolonged balloon inflation in distal PA branch risking pulmonary infarction or catastrophic pulmonary artery rupture (especially in severe PH or anticoagulated elderly patients).',
    ],
    clinicalPearl: 'Major complication rate of RHC at experienced centres is ~1.1% (mortality ~0.055%); never leave the balloon wedged longer than necessary and never inflate beyond resistance.',
  },
  {
    id: 'wedge-validation-west-zones',
    title: 'PAWP Validation, West Lung Zones, Under-/Over-Wedging & LVEDP Distinction',
    category: 'Wedge Pressure Validation',
    keyPrinciples: [
      'Valid PAWP requires: (1) West Zone 3 catheter tip position (below LA level where Pa > Pv > PA, ensuring continuous blood column to LA), (2) clear atrial a and v waves lower than mPAP, (3) respiratory variation, and (4) optional wedge O2 saturation ≥90–95% (matching systemic SaO2) when uncertain.',
      'Under-wedging ("hybrid PA/PAWP trace"): incomplete arterial occlusion yields falsely HIGH PAWP approaching mPAP, misclassifying pre-capillary PH as post-capillary PH.',
      'Over-wedging: balloon herniation/vessel wall impingement causes continuous upward pressure drift with loss of phasic a/v waves (falsely high pressure and high rupture risk — immediately deflate!).',
      'PAWP vs LVEDP: mean PAWP reflects integrated left atrial pressure across the entire cardiac cycle (including tall v waves in MR or stiff LA), whereas LVEDP reflects end-diastolic LV pressure only. Do NOT blindly substitute LVEDP for PAWP in mitral stenosis, severe MR, or LA myopathy.',
    ],
    commonPitfalls: [
      'Using automated monitor mean PAWP without inspecting waveform quality or confirming absence of giant v waves / over-wedging.',
      'Assuming PAWP always equals LVEDP in pulmonary veno-occlusive disease (PVOD), cor triatriatum, or severe mitral stenosis (where PAWP >> LVEDP).',
    ],
    clinicalPearl: 'If PAWP reads >15 mmHg in a patient with suspected PAH, repeat in a different lobe and draw a wedge blood gas (O2 saturation ≥95% confirms true pulmonary capillary wedge position).',
  },
];

/* ============================================================================
 * MECHANICAL CIRCULATORY SUPPORT (MCS) PHYSIOLOGY MODULES
 * ========================================================================== */

export interface McsDevicePhysiologyCard {
  id: string;
  deviceName: string;
  mechanism: string;
  lvUnloadingEffect: string;
  afterloadAndPulsatility: string;
  haemodynamicMonitoringPitfalls: string[];
  criticalComplications: string[];
}

export const MCS_PHYSIOLOGY_MODULES: McsDevicePhysiologyCard[] = [
  {
    id: 'iabp',
    deviceName: 'Intra-Aortic Balloon Pump (IABP)',
    mechanism: 'Counterpulsation in descending thoracic aorta: diastolic inflation augments diastolic coronary perfusion; pre-systolic deflation lowers LV systolic afterload.',
    lvUnloadingEffect: 'Modest LV afterload reduction and ~0.5–1.0 L/min CO augmentation (requires native LV contractility and synchronised ECG/pressure trigger).',
    afterloadAndPulsatility: 'Preserves pulsatility; augmented diastolic peak often exceeds unassisted systolic peak on central aortic waveform.',
    haemodynamicMonitoringPitfalls: [
      'Standard Fick/thermodilution remain valid, but arterial waveform timing errors (early inflation / late deflation) severely worsen LV afterload.',
      'IABP-SHOCK II showed no 30-day mortality reduction in routine AMI-cardiogenic shock; still used in mechanical complications (VSR/acute MR) or select HF-CS phenotypes.',
    ],
    criticalComplications: ['Limb ischaemia', 'Thrombocytopenia/bleeding', 'Aortic dissection / renal/mesenteric malperfusion', 'Balloon rupture (helium embolism)'],
  },
  {
    id: 'microaxial-impella',
    deviceName: 'Microaxial Flow Pumps (e.g. Impella CP / 5.5)',
    mechanism: 'Transvalvular axial-flow pump aspirating blood from LV cavity and expelling continuously into ascending aorta across the aortic valve.',
    lvUnloadingEffect: 'Direct, potent LV volume and pressure unloading: shifts LV pressure-volume loop leftward/downward, dramatically lowering LVEDP, PAWP, and myocardial O2 demand.',
    afterloadAndPulsatility: 'Continuous flow diminishes native pulse pressure as pump speed increases; aortic valve may remain closed at high support levels.',
    haemodynamicMonitoringPitfalls: [
      'Total systemic flow = native LV ejection + pump flow; PA catheter thermodilution measures RV output (= total systemic flow in absence of shunts).',
      'Requires adequate RV preload/output — RV failure causes suction alarms and collapse of pump flow despite low PAWP.',
    ],
    criticalComplications: ['Haemolysis (free Hb/LDH)', 'Vascular bleeding/limb ischaemia (large-bore sheath)', 'Suction events from RV failure or hypovolaemia', 'Aortic valve injury / pump migration'],
  },
  {
    id: 'va-ecmo',
    deviceName: 'Veno-Arterial ECMO (VA-ECMO)',
    mechanism: 'Drains venous blood from RA/IVC through an oxygenator and returns pressurised oxygenated blood into the arterial tree (commonly retrograde via femoral artery).',
    lvUnloadingEffect: 'INCREASES LV afterload via retrograde aortic flow; without an LV venting strategy (e.g., IABP, Impella/ECPELLA, atrial septostomy), can cause severe LV distension, elevated PAWP, stasis, and pulmonary oedema.',
    afterloadAndPulsatility: 'Markedly reduced or flat arterial pulsatility (pulse pressure <10–15 mmHg signals poor/absent aortic valve opening and risk of LV/root thrombus).',
    haemodynamicMonitoringPitfalls: [
      'Thermodilution via PA catheter is INVALID on VA-ECMO (venous drainage cannula siphons cold saline bolus before it reaches PA!).',
      'Standard Fick is unreliable because venous return is split between native pulmonary circuit and ECMO oxygenator.',
      'Differential hypoxaemia (Harlequin / North-South syndrome): recovering LV ejects poorly oxygenated blood from diseased lungs into coronaries/right arm/brain while lower body receives well-oxygenated retrograde ECMO blood — monitor RIGHT RADIAL arterial blood gas!',
    ],
    criticalComplications: ['LV distension & pulmonary oedema', 'Differential hypoxaemia (Harlequin syndrome)', 'Limb ischaemia (distal perfusion cannula required)', 'Major bleeding / thrombosis (ECLS-SHOCK neutral mortality in routine AMI-CS)'],
  },
  {
    id: 'rv-mcs-and-lvad',
    deviceName: 'Temporary RV Support (Impella RP / ProtekDuo) & Durable Continuous-Flow LVAD',
    mechanism: 'Temporary RVAD bypasses failing RV (RA → PA); durable LVAD continuously unloads LV apex to ascending aorta.',
    lvUnloadingEffect: 'LVAD dramatically unloads LV and lowers PAWP, shifting interventricular septum leftward — which can paradoxically unmask or precipitate RV failure.',
    afterloadAndPulsatility: 'Continuous-flow LVAD produces minimal pulse pressure; Doppler opening pressure approximates MAP (target ~70–80 mmHg; avoid >90 mmHg hypertension that reduces pump flow and increases stroke/AI risk).',
    haemodynamicMonitoringPitfalls: [
      'Post-LVAD RV failure: characterised by rising RAP (>15 mmHg), low/normal PAWP, low PAPi (<1.85–2.0), and LVAD low-flow/suction alarms.',
      'Ramp RHC studies guide speed optimisation (targeting RAP <12 mmHg, PAWP <15 mmHg, CI >2.2 L/min/m²) without causing septal shift or suction.',
    ],
    criticalComplications: ['Early or late RV failure post-LVAD', 'De novo aortic insufficiency (recirculating loop)', 'GI bleeding (acquired vWF deficiency)', 'Pump thrombosis / stroke / driveline infection'],
  },
];

/* ============================================================================
 * WAVEFORM MORPHOLOGY & LEFT HEART CATHETERISATION TEACHING REFERENCE
 * ========================================================================== */

export const WAVEFORM_MORPHOLOGY_GUIDE = [
  {
    chamber: 'Right Atrium (RA)',
    normalRange: 'Mean 2–6 mmHg',
    components: 'a wave (atrial contraction), c wave (tricuspid bulging), x descent (atrial relaxation + annular descent), v wave (venous filling against closed TV), y descent (early diastolic RV filling).',
    pathologies: [
      'Prominent a wave: RV hypertrophy, pulmonary hypertension, tricuspid stenosis.',
      'Cannon a waves: AV dissociation / complete heart block (irregular) or AVNRT / junctional rhythm (regular).',
      'Absent a wave: atrial fibrillation.',
      'Giant c-v wave ("ventricularisation"): severe tricuspid regurgitation (blunted x descent, steep y descent).',
      'Steep x & y descents ("M/W") + Kussmaul sign: constrictive pericarditis (also RV infarction / severe TR).',
      'Attenuated/absent y descent with preserved x descent: cardiac tamponade.',
    ],
  },
  {
    chamber: 'Right Ventricle (RV)',
    normalRange: '18–25 / 2–6 mmHg (RVEDP)',
    components: 'Rapid systolic upstroke, early diastolic nadir near 0–2 mmHg, gradual end-diastolic rise with atrial kick.',
    pathologies: [
      'Elevated RVSP (>30 mmHg): pulmonary hypertension or pulmonic/infundibular stenosis (check RV–PA pullback gradient).',
      'Dip-and-plateau ("square-root" sign): constrictive pericarditis, restrictive cardiomyopathy, RV infarction (non-specific alone!).',
      'Elevated RVEDP >1/3 RVSP: classical (though non-specific) feature of constrictive physiology.',
    ],
  },
  {
    chamber: 'Pulmonary Artery (PA)',
    normalRange: '18–25 / 8–12 mmHg (mPAP 10–20 mmHg)',
    components: 'Systolic peak matching RVSP (absent PS), sharp dicrotic notch at pulmonic valve closure, diastolic runoff.',
    pathologies: [
      'mPAP >20 mmHg defines resting pulmonary hypertension (2022 ESC/ERS & 2024 WSPH).',
      'Wide PA pulse pressure & low PA compliance (<2 mL/mmHg) reflect stiff proximal pulmonary vasculature.',
      'PADP exceeds PAWP by >5 mmHg when PVR is elevated (pre-capillary or CpcPH), invalidating PADP as a PAWP surrogate.',
    ],
  },
  {
    chamber: 'Pulmonary Artery Wedge (PAWP)',
    normalRange: 'Mean 6–12 mmHg (≤15 mmHg normal boundary)',
    components: 'Damped LA waveform (a and v waves, x and y descents) phase-delayed ~50–100 ms after ECG/LV events.',
    pathologies: [
      'PAWP >15 mmHg at rest defines post-capillary PH (IpcPH if PVR ≤2 WU; CpcPH if PVR >2 WU).',
      'Giant v wave (>2× mean PAWP): severe MR (especially acute), VSD, stiff LA syndrome, severe volume overload.',
      'PAWP > LVEDP: mitral stenosis, pulmonary veno-occlusive disease (PVOD), pulmonary vein stenosis, or under-wedging.',
    ],
  },
  {
    chamber: 'Left Ventricle (LV) & Aorta (Ao)',
    normalRange: 'LV 100–130 / 6–12 mmHg; Ao 100–130 / 65–85 mmHg',
    components: 'Isovolumetric contraction → systolic ejection (LV≈Ao) → aortic dicrotic notch → isovolumetric relaxation → rapid filling → atrial kick (LVEDP).',
    pathologies: [
      'Fixed AS: sustained LV–Ao systolic gradient, pulsus parvus et tardus, elevated LVEDP; post-PVC Ao pulse pressure INCREASES.',
      'Dynamic HOCM: spike-and-dome Ao contour, post-PVC Brockenbrough–Braunwald–Morrow sign (Ao pulse pressure DECREASES as gradient surges).',
      'Severe AR: wide aortic pulse pressure, rapid diastolic runoff, steep LV diastolic pressure rise matching Ao diastolic pressure (diastasis).',
    ],
  },
];
