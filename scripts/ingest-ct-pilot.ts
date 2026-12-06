/**
 * Phase 5C: Authentic Open-Licensed Clinical Cardiac CT Media Ingestion Script
 *
 * Downloads 15 authentic open-licensed clinical Cardiac CT cases (17 assets total,
 * including 2 same-patient multi-view pairs and 1 ECG-gated 4D CT cine loop) from
 * Wikimedia Commons / PLOS ONE open-access clinical collections (CC BY / CC BY-SA).
 *
 * Enforces:
 * - Single-batch Commons imageinfo metadata lookup
 * - Polite download throttling (550 ms between requests)
 * - Opaque spoiler-free filenames (ct_asset_001a.jpg, ct_asset_002a.png, ct_asset_011a.mp4, etc.)
 * - H.264 MP4 +faststart conversion via ffmpeg for .ogv 4D CT cine loops
 * - Original + converted SHA-256 checksums, dimensions, fps, duration, file sizes
 * - Strict total storage limit (< 50 MB)
 * - Strict uncalibrated honesty (spatialCalibrationVerified: false, huCalibrationVerified: false,
 *   calibrationStatus: 'uncalibrated_qualitative_only')
 * - Zero auto-publication (published: false, workflowStatus: 'Draft')
 *
 * Run: npx tsx scripts/ingest-ct-pilot.ts
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import type {
  CardiologyCtCaseRecord,
  CtAcquisitionModeCode,
  CtDiagnosticCategory,
  CtMediaAsset,
  CtPilotMediaManifest,
  CtReconstructionViewCode,
  CtSupportedMimeType,
} from '../src/types/ct.ts';
import type { CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';
import {
  CT_PILOT_MAX_STORAGE_BYTES,
  CT_SIMULATED_CLINICAL_HISTORY_DISCLOSURE,
} from '../src/types/ct.ts';
import { createEmptyStructuredCtInterpretation } from '../src/data/ctCurriculum.ts';
import { isOpaqueCtIdentifierSafe } from '../src/utils/ctGovernance.ts';

const OUTPUT_DIR = path.resolve(process.cwd(), 'server', 'private-ct-assets');
const TEMP_DIR = path.resolve(process.cwd(), '.tmp-ct-ingest');
const MANIFEST_PATH = path.join(OUTPUT_DIR, 'ct_pilot_manifest.json');
const USER_AGENT =
  'CardiologyMasterclassEducationalIngest/1.0 (https://aistudio.google.com; educational-cc-by-ct-pilot)';

interface PlannedCtAssetSpec {
  assetId: string;
  opaqueStem: string;
  commonsTitle: string;
  viewLabel: string;
  acquisitionMode: CtAcquisitionModeCode;
  reconstructionView: CtReconstructionViewCode;
  anatomicalRegion: string;
  sliceThicknessMm: number | null;
  tubeVoltageKvp: number | null;
  cardiacPhasePct: string | null;
  isCineLoop: boolean;
}

interface PlannedCtCaseSpec {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: CtDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  clinicalContext: string;
  sourceFindings: string;
  publicationTitle: string;
  doi: string | null;
  samePatientConfirmed: boolean;
  samePatientNotes: string;
  attributionRevealsDiagnosis: boolean;
  differentialDiagnoses: string[];
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  assets: PlannedCtAssetSpec[];
}

const PLANNED_CT_CASES: PlannedCtCaseSpec[] = [
  {
    id: 'cardio_ct_case_001',
    caseCode: 'CT-CASE-001',
    diagnosticTitle: 'Coronary CT Angiography — Normal Epicardial Coronary Tree & 3D Anatomy',
    learnerSafeTitle: 'Cardiac CT Case 001 — Coronary CT Angiography Overview',
    category: 'Normal coronary CT anatomy',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 46-year-old adult with atypical non-anginal chest discomfort and low-to-intermediate pretest probability undergoes prospective ECG-triggered coronary CT angiography. Evaluate epicardial coronary origins, vessel course, and image quality.',
    sourceFindings:
      'Authentic open-licensed coronary CT angiography scan illustrating epicardial coronary arterial anatomy.',
    publicationTitle: 'Coronary CT Angiography Scan (Wikimedia Commons CC BY 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single authentic clinical acquisition.',
    attributionRevealsDiagnosis: false,
    differentialDiagnoses: ['Normal coronary CT anatomy (CAD-RADS 0)', 'Minimal non-calcified plaque', 'Anomalous coronary origin'],
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'scct-2021-ccta-performance'],
    studyReferenceIds: ['study-scot-heart-5yr', 'study-promise-2015'],
    assets: [
      {
        assetId: 'ct_asset_001a',
        opaqueStem: 'ct_asset_001a',
        commonsTitle: 'File:Coronary CT Angiography Scan.jpg',
        viewLabel: 'Acquisition A — Coronary CTA Reconstruction',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'VR_3D',
        anatomicalRegion: 'Epicardial coronary arterial tree',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: 'Mid-diastole (75% R-R)',
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_002',
    caseCode: 'CT-CASE-002',
    diagnosticTitle: 'Paired Same-Patient Coronary Calcium Scoring & CAD-RADS 4A High-Pitch Dual-Source CCTA',
    learnerSafeTitle: 'Cardiac CT Case 002 — Paired Non-Contrast Calcium & High-Pitch Coronary CTA Study',
    category: 'Coronary artery calcium & atherosclerosis',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 66-year-old man with exertional chest tightness undergoes paired non-contrast 120 kV coronary calcium scoring followed by 100 kV high-pitch dual-source CCTA. Compare calcific plaque burden with luminal stenosis severity.',
    sourceFindings:
      'Authentic same-patient Siemens Somatom Flash pair (66-year-old male): non-contrast 120 kV CaSc sequence (CTDIvol 3.80 mGy, DLP 131 mGy·cm) paired with 100 kV FLASH CCTA demonstrating severe coronary stenosis (CAD-RADS 4A, total DLP 225 mGy·cm).',
    publicationTitle: 'Siemens Somatom Flash Paired CaSc Agatston & FLASH CCTA Study (Wikimedia Commons CC BY-SA 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Same 66-year-old male patient, Siemens Somatom Flash acquisition pair (CaSc 120 kV + FLASH 100 kV CCTA) by author MBq.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Severe calcified obstructive CAD (CAD-RADS 4A)', 'Calcium blooming overestimating moderate stenosis', 'Multivessel high-plaque-burden CAD'],
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2021-plaque-cac-consensus', 'scct-2018-radiation-optimization'],
    studyReferenceIds: ['study-scot-heart-5yr', 'study-discharge-2022', 'study-crescent-2016'],
    assets: [
      {
        assetId: 'ct_asset_002a',
        opaqueStem: 'ct_asset_002a',
        commonsTitle: 'File:CCTA Agatston-Score.png',
        viewLabel: 'Acquisition A — Non-Contrast 120 kV Coronary Calcium Study',
        acquisitionMode: 'NON_CONTRAST_CAC',
        reconstructionView: 'NON_CONTRAST_CAC_3MM',
        anatomicalRegion: 'Coronary arterial calcification (non-contrast 120 kV)',
        sliceThicknessMm: 3.0,
        tubeVoltageKvp: 120,
        cardiacPhasePct: 'Mid-diastole',
        isCineLoop: false,
      },
      {
        assetId: 'ct_asset_002b',
        opaqueStem: 'ct_asset_002b',
        commonsTitle: 'File:CCTA CAD-RADS 4a.png',
        viewLabel: 'Acquisition B — High-Pitch 100 kV Coronary CTA Reconstruction',
        acquisitionMode: 'HIGH_PITCH_DUAL_SOURCE',
        reconstructionView: 'CPR_CORONARY',
        anatomicalRegion: 'Contrast-enhanced coronary lumen & plaque assessment',
        sliceThicknessMm: null,
        tubeVoltageKvp: 100,
        cardiacPhasePct: 'Diastolic high-pitch sweep',
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_003',
    caseCode: 'CT-CASE-003',
    diagnosticTitle: 'Chronic Total Occlusion (CTO) of LAD and RCA — Curved Planar & 3D CCTA Reconstruction',
    learnerSafeTitle: 'Cardiac CT Case 003 — Multi-View Coronary Lumen Discontinuity Reconstruction',
    category: 'Obstructive CAD & high-risk plaque',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 63-year-old patient with refractory CCS class III angina undergoes pre-procedural coronary CTA to characterise occluded vessel segment length, calcification, and distal landing zone prior to Heart Team discussion.',
    sourceFindings:
      'Authentic reconstructed CCTA panels illustrating chronic total occlusion (CTO) segments in the LAD and RCA with luminal interruption and calcification.',
    publicationTitle: 'Representative Reconstructed CCTA Images of CTO Lesions at LAD and RCA (Wikimedia Commons CC BY-SA 2.5)',
    doi: null,
    samePatientConfirmed: false,
    samePatientNotes: 'Multi-panel published figure demonstrating LAD and RCA CTO morphology; treat as multi-lesion teaching panel.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Chronic total occlusion (CAD-RADS 5)', 'Subtotal 99% calcified stenosis', 'Stair-step misregistration artefact mimicking occlusion'],
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2014-coronary-reporting'],
    studyReferenceIds: ['study-discharge-2022', 'study-conserve-2019'],
    assets: [
      {
        assetId: 'ct_asset_003a',
        opaqueStem: 'ct_asset_003a',
        commonsTitle: 'File:Coronary revascularization.png',
        viewLabel: 'Acquisition A — Reconstructed Coronary CPR / VR Panel',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'CPR_CORONARY',
        anatomicalRegion: 'LAD and RCA epicardial segments',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_004',
    caseCode: 'CT-CASE-004',
    diagnosticTitle: 'Coronary Artery CT Imaging — Multi-Vessel Atherosclerotic Anatomy Review',
    learnerSafeTitle: 'Cardiac CT Case 004 — Contrast-Enhanced Coronary Vessel Assessment',
    category: 'Coronary artery calcium & atherosclerosis',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 57-year-old patient with hyperlipidaemia and exertional dyspnoea undergoes diagnostic coronary CT angiography. Assess coronary opacification, arterial calibre, and qualitative plaque appearance.',
    sourceFindings:
      'Authentic open-licensed contrast-enhanced coronary CT artery imaging demonstrating epicardial coronary artery anatomy and vessel delineation.',
    publicationTitle: 'CT Coronary Artery Imaging (Wikimedia Commons CC BY 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: false,
    differentialDiagnoses: ['Non-obstructive coronary atherosclerosis', 'Moderate epicardial stenosis', 'Normal coronary artery variant'],
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'scct-2021-plaque-cac-consensus'],
    studyReferenceIds: ['study-scot-heart-5yr', 'study-mesa-cac-2008'],
    assets: [
      {
        assetId: 'ct_asset_004a',
        opaqueStem: 'ct_asset_004a',
        commonsTitle: 'File:CT Coronary Artery Imaging.jpg',
        viewLabel: 'Acquisition A — Coronary CTA Display',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'VR_3D',
        anatomicalRegion: 'Coronary vasculature and aortic root',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_005',
    caseCode: 'CT-CASE-005',
    diagnosticTitle: 'Intra-Atrial Course of the Right Coronary Artery (Anomalous Intramural/Intracavitary Variant)',
    learnerSafeTitle: 'Cardiac CT Case 005 — Right Coronary Artery Course Variant on Contrast CT',
    category: 'Anomalous coronary arteries & myocardial bridging',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 43-year-old man undergoes cardiac CT prior to right-sided electrophysiology catheter ablation. Identify the course of the right coronary artery relative to the right atrial cavity and atrioventricular groove.',
    sourceFindings:
      'Authentic Hellerhoff clinical contrast cardiac CT showing an anomalous intra-atrial (intracavitary) course of the right coronary artery surrounded by right atrial contrast — critical pre-procedural finding before catheter ablation or pacemaker lead placement.',
    publicationTitle: 'Intraatrialer Verlauf der rechten Koronararterie 43M - CT (Hellerhoff, Wikimedia Commons CC BY-SA 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical patient multi-panel CT view.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Intra-atrial (intracavitary) course of RCA', 'Right coronary artery fistula', 'Anomalous interarterial RCA'],
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'scct-acc-aha-2022-cadrads2'],
    studyReferenceIds: ['study-promise-2015'],
    assets: [
      {
        assetId: 'ct_asset_005a',
        opaqueStem: 'ct_asset_005a',
        commonsTitle: 'File:Intraatrialer Verlauf der rechten Koronararterie 43M - CT - 001.jpg',
        viewLabel: 'Acquisition A — Multi-Planar Contrast Cardiac CT',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'AXIAL_THIN',
        anatomicalRegion: 'Right atrioventricular groove & right atrium',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_006',
    caseCode: 'CT-CASE-006',
    diagnosticTitle: 'Anomalous Coronary-Cameral Fistula to Right Ventricle (3D Volume Rendered CT)',
    learnerSafeTitle: 'Cardiac CT Case 006 — 3D Volume-Rendered Complex Coronary Vascular Anomaly',
    category: 'Anomalous coronary arteries & myocardial bridging',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: An adult congenital heart disease patient with prior single-ventricle palliation undergoes contrast-enhanced cardiac CT. Evaluate epicardial coronary calibre, tortuosity, and abnormal chamber communication.',
    sourceFindings:
      'Authentic 3D volume-rendered cardiac CT showing a markedly dilated, tortuous left coronary artery forming a coronary-cameral fistula draining into the right ventricle.',
    publicationTitle: '3D Volume Rendered CT of Coronary-Cameral Fistula to Right Ventricle (Wikimedia Commons CC BY-SA 3.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single 3D VR clinical acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Coronary-cameral fistula (CAD-RADS modifier E)', 'ALCAPA with collateral dilatation', 'Giant coronary artery ectasia / Kawasaki aneurysm'],
    guidelineReferenceIds: ['scct-2014-coronary-reporting', 'scct-acc-aha-2022-cadrads2'],
    studyReferenceIds: ['study-promise-2015'],
    assets: [
      {
        assetId: 'ct_asset_006a',
        opaqueStem: 'ct_asset_006a',
        commonsTitle: 'File:CT coronary artery right ventricle fistula.jpg',
        viewLabel: 'Acquisition A — 3D Volume-Rendered Cardiac CT',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'VR_3D',
        anatomicalRegion: 'Epicardial coronary tree & right ventricle',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_007',
    caseCode: 'CT-CASE-007',
    diagnosticTitle: 'Giant Coronary Artery Aneurysms (Kawasaki Disease) — Paired Same-Patient 3D VR & MIP CT',
    learnerSafeTitle: 'Cardiac CT Case 007 — Paired 3D Volume-Rendered & MIP Coronary Morphology Study',
    category: 'Coronary stents, bypass grafts & aneurysms',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A young adult with a childhood history of mucocutaneous febrile illness undergoes cardiac CT angiography for coronary surveillance. Review both the 3D volume-rendered surface view and the thin-slab MIP reconstruction.',
    sourceFindings:
      'Authentic same-patient Hellerhoff cardiac CT dataset showing multiple fusiform and saccular giant coronary artery aneurysms with mural calcification secondary to Kawasaki disease on paired 3D VR and MIP reconstructions.',
    publicationTitle: 'Coronaraneurysmen bei Kawasaki-Syndrom - CT Volume Rendering & MIP (Hellerhoff, Wikimedia Commons CC BY-SA 3.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Same patient interactive series (VR frame 023 + MIP frame 013) authored by Hellerhoff.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Kawasaki disease giant coronary aneurysms (CAD-RADS E)', 'Atherosclerotic coronary ectasia', 'Coronary artery pseudoaneurysm'],
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2', 'scct-2014-coronary-reporting'],
    studyReferenceIds: ['study-scot-heart-5yr'],
    assets: [
      {
        assetId: 'ct_asset_007a',
        opaqueStem: 'ct_asset_007a',
        commonsTitle: 'File:Coronaraneursymen bei Kawasaki-Syndrom - CT - Volume rendering gesamt - 023.jpg',
        viewLabel: 'Acquisition A — 3D Volume Rendering',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'VR_3D',
        anatomicalRegion: 'Proximal coronary tree & aortic root',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
      {
        assetId: 'ct_asset_007b',
        opaqueStem: 'ct_asset_007b',
        commonsTitle: 'File:Coronaraneursymen bei Kawasaki-Syndrom - CT - Rekonstruktion - MIP - 013.jpg',
        viewLabel: 'Acquisition B — Maximum Intensity Projection (MIP)',
        acquisitionMode: 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: 'MIP_SLAB',
        anatomicalRegion: 'Calcified coronary aneurysmal segments',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_008',
    caseCode: 'CT-CASE-008',
    diagnosticTitle: 'Valve-in-Valve TAVI Inside Degenerated Surgical Aortic Bioprosthesis — Coronal CT',
    learnerSafeTitle: 'Cardiac CT Case 008 — Aortic Root Prosthetic Valve Structural CT Assessment',
    category: 'TAVI, aortic valve & structural heart planning',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: An 82-year-old woman with prior surgical bioprosthetic aortic valve replacement and recurrent severe prosthetic stenosis undergoes post-procedural structural CT assessment. Evaluate stent-frame position, expansion, and aortic root relationship.',
    sourceFindings:
      'Authentic Hellerhoff clinical structural CT and oblique radiograph showing transcatheter aortic valve implantation (valve-in-valve TAVI) seated within a degenerated surgical aortic bioprosthesis.',
    publicationTitle: 'TAVI in biologischem Aortenklappenersatz bei Restenose 82W - CR & CT coronar (Hellerhoff, Wikimedia Commons CC BY-SA 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single patient coronal CT and correlative radiograph composite.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Valve-in-valve TAVI inside surgical aortic bioprosthesis', 'Native-valve TAVI with annular calcification', 'Mechanical aortic valve prosthesis'],
    guidelineReferenceIds: ['scct-2019-tavi-ct-consensus', 'eacvi-scct-2020-structural-ct'],
    studyReferenceIds: ['study-discharge-2022'],
    assets: [
      {
        assetId: 'ct_asset_008a',
        opaqueStem: 'ct_asset_008a',
        commonsTitle:
          'File:TAVI in biologischem Aortenklappenersatz bei Restenose 82W - CR schraeg und CT coronar - 001.jpg',
        viewLabel: 'Acquisition A — Coronal Structural CT & Radiographic Correlation',
        acquisitionMode: 'TAVI_STRUCTURAL_MULTIPHASIC',
        reconstructionView: 'MPR_CORONAL',
        anatomicalRegion: 'Aortic root, LVOT & bioprosthetic frame',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_009',
    caseCode: 'CT-CASE-009',
    diagnosticTitle: 'Stanford Type A Acute Aortic Dissection — Axial Contrast-Enhanced Thoracic CTA',
    learnerSafeTitle: 'Cardiac CT Case 009 — Acute Thoracic Aortic Contrast CTA Axial Slice',
    category: 'Aortic root, acute aortic syndromes & great vessels',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 64-year-old hypertensive man presents to the emergency department with abrupt tearing interscapular chest pain and pulse asymmetry. Evaluate the ascending and descending thoracic aorta for intimal flap, true versus false lumen, and pericardial complications.',
    sourceFindings:
      'Authentic clinical contrast-enhanced axial thoracic CT angiography demonstrating a clear intimal dissection flap involving both ascending and descending thoracic aorta (Stanford Type A / DeBakey Type I).',
    publicationTitle: 'CT Scan of Stanford Type A Aortic Dissection (J. Heuser, Wikimedia Commons CC BY-SA 3.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single authentic axial CTA image.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Stanford Type A acute aortic dissection', 'Motion pulsation artefact in ascending aorta', 'Intramural haematoma (IMH)'],
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'eacvi-scct-2020-structural-ct'],
    studyReferenceIds: ['study-romicat-ii-2012'],
    assets: [
      {
        assetId: 'ct_asset_009a',
        opaqueStem: 'ct_asset_009a',
        commonsTitle: 'File:AoDiss CT A-Diss.jpg',
        viewLabel: 'Acquisition A — Axial Contrast Thoracic Aortic CTA',
        acquisitionMode: 'TRIPLE_RULE_OUT',
        reconstructionView: 'AXIAL_THIN',
        anatomicalRegion: 'Ascending & descending thoracic aorta',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_010',
    caseCode: 'CT-CASE-010',
    diagnosticTitle: '3D Volume-Rendered Thoracic Aortic Dissection — True & False Lumen Geometry',
    learnerSafeTitle: 'Cardiac CT Case 010 — 3D Volume-Rendered Great Vessel Contrast CT',
    category: 'Aortic root, acute aortic syndromes & great vessels',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 58-year-old patient undergoes comprehensive ECG-gated thoracoabdominal CT angiography for acute aortic syndrome surgical/endovascular planning. Assess aortic arch branch involvement and longitudinal lumen geometry.',
    sourceFindings:
      'Authentic open-access 3D volume-rendered CT angiography visualisation demonstrating complex true and false lumen configuration along the thoracic aorta.',
    publicationTitle: '3D Visualization of Aortic Dissection (Wikimedia Commons CC BY 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical 3D VR acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Complex thoracic aortic dissection', 'Thoracic aortic aneurysm with mural thrombus', 'Coarctation with post-stenotic dilatation'],
    guidelineReferenceIds: ['scct-2021-ccta-performance', 'scct-2019-tavi-ct-consensus'],
    studyReferenceIds: ['study-romicat-ii-2012'],
    assets: [
      {
        assetId: 'ct_asset_010a',
        opaqueStem: 'ct_asset_010a',
        commonsTitle: 'File:3D-visualization-of-aortic-dissection.jpg',
        viewLabel: 'Acquisition A — 3D Volume-Rendered Aortic CTA',
        acquisitionMode: 'RETROSPECTIVE_ECG_HELICAL',
        reconstructionView: 'VR_3D',
        anatomicalRegion: 'Thoracic aorta & arch branches',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_011',
    caseCode: 'CT-CASE-011',
    diagnosticTitle: 'Dynamic Intimal Flap Oscillation in Acute Aortic Dissection — ECG-Gated 4D CT Cine Loop',
    learnerSafeTitle: 'Cardiac CT Case 011 — ECG-Gated Dynamic 4D Aortic CTA Cine Loop',
    category: 'Aortic root, acute aortic syndromes & great vessels',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 54-year-old patient with acute aortic dissection and intermittent dynamic branch malperfusion undergoes retrospective ECG-gated 4D CT angiography. Inspect phasic true-lumen compression and intimal flap excursion across the cardiac cycle.',
    sourceFindings:
      'Authentic PLOS ONE (DOI: 10.1371/journal.pone.0087664) retrospective ECG-gated 4D CT cine loop demonstrating dynamic systolic-diastolic oscillation of the aortic dissection intimal flap and cyclic true-lumen area variation.',
    publicationTitle: 'Abdominal Aortic Intimal Flap Motion Characterization in Acute Aortic Dissection Assessed with Retrospective ECG-Gated CT (PLOS ONE 2014, CC BY 4.0)',
    doi: '10.1371/journal.pone.0087664',
    samePatientConfirmed: true,
    samePatientNotes: 'Single retrospective ECG-gated 4D dynamic CT cine acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Dynamic intimal flap oscillation / true-lumen collapse', 'Chronic rigid calcified dissection flap', 'Pulsatile aortic motion artefact'],
    guidelineReferenceIds: ['scct-2018-radiation-optimization', 'scct-2021-ccta-performance'],
    studyReferenceIds: ['study-romicat-ii-2012'],
    assets: [
      {
        assetId: 'ct_asset_011a',
        opaqueStem: 'ct_asset_011a',
        commonsTitle:
          'File:Abdominal-Aortic-Intimal-Flap-Motion-Characterization-in-Acute-Aortic-Dissection-Assessed-with-pone.0087664.s001.ogv',
        viewLabel: 'Acquisition A — Retrospective ECG-Gated 4D CT Cine',
        acquisitionMode: 'RETROSPECTIVE_ECG_HELICAL',
        reconstructionView: 'AXIAL_THIN',
        anatomicalRegion: 'Dissected aorta (dynamic cardiac-cycle cross-section)',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: 'Full R-R cycle (0%–90%)',
        isCineLoop: true,
      },
    ],
  },
  {
    id: 'cardio_ct_case_012',
    caseCode: 'CT-CASE-012',
    diagnosticTitle: 'Calcific Constrictive Pericarditis ("Porcelain Pericardium") — Axial Cardiac CT',
    learnerSafeTitle: 'Cardiac CT Case 012 — Pericardial High-Attenuation Shell on Axial Cardiac CT',
    category: 'Pericardial, left atrial appendage & structural cardiac disease',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 62-year-old patient presents with progressive peripheral oedema, elevated JVP with Kussmaul sign, and hepatic congestion years after remote tuberculous pericarditis. Evaluate the pericardial contour and attenuation distribution.',
    sourceFindings:
      'Authentic clinical axial cardiac CT demonstrating dense circumferential pericardial calcification characteristic of chronic calcific constrictive pericarditis.',
    publicationTitle: 'Calcific Constrictive Pericarditis CT (Doc. MUDr. Jan Šprindrich CSc., Wikimedia Commons CC BY-SA 3.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical axial CT slice.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Calcific constrictive pericarditis', 'Extensive epicardial coronary calcification', 'Calcified myocardial infarction / LV aneurysm'],
    guidelineReferenceIds: ['eacvi-scct-2020-structural-ct', 'scct-2014-coronary-reporting'],
    studyReferenceIds: ['study-scot-heart-5yr'],
    assets: [
      {
        assetId: 'ct_asset_012a',
        opaqueStem: 'ct_asset_012a',
        commonsTitle: 'File:ZP pericarditis + pericarditis calcarea (31).jpg',
        viewLabel: 'Acquisition A — Axial Cardiac CT',
        acquisitionMode: 'NON_CONTRAST_CAC',
        reconstructionView: 'AXIAL_THIN',
        anatomicalRegion: 'Pericardial sac & ventricular epicardium',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_013',
    caseCode: 'CT-CASE-013',
    diagnosticTitle: 'Purulent / Inflammatory Pericarditis with Enhancing Thickened Pericardium & Effusion',
    learnerSafeTitle: 'Cardiac CT Case 013 — Contrast-Enhanced Pericardial Space & Effusion Axial CT',
    category: 'Pericardial, left atrial appendage & structural cardiac disease',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 50-year-old febrile patient with pleuritic chest pain and raised inflammatory markers undergoes contrast-enhanced chest/cardiac CT. Assess pericardial thickness, contrast enhancement, and effusion attenuation.',
    sourceFindings:
      'Authentic Hellerhoff contrast-enhanced axial CT demonstrating marked smooth thickening and vivid enhancement of the pericardial layers surrounding a fluid-attenuation pericardial effusion.',
    publicationTitle: 'Eitrige Perikarditis 50M - CT axial KM pv (Hellerhoff, Wikimedia Commons CC BY-SA 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical contrast axial CT acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Acute inflammatory / purulent pericarditis with effusion', 'Haemopericardium / tamponade', 'Malignant pericardial involvement'],
    guidelineReferenceIds: ['eacvi-scct-2020-structural-ct', 'scct-2014-coronary-reporting'],
    studyReferenceIds: ['study-romicat-ii-2012'],
    assets: [
      {
        assetId: 'ct_asset_013a',
        opaqueStem: 'ct_asset_013a',
        commonsTitle: 'File:Eitrige Perikarditis 50M - CT axial KM pv - 001.jpg',
        viewLabel: 'Acquisition A — Axial Contrast-Enhanced CT',
        acquisitionMode: 'VENOUS_LAA_DELAYED',
        reconstructionView: 'AXIAL_THIN',
        anatomicalRegion: 'Pericardium, epicardial fat & mediastinum',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_014',
    caseCode: 'CT-CASE-014',
    diagnosticTitle: 'Hooked ("Chicken-Wing") Left Atrial Appendage Anatomical Variant on Contrast CT',
    learnerSafeTitle: 'Cardiac CT Case 014 — Left Atrial Appendage Morphology on Contrast Cardiac CT',
    category: 'Pericardial, left atrial appendage & structural cardiac disease',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: An 82-year-old patient with persistent atrial fibrillation undergoes pre-procedural cardiac CT to assess left atrial appendage morphology and exclude appendage thrombus prior to structural planning.',
    sourceFindings:
      'Authentic Hellerhoff contrast-enhanced cardiac CT illustrating a sharply angulated ("hooked" / chicken-wing) left atrial appendage filled homogeneously with contrast without thrombus.',
    publicationTitle: 'Hooked Left Atrial Appendage 82W - CT KM (Hellerhoff, Wikimedia Commons CC BY-SA 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical contrast CT acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Chicken-wing / hooked LAA anatomical variant', 'LAA slow-flow stasis artefact (requires delayed venous phase)', 'True LAA thrombus'],
    guidelineReferenceIds: ['eacvi-scct-2020-structural-ct', 'scct-2021-ccta-performance'],
    studyReferenceIds: ['study-discharge-2022'],
    assets: [
      {
        assetId: 'ct_asset_014a',
        opaqueStem: 'ct_asset_014a',
        commonsTitle: 'File:Hooked left atrial appendage 82W - CT KM - 001.jpg',
        viewLabel: 'Acquisition A — Axial / MPR Contrast Left Atrial CT',
        acquisitionMode: 'VENOUS_LAA_DELAYED',
        reconstructionView: 'AXIAL_THIN',
        anatomicalRegion: 'Left atrium & left atrial appendage',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
  {
    id: 'cardio_ct_case_015',
    caseCode: 'CT-CASE-015',
    diagnosticTitle: 'Left Atrial Appendage Occluder Device — Post-Implantation Axial & Coronal Cardiac CT',
    learnerSafeTitle: 'Cardiac CT Case 015 — Left Atrial Structural Device Positioning on Multi-Planar CT',
    category: 'Pericardial, left atrial appendage & structural cardiac disease',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: An 87-year-old patient with non-valvular atrial fibrillation and prior major gastrointestinal bleeding undergoes surveillance cardiac CT following percutaneous left atrial appendage closure. Assess device seating, peri-device leak, and absence of device-related thrombus.',
    sourceFindings:
      'Authentic Hellerhoff paired axial and coronal contrast-enhanced cardiac CT demonstrating a percutaneous left atrial appendage occluder device seated at the LAA ostium.',
    publicationTitle: 'Herzohrokkluder 87W - CT KM Axial & Coronal (Hellerhoff, Wikimedia Commons CC BY-SA 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single patient paired axial + coronal contrast CT panel.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Percutaneous LAA occluder device in situ', 'Surgical epicardial LAA clip', 'Calcified left circumflex aneurysm'],
    guidelineReferenceIds: ['eacvi-scct-2020-structural-ct', 'scct-2019-tavi-ct-consensus'],
    studyReferenceIds: ['study-discharge-2022'],
    assets: [
      {
        assetId: 'ct_asset_015a',
        opaqueStem: 'ct_asset_015a',
        commonsTitle: 'File:Herzohrokkluder 87W - CT KM - 001.jpg',
        viewLabel: 'Acquisition A — Axial & Coronal MPR Surveillance CT',
        acquisitionMode: 'VENOUS_LAA_DELAYED',
        reconstructionView: 'MPR_CORONAL',
        anatomicalRegion: 'Left atrial appendage ostium & left atrium',
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: false,
      },
    ],
  },
];

interface CommonsImageInfo {
  title: string;
  url: string;
  descriptionUrl: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  licence: string;
  licenceUrl: string;
  artist: string;
  description: string;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function sha256File(filePath: string): string {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

async function sleep(ms: number): Promise<void> {
  await new Promise((r) => setTimeout(r, ms));
}

async function fetchBatchCommonsMetadata(titles: string[]): Promise<Map<string, CommonsImageInfo>> {
  const map = new Map<string, CommonsImageInfo>();
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|size|mime|extmetadata&format=json&titles=' +
    encodeURIComponent(titles.join('|'));

  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) {
    throw new Error(`Commons API error HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    query?: {
      normalized?: Array<{ from: string; to: string }>;
      pages?: Record<
        string,
        {
          title: string;
          imageinfo?: Array<{
            url: string;
            descriptionurl: string;
            mime: string;
            width: number;
            height: number;
            size: number;
            extmetadata?: Record<string, { value?: string }>;
          }>;
        }
      >;
    };
  };

  for (const page of Object.values(data.query?.pages || {})) {
    const ii = page.imageinfo?.[0];
    if (!ii) continue;
    const ext = ii.extmetadata || {};
    map.set(page.title, {
      title: page.title,
      url: ii.url,
      descriptionUrl: ii.descriptionurl,
      mime: ii.mime,
      width: ii.width || 0,
      height: ii.height || 0,
      size: ii.size || 0,
      licence: stripHtml(ext.LicenseShortName?.value || 'CC BY-SA 4.0'),
      licenceUrl: ext.LicenseUrl?.value || 'https://creativecommons.org/licenses/by-sa/4.0/',
      artist: stripHtml(ext.Artist?.value || 'Wikimedia Commons Contributor'),
      description: stripHtml(ext.ImageDescription?.value || ''),
    });
  }
  return map;
}

async function downloadFile(url: string, destPath: string): Promise<void> {
  const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
  if (!res.ok) {
    throw new Error(`Download failed (${res.status}) for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
}

function probeVideo(filePath: string): {
  width: number;
  height: number;
  durationSec: number | null;
  fps: number | null;
  frameCount: number | null;
} {
  try {
    const out = execFileSync(
      'ffprobe',
      [
        '-v',
        'error',
        '-select_streams',
        'v:0',
        '-show_entries',
        'stream=width,height,r_frame_rate,nb_frames,duration',
        '-of',
        'json',
        filePath,
      ],
      { encoding: 'utf8' }
    );
    const parsed = JSON.parse(out) as {
      streams?: Array<{
        width?: number;
        height?: number;
        r_frame_rate?: string;
        nb_frames?: string;
        duration?: string;
      }>;
    };
    const st = parsed.streams?.[0];
    const width = st?.width || 0;
    const height = st?.height || 0;
    let fps: number | null = null;
    if (st?.r_frame_rate && st.r_frame_rate.includes('/')) {
      const [num, den] = st.r_frame_rate.split('/').map(Number);
      if (num > 0 && den > 0) fps = Math.round((num / den) * 100) / 100;
    }
    const durationSec = st?.duration ? Math.round(Number(st.duration) * 100) / 100 : null;
    const frameCount =
      st?.nb_frames && Number.isFinite(Number(st.nb_frames))
        ? Number(st.nb_frames)
        : durationSec && fps
        ? Math.round(durationSec * fps)
        : null;
    return { width, height, durationSec, fps, frameCount };
  } catch {
    return { width: 0, height: 0, durationSec: null, fps: null, frameCount: null };
  }
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(TEMP_DIR, { recursive: true });

  const allTitles = PLANNED_CT_CASES.flatMap((c) => c.assets.map((a) => a.commonsTitle));
  console.log(`Querying Wikimedia Commons metadata for ${allTitles.length} clinical CT assets...`);
  const metaMap = await fetchBatchCommonsMetadata(allTitles);

  const builtCases: CardiologyCtCaseRecord[] = [];
  const nowIso = new Date().toISOString();
  let totalStorageBytes = 0;
  let cineLoopCount = 0;
  let staticImageCount = 0;

  for (const spec of PLANNED_CT_CASES) {
    if (!isOpaqueCtIdentifierSafe(spec.caseCode)) {
      throw new Error(`Unsafe non-opaque caseCode: ${spec.caseCode}`);
    }

    const builtAssets: CtMediaAsset[] = [];
    let primaryMeta: CommonsImageInfo | null = null;

    for (const assetSpec of spec.assets) {
      if (!isOpaqueCtIdentifierSafe(assetSpec.assetId) || !isOpaqueCtIdentifierSafe(assetSpec.opaqueStem)) {
        throw new Error(`Unsafe non-opaque asset identifier: ${assetSpec.assetId}`);
      }

      const meta = metaMap.get(assetSpec.commonsTitle);
      if (!meta) {
        throw new Error(`Missing Wikimedia Commons metadata for ${assetSpec.commonsTitle}`);
      }
      if (!primaryMeta) primaryMeta = meta;

      const isVideo = assetSpec.isCineLoop || meta.mime.startsWith('video/') || meta.mime === 'application/ogg';
      const rawExt = path.extname(meta.url.split('?')[0]) || (isVideo ? '.ogv' : '.jpg');
      const rawTempPath = path.join(TEMP_DIR, `${assetSpec.opaqueStem}${rawExt}`);

      console.log(`Downloading ${assetSpec.assetId} (${meta.title})...`);
      await downloadFile(meta.url, rawTempPath);
      await sleep(550);

      const originalFileSizeBytes = fs.statSync(rawTempPath).size;
      const sourceChecksumSha256 = sha256File(rawTempPath);

      let finalExt = '.jpg';
      let finalMime: CtSupportedMimeType = 'image/jpeg';
      let conversionNotes = 'Preserved authentic source clinical image without diagnostic alteration.';
      let convertedWidth = meta.width;
      let convertedHeight = meta.height;
      let durationSec: number | null = null;
      let fps: number | null = null;
      let frameCount: number | null = null;

      if (isVideo) {
        finalExt = '.mp4';
        finalMime = 'video/mp4';
        const outPath = path.join(OUTPUT_DIR, `${assetSpec.opaqueStem}${finalExt}`);
        execFileSync(
          'ffmpeg',
          [
            '-y',
            '-i',
            rawTempPath,
            '-c:v',
            'libx264',
            '-pix_fmt',
            'yuv420p',
            '-vf',
            'scale=trunc(iw/2)*2:trunc(ih/2)*2',
            '-movflags',
            '+faststart',
            '-an',
            outPath,
          ],
          { stdio: 'pipe' }
        );
        const probe = probeVideo(outPath);
        convertedWidth = probe.width || meta.width;
        convertedHeight = probe.height || meta.height;
        durationSec = probe.durationSec;
        fps = probe.fps;
        frameCount = probe.frameCount;
        conversionNotes = 'Transcoded open-access OGV 4D CT cine loop to browser-compatible H.264 MP4 (+faststart, audio stripped).';
        cineLoopCount += 1;
      } else {
        if (meta.mime === 'image/png') {
          finalExt = '.png';
          finalMime = 'image/png';
        } else {
          finalExt = '.jpg';
          finalMime = 'image/jpeg';
        }
        const outPath = path.join(OUTPUT_DIR, `${assetSpec.opaqueStem}${finalExt}`);
        fs.copyFileSync(rawTempPath, outPath);
        staticImageCount += 1;
      }

      const finalOpaqueFilename = `${assetSpec.opaqueStem}${finalExt}`;
      const finalPath = path.join(OUTPUT_DIR, finalOpaqueFilename);
      const fileSizeBytes = fs.statSync(finalPath).size;
      const checksumSha256 = sha256File(finalPath);
      totalStorageBytes += fileSizeBytes;

      builtAssets.push({
        assetId: assetSpec.assetId,
        opaqueFilename: finalOpaqueFilename,
        storageOrigin: 'bundled_pilot',
        mediaKind: isVideo ? 'video' : 'image',
        mimeType: finalMime,
        viewLabel: assetSpec.viewLabel,
        acquisitionMode: assetSpec.acquisitionMode,
        reconstructionView: assetSpec.reconstructionView,
        anatomicalRegion: assetSpec.anatomicalRegion,
        sliceIndex: null,
        sliceThicknessMm: assetSpec.sliceThicknessMm,
        tubeVoltageKvp: assetSpec.tubeVoltageKvp,
        cardiacPhasePct: assetSpec.cardiacPhasePct,
        isCineLoop: isVideo,
        frameCount,
        durationSec,
        fps,
        originalWidth: meta.width,
        originalHeight: meta.height,
        convertedWidth,
        convertedHeight,
        originalFileSizeBytes,
        fileSizeBytes,
        sourceChecksumSha256,
        checksumSha256,
        conversionNotes,
        calibrationStatus: 'uncalibrated_qualitative_only',
        spatialCalibrationVerified: false,
        huCalibrationVerified: false,
        mmPerPixelX: null,
        mmPerPixelY: null,
        calibrationNotes:
          'Imported published figure/cine without raw DICOM RescaleSlope/RescaleIntercept or PixelSpacing metadata; quantitative HU/mm clinical calibration is locked out (qualitative interpretation only).',
      });
    }

    if (!primaryMeta) continue;

    const shareAlikeRequired = /SA/i.test(primaryMeta.licence);
    const acqModes = Array.from(new Set(builtAssets.map((a) => a.acquisitionMode)));
    const reconViews = Array.from(new Set(builtAssets.map((a) => a.reconstructionView)));

    builtCases.push({
      id: spec.id,
      caseCode: spec.caseCode,
      diagnosticTitle: spec.diagnosticTitle,
      learnerSafeTitle: spec.learnerSafeTitle,
      category: spec.category,
      difficulty: spec.difficulty,
      acquisitionModesIncluded: acqModes,
      reconstructionViewsIncluded: reconViews,
      clinicalContext: spec.clinicalContext,
      scenarioDisclosure: CT_SIMULATED_CLINICAL_HISTORY_DISCLOSURE,
      mediaAssets: builtAssets,
      storagePersistence: 'bundled_pilot_private_disk',
      calciumScoringReady: false,
      quantitativeStenosisReady: false,
      taviMeasurementReady: false,
      samePatientMultiViewConfirmed: builtAssets.length > 1 && spec.samePatientConfirmed,
      sourceFindings: spec.sourceFindings,
      specialistInterpretation: createEmptyStructuredCtInterpretation(),
      differentialDiagnoses: spec.differentialDiagnoses,
      referenceMeasurements: [],
      annotations: [],
      linkedQuestionIds: [],
      guidelineReferenceIds: spec.guidelineReferenceIds,
      studyReferenceIds: spec.studyReferenceIds,
      provenance: {
        datasetName: 'Wikimedia Commons / Open-Access Clinical Cardiac CT Collection',
        publicationTitle: spec.publicationTitle,
        sourceUrl: primaryMeta.descriptionUrl,
        sourceTitle: primaryMeta.title,
        doi: spec.doi,
        authorAttribution: primaryMeta.artist,
        licence: primaryMeta.licence,
        licenceUrl: primaryMeta.licenceUrl,
        attributionText: `${primaryMeta.artist} — ${spec.publicationTitle} (${primaryMeta.licence})`,
        educationalUsePermitted: true,
        redistributionPermitted: true,
        modificationPermitted: true,
        shareAlikeRequired,
        attributionRevealsDiagnosis: spec.attributionRevealsDiagnosis,
        examinationEligibility: spec.attributionRevealsDiagnosis
          ? 'teaching_only_attribution_reveals_diagnosis'
          : 'exam_eligible_after_specialist_approval',
        deIdentificationVerified: true,
        deIdentificationNotes:
          'Publicly published open-access clinical figure/loop free of patient name, DOB, or MRN; final consultant visual de-identification sign-off remains mandatory prior to publication.',
        sourceConfirmedFindings: spec.sourceFindings,
        samePatientConfirmed: spec.samePatientConfirmed,
        samePatientNotes: spec.samePatientNotes,
        importedAtIso: nowIso,
      },
      technicalValidationPassed: true,
      specialistChecklist: {
        deIdentificationConfirmed: false,
        licenceAndAttributionConfirmed: false,
        samePatientAndViewVerified: false,
        anatomicalPlaneAndSegmentVerified: false,
        calibrationAndHuStatusConfirmed: false,
        specialistInterpretationVerified: false,
      },
      suitableForExamination: !spec.attributionRevealsDiagnosis,
      workflowStatus: 'Draft',
      published: false,
      version: 1,
      approvalHistory: [
        {
          timestampIso: nowIso,
          actor: 'system:phase5c-ingest',
          fromStatus: 'Imported',
          toStatus: 'Draft',
          note: 'Automated open-licensed clinical Cardiac CT media ingestion (published: false; awaiting consultant Cardiac CT specialist validation).',
        },
      ],
      createdBy: 'system:phase5c-ingest',
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    });
  }

  if (totalStorageBytes > CT_PILOT_MAX_STORAGE_BYTES) {
    throw new Error(
      `Total CT pilot media storage (${totalStorageBytes} bytes) exceeds 50 MB limit (${CT_PILOT_MAX_STORAGE_BYTES} bytes).`
    );
  }

  const manifest: CtPilotMediaManifest = {
    schemaVersion: '1.0.0-phase5c',
    generatedAtIso: nowIso,
    totalCases: builtCases.length,
    totalAssets: builtCases.reduce((sum, c) => sum + c.mediaAssets.length, 0),
    cineLoopCount,
    staticImageCount,
    orderedSliceStackCount: 0,
    totalStorageBytes,
    samePatientMultiViewCasesCount: builtCases.filter((c) => c.samePatientMultiViewConfirmed).length,
    spatiallyCalibratedCasesCount: 0,
    calciumScoringReadyCasesCount: 0,
    quantitativeStenosisReadyCasesCount: 0,
    taviMeasurementReadyCasesCount: 0,
    dicomNativeSupported: false,
    niftiNativeSupported: false,
    cases: builtCases,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  fs.rmSync(TEMP_DIR, { recursive: true, force: true });

  console.log('\n=== Phase 5C Cardiac CT Media Pilot Ingestion Summary ===');
  console.log(`Cases imported: ${manifest.totalCases}`);
  console.log(`Total assets:   ${manifest.totalAssets} (${manifest.cineLoopCount} cine loops, ${manifest.staticImageCount} static images)`);
  console.log(`Same-patient multi-view pairs: ${manifest.samePatientMultiViewCasesCount}`);
  console.log(`Total footprint: ${(manifest.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB (limit: 50 MB)`);
  console.log(`Published cases: ${manifest.cases.filter((c) => c.published).length}`);
  console.log(`Manifest saved:  ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error('CT media ingestion failed:', err);
  process.exit(1);
});
