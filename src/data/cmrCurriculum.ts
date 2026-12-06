/**
 * Phase 5B: Cardiac Magnetic Resonance (CMR) Curriculum, Sequences, Imaging Planes,
 * AHA 17-Segment Model, Tissue Characterisation, Lake Louise 2018, Cardiomyopathies,
 * Stress Perfusion, Safety & Contrast Centre, Structured Reporting (30 Fields), and
 * 75-Question Blueprint Registry.
 */

import type {
  CmrCurriculumCategory,
  CmrImagingPlaneCode,
  CmrSequenceCode,
  CmrStructuredFieldKey,
  CmrStructuredFieldStatus,
  StructuredCmrInterpretation,
} from '../types/cmr.ts';

export const PHASE_5B_ADDED_GUIDELINE_IDS = [
  'scmr-2020-standardized-protocols',
  'scmr-2020-standardized-postprocessing',
  'scmr-eacvi-2017-mapping-consensus',
  'lake-louise-2018-myocarditis-cmr',
  'scmr-2020-cmr-reference-ranges',
  'hrs-2017-cied-mri-consensus',
  'acr-nkf-2021-gbca-kidney',
  'asnc-scmr-2019-amyloidosis-imaging',
] as const;

export const PHASE_5B_ADDED_STUDY_IDS = [
  'study-ce-marc',
  'study-ce-marc-2',
  'study-mr-inform',
  'study-eurocmr-registry',
  'study-kim-2000-viability',
  'study-revived-viability-2023',
  'study-chan-2014-hcm-lge',
  'study-gulati-2013-dcm-lge',
  'study-kirk-2009-t2star',
  'study-luetkens-2019-llc',
] as const;

// ---------------------------------------------------------------------------
// SECTION 4: CMR PHYSICS, PULSE SEQUENCES & ARTEFACTS
// ---------------------------------------------------------------------------

export interface CmrPhysicsTopic {
  id: string;
  title: string;
  category: 'Relaxation & Magnetisation' | 'Gating & Acquisition' | 'Contrast & Inversion' | 'Artefacts & Field Strength';
  summary: string;
  clinicalRelevance: string;
  commonPitfalls: string[];
  guidelineIds: string[];
}

export const CMR_PHYSICS_MODULES: CmrPhysicsTopic[] = [
  {
    id: 'phys-t1-t2-t2star',
    title: 'T1, T2 and T2* Relaxation Mechanisms',
    category: 'Relaxation & Magnetisation',
    summary:
      'T1 (spin–lattice) governs longitudinal recovery; T2 (spin–spin) governs irreversible transverse dephasing sensitive to free tissue water; T2* incorporates both T2 and static B0 field inhomogeneities caused by paramagnetic iron or deoxygenated haemoglobin.',
    clinicalRelevance:
      'Elevated native T1 reflects interstitial fibrosis, amyloid, or oedema (whereas lipid in Fabry disease and iron shorten native T1). Elevated T2 indicates acute myocardial water/oedema. Shortened T2* quantifies myocardial iron deposition.',
    commonPitfalls: [
      'Assuming high native T1 is specific for fibrosis—acute oedema and amyloid also markedly elevate native T1.',
      'Extrapolating 1.5T T2* cut-offs (<20 ms / <10 ms) directly to 3.0T scanners without field-specific validation.',
    ],
    guidelineIds: ['scmr-eacvi-2017-mapping-consensus'],
  },
  {
    id: 'phys-inversion-recovery-ti',
    title: 'Inversion Recovery, Inversion Time (TI) & Myocardial Nulling',
    category: 'Contrast & Inversion',
    summary:
      'A 180° inversion pulse flips longitudinal magnetisation; image readout is timed to the inversion time (TI) at which normal myocardium crosses zero longitudinal magnetisation (TI_null ≈ 0.69 × T1_myocardium), rendering viable myocardium black while gadolinium-retaining scar remains bright.',
    clinicalRelevance:
      'Incorrect TI in magnitude-reconstructed IR-LGE degrades scar-to-myocardium contrast or causes "bounce-point" polarity inversion artefacts. PSIR reconstructs true sign of magnetisation, dramatically reducing sensitivity to TI drift.',
    commonPitfalls: [
      'Selecting too short a TI on magnitude LGE, producing bright normal myocardium or dark rim around true scar.',
      'Failing to recognise abnormal nulling order (myocardium nulling before blood pool) as a hallmark of cardiac amyloidosis.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols', 'asnc-scmr-2019-amyloidosis-imaging'],
  },
  {
    id: 'phys-ecg-gating',
    title: 'Retrospective vs Prospective ECG Gating & Arrhythmia Rejection',
    category: 'Gating & Acquisition',
    summary:
      'Retrospective gating acquires k-space continuously across the full R–R interval and bins data retrospectively into cardiac phases (capturing late diastole and atrial systole). Prospective triggering acquires a fixed systolic/early-diastolic window after the R-wave, leaving an end-diastolic dead zone.',
    clinicalRelevance:
      'Retrospective gating is standard for bSSFP volumetry and phase-contrast flow so end-diastole is not truncated. In atrial fibrillation or frequent ectopy, prospective triggering or real-time single-shot cine avoids severe ghosting and mis-gating.',
    commonPitfalls: [
      'Underestimating EDV or missing atrial contraction with prospective triggering.',
      'Interpreting blurred segmented bSSFP cine in uncontrolled AF without switching to real-time cine.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols', 'scmr-2020-standardized-postprocessing'],
  },
  {
    id: 'phys-breathhold-navigators',
    title: 'Breath-Hold Segmented Acquisition, Real-Time Cine & Respiratory Navigators',
    category: 'Gating & Acquisition',
    summary:
      'Standard cine and LGE divide k-space over 6–12 heartbeats within a single end-expiratory breath-hold. Diaphragmatic navigators track lung–liver interface motion for free-breathing 3D MRA and high-resolution LGE; single-shot real-time imaging eliminates breath-hold requirements at the cost of spatial/temporal resolution.',
    clinicalRelevance:
      'Consistent end-expiratory breath-holds prevent slice-to-slice misregistration in short-axis stacks, which otherwise causes step-artefacts and erroneous LV/RV volumes.',
    commonPitfalls: [
      'Allowing inconsistent inspiratory vs expiratory breath-holds across a short-axis stack, duplicating or omitting myocardial slices.',
      'Mistaking real-time cine septal bounce during deep inspiration for static pathology without matching respiratory phase.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols'],
  },
  {
    id: 'phys-kspace-parallel',
    title: 'k-Space Segmentation, Temporal Resolution & Parallel Imaging (SENSE / GRAPPA)',
    category: 'Gating & Acquisition',
    summary:
      'Central k-space encodes image contrast while peripheral k-space encodes sharp spatial edges. Increasing views-per-segment shortens breath-hold duration but degrades temporal resolution (target ≤45 ms for bSSFP cine). Parallel imaging uses multi-coil spatial sensitivity profiles to undersample k-space and accelerate acquisition.',
    clinicalRelevance:
      'Poor temporal resolution (>50–60 ms) misses true end-systole and underestimates peak systolic function and regurgitant flow peaks. Excessive acceleration (R > 3–4) amplifies g-factor central noise.',
    commonPitfalls: [
      'Accepting low temporal resolution cine in tachycardia, leading to artificial underestimation of LVEF.',
      'Over-accelerating phase-contrast or T1 maps, degrading SNR in the interventricular septum.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols'],
  },
  {
    id: 'phys-field-strength',
    title: '1.5T vs 3.0T Cardiac MRI Trade-Offs',
    category: 'Artefacts & Field Strength',
    summary:
      '3.0T roughly doubles intrinsic SNR (benefiting first-pass perfusion, coronary MRA, and spatial resolution) and lengthens native T1, but doubles B0 off-resonance banding artefacts in bSSFP, increases SAR heating, and worsens susceptibility/device artefacts.',
    clinicalRelevance:
      '1.5T remains the gold standard for T2* iron quantification and CIED imaging (lower SAR and smaller susceptibility void). 3.0T requires careful local B0 shimming, frequency scouts, and occasional switching from bSSFP to spoiled GRE.',
    commonPitfalls: [
      'Applying 1.5T native T1 reference ranges (~950–1050 ms MOLLI) to a 3.0T scan (~1150–1250 ms MOLLI).',
      'Misreading bSSFP off-resonance dark banding at 3.0T along the inferolateral lung interface as a perfusion defect or thrombus.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols', 'scmr-eacvi-2017-mapping-consensus'],
  },
  {
    id: 'phys-artefacts',
    title: 'Core CMR Artefacts: Banding, Dark-Rim, Aliasing, Partial Volume & CIED Susceptibility',
    category: 'Artefacts & Field Strength',
    summary:
      'Systematic artefact recognition prevents false-positive diagnoses: bSSFP off-resonance dark bands occur at air–tissue interfaces; Gibbs ringing/motion creates subendocardial dark-rim artefacts during first-pass perfusion; velocity aliasing occurs when peak velocity exceeds VENC in phase-contrast imaging; metallic CIEDs generate signal voids and hyperintense pile-up rings on LGE.',
    clinicalRelevance:
      'Wideband inversion-recovery LGE pulses suppress hyperintense off-resonance artefacts caused by ICD generators in the anterior/lateral LV wall, avoiding false-positive scar calls.',
    commonPitfalls: [
      'Calling a transient 1–2 beat subendocardial dark-rim artefact a true stress-induced perfusion defect.',
      'Measuring forward/regurgitant flow on an aliased PC-CMR acquisition without repeating at a higher VENC.',
      'Confusing epicardial fat or blood-pool partial volume at the basal septum for myocardial LGE.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols', 'hrs-2017-cied-mri-consensus'],
  },
];

export interface CmrSequenceReference {
  code: CmrSequenceCode;
  name: string;
  shortLabel: string;
  whatItMeasures: string;
  expectedTissueAppearance: string;
  primaryClinicalIndications: string[];
  limitationsAndPitfalls: string[];
  characteristicArtefacts: string[];
}

export const CMR_CLINICAL_SEQUENCES: CmrSequenceReference[] = [
  {
    code: 'bSSFP_CINE',
    name: 'Balanced Steady-State Free Precession (bSSFP) Cine',
    shortLabel: 'bSSFP Cine',
    whatItMeasures: 'Dynamic cardiac chamber geometry, biventricular volumes, EF, myocardial mass, wall motion, and valve leaflet excursion across the cardiac cycle.',
    expectedTissueAppearance: 'Bright blood pool (high T2/T1 ratio), dark-grey myocardium, bright pericardial/epicardial fat; sharp endocardial–blood border.',
    primaryClinicalIndications: [
      'Gold-standard LV and RV volumetric quantification (short-axis stack)',
      'Regional wall motion, SAM, apical aneurysm, and ventricular interdependence assessment',
      'Valvular morphology and pericardial effusion/tamponade screening',
    ],
    limitationsAndPitfalls: [
      'Sensitive to B0 inhomogeneity, especially at 3.0T and near metallic implants',
      'Flow-jet dephasing is qualitative only (cannot quantify regurgitant severity)',
    ],
    characteristicArtefacts: ['Off-resonance dark banding', 'Arrhythmia ghosting in AF', 'Chemical shift India-ink border'],
  },
  {
    code: 'SPOILED_GRE',
    name: 'Spoiled Gradient Echo (FLASH / SPGR) Cine',
    shortLabel: 'Spoiled GRE',
    whatItMeasures: 'Cardiac motion and anatomy using T1-weighted inflow contrast with far lower susceptibility to magnetic field inhomogeneity than bSSFP.',
    expectedTissueAppearance: 'Lower blood-to-myocardium contrast than bSSFP (flow-dependent bright blood); turbulent high-velocity jets appear prominently dark.',
    primaryClinicalIndications: [
      'Patients with CIEDs, prosthetic valves, or sternal wires causing severe bSSFP artefact',
      '3.0T cine imaging when local shimming cannot clear bSSFP banding',
      'Visualising turbulent valvular or shunt jets',
    ],
    limitationsAndPitfalls: [
      'Lower endocardial border sharpness in slow-flow states (severely dilated hypokinetic LV)',
      'Systematic small differences in segmented cavity volumes vs bSSFP if mixed longitudinally',
    ],
    characteristicArtefacts: ['In-plane flow saturation (dark slow-flowing blood)', 'Lower SNR than bSSFP'],
  },
  {
    code: 'BLACK_BLOOD_T1',
    name: 'Black-Blood T1-Weighted Spin Echo (HASTE / TSE)',
    shortLabel: 'T1 Black-Blood',
    whatItMeasures: 'Static high-resolution anatomical structure, pericardial thickness, epicardial/intramyocardial fat, and cardiac mass tissue characteristics.',
    expectedTissueAppearance: 'Flowing blood is nulled (black); fat is bright (suppressed on fat-sat); normal myocardium is intermediate grey.',
    primaryClinicalIndications: [
      'Pericardial thickness and calcification/effusion characterisation',
      'Cardiac mass characterisation (lipoma, fibroma, thrombus vs tumour)',
      'Great vessel and congenital extracardiac anatomy',
    ],
    limitationsAndPitfalls: [
      'Slow-flowing blood near akinetic apex can appear bright and mimic thrombus',
      'Static diastolic snapshot—does not evaluate contractile motion',
    ],
    characteristicArtefacts: ['Slow-flow stagnation signal', 'Respiratory blurring'],
  },
  {
    code: 'T2W_STIR',
    name: 'T2-Weighted Short Tau Inversion Recovery (T2w-STIR)',
    shortLabel: 'T2w-STIR',
    whatItMeasures: 'Qualitative and semi-quantitative regional myocardial free water / acute oedema with triple-inversion fat and blood suppression.',
    expectedTissueAppearance: 'Acute oedematous myocardium appears hyperintense; normal myocardium dark-grey; fat and flowing blood suppressed (black).',
    primaryClinicalIndications: [
      'Acute myocarditis (regional oedema in Updated Lake Louise Criteria)',
      'Acute vs chronic myocardial infarction (area at risk / myocardial salvage)',
      'Takotsubo syndrome and active cardiac sarcoidosis',
    ],
    limitationsAndPitfalls: [
      'Low SNR and surface-coil sensitivity drop-off (brighter anterior wall vs darker lateral wall)',
      'High false-positive rate from stagnant subendocardial blood pool near hypokinetic walls',
    ],
    characteristicArtefacts: ['Slow-flow subendocardial bright rim', 'Through-plane motion signal dropout', 'Surface-coil bias'],
  },
  {
    code: 'FIRST_PASS_PERFUSION',
    name: 'First-Pass Contrast Perfusion (Stress & Rest)',
    shortLabel: 'First-Pass Perfusion',
    whatItMeasures: 'Dynamic myocardial contrast arrival during peak vasodilator stress (adenosine, regadenoson, dipyridamole) and rest to detect inducible myocardial ischaemia.',
    expectedTissueAppearance: 'Contrast arrives first in RV cavity, then LV cavity, then uniform myocardial blush; ischaemic segments show persistent subendocardial hypointensity.',
    primaryClinicalIndications: [
      'Inducible myocardial ischaemia evaluation in suspected or known CAD (CE-MARC, MR-INFORM)',
      'Microvascular dysfunction (circumferential subendocardial inducible defect)',
      'Vascularity assessment of cardiac tumours vs avascular thrombus',
    ],
    limitationsAndPitfalls: [
      'Inadequate vasodilator stress (caffeine within 12–24 h, missing splenic switch-off)',
      'Requires direct comparison with LGE to distinguish ischaemia from matched chronic infarct scar',
    ],
    characteristicArtefacts: ['Subendocardial dark-rim artefact (Gibbs ringing, motion, susceptibility)', 'Wrap-around fold-over'],
  },
  {
    code: 'EGE',
    name: 'Early Gadolinium Enhancement (EGE, 1–3 min post-GBCA)',
    shortLabel: 'Early Gadolinium (EGE)',
    whatItMeasures: 'Intracardiac avascular thrombus, microvascular obstruction (no-reflow core), and hyperaemic capillary leak.',
    expectedTissueAppearance: 'Long-TI (~440–600 ms) EGE renders avascular thrombus and MVO jet-black against intermediate grey myocardium and bright blood pool.',
    primaryClinicalIndications: [
      'Detection of LV apical, mural, or LAA thrombus (highest sensitivity modality)',
      'Microvascular obstruction (MVO) in acute STEMI',
      'Pericardial hyperaemia and mass vascularity differentiation',
    ],
    limitationsAndPitfalls: [
      'Thrombus vs MVO requires anatomical localisation (intracavitary vs intramyocardial core)',
      'Legacy EGE ratio in original 2009 Lake Louise Criteria was removed from main 2018 criteria due to variability',
    ],
    characteristicArtefacts: ['Respiratory motion', 'Inadequate TI selection failing to separate thrombus from myocardium'],
  },
  {
    code: 'LGE_IR',
    name: 'Magnitude Inversion-Recovery Late Gadolinium Enhancement (IR-LGE)',
    shortLabel: 'LGE (Magnitude IR)',
    whatItMeasures: 'Expanded extracellular volume due to focal replacement fibrosis, myocardial necrosis, scar, or amyloid infiltration 10–15 min post-GBCA.',
    expectedTissueAppearance: 'Nulled normal myocardium appears black; scar/fibrosis/necrosis appears bright white.',
    primaryClinicalIndications: [
      'Ischaemic vs non-ischaemic scar differentiation (subendocardial/transmural vs mid-wall/subepicardial)',
      'Myocardial viability (transmurality ≤50% vs >50%) and sudden cardiac death risk stratification',
    ],
    limitationsAndPitfalls: [
      'Highly sensitive to exact TI choice—requires iterative TI scout and re-adjustment as gadolinium washes out',
      'Subendocardial scar can blend with bright LV blood pool (consider dark-blood LGE)',
    ],
    characteristicArtefacts: ['Incorrect TI nulling ("bounce point" artefact)', 'Ghosting of bright pericardial fat or CSF'],
  },
  {
    code: 'LGE_PSIR',
    name: 'Phase-Sensitive Inversion Recovery LGE (PSIR-LGE)',
    shortLabel: 'LGE (PSIR)',
    whatItMeasures: 'Focal replacement fibrosis and scar using a reference phase image to preserve true longitudinal magnetisation polarity across a wide TI range.',
    expectedTissueAppearance: 'Consistent dark normal myocardium and bright scar/fibrosis even if selected TI drifts by ±30–50 ms.',
    primaryClinicalIndications: [
      'Routine clinical LGE standard of care across ischaemic and non-ischaemic cardiomyopathies',
      'Cardiac amyloidosis where abnormal gadolinium kinetics make magnitude nulling unreliable',
      'Wideband PSIR for patients with ICDs/pacemakers',
    ],
    limitationsAndPitfalls: [
      'Still requires confirmation in two orthogonal planes or phase-swap to exclude artefact',
      'Cannot detect purely diffuse homogeneous interstitial fibrosis without reference normal myocardium (use T1/ECV mapping)',
    ],
    characteristicArtefacts: ['Bright epicardial fat mimic', 'CIED hyperintense off-resonance ring (mitigated by wideband PSIR)'],
  },
  {
    code: 'NATIVE_T1_MAP',
    name: 'Native (Pre-Contrast) T1 Mapping (MOLLI / ShMOLLI / SASHA)',
    shortLabel: 'Native T1 Map',
    whatItMeasures: 'Quantitative pixel-wise longitudinal relaxation time (ms) reflecting combined intracellular and extracellular myocardial composition without contrast.',
    expectedTissueAppearance: 'Parametric colour map; elevated in oedema, diffuse fibrosis, and amyloid; reduced in Fabry disease (glycosphingolipid) and iron overload.',
    primaryClinicalIndications: [
      'Updated Lake Louise Criteria (non-ischaemic myocardial injury marker)',
      'Cardiac amyloidosis screening (especially when GBCA contraindicated)',
      'Anderson–Fabry disease differentiation from other causes of LVH',
    ],
    limitationsAndPitfalls: [
      'Reference ranges are strictly scanner-, field-strength- (1.5T vs 3.0T), and sequence-specific (MOLLI vs SASHA)',
      'Blood-pool partial volume in thin walls artificially elevates measured T1',
    ],
    characteristicArtefacts: ['Heart-rate dependency (classical MOLLI)', 'Motion misregistration across inversion images', 'Off-resonance T1 underestimation'],
  },
  {
    code: 'POST_CONTRAST_T1_MAP',
    name: 'Post-Contrast T1 Mapping (for ECV Calculation)',
    shortLabel: 'Post-Contrast T1',
    whatItMeasures: 'Pixel-wise T1 (ms) 10–20 min after GBCA administration, paired with native T1 and haematocrit to compute myocardial extracellular volume fraction (ECV).',
    expectedTissueAppearance: 'Shortened T1 in myocardium and blood pool proportional to gadolinium concentration; regions of expanded interstitium show lower post-contrast T1.',
    primaryClinicalIndications: [
      'Quantitative ECV calculation in cardiac amyloidosis (often >40%), diffuse fibrosis, and myocarditis',
    ],
    limitationsAndPitfalls: [
      'Isolated post-contrast T1 varies with contrast dose, renal clearance, and timing—must be normalised via ECV formula',
      'Requires contemporary haematocrit (ideally same day; avoid synthetic ECV when formal quantification is required)',
    ],
    characteristicArtefacts: ['Blood-pool motion/inflow error', 'Slice mismatch between native and post-contrast maps'],
  },
  {
    code: 'T2_MAP',
    name: 'Quantitative T2 Mapping (T2-Prepared bSSFP / GraSE)',
    shortLabel: 'T2 Map',
    whatItMeasures: 'Quantitative pixel-wise transverse relaxation time (ms), highly specific for acute myocardial water content / oedema.',
    expectedTissueAppearance: 'Uniform normal myocardial T2 (~45–55 ms at 1.5T depending on local sequence); focal or diffuse elevation in active inflammation/oedema.',
    primaryClinicalIndications: [
      'Updated 2018 Lake Louise Criteria primary T2-based oedema criterion for acute myocarditis',
      'Acute transplant rejection and active inflammatory cardiomyopathy monitoring',
      'Differentiating acute inflammatory injury from chronic fibrotic scar',
    ],
    limitationsAndPitfalls: [
      'Local healthy reference range must be established per scanner and sequence',
      'Thin RV or apical walls prone to blood-pool contamination (artificially high T2)',
    ],
    characteristicArtefacts: ['bSSFP off-resonance at 3.0T', 'Respiratory motion blurring between T2-prep echoes'],
  },
  {
    code: 'T2_STAR_MAP',
    name: 'Multi-Echo Gradient Echo T2* Mapping (1.5T Standard)',
    shortLabel: 'T2* Iron Map',
    whatItMeasures: 'Quantitative T2* decay (ms) in a full-thickness mid-ventricular septal ROI to quantify myocardial siderosis (iron overload) and intramyocardial haemorrhage.',
    expectedTissueAppearance: 'Progressively darker myocardium across increasing echo times (TE); iron-loaded myocardium darkens rapidly (short T2*).',
    primaryClinicalIndications: [
      'Myocardial iron quantification in thalassaemia major, haemochromatosis, and transfusion-dependent anaemias (1.5T thresholds: >20 ms normal, 10–20 ms mild–moderate, <10 ms severe)',
      'Intramyocardial haemorrhage detection after reperfused STEMI',
    ],
    limitationsAndPitfalls: [
      'Validated clinical thresholds (>20 / 10–20 / <10 ms) apply specifically to 1.5T—do not extrapolate directly to 3.0T',
      'Measure strictly in the mid-interventricular septum to avoid lateral/inferior cardiac-vein and lung-interface susceptibility artefacts',
    ],
    characteristicArtefacts: ['Inferolateral cardiac-vein / air–lung susceptibility dropout', 'Truncation error at very short T2* (<5 ms)'],
  },
  {
    code: 'PHASE_CONTRAST_FLOW',
    name: '2D Through-Plane Phase-Contrast Velocity Mapping (PC-CMR)',
    shortLabel: 'Phase-Contrast Flow',
    whatItMeasures: 'Direct quantitative forward flow, regurgitant volume, regurgitant fraction, peak velocity, stroke volume, and Qp:Qs shunt ratio across great vessels.',
    expectedTissueAppearance: 'Paired magnitude (anatomy) and phase (velocity greyscale: bright forward flow, dark reverse flow, neutral stationary tissue) images.',
    primaryClinicalIndications: [
      'Aortic and pulmonary regurgitation quantification (regurgitant volume and fraction)',
      'Qp:Qs shunt quantification in ASD, VSD, PDA, and anomalous pulmonary venous return',
      'Internal validation of biventricular volumetric stroke volumes',
    ],
    limitationsAndPitfalls: [
      'Requires accurate VENC selection just above expected peak velocity to avoid aliasing without losing velocity-to-noise ratio',
      'Imaging plane must be strictly orthogonal to vessel axis; background phase-offset errors can bias regurgitant volumes',
    ],
    characteristicArtefacts: ['Velocity aliasing (phase wrap-around)', 'Background eddy-current phase offset', 'Partial-volume averaging at vessel wall'],
  },
  {
    code: 'TAGGING_FEATURE_TRACKING',
    name: 'Myocardial Tagging & Cine Feature-Tracking Strain (FT-CMR)',
    shortLabel: 'Tagging / Strain',
    whatItMeasures: 'Global and regional myocardial deformation (GLS, GCS, GRS), ventricular torsion, and pericardial–myocardial tethering.',
    expectedTissueAppearance: 'Tagging superimposes dark grid lines across myocardium that deform during systole; feature-tracking extracts strain directly from routine bSSFP cine.',
    primaryClinicalIndications: [
      'Pericardial adhesion / shear-plane failure in constrictive pericarditis (tagging)',
      'Subclinical systolic dysfunction in cardio-oncology, amyloidosis, and HCM',
    ],
    limitationsAndPitfalls: [
      'Inter-vendor software variability in feature-tracking strain thresholds',
      'Tag fading in late diastole due to T1 relaxation (improved at 3.0T)',
    ],
    characteristicArtefacts: ['Out-of-plane motion tracking drift', 'Reduced tracking accuracy in poorly gated cine'],
  },
];

// ---------------------------------------------------------------------------
// SECTION 5: STANDARD CMR IMAGING PLANES (ALL 13)
// ---------------------------------------------------------------------------

export interface CmrStandardPlaneDefinition {
  code: CmrImagingPlaneCode;
  name: string;
  group: 'Long-Axis' | 'Short-Axis' | 'Outflow & RV' | 'Great Vessels & Flow';
  prescriptionSteps: string;
  anatomicalLandmarks: string[];
  basalApicalAndMotionNotes: string;
  clinicalUses: string[];
  svgPreset:
    | '2ch'
    | '3ch'
    | '4ch'
    | 'sax_basal'
    | 'sax_mid'
    | 'sax_apical'
    | 'sax_stack'
    | 'lvot'
    | 'rvot'
    | 'rv_focused'
    | 'aorta'
    | 'pa'
    | 'pc_flow';
}

export const CMR_STANDARD_PLANES: CmrStandardPlaneDefinition[] = [
  {
    code: '2CH_LAX',
    name: 'Two-Chamber Long-Axis (2CH / Vertical Long-Axis)',
    group: 'Long-Axis',
    prescriptionSteps: 'Prescribed from 4CH or axial scout passing through the midpoint of the mitral valve annulus and the true LV apex, parallel to the interventricular septum.',
    anatomicalLandmarks: ['Left atrium', 'Left atrial appendage', 'Mitral valve (anterior & posterior leaflets)', 'LV anterior wall', 'LV inferior wall', 'LV apex'],
    basalApicalAndMotionNotes: 'Crucial for checking longitudinal mitral annular descent (basal through-plane motion) and confirming true apical slice coverage on SAX stack.',
    clinicalUses: ['Anterior and inferior wall motion & LGE', 'Apical thrombus/aneurysm', 'Biplane LA volume'],
    svgPreset: '2ch',
  },
  {
    code: '3CH_LAX',
    name: 'Three-Chamber Long-Axis (3CH / LVOT Long-Axis)',
    group: 'Long-Axis',
    prescriptionSteps: 'Prescribed from basal SAX passing through the centre of the aortic root/LVOT, mitral valve, and true LV apex.',
    anatomicalLandmarks: ['Left atrium', 'Mitral valve', 'LVOT & aortic valve', 'Ascending aorta', 'Anteroseptal wall', 'Inferolateral wall'],
    basalApicalAndMotionNotes: 'Ideal for assessing systolic anterior motion (SAM), LVOT flow acceleration, and aortic/mitral leaflet coaptation in one plane.',
    clinicalUses: ['HOCM SAM & LVOT obstruction', 'Anteroseptal & inferolateral LGE', 'Aortic regurgitation jet visual'],
    svgPreset: '3ch',
  },
  {
    code: '4CH_LAX',
    name: 'Four-Chamber Long-Axis (4CH / Horizontal Long-Axis)',
    group: 'Long-Axis',
    prescriptionSteps: 'Prescribed from 2CH and basal SAX passing through the LV apex, centre of mitral valve, and lateral RV free wall (avoiding LVOT).',
    anatomicalLandmarks: ['LV & RV cavities', 'LA & RA', 'Interventricular & interatrial septa', 'Mitral & tricuspid valves', 'LV inferoseptal & anterolateral walls'],
    basalApicalAndMotionNotes: 'Reference cross-check plane for basal SAX slice inclusion/exclusion at ED and ES (mitral valve descent moves the basal ring ~10–15 mm apically in systole).',
    clinicalUses: ['Biventricular comparison & ventricular interdependence', 'Atrial volumes & TAPSE/MAPSE', 'Pericardial effusion & constrictive physiology'],
    svgPreset: '4ch',
  },
  {
    code: 'SAX_BASAL',
    name: 'Short-Axis Basal Slice',
    group: 'Short-Axis',
    prescriptionSteps: 'Prescribed perpendicular to both 2CH and 4CH long axes immediately apical to the mitral valve annulus at end-diastole.',
    anatomicalLandmarks: ['AHA segments 1–6', 'Mitral leaflet tips / basal myocardium', 'Basal RV crescent & septum'],
    basalApicalAndMotionNotes: 'Must verify ≥50% myocardial circumference at ED/ES per SCMR post-processing rules; LVOT blood pool is excluded from LV volume.',
    clinicalUses: ['Basal hypertrophy/SAM', 'Basal septal LGE (sarcoidosis/DCM)', 'Perfusion basal slice'],
    svgPreset: 'sax_basal',
  },
  {
    code: 'SAX_MID',
    name: 'Short-Axis Mid-Ventricular Slice',
    group: 'Short-Axis',
    prescriptionSteps: 'Prescribed perpendicular to the LV long axis at the level of the anterolateral and posteromedial papillary muscles.',
    anatomicalLandmarks: ['AHA segments 7–12', 'Anterolateral & posteromedial papillary muscles', 'Mid interventricular septum', 'Mid RV free wall'],
    basalApicalAndMotionNotes: 'Primary slice for native T1, T2, and 1.5T T2* mid-septal ROI sampling (minimises apical partial-volume and basal through-plane artefacts).',
    clinicalUses: ['T1/T2/T2* septal mapping', 'Mid-ventricular wall thickness & HCM', 'Mid perfusion & LGE'],
    svgPreset: 'sax_mid',
  },
  {
    code: 'SAX_APICAL',
    name: 'Short-Axis Apical Slice',
    group: 'Short-Axis',
    prescriptionSteps: 'Prescribed perpendicular to the LV long axis distal to the papillary muscles while retaining a visible central LV blood cavity.',
    anatomicalLandmarks: ['AHA segments 13–16 (anterior, septal, inferior, lateral)', 'Distal LV cavity', 'Apical trabeculations'],
    basalApicalAndMotionNotes: 'Prone to oblique partial-volume blurring because myocardial wall curves sharply toward the apex—cross-check apical LGE or hypertrophy on 2CH/4CH.',
    clinicalUses: ['Apical HCM screening', 'LAD territory apical infarction/thrombus', 'Apical perfusion slice'],
    svgPreset: 'sax_apical',
  },
  {
    code: 'SAX_STACK',
    name: 'Complete Short-Axis Contiguous Stack (Base to Apex)',
    group: 'Short-Axis',
    prescriptionSteps: 'Series of parallel 6–8 mm slices (0–2 mm gap, typical slice spacing 8–10 mm) spanning from above the mitral valve plane through the entire LV apex.',
    anatomicalLandmarks: ['Complete 3D LV & RV endocardial/epicardial envelope from atrioventricular ring to true apex'],
    basalApicalAndMotionNotes: 'Gold standard for Simpson disk-summation volumetry (Σ Area_i × slice_pitch). Requires consistent end-expiratory breath-holds and basal slice cross-referencing with 2CH/4CH.',
    clinicalUses: ['Gold-standard LVEDV, LVESV, LVEF, LV mass, RVEDV, RVESV, RVEF', 'Whole-heart LGE scar burden quantification'],
    svgPreset: 'sax_stack',
  },
  {
    code: 'LVOT',
    name: 'Coronal / Orthogonal LVOT View',
    group: 'Outflow & RV',
    prescriptionSteps: 'Prescribed orthogonal to the 3CH view aligned along the axis of the LV outflow tract and ascending aorta.',
    anatomicalLandmarks: ['LVOT', 'Aortic valve cusps', 'Sinuses of Valsalva', 'Sinotubular junction', 'Proximal ascending aorta'],
    basalApicalAndMotionNotes: 'Provides orthogonal confirmation of aortic root diameters, bicuspid valve morphology, and subaortic membranes.',
    clinicalUses: ['Aortic stenosis planimetry setup', 'Aortic root & ascending aorta sizing', 'Subvalvular LVOT obstruction'],
    svgPreset: 'lvot',
  },
  {
    code: 'RVOT',
    name: 'Right Ventricular Outflow Tract (RVOT) & Pulmonary Valve View',
    group: 'Outflow & RV',
    prescriptionSteps: 'Sagittal-oblique plane prescribed from axial scout through the RV infundibulum, pulmonary valve, and main pulmonary artery.',
    anatomicalLandmarks: ['RV infundibulum', 'Pulmonary valve', 'Main pulmonary artery', 'Anterior RVOT wall'],
    basalApicalAndMotionNotes: 'Essential for repaired Tetralogy of Fallot (RVOT aneurysm/patch akinesia) and ARVC RVOT micro-aneurysms/dilation.',
    clinicalUses: ['ARVC RVOT assessment', 'Repaired ToF & pulmonary valve disease', 'Prescribing orthogonal MPA flow plane'],
    svgPreset: 'rvot',
  },
  {
    code: 'RV_FOCUSED',
    name: 'RV-Focused Two-Chamber / Transaxial Stack',
    group: 'Outflow & RV',
    prescriptionSteps: 'RV 2CH prescribed from 4CH through the tricuspid valve and RV apex; transaxial stack spans diaphragm to pulmonary bifurcation.',
    anatomicalLandmarks: ['Right atrium', 'Tricuspid valve', 'RV inflow & apex', 'Moderator band', 'RV free wall'],
    basalApicalAndMotionNotes: 'Transaxial stack can improve tricuspid valve boundary identification in complex congenital heart disease or ARVC.',
    clinicalUses: ['Arrhythmogenic cardiomyopathy (ACM/ARVC) regional dyskinesia', 'Tricuspid regurgitation', 'Congenital RV volume assessment'],
    svgPreset: 'rv_focused',
  },
  {
    code: 'AORTIC_PLANE',
    name: 'Aortic Valve En-Face & Thoracic Aorta Candy-Cane Plane',
    group: 'Great Vessels & Flow',
    prescriptionSteps: 'En-face plane prescribed strictly perpendicular to both 3CH and coronal LVOT at the aortic valve cusp tips; candy-cane sagittal-oblique aligns ascending, arch, and descending aorta.',
    anatomicalLandmarks: ['Right, left, and non-coronary cusps', 'Aortic arch & supra-aortic branches', 'Isthmus & descending thoracic aorta'],
    basalApicalAndMotionNotes: 'Requires careful adjustment for systolic through-plane downward excursion of the aortic root.',
    clinicalUses: ['Bicuspid aortic valve phenotype & orifice planimetry', 'Coarctation of the aorta', 'Aortopathy surveillance'],
    svgPreset: 'aorta',
  },
  {
    code: 'PULMONARY_ARTERY_PLANE',
    name: 'Main & Branch Pulmonary Artery Planes',
    group: 'Great Vessels & Flow',
    prescriptionSteps: 'Double-oblique slice orthogonal to the main pulmonary artery ~1–2 cm above the pulmonary valve (and orthogonal to RPA/LPA for differential lung flow).',
    anatomicalLandmarks: ['Main pulmonary artery', 'Pulmonary bifurcation', 'Right & left pulmonary arteries'],
    basalApicalAndMotionNotes: 'Avoid placing slice right at the pulmonary valve leaflets (turbulence/motion) or too close to bifurcation (oblique flow).',
    clinicalUses: ['Qp measurement for Qp:Qs', 'Pulmonary regurgitation quantification', 'RPA/LPA differential flow in congenital heart disease'],
    svgPreset: 'pa',
  },
  {
    code: 'PC_FLOW_PLANE',
    name: 'Phase-Contrast Through-Plane Velocity Plane (Aorta / MPA)',
    group: 'Great Vessels & Flow',
    prescriptionSteps: 'Double-oblique slice strictly orthogonal to vessel flow axis in two orthogonal views (e.g., ascending aorta at sinotubular junction / MPA mid-segment) with VENC tailored to peak velocity.',
    anatomicalLandmarks: ['Circular cross-section of ascending aorta or MPA', 'Paired magnitude & velocity phase images'],
    basalApicalAndMotionNotes: 'Oblique angulation >15° underestimates peak velocity; check for central black/white aliasing pixels and background static-tissue phase offset.',
    clinicalUses: ['Aortic/pulmonary regurgitant volume & fraction', 'Net systemic (Qs) & pulmonary (Qp) flow', 'Internal SV cross-check'],
    svgPreset: 'pc_flow',
  },
];

// ---------------------------------------------------------------------------
// SECTION 18 & 19: AHA 17-SEGMENT MODEL, LGE PATTERNS & VIABILITY
// ---------------------------------------------------------------------------

export interface Aha17SegmentDefinition {
  segmentNumber: number;
  name: string;
  level: 'Basal' | 'Mid-Ventricular' | 'Apical' | 'Apex';
  typicalTerritory: 'LAD' | 'LCx' | 'RCA';
  startAngleDeg: number;
  endAngleDeg: number;
  innerRadius: number;
  outerRadius: number;
}

export const AHA_17_SEGMENTS: Aha17SegmentDefinition[] = [
  // Basal (outer ring, r: 95 -> 130, 6 segments x 60 deg, centred on top = -90 deg)
  { segmentNumber: 1, name: 'Basal Anterior', level: 'Basal', typicalTerritory: 'LAD', startAngleDeg: -120, endAngleDeg: -60, innerRadius: 95, outerRadius: 132 },
  { segmentNumber: 2, name: 'Basal Anteroseptal', level: 'Basal', typicalTerritory: 'LAD', startAngleDeg: -180, endAngleDeg: -120, innerRadius: 95, outerRadius: 132 },
  { segmentNumber: 3, name: 'Basal Inferoseptal', level: 'Basal', typicalTerritory: 'RCA', startAngleDeg: 120, endAngleDeg: 180, innerRadius: 95, outerRadius: 132 },
  { segmentNumber: 4, name: 'Basal Inferior', level: 'Basal', typicalTerritory: 'RCA', startAngleDeg: 60, endAngleDeg: 120, innerRadius: 95, outerRadius: 132 },
  { segmentNumber: 5, name: 'Basal Inferolateral', level: 'Basal', typicalTerritory: 'LCx', startAngleDeg: 0, endAngleDeg: 60, innerRadius: 95, outerRadius: 132 },
  { segmentNumber: 6, name: 'Basal Anterolateral', level: 'Basal', typicalTerritory: 'LCx', startAngleDeg: -60, endAngleDeg: 0, innerRadius: 95, outerRadius: 132 },
  // Mid-Ventricular (middle ring, r: 58 -> 95, 6 segments x 60 deg)
  { segmentNumber: 7, name: 'Mid Anterior', level: 'Mid-Ventricular', typicalTerritory: 'LAD', startAngleDeg: -120, endAngleDeg: -60, innerRadius: 58, outerRadius: 95 },
  { segmentNumber: 8, name: 'Mid Anteroseptal', level: 'Mid-Ventricular', typicalTerritory: 'LAD', startAngleDeg: -180, endAngleDeg: -120, innerRadius: 58, outerRadius: 95 },
  { segmentNumber: 9, name: 'Mid Inferoseptal', level: 'Mid-Ventricular', typicalTerritory: 'RCA', startAngleDeg: 120, endAngleDeg: 180, innerRadius: 58, outerRadius: 95 },
  { segmentNumber: 10, name: 'Mid Inferior', level: 'Mid-Ventricular', typicalTerritory: 'RCA', startAngleDeg: 60, endAngleDeg: 120, innerRadius: 58, outerRadius: 95 },
  { segmentNumber: 11, name: 'Mid Inferolateral', level: 'Mid-Ventricular', typicalTerritory: 'LCx', startAngleDeg: 0, endAngleDeg: 60, innerRadius: 58, outerRadius: 95 },
  { segmentNumber: 12, name: 'Mid Anterolateral', level: 'Mid-Ventricular', typicalTerritory: 'LCx', startAngleDeg: -60, endAngleDeg: 0, innerRadius: 58, outerRadius: 95 },
  // Apical (inner ring, r: 24 -> 58, 4 segments x 90 deg)
  { segmentNumber: 13, name: 'Apical Anterior', level: 'Apical', typicalTerritory: 'LAD', startAngleDeg: -135, endAngleDeg: -45, innerRadius: 24, outerRadius: 58 },
  { segmentNumber: 14, name: 'Apical Septal', level: 'Apical', typicalTerritory: 'LAD', startAngleDeg: 135, endAngleDeg: 225, innerRadius: 24, outerRadius: 58 },
  { segmentNumber: 15, name: 'Apical Inferior', level: 'Apical', typicalTerritory: 'RCA', startAngleDeg: 45, endAngleDeg: 135, innerRadius: 24, outerRadius: 58 },
  { segmentNumber: 16, name: 'Apical Lateral', level: 'Apical', typicalTerritory: 'LCx', startAngleDeg: -45, endAngleDeg: 45, innerRadius: 24, outerRadius: 58 },
  // Apex (centre disc, r: 0 -> 24)
  { segmentNumber: 17, name: 'Apex (Apical Cap)', level: 'Apex', typicalTerritory: 'LAD', startAngleDeg: 0, endAngleDeg: 360, innerRadius: 0, outerRadius: 24 },
];

export type LgeTransmuralityGrade = '0%' | '1-25%' | '26-50%' | '51-75%' | '76-100%';

export interface CmrLgePatternDefinition {
  id: string;
  patternName: string;
  classification: 'Ischaemic' | 'Non-Ischaemic' | 'Mixed / Special';
  distribution: string;
  keyDiagnoses: string[];
  prognosticAndClinicalNotes: string;
  presetSegments: Partial<Record<number, LgeTransmuralityGrade>>;
}

export const CMR_LGE_PATTERNS: CmrLgePatternDefinition[] = [
  {
    id: 'lge-subendocardial-lad',
    patternName: 'Subendocardial Ischaemic LGE (LAD Territory)',
    classification: 'Ischaemic',
    distribution: 'Follows wavefront phenomenon beginning at subendocardium (≤50% wall thickness) confined to anterior, anteroseptal, and apical segments.',
    keyDiagnoses: ['Non-transmural anterior MI (viable rim preserved)', 'Hibernating myocardium with subendocardial scar'],
    prognosticAndClinicalNotes: 'Segments with ≤25–50% transmurality retain substantial likelihood of functional recovery after revascularisation (Kim et al., NEJM 2000), though overall mortality benefit requires holistic clinical evaluation (REVIVED-BCIS2).',
    presetSegments: { 1: '26-50%', 2: '26-50%', 7: '26-50%', 8: '1-25%', 13: '26-50%', 14: '26-50%', 17: '26-50%' },
  },
  {
    id: 'lge-transmural-rca',
    patternName: 'Transmural Ischaemic LGE (Inferior / RCA Territory)',
    classification: 'Ischaemic',
    distribution: '76–100% transmural enhancement spanning basal/mid inferior and inferoseptal walls; often associated with wall thinning or dark core of microvascular obstruction in acute STEMI.',
    keyDiagnoses: ['Transmural inferior myocardial infarction', 'Post-MI scar with low likelihood of segmental contractile recovery'],
    prognosticAndClinicalNotes: '>75% transmurality predicts minimal functional recovery (<2–10%). Check EGE/LGE for dark intramyocardial core (MVO) and intracavitary thrombus.',
    presetSegments: { 3: '51-75%', 4: '76-100%', 9: '51-75%', 10: '76-100%', 15: '76-100%' },
  },
  {
    id: 'lge-midwall-dcm',
    patternName: 'Linear Mid-Wall Septal Fibrosis (Non-Ischaemic DCM)',
    classification: 'Non-Ischaemic',
    distribution: 'Intramyocardial linear mid-wall stripe in basal-to-mid interventricular septum sparing both subendocardium and epicardium.',
    keyDiagnoses: ['Non-ischaemic dilated cardiomyopathy (DCM)', 'LMNA / FLNC / DSP genetic cardiomyopathy'],
    prognosticAndClinicalNotes: 'Independently predicts all-cause mortality, sudden cardiac death, and ventricular arrhythmias beyond LVEF alone (Gulati et al., JAMA 2013).',
    presetSegments: { 2: '26-50%', 3: '26-50%', 8: '26-50%', 9: '26-50%' },
  },
  {
    id: 'lge-subepicardial-myocarditis',
    patternName: 'Subepicardial / Patchy Inferolateral LGE (Myocarditis)',
    classification: 'Non-Ischaemic',
    distribution: 'Non-coronary subepicardial and mid-myocardial patchy enhancement classically involving basal and mid inferolateral/lateral walls, sparing the subendocardium.',
    keyDiagnoses: ['Acute viral / lymphocytic myocarditis', 'Perimyocarditis', 'Desmoplakin (DSP) left-dominant ACM'],
    prognosticAndClinicalNotes: 'Combine with T2 mapping/T2w-STIR oedema to distinguish acute myocarditis (Updated Lake Louise Criteria) from healed post-inflammatory scar.',
    presetSegments: { 5: '26-50%', 6: '1-25%', 11: '26-50%', 12: '1-25%', 16: '1-25%' },
  },
  {
    id: 'lge-rv-insertion-hcm',
    patternName: 'RV Insertion-Point & Hypertrophied-Segment Patchy LGE (HCM)',
    classification: 'Non-Ischaemic',
    distribution: 'Patchy mid-wall enhancement at anterior and inferior RV–septal hinge points and within thickest asymmetric septal/apical segments.',
    keyDiagnoses: ['Hypertrophic cardiomyopathy (HCM)', 'Pulmonary hypertension (isolated insertion-point hinge LGE)'],
    prognosticAndClinicalNotes: 'Extensive LGE ≥15% of LV mass is associated with ~2-fold higher sudden cardiac death risk in HCM (Chan et al., Circulation 2014) and informs ICD shared decision-making.',
    presetSegments: { 2: '51-75%', 3: '26-50%', 8: '51-75%', 9: '26-50%', 14: '26-50%' },
  },
  {
    id: 'lge-global-subendocardial-amyloid',
    patternName: 'Global Subendocardial / Transmural LGE with Abnormal Nulling (Amyloidosis)',
    classification: 'Non-Ischaemic',
    distribution: 'Circumferential, non-coronary subendocardial-to-transmural LGE with rapid blood-pool washout, dark blood pool, and markedly elevated native T1 / ECV (>40%).',
    keyDiagnoses: ['AL cardiac amyloidosis', 'ATTR cardiac amyloidosis (wild-type or hereditary)'],
    prognosticAndClinicalNotes: 'CMR cannot distinguish AL from ATTR alone—always require monoclonal protein screen (sFLC, SPEP/UPEP immunofixation) ± DPD/PYP bone scintigraphy (ASNC/SCMR 2019).',
    presetSegments: {
      1: '51-75%', 2: '76-100%', 3: '76-100%', 4: '51-75%', 5: '51-75%', 6: '51-75%',
      7: '51-75%', 8: '51-75%', 9: '51-75%', 10: '51-75%', 11: '51-75%', 12: '51-75%',
      13: '26-50%', 14: '26-50%', 15: '26-50%', 16: '26-50%', 17: '1-25%',
    },
  },
  {
    id: 'lge-basal-inferolateral-fabry',
    patternName: 'Basal Inferolateral Mid-Wall LGE + Low Native T1 (Fabry Disease)',
    classification: 'Non-Ischaemic',
    distribution: 'Focal mid-myocardial LGE in the basal inferolateral wall accompanied by paradoxically LOW native T1 in remote non-fibrotic septum.',
    keyDiagnoses: ['Anderson–Fabry cardiomyopathy'],
    prognosticAndClinicalNotes: 'Pseudonormalisation of native T1 can occur in the fibrotic basal inferolateral segment itself while remote septum remains distinctly low.',
    presetSegments: { 5: '51-75%', 11: '26-50%' },
  },
  {
    id: 'lge-multifocal-sarcoid',
    patternName: 'Multifocal Patchy / Basal Septal Thinning + RV LGE (Cardiac Sarcoidosis)',
    classification: 'Non-Ischaemic',
    distribution: 'Patchy non-coronary LGE frequently affecting basal anteroseptum, lateral wall, and RV septum/free wall; may mimic ischaemic or subepicardial patterns.',
    keyDiagnoses: ['Cardiac sarcoidosis', 'Giant-cell myocarditis'],
    prognosticAndClinicalNotes: 'Correlate with FDG-PET for active granulomatous inflammation; LGE presence strongly predicts ventricular arrhythmia and heart block.',
    presetSegments: { 2: '76-100%', 3: '51-75%', 6: '51-75%', 8: '51-75%', 12: '26-50%' },
  },
];

// ---------------------------------------------------------------------------
// SECTION 20 & 21: LAKE LOUISE 2018 & CARDIOMYOPATHY PHENOTYPES
// ---------------------------------------------------------------------------

export interface CmrCardiomyopathyPhenotype {
  id: string;
  name: string;
  morphologicalHallmarks: string;
  lgePattern: string;
  mappingSignature: string;
  redFlagsAndDistinguishingClues: string[];
  guidelineAndStudyIds: string[];
}

export const CMR_CARDIOMYOPATHY_MODULES: CmrCardiomyopathyPhenotype[] = [
  {
    id: 'cmp-hcm',
    name: 'Hypertrophic Cardiomyopathy (HCM)',
    morphologicalHallmarks: 'Unexplained LV wall thickness ≥15 mm (≥13 mm in relatives); asymmetric septal, apical, or mid-ventricular hypertrophy with SAM, crypts, or apical aneurysm.',
    lgePattern: 'Patchy mid-wall LGE in hypertrophied segments and RV–septal insertion points; LGE ≥15% LV mass marks elevated SCD risk.',
    mappingSignature: 'Elevated native T1 and ECV in hypertrophied segments (lower than amyloidosis); normal/slightly elevated T2 unless acute microvascular ischaemia.',
    redFlagsAndDistinguishingClues: [
      'Apical aneurysm carries high thromboembolic and arrhythmic risk (check EGE for thrombus).',
      'Always exclude phenocopies (amyloidosis, Fabry, Danon, athletic remodelling).',
    ],
    guidelineAndStudyIds: ['esc-2023-cardiomyopathies', 'study-chan-2014-hcm-lge'],
  },
  {
    id: 'cmp-dcm',
    name: 'Non-Ischaemic Dilated Cardiomyopathy (DCM)',
    morphologicalHallmarks: 'LV dilatation and systolic dysfunction not explained by CAD or abnormal loading conditions; globular remodelling, functional MR.',
    lgePattern: 'Absent LGE in ~60–70% or linear mid-wall septal fibrosis (~30%) or subepicardial ring-like LGE (FLNC/DSP/PLN).',
    mappingSignature: 'Diffusely elevated native T1 and ECV reflecting interstitial fibrosis; elevated T2 suggests superimposed active inflammatory cardiomyopathy.',
    redFlagsAndDistinguishingClues: [
      'Mid-wall septal LGE independently increases SCD and mortality hazard across LVEF strata (Gulati 2013).',
      'Ring-like subepicardial/mid-wall LGE strongly suggests high-risk genetic arrhythmogenic DCM (DSP, FLNC).',
    ],
    guidelineAndStudyIds: ['esc-2023-cardiomyopathies', 'study-gulati-2013-dcm-lge'],
  },
  {
    id: 'cmp-amyloidosis',
    name: 'Cardiac Amyloidosis (AL & ATTR)',
    morphologicalHallmarks: 'Concentric biventricular wall thickening, biatrial enlargement, thickened interatrial septum and valve leaflets, small pericardial/pleural effusions.',
    lgePattern: 'Global subendocardial-to-transmural non-coronary LGE; abnormal gadolinium kinetics (myocardium nulls before or simultaneously with dark blood pool).',
    mappingSignature: 'Markedly elevated native T1 and markedly elevated ECV (typically ≥40%); T2 may be mildly elevated in AL amyloidosis.',
    redFlagsAndDistinguishingClues: [
      'CMR CANNOT distinguish AL from ATTR amyloidosis alone—mandatory monoclonal protein screen + bone scintigraphy.',
      'High native T1 alone allows strong diagnostic suspicion when advanced CKD precludes GBCA.',
    ],
    guidelineAndStudyIds: ['asnc-scmr-2019-amyloidosis-imaging', 'esc-2023-cardiomyopathies'],
  },
  {
    id: 'cmp-sarcoidosis',
    name: 'Cardiac Sarcoidosis',
    morphologicalHallmarks: 'Basal septal thinning or localised aneurysm, regional wall motion abnormalities in non-coronary distribution, RV involvement, mediastinal/hilar lymphadenopathy.',
    lgePattern: 'Multifocal patchy mid-wall, subepicardial, or even transmural LGE especially involving basal septum and lateral wall, often extending into RV.',
    mappingSignature: 'Elevated T2 and native T1 in regions of active granulomatous inflammation; normal T2 with persistent LGE in burnt-out fibrotic stage.',
    redFlagsAndDistinguishingClues: [
      'Complementary FDG-PET identifies active inflammation to guide immunosuppression.',
      'If CIED/ICD is in situ for heart block or VT, use MR-conditional protocol + wideband LGE.',
    ],
    guidelineAndStudyIds: ['esc-2023-cardiomyopathies', 'hrs-2017-cied-mri-consensus'],
  },
  {
    id: 'cmp-fabry',
    name: 'Anderson–Fabry Disease',
    morphologicalHallmarks: 'Concentric LV hypertrophy (occasionally asymmetric), prominent papillary muscles (increased papillary mass), preserved LVEF until late stage.',
    lgePattern: 'Characteristic mid-wall LGE in the basal inferolateral wall.',
    mappingSignature: 'LOW native T1 (intracellular glycosphingolipid accumulation) with normal/pseudo-normalised T1 in fibrotic basal inferolateral wall; normal remote ECV.',
    redFlagsAndDistinguishingClues: [
      'Low native T1 distinguishes Fabry from HCM, hypertension, and amyloidosis even before LVH develops.',
      'Confirm biochemically (alpha-galactosidase A activity) and genetically (GLA sequencing).',
    ],
    guidelineAndStudyIds: ['scmr-eacvi-2017-mapping-consensus', 'esc-2023-cardiomyopathies'],
  },
  {
    id: 'cmp-acm',
    name: 'Arrhythmogenic Cardiomyopathy (ARVC / ACM)',
    morphologicalHallmarks: 'Regional RV akinesia, dyskinesia, or dyssynchronous contraction plus increased RVEDVi or reduced RVEF; left-dominant forms show LV non-ischaemic fibrosis.',
    lgePattern: 'Subepicardial/mid-wall LV LGE (often ring-like in DSP/FLNC) and/or RV free wall LGE (thin RV wall limits LGE resolution).',
    mappingSignature: 'Fibrofatty infiltration may show chemical-shift fat signal on T1 black-blood; regional wall motion on cine remains essential.',
    redFlagsAndDistinguishingClues: [
      'Never rely solely on qualitative intramyocardial fat on CMR without regional RV wall motion abnormalities and volumetric criteria.',
      'Integrate ECG (epsilon/TWI), Holter, family history, and genetic testing (Task Force / Padua criteria).',
    ],
    guidelineAndStudyIds: ['esc-2023-cardiomyopathies', 'scmr-2020-cmr-reference-ranges'],
  },
  {
    id: 'cmp-takotsubo',
    name: 'Takotsubo (Stress) Cardiomyopathy',
    morphologicalHallmarks: 'Circumferential apical (or mid-ventricular/basal) ballooning crossing multiple coronary territories with basal hyperkinesis.',
    lgePattern: 'Typically ABSENT LGE (distinguishing from LAD myocardial infarction and myocarditis).',
    mappingSignature: 'Marked circumferential regional myocardial oedema (elevated T2 / T2w-STIR matching ballooned territory) that resolves on follow-up CMR.',
    redFlagsAndDistinguishingClues: [
      'Core diagnostic triad: regional circumferential ballooning + matching T2 oedema + absence of significant LGE.',
      'Check early gadolinium enhancement for transient apical thrombus.',
    ],
    guidelineAndStudyIds: ['lake-louise-2018-myocarditis-cmr', 'scmr-2020-standardized-protocols'],
  },
  {
    id: 'cmp-hypertrabeculation',
    name: 'Excessive LV Trabeculation (formerly LVNC)',
    morphologicalHallmarks: 'Prominent apical/lateral endocardial trabecular meshwork with thin compacted epicardial layer (Petersen NC:C ratio >2.3 at end-diastole).',
    lgePattern: 'Usually absent in benign physiological hypertrabeculation; LGE presence predicts adverse arrhythmic/HF outcomes.',
    mappingSignature: 'Normal T1/T2 in benign variants (athletes, pregnancy); elevated ECV/LGE in true cardiomyopathic phenotype.',
    redFlagsAndDistinguishingClues: [
      'ESC 2023 Cardiomyopathy Guidelines classify excessive trabeculation as a phenotypic trait rather than a standalone cardiomyopathy.',
      'Risk is driven by LV dilatation, reduced LVEF, LGE, and genetic/familial context—not NC:C ratio alone.',
    ],
    guidelineAndStudyIds: ['esc-2023-cardiomyopathies', 'scmr-2020-standardized-postprocessing'],
  },
  {
    id: 'cmp-emf',
    name: 'Endomyocardial Fibrosis / Loeffler Endocarditis',
    morphologicalHallmarks: 'Apical cavity obliteration of LV and/or RV with preserved basal contractility and severe biatrial enlargement.',
    lgePattern: 'Classic "double-V" or "triple-layer" apical sign: bright subendocardial fibrous LGE lining the apex capped by a dark avascular overlying thrombus.',
    mappingSignature: 'Variable subendocardial oedema during acute eosinophilic necrosis; fibrotic endomyocardial thickening in chronic phase.',
    redFlagsAndDistinguishingClues: [
      'EGE cleanly delineates dark apical thrombus from bright underlying fibrotic endocardium.',
    ],
    guidelineAndStudyIds: ['scmr-2020-standardized-protocols'],
  },
  {
    id: 'cmp-iron',
    name: 'Iron Overload Cardiomyopathy',
    morphologicalHallmarks: 'Early silent diastolic/subclinical stage progressing to dilated biventricular systolic failure and arrhythmia if untreated.',
    lgePattern: 'LGE is typically absent or non-specific; standard LGE does NOT measure iron burden.',
    mappingSignature: '1.5T mid-septal T2* <20 ms indicates myocardial iron overload; <10 ms indicates severe overload with steep risk of HF/arrhythmia (Kirk et al., Circulation 2009). Native T1 is also markedly reduced.',
    redFlagsAndDistinguishingClues: [
      'Liver iron concentration correlates poorly with cardiac iron—dedicated cardiac 1.5T T2* is mandatory.',
      'Reversible with intensive iron chelation therapy; track serial 1.5T T2* longitudinally.',
    ],
    guidelineAndStudyIds: ['scmr-eacvi-2017-mapping-consensus', 'study-kirk-2009-t2star'],
  },
];

// ---------------------------------------------------------------------------
// SECTION 22, 24 & 25: STRESS PERFUSION, PERICARDIAL/CONGENITAL & SAFETY
// ---------------------------------------------------------------------------

export interface CmrSafetyProtocolCard {
  id: string;
  domain: 'CIED & Implants' | 'GBCA & Renal Safety' | 'Stress Agents' | 'Special Populations';
  title: string;
  protocolPoints: string[];
  criticalContraindications: string[];
  guidelineIds: string[];
}

export const CMR_SAFETY_MODULES: CmrSafetyProtocolCard[] = [
  {
    id: 'safety-cied',
    domain: 'CIED & Implants',
    title: 'MR-Conditional vs Non-Conditional CIEDs & Abandoned Leads',
    protocolPoints: [
      'Distinguish MR Safe (non-metallic/non-ferromagnetic), MR Conditional (safe only within specified field strength, SAR, gradient slew rate, and device programming), and MR Unsafe implants.',
      'HRS 2017 Consensus: MR-conditional systems require checklist verification, pre-scan interrogation, asynchronous pacing (DOO/VOO) if pacing-dependent or ODO/OVO if non-dependent, tachy-therapy disabled for ICDs, continuous ECG/SpO2 monitoring, and post-scan reprogramming.',
      'Non-conditional intact CIEDs without abandoned/epicardial leads can be scanned at 1.5T under strict institutional protocol (Class IIa).',
      'Use spoiled GRE cine and wideband PSIR-LGE to suppress metallic susceptibility voids and hyperintense false-scar artefacts.',
    ],
    criticalContraindications: [
      'Abandoned, fractured, or epicardial leads carry substantially elevated lead-tip RF heating risk (specialist risk–benefit protocol required; never scan routinely).',
      'Recent lead implantation (<6 weeks) unless urgent clinical indication with specialist oversight.',
    ],
    guidelineIds: ['hrs-2017-cied-mri-consensus'],
  },
  {
    id: 'safety-implants',
    domain: 'CIED & Implants',
    title: 'Coronary Stents, Prosthetic Valves, Clips & Metallic Foreign Bodies',
    protocolPoints: [
      'Modern coronary stents, bioprosthetic valves, mechanical heart valves (except rare early pre-1964 Starr–Edwards caged-ball models), sternal wires, and ASD/LAA occluders are generally MR Conditional at 1.5T and 3.0T immediately post-implantation.',
      'Always verify exact manufacturer model/year for neurovascular aneurysm clips, cochlear implants, neurostimulators, and ocular/orbital shrapnel.',
    ],
    criticalContraindications: [
      'Ferromagnetic intracranial aneurysm clips, non-conditional cochlear implants, and unscreened metallic intraocular foreign bodies (MR Unsafe).',
    ],
    guidelineIds: ['hrs-2017-cied-mri-consensus', 'scmr-2020-standardized-protocols'],
  },
  {
    id: 'safety-gbca',
    domain: 'GBCA & Renal Safety',
    title: 'ACR Group I / II / III Gadolinium-Based Contrast Agents & Kidney Safety',
    protocolPoints: [
      'ACR Group II agents (macrocyclic: gadobutrol, gadoterate meglumine, gadoteridol; plus linear ionic gadobenate dimeglumine) carry an exceedingly low risk (<0.07%) of Nephrogenic Systemic Fibrosis (NSF), even in stage 4/5 CKD (eGFR <30 mL/min/1.73m²) and dialysis.',
      'ACR/NKF 2021 Consensus: Use the lowest diagnostic dose of a Group II GBCA when clinically indicated; routine kidney-function screening is optional for Group II agents unless local policy mandates it.',
      'For patients with AKI or severe CKD where contrast risk outweighs benefit, consider non-contrast CMR (bSSFP cine + native T1 + T2 + T2* mapping + PC flow).',
      'Acknowledge trace gadolinium brain/tissue retention (higher with linear Group I agents than macrocyclic Group II agents) without confirmed clinical neurotoxicity.',
    ],
    criticalContraindications: [
      'ACR Group I linear non-ionic/ionic agents (gadodiamide, gadopentetate dimeglumine, gadoversetamide) are CONTRAINDICATED in AKI and CKD stage 4–5 (eGFR <30 mL/min/1.73m²) due to NSF risk.',
      'Prior severe anaphylactoid reaction to a specific GBCA.',
    ],
    guidelineIds: ['acr-nkf-2021-gbca-kidney'],
  },
  {
    id: 'safety-stress-agents',
    domain: 'Stress Agents',
    title: 'Vasodilator & Inotropic Stress Agents (Adenosine, Regadenoson, Dobutamine)',
    protocolPoints: [
      'Withhold caffeine and methylxanthines for ≥12–24 hours prior to adenosine/regadenoson stress perfusion to prevent false-negative exams.',
      'Verify splenic switch-off (attenuation of splenic perfusion at stress vs rest) as an internal marker of adequate adenosine response (not reliable for regadenoson).',
      'Have aminophylline immediately available for vasodilator reversal and IV beta-blocker for dobutamine reversal.',
    ],
    criticalContraindications: [
      'Adenosine/Regadenoson: 2nd/3rd-degree AV block or sick sinus syndrome without pacemaker, severe bronchospastic asthma/active wheeze (prefer regadenoson or dobutamine if mild COPD, avoid adenosine in active bronchospasm), SBP <90 mmHg, recent ACS (<48 h).',
      'Dobutamine: severe symptomatic AS, unstable angina, uncontrolled hypertension, significant LVOT obstruction, recent VT/VF.',
    ],
    guidelineIds: ['scmr-2020-standardized-protocols', 'esc-2024-ccs'],
  },
  {
    id: 'safety-pregnancy-claustrophobia',
    domain: 'Special Populations',
    title: 'Pregnancy, Lactation & Claustrophobia Management',
    protocolPoints: [
      'Non-contrast 1.5T CMR is safe during pregnancy when clinically indicated; avoid gadolinium contrast in pregnancy unless maternal clinical benefit unequivocally outweighs potential fetal risk (GBCA crosses placenta).',
      'Breastfeeding does NOT need to be interrupted after Group II GBCA (<0.04% maternal dose enters milk; <1% absorbed by infant gut).',
      'Manage claustrophobia with wide-bore 70 cm scanners, feet-first positioning, mirror goggles, coaching, and carefully monitored oral anxiolysis when needed.',
    ],
    criticalContraindications: [
      'Routine elective GBCA administration during pregnancy.',
      'Unmonitored sedation in unstable heart failure or severe aortic stenosis.',
    ],
    guidelineIds: ['acr-nkf-2021-gbca-kidney', 'scmr-2020-standardized-protocols'],
  },
];

// ---------------------------------------------------------------------------
// SECTION 26: STRUCTURED CMR INTERPRETATION FORM (30 FIELDS, 7 STATUSES)
// ---------------------------------------------------------------------------

export const CMR_STRUCTURED_STATUSES: CmrStructuredFieldStatus[] = [
  'Normal',
  'Abnormal',
  'Uncertain',
  'Not assessed',
  'Not assessable',
  'Sequence unavailable',
  'Additional imaging required',
];

export interface CmrStructuredFieldMeta {
  key: CmrStructuredFieldKey;
  label: string;
  section:
    | 'Study Setup & Quality'
    | 'Left Ventricle'
    | 'Right Ventricle & Atria'
    | 'Tissue Characterisation & Mapping'
    | 'LGE, Oedema & Perfusion'
    | 'Valves, Pericardium & Synthesis';
  placeholder: string;
}

export const CMR_STRUCTURED_INTERPRETATION_FIELDS: CmrStructuredFieldMeta[] = [
  { key: 'clinicalIndication', label: '1. Clinical indication', section: 'Study Setup & Quality', placeholder: 'Referral question, symptoms, and pre-test probability' },
  { key: 'imageQuality', label: '2. Image quality', section: 'Study Setup & Quality', placeholder: 'ECG gating quality, breath-hold consistency, artefacts' },
  { key: 'imagingPlanes', label: '3. Imaging planes', section: 'Study Setup & Quality', placeholder: 'e.g., 4CH, 2CH, 3CH, SAX stack (or single teaching plane)' },
  { key: 'availableSequences', label: '4. Available sequences', section: 'Study Setup & Quality', placeholder: 'e.g., bSSFP cine, PSIR-LGE, first-pass perfusion' },
  { key: 'lvSize', label: '5. LV size', section: 'Left Ventricle', placeholder: 'Qualitative cavity size or calibrated LVEDV / LVEDVi' },
  { key: 'lvWallThickness', label: '6. LV wall thickness', section: 'Left Ventricle', placeholder: 'Maximal wall thickness, symmetry, focal hypertrophy or thinning' },
  { key: 'lvSystolicFunction', label: '7. LV systolic function', section: 'Left Ventricle', placeholder: 'Global systolic function (qualitative or calibrated LVEF)' },
  { key: 'regionalWallMotion', label: '8. Regional wall motion', section: 'Left Ventricle', placeholder: 'AHA 17-segment normokinesis, hypokinesis, akinesis, dyskinesis' },
  { key: 'lvMass', label: '9. LV mass', section: 'Left Ventricle', placeholder: 'Qualitative hypertrophy vs calibrated LV mass / LVMI' },
  { key: 'rvSize', label: '10. RV size', section: 'Right Ventricle & Atria', placeholder: 'RV cavity size relative to LV / RVEDVi if calibrated' },
  { key: 'rvSystolicFunction', label: '11. RV systolic function', section: 'Right Ventricle & Atria', placeholder: 'Global RV longitudinal/radial function or calibrated RVEF' },
  { key: 'rvRegionalWallMotion', label: '12. RV regional wall motion', section: 'Right Ventricle & Atria', placeholder: 'Free wall / RVOT akinesia, dyskinesia, micro-aneurysms' },
  { key: 'leftAtrialAssessment', label: '13. Left atrial assessment', section: 'Right Ventricle & Atria', placeholder: 'LA size, thrombus screen, pulmonary vein drainage' },
  { key: 'rightAtrialAssessment', label: '14. Right atrial assessment', section: 'Right Ventricle & Atria', placeholder: 'RA size, interatrial septum, IVC/SVC' },
  { key: 'nativeT1', label: '15. Native T1', section: 'Tissue Characterisation & Mapping', placeholder: 'Value vs scanner-specific reference range (or Sequence unavailable)' },
  { key: 't2Assessment', label: '16. T2 assessment', section: 'Tissue Characterisation & Mapping', placeholder: 'T2 mapping / T2w-STIR myocardial oedema assessment' },
  { key: 't2StarAssessment', label: '17. T2* assessment', section: 'Tissue Characterisation & Mapping', placeholder: '1.5T mid-septal T2* (ms) if acquired' },
  { key: 'ecv', label: '18. ECV', section: 'Tissue Characterisation & Mapping', placeholder: 'Extracellular volume (%) with haematocrit date if available' },
  { key: 'lgePresence', label: '19. LGE presence', section: 'LGE, Oedema & Perfusion', placeholder: 'Present / absent / sequence unavailable' },
  { key: 'lgeDistribution', label: '20. LGE distribution', section: 'LGE, Oedema & Perfusion', placeholder: 'Subendocardial, transmural, mid-wall, subepicardial, global, RV insertion' },
  { key: 'lgeTransmurality', label: '21. LGE transmurality', section: 'LGE, Oedema & Perfusion', placeholder: '0%, 1–25%, 26–50%, 51–75%, 76–100% by territory' },
  { key: 'scarBurden', label: '22. Scar burden', section: 'LGE, Oedema & Perfusion', placeholder: 'Qualitative extent or quantitative % LV mass (if calibrated)' },
  { key: 'myocardialOedema', label: '23. Myocardial oedema', section: 'LGE, Oedema & Perfusion', placeholder: 'Regional or global oedema distribution' },
  { key: 'perfusion', label: '24. Perfusion', section: 'LGE, Oedema & Perfusion', placeholder: 'Stress/rest inducible defect vs matched scar vs dark-rim artefact' },
  { key: 'valvularFindings', label: '25. Valvular findings', section: 'Valves, Pericardium & Synthesis', placeholder: 'Leaflet morphology, dephasing jets, SAM, PC-CMR RF if available' },
  { key: 'pericardialFindings', label: '26. Pericardial findings', section: 'Valves, Pericardium & Synthesis', placeholder: 'Thickness, effusion, ventricular interdependence, pericardial LGE' },
  { key: 'greatVessels', label: '27. Great vessels', section: 'Valves, Pericardium & Synthesis', placeholder: 'Aortic root, ascending/descending aorta, main PA' },
  { key: 'otherStructuralFindings', label: '28. Other structural findings', section: 'Valves, Pericardium & Synthesis', placeholder: 'Intracardiac thrombus, masses, shunts, extracardiac findings' },
  { key: 'overallClinicalInterpretation', label: '29. Overall clinical interpretation', section: 'Valves, Pericardium & Synthesis', placeholder: 'Synthesised imaging diagnosis with limitations disclosed' },
  { key: 'differentialDiagnosesAndFurtherInvestigations', label: '30. Differential diagnoses and further investigations', section: 'Valves, Pericardium & Synthesis', placeholder: 'Ranked differentials and recommended next steps (biopsy, genetics, PET, echo, haemodynamics)' },
];

export function createEmptyStructuredCmrInterpretation(): StructuredCmrInterpretation {
  const result = {} as StructuredCmrInterpretation;
  for (const field of CMR_STRUCTURED_INTERPRETATION_FIELDS) {
    result[field.key] = { status: 'Not assessed', notes: '' };
  }
  return result;
}

// ---------------------------------------------------------------------------
// SECTION 29: 75-QUESTION FINAL CMR BLUEPRINT (30-ITEM PILOT AUTHORED IN PHASE 5B)
// ---------------------------------------------------------------------------

export interface CmrBlueprintCategoryAllocation {
  category: CmrCurriculumCategory;
  targetFinalCount: number;
  pilotAuthoredTarget: number;
  description: string;
}

export const CMR_75_QUESTION_BLUEPRINT: CmrBlueprintCategoryAllocation[] = [
  {
    category: 'CMR physics, sequences and imaging planes',
    targetFinalCount: 10,
    pilotAuthoredTarget: 4,
    description: 'Relaxation physics, TI nulling, PSIR, ECG gating, field strength trade-offs, artefacts, and standard imaging planes.',
  },
  {
    category: 'Ventricular volumes and function',
    targetFinalCount: 10,
    pilotAuthoredTarget: 4,
    description: 'Short-axis Simpson disk summation, LV/RV EF, stroke volume, cardiac index, BSA indexing, mass, and basal slice rules.',
  },
  {
    category: 'Ischaemic heart disease and viability',
    targetFinalCount: 10,
    pilotAuthoredTarget: 4,
    description: 'Subendocardial vs transmural LGE, MVO, apical thrombus, Kim transmurality, and REVIVED-BCIS2 / STICH nuance.',
  },
  {
    category: 'Myocarditis and inflammatory disease',
    targetFinalCount: 10,
    pilotAuthoredTarget: 3,
    description: 'Updated 2018 Lake Louise Criteria (T1 + T2 criteria), subepicardial LGE, and pericardial inflammation.',
  },
  {
    category: 'Cardiomyopathies and infiltrative disease',
    targetFinalCount: 15,
    pilotAuthoredTarget: 6,
    description: 'HCM (≥15% LGE), DCM (mid-wall fibrosis), Amyloidosis (AL vs ATTR workflow), Sarcoidosis, Fabry, ACM/ARVC, Danon/phenocopies.',
  },
  {
    category: 'T1, T2, T2* mapping and ECV',
    targetFinalCount: 10,
    pilotAuthoredTarget: 4,
    description: 'ECV calculation & haematocrit handling, native T1 signatures, 1.5T T2* iron cut-offs & 3.0T safeguard.',
  },
  {
    category: 'Pericardial, congenital and valvular disease',
    targetFinalCount: 5,
    pilotAuthoredTarget: 3,
    description: 'Constrictive pericarditis ventricular interdependence, PC-CMR regurgitant fraction, VENC aliasing, and Qp:Qs shunt ratios.',
  },
  {
    category: 'Stress perfusion and clinical indications',
    targetFinalCount: 5,
    pilotAuthoredTarget: 2,
    description: 'CE-MARC / MR-INFORM stress CMR pathways, dark-rim artefacts, HRS CIED MRI safety, and ACR-NKF Group II GBCA rules.',
  },
];
