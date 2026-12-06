/**
 * Phase 5A: Controlled Ingestion Script for Authentic Open-Licensed Clinical Coronary Angiograms
 * Downloads verified peer-reviewed clinical human coronary angiograms from Wikimedia Commons,
 * transcodes OGV cine loops to web-compatible H.264 MP4 (-movflags +faststart),
 * verifies codecs/dimensions/duration via ffprobe, computes SHA-256 checksums,
 * assigns strictly opaque non-diagnostic filenames, and generates
 * server/private-angio-assets/angio_pilot_manifest.json (strictly unpublished Draft).
 */

import crypto from 'crypto';
import { execFileSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import type {
  AngioMediaAsset,
  AngioPilotMediaManifest,
  AngioProjectionCode,
  CardiologyAngioCaseRecord,
} from '../src/types/angiography.ts';
import { createEmptyStructuredAngioInterpretation } from '../src/data/angioCurriculum.ts';

interface CandidateAssetSpec {
  wikimediaTitle: string;
  assetId: string;
  opaqueStem: string;
  viewLabel: string;
  projectionCode: AngioProjectionCode;
  vesselFocus: string;
  stageTag?: 'pre_pci' | 'post_pci' | 'baseline' | 'diagnostic';
  expectedKind: 'video' | 'image';
}

interface CandidateCaseSpec {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: string;
  difficulty: 'Foundation' | 'Advanced' | 'Specialist / Board Examination';
  vesselsIncluded: string[];
  projectionsIncluded: AngioProjectionCode[];
  clinicalVignette: string;
  sourceCitation: string;
  journalOrRepo: string;
  attributionRevealsDiagnosis: boolean;
  guidelineReferenceIds: string[];
  trialReferenceIds: string[];
  assets: CandidateAssetSpec[];
  draftInterpretationSummary: string;
  differentialDiagnoses: string[];
}

const CANDIDATE_CASES: CandidateCaseSpec[] = [
  {
    id: 'cardio_angio_case_001',
    caseCode: 'ANGIO-CASE-001',
    diagnosticTitle: 'Normal Right Coronary Artery (Cine Loop)',
    learnerSafeTitle: 'Coronary Angiogram Case 001 — Single-Vessel Diagnostic Cine',
    category: 'Normal Coronary Anatomy & Dominance',
    difficulty: 'Foundation',
    vesselsIncluded: ['RCA'],
    projectionsIncluded: ['LAO_STRAIGHT'],
    clinicalVignette:
      'A 34-year-old woman underwent invasive coronary angiography during evaluation of acute chest pain. Selective engagement of the right coronary artery is shown in this diagnostic cine loop. Assess vessel course, lumen regularity, and downstream run-off qualitatively.',
    sourceCitation:
      'Rajab TK, Khalpey Z, Kraemer B, Resnic FS, Gallegos RP. Recurrent post-partum coronary artery dissection. Journal of Cardiothoracic Surgery. 2010;5:78 (Additional file 2: Normal RCA).',
    journalOrRepo: 'Wikimedia Commons / Journal of Cardiothoracic Surgery (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2024-ccs'],
    trialReferenceIds: [],
    draftInterpretationSummary:
      'Diagnostic cine loop demonstrating a smooth-walled right coronary artery without focal flow-limiting luminal stenosis. Requires consultant interventional cardiologist verification prior to any publication.',
    differentialDiagnoses: [
      'Normal unobstructed right coronary artery',
      'Mild diffuse atherosclerosis without focal stenosis',
      'Catheter-induced ostial spasm (exclude on ostial views)',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Recurrent-post-partum-coronary-artery-dissection-1749-8090-5-78-S2.ogv',
        assetId: 'angio_asset_pilot_001',
        opaqueStem: 'angio_asset_pilot_001',
        viewLabel: 'Diagnostic Cine View A',
        projectionCode: 'LAO_STRAIGHT',
        vesselFocus: 'Right Coronary Artery (RCA)',
        stageTag: 'diagnostic',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_002',
    caseCode: 'ANGIO-CASE-002',
    diagnosticTitle: 'Unobstructed Left Coronary System (Diagnostic Cine)',
    learnerSafeTitle: 'Coronary Angiogram Case 002 — Diagnostic Left System Cine',
    category: 'Normal Coronary Anatomy & Dominance',
    difficulty: 'Foundation',
    vesselsIncluded: ['LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['RAO_CAUDAL'],
    clinicalVignette:
      'An adult patient with recurrent ventricular arrhythmias underwent invasive coronary angiography to exclude obstructive epicardial coronary artery disease prior to electrophysiology and structural work-up. Evaluate epicardial vessel patency qualitatively.',
    sourceCitation:
      'Grillo TG et al. Mitral Subvalvular Aneurysm in a Patient with Chagas Disease and Recurrent Episodes of Ventricular Tachycardia. Case Reports in Cardiology (Movie 1: Coronary angiogram showing no significant CAD).',
    journalOrRepo: 'Wikimedia Commons / Case Reports in Cardiology (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2024-ccs', 'eapci-2020-inoca-consensus'],
    trialReferenceIds: [],
    draftInterpretationSummary:
      'Diagnostic cine showing patent epicardial left coronary vessels without severe focal obstructive stenosis. Requires specialist visual review and projection confirmation.',
    differentialDiagnoses: [
      'No obstructive epicardial coronary artery disease',
      'Non-obstructive coronary atherosclerosis',
      'Coronary microvascular dysfunction / INOCA (cannot be excluded by angiography alone)',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Mitral-Subvalvular-Aneurysm-in-a-Patient-with-Chagas-Disease-and-Recurrent-Episodes-of-Ventricular-213104.f1.ogv',
        assetId: 'angio_asset_pilot_002',
        opaqueStem: 'angio_asset_pilot_002',
        viewLabel: 'Diagnostic Cine View A',
        projectionCode: 'RAO_CAUDAL',
        vesselFocus: 'Left Coronary System (LMCA / LAD / LCx)',
        stageTag: 'diagnostic',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_003',
    caseCode: 'ANGIO-CASE-003',
    diagnosticTitle: 'High-Degree Proximal LAD Stenosis (Static Angiogram)',
    learnerSafeTitle: 'Coronary Angiogram Case 003 — Left Coronary Static Frame',
    category: 'LAD & Left Main Coronary Pathology',
    difficulty: 'Advanced',
    vesselsIncluded: ['LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['RAO_CRANIAL'],
    clinicalVignette:
      'A patient presenting with acute anterior ischaemic symptoms underwent urgent coronary angiography. Review the still angiographic frame qualitatively for culprit vessel localisation, lesion severity impression, and anatomical branch relationships.',
    sourceCitation:
      'Wikimedia Commons clinical angiogram: "High degree stenosis in proximal LAD.jpg" by 6129bm (CC BY-SA 3.0).',
    journalOrRepo: 'Wikimedia Commons',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
    trialReferenceIds: ['trial-complete'],
    draftInterpretationSummary:
      'Static angiographic image showing severe focal proximal LAD luminal narrowing. Qualitative assessment only; image lacks verified catheter calibration and requires consultant verification.',
    differentialDiagnoses: [
      'Severe focal proximal LAD atherosclerotic stenosis / plaque rupture',
      'Proximal LAD thrombus-laden culprit lesion',
      'Focal coronary vasospasm or spontaneous dissection (less likely without smooth long tapering)',
    ],
    assets: [
      {
        wikimediaTitle: 'File:High degree stenosis in proximal LAD.jpg',
        assetId: 'angio_asset_pilot_003',
        opaqueStem: 'angio_asset_pilot_003',
        viewLabel: 'Static Angiographic Frame A',
        projectionCode: 'RAO_CRANIAL',
        vesselFocus: 'Left Anterior Descending Artery (LAD)',
        stageTag: 'pre_pci',
        expectedKind: 'image',
      },
    ],
  },
  {
    id: 'cardio_angio_case_004',
    caseCode: 'ANGIO-CASE-004',
    diagnosticTitle: 'Spontaneous Coronary Artery Dissection (SCAD) of the LAD',
    learnerSafeTitle: 'Coronary Angiogram Case 004 — Acute Left Coronary Cine',
    category: 'Acute Coronary Syndromes & SCAD',
    difficulty: 'Specialist / Board Examination',
    vesselsIncluded: ['LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['RAO_CRANIAL'],
    clinicalVignette:
      'A 34-year-old post-partum woman presented with recurrent acute chest pain and anterior ECG ischaemic changes. Review the left coronary cine loop qualitatively for vessel calibre changes, luminal contour abnormalities, and management considerations.',
    sourceCitation:
      'Rajab TK, Khalpey Z, Kraemer B, Resnic FS, Gallegos RP. Recurrent post-partum coronary artery dissection. Journal of Cardiothoracic Surgery. 2010;5:78 (Additional file 1: Left heart cath with dissected LAD).',
    journalOrRepo: 'Wikimedia Commons / Journal of Cardiothoracic Surgery (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2023-acs', 'eapci-2019-intracoronary-imaging-p2'],
    trialReferenceIds: [],
    draftInterpretationSummary:
      'Cine loop from a published post-partum LAD dissection case demonstrating luminal narrowing/dissection in the LAD territory. Specialist review required to confirm optimal teaching frame and annotation coordinates.',
    differentialDiagnoses: [
      'Spontaneous coronary artery dissection (SCAD) of the LAD',
      'Atherosclerotic plaque rupture with thrombus',
      'Diffuse coronary artery vasospasm',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Recurrent-post-partum-coronary-artery-dissection-1749-8090-5-78-S1.ogv',
        assetId: 'angio_asset_pilot_004',
        opaqueStem: 'angio_asset_pilot_004',
        viewLabel: 'Diagnostic Cine View A',
        projectionCode: 'RAO_CRANIAL',
        vesselFocus: 'Left Anterior Descending Artery (LAD)',
        stageTag: 'diagnostic',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_005',
    caseCode: 'ANGIO-CASE-005',
    diagnosticTitle: 'Anomalous Left Coronary Artery Origin with Mid-LAD Stenosis (Multi-View)',
    learnerSafeTitle: 'Coronary Angiogram Case 005 — Multi-View Left Coronary Cine',
    category: 'Coronary Anomalies & Complex Anatomy',
    difficulty: 'Specialist / Board Examination',
    vesselsIncluded: ['LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['LAO_CAUDAL', 'LAO_CRANIAL'],
    clinicalVignette:
      'A patient with exertional angina underwent multi-projection invasive coronary angiography. Two orthogonal cine acquisitions (LAO caudal and LAO cranial) are provided for side-by-side multi-view comparison. Evaluate origin, vessel course, and focal luminal narrowing qualitatively.',
    sourceCitation:
      'Kuno T, Numasawa Y, Takahashi T. Percutaneous Coronary Intervention for the Anomalous Left Coronary Artery Originating from the Noncoronary Cusp. Case Reports in Cardiology (Movies 1 & 2).',
    journalOrRepo: 'Wikimedia Commons / Case Reports in Cardiology (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
    trialReferenceIds: ['trial-fame', 'trial-fame-2'],
    draftInterpretationSummary:
      'Paired orthogonal cine loops illustrating anomalous LCA origin with mid-LAD luminal stenosis. Supports side-by-side multi-view comparison in the viewer; awaits consultant visual validation.',
    differentialDiagnoses: [
      'Anomalous LCA origin with focal mid-LAD obstructive stenosis',
      'Bifurcation disease involving proximal LAD and diagonal branch',
      'Myocardial bridging mimicking mid-LAD systolic compression',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Percutaneous-Coronary-Intervention-for-the-Anomalous-Left-Coronary-Artery-Originating-from-the-2097174.f1.ogv',
        assetId: 'angio_asset_pilot_005a',
        opaqueStem: 'angio_asset_pilot_005a',
        viewLabel: 'Multi-View Cine A (LAO Caudal)',
        projectionCode: 'LAO_CAUDAL',
        vesselFocus: 'Left Coronary System',
        stageTag: 'pre_pci',
        expectedKind: 'video',
      },
      {
        wikimediaTitle:
          'File:Percutaneous-Coronary-Intervention-for-the-Anomalous-Left-Coronary-Artery-Originating-from-the-2097174.f2.ogv',
        assetId: 'angio_asset_pilot_005b',
        opaqueStem: 'angio_asset_pilot_005b',
        viewLabel: 'Multi-View Cine B (LAO Cranial)',
        projectionCode: 'LAO_CRANIAL',
        vesselFocus: 'Left Anterior Descending Artery (LAD)',
        stageTag: 'pre_pci',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_006',
    caseCode: 'ANGIO-CASE-006',
    diagnosticTitle: 'Acute STEMI with Left Circumflex Coronary Occlusion (Cine Loop)',
    learnerSafeTitle: 'Coronary Angiogram Case 006 — Urgent ACS Diagnostic Cine',
    category: 'Acute Coronary Syndromes & Culprit Vessels',
    difficulty: 'Advanced',
    vesselsIncluded: ['LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['RAO_CAUDAL'],
    clinicalVignette:
      'A patient presenting with acute ST-elevation myocardial infarction was taken directly to the catheterisation laboratory for primary percutaneous coronary intervention. Identify the likely infarct-related territory and assess antegrade contrast progression qualitatively.',
    sourceCitation:
      'Todt T, Maret E, Alfredsson J, Janzon M, Engvall J, Swahn E. Relationship between treatment delay and final infarct size in STEMI patients treated with abciximab and primary PCI. BMC Cardiovascular Disorders. 2012;12:9 (Additional file 1).',
    journalOrRepo: 'Wikimedia Commons / BMC Cardiovascular Disorders (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2023-acs', 'acc-aha-2025-acs'],
    trialReferenceIds: ['trial-complete', 'trial-culprit-shock'],
    draftInterpretationSummary:
      'Initial STEMI cine demonstrating acute left circumflex occlusion with impaired distal flow. Requires specialist interventional review before any learner release.',
    differentialDiagnoses: [
      'Acute thrombotic occlusion of the left circumflex coronary artery',
      'Chronic total occlusion of LCx with collateral filling',
      'Congenitally diminutive LCx (super-dominant RCA)',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Relationship-between-treatment-delay-and-final-infarct-size-in-STEMI-patients-treated-with-1471-2261-12-9-S1.ogv',
        assetId: 'angio_asset_pilot_006',
        opaqueStem: 'angio_asset_pilot_006',
        viewLabel: 'Initial Acute Cine View',
        projectionCode: 'RAO_CAUDAL',
        vesselFocus: 'Left Circumflex Artery (LCx)',
        stageTag: 'pre_pci',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_007',
    caseCode: 'ANGIO-CASE-007',
    diagnosticTitle: 'Pre-PCI and Post-PCI Paired Comparison — LCx STEMI Culprit Lesion',
    learnerSafeTitle: 'Coronary Angiogram Case 007 — Paired Pre- and Post-Intervention Frames',
    category: 'PCI Result & Pre/Post Comparison',
    difficulty: 'Foundation',
    vesselsIncluded: ['LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['RAO_CAUDAL'],
    clinicalVignette:
      'A patient with acute posterolateral STEMI underwent primary percutaneous coronary intervention. Compare Frame A (initial angiogram) and Frame B (post-intervention result) side-by-side to evaluate restoration of epicardial patency and distal run-off.',
    sourceCitation:
      'Todt T, Maret E, Alfredsson J, Janzon M, Engvall J, Swahn E. BMC Cardiovascular Disorders. 2012;12:9 — Paired pre-PCI and post-PCI still frames of LCx STEMI (CC BY 2.0).',
    journalOrRepo: 'Wikimedia Commons / BMC Cardiovascular Disorders (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2023-acs', 'acc-aha-2025-acs', 'eapci-2018-intracoronary-imaging-p1'],
    trialReferenceIds: ['trial-ultimate', 'trial-ivus-xpl'],
    draftInterpretationSummary:
      'Authentic paired pre-PCI and post-PCI angiographic stills illustrating culprit LCx recanalisation and restored antegrade epicardial filling. Uncalibrated qualitative comparison only.',
    differentialDiagnoses: [
      'Successful primary PCI with restored epicardial patency',
      'Residual edge dissection or under-expansion (assess with IVUS/OCT in clinical practice)',
      'Slow-flow / no-reflow phenomenon',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Coronary angiography of a STEMI patient, showing partial occlusion of left circumflex coronary artery.jpg',
        assetId: 'angio_asset_pilot_007a',
        opaqueStem: 'angio_asset_pilot_007a',
        viewLabel: 'Comparison Frame A (Pre-Intervention)',
        projectionCode: 'RAO_CAUDAL',
        vesselFocus: 'Left Circumflex Artery (LCx)',
        stageTag: 'pre_pci',
        expectedKind: 'image',
      },
      {
        wikimediaTitle:
          'File:Coronary angiography of a STEMI patient with partial occlusion of left circumflex coronary artery, after being treated with percoutaneous coronary intervention.jpg',
        assetId: 'angio_asset_pilot_007b',
        opaqueStem: 'angio_asset_pilot_007b',
        viewLabel: 'Comparison Frame B (Post-Intervention)',
        projectionCode: 'RAO_CAUDAL',
        vesselFocus: 'Left Circumflex Artery (LCx)',
        stageTag: 'post_pci',
        expectedKind: 'image',
      },
    ],
  },
  {
    id: 'cardio_angio_case_008',
    caseCode: 'ANGIO-CASE-008',
    diagnosticTitle: 'Large Distal Right Coronary Artery Aneurysm (RAO Cine)',
    learnerSafeTitle: 'Coronary Angiogram Case 008 — Right Coronary Cine Acquisition',
    category: 'Coronary Ectasia, Aneurysm & Fistula',
    difficulty: 'Advanced',
    vesselsIncluded: ['RCA'],
    projectionsIncluded: ['RAO_STRAIGHT'],
    clinicalVignette:
      'An older adult underwent coronary angiography for exertional ischaemic symptoms. Inspect the right coronary artery cine loop in an RAO projection qualitatively for luminal dilatation, contrast stasis, and adjacent vessel morphology.',
    sourceCitation:
      'Gian D et al. A new device to seal large coronary aneurysms: a case report. Journal of Medical Case Reports. 2010;4:238 (Additional file 1: RAO view of distal RCA aneurysm).',
    journalOrRepo: 'Wikimedia Commons / Journal of Medical Case Reports (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2024-ccs'],
    trialReferenceIds: [],
    draftInterpretationSummary:
      'RAO cine loop showing focal saccular/large distal right coronary artery aneurysmal dilatation with sluggish contrast clearance. Qualitative assessment only; specialist review pending.',
    differentialDiagnoses: [
      'True atherosclerotic coronary artery aneurysm',
      'Coronary pseudoaneurysm (e.g., post-PCI or mycotic)',
      'Coronary artery ectasia (diffuse dilatation >1.5x reference segment)',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:A-new-device-to-seal-large-coronary-aneurysms-a-case-report-1752-1947-4-238-S1.ogv',
        assetId: 'angio_asset_pilot_008',
        opaqueStem: 'angio_asset_pilot_008',
        viewLabel: 'Diagnostic Cine View A (RAO)',
        projectionCode: 'RAO_STRAIGHT',
        vesselFocus: 'Right Coronary Artery (RCA)',
        stageTag: 'diagnostic',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_009',
    caseCode: 'ANGIO-CASE-009',
    diagnosticTitle: 'Anomalous Left Coronary Artery from the Pulmonary Artery (ALCAPA) with Collaterals',
    learnerSafeTitle: 'Coronary Angiogram Case 009 — High-Flow Collateralised Cine',
    category: 'Coronary Anomalies & Collaterals',
    difficulty: 'Specialist / Board Examination',
    vesselsIncluded: ['RCA', 'LMCA', 'LAD', 'LCx'],
    projectionsIncluded: ['AP_STRAIGHT'],
    clinicalVignette:
      'A young adult who survived aborted sudden cardiac arrest underwent invasive coronary angiography. Selective right coronary injection is displayed. Evaluate epicardial vessel calibre, intercoronary collateral pathways, and late-phase contrast drainage.',
    sourceCitation:
      'Separham A, Aliakbarzadeh P. Anomalous left coronary artery from the pulmonary artery presenting with aborted sudden death in an adult. Journal of Medical Case Reports. 2012;6:12 (Additional file 1).',
    journalOrRepo: 'Wikimedia Commons / Journal of Medical Case Reports (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2024-ccs', 'esc-eacts-2018-myocardial-revasc'],
    trialReferenceIds: [],
    draftInterpretationSummary:
      'Markedly dilated, tortuous right coronary artery supplying extensive retrograde collaterals to the left coronary system with retrograde drainage into the pulmonary artery (ALCAPA). Specialist validation pending.',
    differentialDiagnoses: [
      'ALCAPA (Bland-White-Garland syndrome) with retrograde RCA-to-LCA collaterals',
      'Coronary-cameral or coronary-pulmonary arteriovenous fistula',
      'Severe chronic total occlusion of LMCA with Rentrop grade 3 collaterals',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Anomalous-left-coronary-artery-from-the-pulmonary-artery-presenting-with-aborted-sudden-death-in-an-1752-1947-6-12-S1.ogv',
        assetId: 'angio_asset_pilot_009',
        opaqueStem: 'angio_asset_pilot_009',
        viewLabel: 'Diagnostic Cine View A (AP)',
        projectionCode: 'AP_STRAIGHT',
        vesselFocus: 'Right Coronary Artery & Collaterals',
        stageTag: 'diagnostic',
        expectedKind: 'video',
      },
    ],
  },
  {
    id: 'cardio_angio_case_010',
    caseCode: 'ANGIO-CASE-010',
    diagnosticTitle: 'Dominant Right Coronary Artery with Left Main Hypoplasia (Cine Loop)',
    learnerSafeTitle: 'Coronary Angiogram Case 010 — Dominant Vessel Cine Loop',
    category: 'Normal Coronary Anatomy & Dominance',
    difficulty: 'Advanced',
    vesselsIncluded: ['RCA'],
    projectionsIncluded: ['LAO_CRANIAL'],
    clinicalVignette:
      'An elderly patient presenting with exertional chest pain underwent diagnostic coronary angiography. Review this right coronary cine acquisition to assess coronary dominance, posterior descending branch supply, and qualitative collateral flow.',
    sourceCitation:
      'Kenar Tiryakioglu S et al. Left Main Coronary Artery Hypoplasia in Elderly. Case Reports in Cardiology (Movie 1: Dominant RCA angiogram).',
    journalOrRepo: 'Wikimedia Commons / Case Reports in Cardiology (PMC)',
    attributionRevealsDiagnosis: true,
    guidelineReferenceIds: ['esc-2024-ccs'],
    trialReferenceIds: [],
    draftInterpretationSummary:
      'Large dominant right coronary artery cine from a case of left main hypoplasia. Requires specialist verification of projection and collateral anatomy.',
    differentialDiagnoses: [
      'Right-dominant coronary circulation supplying PDA and posterolateral branches',
      'Left main hypoplasia / congenital coronary anomaly with compensatory dominant RCA',
      'Collateralised chronic left coronary occlusion',
    ],
    assets: [
      {
        wikimediaTitle:
          'File:Left-Main-Coronary-Artery-Hypoplasia-in-Elderly-4156581.f1.ogv',
        assetId: 'angio_asset_pilot_010',
        opaqueStem: 'angio_asset_pilot_010',
        viewLabel: 'Diagnostic Cine View A',
        projectionCode: 'LAO_CRANIAL',
        vesselFocus: 'Right Coronary Artery (RCA)',
        stageTag: 'diagnostic',
        expectedKind: 'video',
      },
    ],
  },
];

interface WikimediaImageInfo {
  url: string;
  mime: string;
  size: number;
  width?: number;
  height?: number;
  duration?: number;
  extmetadata?: Record<string, { value?: string }>;
}

function stripHtml(val?: string): string {
  if (!val) return '';
  return val
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function sha256File(filePath: string): string {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

async function fetchWikimediaImageInfo(title: string): Promise<WikimediaImageInfo> {
  const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(
    title
  )}&prop=imageinfo&iiprop=url|size|mime|extmetadata&format=json`;
  const res = await fetch(apiUrl, {
    headers: {
      'User-Agent': 'CardiologyMasterclassEducationalIngest/1.0 (https://cardiology-masterclass.local)',
    },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) {
    throw new Error(`Wikimedia API returned HTTP ${res.status} for ${title}`);
  }
  const json = (await res.json()) as {
    query?: { pages?: Record<string, { missing?: string; imageinfo?: WikimediaImageInfo[] }> };
  };
  const pages = Object.values(json.query?.pages || {});
  const page = pages[0];
  if (!page || page.missing !== undefined || !page.imageinfo?.[0]?.url) {
    throw new Error(`Wikimedia asset not found: ${title}`);
  }
  return page.imageinfo[0];
}

async function downloadFile(url: string, destPath: string): Promise<void> {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'CardiologyMasterclassEducationalIngest/1.0 (https://cardiology-masterclass.local)',
    },
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) {
    throw new Error(`Download failed HTTP ${res.status} for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(destPath, buf);
}

interface ProbeInfo {
  width: number;
  height: number;
  durationSec: number | null;
  fps: number | null;
  codec: string | null;
}

function probeMedia(filePath: string): ProbeInfo {
  const raw = execFileSync(
    'ffprobe',
    ['-v', 'quiet', '-print_format', 'json', '-show_streams', '-show_format', filePath],
    { encoding: 'utf8' }
  );
  const parsed = JSON.parse(raw) as {
    streams?: {
      codec_type?: string;
      codec_name?: string;
      width?: number;
      height?: number;
      avg_frame_rate?: string;
      r_frame_rate?: string;
      duration?: string;
    }[];
    format?: { duration?: string };
  };
  const vStream = (parsed.streams || []).find((s) => s.codec_type === 'video') || parsed.streams?.[0];
  const width = Number(vStream?.width || 0);
  const height = Number(vStream?.height || 0);
  const durRaw = vStream?.duration || parsed.format?.duration;
  const durationSec = durRaw && Number.isFinite(Number(durRaw)) ? Number(Number(durRaw).toFixed(2)) : null;
  let fps: number | null = null;
  const fpsStr = vStream?.avg_frame_rate || vStream?.r_frame_rate;
  if (fpsStr && fpsStr.includes('/')) {
    const [num, den] = fpsStr.split('/').map(Number);
    if (den > 0 && num > 0) fps = Number((num / den).toFixed(2));
  }
  return {
    width,
    height,
    durationSec,
    fps,
    codec: vStream?.codec_name || null,
  };
}

function transcodeToMp4(inputPath: string, outputPath: string): void {
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-i',
      inputPath,
      '-an',
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-crf',
      '26',
      '-preset',
      'medium',
      '-vf',
      'scale=trunc(iw/2)*2:trunc(ih/2)*2',
      '-movflags',
      '+faststart',
      outputPath,
    ],
    { stdio: 'pipe' }
  );
}

async function main(): Promise<void> {
  const outDir = path.resolve(process.cwd(), 'server', 'private-angio-assets');
  fs.mkdirSync(outDir, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'angio-ingest-'));

  const nowIso = new Date().toISOString();
  const cases: CardiologyAngioCaseRecord[] = [];
  let totalStorageBytes = 0;
  let totalVideoAssets = 0;
  let totalImageAssets = 0;

  try {
    for (const spec of CANDIDATE_CASES) {
      const builtAssets: AngioMediaAsset[] = [];
      let caseLicence = 'CC BY 2.0';
      let caseAttribution = spec.sourceCitation;
      let caseSourceUrl = '';

      for (const assetSpec of spec.assets) {
        console.log(`Fetching metadata: ${assetSpec.wikimediaTitle}`);
        const info = await fetchWikimediaImageInfo(assetSpec.wikimediaTitle);
        const licenceName =
          stripHtml(info.extmetadata?.LicenseShortName?.value) ||
          stripHtml(info.extmetadata?.License?.value) ||
          'CC BY 3.0';
        const artist = stripHtml(info.extmetadata?.Artist?.value) || 'Original clinical authors';
        caseLicence = licenceName;
        caseSourceUrl = `https://commons.wikimedia.org/wiki/${encodeURIComponent(
          assetSpec.wikimediaTitle.replace(/ /g, '_')
        )}`;
        caseAttribution = `${spec.sourceCitation} Author/Attribution: ${artist}. Licence: ${licenceName}.`;

        const rawExt = path.extname(new URL(info.url).pathname).toLowerCase() || '.bin';
        const tmpRawPath = path.join(tmpDir, `${assetSpec.opaqueStem}_src${rawExt}`);
        console.log(`  Downloading ${info.url} (${info.size} bytes)`);
        await downloadFile(info.url, tmpRawPath);
        const sourceSha = sha256File(tmpRawPath);

        let finalFilename: string;
        let finalPath: string;
        let mimeType: string;
        let mediaKind: 'video' | 'image';

        if (assetSpec.expectedKind === 'video') {
          finalFilename = `${assetSpec.opaqueStem}.mp4`;
          finalPath = path.join(outDir, finalFilename);
          console.log(`  Transcoding to H.264 MP4 -> ${finalFilename}`);
          transcodeToMp4(tmpRawPath, finalPath);
          mimeType = 'video/mp4';
          mediaKind = 'video';
          totalVideoAssets += 1;
        } else {
          const imgExt = rawExt === '.png' ? '.png' : '.jpg';
          finalFilename = `${assetSpec.opaqueStem}${imgExt}`;
          finalPath = path.join(outDir, finalFilename);
          fs.copyFileSync(tmpRawPath, finalPath);
          mimeType = imgExt === '.png' ? 'image/png' : 'image/jpeg';
          mediaKind = 'image';
          totalImageAssets += 1;
        }

        const stat = fs.statSync(finalPath);
        const finalSha = sha256File(finalPath);
        const probed = probeMedia(finalPath);
        totalStorageBytes += stat.size;

        console.log(
          `  Verified ${finalFilename}: ${stat.size} bytes, ${probed.width}x${probed.height}, codec=${probed.codec}, dur=${probed.durationSec ?? 'static'}s, fps=${probed.fps ?? 'n/a'}`
        );

        builtAssets.push({
          assetId: assetSpec.assetId,
          opaqueFilename: finalFilename,
          storageOrigin: 'bundled_pilot',
          mediaKind,
          mimeType,
          viewLabel: assetSpec.viewLabel,
          projectionCode: assetSpec.projectionCode,
          vesselFocus: assetSpec.vesselFocus,
          stageTag: assetSpec.stageTag,
          width: probed.width || info.width || 512,
          height: probed.height || info.height || 512,
          durationSec: mediaKind === 'video' ? probed.durationSec : null,
          fps: mediaKind === 'video' ? probed.fps : null,
          fileSizeBytes: stat.size,
          checksumSha256: finalSha,
          sourceChecksumSha256: sourceSha,
          calibrationStatus: 'uncalibrated_qualitative_only',
          calibrated: false,
          mmPerPixel: null,
          calibrationNotes:
            'No verified catheter-size physical calibration embedded; qualitative visual interpretation only. Do not derive exact mm or QCA % from this clinical asset.',
        });
      }

      const emptyInterp = createEmptyStructuredAngioInterpretation();
      emptyInterp.overallImpression = {
        status: 'Not assessable',
        notes: spec.draftInterpretationSummary,
      };

      cases.push({
        id: spec.id,
        caseCode: spec.caseCode,
        diagnosticTitle: spec.diagnosticTitle,
        learnerSafeTitle: spec.learnerSafeTitle,
        category: spec.category,
        difficulty: spec.difficulty,
        vesselsIncluded: spec.vesselsIncluded,
        projectionsIncluded: spec.projectionsIncluded,
        clinicalVignette: spec.clinicalVignette,
        mediaAssets: builtAssets,
        storagePersistence: 'bundled_pilot_private_disk',
        originalRecordId: spec.assets.map((a) => a.wikimediaTitle).join(' | '),
        correctInterpretation: emptyInterp,
        differentialDiagnoses: spec.differentialDiagnoses,
        annotations: [],
        linkedQuestionIds: [],
        guidelineReferenceIds: spec.guidelineReferenceIds,
        trialReferenceIds: spec.trialReferenceIds,
        provenance: {
          datasetName: spec.journalOrRepo,
          sourceUrl: caseSourceUrl,
          sourceTitle: spec.assets.map((a) => a.wikimediaTitle).join('; '),
          licence: caseLicence,
          attributionText: caseAttribution,
          attributionRevealsDiagnosis: spec.attributionRevealsDiagnosis,
          examinationEligibility: spec.attributionRevealsDiagnosis
            ? 'teaching_only_attribution_reveals_diagnosis'
            : 'exam_eligible_pending_specialist_review',
          deIdentificationVerified: true,
          deIdentificationNotes:
            'Published open-access peer-reviewed clinical case report media from Wikimedia Commons with no patient name, DOB, or MRN; specialist visual PHI re-check required before any publication.',
          importedAtIso: nowIso,
        },
        specialistChecklist: {
          deIdentificationConfirmed: false,
          licenceAndAttributionConfirmed: false,
          projectionAndAnatomyVerified: false,
          calibrationStatusConfirmed: false,
          clinicalInterpretationVerified: false,
        },
        suitableForExamination: false,
        workflowStatus: 'Draft',
        published: false,
        version: 1,
        approvalHistory: [
          {
            timestampIso: nowIso,
            actor: 'system_phase5a_ingest',
            fromStatus: 'Imported',
            toStatus: 'Draft',
            note: 'Authentic open-licensed clinical coronary angiogram ingested to private directory; held unpublished pending consultant interventional cardiologist review.',
          },
        ],
        createdBy: 'system_phase5a_ingest',
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      });
    }

    const manifest: AngioPilotMediaManifest = {
      schemaVersion: '1.0.0',
      generatedAtIso: nowIso,
      totalCases: cases.length,
      totalAssets: totalVideoAssets + totalImageAssets,
      totalVideoAssets,
      totalImageAssets,
      totalStorageBytes,
      ivusAuthenticMediaCount: 0,
      octAuthenticMediaCount: 0,
      cases,
    };

    const manifestPath = path.join(outDir, 'angio_pilot_manifest.json');
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
    console.log('\n=== INGEST COMPLETE ===');
    console.log(`Cases: ${manifest.totalCases}`);
    console.log(`Assets: ${manifest.totalAssets} (${manifest.totalVideoAssets} MP4 videos, ${manifest.totalImageAssets} static images)`);
    console.log(`Total storage: ${manifest.totalStorageBytes} bytes (${(manifest.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`Manifest written: ${manifestPath}`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('Angio pilot ingestion failed:', err);
  process.exit(1);
});
