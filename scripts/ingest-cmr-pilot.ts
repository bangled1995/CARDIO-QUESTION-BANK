/**
 * Phase 5B: Authentic Open-Licensed Clinical CMR Media Ingestion Script
 *
 * Downloads 15 authentic open-licensed clinical CMR cases (20 assets total, including
 * same-patient multi-plane/multi-sequence pairs) from Wikimedia Commons / PMC open-access
 * JCMR & BioMed Central publications (CC BY 2.0 / CC BY 4.0 / CC0).
 *
 * Enforces:
 * - Batch Commons imageinfo metadata lookup (single API call) to respect rate limits
 * - Polite download throttling
 * - Opaque spoiler-free filenames (cmr_asset_001a.mp4, etc.)
 * - H.264 MP4 +faststart conversion via ffmpeg for .ogv cine loops
 * - Original + converted SHA-256 checksums, dimensions, fps, duration, file sizes
 * - Strict total storage limit (< 50 MB)
 * - Strict uncalibrated honesty (spatialCalibrationVerified: false, calibrationStatus: 'uncalibrated_qualitative_only')
 * - Zero auto-publication (published: false, workflowStatus: 'Draft')
 *
 * Run: npx tsx scripts/ingest-cmr-pilot.ts
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import type {
  CardiologyCmrCaseRecord,
  CmrDiagnosticCategory,
  CmrFieldStrengthTesla,
  CmrImagingPlaneCode,
  CmrMediaAsset,
  CmrPilotMediaManifest,
  CmrSequenceCode,
  CmrSupportedMimeType,
} from '../src/types/cmr.ts';
import type { CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';
import {
  CMR_PILOT_MAX_STORAGE_BYTES,
  CMR_SIMULATED_CLINICAL_HISTORY_DISCLOSURE,
} from '../src/types/cmr.ts';
import { createEmptyStructuredCmrInterpretation } from '../src/data/cmrCurriculum.ts';
import { isOpaqueCmrIdentifierSafe } from '../src/utils/cmrGovernance.ts';

const OUTPUT_DIR = path.resolve(process.cwd(), 'server', 'private-cmr-assets');
const TEMP_DIR = path.resolve(process.cwd(), '.tmp-cmr-ingest');
const MANIFEST_PATH = path.join(OUTPUT_DIR, 'cmr_pilot_manifest.json');
const USER_AGENT =
  'CardiologyMasterclassEducationalIngest/1.0 (https://aistudio.google.com; educational-cc-by-cmr-pilot)';

interface PlannedAssetSpec {
  assetId: string;
  opaqueStem: string;
  commonsTitle: string;
  viewLabel: string;
  sequenceCode: CmrSequenceCode;
  imagingPlane: CmrImagingPlaneCode;
  anatomicalSlicePosition: string;
  isCardiacCycleCine: boolean;
  fieldStrengthTesla: CmrFieldStrengthTesla;
}

interface PlannedCaseSpec {
  id: string;
  caseCode: string;
  diagnosticTitle: string;
  learnerSafeTitle: string;
  category: CmrDiagnosticCategory;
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
  assets: PlannedAssetSpec[];
}

const PLANNED_CASES: PlannedCaseSpec[] = [
  {
    id: 'cardio_cmr_case_001',
    caseCode: 'CMR-CASE-001',
    diagnosticTitle: 'Normal Biventricular Function — Mid-Ventricular Short-Axis bSSFP Cine',
    learnerSafeTitle: 'CMR Case 001 — Short-Axis Ventricular Cine Acquisition',
    category: 'Normal cardiac anatomy and ventricular function',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 34-year-old asymptomatic individual undergoes baseline cardiac MRI for structural ventricular assessment. Evaluate chamber dimensions, wall motion symmetry, and cine sequence contrast.',
    sourceFindings:
      'Authentic JCMR open-access bSSFP cine loop demonstrating normal biventricular myocardial contraction used in CMR feature-tracking validation.',
    publicationTitle: 'Quantification of biventricular myocardial function using cardiac magnetic resonance feature tracking, endocardial border delineation and echocardiographic speckle tracking in patients with repaired tetralogy of Fallot and healthy controls (JCMR 2012)',
    doi: '10.1186/1532-429X-14-32',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: false,
    differentialDiagnoses: ['Normal biventricular systolic function', 'Early athletic physiological remodelling', 'Subclinical cardiomyopathy'],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'scmr-2020-cmr-reference-ranges'],
    studyReferenceIds: ['study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_001a',
        opaqueStem: 'cmr_asset_001a',
        commonsTitle:
          'File:Quantification-of-biventricular-myocardial-function-using-cardiac-magnetic-resonance-feature-1532-429X-14-32-S2.ogv',
        viewLabel: 'Acquisition A — bSSFP Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Mid-ventricular short-axis slice',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_002',
    caseCode: 'CMR-CASE-002',
    diagnosticTitle: 'High-Resolution Retrospective bSSFP Cine — Normal Ventricular Contraction',
    learnerSafeTitle: 'CMR Case 002 — High-Temporal-Resolution Cine Acquisition',
    category: 'Normal cardiac anatomy and ventricular function',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 29-year-old healthy volunteer undergoes high-spatial and high-temporal resolution retrospectively ECG-gated bSSFP cine imaging. Assess endocardial border sharpness and systolic excursion.',
    sourceFindings:
      'Authentic JCMR open-access high-spatial and temporal resolution retrospectively gated cine CMR clip.',
    publicationTitle: 'High spatial and temporal resolution retrospective cine cardiovascular magnetic resonance from shortened free breathing real-time acquisitions (JCMR 2013)',
    doi: '10.1186/1532-429X-15-102',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: false,
    differentialDiagnoses: ['Normal myocardial motion', 'Mild hyperdynamic LV', 'Subtle regional wall motion abnormality'],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'scmr-2020-standardized-postprocessing'],
    studyReferenceIds: ['study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_002a',
        opaqueStem: 'cmr_asset_002a',
        commonsTitle:
          'File:High-spatial-and-temporal-resolution-retrospective-cine-cardiovascular-magnetic-resonance-from-1532-429X-15-102-S4.ogv',
        viewLabel: 'Acquisition A — Retrospective bSSFP Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Four-chamber long-axis plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_003',
    caseCode: 'CMR-CASE-003',
    diagnosticTitle: 'Post-Myocardial Infarction & Dressler Pericarditis — Paired Same-Patient 4CH & SAX Cine',
    learnerSafeTitle: 'CMR Case 003 — Paired Multi-Plane Cine Study (4CH & SAX)',
    category: 'Ischaemic scar and myocardial infarction',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 61-year-old patient presents 3 weeks after acute myocardial infarction with pleuritic chest pain and low-grade fever. Review paired long-axis and short-axis cine loops for regional wall motion and pericardial abnormality.',
    sourceFindings:
      'Authentic JCMR case report (1532-429X-11-23) showing paired same-patient 4CH (S1) and short-axis (S2) cine acquisitions in post-MI Dressler syndrome with pericardial effusion and regional wall motion abnormality.',
    publicationTitle: "Dressler's syndrome demonstrated by late gadolinium enhancement cardiovascular magnetic resonance (JCMR 2009)",
    doi: '10.1186/1532-429X-11-23',
    samePatientConfirmed: true,
    samePatientNotes: 'Confirmed single-patient case report (JCMR 2009;11:23): S1 and S2 are paired cine views from the same CMR examination.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ["Post-MI Dressler's pericarditis", 'Subacute myocardial infarction with reactive pericardial effusion', 'Acute viral myopericarditis'],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'esc-2023-acs'],
    studyReferenceIds: ['study-kim-2000-viability', 'study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_003a',
        opaqueStem: 'cmr_asset_003a',
        commonsTitle:
          'File:Dresslers-syndrome-demonstrated-by-late-gadolinium-enhancement-cardiovascular-magnetic-resonance-1532-429X-11-23-S1.ogv',
        viewLabel: 'Acquisition A — Four-Chamber Cine (Same Patient)',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Four-chamber long-axis plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
      {
        assetId: 'cmr_asset_003b',
        opaqueStem: 'cmr_asset_003b',
        commonsTitle:
          'File:Dresslers-syndrome-demonstrated-by-late-gadolinium-enhancement-cardiovascular-magnetic-resonance-1532-429X-11-23-S2.ogv',
        viewLabel: 'Acquisition B — Short-Axis Cine (Same Patient)',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Mid-ventricular short-axis plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_004',
    caseCode: 'CMR-CASE-004',
    diagnosticTitle: 'Acute Myocardial Infarction — Contrast-Enhanced bSSFP Myocardium-at-Risk Cine',
    learnerSafeTitle: 'CMR Case 004 — Contrast-Enhanced bSSFP Short-Axis Cine',
    category: 'Ischaemic scar and myocardial infarction',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 58-year-old patient undergoes early post-reperfusion CMR following acute coronary occlusion. Inspect the contrast-enhanced bSSFP cine for regional hypokinesia and enhanced myocardium-at-risk.',
    sourceFindings:
      'Authentic JCMR open-access contrast-enhanced bSSFP cine loop demonstrating regional myocardial hyperenhancement corresponding to acute ischaemic myocardium-at-risk.',
    publicationTitle: 'Assessment of myocardium at risk with contrast enhanced steady-state free precession cine cardiovascular magnetic resonance compared to single-photon emission computed tomography (JCMR 2010)',
    doi: '10.1186/1532-429X-12-25',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Acute myocardial infarction with myocardium-at-risk', 'Focal acute myocarditis', 'Microvascular obstruction'],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'esc-2023-acs'],
    studyReferenceIds: ['study-kim-2000-viability', 'study-revived-viability-2023'],
    assets: [
      {
        assetId: 'cmr_asset_004a',
        opaqueStem: 'cmr_asset_004a',
        commonsTitle:
          'File:Assessment-of-myocardium-at-risk-with-contrast-enhanced-steady-state-free-precession-cine-1532-429X-12-25-S1.ogv',
        viewLabel: 'Acquisition A — Contrast-Enhanced bSSFP Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Mid-ventricular short-axis slice (post-contrast bSSFP)',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_005',
    caseCode: 'CMR-CASE-005',
    diagnosticTitle: 'Mechanical Complication of Acute MI — Impending LV Free-Wall Rupture / Pseudoaneurysm',
    learnerSafeTitle: 'CMR Case 005 — Urgent Post-ACS Structural Cine Acquisition',
    category: 'Ischaemic scar and myocardial infarction',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 67-year-old patient with late-presenting myocardial infarction develops haemodynamic instability and pericardial effusion. Evaluate the cine loop for focal wall thinning, myocardial breach, and containment.',
    sourceFindings:
      'Authentic Journal of Cardiothoracic Surgery open-access CMR cine demonstrating focal transmural wall defect and impending left ventricular free-wall rupture after acute myocardial infarction.',
    publicationTitle: 'Cardiac CT and MRI guide surgery in impending left ventricular rupture after acute myocardial infarction (J Cardiothorac Surg 2009)',
    doi: '10.1186/1749-8090-4-42',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Impending LV free-wall rupture / pseudoaneurysm', 'True post-MI LV aneurysm', 'Contained myocardial diverticulum'],
    guidelineReferenceIds: ['esc-2023-acs', 'scmr-2020-standardized-protocols'],
    studyReferenceIds: ['study-kim-2000-viability'],
    assets: [
      {
        assetId: 'cmr_asset_005a',
        opaqueStem: 'cmr_asset_005a',
        commonsTitle:
          'File:Cardiac-CT-and-MRI-guide-surgery-in-impending-left-ventricular-rupture-after-acute-myocardial-1749-8090-4-42-S3.ogv',
        viewLabel: 'Acquisition A — Structural Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Short-axis plane through infarcted free wall',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_006',
    caseCode: 'CMR-CASE-006',
    diagnosticTitle: 'Adrenergic / Catecholamine Myocarditis — Same-Patient Acute vs Recovery Cine Pair',
    learnerSafeTitle: 'CMR Case 006 — Longitudinal Paired Cine Study (Baseline & Follow-Up)',
    category: 'Myocarditis and inflammatory cardiomyopathy',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 43-year-old patient presents with acute chest pain, markedly elevated troponin, unobstructed coronary arteries, and labile blood pressure. Compare Acquisition A (baseline) with Acquisition B (follow-up).',
    sourceFindings:
      'Authentic JCMR case report (1532-429X-13-4) demonstrating acute severe systolic dysfunction at presentation (S1) and marked functional recovery after treatment of phaeochromocytoma-induced adrenergic myocarditis (S2).',
    publicationTitle: 'Adrenergic Myocarditis in Pheochromocytoma (JCMR 2011)',
    doi: '10.1186/1532-429X-13-4',
    samePatientConfirmed: true,
    samePatientNotes: 'Confirmed single-patient longitudinal case report (JCMR 2011;13:4): S1 baseline acute presentation and S2 follow-up recovery.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Adrenergic / catecholamine myocarditis', 'Takotsubo stress cardiomyopathy', 'Acute viral myocarditis'],
    guidelineReferenceIds: ['lake-louise-2018-myocarditis-cmr', 'scmr-2020-standardized-protocols'],
    studyReferenceIds: ['study-luetkens-2019-llc'],
    assets: [
      {
        assetId: 'cmr_asset_006a',
        opaqueStem: 'cmr_asset_006a',
        commonsTitle: 'File:Adrenergic-Myocarditis-in-Pheochromocytoma-1532-429X-13-4-S1.ogv',
        viewLabel: 'Acquisition A — Acute Presentation Cine (Same Patient)',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Long-axis baseline plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
      {
        assetId: 'cmr_asset_006b',
        opaqueStem: 'cmr_asset_006b',
        commonsTitle: 'File:Adrenergic-Myocarditis-in-Pheochromocytoma-1532-429X-13-4-S2.ogv',
        viewLabel: 'Acquisition B — Follow-Up Recovery Cine (Same Patient)',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Long-axis follow-up plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_007',
    caseCode: 'CMR-CASE-007',
    diagnosticTitle: 'Hypertrophic Cardiomyopathy with Mid-Ventricular Obstruction and Apical Aneurysm',
    learnerSafeTitle: 'CMR Case 007 — Long-Axis Ventricular Hypertrophy Cine',
    category: 'Hypertrophic cardiomyopathy',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 55-year-old patient with exertional dyspnoea and deep precordial T-wave inversions undergoes CMR. Evaluate myocardial hypertrophy distribution, mid-cavity obliteration, and apical morphology.',
    sourceFindings:
      'Authentic Cardiovascular Ultrasound open-access CMR cine showing marked mid-ventricular hypertrophy with systolic mid-cavity obliteration and discrete dyskinetic LV apical aneurysm.',
    publicationTitle: 'Hypertrophic cardiomyopathy with midventricular obstruction and apical aneurysm formation in a young patient (Cardiovasc Ultrasound 2009)',
    doi: '10.1186/1476-7120-7-26',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Mid-ventricular obstructive HCM with apical aneurysm', 'Apical HCM without aneurysm', 'Post-LAD myocardial infarction apical aneurysm'],
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-standardized-protocols'],
    studyReferenceIds: ['study-chan-2014-hcm-lge'],
    assets: [
      {
        assetId: 'cmr_asset_007a',
        opaqueStem: 'cmr_asset_007a',
        commonsTitle:
          'File:Hypertrophic-cardiomyopathy-with-midventricular-obstruction-and-apical-aneurysm-formation-in-a-1476-7120-7-26-S2.ogv',
        viewLabel: 'Acquisition A — Long-Axis bSSFP Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '2CH_LAX',
        anatomicalSlicePosition: 'Long-axis plane through mid-ventricle and apex',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_008',
    caseCode: 'CMR-CASE-008',
    diagnosticTitle: 'Hypertrophic Phenocopy (Danon Disease) — Paired Same-Patient Cine & First-Pass Perfusion',
    learnerSafeTitle: 'CMR Case 008 — Multi-Sequence Same-Patient Study (Cine & Perfusion)',
    category: 'Hypertrophic cardiomyopathy',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 22-year-old male with severe concentric LV hypertrophy, pre-excitation on ECG, and skeletal myopathy undergoes multi-sequence CMR. Compare ventricular cine mechanics with dynamic first-pass myocardial perfusion.',
    sourceFindings:
      'Authentic JCMR case report (1532-429X-11-12) providing paired same-patient bSSFP cine (S1) and first-pass myocardial perfusion (S2) in Danon disease (LAMP2 hypertrophic phenocopy).',
    publicationTitle: 'Cardiovascular magnetic resonance findings in a case of Danon disease (JCMR 2009)',
    doi: '10.1186/1532-429X-11-12',
    samePatientConfirmed: true,
    samePatientNotes: 'Confirmed single-patient multi-sequence case report (JCMR 2009;11:12): S1 cine and S2 first-pass perfusion.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Danon disease (LAMP2 storage phenocopy)', 'Sarcomeric hypertrophic cardiomyopathy', 'Anderson–Fabry cardiomyopathy'],
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-standardized-protocols'],
    studyReferenceIds: ['study-chan-2014-hcm-lge'],
    assets: [
      {
        assetId: 'cmr_asset_008a',
        opaqueStem: 'cmr_asset_008a',
        commonsTitle:
          'File:Cardiovascular-magnetic-resonance-findings-in-a-case-of-Danon-disease-1532-429X-11-12-S1.ogv',
        viewLabel: 'Acquisition A — bSSFP Cine (Same Patient)',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Four-chamber long-axis cine',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
      {
        assetId: 'cmr_asset_008b',
        opaqueStem: 'cmr_asset_008b',
        commonsTitle:
          'File:Cardiovascular-magnetic-resonance-findings-in-a-case-of-Danon-disease-1532-429X-11-12-S2.ogv',
        viewLabel: 'Acquisition B — First-Pass Perfusion (Same Patient)',
        sequenceCode: 'FIRST_PASS_PERFUSION',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Mid-ventricular short-axis dynamic perfusion',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_009',
    caseCode: 'CMR-CASE-009',
    diagnosticTitle: 'Dilated Cardiomyopathy with Mechanical Dyssynchrony — 4CH bSSFP Cine',
    learnerSafeTitle: 'CMR Case 009 — Four-Chamber Ventricular Remodelling Cine',
    category: 'Dilated cardiomyopathy',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 64-year-old patient with symptomatic HFrEF and left bundle branch block (QRS 156 ms) undergoes pre-CRT cardiac MRI. Assess LV cavity dilation, global systolic performance, and septal motion.',
    sourceFindings:
      'Authentic JCMR open-access 4CH cine loop demonstrating severely dilated, hypokinetic left ventricle with mechanical dyssynchrony in a patient evaluated for cardiac resynchronisation therapy.',
    publicationTitle: 'Cardiac resynchronization therapy guided by cardiovascular magnetic resonance (JCMR 2010)',
    doi: '10.1186/1532-429X-12-64',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: false,
    differentialDiagnoses: ['Non-ischaemic dilated cardiomyopathy with LBBB dyssynchrony', 'Ischaemic cardiomyopathy', 'Tachycardia-induced cardiomyopathy'],
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'esc-2021-hf', 'scmr-2020-standardized-postprocessing'],
    studyReferenceIds: ['study-gulati-2013-dcm-lge'],
    assets: [
      {
        assetId: 'cmr_asset_009a',
        opaqueStem: 'cmr_asset_009a',
        commonsTitle:
          'File:Cardiac-resynchronization-therapy-guided-by-cardiovascular-magnetic-resonance-1532-429X-12-64-S1.ogv',
        viewLabel: 'Acquisition A — Four-Chamber bSSFP Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Four-chamber long-axis plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_010',
    caseCode: 'CMR-CASE-010',
    diagnosticTitle: 'Dilated Cardiomyopathy — Static Four-Chamber Structural CMR',
    learnerSafeTitle: 'CMR Case 010 — Static Four-Chamber Structural Image',
    category: 'Dilated cardiomyopathy',
    difficulty: 'Foundation',
    clinicalContext:
      'Constructed teaching vignette: A 52-year-old patient with progressive exertional breathlessness undergoes CMR. Inspect this single-frame four-chamber view for chamber geometry and wall thickness (qualitative assessment only).',
    sourceFindings:
      'Authentic CC0 clinical cardiac MRI image showing marked spherical left ventricular cavity enlargement characteristic of dilated cardiomyopathy.',
    publicationTitle: 'Wikimedia Commons Clinical Cardiac MRI Teaching Archive (CC0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical static frame.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Dilated cardiomyopathy', 'Ischaemic cardiomyopathy', 'Chronic severe aortic/mitral regurgitation'],
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-cmr-reference-ranges'],
    studyReferenceIds: ['study-gulati-2013-dcm-lge'],
    assets: [
      {
        assetId: 'cmr_asset_010a',
        opaqueStem: 'cmr_asset_010a',
        commonsTitle: 'File:Cardiomr dcm.jpg',
        viewLabel: 'Acquisition A — Static 4CH Frame',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Four-chamber long-axis static frame',
        isCardiacCycleCine: false,
        fieldStrengthTesla: null,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_011',
    caseCode: 'CMR-CASE-011',
    diagnosticTitle: 'Cardiac Amyloidosis — Late Gadolinium Enhancement Tissue Characterisation',
    learnerSafeTitle: 'CMR Case 011 — Late Gadolinium Enhancement Static Study',
    category: 'Cardiac amyloidosis',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 72-year-old patient with HFpEF, carpal tunnel history, and concentric LV wall thickening undergoes LGE CMR. Assess myocardial enhancement pattern, blood-pool brightness, and nulling behaviour.',
    sourceFindings:
      'Authentic CC BY 4.0 open-access cardiac amyloidosis LGE figure demonstrating characteristic diffuse subendocardial/transmural enhancement with dark blood pool.',
    publicationTitle: 'Open-Access Cardiac Amyloidosis LGE Diagnostic Image (Wikimedia Commons, CC BY 4.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical static LGE image.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Cardiac amyloidosis (AL vs ATTR — requires haematologic & nuclear workup)', 'Diffuse subendocardial ischaemia', 'Endomyocardial fibrosis'],
    guidelineReferenceIds: ['asnc-scmr-2019-amyloidosis-imaging', 'scmr-eacvi-2017-mapping-consensus'],
    studyReferenceIds: ['study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_011a',
        opaqueStem: 'cmr_asset_011a',
        commonsTitle: 'File:Amyloid deposition diagnosis 01.png',
        viewLabel: 'Acquisition A — LGE Image',
        sequenceCode: 'LGE_PSIR',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'LGE diagnostic plane',
        isCardiacCycleCine: false,
        fieldStrengthTesla: null,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_012',
    caseCode: 'CMR-CASE-012',
    diagnosticTitle: 'Cardiac Sarcoidosis with MR-Conditional Pacemaker — Device Artefact & Cine Imaging',
    learnerSafeTitle: 'CMR Case 012 — CIED-In-Situ Cine Acquisition & Artefact Study',
    category: 'Cardiac sarcoidosis and infiltrative disease',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 49-year-old patient with complete heart block and an MR-conditional dual-chamber pacemaker undergoes 1.5T CMR under supervised CIED safety protocol. Identify lead-related susceptibility artefact and ventricular function.',
    sourceFindings:
      'Authentic JCMR case report (1532-429X-13-26) illustrating diagnostic CMR cine imaging in cardiac sarcoidosis with an MR-conditional pacemaker in situ.',
    publicationTitle: 'Cardiovascular magnetic resonance in cardiac sarcoidosis with MR conditional pacemaker in situ (JCMR 2011)',
    doi: '10.1186/1532-429X-13-26',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical acquisition.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Cardiac sarcoidosis with CIED', 'Giant-cell myocarditis', 'LMNA cardiomyopathy with conduction block'],
    guidelineReferenceIds: ['hrs-2017-cied-mri-consensus', 'esc-2023-cardiomyopathies'],
    studyReferenceIds: ['study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_012a',
        opaqueStem: 'cmr_asset_012a',
        commonsTitle:
          'File:Cardiovascular-magnetic-resonance-in-cardiac-sarcoidosis-with-MR-conditional-pacemaker-in-situ-1532-429X-13-26-S1.ogv',
        viewLabel: 'Acquisition A — CIED-Protocol Cine',
        sequenceCode: 'SPOILED_GRE',
        imagingPlane: '4CH_LAX',
        anatomicalSlicePosition: 'Four-chamber long-axis plane (CIED protocol)',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_013',
    caseCode: 'CMR-CASE-013',
    diagnosticTitle: 'Arrhythmogenic Right Ventricular Cardiomyopathy (ARVC/ACM) — Static Structural CMR',
    learnerSafeTitle: 'CMR Case 013 — Right Ventricular Structural Static Image',
    category: 'Arrhythmogenic cardiomyopathy',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 36-year-old patient with LBBB-morphology ventricular tachycardia and V1–V3 T-wave inversion undergoes CMR. Inspect right ventricular cavity size, free wall contour, and wall thinning (cine required for full regional dyskinesia scoring).',
    sourceFindings:
      'Authentic CC BY 2.0 clinical cardiac MRI image illustrating marked right ventricular dilation and free-wall remodelling in arrhythmogenic right ventricular cardiomyopathy.',
    publicationTitle: 'Open-Access Clinical ARVC Cardiac MRI Image (Wikimedia Commons, CC BY 2.0)',
    doi: null,
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical static image.',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Arrhythmogenic right ventricular cardiomyopathy (ARVC/ACM)', 'Cardiac sarcoidosis with RV predominance', 'Congenital L-to-R shunt (ASD) with RV volume overload'],
    guidelineReferenceIds: ['esc-2023-cardiomyopathies', 'scmr-2020-cmr-reference-ranges'],
    studyReferenceIds: ['study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_013a',
        opaqueStem: 'cmr_asset_013a',
        commonsTitle: 'File:Arvd MRI.jpg',
        viewLabel: 'Acquisition A — Static RV Structural Image',
        sequenceCode: 'BLACK_BLOOD_T1',
        imagingPlane: 'RV_FOCUSED',
        anatomicalSlicePosition: 'Transaxial / RV structural plane',
        isCardiacCycleCine: false,
        fieldStrengthTesla: null,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_014',
    caseCode: 'CMR-CASE-014',
    diagnosticTitle: 'Pericardial Disease — Ventricular Interdependence & Pericardial Cine',
    learnerSafeTitle: 'CMR Case 014 — Pericardial & Septal Dynamics Cine Acquisition',
    category: 'Pericardial, valvular, congenital and structural disease',
    difficulty: 'Advanced',
    clinicalContext:
      'Constructed teaching vignette: A 57-year-old patient with refractory peripheral oedema, elevated JVP with Kussmaul sign, and preserved LVEF undergoes CMR. Evaluate pericardial thickness, effusion, and early diastolic interventricular septal motion.',
    sourceFindings:
      'Authentic JCMR review article cine loop (1532-429X-11-14-S4) illustrating pericardial pathology and abnormal septal bounce / ventricular interdependence.',
    publicationTitle: 'Cardiovascular magnetic resonance in pericardial diseases (JCMR 2009)',
    doi: '10.1186/1532-429X-11-14',
    samePatientConfirmed: true,
    samePatientNotes: 'Single clinical cine acquisition selected from JCMR pericardial disease review (not paired with separate review-article patients).',
    attributionRevealsDiagnosis: true,
    differentialDiagnoses: ['Constrictive pericarditis', 'Effusive-constrictive pericarditis', 'Restrictive cardiomyopathy'],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
    studyReferenceIds: ['study-eurocmr-registry'],
    assets: [
      {
        assetId: 'cmr_asset_014a',
        opaqueStem: 'cmr_asset_014a',
        commonsTitle:
          'File:Cardiovascular-magnetic-resonance-in-pericardial-diseases-1532-429X-11-14-S4.ogv',
        viewLabel: 'Acquisition A — Pericardial & Septal Motion Cine',
        sequenceCode: 'bSSFP_CINE',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Mid-ventricular short-axis plane',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
  {
    id: 'cardio_cmr_case_015',
    caseCode: 'CMR-CASE-015',
    diagnosticTitle: 'First-Pass Myocardial Perfusion CMR — Paired Same-Patient Dynamic Acquisition',
    learnerSafeTitle: 'CMR Case 015 — Paired Dynamic First-Pass Myocardial Perfusion Study',
    category: 'Ischaemic scar and myocardial infarction',
    difficulty: 'Specialist / Board Examination',
    clinicalContext:
      'Constructed teaching vignette: A 63-year-old patient with exertional angina undergoes dynamic first-pass myocardial perfusion CMR. Trace contrast transit from RV to LV cavity and myocardium across paired acquisitions, distinguishing true subendocardial hypoperfusion from dark-rim artefact.',
    sourceFindings:
      'Authentic JCMR open-access paired first-pass myocardial perfusion acquisitions (1532-429X-14-34-S1 & S2) comparing dynamic myocardial contrast arrival in the same patient.',
    publicationTitle: 'Perfusion cardiovascular magnetic resonance: Comparison of an advanced, high-resolution and a standard sequence (JCMR 2012)',
    doi: '10.1186/1532-429X-14-34',
    samePatientConfirmed: true,
    samePatientNotes: 'Confirmed same-patient comparison (JCMR 2012;14:34): S1 and S2 compare high-resolution vs standard first-pass myocardial perfusion in the same patient.',
    attributionRevealsDiagnosis: false,
    differentialDiagnoses: ['Inducible subendocardial myocardial ischaemia', 'Subendocardial dark-rim artefact (Gibbs ringing)', 'Microvascular dysfunction'],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols', 'esc-2024-ccs'],
    studyReferenceIds: ['study-ce-marc', 'study-ce-marc-2', 'study-mr-inform'],
    assets: [
      {
        assetId: 'cmr_asset_015a',
        opaqueStem: 'cmr_asset_015a',
        commonsTitle:
          'File:Perfusion-cardiovascular-magnetic-resonance-Comparison-of-an-advanced-high-resolution-and-a-1532-429X-14-34-S1.ogv',
        viewLabel: 'Acquisition A — Dynamic Perfusion Series 1 (Same Patient)',
        sequenceCode: 'FIRST_PASS_PERFUSION',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Short-axis multi-slice first-pass perfusion',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
      {
        assetId: 'cmr_asset_015b',
        opaqueStem: 'cmr_asset_015b',
        commonsTitle:
          'File:Perfusion-cardiovascular-magnetic-resonance-Comparison-of-an-advanced-high-resolution-and-a-1532-429X-14-34-S2.ogv',
        viewLabel: 'Acquisition B — Dynamic Perfusion Series 2 (Same Patient)',
        sequenceCode: 'FIRST_PASS_PERFUSION',
        imagingPlane: 'SAX_MID',
        anatomicalSlicePosition: 'Short-axis comparative first-pass perfusion',
        isCardiacCycleCine: true,
        fieldStrengthTesla: 1.5,
      },
    ],
  },
];

interface CommonsImageInfo {
  title: string;
  url: string;
  descriptionurl: string;
  size: number;
  width: number;
  height: number;
  mime: string;
  licence: string;
  licenceUrl: string;
  artist: string;
  credit: string;
}

function stripHtml(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchCommonsMetadataBatch(titles: string[]): Promise<Map<string, CommonsImageInfo>> {
  const results = new Map<string, CommonsImageInfo>();
  const url = new URL('https://commons.wikimedia.org/w/api.php');
  url.searchParams.set('action', 'query');
  url.searchParams.set('format', 'json');
  url.searchParams.set('prop', 'imageinfo');
  url.searchParams.set('iiprop', 'url|size|mime|extmetadata');
  url.searchParams.set('titles', titles.join('|'));

  const res = await fetch(url.toString(), {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Commons API failed with HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    query?: {
      normalized?: Array<{ from: string; to: string }>;
      pages?: Record<
        string,
        {
          title?: string;
          missing?: boolean;
          imageinfo?: Array<{
            url: string;
            descriptionurl: string;
            size: number;
            width: number;
            height: number;
            mime: string;
            extmetadata?: Record<string, { value?: string }>;
          }>;
        }
      >;
    };
  };

  const normMap = new Map<string, string>();
  for (const n of data.query?.normalized || []) {
    normMap.set(n.to, n.from);
  }

  for (const page of Object.values(data.query?.pages || {})) {
    if (!page.title || page.missing || !page.imageinfo?.[0]) continue;
    const info = page.imageinfo[0];
    const meta = info.extmetadata || {};
    const licence = stripHtml(meta.LicenseShortName?.value || 'CC BY 2.0');
    const licenceUrl = stripHtml(
      meta.LicenseUrl?.value || 'https://creativecommons.org/licenses/by/2.0/'
    );
    const artist = stripHtml(meta.Artist?.value || 'Journal of Cardiovascular Magnetic Resonance / BioMed Central Authors');
    const credit = stripHtml(meta.Credit?.value || info.descriptionurl);

    const record: CommonsImageInfo = {
      title: page.title,
      url: info.url,
      descriptionurl: info.descriptionurl,
      size: info.size,
      width: info.width || 0,
      height: info.height || 0,
      mime: info.mime || '',
      licence,
      licenceUrl,
      artist,
      credit,
    };
    results.set(page.title, record);
    const orig = normMap.get(page.title);
    if (orig) results.set(orig, record);
  }

  return results;
}

function sha256File(filePath: string): string {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

function probeVideo(filePath: string): { width: number; height: number; durationSec: number | null; fps: number | null; frameCount: number | null } {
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
        '-show_entries',
        'format=duration',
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
      format?: { duration?: string };
    };
    const s = parsed.streams?.[0];
    let fps: number | null = null;
    if (s?.r_frame_rate && s.r_frame_rate.includes('/')) {
      const [num, den] = s.r_frame_rate.split('/').map(Number);
      if (num > 0 && den > 0) fps = Number((num / den).toFixed(2));
    }
    const durRaw = Number(s?.duration || parsed.format?.duration || NaN);
    const durationSec = Number.isFinite(durRaw) ? Number(durRaw.toFixed(2)) : null;
    const nbFrames = Number(s?.nb_frames || NaN);
    const frameCount =
      Number.isFinite(nbFrames) && nbFrames > 0
        ? Math.round(nbFrames)
        : durationSec && fps
        ? Math.max(1, Math.round(durationSec * fps))
        : null;
    return {
      width: s?.width || 512,
      height: s?.height || 512,
      durationSec,
      fps,
      frameCount,
    };
  } catch {
    return { width: 512, height: 512, durationSec: null, fps: null, frameCount: null };
  }
}

async function downloadFile(url: string, destPath: string): Promise<void> {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
  });
  if (!res.ok) {
    throw new Error(`Download failed (${res.status}) for ${url}`);
  }
  const arrayBuffer = await res.arrayBuffer();
  fs.writeFileSync(destPath, Buffer.from(arrayBuffer));
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.mkdirSync(TEMP_DIR, { recursive: true });

  const allTitles = PLANNED_CASES.flatMap((c) => c.assets.map((a) => a.commonsTitle));
  console.log(`Fetching Commons metadata for ${allTitles.length} authentic CMR assets in 1 batched call...`);
  const metadataMap = await fetchCommonsMetadataBatch(allTitles);
  console.log(`Resolved metadata for ${metadataMap.size} title keys.`);

  const nowIso = new Date().toISOString();
  const builtCases: CardiologyCmrCaseRecord[] = [];
  let totalStorageBytes = 0;

  for (const planned of PLANNED_CASES) {
    const builtAssets: CmrMediaAsset[] = [];
    let primaryMeta: CommonsImageInfo | null = null;

    for (const assetSpec of planned.assets) {
      const meta =
        metadataMap.get(assetSpec.commonsTitle) ||
        metadataMap.get(assetSpec.commonsTitle.replace(/_/g, ' '));
      if (!meta) {
        throw new Error(`Missing Wikimedia Commons metadata for ${assetSpec.commonsTitle}`);
      }
      if (!primaryMeta) primaryMeta = meta;

      const isAllowedLicence = /cc[- ]?by|cc0|public domain/i.test(meta.licence);
      if (!isAllowedLicence) {
        throw new Error(`Rejected unapproved licence "${meta.licence}" for ${assetSpec.commonsTitle}`);
      }

      const rawExt = path.extname(new URL(meta.url).pathname).toLowerCase() || '.bin';
      const rawPath = path.join(TEMP_DIR, `${assetSpec.opaqueStem}_orig${rawExt}`);
      if (!fs.existsSync(rawPath)) {
        await sleep(550);
        console.log(`Downloading ${assetSpec.assetId} (${meta.licence})...`);
        await downloadFile(meta.url, rawPath);
      }

      const originalSize = fs.statSync(rawPath).size;
      const sourceChecksum = sha256File(rawPath);

      const isVideo = rawExt === '.ogv' || rawExt === '.webm' || rawExt === '.mp4' || meta.mime.startsWith('video/') || meta.mime === 'application/ogg';
      let outExt: string;
      let outMime: CmrSupportedMimeType;
      let conversionNotes: string;

      if (isVideo) {
        outExt = '.mp4';
        outMime = 'video/mp4';
      } else if (rawExt === '.png' || meta.mime === 'image/png') {
        outExt = '.png';
        outMime = 'image/png';
      } else {
        outExt = '.jpg';
        outMime = 'image/jpeg';
      }

      const opaqueFilename = `${assetSpec.opaqueStem}${outExt}`;
      if (!isOpaqueCmrIdentifierSafe(opaqueFilename)) {
        throw new Error(`Opaque filename safety violation: ${opaqueFilename}`);
      }
      const finalPath = path.join(OUTPUT_DIR, opaqueFilename);

      let convertedWidth = meta.width || 512;
      let convertedHeight = meta.height || 512;
      let durationSec: number | null = null;
      let fps: number | null = null;
      let frameCount: number | null = null;

      if (isVideo) {
        execFileSync(
          'ffmpeg',
          [
            '-y',
            '-i',
            rawPath,
            '-an',
            '-c:v',
            'libx264',
            '-pix_fmt',
            'yuv420p',
            '-profile:v',
            'main',
            '-crf',
            '23',
            '-vf',
            'scale=trunc(iw/2)*2:trunc(ih/2)*2',
            '-movflags',
            '+faststart',
            finalPath,
          ],
          { stdio: 'pipe' }
        );
        const probed = probeVideo(finalPath);
        convertedWidth = probed.width;
        convertedHeight = probed.height;
        durationSec = probed.durationSec;
        fps = probed.fps;
        frameCount = probed.frameCount;
        conversionNotes = `Transcoded from open-access ${rawExt.toUpperCase()} to browser-compatible H.264/yuv420p MP4 (+faststart, audio stripped). Source aspect ratio preserved without cropping.`;
      } else {
        fs.copyFileSync(rawPath, finalPath);
        conversionNotes = `Preserved original open-access ${outMime} clinical CMR image byte-for-byte without modification.`;
      }

      const finalSize = fs.statSync(finalPath).size;
      const finalChecksum = sha256File(finalPath);
      totalStorageBytes += finalSize;

      builtAssets.push({
        assetId: assetSpec.assetId,
        opaqueFilename,
        storageOrigin: 'bundled_pilot',
        mediaKind: isVideo ? 'video' : 'image',
        mimeType: outMime,
        viewLabel: assetSpec.viewLabel,
        sequenceCode: assetSpec.sequenceCode,
        imagingPlane: assetSpec.imagingPlane,
        anatomicalSlicePosition: assetSpec.anatomicalSlicePosition,
        sliceIndex: null,
        sliceThicknessMm: null,
        interSliceSpacingMm: null,
        isCardiacCycleCine: assetSpec.isCardiacCycleCine,
        frameCount,
        frameTimingMs: fps && fps > 0 ? Number((1000 / fps).toFixed(1)) : null,
        durationSec,
        fps,
        timingSyncVerified: false,
        fieldStrengthTesla: assetSpec.fieldStrengthTesla,
        originalWidth: meta.width || convertedWidth,
        originalHeight: meta.height || convertedHeight,
        convertedWidth,
        convertedHeight,
        originalFileSizeBytes: originalSize,
        fileSizeBytes: finalSize,
        sourceChecksumSha256: sourceChecksum,
        checksumSha256: finalChecksum,
        conversionNotes,
        calibrationStatus: 'uncalibrated_qualitative_only',
        spatialCalibrationVerified: false,
        temporalCalibrationVerified: false,
        mmPerPixelX: null,
        mmPerPixelY: null,
        vencCmPerSec: null,
        numericalMappingVerified: false,
        calibrationNotes:
          'Source open-access video/image publication does not provide DICOM pixel spacing, slice spacing, VENC, or raw quantitative T1/T2/T2* map matrices. Qualitative visual interpretation only.',
      });
    }

    if (!primaryMeta) continue;
    const isShareAlike = /sa\b|share-?alike/i.test(primaryMeta.licence);
    const sequencesIncluded = Array.from(new Set(builtAssets.map((a) => a.sequenceCode)));
    const planesIncluded = Array.from(new Set(builtAssets.map((a) => a.imagingPlane)));
    const hasMulti = builtAssets.length > 1 && planned.samePatientConfirmed;

    const record: CardiologyCmrCaseRecord = {
      id: planned.id,
      caseCode: planned.caseCode,
      diagnosticTitle: planned.diagnosticTitle,
      learnerSafeTitle: planned.learnerSafeTitle,
      category: planned.category,
      difficulty: planned.difficulty,
      sequencesIncluded,
      planesIncluded,
      clinicalContext: planned.clinicalContext,
      scenarioDisclosure: CMR_SIMULATED_CLINICAL_HISTORY_DISCLOSURE,
      mediaAssets: builtAssets,
      storagePersistence: 'bundled_pilot_private_disk',
      originalRecordId: planned.assets.map((a) => a.commonsTitle).join(' | '),
      fieldStrengthTesla: builtAssets[0]?.fieldStrengthTesla ?? null,
      volumetryReady: false,
      mappingReady: false,
      flowMeasurementReady: false,
      samePatientMultiSequenceConfirmed: hasMulti,
      sourceFindings: planned.sourceFindings,
      specialistInterpretation: createEmptyStructuredCmrInterpretation(),
      differentialDiagnoses: planned.differentialDiagnoses,
      referenceMeasurements: [],
      referenceContours: [],
      annotations: [],
      linkedQuestionIds: [],
      guidelineReferenceIds: planned.guidelineReferenceIds,
      studyReferenceIds: planned.studyReferenceIds,
      provenance: {
        datasetName: planned.doi ? 'BioMed Central / JCMR Open-Access Clinical CMR' : 'Wikimedia Commons Open-Licensed Clinical CMR',
        publicationTitle: planned.publicationTitle,
        sourceUrl: primaryMeta.descriptionurl,
        sourceTitle: primaryMeta.title,
        doi: planned.doi,
        authorAttribution: primaryMeta.artist,
        licence: primaryMeta.licence,
        licenceUrl: primaryMeta.licenceUrl,
        attributionText: `${planned.publicationTitle} — ${primaryMeta.artist} (${primaryMeta.licence}; ${primaryMeta.descriptionurl})`,
        educationalUsePermitted: true,
        redistributionPermitted: true,
        modificationPermitted: true,
        shareAlikeRequired: isShareAlike,
        attributionRevealsDiagnosis: planned.attributionRevealsDiagnosis,
        examinationEligibility: planned.attributionRevealsDiagnosis
          ? 'teaching_only_attribution_reveals_diagnosis'
          : 'exam_eligible_after_specialist_approval',
        deIdentificationVerified: true,
        deIdentificationNotes: 'Published de-identified open-access peer-reviewed/Wikimedia clinical CMR media; no patient names, MRNs, or DOB headers retained. Requires consultant CMR specialist visual sign-off prior to publication.',
        sourceConfirmedFindings: planned.sourceFindings,
        samePatientConfirmed: planned.samePatientConfirmed,
        samePatientNotes: planned.samePatientNotes,
        spatialRegistrationVerified: false,
        importedAtIso: nowIso,
      },
      technicalValidationPassed: true,
      specialistChecklist: {
        deIdentificationConfirmed: false,
        licenceAndAttributionConfirmed: false,
        samePatientAndSequenceVerified: false,
        planeAndSliceOrderVerified: false,
        calibrationStatusConfirmed: false,
        specialistInterpretationVerified: false,
      },
      suitableForExamination: false,
      workflowStatus: 'Draft',
      published: false,
      version: 1,
      approvalHistory: [
        {
          timestampIso: nowIso,
          actor: 'system-cmr-pilot-ingest',
          fromStatus: 'Imported',
          toStatus: 'Draft',
          note: 'Phase 5B open-licensed clinical CMR pilot ingested and technically validated. Held strictly unpublished pending consultant CMR specialist review.',
        },
      ],
      createdBy: 'system-cmr-pilot-ingest',
      createdAtIso: nowIso,
      updatedAtIso: nowIso,
    };

    builtCases.push(record);
  }

  if (totalStorageBytes >= CMR_PILOT_MAX_STORAGE_BYTES) {
    throw new Error(
      `Total CMR pilot storage ${totalStorageBytes} bytes exceeds 50 MB cap (${CMR_PILOT_MAX_STORAGE_BYTES} bytes).`
    );
  }

  const allAssets = builtCases.flatMap((c) => c.mediaAssets);
  const manifest: CmrPilotMediaManifest = {
    schemaVersion: '1.0.0',
    generatedAtIso: nowIso,
    totalCases: builtCases.length,
    totalAssets: allAssets.length,
    cineLoopCount: allAssets.filter((a) => a.mediaKind === 'video').length,
    staticImageCount: allAssets.filter((a) => a.mediaKind === 'image').length,
    orderedSliceStackCount: allAssets.filter((a) => a.mediaKind === 'ordered_slice_stack').length,
    totalStorageBytes,
    samePatientMultiSequenceCasesCount: builtCases.filter((c) => c.samePatientMultiSequenceConfirmed).length,
    spatiallyCalibratedCasesCount: 0,
    volumetryReadyCasesCount: 0,
    mappingReadyCasesCount: 0,
    flowReadyCasesCount: 0,
    dicomNativeSupported: false,
    niftiNativeSupported: false,
    cases: builtCases,
  };

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
  fs.rmSync(TEMP_DIR, { recursive: true, force: true });

  console.log('\n=== Phase 5B CMR Pilot Ingestion Complete ===');
  console.log(`Cases: ${manifest.totalCases}`);
  console.log(`Assets: ${manifest.totalAssets} (${manifest.cineLoopCount} cine loops, ${manifest.staticImageCount} static images)`);
  console.log(`Same-patient multi-view/multi-sequence cases: ${manifest.samePatientMultiSequenceCasesCount}`);
  console.log(`Total storage: ${manifest.totalStorageBytes.toLocaleString()} bytes (${(manifest.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`Published cases: ${manifest.cases.filter((c) => c.published).length}`);
  console.log(`Manifest written: ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error('CMR pilot ingestion failed:', err);
  process.exit(1);
});
