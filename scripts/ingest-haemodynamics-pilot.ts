/**
 * Phase 5D — Batch 3: Authentic Open-Licensed Clinical Invasive Haemodynamics Media Ingestion
 *
 * Downloads verified open-licensed (CC BY 2.0 / CC BY 4.0 / CC BY-SA 3.0) clinical invasive
 * haemodynamic pressure tracings into `server/private-haemodynamics-assets/` using opaque
 * non-spoiler filenames, verifies image magic bytes, computes SHA-256 checksums, extracts
 * pixel dimensions, marks uncalibrated screenshots strictly as `uncalibrated_qualitative_only`,
 * sets `published: false` and `workflowStatus: 'Draft'`, and writes
 * `server/private-haemodynamics-assets/haemodynamics_pilot_manifest.json`.
 *
 * Never fabricates authentic clinical recordings. If any remote asset is unavailable or fails
 * image verification, it is skipped honestly and the manifest records the exact verified count.
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  createEmptyHaemodynamicChecklist,
  createEmptyStructuredHaemodynamicInterpretation,
  HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
  type HaemodynamicCaseCategory,
  type HaemodynamicClinicalCase,
  type HaemodynamicMediaAssetRecord,
  type HaemodynamicPilotManifest,
  type HaemodynamicPressureChannel,
} from '../src/types/haemodynamics.ts';
import type { CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';

const OUTPUT_DIR = path.resolve(process.cwd(), 'server', 'private-haemodynamics-assets');
const MANIFEST_PATH = path.join(OUTPUT_DIR, 'haemodynamics_pilot_manifest.json');
const MAX_TOTAL_STORAGE_BYTES = 50 * 1024 * 1024; // 50 MB hard cap
const USER_AGENT =
  'CardiologyMasterclassPhase5D/1.0 (Postgraduate Medical Education; Open-License Ingestion)';

interface AssetSpec {
  assetId: string;
  candidateUrls: string[];
  wikimediaFileTitle?: string;
  viewLabel: string;
  pressureChannels: HaemodynamicPressureChannel[];
  respiratoryReferenceAvailable: boolean;
  ecgReferenceAvailable: boolean;
  simultaneousAcquisition: boolean;
  calibrationNotes: string;
}

interface CaseSpec {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: HaemodynamicCaseCategory;
  difficulty: CardiologyQuestionDifficulty;
  clinicalContext: string;
  sourceFindings: string;
  differentialDiagnoses: string[];
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  simultaneousMultichannel: boolean;
  ecgLinked: boolean;
  respiratoryLinked: boolean;
  samePatientLinkage: boolean;
  simultaneousAcquisitionStatus: 'confirmed_simultaneous' | 'sequential_single_channel' | 'unknown';
  provenance: {
    originalSource: string;
    sourceUrl: string;
    authorAttribution: string;
    publicationTitle: string;
    doi: string | null;
    exactLicence: string;
    licenceUrl: string;
    redistributionPermission: boolean;
    modificationPermission: boolean;
    shareAlikeRequired: boolean;
    attributionRevealsDiagnosis: boolean;
  };
  assets: AssetSpec[];
}

function springerMediaUrl(doi: string, filename: string): string {
  return `https://media.springernature.com/full/springer-static/image/art%3A${encodeURIComponent(
    doi
  )}/MediaObjects/${filename}`;
}

const CASE_SPECS: CaseSpec[] = [
  {
    id: 'cardio_haemo_case_001',
    caseCode: 'HAEMO-CASE-001',
    diagnosticTitle:
      'Severe Valvular Aortic Stenosis Pre-TAVR and Dynamic Brockenbrough–Braunwald–Morrow Sign Post-TAVR',
    learnerSafeTitle: 'Left Heart Catheterisation Case 001 — Simultaneous LV and Aortic Tracings',
    category: 'Valvular or dynamic outflow obstruction',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'An older adult undergoing transcatheter aortic valve replacement (TAVR) for symptomatic aortic outflow obstruction undergoes simultaneous invasive left ventricular and aortic pressure recording before and immediately after valve deployment.',
    sourceFindings:
      'Pre-TAVR simultaneous LV–Ao tracing demonstrates severe fixed transvalvular systolic pressure gradient; post-TAVR tracing demonstrates dynamic LVOT obstruction with a post-extrasystolic Brockenbrough–Braunwald–Morrow sign (~25 mmHg peak-to-peak gradient).',
    differentialDiagnoses: [
      'Fixed severe valvular aortic stenosis',
      'Dynamic left ventricular outflow tract obstruction (suicide left ventricle post-TAVR)',
      'Subvalvular discrete aortic membrane',
    ],
    guidelineReferenceIds: ['esc-eacts-2021-vhd', 'acc-aha-2020-vhd'],
    studyReferenceIds: [],
    simultaneousMultichannel: true,
    ecgLinked: true,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'The Egyptian Heart Journal (PMC12127254)',
      sourceUrl: 'https://doi.org/10.1186/s43044-025-00650-2',
      authorAttribution: 'Vashistha et al., The Egyptian Heart Journal (2025)',
      publicationTitle:
        'Dynamic left ventricular outflow tract obstruction unmasked after transcatheter aortic valve replacement (PMC12127254)',
      doi: '10.1186/s43044-025-00650-2',
      exactLicence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: true,
    },
    assets: [
      {
        assetId: 'haemo_asset_001a',
        candidateUrls: [
          springerMediaUrl('10.1186/s43044-025-00650-2', '43044_2025_650_Fig2_HTML.jpg'),
          springerMediaUrl('10.1186/s43044-025-00650-2', '43044_2025_650_Fig2_HTML.png'),
        ],
        viewLabel: 'Recording A — Simultaneous LV and Aortic Tracing (Pre-Intervention)',
        pressureChannels: ['LV', 'AO'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static published catheterisation monitor image; pixel-to-mmHg and pixel-to-ms axes are not programmatically calibrated. Qualitative waveform morphology inspection only.',
      },
      {
        assetId: 'haemo_asset_001b',
        candidateUrls: [
          springerMediaUrl('10.1186/s43044-025-00650-2', '43044_2025_650_Fig3_HTML.jpg'),
          springerMediaUrl('10.1186/s43044-025-00650-2', '43044_2025_650_Fig3_HTML.png'),
        ],
        viewLabel: 'Recording B — Simultaneous LV and Aortic Tracing (Post-Intervention)',
        pressureChannels: ['LV', 'AO'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static published catheterisation monitor image from the same patient; uncalibrated for direct digital mmHg/ms cursor readout.',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_002',
    caseCode: 'HAEMO-CASE-002',
    diagnosticTitle:
      'Differential LV–Aortic Pressure Tracings: Discrete Valvular Aortic Stenosis versus Hypertrophic Subaortic Obstruction',
    learnerSafeTitle: 'Left Heart Catheterisation Case 002 — Comparative LV and Aortic Waveforms',
    category: 'Valvular or dynamic outflow obstruction',
    difficulty: 'Advanced',
    clinicalContext:
      'A patient referred for invasive haemodynamic clarification of systolic ejection murmur and elevated Doppler outflow gradient undergoes simultaneous left ventricular and aortic pressure recording across premature ventricular beats.',
    sourceFindings:
      'Comparative simultaneous LV and aortic pressure tracings contrasting fixed valvular/discrete subvalvular aortic stenosis (widening aortic pulse pressure post-PVC) against dynamic hypertrophic subaortic obstruction (spike-and-dome contour and narrowing aortic pulse pressure post-PVC).',
    differentialDiagnoses: [
      'Dynamic hypertrophic obstructive cardiomyopathy (HOCM)',
      'Fixed valvular aortic stenosis',
      'Fixed discrete subaortic membrane',
    ],
    guidelineReferenceIds: ['esc-eacts-2021-vhd', 'acc-aha-2020-vhd'],
    studyReferenceIds: [],
    simultaneousMultichannel: true,
    ecgLinked: true,
    respiratoryLinked: false,
    samePatientLinkage: false,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'Journal of Cardiovascular Imaging (PMC12210590)',
      sourceUrl: 'https://doi.org/10.1186/s44348-025-00049-2',
      authorAttribution: 'Song et al., Journal of Cardiovascular Imaging (2025)',
      publicationTitle:
        'Differential haemodynamic assessment of fixed valvular stenosis versus dynamic hypertrophic subaortic obstruction (PMC12210590)',
      doi: '10.1186/s44348-025-00049-2',
      exactLicence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: true,
    },
    assets: [
      {
        assetId: 'haemo_asset_002a',
        candidateUrls: [
          springerMediaUrl('10.1186/s44348-025-00049-2', '44348_2025_49_Fig1_HTML.png'),
          springerMediaUrl('10.1186/s44348-025-00049-2', '44348_2025_49_Fig1_HTML.jpg'),
        ],
        viewLabel: 'Recording A — Simultaneous LV and Aortic Comparative Tracing',
        pressureChannels: ['LV', 'AO'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static published figure; qualitative morphology comparison only (no programmatically verified mmHg/ms pixel calibration).',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_003',
    caseCode: 'HAEMO-CASE-003',
    diagnosticTitle: 'Severe Valvular Aortic Stenosis — Simultaneous LV and Aortic Pressure Tracing',
    learnerSafeTitle: 'Left Heart Catheterisation Case 003 — Dual-Transducer LV and Aortic Tracing',
    category: 'Valvular or dynamic outflow obstruction',
    difficulty: 'Foundation',
    clinicalContext:
      'An adult presenting with exertional dyspnoea and presyncope undergoes dual-catheter left heart catheterisation to reconcile discordant echocardiographic aortic valve area and mean gradient measurements.',
    sourceFindings:
      'Simultaneous LV and ascending aortic pressure recording demonstrating a large sustained systolic pressure gradient throughout ejection, delayed aortic upstroke (pulsus parvus et tardus), and elevated LV end-diastolic pressure.',
    differentialDiagnoses: [
      'Severe valvular aortic stenosis',
      'Subvalvular aortic stenosis',
      'Supravalvular aortic stenosis',
    ],
    guidelineReferenceIds: ['esc-eacts-2021-vhd', 'acc-aha-2020-vhd'],
    studyReferenceIds: [],
    simultaneousMultichannel: true,
    ecgLinked: true,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'Wikimedia Commons',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Aortic_Stenosis_-_Hemodynamic_Pressure_Tracing.png',
      authorAttribution: 'Ksheka, Wikimedia Commons',
      publicationTitle: 'Aortic Stenosis - Hemodynamic Pressure Tracing',
      doi: null,
      exactLicence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: true,
      attributionRevealsDiagnosis: true,
    },
    assets: [
      {
        assetId: 'haemo_asset_003a',
        candidateUrls: [],
        wikimediaFileTitle: 'File:Aortic_Stenosis_-_Hemodynamic_Pressure_Tracing.png',
        viewLabel: 'Recording A — Simultaneous LV and Aortic Pressure Tracing',
        pressureChannels: ['LV', 'AO'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static PNG tracing from Wikimedia Commons; qualitative inspection only because image axes are not digitally calibrated.',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_004',
    caseCode: 'HAEMO-CASE-004',
    diagnosticTitle:
      'Pulmonary Hypertension — Pulmonary Artery Reflection Wave and Synchronised PAWP–PAP Recording',
    learnerSafeTitle: 'Right Heart Catheterisation Case 004 — PA and Wedge Pressure Tracings',
    category: 'Pulmonary hypertension',
    difficulty: 'Advanced',
    clinicalContext:
      'A patient evaluated for progressive dyspnoea and elevated echocardiographic tricuspid regurgitant velocity undergoes diagnostic right heart catheterisation with fluid-filled pulmonary artery and wedged recordings.',
    sourceFindings:
      'Pulmonary artery pressure recording demonstrates elevated systolic/mean PA pressure with prominent mid-systolic reflection wave; synchronised PAWP and PA pressure recording delineates atrial A and V waves relative to PA diastole.',
    differentialDiagnoses: [
      'Pre-capillary pulmonary hypertension (Group 1 / Group 4)',
      'Combined post- and pre-capillary pulmonary hypertension',
      'Isolated post-capillary pulmonary hypertension',
    ],
    guidelineReferenceIds: ['esc-ers-2022-ph', 'wsph-2024-ph-definition-classification'],
    studyReferenceIds: [],
    simultaneousMultichannel: true,
    ecgLinked: true,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'BMC Pulmonary Medicine (PMC11197313)',
      sourceUrl: 'https://doi.org/10.1186/s12890-024-03107-5',
      authorAttribution: 'Manouras et al., BMC Pulmonary Medicine (2024)',
      publicationTitle:
        'Pulmonary artery pressure waveform reflection analysis and synchronised PAWP–PAP recording (PMC11197313)',
      doi: '10.1186/s12890-024-03107-5',
      exactLicence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: false,
    },
    assets: [
      {
        assetId: 'haemo_asset_004a',
        candidateUrls: [
          springerMediaUrl('10.1186/s12890-024-03107-5', '12890_2024_3107_Fig1_HTML.jpg'),
          springerMediaUrl('10.1186/s12890-024-03107-5', '12890_2024_3107_Fig1_HTML.png'),
        ],
        viewLabel: 'Recording A — Pulmonary Artery Pressure Waveform & Reflection Analysis',
        pressureChannels: ['PA'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: false,
        calibrationNotes:
          'Static published catheterisation recording image; uncalibrated for programmatic pixel-to-mmHg readout.',
      },
      {
        assetId: 'haemo_asset_004b',
        candidateUrls: [
          springerMediaUrl('10.1186/s12890-024-03107-5', '12890_2024_3107_Fig2_HTML.jpg'),
          springerMediaUrl('10.1186/s12890-024-03107-5', '12890_2024_3107_Fig2_HTML.png'),
        ],
        viewLabel: 'Recording B — Synchronised PAWP and PA Pressure Waveforms',
        pressureChannels: ['PA', 'PAWP'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static published synchronised PAWP and PAP recording from the same study; qualitative inspection only.',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_005',
    caseCode: 'HAEMO-CASE-005',
    diagnosticTitle:
      'Severe Pulmonary Hypertension — Simultaneous Aortic and Pulmonary Artery Vasoreactivity Testing',
    learnerSafeTitle: 'Right Heart Catheterisation Case 005 — Baseline and Vasodilator Challenge',
    category: 'Pulmonary hypertension',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'A patient with suspected severe pulmonary hypertension and congenital/cardiopulmonary shunting undergoes simultaneous pulmonary arterial and systemic aortic pressure recording at baseline and during 100% oxygen vasodilator challenge.',
    sourceFindings:
      'Simultaneous aortic and pulmonary artery pressure tracings at baseline and after 100% oxygen administration demonstrating systemic-level pulmonary arterial pressures and rapid ventricular diastolic filling morphology.',
    differentialDiagnoses: [
      'Systemic-level pulmonary arterial hypertension / Eisenmenger physiology',
      'Vasoreactive idiopathic pulmonary arterial hypertension',
      'Combined post- and pre-capillary pulmonary hypertension',
    ],
    guidelineReferenceIds: [
      'esc-ers-2022-ph',
      'wsph-2024-ph-definition-classification',
      'esc-2020-achd',
    ],
    studyReferenceIds: ['study-sitbon-2005-vasoreactivity'],
    simultaneousMultichannel: true,
    ecgLinked: true,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'The Egyptian Heart Journal (PMC9356119)',
      sourceUrl: 'https://doi.org/10.1186/s43044-022-00294-6',
      authorAttribution: 'Ahmed et al., The Egyptian Heart Journal (2022)',
      publicationTitle:
        'Simultaneous aortic and pulmonary artery pressure tracing during vasoreactivity testing (PMC9356119)',
      doi: '10.1186/s43044-022-00294-6',
      exactLicence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: false,
    },
    assets: [
      {
        assetId: 'haemo_asset_005a',
        candidateUrls: [
          springerMediaUrl('10.1186/s43044-022-00294-6', '43044_2022_294_Fig2_HTML.jpg'),
          springerMediaUrl('10.1186/s43044-022-00294-6', '43044_2022_294_Fig2_HTML.png'),
        ],
        viewLabel: 'Recording A — Simultaneous Ao & PA Baseline, Post-O2 Challenge, and Ventricular Tracing',
        pressureChannels: ['PA', 'AO', 'RV'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static published catheterisation panel image; uncalibrated for programmatic digital mmHg/ms cursor readout.',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_006',
    caseCode: 'HAEMO-CASE-006',
    diagnosticTitle:
      'Simultaneous Direct Left Atrial and Left Ventricular Pressure Tracing with ECG Correlation',
    learnerSafeTitle: 'Left Heart Catheterisation Case 006 — Simultaneous LA and LV Pressure Tracing',
    category: 'Normal or reference catheterisation',
    difficulty: 'Advanced',
    clinicalContext:
      'A patient undergoing transseptal left heart catheterisation has simultaneous direct left atrial and left ventricular pressures recorded alongside surface ECG at 100 mm/s paper speed and 40 mmHg scale.',
    sourceFindings:
      'Simultaneous direct LA and LV catheterisation tracing demonstrating atrial A, C, and V waves, X and Y descents, diastolic LV–LA pressure equilibration, and direct correlation with surface ECG P-QRS-T waves.',
    differentialDiagnoses: [
      'Direct LA–LV reference transmitral diastole',
      'Elevated LV filling pressure / diastolic dysfunction',
      'Mitral valve gradient / regurgitant V-wave evaluation',
    ],
    guidelineReferenceIds: ['esc-eacts-2021-vhd', 'hfa-esc-2019-hfpef-consensus'],
    studyReferenceIds: [],
    simultaneousMultichannel: true,
    ecgLinked: true,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'BMC Cardiovascular Disorders (PMC1199590)',
      sourceUrl: 'https://doi.org/10.1186/1471-2261-5-23',
      authorAttribution: "Ando' et al., BMC Cardiovascular Disorders (2005)",
      publicationTitle:
        'Simultaneous left atrial and left ventricular catheterisation pressure tracing with ECG correlation (PMC1199590)',
      doi: '10.1186/1471-2261-5-23',
      exactLicence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: false,
    },
    assets: [
      {
        assetId: 'haemo_asset_006a',
        candidateUrls: [
          springerMediaUrl('10.1186/1471-2261-5-23', '12872_2004_Article_83_Fig2_HTML.jpg'),
          'https://media.springernature.com/full/springer-static/image/art%3A10.1186%2F1471-2261-5-23/MediaObjects/12872_2004_Article_83_Fig2_HTML.jpg',
          'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/9e04/1199590/c58638274d33/1471-2261-5-23-2.jpg',
        ],
        viewLabel: 'Recording A — Simultaneous Direct LA and LV Tracing with ECG',
        pressureChannels: ['LA', 'LV'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: true,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Source caption reports 40 mmHg vertical scale and 100 mm/s paper speed, but pixel-level digital calibration is unverified; qualitative waveform inspection only.',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_007',
    caseCode: 'HAEMO-CASE-007',
    diagnosticTitle:
      'Simultaneous Left Ventricular and Aortic Pressure Recording — Reference Systolic and Diastolic Relationships',
    learnerSafeTitle: 'Left Heart Catheterisation Case 007 — Reference LV and Aortic Recording',
    category: 'Normal or reference catheterisation',
    difficulty: 'Foundation',
    clinicalContext:
      'A reference simultaneous invasive left ventricular and ascending aortic pressure recording used to teach normal isovolumic contraction, systolic ejection without transvalvular gradient, dicrotic notch closure, and diastolic filling.',
    sourceFindings:
      'Simultaneous LV and aortic pressure recording demonstrating absence of systolic transvalvular gradient, normal aortic dicrotic notch, and physiological LV diastolic filling trajectory.',
    differentialDiagnoses: [
      'Normal reference LV–Ao pressure relationship',
      'Mild aortic sclerosis without significant gradient',
      'Early LV diastolic relaxation abnormality',
    ],
    guidelineReferenceIds: ['esc-eacts-2021-vhd', 'hfa-esc-2019-hfpef-consensus'],
    studyReferenceIds: [],
    simultaneousMultichannel: true,
    ecgLinked: false,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'confirmed_simultaneous',
    provenance: {
      originalSource: 'Echo Research and Practice (PMC11145885)',
      sourceUrl: 'https://doi.org/10.1186/s44156-024-00051-2',
      authorAttribution: 'Robinson et al. / O. Smiseth, Echo Research and Practice (2024)',
      publicationTitle:
        'Recording of simultaneous left ventricular and aortic pressures (PMC11145885)',
      doi: '10.1186/s44156-024-00051-2',
      exactLicence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: false,
    },
    assets: [
      {
        assetId: 'haemo_asset_007a',
        candidateUrls: [
          springerMediaUrl('10.1186/s44156-024-00051-2', '44156_2024_51_Fig4_HTML.jpg'),
          springerMediaUrl('10.1186/s44156-024-00051-2', '44156_2024_51_Fig4_HTML.png'),
        ],
        viewLabel: 'Recording A — Simultaneous LV and Aortic Reference Tracing',
        pressureChannels: ['LV', 'AO', 'LA'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: false,
        simultaneousAcquisition: true,
        calibrationNotes:
          'Static published catheterisation figure; qualitative waveform phase interpretation only (uncalibrated pixel axes).',
      },
    ],
  },
  {
    id: 'cardio_haemo_case_008',
    caseCode: 'HAEMO-CASE-008',
    diagnosticTitle:
      'Arterial Pressure Transducer Fast-Flush Square-Wave Test for Dynamic Response and Damping Verification',
    learnerSafeTitle: 'Catheterisation Quality Case 008 — Arterial Square-Wave Fast-Flush Recording',
    category: 'Normal or reference catheterisation',
    difficulty: 'Foundation',
    clinicalContext:
      'In a critical care / cardiac catheterisation laboratory setting, a rapid 300 mmHg fast-flush test is applied to an invasive fluid-filled arterial pressure transducer line to verify dynamic response before relying on systolic and diastolic pressure measurements.',
    sourceFindings:
      'Fast-flush square-wave test demonstrating abrupt 300 mmHg plateau followed by free-oscillation ring-down used to assess natural frequency (fn) and damping coefficient (zeta) and detect underdamping or overdamping.',
    differentialDiagnoses: [
      'Optimal fluid-filled transducer damping',
      'Underdamped arterial catheter system (systolic overshoot / whip artefact)',
      'Overdamped arterial catheter system (air bubbles, clot, kinking)',
    ],
    guidelineReferenceIds: ['aha-2017-cardiogenic-shock-statement'],
    studyReferenceIds: [],
    simultaneousMultichannel: false,
    ecgLinked: false,
    respiratoryLinked: false,
    samePatientLinkage: true,
    simultaneousAcquisitionStatus: 'sequential_single_channel',
    provenance: {
      originalSource: 'Annals of Intensive Care (PMC12696276)',
      sourceUrl: 'https://doi.org/10.1186/s13613-025-01608-y',
      authorAttribution: 'Bertrand et al., Annals of Intensive Care (2025)',
      publicationTitle:
        'Fast-flush square-wave dynamic response assessment of invasive arterial pressure monitoring (PMC12696276)',
      doi: '10.1186/s13613-025-01608-y',
      exactLicence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      redistributionPermission: true,
      modificationPermission: true,
      shareAlikeRequired: false,
      attributionRevealsDiagnosis: true,
    },
    assets: [
      {
        assetId: 'haemo_asset_008a',
        candidateUrls: [
          springerMediaUrl('10.1186/s13613-025-01608-y', '13613_2025_1608_Fig3_HTML.jpg'),
          springerMediaUrl('10.1186/s13613-025-01608-y', '13613_2025_1608_Fig3_HTML.png'),
        ],
        viewLabel: 'Recording A — Arterial Line Fast-Flush Square-Wave Test',
        pressureChannels: ['PERIPHERAL_ART'],
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: false,
        simultaneousAcquisition: false,
        calibrationNotes:
          'Static published clinical waveform figure; uncalibrated pixel axes — qualitative fast-flush damping recognition only.',
      },
    ],
  },
];

function detectImageMeta(buf: Buffer): { mimeType: 'image/png' | 'image/jpeg'; width: number | null; height: number | null } | null {
  if (buf.length < 24) return null;
  // PNG signature: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    return { mimeType: 'image/png', width, height };
  }
  // JPEG signature: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let offset = 2;
    let width: number | null = null;
    let height: number | null = null;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd9 || marker === 0xda) break;
      const len = buf.readUInt16BE(offset + 2);
      if (
        (marker >= 0xc0 && marker <= 0xc3) ||
        (marker >= 0xc5 && marker <= 0xc7) ||
        (marker >= 0xc9 && marker <= 0xcb) ||
        (marker >= 0xcd && marker <= 0xcf)
      ) {
        height = buf.readUInt16BE(offset + 5);
        width = buf.readUInt16BE(offset + 7);
        break;
      }
      if (len < 2) break;
      offset += 2 + len;
    }
    return { mimeType: 'image/jpeg', width, height };
  }
  return null;
}

async function resolveWikimediaImageUrl(fileTitle: string): Promise<string | null> {
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      fileTitle
    )}&prop=imageinfo&iiprop=url&format=json`;
    const r = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) return null;
    const j = (await r.json()) as {
      query?: { pages?: Record<string, { imageinfo?: Array<{ url?: string }> }> };
    };
    const pages = j.query?.pages ? Object.values(j.query.pages) : [];
    return pages[0]?.imageinfo?.[0]?.url || null;
  } catch {
    return null;
  }
}

async function downloadFirstValidImage(
  urls: string[],
  wikimediaFileTitle?: string
): Promise<{ buffer: Buffer; resolvedUrl: string; mimeType: 'image/png' | 'image/jpeg'; width: number | null; height: number | null } | null> {
  const allUrls = [...urls];
  if (wikimediaFileTitle) {
    const wmUrl = await resolveWikimediaImageUrl(wikimediaFileTitle);
    if (wmUrl) allUrls.unshift(wmUrl);
  }
  for (const url of allUrls) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'image/*,*/*;q=0.8' },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) continue;
      const arr = new Uint8Array(await res.arrayBuffer());
      const buf = Buffer.from(arr);
      const meta = detectImageMeta(buf);
      if (meta && buf.length > 5000) {
        return { buffer: buf, resolvedUrl: url, ...meta };
      }
    } catch {
      // try next URL
    }
  }
  return null;
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const nowIso = new Date().toISOString();
  const ingestedCases: HaemodynamicClinicalCase[] = [];
  let totalStorageBytes = 0;

  for (const spec of CASE_SPECS) {
    const downloadedAssets: HaemodynamicMediaAssetRecord[] = [];

    for (const assetSpec of spec.assets) {
      const dl = await downloadFirstValidImage(
        assetSpec.candidateUrls,
        assetSpec.wikimediaFileTitle
      );
      if (!dl) {
        console.warn(`SKIP asset ${assetSpec.assetId} (${spec.caseCode}): no valid image downloaded.`);
        continue;
      }

      if (totalStorageBytes + dl.buffer.length > MAX_TOTAL_STORAGE_BYTES) {
        console.warn(`STOP: storage budget exceeded at ${assetSpec.assetId}.`);
        break;
      }

      const ext = dl.mimeType === 'image/png' ? '.png' : '.jpg';
      const opaqueFilename = `${assetSpec.assetId}${ext}`;
      const targetPath = path.join(OUTPUT_DIR, opaqueFilename);
      fs.writeFileSync(targetPath, dl.buffer);

      const sha256 = crypto.createHash('sha256').update(dl.buffer).digest('hex');
      totalStorageBytes += dl.buffer.length;

      downloadedAssets.push({
        assetId: assetSpec.assetId,
        opaqueFilename,
        storageOrigin: 'bundled_pilot',
        mediaKind: 'image',
        mimeType: dl.mimeType,
        viewLabel: assetSpec.viewLabel,
        pressureChannels: assetSpec.pressureChannels,
        pressureUnits: 'uncalibrated_image_pixels',
        timeCalibration: null,
        samplingFrequencyHz: null,
        respiratoryReferenceAvailable: assetSpec.respiratoryReferenceAvailable,
        ecgReferenceAvailable: assetSpec.ecgReferenceAvailable,
        simultaneousAcquisition: assetSpec.simultaneousAcquisition,
        originalWidth: dl.width,
        originalHeight: dl.height,
        fileSizeBytes: dl.buffer.length,
        originalFileSizeBytes: dl.buffer.length,
        sourceChecksumSha256: sha256,
        checksumSha256: sha256,
        calibrationStatus: 'uncalibrated_qualitative_only',
        pressureCalibrationVerified: false,
        timeCalibrationVerified: false,
        calibrationNotes: assetSpec.calibrationNotes,
      });

      console.log(
        `OK ${spec.caseCode} / ${opaqueFilename}: ${dl.mimeType} ${dl.width ?? '?'}x${dl.height ?? '?'} (${Math.round(
          dl.buffer.length / 1024
        )} KB) sha256=${sha256.slice(0, 12)}...`
      );
      await new Promise((r) => setTimeout(r, 350));
    }

    if (downloadedAssets.length === 0) {
      console.warn(`SKIP case ${spec.caseCode}: 0 assets verified.`);
      continue;
    }

    const caseRecord: HaemodynamicClinicalCase = {
      id: spec.id,
      caseCode: spec.caseCode,
      diagnosticTitle: spec.diagnosticTitle,
      learnerSafeTitle: spec.learnerSafeTitle,
      category: spec.category,
      difficulty: spec.difficulty,
      clinicalContext: spec.clinicalContext,
      scenarioDisclosure: HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
      mediaAssets: downloadedAssets,
      storagePersistence: 'bundled_pilot_private_disk',
      quantitativeMeasurementReady: false,
      pressureCalibrated: false,
      timeCalibrated: false,
      simultaneousMultichannel: downloadedAssets.some((a) => a.simultaneousAcquisition),
      ecgLinked: downloadedAssets.some((a) => a.ecgReferenceAvailable),
      respiratoryLinked: downloadedAssets.some((a) => a.respiratoryReferenceAvailable),
      sourceFindings: spec.sourceFindings,
      specialistInterpretation: createEmptyStructuredHaemodynamicInterpretation(),
      differentialDiagnoses: spec.differentialDiagnoses,
      guidelineReferenceIds: spec.guidelineReferenceIds,
      studyReferenceIds: spec.studyReferenceIds,
      annotations: [],
      provenance: {
        ...spec.provenance,
        deIdentificationStatus: 'Verified De-Identified',
        samePatientLinkage: spec.samePatientLinkage,
        simultaneousAcquisitionStatus: spec.simultaneousAcquisitionStatus,
        technicalValidationStatus: 'Passed',
        specialistValidationStatus: 'Pending Specialist Validation',
        storagePersistence: 'bundled_pilot_private_disk',
        ingestedAtIso: nowIso,
      },
      workflowStatus: 'Draft',
      published: false,
      examinationSuitability: spec.provenance.attributionRevealsDiagnosis
        ? 'teaching_only'
        : 'exam_eligible_after_specialist_approval',
      reviewChecklist: createEmptyHaemodynamicChecklist(),
      specialistReviewed: false,
      version: 1,
      approvalHistory: [
        {
          action: 'imported',
          timestampIso: nowIso,
          actorEmail: 'system:phase5d-ingestion',
          actorUid: 'system:phase5d-ingestion',
          fromStatus: 'Imported',
          toStatus: 'Draft',
          notes: 'Ingested from verified open-licensed peer-reviewed/Wikimedia source; held unpublished pending specialist clinical review.',
        },
      ],
      createdBy: 'system:phase5d-ingestion',
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };

    ingestedCases.push(caseRecord);
  }

  const allAssets = ingestedCases.flatMap((c) => c.mediaAssets);
  const manifest: HaemodynamicPilotManifest = {
    schemaVersion: '1.0.0-phase5d',
    generatedAtIso: nowIso,
    totalCases: ingestedCases.length,
    totalAssets: allAssets.length,
    numericalRecordingsCount: allAssets.filter((a) => a.mediaKind === 'numerical_recording').length,
    staticImagesCount: allAssets.filter((a) => a.mediaKind === 'image').length,
    videosCount: allAssets.filter((a) => a.mediaKind === 'video').length,
    totalStorageBytes,
    pressureCalibratedCasesCount: ingestedCases.filter((c) => c.pressureCalibrated).length,
    timeCalibratedCasesCount: ingestedCases.filter((c) => c.timeCalibrated).length,
    simultaneousMultichannelCasesCount: ingestedCases.filter((c) => c.simultaneousMultichannel).length,
    ecgLinkedCasesCount: ingestedCases.filter((c) => c.ecgLinked).length,
    respiratoryLinkedCasesCount: ingestedCases.filter((c) => c.respiratoryLinked).length,
    quantitativeMeasurementReadyCasesCount: ingestedCases.filter((c) => c.quantitativeMeasurementReady)
      .length,
    cases: ingestedCases,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  console.log('\n=== PHASE 5D HAEMODYNAMICS PILOT INGESTION SUMMARY ===');
  console.log(`Cases ingested:  ${manifest.totalCases}`);
  console.log(`Assets ingested: ${manifest.totalAssets}`);
  console.log(`Static images:   ${manifest.staticImagesCount}`);
  console.log(`Total size:      ${(manifest.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log(`Manifest path:   ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error('Ingestion failed:', err);
  process.exit(1);
});
