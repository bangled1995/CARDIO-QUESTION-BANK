import type { CardiologyQuestionDifficulty } from '../types/cardiology.ts';
import type { EchoStandardView, EchoStructuredFieldKey, StructuredEchoInterpretation } from '../types/echo.ts';
import type { EchoCurriculumCategory200 } from '../types/echoQuestions.ts';

export interface EchoCurriculumTopic {
  id: string;
  title: string;
  domain: EchoCurriculumDomainId;
  summary: string;
  learningObjectives: Record<CardiologyQuestionDifficulty, string>;
  verifiedGuidelineIds: string[];
  unverifiedConsensusNeeded?: string[];
}

export type EchoCurriculumDomainId =
  | 'standard_imaging'
  | 'chamber_quantification'
  | 'diastolic_function'
  | 'valvular_heart_disease'
  | 'other_clinical_domains';

export interface EchoCurriculumDomain {
  id: EchoCurriculumDomainId;
  title: string;
  description: string;
  examAlignment: string;
  topics: EchoCurriculumTopic[];
}

export interface EchoStandardViewGuide {
  view: EchoStandardView;
  acousticWindow: 'Parasternal' | 'Apical' | 'Subcostal' | 'Suprasternal';
  probePositionAndMarker: string;
  primaryStructuresVisualised: string[];
  keyClinicalAssessments: string[];
  commonPitfalls: string[];
}

export interface EchoGuidelineLinkageEntry {
  id: string;
  domainLabel: string;
  verifiedRegistryIds: string[];
  supersededRegistryIds?: string[];
  missingConsensusStatus?: string;
}

export const ECHO_TARGET_QUESTION_COUNT = 200 as const;

export interface Echo200CurriculumTarget {
  category: EchoCurriculumCategory200;
  targetCount: number;
  scopeSummary: string;
}

/**
 * Authoritative Phase 4D 200-Question Echocardiography Curriculum Blueprint.
 * Sum of targets = 200 exactly.
 */
export const ECHO_200_QUESTION_CURRICULUM: readonly Echo200CurriculumTarget[] = [
  {
    category: 'Standard views and anatomy',
    targetCount: 20,
    scopeSummary: 'TTE acoustic windows, probe orientation, anatomical landmarks, normal variants, and acquisition pitfalls.',
  },
  {
    category: 'LV systolic function and wall motion',
    targetCount: 25,
    scopeSummary: 'Biplane Simpson LVEF, linear/volumetric remodelling, LV mass/RWT, 17-segment RWMA, WMSI, and haemodynamic SV/CO.',
  },
  {
    category: 'Diastolic function',
    targetCount: 20,
    scopeSummary: 'ASE 2025 multiparametric diastolic grading, LA volume indexing, LARS, filling pressures, AF, and HFpEF.',
  },
  {
    category: 'Valvular heart disease',
    targetCount: 45,
    scopeSummary: 'AS (HG, LF-LG, paradoxical), AR, MS (PHT/planimetry/continuity), primary & secondary MR (PISA/EROA/RVol/RF), TR, and prosthetic valves.',
  },
  {
    category: 'RV function and pulmonary hypertension',
    targetCount: 20,
    scopeSummary: 'RV FAC, TAPSE, RV S′, RV free-wall strain, RV-PA coupling, RVSP/PASP, IVC/RAP, and 2022 ESC/ERS + ASE 2025 PH probability.',
  },
  {
    category: 'Cardiomyopathies and strain',
    targetCount: 20,
    scopeSummary: 'HCM (SAM, LVOT obstruction, mid-ventricular obstruction, apical aneurysm), DCM, amyloidosis, Takotsubo, and GLS / cardio-oncology CTRCD.',
  },
  {
    category: 'Pericardial disease',
    targetCount: 15,
    scopeSummary: 'Pericardial effusion vs pleural effusion, cardiac tamponade haemodynamics, and constrictive vs restrictive differentiation.',
  },
  {
    category: 'Endocarditis and cardiac masses',
    targetCount: 10,
    scopeSummary: 'Native and prosthetic vegetations, periannular abscess, intracardiac thrombi, tumours, and extracardiac mimics (e.g. hiatal hernia).',
  },
  {
    category: 'Congenital and aortic disease',
    targetCount: 10,
    scopeSummary: 'ASD/VSD/shunts, congenital mitral/aortic anomalies, bicuspid aortopathy, aortic root dimensions, and acute aortic syndromes.',
  },
  {
    category: 'TOE, stress and structural imaging',
    targetCount: 15,
    scopeSummary: 'Exercise/dobutamine stress echo, dynamic intraventricular gradients, TOE selection, 3D echo, and structural intervention guidance.',
  },
];

/**
 * Verified linkage between Echocardiography curriculum domains and verified ESC,
 * ACC/AHA, ASE, and EACVI guidelines in CARDIOLOGY_GUIDELINES_REGISTRY.
 * Superseded historical documents are explicitly flagged.
 */
export const ECHO_GUIDELINE_LINKAGE: readonly EchoGuidelineLinkageEntry[] = [
  {
    id: 'echo-guide-vhd',
    domainLabel: 'Valvular Heart Disease, Stenosis, Native Regurgitation & Prosthetic Valves',
    verifiedRegistryIds: [
      'esc-eacts-2025-vhd',
      'acc-aha-2020-vhd',
      'eae-ase-2009-valve-stenosis',
      'ase-2017-native-regurgitation',
      'ase-2024-prosthetic-valves',
    ],
    supersededRegistryIds: ['esc-eacts-2021-vhd'],
  },
  {
    id: 'echo-guide-chambers',
    domainLabel: 'Chamber Quantification, Strain & Heart Failure Phenotyping',
    verifiedRegistryIds: [
      'ase-eacvi-2015-chamber-quantification',
      'eacvi-ase-2015-strain-standardization',
      'esc-2023-hf-update',
      'aha-acc-hfsa-2022-hf',
      'esc-2022-cardio-oncology',
    ],
  },
  {
    id: 'echo-guide-diastology',
    domainLabel: 'LV Diastolic Function & Filling Pressure Assessment (ASE 2025 Update)',
    verifiedRegistryIds: ['ase-2025-diastolic-function', 'esc-2023-hf-update', 'aha-acc-hfsa-2022-hf'],
    supersededRegistryIds: ['ase-eacvi-2016-diastolic-function'],
  },
  {
    id: 'echo-guide-ph-rv',
    domainLabel: 'Pulmonary Hypertension & Right Heart Haemodynamics (ASE 2025 & ESC/ERS 2022)',
    verifiedRegistryIds: ['ase-2025-right-heart-ph', 'esc-ers-2022-ph'],
  },
  {
    id: 'echo-guide-cardiomyopathy',
    domainLabel: 'Cardiomyopathies (HCM, DCM, NDLVC, ARVC, RCM)',
    verifiedRegistryIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm', 'eacvi-ase-2015-strain-standardization'],
  },
  {
    id: 'echo-guide-pericardium',
    domainLabel: 'Pericardial Effusion, Tamponade & Constrictive Pericarditis',
    verifiedRegistryIds: ['esc-2025-myo-peri'],
  },
  {
    id: 'echo-guide-aorta',
    domainLabel: 'Aortic Root, Thoracic Aorta & Acute Aortic Syndromes',
    verifiedRegistryIds: ['esc-2024-paad'],
  },
  {
    id: 'echo-guide-endocarditis',
    domainLabel: 'Infective Endocarditis, Vegetations & Prosthetic Complications',
    verifiedRegistryIds: ['esc-2023-endocarditis', 'esc-eacts-2025-vhd', 'ase-2024-prosthetic-valves'],
  },
  {
    id: 'echo-guide-stress-ccs',
    domainLabel: 'Stress Echocardiography, TOE & Chronic Coronary Syndromes',
    verifiedRegistryIds: ['ase-2020-stress-echo', 'esc-2024-ccs', 'aha-acc-2023-ccd'],
  },
];

export const ECHO_STANDARD_VIEW_GUIDES: readonly EchoStandardViewGuide[] = [
  {
    view: 'Parasternal long-axis (PLAX)',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'Left 3rd–4th intercostal space, parasternal border; orientation marker toward right shoulder.',
    primaryStructuresVisualised: [
      'RV outflow tract (anterior)',
      'Interventricular septum & inferolateral (posterior) LV wall',
      'LVOT, aortic valve (RCC & NCC), aortic root & proximal ascending aorta',
      'Mitral valve (A2/P2 scallops), left atrium, coronary sinus & descending thoracic aorta',
    ],
    keyClinicalAssessments: [
      'LV internal dimensions and basal septal/inferolateral wall thickness (perpendicular to long axis)',
      'Aortic root geometry (annulus, sinuses of Valsalva, sinotubular junction, proximal ascending aorta)',
      'Pericardial vs pleural effusion differentiation relative to the descending thoracic aorta',
      'SAM of the mitral valve, bicuspid doming, mitral prolapse/flail, and colour Doppler jets',
    ],
    commonPitfalls: [
      'Oblique foreshortened cuts overestimate LV wall thickness and distort LVOT diameter',
      'Confusing epicardial fat pad or pleural effusion with pericardial effusion',
    ],
  },
  {
    view: 'Parasternal RV inflow',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'From PLAX, tilt probe medially and inferiorly toward the right hip.',
    primaryStructuresVisualised: [
      'Right atrium, coronary sinus ostium, and Eustachian valve',
      'Tricuspid valve (anterior and posterior/septal leaflets)',
      'Right ventricular inflow tract',
    ],
    keyClinicalAssessments: [
      'Tricuspid regurgitation alignment for CW Doppler peak velocity',
      'Tricuspid leaflet pathology (endocarditis, carcinoid, pacemaker lead interaction)',
    ],
    commonPitfalls: [
      'Incomplete Doppler alignment across eccentric tricuspid regurgitation jets',
    ],
  },
  {
    view: 'Parasternal RV outflow',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'From PLAX, tilt probe superiorly and laterally toward the left shoulder.',
    primaryStructuresVisualised: [
      'Right ventricular outflow tract (RVOT)',
      'Pulmonary valve and main pulmonary artery',
    ],
    keyClinicalAssessments: [
      'Pulmonary valve stenosis/regurgitation CW and PW Doppler',
      'RVOT Doppler acceleration time and systolic notching in pulmonary hypertension',
    ],
    commonPitfalls: [
      'Lung artefact obscuring the pulmonary valve cusps in hyperinflated chests',
    ],
  },
  {
    view: 'Parasternal short-axis — Great vessels / aortic valve',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'Rotate 90° clockwise from PLAX (marker toward left shoulder), tilted toward the base.',
    primaryStructuresVisualised: [
      'Aortic valve cusps (RCC, LCC, NCC — Mercedes-Benz sign in diastole)',
      'Left atrium, interatrial septum, right atrium, tricuspid valve',
      'RVOT, pulmonary valve, main and proximal branch pulmonary arteries',
    ],
    keyClinicalAssessments: [
      'Aortic valve morphology (tricuspid vs bicuspid raphe) and cusp calcification',
      'RVOT/PA Doppler and left/right coronary artery ostia orientation',
    ],
    commonPitfalls: [
      'Misdiagnosing a heavily calcified bicuspid valve raphe as a tricuspid commissure without systolic opening assessment',
    ],
  },
  {
    view: 'Parasternal short-axis — Mitral valve',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'Tilt slightly more apically from the basal PSAX plane.',
    primaryStructuresVisualised: [
      'Mitral valve orifice (fish-mouth appearance), anterior & posterior leaflets, commissures',
      'Basal LV myocardial segments and crescentic right ventricle',
    ],
    keyClinicalAssessments: [
      'Direct mitral valve area planimetry in rheumatic mitral stenosis (strictly at leaflet tips)',
      'Mitral leaflet cleft, commissural fusion, or prolapsing scallop localisation',
    ],
    commonPitfalls: [
      'Measuring mitral planimetry proximal to the leaflet tips overestimates true orifice area',
    ],
  },
  {
    view: 'Parasternal short-axis — Papillary muscle',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'Tilt further apically to the mid-ventricular level showing anterolateral and posteromedial papillary muscles.',
    primaryStructuresVisualised: [
      'Mid-LV 6 myocardial segments (anterior, anteroseptal, inferoseptal, inferior, inferolateral, anterolateral)',
      'Anterolateral and posteromedial papillary muscles; interventricular septal curvature',
    ],
    keyClinicalAssessments: [
      'Mid-ventricular regional wall motion and radial thickening',
      'Diastolic vs systolic D-shaped septum (RV volume vs pressure overload)',
    ],
    commonPitfalls: [
      'Off-axis oval cross-section mimicking D-shaped septal flattening',
    ],
  },
  {
    view: 'Parasternal short-axis — Apical',
    acousticWindow: 'Parasternal',
    probePositionAndMarker: 'Tilt toward the apex distal to the papillary muscles.',
    primaryStructuresVisualised: [
      'Apical LV 4 segments (anterior, septal, inferior, lateral)',
      'Apical endocardium for thrombus or apical HCM hypertrophy',
    ],
    keyClinicalAssessments: [
      'Apical akinesis/dyskinesis (LAD territory or Takotsubo cardiomyopathy)',
      'Apical trabeculations and hypertrophy patterns',
    ],
    commonPitfalls: [
      'Near-field clutter mimicking apical mural thrombus without multi-plane/contrast confirmation',
    ],
  },
  {
    view: 'Apical 4-chamber (A4C)',
    acousticWindow: 'Apical',
    probePositionAndMarker: 'Apex beat (left 5th intercostal space, mid-clavicular line); marker toward patient’s left flank (~3 o’clock).',
    primaryStructuresVisualised: [
      'LV (inferoseptal and anterolateral walls) and RV (free wall)',
      'Left atrium, right atrium, interatrial septum, mitral and tricuspid valves',
      'Pulmonary vein ostia (posterior LA)',
    ],
    keyClinicalAssessments: [
      'Biplane Simpson LV EDV/ESV/LVEF (first orthogonal plane) and LA volume',
      'Mitral inflow PW Doppler (E, A, DT), septal & lateral TDI e′, and TR CW Doppler',
      'RV basal/mid diameters, TAPSE, RV S′, and fractional area change (RV-focused A4C)',
    ],
    commonPitfalls: [
      'Apical foreshortening artificially inflates LVEF and misrepresents true apex motion',
      'Measuring RV size from standard LV-focused A4C instead of an RV-focused view',
    ],
  },
  {
    view: 'Apical 5-chamber (A5C)',
    acousticWindow: 'Apical',
    probePositionAndMarker: 'From A4C, tilt transducer anteriorly (tail down) to bring the LVOT and aortic valve into view.',
    primaryStructuresVisualised: [
      'Four chambers plus LVOT, aortic valve, and proximal ascending aorta',
    ],
    keyClinicalAssessments: [
      'LVOT PW Doppler VTI and aortic valve CW Doppler peak velocity / mean gradient',
      'Dynamic LVOT obstruction (dagger-shaped CW envelope) in HCM',
    ],
    commonPitfalls: [
      'Confusing mitral regurgitation CW jet with aortic stenosis CW jet (compare timing and onset relative to QRS)',
    ],
  },
  {
    view: 'Apical 2-chamber (A2C)',
    acousticWindow: 'Apical',
    probePositionAndMarker: 'Rotate ~60° counter-clockwise from A4C until the RV disappears.',
    primaryStructuresVisualised: [
      'LV inferior and anterior walls',
      'Left atrium, left atrial appendage, mitral valve, and coronary sinus',
    ],
    keyClinicalAssessments: [
      'Orthogonal plane for biplane Simpson LVEF and LA volume quantification',
      'LAD (anterior) and RCA/LCx (inferior) territory regional wall motion',
    ],
    commonPitfalls: [
      'Incomplete rotation leaving part of the septum or RV visible',
    ],
  },
  {
    view: 'Apical 3-chamber / long-axis (A3C / APLAX)',
    acousticWindow: 'Apical',
    probePositionAndMarker: 'Rotate a further ~60° counter-clockwise from A2C (~120° total from A4C) to display the LVOT and aortic valve.',
    primaryStructuresVisualised: [
      'LV anteroseptal and inferolateral walls',
      'Mitral valve, LVOT, aortic valve, proximal ascending aorta, and left atrium',
    ],
    keyClinicalAssessments: [
      'Alternative coaxial alignment for LVOT PW and aortic valve CW Doppler',
      'Regional wall motion in anteroseptal and inferolateral territories',
    ],
    commonPitfalls: [
      'Forgetting to interrogate A3C/right parasternal window when A5C underestimates AS severity',
    ],
  },
  {
    view: 'Subcostal 4-chamber',
    acousticWindow: 'Subcostal',
    probePositionAndMarker: 'Subxiphoid position pressed gently beneath costal margin; marker toward patient’s left (~3 o’clock).',
    primaryStructuresVisualised: [
      'All four chambers viewed through the liver acoustic window',
      'Interatrial septum oriented perpendicular to the ultrasound beam',
      'Pericardium adjacent to RV free wall and RA',
    ],
    keyClinicalAssessments: [
      'Atrial septal defect (ASD) detection without apical echo drop-out',
      'Pericardial effusion size and diastolic RA/RV collapse in tamponade',
      'Critical rescue window in COPD, ventilated, or trauma patients',
    ],
    commonPitfalls: [
      'Excessive transducer pressure causing patient discomfort or distorting superficial RV free wall',
    ],
  },
  {
    view: 'Subcostal IVC',
    acousticWindow: 'Subcostal',
    probePositionAndMarker: 'From subcostal 4-chamber, rotate ~90° counter-clockwise (marker toward head / 12 o’clock) and angle slightly right.',
    primaryStructuresVisualised: [
      'Inferior vena cava entering right atrium and hepatic vein confluence',
    ],
    keyClinicalAssessments: [
      'IVC diameter (1–2 cm from RA junction) and inspiratory sniff collapsibility for RAP estimation',
      'Hepatic vein PW Doppler systolic flow reversal in severe TR or constrictive physiology',
    ],
    commonPitfalls: [
      'Confusing abdominal aorta (pulsatile, thick-walled, coeliac/SMA branches) with IVC',
      'Translational movement during deep inspiration creating false apparent collapse',
    ],
  },
  {
    view: 'Suprasternal notch',
    acousticWindow: 'Suprasternal',
    probePositionAndMarker: 'Suprasternal notch angled inferiorly toward the mediastinum; marker toward left shoulder/back (~1–2 o’clock).',
    primaryStructuresVisualised: [
      'Ascending aorta, transverse aortic arch, arch branches (innominate, left carotid, left subclavian)',
      'Proximal descending thoracic aorta and right pulmonary artery in cross-section',
    ],
    keyClinicalAssessments: [
      'Holodiastolic flow reversal in the proximal descending aorta (severe aortic regurgitation)',
      'Aortic coarctation CW Doppler sawtooth gradient and intimal dissection flap screening',
    ],
    commonPitfalls: [
      'Suboptimal alignment or patient neck extension intolerance limiting descending aorta Doppler quality',
    ],
  },
];

export const ECHO_CURRICULUM_DOMAINS: readonly EchoCurriculumDomain[] = [
  {
    id: 'standard_imaging',
    title: '1. Standard Imaging Windows & Views',
    description:
      'Systematic transthoracic acquisition planes, anatomical orientation, acoustic window optimisation, and image quality recognition.',
    examAlignment: 'EECC · EACVI Adult TTE · US Adult Echo Boards',
    topics: [
      {
        id: 'std-parasternal',
        title: 'Parasternal Long-Axis, RV Inflow/Outflow & Short-Axis Levels',
        domain: 'standard_imaging',
        summary:
          'PLAX, RV inflow, RV outflow, and four PSAX levels (great vessels/aortic valve, mitral valve, papillary muscles, apex).',
        learningObjectives: {
          Foundation: 'Identify primary chambers, valves, and coronary/pericardial landmarks in PLAX and all four PSAX planes.',
          Advanced: 'Recognise off-axis foreshortening, septal flattening mechanics, and orthogonal multi-plane valve localisation.',
          'Specialist / Board Examination':
            'Integrate multi-window parasternal findings to localise complex lesions (bicuspid raphes, VSDs, pericardial vs pleural effusions, aortic root pathology).',
        },
        verifiedGuidelineIds: ['esc-eacts-2025-vhd', 'esc-2025-myo-peri'],
      },
      {
        id: 'std-apical',
        title: 'Apical 4-Chamber, 5-Chamber, 2-Chamber & 3-Chamber Views',
        domain: 'standard_imaging',
        summary:
          'Standard apical imaging planes for chamber quantification, regional wall motion (17-segment model), and coaxial Doppler alignment.',
        learningObjectives: {
          Foundation: 'Distinguish walls and valve scallops across A4C, A5C, A2C, and A3C.',
          Advanced: 'Avoid apical foreshortening and optimise RV-focused A4C and coaxial LVOT/AV Doppler angles.',
          'Specialist / Board Examination':
            'Reconcile discordant Doppler jets across apical and non-apical windows in complex multi-valvular disease.',
        },
        verifiedGuidelineIds: ['esc-eacts-2025-vhd', 'esc-2024-ccs'],
      },
      {
        id: 'std-subcostal-suprasternal',
        title: 'Subcostal 4-Chamber, Subcostal IVC & Suprasternal Notch',
        domain: 'standard_imaging',
        summary:
          'Essential acoustic windows for interatrial septum, pericardial tamponade, IVC/hepatic vein haemodynamics, and aortic arch pathology.',
        learningObjectives: {
          Foundation: 'Acquire and distinguish IVC from abdominal aorta and evaluate pericardial space in subcostal views.',
          Advanced: 'Assess holodiastolic descending aortic flow reversal and hepatic vein Doppler waveforms.',
          'Specialist / Board Examination':
            'Integrate subcostal and suprasternal haemodynamics in tamponade, constriction, coarctation, and severe AR.',
        },
        verifiedGuidelineIds: ['esc-2025-myo-peri', 'esc-2024-paad'],
      },
    ],
  },
  {
    id: 'chamber_quantification',
    title: '2. Chamber Quantification',
    description:
      'Linear, volumetric, systolic, regional, and right-heart quantification principles with strict calibration awareness.',
    examAlignment: 'EACVI / ASE Chamber Quantification · EECC · Fellowship Boards',
    topics: [
      {
        id: 'ch-lv-dimensions-ef',
        title: 'LV Internal Dimensions, Wall Thickness, Mass & Biplane Simpson LVEF',
        domain: 'chamber_quantification',
        summary:
          'End-diastolic and end-systolic linear dimensions, relative wall thickness, concentric vs eccentric remodelling, and biplane volumetric LVEF.',
        learningObjectives: {
          Foundation: 'Define end-diastole and end-systole accurately and avoid foreshortened LV linear/volumetric measurements.',
          Advanced: 'Apply biplane Simpson endocardial tracing principles and recognise when ultrasound enhancing agents are indicated.',
          'Specialist / Board Examination':
            'Interpret discordant LVEF, stroke volume index, and hypertrophy patterns across HFrEF, HFmrEF, HFpEF, amyloidosis, and HCM.',
        },
        verifiedGuidelineIds: ['ase-eacvi-2015-chamber-quantification', 'esc-2023-hf-update', 'aha-acc-hfsa-2022-hf', 'esc-2023-cardiomyopathies'],
      },
      {
        id: 'ch-rwma-gls',
        title: 'Regional Wall Motion Abnormalities & Global Longitudinal Strain (GLS)',
        domain: 'chamber_quantification',
        summary:
          'Correlating 17-segment LV wall motion with coronary territories and integrating GLS in cardio-oncology and infiltrative cardiomyopathies.',
        learningObjectives: {
          Foundation: 'Grade wall motion (normokinetic, hypokinetic, akinetic, dyskinetic, aneurysmal) across standard coronary territories.',
          Advanced: 'Recognise non-coronary patterns (Takotsubo, LBBB dyssynchrony, apical sparing in cardiac amyloidosis).',
          'Specialist / Board Examination':
            'Apply GLS surveillance criteria in cardio-oncology (CTRCD) and subclinical systolic dysfunction in valvular disease.',
        },
        verifiedGuidelineIds: ['esc-2022-cardio-oncology', 'esc-2023-cardiomyopathies', 'esc-2023-acs'],
      },
      {
        id: 'ch-atria-rv',
        title: 'LA Volume, RA Area & RV Systolic Function (TAPSE, RV S′, FAC)',
        domain: 'chamber_quantification',
        summary:
          'Biplane left atrial volume index, right atrial area, RV basal/mid linear dimensions, TAPSE, tricuspid annular S′, and RV fractional area change.',
        learningObjectives: {
          Foundation: 'Identify RV dilation relative to LV and perform standard TAPSE and RV S′ measurements.',
          Advanced: 'Differentiate acute vs chronic RV pressure overload (McConnell sign, RV free wall hypertrophy, septal flattening).',
          'Specialist / Board Examination':
            'Integrate right heart dimensions and RV-PA coupling parameters into PH, PE, and tricuspid intervention decisions.',
        },
        verifiedGuidelineIds: ['ase-2025-right-heart-ph', 'ase-eacvi-2015-chamber-quantification', 'esc-ers-2022-ph', 'esc-eacts-2025-vhd'],
      },
    ],
  },
  {
    id: 'diastolic_function',
    title: '3. Diastolic Function & Filling Pressures',
    description:
      'Multiparametric evaluation of LV relaxation, left atrial pressure, and special rhythm/structural exceptions.',
    examAlignment: 'EACVI / ASE Diastology · HFpEF Board Core',
    topics: [
      {
        id: 'diast-mitral-tdi',
        title: 'Mitral Inflow (E, A, E/A, DT), Tissue Doppler (e′, E/e′) & Pulmonary Venous Flow',
        domain: 'diastolic_function',
        summary:
          'Integrating transmitral PW Doppler, septal/lateral TDI e′, E/e′, TR peak velocity, LAVI, and pulmonary vein S/D and Ar-A duration.',
        learningObjectives: {
          Foundation: 'Distinguish impaired relaxation, pseudonormal, and restrictive mitral inflow patterns.',
          Advanced: 'Use E/e′, TR velocity, and LA volume to grade diastolic dysfunction and estimate LV filling pressures.',
          'Specialist / Board Examination':
            'Recognise when E/e′ is unreliable (mitral annular calcification, mitral stenosis, LBBB, constrictive pericarditis annulus reversus) and apply alternative filling pressure markers.',
        },
        verifiedGuidelineIds: ['ase-2025-diastolic-function', 'esc-2023-hf-update', 'aha-acc-hfsa-2022-hf', 'esc-2025-myo-peri'],
      },
      {
        id: 'diast-af-special',
        title: 'Diastolic Assessment in Atrial Fibrillation & Special Populations',
        domain: 'diastolic_function',
        summary:
          'Beat-to-beat averaging across irregular RR cycles, septal E/e′, mitral deceleration time, IVRT, and pulmonary vein diastolic deceleration.',
        learningObjectives: {
          Foundation: 'Explain why E/A ratio cannot be measured in atrial fibrillation and why single-beat sampling is error-prone.',
          Advanced: 'Select representative beats with matched RR intervals and integrate E/e′, TR velocity, and deceleration time.',
          'Specialist / Board Examination':
            'Evaluate filling pressures in AF, HCM, cardiac amyloidosis, and restrictive vs constrictive haemodynamics.',
        },
        verifiedGuidelineIds: ['esc-2024-af', 'esc-2023-cardiomyopathies'],
      },
    ],
  },
  {
    id: 'valvular_heart_disease',
    title: '4. Valvular Heart Disease',
    description:
      'Aetiology, mechanism, multiparametric severity grading, haemodynamic pitfalls, and Heart Team intervention triggers.',
    examAlignment: '2025 ESC/EACTS VHD · 2020 ACC/AHA VHD · EACVI/ASE',
    topics: [
      {
        id: 'vhd-aortic',
        title: 'Aortic Stenosis (High-Gradient, Low-Flow Low-Gradient, Paradoxical) & Aortic Regurgitation',
        domain: 'valvular_heart_disease',
        summary:
          'Continuity equation AVA, DVI, mean gradient, Vmax, low-dose dobutamine stress echo, calcium scoring correlation, and AR PHT/vena contracta/descending aortic flow reversal.',
        learningObjectives: {
          Foundation: 'Measure LVOT diameter, LVOT VTI, and AV CW VTI accurately and identify key AR qualitative/quantitative markers.',
          Advanced: 'Recognise LVOT diameter squaring errors, pressure recovery, and non-apical (right parasternal) window interrogation.',
          'Specialist / Board Examination':
            'Distinguish true-severe vs pseudo-severe low-flow low-gradient AS, discordant gradients, and Heart Team TAVI vs SAVR intervention criteria.',
        },
        verifiedGuidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'eae-ase-2009-valve-stenosis'],
      },
      {
        id: 'vhd-mitral',
        title: 'Mitral Stenosis & Primary vs Secondary Mitral Regurgitation',
        domain: 'valvular_heart_disease',
        summary:
          'Rheumatic commissural fusion vs degenerative MAC, planimetry vs PHT, Carpentier classification, PISA/EROA/regurgitant volume, and TEER anatomical suitability.',
        learningObjectives: {
          Foundation: 'Differentiate primary (organic) from secondary (functional) MR and identify mitral stenosis doming.',
          Advanced: 'Identify pitfalls of PHT (coexistent AR, post-PMBC) and PISA in eccentric/non-holosystolic MR jets.',
          'Specialist / Board Examination':
            'Apply ESC/EACTS vs ACC/AHA surgical and transcatheter (TEER) intervention criteria in primary and atrial/ventricular secondary MR.',
        },
        verifiedGuidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'eae-ase-2009-valve-stenosis'],
      },
      {
        id: 'vhd-right-prosthetic',
        title: 'Tricuspid, Pulmonary & Prosthetic Valve Assessment',
        domain: 'valvular_heart_disease',
        summary:
          'Primary vs secondary TR, hepatic vein flow reversal, pulmonary valve lesions, prosthetic valve effective orifice area, patient-prosthesis mismatch, thrombosis, pannus, and paravalvular leak.',
        learningObjectives: {
          Foundation: 'Identify normal mechanical/bioprosthetic reverberation artefacts and baseline postoperative Doppler parameters.',
          Advanced: 'Distinguish structural valve degeneration, patient-prosthesis mismatch, and obstructive prosthetic thrombosis.',
          'Specialist / Board Examination':
            'Integrate TTE, TOE, and fluoroscopy/CT for prosthetic dysfunction, paravalvular regurgitation, and tricuspid intervention planning.',
        },
        verifiedGuidelineIds: ['esc-eacts-2025-vhd', 'acc-aha-2020-vhd', 'esc-2023-endocarditis'],
      },
    ],
  },
  {
    id: 'other_clinical_domains',
    title: '5. Cardiomyopathies, Pericardium, Aorta, PH, Masses, Emergencies & Stress/TOE',
    description:
      'High-yield postgraduate and board-level echocardiographic syndromes beyond isolated chamber and valve quantification.',
    examAlignment: 'EECC · ESC Guidelines · Critical Care & Advanced Fellowship',
    topics: [
      {
        id: 'other-cardiomyopathies',
        title: 'HCM, DCM, NDLVC, ARVC, Restrictive, Amyloidosis & Takotsubo',
        domain: 'other_clinical_domains',
        summary:
          'Asymmetric hypertrophy, SAM/LVOT obstruction, apical aneurysm, speckled myocardium, apical-sparing strain, RV aneurysms, and apical ballooning.',
        learningObjectives: {
          Foundation: 'Recognise hallmark 2D morphological phenotypes across HCM, DCM, RCM, and Takotsubo.',
          Advanced: 'Differentiate dynamic LVOT CW Doppler dagger curve from MR and assess provocation manoeuvres.',
          'Specialist / Board Examination':
            'Integrate echo findings with CMR LGE, genetic testing, myosin inhibitor LVEF surveillance, and SCD risk models.',
        },
        verifiedGuidelineIds: ['esc-2023-cardiomyopathies', 'aha-acc-2024-hcm'],
      },
      {
        id: 'other-pericardial-emergencies',
        title: 'Pericardial Effusion, Cardiac Tamponade, Constriction & Acute Cardiac Emergencies',
        domain: 'other_clinical_domains',
        summary:
          'Diastolic RA/RV collapse, respirophasic mitral/tricuspid inflow variation, IVC plethora, septal bounce, annulus reversus, mechanical MI complications (VSR, papillary muscle rupture, free wall rupture), acute PE, and acute aortic dissection.',
        learningObjectives: {
          Foundation: 'Recognise pericardial effusion distribution, IVC plethora, and urgent signs of tamponade or acute RV failure.',
          Advanced: 'Differentiate constrictive pericarditis from restrictive cardiomyopathy using septal shift, medial/lateral e′, and hepatic vein expiratory reversal.',
          'Specialist / Board Examination':
            'Synthesise rapid bedside echocardiography in cardiogenic shock, post-MI mechanical complications, acute aortic syndromes, and massive PE.',
        },
        verifiedGuidelineIds: ['esc-2025-myo-peri', 'esc-2024-paad', 'esc-ers-2022-ph', 'esc-2023-acs'],
      },
      {
        id: 'other-ie-masses-congenital',
        title: 'Infective Endocarditis, Cardiac Masses, Shunts/ACHD, Stress Echo & TOE Fundamentals',
        domain: 'other_clinical_domains',
        summary:
          'Oscillating vegetations, periannular abscess/pseudoaneurysm, myxoma vs papillary fibroelastoma vs thrombus, ASD/VSD/PFO Qp:Qs concepts, stress echo ischaemia/viability/AS reserve, and TOE indications.',
        learningObjectives: {
          Foundation: 'Distinguish common anatomical variants (Chiari network, Eustachian valve, moderator band, Lambl excrescences) from pathology.',
          Advanced: 'Identify high-risk endocarditis complications (>10 mm mobile vegetation, abscess, prosthetic dehiscence) and atrial/ventricular shunt physiology.',
          'Specialist / Board Examination':
            'Determine TOE vs TTE escalation, surgical timing in endocarditis, and low-dose dobutamine stress interpretation in low-flow low-gradient AS.',
        },
        verifiedGuidelineIds: ['esc-2023-endocarditis', 'esc-eacts-2025-vhd', 'esc-2024-ccs'],
      },
    ],
  },
];

export interface EchoStructuredFieldSpec {
  key: EchoStructuredFieldKey;
  label: string;
  group:
    | 'Acquisition & Left Heart'
    | 'Right Heart & Haemodynamics'
    | 'Valves & Aorta'
    | 'Pericardium, Masses & Congenital'
    | 'Synthesis & Management';
  placeholder: string;
}

export const ECHO_STRUCTURED_FIELD_SPECS: readonly EchoStructuredFieldSpec[] = [
  {
    key: 'imageQualityAndViews',
    label: '1. Image quality & views available',
    group: 'Acquisition & Left Heart',
    placeholder: 'Acoustic window quality, foreshortening/off-axis limitations, and views provided...',
  },
  {
    key: 'lvSize',
    label: '2. LV size',
    group: 'Acquisition & Left Heart',
    placeholder: 'LV end-diastolic/end-systolic dimensions or volumes (only if calibrated)...',
  },
  {
    key: 'lvWallThickness',
    label: '3. LV wall thickness',
    group: 'Acquisition & Left Heart',
    placeholder: 'Septal and inferolateral thickness, concentric/asymmetric hypertrophy, remodelling...',
  },
  {
    key: 'lvSystolicFunction',
    label: '4. LV systolic function',
    group: 'Acquisition & Left Heart',
    placeholder: 'Qualitative or biplane Simpson systolic function, visual contractility...',
  },
  {
    key: 'regionalWallMotion',
    label: '5. Regional wall motion',
    group: 'Acquisition & Left Heart',
    placeholder: 'Segmental thickening by coronary territory or non-ischaemic dyssynchrony pattern...',
  },
  {
    key: 'lvDiastolicFunction',
    label: '6. LV diastolic function',
    group: 'Acquisition & Left Heart',
    placeholder: 'Mitral inflow, e′, E/e′, LAVI, TR velocity, filling pressure grade if assessable...',
  },
  {
    key: 'leftAtrium',
    label: '7. Left atrium',
    group: 'Acquisition & Left Heart',
    placeholder: 'LA size/volume, interatrial septal bowing, LAA thrombus visibility if TOE...',
  },
  {
    key: 'rvSizeAndFunction',
    label: '8. RV size & function',
    group: 'Right Heart & Haemodynamics',
    placeholder: 'RV basal/mid size relative to LV, septal curvature, TAPSE, RV S′, FAC...',
  },
  {
    key: 'rightAtrium',
    label: '9. Right atrium',
    group: 'Right Heart & Haemodynamics',
    placeholder: 'RA size/area, systolic/diastolic wall collapse, pacemaker lead/catheter presence...',
  },
  {
    key: 'ivcAndRapEstimate',
    label: '10. IVC & RAP estimate',
    group: 'Right Heart & Haemodynamics',
    placeholder: 'IVC calibre and inspiratory collapse (only if subcostal IVC view available)...',
  },
  {
    key: 'estimatedPulmonaryPressures',
    label: '11. Estimated pulmonary pressures',
    group: 'Right Heart & Haemodynamics',
    placeholder: 'TR peak velocity, indirect PH signs (only if spectral Doppler calibrated & available)...',
  },
  {
    key: 'aorticValve',
    label: '12. Aortic valve',
    group: 'Valves & Aorta',
    placeholder: 'Cusp number/morphology, calcification, excursion, stenosis/regurgitation signals...',
  },
  {
    key: 'mitralValve',
    label: '13. Mitral valve',
    group: 'Valves & Aorta',
    placeholder: 'Leaflet morphology, SAM, prolapse/flail, annular calcification, MR/MS findings...',
  },
  {
    key: 'tricuspidValve',
    label: '14. Tricuspid valve',
    group: 'Valves & Aorta',
    placeholder: 'Leaflet coaptation, tethering, annular dilation, TR severity cues...',
  },
  {
    key: 'pulmonaryValve',
    label: '15. Pulmonary valve',
    group: 'Valves & Aorta',
    placeholder: 'Pulmonary cusp motion, PR/PS Doppler if RVOT/PSAX base views provided...',
  },
  {
    key: 'prostheticValves',
    label: '16. Prosthetic valves',
    group: 'Valves & Aorta',
    placeholder: 'Prosthesis type/position, rocking, paravalvular leak, obstructive gradient cues...',
  },
  {
    key: 'aorticRootAndAscendingAorta',
    label: '17. Aortic root & ascending aorta',
    group: 'Valves & Aorta',
    placeholder: 'Sinuses of Valsalva, STJ, proximal ascending aorta, intimal flap or dilation...',
  },
  {
    key: 'pericardium',
    label: '18. Pericardium',
    group: 'Pericardium, Masses & Congenital',
    placeholder: 'Pericardial thickening/calcification, effusion location/size, tamponade/constriction signs...',
  },
  {
    key: 'intracardiacMassesThrombiVegetations',
    label: '19. Intracardiac masses, thrombi or vegetations',
    group: 'Pericardium, Masses & Congenital',
    placeholder: 'Attachment site, mobility, echogenicity, differentiation from normal variants/artefacts...',
  },
  {
    key: 'congenitalOrShuntFeatures',
    label: '20. Congenital or shunt features',
    group: 'Pericardium, Masses & Congenital',
    placeholder: 'Interatrial/interventricular septal defects, colour shunt flow, anomalous features...',
  },
  {
    key: 'keyHaemodynamicFindings',
    label: '21. Key haemodynamic findings',
    group: 'Synthesis & Management',
    placeholder: 'Integrated stroke volume, pressure overload, filling pressure, or tamponade physiology...',
  },
  {
    key: 'primaryEchocardiographicDiagnosis',
    label: '22. Primary echocardiographic diagnosis',
    group: 'Synthesis & Management',
    placeholder: 'Concise primary imaging diagnosis supported by visible findings...',
  },
  {
    key: 'differentialDiagnoses',
    label: '23. Differential diagnoses',
    group: 'Synthesis & Management',
    placeholder: 'Key mimics, artefacts, and alternative pathophysiological explanations...',
  },
  {
    key: 'recommendedAdditionalViewsOrImaging',
    label: '24. Recommended additional views or imaging',
    group: 'Synthesis & Management',
    placeholder: 'Missing TTE windows, contrast/UEA, TOE, cardiac CT, CMR, or right heart catheterisation...',
  },
  {
    key: 'clinicalManagementImplications',
    label: '25. Clinical management implications',
    group: 'Synthesis & Management',
    placeholder: 'Guideline-concordant next steps, Heart Team referral, or urgent haemodynamic action...',
  },
];

export function createEmptyStructuredEchoInterpretation(): StructuredEchoInterpretation {
  const result = {} as StructuredEchoInterpretation;
  for (const field of ECHO_STRUCTURED_FIELD_SPECS) {
    result[field.key] = { status: 'unassessed', notes: '' };
  }
  return result;
}
