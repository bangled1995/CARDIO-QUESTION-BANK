import type { EcgDatasetRegistryEntry } from '../types/ecg.ts';

/**
 * Verified Clinical ECG Dataset Registry (Phase 3B Section 4).
 * All official versions, DOIs, licences, redistribution permissions, access terms,
 * and technical specifications were independently verified against PhysioNet records.
 */
export const ECG_DATASET_REGISTRY: EcgDatasetRegistryEntry[] = [
  {
    datasetId: 'ptb-xl',
    officialName: 'PTB-XL, a large publicly available electrocardiography dataset',
    version: '1.0.3',
    sourceUrl: 'https://physionet.org/content/ptb-xl/1.0.3/',
    publicationReference:
      'Wagner P, Strodthoff N, Bousseljot R-D, Kreiseler D, Lunze FI, Samek W, Schaeffter T. PTB-XL, a large publicly available electrocardiography dataset. Scientific Data. 2020;7:154. https://doi.org/10.1038/s41597-020-0495-6',
    doi: '10.13026/kfzx-aw45',
    licenceName: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    attributionText:
      'ECG waveform derived from the PTB-XL dataset (v1.0.3, PhysioNet, DOI: 10.13026/kfzx-aw45; Wagner et al., Scientific Data 2020), licensed under CC-BY 4.0. Converted from WFDB Format 16 to millivolt JSON without signal filtering or morphological alteration.',
    redistributionEligibility: 'Permitted with Attribution',
    commercialUsePermitted: true,
    accessRequirements:
      'Open Access on PhysioNet (no credentialing or data-use agreement required). Redistribution and adaptation permitted under CC-BY 4.0 with attribution, licence link, and indication of format conversion.',
    deIdentificationStatus:
      'Verified De-Identified by PTB/PhysioNet (dates shifted, patient identifiers removed, ages >89 capped per HIPAA/GDPR de-identification conventions).',
    availableLeadConfigurations: ['12-lead (I, II, III, aVR, aVL, aVF, V1–V6)'],
    samplingFrequenciesHz: [100, 500],
    recordingDurationsSec: '10 s standard clinical recordings',
    supportedImportFormats: ['WFDB (.hea + .dat Format 16)', 'CSV metadata (ptbxl_database.csv, scp_statements.csv)', 'Versioned JSON waveform asset'],
    pilotPriority: 'Primary',
    dateVerified: '2026-11-29',
    verificationStatus: 'Verified',
    notes:
      'Primary pilot dataset (21,799 clinical 12-lead ECGs with SCP-ECG diagnostic, form, and rhythm statements and human validation flags). Pilot ingestion downloads ONLY selected individual recordings—never the full archive.',
  },
  {
    datasetId: 'mitdb',
    officialName: 'MIT-BIH Arrhythmia Database',
    version: '1.0.0',
    sourceUrl: 'https://physionet.org/content/mitdb/1.0.0/',
    publicationReference:
      'Moody GB, Mark RG. The impact of the MIT-BIH Arrhythmia Database. IEEE Engineering in Medicine and Biology Magazine. 2001;20(3):45–50. https://doi.org/10.1109/51.932724',
    doi: '10.13026/C2F305',
    licenceName: 'Open Data Commons Attribution License v1.0 (ODC-By 1.0)',
    licenceUrl: 'https://opendatacommons.org/licenses/by/1-0/',
    attributionText:
      'Ambulatory ECG rhythm excerpt derived from the MIT-BIH Arrhythmia Database (v1.0.0, PhysioNet, DOI: 10.13026/C2F305; Moody & Mark, IEEE EMB 2001), licensed under ODC-By 1.0.',
    redistributionEligibility: 'Permitted with Attribution',
    commercialUsePermitted: true,
    accessRequirements:
      'Open Access on PhysioNet (no credentialing required). Redistribution and commercial/non-commercial use permitted under ODC-By 1.0 with mandatory attribution.',
    deIdentificationStatus:
      'Verified De-Identified (48 half-hour two-channel ambulatory Holter excerpts from 47 subjects; all patient identifiers removed).',
    availableLeadConfigurations: ['2-lead ambulatory (typically MLII plus V1, V2, V4, or V5)'],
    samplingFrequenciesHz: [360],
    recordingDurationsSec: '1800 s (30 min; excerpts windowed for teaching)',
    supportedImportFormats: ['WFDB (.hea + .dat Format 212)', 'WFDB annotations (.atr)'],
    pilotPriority: 'Secondary',
    dateVerified: '2026-11-29',
    verificationStatus: 'Verified',
    notes:
      'Secondary rhythm reference dataset. Importer supports native WFDB Format 212 12-bit packed decoding and limited-lead rendering without fabricating missing precordial or limb leads.',
  },
  {
    datasetId: 'ptbdb',
    officialName: 'PTB Diagnostic ECG Database',
    version: '1.0.0',
    sourceUrl: 'https://physionet.org/content/ptbdb/1.0.0/',
    publicationReference:
      'Bousseljot R, Kreiseler D, Schnabel A. Nutzung der EKG-Signaldatenbank CARDIODAT der PTB über das Internet. Biomedizinische Technik. 1995;40(s1):317–318.',
    doi: '10.13026/C28C71',
    licenceName: 'Open Data Commons Attribution License v1.0 (ODC-By 1.0)',
    licenceUrl: 'https://opendatacommons.org/licenses/by/1-0/',
    attributionText:
      'ECG waveform derived from the PTB Diagnostic ECG Database (v1.0.0, PhysioNet, DOI: 10.13026/C28C71; Bousseljot et al., 1995), licensed under ODC-By 1.0.',
    redistributionEligibility: 'Permitted with Attribution',
    commercialUsePermitted: true,
    accessRequirements:
      'Open Access on PhysioNet (no credentialing required). Redistribution permitted under ODC-By 1.0 with mandatory attribution.',
    deIdentificationStatus:
      'Verified De-Identified (549 records from 290 subjects; clinical summary stored in header comments without direct personal identifiers).',
    availableLeadConfigurations: ['12-lead standard + 3 Frank XYZ leads (15 channels)'],
    samplingFrequenciesHz: [1000],
    recordingDurationsSec: '32–120 s variable duration high-resolution recordings',
    supportedImportFormats: ['WFDB (.hea + .dat Format 16)'],
    pilotPriority: 'Secondary',
    dateVerified: '2026-11-29',
    verificationStatus: 'Verified',
    notes:
      'Secondary high-resolution 1000 Hz myocardial infarction and structural ECG dataset. Standard 12 leads can be extracted while preserving original 1000 Hz sampling frequency without silent resampling.',
  },
  {
    datasetId: 'ecg-arrhythmia',
    officialName: 'A large scale 12-lead electrocardiogram database for arrhythmia study (Chapman–Shaoxing & Ningbo)',
    version: '1.0.0',
    sourceUrl: 'https://physionet.org/content/ecg-arrhythmia/1.0.0/',
    publicationReference:
      'Zheng J, Chu H, Struppa D, Zhang J, Yacoub SM, El-Askary H, et al. Optimal multi-stage arrhythmia classification approach. Scientific Reports. 2020;10:2898. PhysioNet v1.0.0 (2022).',
    doi: '10.13026/wgex-er52',
    licenceName: 'Creative Commons Attribution 4.0 International (CC-BY 4.0)',
    licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
    attributionText:
      'ECG waveform derived from the Chapman–Shaoxing and Ningbo 12-Lead ECG Arrhythmia Database (v1.0.0, PhysioNet, DOI: 10.13026/wgex-er52; Zheng et al.), licensed under CC-BY 4.0.',
    redistributionEligibility: 'Permitted with Attribution',
    commercialUsePermitted: true,
    accessRequirements:
      'Open Access on PhysioNet (no credentialing required). Redistribution permitted under CC-BY 4.0 with attribution.',
    deIdentificationStatus:
      'Verified De-Identified (45,152 12-lead ECGs with SNOMED-CT arrhythmia labels; patient identifiers removed).',
    availableLeadConfigurations: ['12-lead (I, II, III, aVR, aVL, aVF, V1–V6)'],
    samplingFrequenciesHz: [500],
    recordingDurationsSec: '10 s standard recordings',
    supportedImportFormats: ['WFDB (.hea + .mat WFDB-compatible / JSON waveform)'],
    pilotPriority: 'Secondary',
    dateVerified: '2026-11-29',
    verificationStatus: 'Verified',
    notes:
      'Secondary 12-lead arrhythmia dataset using WFDB headers paired with MATLAB v4 .mat signal files; MATLAB binary .mat ingestion is explicitly gated until a validated .mat parser is enabled—unsupported binary formats are safely rejected rather than guessed.',
  },
];

export const ECG_DATASET_BY_ID: Record<string, EcgDatasetRegistryEntry> = Object.fromEntries(
  ECG_DATASET_REGISTRY.map((entry) => [entry.datasetId, entry])
);

/**
 * Strict HTTPS host allowlist for controlled PhysioNet remote recording fetches (SSRF protection).
 */
export const APPROVED_ECG_REMOTE_HOSTS = new Set<string>([
  'physionet.org',
  'www.physionet.org',
  'physionet-open.s3.amazonaws.com',
]);

export function getVerifiedDatasetEntry(datasetId: string): EcgDatasetRegistryEntry | null {
  return ECG_DATASET_BY_ID[datasetId] || null;
}
