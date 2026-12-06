/**
 * Phase 5C: Cardiac CT Masterclass Curriculum Data, Physics/Acquisition Library,
 * 18-Segment SCCT Schematic Coronary Anatomy Model, CAD-RADS 2.0 Reference,
 * 35-Field Structured Reporting Schema, and 75-Question Blueprint
 */

import type {
  CadRadsCategory,
  CtAcquisitionModeCode,
  CtCurriculumCategory,
  CtDisplayWindowPreset,
  CtStructuredFieldKey,
  CtStructuredFieldStatus,
  StructuredCtInterpretation,
} from '../types/ct.ts';

export const PHASE_5C_ADDED_GUIDELINE_IDS = [
  'scct-acc-aha-2022-cadrads2',
  'scct-2021-ccta-performance',
  'scct-2021-plaque-cac-consensus',
  'scct-2019-tavi-ct-consensus',
  'scct-2018-radiation-optimization',
  'scct-2014-coronary-reporting',
  'eacvi-scct-2020-structural-ct',
  'acr-2024-contrast-media-safety',
] as const;

export const PHASE_5C_ADDED_STUDY_IDS = [
  'study-scot-heart-5yr',
  'study-promise-2015',
  'study-discharge-2022',
  'study-romicat-ii-2012',
  'study-platform-2015',
  'study-nxt-2014',
  'study-advance-registry-2019',
  'study-conserve-2019',
  'study-crescent-2016',
  'study-mesa-cac-2008',
] as const;

export interface CtAcquisitionProtocolGuide {
  code: CtAcquisitionModeCode;
  name: string;
  ecgGating: string;
  typicalDoseMsv: string;
  heartRateRequirement: string;
  primaryClinicalUse: string;
  keyLimitation: string;
}

export const CT_ACQUISITION_PROTOCOLS: CtAcquisitionProtocolGuide[] = [
  {
    code: 'PROSPECTIVE_ECG_AXIAL',
    name: 'Prospective ECG-Triggered Axial (Step-and-Shoot)',
    ecgGating: 'X-ray tube on only during targeted mid-diastolic (70–80%) or end-systolic window',
    typicalDoseMsv: '1.0 – 4.0 mSv',
    heartRateRequirement: 'Regular sinus rhythm, ideally <60–65 bpm',
    primaryClinicalUse: 'Workhorse low-dose diagnostic coronary CTA in stable chest pain.',
    keyLimitation: 'Limited multiphase functional review unless padding is added; vulnerable to ectopic beats or irregular AF.',
  },
  {
    code: 'RETROSPECTIVE_ECG_HELICAL',
    name: 'Retrospective ECG-Gated Helical (with Tube Current Modulation)',
    ecgGating: 'Continuous helical irradiation across full R-R cycle with ECG-pulsed mA modulation',
    typicalDoseMsv: '6.0 – 14.0 mSv (higher without mA modulation)',
    heartRateRequirement: 'Handles higher/variable HR, AF, and ectopy via ECG editing',
    primaryClinicalUse: 'Full cardiac-cycle 4D valve/prosthetic leaflet motion, LV/RV function, or unstable heart rhythm when prospective gating would fail.',
    keyLimitation: 'Significantly higher radiation dose than prospective axial or high-pitch helical scans.',
  },
  {
    code: 'HIGH_PITCH_DUAL_SOURCE',
    name: 'Prospective High-Pitch Helical (Dual-Source "Flash")',
    ecgGating: 'Single-heartbeat systolic/diastolic sweep at pitch >3.0 using dual X-ray tubes',
    typicalDoseMsv: '0.5 – 1.5 mSv',
    heartRateRequirement: 'Strictly regular low heart rate (<60 bpm)',
    primaryClinicalUse: 'Ultra-low-dose coronary CTA, aortic root/thoracic aorta evaluation, and younger patients.',
    keyLimitation: 'Requires dual-source CT hardware and steady low HR; single phase only (no ECG editing).',
  },
  {
    code: 'NON_CONTRAST_CAC',
    name: 'Non-Contrast ECG-Triggered Coronary Calcium Scan',
    ecgGating: 'Prospective axial at 75% R-R, 120 kVp, 3.0 mm non-overlapping slices',
    typicalDoseMsv: '0.5 – 1.5 mSv',
    heartRateRequirement: 'No contrast or beta-blocker strictly mandatory if HR reasonable (<75 bpm)',
    primaryClinicalUse: 'Standardised Agatston CAC quantification for primary ASCVD risk stratification and aortic valve calcium scoring.',
    keyLimitation: '120 kVp and 3.0 mm slice thickness are mandatory for valid Agatston thresholds; misses non-calcified plaque.',
  },
  {
    code: 'TAVI_STRUCTURAL_MULTIPHASIC',
    name: 'TAVI / Structural Multiphasic Root + Non-Gated Iliofemoral CTA',
    ecgGating: 'ECG-gated cardiac root capturing mid-systole (30–40% R-R) followed by high-pitch aorto-iliofemoral run',
    typicalDoseMsv: '6.0 – 12.0 mSv (full root-to-femoral coverage)',
    heartRateRequirement: 'Avoid beta-blockers/GTN in severe symptomatic aortic stenosis',
    primaryClinicalUse: 'Pre-procedural TAVI annular sizing, coronary ostial height/SoV clearance, fluoroscopic coplanar angle, and transfemoral SFAR planning.',
    keyLimitation: 'Diastolic-only annulus measurements underestimate area/perimeter and risk prosthesis undersizing.',
  },
  {
    code: 'VENOUS_LAA_DELAYED',
    name: 'Dual-Phase Arterial + 60–90 s Delayed Venous LAA Scan',
    ecgGating: 'Standard arterial coronary/LA phase plus 60–90 s delayed venous acquisition',
    typicalDoseMsv: '2.0 – 5.0 mSv total',
    heartRateRequirement: 'Compatible with atrial fibrillation using systolic/retrospective gating',
    primaryClinicalUse: 'Distinguishing true left atrial appendage (LAA) thrombus from slow-flow circulatory stasis prior to cardioversion or AF ablation.',
    keyLimitation: 'Early arterial-phase filling defects alone have high false-positive rates for thrombus without delayed-phase confirmation.',
  },
  {
    code: 'PHOTON_COUNTING_CT',
    name: 'Photon-Counting Detector CT (PCD-CT) Ultra-High Resolution',
    ecgGating: 'Prospective ECG-triggered ultra-high-resolution (0.2 mm) spectral acquisition',
    typicalDoseMsv: '1.0 – 4.0 mSv',
    heartRateRequirement: 'Similar to dual-source energy-integrating CT',
    primaryClinicalUse: 'Dramatically reduces calcium blooming and metallic stent strut artefacts; enables virtual non-calcium (PureLumen) and spectral tissue mapping.',
    keyLimitation: 'Limited global hardware availability; requires dedicated UHR reconstruction kernels and specialist validation.',
  },
];

export interface CtWindowPresetSpec {
  id: CtDisplayWindowPreset;
  label: string;
  typicalWidthHu: number;
  typicalLevelHu: number;
  displayFilterCss: string;
  clinicalPurpose: string;
}

export const CT_DISPLAY_WINDOW_PRESETS: CtWindowPresetSpec[] = [
  {
    id: 'coronary_cta',
    label: 'Coronary CTA (W800 / L200)',
    typicalWidthHu: 800,
    typicalLevelHu: 200,
    displayFilterCss: 'contrast(1.12) brightness(1.02)',
    clinicalPurpose: 'Balances bright iodinated lumen (350–500 HU) against adjacent non-calcified plaque and myocardium.',
  },
  {
    id: 'calcium_bone',
    label: 'Calcium / Stent (W1500 / L400)',
    typicalWidthHu: 1500,
    typicalLevelHu: 400,
    displayFilterCss: 'contrast(1.32) brightness(0.92)',
    clinicalPurpose: 'Widens window to reduce visual calcium blooming and improve assessment of calcified plaques and metallic stents.',
  },
  {
    id: 'soft_tissue',
    label: 'Soft Tissue / Pericardium (W400 / L40)',
    typicalWidthHu: 400,
    typicalLevelHu: 40,
    displayFilterCss: 'contrast(1.04) brightness(1.08)',
    clinicalPurpose: 'Highlights low-attenuation pericardial effusions, myocardial perfusion defects, LAA thrombus, and mediastinal soft tissue.',
  },
  {
    id: 'lung_mediastinum',
    label: 'Lung / Extracardiac (W1500 / L-600)',
    typicalWidthHu: 1500,
    typicalLevelHu: -600,
    displayFilterCss: 'contrast(0.92) brightness(1.18)',
    clinicalPurpose: 'Screens included pulmonary parenchyma for nodules, consolidation, emphysema, or pleural effusion.',
  },
];

export interface CtArtefactGuide {
  id: string;
  name: string;
  mechanism: string;
  visualAppearance: string;
  clinicalMitigation: string;
}

export const CT_ARTEFACT_LIBRARY: CtArtefactGuide[] = [
  {
    id: 'calcium-blooming',
    name: 'Calcium Blooming & Partial Volume Artefact',
    mechanism: 'High-density hydroxyapatite (>400–1000 HU) exceeds finite detector spatial resolution, smearing brightness into adjacent lumen voxels.',
    visualAppearance: 'Calcified plaque appears artificially larger, causing systematic overestimation of luminal % diameter stenosis.',
    clinicalMitigation: 'Widen window/level (e.g. W1500/L400), apply sharper reconstruction kernels, correlate with CT-FFR/functional testing, or utilise photon-counting CT.',
  },
  {
    id: 'motion-blurring',
    name: 'Cardiac Motion Blurring (especially Mid-RCA)',
    mechanism: 'Rapid translational velocity of the right coronary artery exceeds temporal resolution at elevated heart rates (>65–70 bpm).',
    visualAppearance: 'Double-contour "seagull" or blurred crescentic vessel margins mimicking eccentric non-calcified plaque or stenosis.',
    clinicalMitigation: 'Target HR <60 bpm with beta-blockers/ivabradine, reconstruct alternative systolic (35–45%) phase, or use dual-source CT.',
  },
  {
    id: 'step-misregistration',
    name: 'Step / Slab Misregistration ("Stair-Step") Artefact',
    mechanism: 'Heart rate variability, premature ventricular/atrial complexes, or breathing movement between consecutive prospective axial detector slabs.',
    visualAppearance: 'Abrupt horizontal offset of coronary vessels, sternum, and ascending aorta on coronal/sagittal MPR and 3D VR reconstructions.',
    clinicalMitigation: 'Verify ECG gating trace, review axial source slices to distinguish slab discontinuity from true dissection/occlusion, apply ECG editing on retrospective scans.',
  },
  {
    id: 'beam-hardening',
    name: 'Beam-Hardening & Metallic Streak Artefact',
    mechanism: 'Preferential absorption of lower-energy X-ray photons by dense contrast in SVC/RA, metallic stents, pacemaker leads, or prosthetic valves.',
    visualAppearance: 'Dark hypodense bands (mimicking myocardial perfusion defects or dissection flaps) paired with bright starburst streaks.',
    clinicalMitigation: 'Use saline chaser flush to clear SVC/RA contrast, iterative metal artefact reduction (MAR), higher kVp, or virtual monoenergetic reconstructions.',
  },
  {
    id: 'respiratory-motion',
    name: 'Respiratory Motion & Diaphragmatic Drift Artefact',
    mechanism: 'Failure to maintain a stable inspiratory breath-hold during scan acquisition causes craniocaudal cardiac displacement across consecutive heartbeats.',
    visualAppearance: 'Blurry or duplicated cardiac borders, discontinuous chest wall/sternal contour on sagittal MPR, and false coronary discontinuity or pseudo-stenosis.',
    clinicalMitigation: 'Coach calm end-inspiratory breath-hold (avoiding Valsalva manoeuvre that reduces venous return), minimise scan duration with wide-detector/high-pitch modes, and inspect lung-wall alignment on sagittal MPR.',
  },
  {
    id: 'photon-starvation',
    name: 'Photon Starvation & Quantum Mottle Noise',
    mechanism: 'Excessive X-ray attenuation in patients with high BMI (>35 kg/m²) or arms positioned down reduces detector photon flux.',
    visualAppearance: 'Coarse salt-and-pepper graininess and horizontal dark streaks across mediastinum that degrade low-contrast non-calcified plaque and lumen edge delineation.',
    clinicalMitigation: 'Elevate arms above head, increase tube potential (120–140 kVp) and tube current (mA) appropriately, apply iterative/deep-learning reconstruction, and use slightly thicker (0.75–1.0 mm) viewing slabs.',
  },
];

/* ============================================================================
 * 18-SEGMENT SCCT CORONARY ARTERY ANATOMY MODEL (SCCT 2014)
 * ========================================================================== */

export interface ScctCoronarySegmentSpec {
  segmentNumber: number;
  code: string;
  name: string;
  vessel: 'LM' | 'LAD' | 'LCx' | 'RCA' | 'Ramus';
  anatomicalLandmarks: string;
  clinicalSignificance: string;
  svgX: number;
  svgY: number;
}

export const SCCT_18_CORONARY_SEGMENTS: ScctCoronarySegmentSpec[] = [
  { segmentNumber: 1, code: 'pRCA', name: 'Proximal RCA', vessel: 'RCA', anatomicalLandmarks: 'Ostium from right sinus of Valsalva to one-half distance to acute margin', clinicalSignificance: 'High-risk proximal territory; frequent site of anomalous origin evaluation.', svgX: 112, svgY: 112 },
  { segmentNumber: 2, code: 'mRCA', name: 'Mid RCA', vessel: 'RCA', anatomicalLandmarks: 'End of proximal RCA to acute margin of right ventricle', clinicalSignificance: 'Highest translational velocity; most susceptible to cardiac motion blurring.', svgX: 82, svgY: 175 },
  { segmentNumber: 3, code: 'dRCA', name: 'Distal RCA', vessel: 'RCA', anatomicalLandmarks: 'Acute margin along inferior AV groove to origin of PDA', clinicalSignificance: 'Supplies inferior RV and crux of heart in right-dominant circulation (~85%).', svgX: 105, svgY: 242 },
  { segmentNumber: 4, code: 'R-PDA', name: 'Right Posterior Descending Artery', vessel: 'RCA', anatomicalLandmarks: 'Runs in posterior interventricular groove toward apex', clinicalSignificance: 'Defines right dominance when arising from RCA; supplies inferior septum/wall.', svgX: 168, svgY: 278 },
  { segmentNumber: 5, code: 'LM', name: 'Left Main Coronary Artery', vessel: 'LM', anatomicalLandmarks: 'Ostium from left sinus of Valsalva to bifurcation into LAD and LCx', clinicalSignificance: 'Stenosis ≥50% immediately upgrades study to CAD-RADS 4B (high-risk anatomy).', svgX: 215, svgY: 96 },
  { segmentNumber: 6, code: 'pLAD', name: 'Proximal LAD', vessel: 'LAD', anatomicalLandmarks: 'LM bifurcation to first major septal or first diagonal (D1) branch', clinicalSignificance: 'Supplies largest myocardial territory (anterior wall, anteroseptum, apex); frequent HRP site.', svgX: 254, svgY: 132 },
  { segmentNumber: 7, code: 'mLAD', name: 'Mid LAD', vessel: 'LAD', anatomicalLandmarks: 'From first diagonal (D1) to halfway to apex (near D2)', clinicalSignificance: 'Most common site of intramyocardial bridging in anterior interventricular sulcus.', svgX: 266, svgY: 196 },
  { segmentNumber: 8, code: 'dLAD', name: 'Distal LAD', vessel: 'LAD', anatomicalLandmarks: 'Distal anterior interventricular groove wrapping around cardiac apex', clinicalSignificance: 'Assess apical wrap length and tapering calibre when evaluating CT-FFR.', svgX: 260, svgY: 268 },
  { segmentNumber: 9, code: 'D1', name: 'First Diagonal Branch', vessel: 'LAD', anatomicalLandmarks: 'First major epicardial branch from LAD coursing over anterolateral LV wall', clinicalSignificance: 'Major bifurcation branch; report ostial involvement and vessel calibre (≥1.5 mm).', svgX: 306, svgY: 168 },
  { segmentNumber: 10, code: 'D2', name: 'Second Diagonal Branch', vessel: 'LAD', anatomicalLandmarks: 'Second diagonal branch supplying mid-apical anterolateral wall', clinicalSignificance: 'Included in CAD-RADS assessment when reference lumen diameter ≥1.5 mm.', svgX: 302, svgY: 224 },
  { segmentNumber: 11, code: 'pLCx', name: 'Proximal LCx', vessel: 'LCx', anatomicalLandmarks: 'LM bifurcation coursing in left AV groove to origin of first obtuse marginal (OM1)', clinicalSignificance: 'Courses adjacent to left atrial appendage and coronary sinus.', svgX: 278, svgY: 104 },
  { segmentNumber: 12, code: 'OM1', name: 'First Obtuse Marginal Branch', vessel: 'LCx', anatomicalLandmarks: 'First major branch from LCx supplying basal-mid lateral LV wall', clinicalSignificance: 'Primary lateral wall supply; frequently larger than distal AV-groove LCx.', svgX: 344, svgY: 148 },
  { segmentNumber: 13, code: 'm/dLCx', name: 'Mid & Distal LCx', vessel: 'LCx', anatomicalLandmarks: 'AV groove distal to OM1 toward crux', clinicalSignificance: 'Gives rise to L-PDA in left-dominant circulation (~8–10%).', svgX: 332, svgY: 198 },
  { segmentNumber: 14, code: 'OM2', name: 'Second Obtuse Marginal Branch', vessel: 'LCx', anatomicalLandmarks: 'Second major lateral branch supplying inferolateral LV wall', clinicalSignificance: 'Correlate with lateral wall myocardial thinning or perfusion defects.', svgX: 350, svgY: 238 },
  { segmentNumber: 15, code: 'L-PDA', name: 'Left Posterior Descending Artery', vessel: 'LCx', anatomicalLandmarks: 'Originates from distal LCx in left-dominant circulation', clinicalSignificance: 'Present in ~8–10% (left dominance); marks posterior interventricular territory.', svgX: 288, svgY: 284 },
  { segmentNumber: 16, code: 'R-PLV', name: 'Right Posterolateral Branch', vessel: 'RCA', anatomicalLandmarks: 'Distal RCA branch continuing past crux to inferolateral LV wall', clinicalSignificance: 'Part of right-dominant posterior circulation.', svgX: 128, svgY: 286 },
  { segmentNumber: 17, code: 'RI', name: 'Ramus Intermedius', vessel: 'Ramus', anatomicalLandmarks: 'Trifurcation branch arising directly between LAD and LCx from distal LM (~15–20% of patients)', clinicalSignificance: 'Supplies high anterolateral territory; avoid mislabelling as D1 or OM1.', svgX: 294, svgY: 128 },
  { segmentNumber: 18, code: 'L-PLV', name: 'Left Posterolateral Branch', vessel: 'LCx', anatomicalLandmarks: 'Posterolateral branch arising from distal LCx in left-dominant/co-dominant hearts', clinicalSignificance: 'Supplies posterolateral LV wall in left or co-dominant anatomy.', svgX: 324, svgY: 274 },
];

export interface CoronaryAnomalyReference {
  id: string;
  name: string;
  courseType: string;
  riskLevel: 'High-risk (Malignant)' | 'Moderate / Context-dependent' | 'Generally Benign';
  highRiskCtFeatures: string;
  clinicalAction: string;
}

export const CORONARY_ANOMALIES_REFERENCE: CoronaryAnomalyReference[] = [
  {
    id: 'aaoca-interarterial-lm',
    name: 'Anomalous Left Coronary Artery from Right Sinus (AAOLCA) — Interarterial Course',
    courseType: 'Passes between ascending aorta and pulmonary artery (often with intramural segment)',
    riskLevel: 'High-risk (Malignant)',
    highRiskCtFeatures: 'Slit-like ostium, acute take-off angle (<45°), proximal intramural course within aortic wall, elliptical vessel compression.',
    clinicalAction: 'Associated with exercise-induced SCD in young athletes; surgical unroofing/reimplantation is strongly considered even in asymptomatic AAOLCA (ACC/AHA ACHD guidelines).',
  },
  {
    id: 'aaoca-interarterial-rca',
    name: 'Anomalous RCA from Left Sinus (AAORCA) — Interarterial Course',
    courseType: 'Passes between aorta and pulmonary trunk',
    riskLevel: 'Moderate / Context-dependent',
    highRiskCtFeatures: 'High take-off above sinotubular junction, slit-like orifice, intramural tunnel length.',
    clinicalAction: 'Management guided by ischaemic symptoms, inducible ischaemia testing, and high-risk anatomical features on CCTA.',
  },
  {
    id: 'aaoca-retroaortic',
    name: 'Retroaortic Anomalous LCx (from Right Sinus or pRCA)',
    courseType: 'Passes posterior to ascending aorta in transverse sinus',
    riskLevel: 'Generally Benign',
    highRiskCtFeatures: 'Typically round ostium without interarterial compression; crucial to recognise prior to aortic valve surgery/TAVI to avoid iatrogenic injury.',
    clinicalAction: 'Generally benign variant; document clearly for structural/surgical teams.',
  },
  {
    id: 'alcapa',
    name: 'ALCAPA (Bland-White-Garland Syndrome)',
    courseType: 'Left coronary artery arises anomalously from main pulmonary artery',
    riskLevel: 'High-risk (Malignant)',
    highRiskCtFeatures: 'Markedly dilated tortuous RCA, extensive intercoronary septal collaterals, retrograde filling of LCA into pulmonary artery ("coronary steal").',
    clinicalAction: 'Indication for surgical repair to restore dual-coronary aortic perfusion regardless of symptoms.',
  },
  {
    id: 'myocardial-bridging',
    name: 'Intramyocardial Bridging (Typically Mid-LAD)',
    courseType: 'Epicardial coronary segment dives into LV myocardium (usually superficial <2 mm or deep ≥2 mm)',
    riskLevel: 'Moderate / Context-dependent',
    highRiskCtFeatures: 'Measure tunnelled segment depth and length; look for proximal atherosclerosis immediately upstream of the bridge and systolic compression if multiphasic images exist.',
    clinicalAction: 'Often an incidental benign finding; avoid mistaking bridge compression for fixed atherosclerotic stenosis.',
  },
];

/* ============================================================================
 * CAD-RADS 2.0 QUICK REFERENCE MATRIX
 * ========================================================================== */

export interface CadRadsReferenceRow {
  category: CadRadsCategory;
  stenosisRange: string;
  interpretation: string;
  typicalNextStep: string;
}

export const CAD_RADS_2_REFERENCE_TABLE: CadRadsReferenceRow[] = [
  { category: '0', stenosisRange: '0% (No plaque)', interpretation: 'Documented absence of CAD', typicalNextStep: 'Reassurance; investigate non-atherosclerotic causes of chest pain.' },
  { category: '1', stenosisRange: '1%–24%', interpretation: 'Minimal non-obstructive CAD (or plaque with positive remodelling)', typicalNextStep: 'Preventive therapy scaled to plaque burden (P1–P4) & HRP.' },
  { category: '2', stenosisRange: '25%–49%', interpretation: 'Mild non-obstructive CAD', typicalNextStep: 'Preventive therapy & risk-factor modification; consider HRP status.' },
  { category: '3', stenosisRange: '50%–69%', interpretation: 'Moderate coronary stenosis', typicalNextStep: 'Consider functional assessment (CT-FFR, stress CMR/echo/nuclear) + GDMT.' },
  { category: '4A', stenosisRange: '70%–99% (1–2 vessels)', interpretation: 'Severe obstructive CAD (non-LM, non-3VD)', typicalNextStep: 'Consider ICA or functional assessment + intensive GDMT.' },
  { category: '4B', stenosisRange: 'LM ≥50% OR 3-vessel ≥70%', interpretation: 'High-risk obstructive CAD', typicalNextStep: 'ICA recommended + Heart Team revascularisation discussion + intensive GDMT.' },
  { category: '5', stenosisRange: '100%', interpretation: 'Total or subtotal coronary occlusion', typicalNextStep: 'Consider ICA and/or viability/ischaemia assessment + intensive GDMT.' },
  { category: 'N', stenosisRange: 'Non-diagnostic', interpretation: 'Obstructive CAD cannot be excluded', typicalNextStep: 'Additional or alternative cardiac testing required.' },
];

/* ============================================================================
 * 35-FIELD STRUCTURED CARDIAC CT INTERPRETATION SCHEMA
 * ========================================================================== */

export const CT_STRUCTURED_FIELD_STATUSES: CtStructuredFieldStatus[] = [
  'Normal',
  'Abnormal',
  'Uncertain',
  'Not assessed',
  'Not assessable',
  'Acquisition unavailable',
  'Additional imaging required',
];

export interface CtStructuredFieldDefinition {
  key: CtStructuredFieldKey;
  section:
    | '1. Study Quality, Acquisition & Safety'
    | '2. Coronary Calcium & Dominance'
    | '3. Coronary Arteries & Plaque (SCCT 18-Segment)'
    | '4. Stents, Grafts, Physiology & CAD-RADS 2.0'
    | '5. Structural, Valvular, Aortic & Extracardiac';
  label: string;
  guidance: string;
}

export const CT_STRUCTURED_INTERPRETATION_FIELDS: CtStructuredFieldDefinition[] = [
  // Section 1 (6)
  { key: 'clinicalIndication', section: '1. Study Quality, Acquisition & Safety', label: '1. Clinical Indication & Pretest Context', guidance: 'Document acute vs stable chest pain, TAVI planning, congenital/anomaly, or LAA assessment.' },
  { key: 'acquisitionProtocolAndGating', section: '1. Study Quality, Acquisition & Safety', label: '2. Acquisition Protocol & ECG Gating Mode', guidance: 'Prospective axial, retrospective helical, high-pitch dual-source, non-contrast CAC, or multiphasic TAVI.' },
  { key: 'heartRateAndPremedication', section: '1. Study Quality, Acquisition & Safety', label: '3. Heart Rate, Rhythm & Premedication', guidance: 'Record scan HR/rhythm and beta-blocker / sublingual GTN administration or contraindications.' },
  { key: 'contrastProtocolAndOpacification', section: '1. Study Quality, Acquisition & Safety', label: '4. Contrast Protocol & Coronary Opacification', guidance: 'Iodinated contrast volume, flow rate, IDR, and diagnostic aortic/coronary opacification (>300–350 HU).' },
  { key: 'radiationDoseDlpEffectiveDose', section: '1. Study Quality, Acquisition & Safety', label: '5. Radiation Dose (DLP & Estimated Effective Dose)', guidance: 'Record total DLP (mGy·cm) and estimated effective dose using explicit k-factor.' },
  { key: 'overallImageQualityAndArtefacts', section: '1. Study Quality, Acquisition & Safety', label: '6. Overall Image Quality & Artefacts', guidance: 'Identify motion blurring, stair-step misregistration, calcium blooming, or beam-hardening; note if CAD-RADS N applies.' },
  // Section 2 (4)
  { key: 'coronaryCalciumAgatstonTotal', section: '2. Coronary Calcium & Dominance', label: '7. Total Agatston CAC Score', guidance: 'Report only from calibrated 120 kVp / 3.0 mm non-contrast CT; otherwise mark Acquisition unavailable.' },
  { key: 'coronaryCalciumVesselBreakdown', section: '2. Coronary Calcium & Dominance', label: '8. Vessel-Level Calcium Distribution', guidance: 'Breakdown across LM, LAD, LCx, and RCA plus age/sex MESA percentile if available.' },
  { key: 'coronaryDominance', section: '2. Coronary Calcium & Dominance', label: '9. Coronary Artery Dominance', guidance: 'Right-dominant (~85%), left-dominant (~8–10%), or co-dominant (~5–7%) based on PDA/PLV origin.' },
  { key: 'coronaryOriginAndAnomalies', section: '2. Coronary Calcium & Dominance', label: '10. Coronary Ostial Origins & Anomalies', guidance: 'Confirm normal left/right sinus origins; detail any anomalous origin, interarterial/intramural course, or fistula.' },
  // Section 3 (10)
  { key: 'leftMainArtery', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '11. Left Main Coronary Artery (Seg 5)', guidance: 'Report luminal narrowing (≥50% triggers CAD-RADS 4B), bifurcation anatomy, and trifurcation if present.' },
  { key: 'proximalLad', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '12. Proximal LAD (Seg 6)', guidance: 'Report % stenosis tier, plaque morphology, and proximity to D1/S1.' },
  { key: 'midDistalLadAndDiagonals', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '13. Mid/Distal LAD & Diagonals (Seg 7–10)', guidance: 'Note stenosis severity, D1/D2 ostial disease, and any intramyocardial bridge depth/length.' },
  { key: 'proximalLcxAndRamus', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '14. Proximal LCx & Ramus Intermedius (Seg 11, 17)', guidance: 'Evaluate proximal AV-groove LCx and ramus intermedius if present.' },
  { key: 'distalLcxAndObtuseMarginals', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '15. Mid/Distal LCx, OMs & L-PDA/PLV (Seg 12–15, 18)', guidance: 'Detail OM1/OM2 and left-dominant posterior branches.' },
  { key: 'proximalRca', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '16. Proximal RCA (Seg 1)', guidance: 'Assess ostial/proximal disease and absence of motion artefact.' },
  { key: 'midDistalRcaAndPdaPlv', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '17. Mid/Distal RCA, R-PDA & R-PLV (Seg 2–4, 16)', guidance: 'Check mid-RCA motion sensitivity, crux bifurcation, and distal inferior branches.' },
  { key: 'plaqueCompositionAndCalcification', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '18. Plaque Composition (Non-Calcified / Mixed / Calcified)', guidance: 'Describe predominant plaque type qualitatively (or HU only on calibrated scans).' },
  { key: 'highRiskPlaqueFeatures', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '19. High-Risk Plaque (HRP) Features', guidance: 'Assess positive remodelling, low-attenuation plaque, spotty calcification, and napkin-ring sign (≥2 → /HRP).' },
  { key: 'overallPlaqueBurdenPGrade', section: '3. Coronary Arteries & Plaque (SCCT 18-Segment)', label: '20. Overall Plaque Burden (P0–P4 / SIS / SSS)', guidance: 'Assign CAD-RADS 2.0 plaque burden grade (P0–P4) from CAC, SIS, or visual estimation.' },
  // Section 4 (4)
  { key: 'stentPatencyAndInStentRestenosis', section: '4. Stents, Grafts, Physiology & CAD-RADS 2.0', label: '21. Coronary Stents & In-Stent Patency (Modifier S)', guidance: 'Note stent location, luminal assessability (<3 mm stents often limited by blooming), or restenosis.' },
  { key: 'bypassGraftPatencyAndTouchdowns', section: '4. Stents, Grafts, Physiology & CAD-RADS 2.0', label: '22. Bypass Grafts & Anastomoses (Modifier G)', guidance: 'Assess LIMA/RIMA/SVG proximal/distal touchdowns, native runoff, and retrosternal proximity.' },
  { key: 'ctFfrOrPerfusionIschaemia', section: '4. Stents, Grafts, Physiology & CAD-RADS 2.0', label: '23. CT-FFR / CT Perfusion Ischaemia (Modifier I)', guidance: 'Document lesion-specific CT-FFR 2 cm distal to stenosis (I+, I-, I±) or mark Acquisition unavailable.' },
  { key: 'cadRads2CompositeCategory', section: '4. Stents, Grafts, Physiology & CAD-RADS 2.0', label: '24. Composite CAD-RADS 2.0 Score', guidance: 'Record formatted CAD-RADS 2.0 score (e.g. CAD-RADS 3/P2/HRP/I+).' },
  // Section 5 (11)
  { key: 'aorticValveMorphologyAndCalcium', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '25. Aortic Valve Morphology & Leaflet Calcification', guidance: 'Tricuspid vs bicuspid (Sievers type), raphe calcification, and qualitative/quantitative calcium load.' },
  { key: 'aorticAnnulusAndRootDimensions', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '26. Aortic Annulus, LVOT & STJ Dimensions', guidance: 'Report systolic annulus area/perimeter only on calibrated multiphasic CT; note LVOT calcium.' },
  { key: 'coronaryOstialHeightsAndSov', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '27. Coronary Ostial Heights & Sinus of Valsalva', guidance: 'Critical for TAVI planning (flag coronary height <10–12 mm or narrow SoV <30 mm).' },
  { key: 'mitralTricuspidValves', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '28. Mitral & Tricuspid Valves / MAC', guidance: 'Note mitral annular calcification (MAC), prosthetic valves, or leaflet thickening/HALT.' },
  { key: 'lvRvSizeWallAndFunction', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '29. LV/RV Chamber Size, Wall Thickness & Myocardium', guidance: 'Note chamber dilatation, hypertrophy, apical aneurysm, myocardial thinning/lipomatous metaplasia.' },
  { key: 'atriaAndLeftAtrialAppendage', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '30. Atria & Left Atrial Appendage (LAA)', guidance: 'Distinguish LAA thrombus vs slow-flow stasis (requires delayed venous phase for confirmation).' },
  { key: 'pulmonaryVeinsAndSepta', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '31. Pulmonary Veins, Interatrial & Ventricular Septa', guidance: 'Document pulmonary venous drainage variants, ASD/VSD, or PFO if visible.' },
  { key: 'thoracicAortaAndGreatVessels', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '32. Thoracic Aorta, Pulmonary Artery & Great Vessels', guidance: 'Screen for aortic dilatation/aneurysm, dissection flap, IMH, PAU, or pulmonary embolism.' },
  { key: 'pericardiumAndEffusion', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '33. Pericardium (Thickening, Calcification, Effusion)', guidance: 'Note pericardial effusion attenuation, calcific plaques, or constrictive features.' },
  { key: 'extracardiacThoracicFindings', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '34. Extracardiac Thoracic & Upper Abdominal Findings', guidance: 'Evaluate lungs, pleura, mediastinal lymph nodes, oesophagus, chest wall, and included liver/spine.' },
  { key: 'clinicalImpressionAndCadRadsManagement', section: '5. Structural, Valvular, Aortic & Extracardiac', label: '35. Clinical Impression & CAD-RADS 2.0 Management Summary', guidance: 'Synthesise primary CT diagnosis, differential, and guideline-concordant next diagnostic/preventive steps.' },
];

export function createEmptyStructuredCtInterpretation(): StructuredCtInterpretation {
  const result = {} as StructuredCtInterpretation;
  for (const field of CT_STRUCTURED_INTERPRETATION_FIELDS) {
    result[field.key] = {
      status: 'Not assessed',
      notes: '',
    };
  }
  return result;
}

/* ============================================================================
 * 75-QUESTION CARDIAC CT CURRICULUM BLUEPRINT (30-QUESTION PILOT IMPLEMENTED)
 * ========================================================================== */

export interface CtCurriculumBlueprintRow {
  category: CtCurriculumCategory;
  targetQuestions: number;
  pilotAuthoredQuestions: number;
  primaryDomains: string;
}

export const CT_75_QUESTION_BLUEPRINT: CtCurriculumBlueprintRow[] = [
  {
    category: 'CT physics, acquisition, gating and artefacts',
    targetQuestions: 9,
    pilotAuthoredQuestions: 3,
    primaryDomains: 'Imaging/Artefact Recognition + Guideline Reasoning',
  },
  {
    category: 'Coronary anatomy, 18-segment model and anomalies',
    targetQuestions: 10,
    pilotAuthoredQuestions: 4,
    primaryDomains: 'Authentic Clinical CT Recognition + Guideline Reasoning',
  },
  {
    category: 'Coronary artery calcium (Agatston) scoring',
    targetQuestions: 9,
    pilotAuthoredQuestions: 4,
    primaryDomains: 'Constructed Agatston Calculation + Authentic CT + Primary Prevention',
  },
  {
    category: 'CAD-RADS 2.0 classification and plaque burden',
    targetQuestions: 12,
    pilotAuthoredQuestions: 5,
    primaryDomains: 'Constructed CAD-RADS 2.0 Classification + Authentic CT + Management',
  },
  {
    category: 'Coronary plaque characterisation and HRP',
    targetQuestions: 9,
    pilotAuthoredQuestions: 3,
    primaryDomains: 'Constructed Plaque/RI/HRP + Authentic CT Recognition',
  },
  {
    category: 'CT-FFR and functional CAD correlation',
    targetQuestions: 8,
    pilotAuthoredQuestions: 3,
    primaryDomains: 'Constructed CT-FFR + NXT/PLATFORM/ADVANCE Reasoning',
  },
  {
    category: 'TAVI, aortic root and structural heart CT',
    targetQuestions: 10,
    pilotAuthoredQuestions: 4,
    primaryDomains: 'Constructed Annulus/SFAR Sizing + Authentic Structural CT',
  },
  {
    category: 'Radiation dose, contrast safety and clinical pathways',
    targetQuestions: 8,
    pilotAuthoredQuestions: 4,
    primaryDomains: 'Constructed DLP/IDR/V-eGFR + SCOT-HEART/DISCHARGE/PROMISE Pathways',
  },
];
