import type { EchoDatasetRegistryEntry } from '../types/echo.ts';

/**
 * Cardiology Masterclass — Phase 4B: Verified Echocardiography Dataset Registry
 *
 * Strict Licence & Redistribution Governance:
 * - Explicitly distinguishes code licence vs metadata licence vs clinical media licence
 *   vs trained model weights licence.
 * - Restricted / DUA / NonCommercial / NoDerivatives datasets are NEVER downloaded,
 *   redistributed, or bypassed automatically.
 * - Only datasets with explicit, verifiable open clinical media redistribution rights
 *   (CC BY 2.0 / 3.0 / 4.0, CC BY-SA 3.0 / 4.0, CC0) carry status "Verified and eligible".
 */

export const ECHO_DATASET_REGISTRY_VERIFIED_DATE = '2026-11-30';

export const ECHO_DATASET_REGISTRY: readonly EchoDatasetRegistryEntry[] = [
  {
    datasetId: 'open-access-cardiology-echo-archive',
    datasetName: 'Open-Access Peer-Reviewed Clinical Echocardiography Archive (PMC / BMC / Wikimedia Commons)',
    sourceInstitution:
      'Peer-reviewed open-access cardiology journals (Cardiovascular Ultrasound [BMC], Journal of Medical Case Reports, Critical Ultrasound Journal, Case Reports in Radiology, Journal of Cardiovascular Magnetic Resonance) archived on Wikimedia Commons',
    officialUrl: 'https://commons.wikimedia.org/wiki/Category:Echocardiography',
    publicationReference:
      'Individual peer-reviewed open-access clinical publications with per-clip DOI, author citation, and Wikimedia Commons provenance URL stored in manifest.',
    doi: 'Per-case peer-reviewed journal DOIs (e.g., 10.1186/1476-7120-*, 10.1186/1752-1947-*, 10.1155/2013/802352, 10.1186/1532-429X-15-5)',
    licenceType: 'CC BY 2.0 / CC BY 3.0 / CC BY-SA 3.0 (per-clip verified open media licences)',
    licenceBreakdown: {
      codeLicence: 'N/A (media archive)',
      metadataLicence: 'CC BY 2.0 / CC BY 3.0 / CC0 (per-clip verified)',
      clinicalMediaLicence:
        'CC BY 2.0 (17 clips), CC BY 3.0 (2 clips), CC BY-SA 3.0 (1 clip) — explicitly permits educational/commercial redistribution and format conversion (OGV → H.264 MP4) with attribution and share-alike notice where applicable',
      redistributionPermitted: true,
      commercialUsePermitted: true,
      derivativeConversionPermitted: true,
      registrationOrDuaRequired: false,
    },
    attributionRequirement:
      'Mandatory per-case author list, journal article title, DOI, source Wikimedia Commons URL, and exact Creative Commons licence URL.',
    deIdentificationSummary:
      'Published in peer-reviewed clinical journals following institutional de-identification; every imported clip remains unpublished ("Technical Validation") until a cardiology specialist completes visual frame-by-frame PHI and burned-in diagnostic label verification.',
    redistributionPermissions:
      'Redistribution and technical format transcoding (Ogg Theora → H.264 MP4) explicitly permitted under CC BY 2.0 / CC BY 3.0 / CC BY-SA 3.0 with full attribution.',
    accessMethod: 'Direct unauthenticated HTTPS access via Wikimedia Commons / PMC Open Access (no registration or DUA required).',
    fileFormats: ['.ogv (Ogg Theora source)', '.mp4 (converted H.264 yuv420p faststart)'],
    modalitiesIncluded: ['2D_TTE', 'Colour_Doppler', 'Tissue_Doppler', 'Stress_Echo', 'Strain_2D', '3D_Echo'],
    viewsIncluded: [
      'Parasternal long-axis (PLAX)',
      'Parasternal short-axis — Papillary muscle',
      'Apical 4-chamber (A4C)',
      'Apical 5-chamber (A5C)',
      'Apical 2-chamber (A2C)',
    ],
    approxRecordingCount: 'Curated pilot of 20 authentic clinical cine loops across 19 cases',
    resolutionSummary: '312×240 px to 954×651 px (native published journal clip dimensions preserved)',
    frameRateSummary: 'Original container cadence preserved (typically 10–30 fps); flagged variableFrameRatePossible where applicable',
    calibrationAvailability:
      'Unavailable in source video containers (no DICOM PixelSpacing tags). Spatial calibration explicitly marked "unavailable" and quantitative measurement tools remain locked.',
    labelsOrMeasurementsIncluded:
      'Peer-reviewed clinical figure descriptions and diagnoses (protected server-side; hidden from learners pre-submission). No raw pixel calibration or segmentation polygons included.',
    knownLimitations: [
      'No embedded DICOM spatial/temporal calibration metadata; quantitative viewer measurement tools remain disabled unless verified calibration is later supplied.',
      'Some journal supplementary videos include figure overlays, strain curves, or side-by-side panels; every clip requires specialist visual audit before exam suitability approval.',
      'Not all provisional pathology categories (e.g., dedicated pericardial tamponade or isolated dilated cardiomyopathy with reference EF) are fully covered; unrepresented categories remain honestly incomplete.',
    ],
    verificationStatus: 'Verified and eligible',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
  },
  {
    datasetId: 'echonet-dynamic',
    datasetName: 'EchoNet-Dynamic',
    sourceInstitution: 'Stanford University School of Medicine (Stanford AIMI Center)',
    officialUrl: 'https://echonet.github.io/dynamic/',
    publicationReference:
      'Ouyang D, He B, Ghorbani A, et al. Video-based AI for beat-to-beat assessment of cardiac function. Nature. 2020;580(7802):252-256.',
    doi: '10.1038/s41586-020-2145-8',
    licenceType: 'Stanford University School of Medicine EchoNet-Dynamic Dataset Research Use Agreement (Non-Commercial, No Redistribution)',
    licenceBreakdown: {
      codeLicence: 'Custom Stanford Open Source / Academic (GitHub repository)',
      metadataLicence: 'Stanford Dataset Research Use Agreement (FileList.csv, VolumeTracings.csv)',
      clinicalMediaLicence: 'Stanford Dataset Research Use Agreement — Non-commercial research use only; redistribution strictly prohibited',
      modelWeightsLicence: 'Research use agreement',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: true,
    },
    attributionRequirement: 'Citation of Ouyang et al., Nature 2020 and Stanford AIMI EchoNet-Dynamic agreement terms.',
    deIdentificationSummary: 'De-identified Stanford Health Care clinical apical-4-chamber TTE videos.',
    redistributionPermissions:
      'PROHIBITED. Every user must individually register and accept the Stanford AIMI Research Use Agreement; sharing videos or download links in a web application is not permitted without a separate Stanford license.',
    accessMethod: 'Restricted portal download via Stanford AIMI / Redivis requiring individual account registration and Research Use Agreement acceptance.',
    fileFormats: ['.avi (112×112 px RGB/grayscale)', 'FileList.csv', 'VolumeTracings.csv'],
    modalitiesIncluded: ['2D_TTE'],
    viewsIncluded: ['Apical 4-chamber (A4C)'],
    approxRecordingCount: '10,030 A4C cine videos',
    resolutionSummary: '112×112 px downsampled square frames',
    frameRateSummary: 'Variable per study (typically ~50 fps reported in FileList.csv)',
    calibrationAvailability:
      'No physical mm/pixel calibration tags supplied in standard AVI files (reference EF, EDV, ESV are clinical chart values in FileList.csv).',
    labelsOrMeasurementsIncluded:
      'Clinical EF (%), EDV (mL), ESV (mL), frame count, FPS in FileList.csv; LV endocardial tracings at ED/ES frames in VolumeTracings.csv.',
    knownLimitations: [
      'Redistribution prohibited under Stanford Research Use Agreement — cannot be downloaded or bundled by the application.',
      'Single view only (Apical 4-chamber); 112×112 px downsampled resolution limits fine valvular/structural assessment.',
      'No physical pixel-to-mm calibration in AVI headers.',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
    manualOwnerAcquisitionGuide:
      'If the project owner obtains an institutional or commercial redistribution licence directly from Stanford AIMI (https://echonet.github.io/dynamic/), convert authorised local AVI clips via the Admin Echo Media Manager FFmpeg converter and import FileList.csv / VolumeTracings.csv using the structured CSV & segmentation importer.',
  },
  {
    datasetId: 'echonet-lvh',
    datasetName: 'EchoNet-LVH',
    sourceInstitution: 'Stanford University School of Medicine & Cedars-Sinai Medical Center',
    officialUrl: 'https://echonet.github.io/lvh/',
    publicationReference:
      'Duffy G, Cheng PP, Yuan N, et al. High-Throughput Precision Phenotyping of Left Ventricular Hypertrophy With Cardiovascular Deep Learning. JAMA Cardiology. 2022;7(4):386-395.',
    doi: '10.1001/jamacardio.2021.6059',
    licenceType: 'Stanford University Dataset Research Use Agreement (Non-Commercial, No Redistribution)',
    licenceBreakdown: {
      codeLicence: 'MIT / Open-source repository code (separate from dataset)',
      metadataLicence: 'Stanford Dataset Research Use Agreement (MeasurementsList.csv)',
      clinicalMediaLicence: 'Stanford Dataset Research Use Agreement — Non-commercial research only; copying/retransmitting/publishing prohibited',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: true,
    },
    attributionRequirement: 'Citation of Duffy et al., JAMA Cardiology 2022 and Stanford AIMI terms.',
    deIdentificationSummary: 'De-identified clinical parasternal long-axis (PLAX) echocardiogram videos.',
    redistributionPermissions:
      'PROHIBITED. Individual Stanford AIMI registration and Research Use Agreement required; redistribution or sharing links forbidden.',
    accessMethod: 'Restricted Stanford AIMI portal download requiring registration and DUA.',
    fileFormats: ['.avi', 'MeasurementsList.csv'],
    modalitiesIncluded: ['2D_TTE'],
    viewsIncluded: ['Parasternal long-axis (PLAX)'],
    approxRecordingCount: '12,000 PLAX videos',
    resolutionSummary: 'Native PLAX clinical resolution (varies by scanner)',
    frameRateSummary: 'Variable per clinical study',
    calibrationAvailability: 'Reference IVSd, LVIDd, LVPWd linear caliper coordinates & values in MeasurementsList.csv; no DICOM header calibration in AVI.',
    labelsOrMeasurementsIncluded: 'Linear wall thickness and cavity diameter measurements (IVSd, LVIDd, LVPWd) with frame coordinates.',
    knownLimitations: [
      'Redistribution strictly prohibited without separate Stanford AIMI licence.',
      'PLAX view only.',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
    manualOwnerAcquisitionGuide:
      'Requires direct owner registration and written redistribution permission from Stanford AIMI (https://echonet.github.io/lvh/). Once authorised locally, use Admin Echo Media Manager to import converted MP4s and MeasurementsList.csv.',
  },
  {
    datasetId: 'camus',
    datasetName: 'CAMUS (Cardiac Acquisitions for Multi-structure Ultrasound Segmentation)',
    sourceInstitution: 'CREATIS Laboratory, INSA Lyon / University Hospital of St-Etienne, France',
    officialUrl: 'https://www.creatis.insa-lyon.fr/Challenge/camus/',
    publicationReference:
      'Leclerc S, Smistad E, Pedrosa J, et al. Deep Learning for Segmentation using an Open Large-Scale Dataset in 2D Echocardiography. IEEE Trans Med Imaging. 2019;38(9):2198-2210.',
    doi: '10.1109/TMI.2019.2900516',
    licenceType: 'CREATIS Non-Commercial Scientific Research Agreement / CC BY-NC-SA 4.0 (Non-Commercial)',
    licenceBreakdown: {
      codeLicence: 'Research scripts only',
      metadataLicence: 'Non-commercial research / CC BY-NC-SA 4.0',
      clinicalMediaLicence: 'Non-commercial scientific research only (prohibits commercial web-product redistribution)',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: true,
    },
    attributionRequirement: 'Citation of Leclerc et al., IEEE TMI 2019 and CREATIS Human Heart Project.',
    deIdentificationSummary: 'Anonymised 2D clinical echocardiography acquisitions from 500 patients (GE Vivid E95).',
    redistributionPermissions:
      'Restricted to non-commercial scientific research via CREATIS portal; not eligible for unrestricted web application bundling.',
    accessMethod: 'CREATIS Human Heart Project database registration & download.',
    fileFormats: ['.mhd / .raw (MetaImage)', '.nii.gz (NIfTI in updated release)', 'Info_2CH.cfg / Info_4CH.cfg'],
    modalitiesIncluded: ['2D_TTE'],
    viewsIncluded: ['Apical 4-chamber (A4C)', 'Apical 2-chamber (A2C)'],
    approxRecordingCount: '500 patients (1,000+ half-cycle A2C/A4C sequences + ED/ES frames)',
    resolutionSummary: 'High-resolution polar/Cartesian grayscale frames with physical spacing in .mhd/.nii headers',
    frameRateSummary: 'Half-cycle sequences (ED to ES)',
    calibrationAvailability:
      'Physical pixel spacing (ElementSpacing in mm) is embedded in MetaImage/NIfTI headers, but native .mhd/.raw and .nii.gz are not directly playable in HTML5 browsers without offline scientific conversion.',
    labelsOrMeasurementsIncluded:
      'Manual expert segmentation masks for LV endocardium, LV epicardium (myocardium), and Left Atrium at ED and ES, plus EF/EDV/ESV and image quality grade.',
    knownLimitations: [
      'Non-commercial research restriction prevents automatic inclusion in a general web platform.',
      'Uses MetaImage (.mhd/.raw) or NIfTI (.nii.gz) rather than browser-native MP4/WebM; requires offline Python SimpleITK/nibabel + FFmpeg conversion preserving ElementSpacing calibration metadata.',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
    manualOwnerAcquisitionGuide:
      'If authorised for non-commercial academic deployment under CREATIS terms, convert .mhd/.raw or .nii.gz locally using SimpleITK + FFmpeg into H.264 MP4 + JSON calibration/contour manifest, then upload via Admin Echo Media Manager.',
  },
  {
    datasetId: 'unity-imaging',
    datasetName: 'UNITY Imaging Collaborative Echocardiography Dataset',
    sourceInstitution: 'Imperial College London & UK NHS Trusts (UNITY Collaborative)',
    officialUrl: 'https://unityimaging.net/',
    publicationReference:
      'Howard JP, Stowell CC, Cole GD, et al. Automated Left Ventricular Dimension Assessment Using Artificial Intelligence Developed and Validated by a UK-Wide Collaborative. Circ Cardiovasc Imaging. 2021;14(5):e011951.',
    doi: '10.1161/CIRCIMAGING.120.011951',
    licenceType: 'Split Licence: Code = MIT | Model Weights = CC BY 4.0 | Clinical Images & Labels = CC BY-NC-ND 4.0',
    licenceBreakdown: {
      codeLicence: 'MIT License',
      metadataLicence: 'CC BY-NC-ND 4.0 (clinical labels)',
      clinicalMediaLicence: 'CC BY-NC-ND 4.0 — NonCommercial AND NoDerivatives (prohibits commercial use and derivative transcoding/modification)',
      modelWeightsLicence: 'CC BY 4.0',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: false,
    },
    attributionRequirement: 'UNITY Imaging Collaborative & Howard et al., Circ Cardiovasc Imaging 2021.',
    deIdentificationSummary: 'De-identified multi-centre UK NHS clinical echocardiographic frames.',
    redistributionPermissions:
      'RESTRICTED: Clinical media carries CC BY-NC-ND 4.0 (NonCommercial + NoDerivatives), which explicitly forbids derivative format modification and commercial redistribution even though code is MIT and weights are CC BY 4.0.',
    accessMethod: 'Public research download for non-commercial unmodified use only.',
    fileFormats: ['.png / static frames + keypoint JSON labels'],
    modalitiesIncluded: ['2D_TTE'],
    viewsIncluded: ['Parasternal long-axis (PLAX)', 'Apical 4-chamber (A4C)'],
    approxRecordingCount: 'Thousands of annotated static echocardiogram frames',
    resolutionSummary: 'Standard clinical static frame resolutions',
    frameRateSummary: 'Static frames (no cine loops)',
    calibrationAvailability: 'Keypoint coordinates in pixel space; physical calibration not uniformly bundled in PNG frames.',
    labelsOrMeasurementsIncluded: 'Multi-operator keypoint annotations for PLAX LV dimensions and chamber landmarks.',
    knownLimitations: [
      'Critical split-licence trap: code is MIT and weights are CC BY 4.0, but clinical images/labels are CC BY-NC-ND 4.0 (prohibiting derivatives and commercial use).',
      'Static frames rather than cine loops.',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
    manualOwnerAcquisitionGuide:
      'Do not transcode or embed UNITY clinical images under CC BY-NC-ND 4.0 without written permission from Imperial College London / UNITY Collaborative.',
  },
  {
    datasetId: 'mimic-iv-echo',
    datasetName: 'MIMIC-IV-ECHO',
    sourceInstitution: 'Beth Israel Deaconess Medical Center / MIT Laboratory for Computational Physiology (PhysioNet)',
    officialUrl: 'https://physionet.org/content/mimic-iv-echo/',
    publicationReference:
      'Gow B, Pollard T, Greenbaum A, et al. MIMIC-IV-ECHO: Echocardiogram Matched Subset. PhysioNet. 2023.',
    doi: '10.13026/ec27-8k13',
    licenceType: 'PhysioNet Credentialed Health Data License 1.5.0 (DUA + CITI Training; No Redistribution)',
    licenceBreakdown: {
      codeLicence: 'MIT (helper scripts only)',
      metadataLicence: 'PhysioNet Credentialed Health Data License 1.5.0',
      clinicalMediaLicence: 'PhysioNet Credentialed Health Data License 1.5.0 — strictly prohibits redistribution',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: true,
    },
    attributionRequirement: 'PhysioNet credentialed access citation.',
    deIdentificationSummary: 'De-identified clinical DICOM echocardiogram studies matched to MIMIC-IV.',
    redistributionPermissions: 'PROHIBITED under PhysioNet Credentialed Health Data Use Agreement.',
    accessMethod: 'Credentialed PhysioNet account + CITI human subjects training + signed DUA.',
    fileFormats: ['.dcm (DICOM cine loops)', '.csv metadata'],
    modalitiesIncluded: ['2D_TTE', 'Colour_Doppler', 'PW_Doppler', 'CW_Doppler', 'M_Mode'],
    viewsIncluded: ['Parasternal long-axis (PLAX)', 'Apical 4-chamber (A4C)', 'Apical 2-chamber (A2C)', 'Subcostal 4-chamber'],
    approxRecordingCount: '525,000+ DICOM recordings across ~7,200 studies',
    resolutionSummary: 'Native clinical DICOM resolutions',
    frameRateSummary: 'Native DICOM FrameTime metadata',
    calibrationAvailability: 'DICOM Ultrasound Region Calibration Sequence tags present in raw .dcm files.',
    labelsOrMeasurementsIncluded: 'Study metadata and matched clinical reports via MIMIC-IV.',
    knownLimitations: [
      'Credentialed PhysioNet DUA strictly forbids redistribution or hosting in web apps.',
      'Native DICOM playback is not supported directly in browser without offline de-identified transcoding.',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
  },
  {
    datasetId: 'tmed-2',
    datasetName: 'TMED-2 (Tufts Medical Echocardiogram Dataset 2)',
    sourceInstitution: 'Tufts Medical Center / Tufts University',
    officialUrl: 'https://tmed.cs.tufts.edu/tmed_v2.html',
    publicationReference:
      'Huang Z, Long G, Wessler B, Hughes MC. TMED 2: A Dataset for Semi-Supervised Classification of Echocardiograms. DataPerf Workshop (ICML 2022).',
    doi: '10.48550/arXiv.2206.10953',
    licenceType: 'Tufts Medical Center IRB Research DUA (Non-Commercial, No Redistribution)',
    licenceBreakdown: {
      codeLicence: 'MIT (benchmark code)',
      metadataLicence: 'Tufts IRB Research DUA',
      clinicalMediaLicence: 'Tufts IRB Research DUA — redistribution explicitly prohibited',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: true,
    },
    attributionRequirement: 'Citation of Huang et al. and Tufts Medical Center.',
    deIdentificationSummary: 'De-identified clinical TTE frames labelled for view and aortic stenosis severity.',
    redistributionPermissions: 'PROHIBITED. Apply-for-access institutional DUA prohibits sharing or redistributing images.',
    accessMethod: 'Application and IRB DUA approval via Tufts University.',
    fileFormats: ['.png (112×112 px static frames)', '.csv labels'],
    modalitiesIncluded: ['2D_TTE'],
    viewsIncluded: ['Parasternal long-axis (PLAX)', 'Parasternal short-axis — Great vessels / aortic valve', 'Apical 4-chamber (A4C)', 'Apical 2-chamber (A2C)'],
    approxRecordingCount: '599 studies (24,964 labelled static images + unlabelled set)',
    resolutionSummary: '112×112 px downsampled static images',
    frameRateSummary: 'Static frames only (no cine loops)',
    calibrationAvailability: 'None.',
    labelsOrMeasurementsIncluded: 'View labels and aortic stenosis severity labels.',
    knownLimitations: [
      'Redistribution prohibited under Tufts IRB DUA.',
      'Static 112×112 px images only (not cine loops).',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
  },
  {
    datasetId: 'hmc-qu',
    datasetName: 'HMC-QU (Hamad Medical Corporation — Qatar University Echocardiography Dataset)',
    sourceInstitution: 'Hamad Medical Corporation / Qatar University / Tampere University',
    officialUrl: 'https://www.kaggle.com/datasets/aysendegerli/hmcqu-dataset',
    publicationReference:
      'Degerli A, Zabihi M, Kiranyaz S, et al. Early Detection of Myocardial Infarction in Low-Quality Echocardiography. IEEE Access. 2021;9:34442-34453.',
    doi: '10.1109/ACCESS.2021.3059595',
    licenceType: 'Research-only institutional dataset (no verified third-party web redistribution licence)',
    licenceBreakdown: {
      codeLicence: 'Open-source research code',
      metadataLicence: 'Academic research (exact clinical redistribution rights unverified)',
      clinicalMediaLicence: 'Institutional ethics-governed clinical echo videos without explicit commercial/web-app redistribution grant',
      redistributionPermitted: false,
      commercialUsePermitted: false,
      derivativeConversionPermitted: false,
      registrationOrDuaRequired: true,
    },
    attributionRequirement: 'Citation of Degerli et al., IEEE Access 2021 and Hamad Medical Corporation.',
    deIdentificationSummary: 'De-identified A4C and A2C echocardiograms for myocardial infarction / RWMA research.',
    redistributionPermissions:
      'Restricted / unverified for third-party web-app redistribution (paper is CC BY, but clinical media file redistribution permission is not explicitly granted).',
    accessMethod: 'Kaggle / institutional research download.',
    fileFormats: ['.avi', '.xlsx segment ground truth'],
    modalitiesIncluded: ['2D_TTE'],
    viewsIncluded: ['Apical 4-chamber (A4C)', 'Apical 2-chamber (A2C)'],
    approxRecordingCount: '162 A4C + 130 A2C recordings',
    resolutionSummary: '224×224 px (standardised)',
    frameRateSummary: '25 fps',
    calibrationAvailability: 'None.',
    labelsOrMeasurementsIncluded: 'Regional myocardial wall motion abnormality (MI) labels and LV wall masks.',
    knownLimitations: [
      'Paper open-access licence does not automatically confer unrestricted clinical video redistribution rights.',
      'Requires direct institutional permission before hosting clinical media in an educational web app.',
    ],
    verificationStatus: 'Restricted',
    verificationDate: ECHO_DATASET_REGISTRY_VERIFIED_DATE,
  },
];

export const ECHO_DATASET_BY_ID: Record<string, EchoDatasetRegistryEntry> = Object.fromEntries(
  ECHO_DATASET_REGISTRY.map((d) => [d.datasetId, d])
);

export function assertEchoDatasetEligibleForImport(datasetId: string): {
  eligible: boolean;
  dataset?: EchoDatasetRegistryEntry;
  reason?: string;
} {
  const ds = ECHO_DATASET_BY_ID[datasetId];
  if (!ds) {
    return {
      eligible: false,
      reason: `Dataset "${datasetId}" is not registered in the verified Echo Dataset Registry.`,
    };
  }
  if (ds.verificationStatus !== 'Verified and eligible' || !ds.licenceBreakdown.redistributionPermitted) {
    return {
      eligible: false,
      dataset: ds,
      reason: `Import blocked: dataset "${ds.datasetName}" has status "${ds.verificationStatus}" (${ds.licenceType}). Clinical media redistribution is not permitted without explicit owner licensing.`,
    };
  }
  return { eligible: true, dataset: ds };
}
