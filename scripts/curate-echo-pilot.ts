import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import type {
  CardiologyEchoCaseRecord,
  EchoAssetManifestRecord,
  EchoImagingModality,
  EchoMediaAsset,
  EchoPilotMediaManifest,
  EchoStandardView,
} from '../src/types/echo.ts';
import { assertEchoDatasetEligibleForImport } from '../src/data/echoDatasetRegistry.ts';
import { runEchoTechnicalQualityControl } from '../src/utils/echoTechnicalQc.ts';
import { convertEchoVideoToBrowserMp4 } from '../server/echoVideoConverter.ts';

/**
 * Cardiology Masterclass — Phase 4B Reproducible Authentic Clinical Echo Pilot Curating Script
 *
 * - Strictly imports ONLY verified CC BY 2.0 / CC BY 3.0 / CC BY-SA 3.0 peer-reviewed
 *   adult human clinical echocardiography cine loops (zero NC/ND, zero DUA bypass).
 * - Converts source .ogv clips via FFmpeg into browser-compatible H.264 MP4 (yuv420p, +faststart, -an).
 * - Stores converted assets exclusively in private `server/private-echo-assets/` (NEVER in `public/`).
 * - Enforces <= 50 MB total pilot storage budget and SHA-256 checksum verification.
 * - Marks EVERY imported case as unpublished (`published: false`, `workflowStatus: 'Technical Validation'`).
 */

const PRIVATE_ECHO_DIR = path.resolve(process.cwd(), 'server', 'private-echo-assets');
const MANIFEST_PATH = path.join(PRIVATE_ECHO_DIR, 'echo_pilot_manifest.json');
const MAX_PILOT_BUDGET_BYTES = 50 * 1024 * 1024;
const ALLOWED_MEDIA_HOST = 'upload.wikimedia.org';

interface WikimediaMetadataItem {
  title: string;
  url: string;
  descriptionurl: string;
  size: number;
  width: number;
  height: number;
  mime: string;
  license: string;
  licenseUrl: string;
  artist: string;
  credit: string;
  description: string;
}

interface CuratedPilotCasePlan {
  caseCode: string;
  learnerSafeTitle: string;
  diagnosticTitle: string;
  category: string;
  difficulty: 'Foundation' | 'Advanced' | 'Specialist / Board Examination';
  clinicalVignette: string;
  clips: {
    wikimediaTitle: string;
    view: EchoStandardView;
    modality: EchoImagingModality;
    possibleBurnedInOverlay: boolean;
  }[];
}

const PILOT_CASE_PLANS: CuratedPilotCasePlan[] = [
  // Category 1: Preserved LV / Standard Views (4 cases)
  {
    caseCode: 'ECHO-PILOT-001',
    learnerSafeTitle: 'Resting Parasternal Short-Axis 2D Transthoracic Study',
    diagnosticTitle: 'Baseline Resting Parasternal Short-Axis Study Showing Normal Ventricular Morphology',
    category: 'Preserved LV function and standard views',
    difficulty: 'Foundation',
    clinicalVignette:
      'Adult patient undergoing baseline resting transthoracic echocardiography prior to exercise testing. Assess ventricular geometry, septal curvature, and global systolic thickening.',
    clips: [
      {
        wikimediaTitle:
          'File:Should-right-ventricle-dilatation-during-exercise-have-clinical-implications-in-patients-with-1476-7120-5-50-S1.ogv',
        view: 'Parasternal short-axis — Papillary muscle',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-002',
    learnerSafeTitle: 'Resting Apical 4-Chamber Left Ventricular Assessment',
    diagnosticTitle: 'Resting Apical 4-Chamber Study with Optimal Acoustic Window (3D/2D Stress Protocol Baseline)',
    category: 'Preserved LV function and standard views',
    difficulty: 'Foundation',
    clinicalVignette:
      'Adult patient assessed at rest with transthoracic echocardiography. Evaluate acoustic window quality, endocardial border definition, and global left ventricular contraction.',
    clips: [
      {
        wikimediaTitle:
          'File:Feasibility-of-real-time-three-dimensional-stress-echocardiography-pharmacological-and-semi-supine-1476-7120-8-10-S1.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: '3D_Echo',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-003',
    learnerSafeTitle: 'Apical 4-Chamber Myocardial Tissue Doppler Acquisition',
    diagnosticTitle: 'Colour Tissue Doppler Imaging (TDI) of the Interventricular Septum in Apical 4-Chamber View',
    category: 'Preserved LV function and standard views',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient undergoing longitudinal myocardial function assessment with apical 4-chamber tissue Doppler echocardiography. Evaluate imaging plane alignment and septal longitudinal motion.',
    clips: [
      {
        wikimediaTitle:
          'File:Myocardial-tissue-Doppler-echocardiography-and-N-terminal-B-type-natriuretic-peptide-(NT-proBNP)-in-1476-7120-6-45-S1.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: 'Tissue_Doppler',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-004',
    learnerSafeTitle: 'Apical 4-Chamber Right Ventricular Strain Control Study',
    diagnosticTitle: 'Control Subject 2D Longitudinal Right Ventricular Strain Study (Preserved RV Systolic Function)',
    category: 'Preserved LV function and standard views',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult control subject evaluated by apical 4-chamber 2D speckle-tracking echocardiography. Assess right ventricular free-wall longitudinal shortening and chamber dimensions.',
    clips: [
      {
        wikimediaTitle:
          'File:Early-right-ventricular-systolic-dysfunction-in-patients-with-systemic-sclerosis-without-pulmonary-1476-7120-8-3-S1.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: 'Strain_2D',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  // Category 2: Reduced LVEF / LV Systolic Dysfunction (2 authentic cases)
  {
    caseCode: 'ECHO-PILOT-005',
    learnerSafeTitle: 'Acute Care Transthoracic Assessment of Left Ventricular Systolic Function',
    diagnosticTitle: 'Reversible Left Ventricular Systolic Dysfunction in Accidental Hypothermia',
    category: 'Reduced LVEF / LV systolic dysfunction',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient admitted for acute critical illness undergoing bedside transthoracic echocardiography. Assess global left ventricular systolic function and chamber contractility.',
    clips: [
      {
        wikimediaTitle:
          'File:Left-ventricular-systolic-dysfunction-in-a-patient-with-accidental-hypothermia-a-case-report-1752-1947-6-429-S1.ogv',
        view: 'Parasternal long-axis (PLAX)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-006',
    learnerSafeTitle: 'Transthoracic Study in Severe Heart Failure with Atrioventricular Regurgitation',
    diagnosticTitle: 'Severe Heart Failure with Marked Left Atrial Enlargement and Severe Mitral Regurgitation',
    category: 'Reduced LVEF / LV systolic dysfunction',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient presenting with decompensated heart failure and neurological symptoms. Evaluate left ventricular function, left atrial remodelling, and mitral valve competence.',
    clips: [
      {
        wikimediaTitle:
          'File:FLAIR-Hyperintense-Vessel-Sign-of-Both-MCAs-with-Severe-Heart-Failure-5169056.f1.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: 'Colour_Doppler',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  // Category 3: Left Ventricular Hypertrophy / Hypertrophic Cardiomyopathy & Geometry (4 authentic cases)
  {
    caseCode: 'ECHO-PILOT-007',
    learnerSafeTitle: 'Parasternal Echocardiographic Assessment of Ventricular Wall Thickness',
    diagnosticTitle: 'Hypertrophic Cardiomyopathy Complicated by Postpartum Pulmonary Oedema (Asymmetric Septal Hypertrophy)',
    category: 'Left ventricular hypertrophy / geometry',
    difficulty: 'Advanced',
    clinicalVignette:
      '42-year-old woman presenting with acute pulmonary oedema in the postpartum period. Assess left ventricular wall thickness, septal symmetry, and cavity dimensions.',
    clips: [
      {
        wikimediaTitle:
          'File:Hypertrophic-Cardiomyopathy-Complicated-by-Pulmonary-Edema-in-the-Postpartum-Period-802352.f1.ogv',
        view: 'Parasternal long-axis (PLAX)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-008',
    learnerSafeTitle: 'Apical 2-Chamber Assessment of Left Ventricular Cavity Morphology',
    diagnosticTitle: 'Hypertrophic Cardiomyopathy with Mid-Ventricular Obstruction and Apical Aneurysm Formation',
    category: 'Left ventricular hypertrophy / geometry',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient evaluated for cardiomyopathy and ventricular arrhythmia risk stratification. Examine mid-ventricular wall thickness, cavity obliteration, and apical morphology.',
    clips: [
      {
        wikimediaTitle:
          'File:Hypertrophic-cardiomyopathy-with-midventricular-obstruction-and-apical-aneurysm-formation-in-a-1476-7120-7-26-S1.ogv',
        view: 'Apical 2-chamber (A2C)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-009',
    learnerSafeTitle: 'Parasternal Long-Axis Study of Mitral Apparatus Motion',
    diagnosticTitle: 'Hypertrophic Cardiomyopathy with Systolic Anterior Motion (SAM) of the Mitral Valve',
    category: 'Left ventricular hypertrophy / geometry',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient presenting with exertional dyspnoea and a dynamic systolic murmur. Evaluate ventricular wall thickness, mitral leaflet kinematics in systole, and LVOT geometry.',
    clips: [
      {
        wikimediaTitle: 'File:Hypertrophic Cardiomyopathy - Echocardiogram - Sam.ogv',
        view: 'Parasternal long-axis (PLAX)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-010',
    learnerSafeTitle: 'Exercise Stress Apical Echocardiography in Symptomatic Exertional Intolerance',
    diagnosticTitle: 'Exercise-Induced Dynamic Intraventricular Gradient During Stress Echocardiography',
    category: 'Left ventricular hypertrophy / geometry',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient experiencing exertional chest discomfort without obstructive epicardial coronary disease undergoing exercise stress echocardiography. Evaluate dynamic intracavitary haemodynamics.',
    clips: [
      {
        wikimediaTitle:
          'File:Exercise-induced-intra-ventricular-gradients-as-a-frequent-potential-cause-of-myocardial-ischemia-1476-7120-6-3-S1.ogv',
        view: 'Apical 5-chamber (A5C)',
        modality: 'Stress_Echo',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  // Category 4: Regional Wall Motion Abnormality (2 authentic cases)
  {
    caseCode: 'ECHO-PILOT-011',
    learnerSafeTitle: 'Follow-Up Apical 4-Chamber Assessment of Regional Myocardial Contraction',
    diagnosticTitle: 'Post-Myocardial Infarction Distal Septal and Apical Thinning with Akinesia',
    category: 'Regional wall motion abnormalities',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient undergoing follow-up transthoracic echocardiography after an acute coronary syndrome. Systematically evaluate regional wall thickness and segmental endocardial thickening.',
    clips: [
      {
        wikimediaTitle:
          'File:Longitudinal-peak-strain-detects-a-smaller-risk-area-than-visual-assessment-of-wall-motion-in-acute-1476-7120-8-2-S1.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-012',
    learnerSafeTitle: 'Mid-Ventricular Short-Axis Multimodality Regional Function Study',
    diagnosticTitle: 'Subtle Chronic Inferior Myocardial Infarction: Mid-Ventricular Short-Axis Echo vs CMR Correlation',
    category: 'Regional wall motion abnormalities',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient undergoing multimodality evaluation of suspected prior myocardial infarction. Inspect the mid-ventricular short-axis echocardiographic segments for subtle regional dysfunction.',
    clips: [
      {
        wikimediaTitle:
          'File:Incremental-value-of-cardiovascular-magnetic-resonance-over-echocardiography-in-the-detection-of-1532-429X-15-5-S1.ogv',
        view: 'Parasternal short-axis — Papillary muscle',
        modality: '2D_TTE',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  // Category 5: Valvular Heart Disease & Prosthetic / Endocarditis (4 authentic cases)
  {
    caseCode: 'ECHO-PILOT-013',
    learnerSafeTitle: 'Apical 4-Chamber Colour Flow Doppler Assessment of Right-Sided Valve Function',
    diagnosticTitle: 'Severe Tricuspid Valve Regurgitation on Apical 4-Chamber Colour Flow Doppler',
    category: 'Valvular heart disease',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient presenting with peripheral oedema and elevated jugular venous pressure. Evaluate right-sided chamber dimensions and colour flow Doppler across the tricuspid valve.',
    clips: [
      {
        wikimediaTitle:
          'File:Echocardiographic-imaging-of-tricuspid-and-pulmonary-valve-abnormalities-in-primary-ovarian-1476-7120-8-37-S4.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: 'Colour_Doppler',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-014',
    learnerSafeTitle: 'Post-Operative Transthoracic Bioprosthetic Aortic Valve Assessment',
    diagnosticTitle: 'Well-Functioning Carpentier-Edwards Standard Aortic Bioprosthesis (Size 23) Evaluation',
    category: 'Valvular heart disease',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient following surgical aortic valve replacement undergoing routine post-operative Doppler echocardiography. Assess prosthetic leaflet mobility, sewing ring stability, and colour flow.',
    clips: [
      {
        wikimediaTitle:
          'File:Early-Doppler-echocardiography-evaluation-of-Carpentier-Edwards-Standard-and-Carpentier-Edwards-1476-7120-9-37-S1.ogv',
        view: 'Parasternal long-axis (PLAX)',
        modality: 'Colour_Doppler',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-015',
    learnerSafeTitle: 'Parasternal Long-Axis Study of Subvalvular Mitral Apparatus Anatomy',
    diagnosticTitle: 'Accessory Mitral Valve Tissue with Parachute-Like Subvalvular Chordal Meshwork',
    category: 'Valvular heart disease',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient referred for evaluation of an unusual systolic murmur and subvalvular mitral echocardiographic finding. Examine the anterior and posterior mitral leaflets and chordal attachments.',
    clips: [
      {
        wikimediaTitle:
          'File:Exuberant-accessory-mitral-valve-tissue-with-possible-true-parachute-mitral-valve-a-case-report-1752-1947-6-292-S1.ogv',
        view: 'Parasternal long-axis (PLAX)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-016',
    learnerSafeTitle: 'Emergency Bedside Apical 4-Chamber Assessment in Febrile Bacteraemia',
    diagnosticTitle: 'Bedside Apical 4-Chamber Echocardiography in Right-Sided Infective Endocarditis',
    category: 'Valvular heart disease',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient presenting to the emergency department with fever, malaise, and positive blood cultures. Inspect cardiac valves and chambers for mobile echogenic masses and regurgitation.',
    clips: [
      {
        wikimediaTitle:
          'File:Emergency-department-diagnosis-of-infective-endocarditis-using-bedside-emergency-ultrasound-2036-7902-5-1-S7.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  // Category 6: Right Ventricular Dilatation / Dysfunction (2 authentic cases)
  {
    caseCode: 'ECHO-PILOT-017',
    learnerSafeTitle: 'Peak-Exercise Parasternal Short-Axis Ventricular Interdependence Study',
    diagnosticTitle: 'Exercise-Induced Marked Right Ventricular Dilatation and D-Shaped Left Ventricle in CTEPH',
    category: 'Right ventricular dilatation / dysfunction',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient with exertional dyspnoea undergoing peak-exercise parasternal short-axis echocardiography. Evaluate right ventricular cavity size and interventricular septal geometry.',
    clips: [
      {
        wikimediaTitle:
          'File:Should-right-ventricle-dilatation-during-exercise-have-clinical-implications-in-patients-with-1476-7120-5-50-S2.ogv',
        view: 'Parasternal short-axis — Papillary muscle',
        modality: 'Stress_Echo',
        possibleBurnedInOverlay: false,
      },
    ],
  },
  {
    caseCode: 'ECHO-PILOT-018',
    learnerSafeTitle: 'Apical 4-Chamber 2D Strain Assessment of Right Ventricular Systolic Function',
    diagnosticTitle: 'Subclinical Right Ventricular Systolic Dysfunction in Systemic Sclerosis on 2D Longitudinal Strain',
    category: 'Right ventricular dilatation / dysfunction',
    difficulty: 'Specialist / Board Examination',
    clinicalVignette:
      'Adult patient with systemic connective tissue disease undergoing surveillance echocardiography without overt resting pulmonary hypertension. Assess right ventricular longitudinal mechanics.',
    clips: [
      {
        wikimediaTitle:
          'File:Early-right-ventricular-systolic-dysfunction-in-patients-with-systemic-sclerosis-without-pulmonary-1476-7120-8-3-S2.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: 'Strain_2D',
        possibleBurnedInOverlay: true,
      },
    ],
  },
  // Category 7: Multi-View Case (2 views in 1 case) — Extracardiac Posterior / Pericardial-Space Mimic
  {
    caseCode: 'ECHO-PILOT-019',
    learnerSafeTitle: 'Multi-View Transthoracic Study (PLAX + A4C) of Posterior Extracardiac Structure',
    diagnosticTitle: 'Large Hiatal Hernia Mimicking a Posterior Left Atrial / Pericardial-Space Mass (Multi-View PLAX & A4C)',
    category: 'Pericardial and extracardiac structures',
    difficulty: 'Advanced',
    clinicalVignette:
      'Adult patient referred for transthoracic echocardiography demonstrating an apparent mass posterior to the left atrium on initial views. Compare parasternal long-axis and apical 4-chamber views to distinguish pericardial vs extracardiac pathology.',
    clips: [
      {
        wikimediaTitle: 'File:How-to-misuse-echo-contrast-1476-7120-7-4-S1.ogv',
        view: 'Parasternal long-axis (PLAX)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
      {
        wikimediaTitle: 'File:How-to-misuse-echo-contrast-1476-7120-7-4-S2.ogv',
        view: 'Apical 4-chamber (A4C)',
        modality: '2D_TTE',
        possibleBurnedInOverlay: false,
      },
    ],
  },
];

function stripHtml(input: string): string {
  return input.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractDoi(text: string): string | undefined {
  const match = text.match(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/);
  return match ? match[0].replace(/[.,;)]$/, '') : undefined;
}

function isPermittedOpenLicence(licenseShortName: string): boolean {
  const norm = licenseShortName.trim().toUpperCase();
  if (norm.includes('NC') || norm.includes('ND')) return false;
  return (
    norm.includes('CC BY 2.0') ||
    norm.includes('CC BY 3.0') ||
    norm.includes('CC BY 4.0') ||
    norm.includes('CC BY-SA 3.0') ||
    norm.includes('CC BY-SA 4.0') ||
    norm.includes('CC0')
  );
}

async function downloadVerifiedWikimediaFile(urlStr: string, destPath: string): Promise<void> {
  const parsed = new URL(urlStr);
  if (parsed.protocol !== 'https:' || parsed.hostname !== ALLOWED_MEDIA_HOST) {
    throw new Error(`Blocked unverified media host: ${parsed.hostname}`);
  }

  const res = await fetch(urlStr, {
    redirect: 'follow',
    headers: {
      'User-Agent': 'CardiologyMasterclassEducation/1.0 (https://cardiology-masterclass.local; educational-curation)',
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} downloading ${urlStr}`);
  }

  const finalUrl = new URL(res.url);
  if (finalUrl.protocol !== 'https:' || finalUrl.hostname !== ALLOWED_MEDIA_HOST) {
    throw new Error(`Blocked unexpected redirect host: ${finalUrl.hostname}`);
  }

  const arrBuf = await res.arrayBuffer();
  fs.writeFileSync(destPath, Buffer.from(arrBuf));
}

async function sleep(ms: number): Promise<void> {
  await new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const eligibility = assertEchoDatasetEligibleForImport('open-access-cardiology-echo-archive');
  if (!eligibility.eligible || !eligibility.dataset) {
    throw new Error(eligibility.reason || 'Dataset ineligible.');
  }

  const metaPath = '/tmp/selected_echo_metadata.json';
  if (!fs.existsSync(metaPath)) {
    throw new Error(`Missing verified metadata file: ${metaPath}`);
  }
  const rawMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as WikimediaMetadataItem[];
  const metaByTitle = new Map<string, WikimediaMetadataItem>();
  for (const m of rawMeta) {
    metaByTitle.set(m.title, m);
  }

  fs.mkdirSync(PRIVATE_ECHO_DIR, { recursive: true });
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cardio-echo-pilot-'));

  const manifestAssets: EchoAssetManifestRecord[] = [];
  const manifestCases: CardiologyEchoCaseRecord[] = [];
  const seenChecksums = new Set<string>();
  let totalConvertedBytes = 0;
  const nowIso = new Date().toISOString();

  console.log(`Starting Phase 4B pilot curation (${PILOT_CASE_PLANS.length} cases / 20 clips)...`);

  try {
    for (let cIdx = 0; cIdx < PILOT_CASE_PLANS.length; cIdx++) {
      const plan = PILOT_CASE_PLANS[cIdx];
      const caseId = `echo_case_pilot_${String(cIdx + 1).padStart(3, '0')}`;
      const caseAssets: EchoMediaAsset[] = [];
      let firstAttribution = '';
      let firstLicence = '';
      let firstLicenceUrl = '';
      let firstDoi: string | undefined;
      let firstPageUrl = '';
      const sourceRecordIds: string[] = [];

      for (let clipIdx = 0; clipIdx < plan.clips.length; clipIdx++) {
        const clip = plan.clips[clipIdx];
        const meta = metaByTitle.get(clip.wikimediaTitle);
        if (!meta) {
          throw new Error(`Metadata missing for ${clip.wikimediaTitle}`);
        }
        if (!isPermittedOpenLicence(meta.license)) {
          throw new Error(`Rejected clip with non-permitted licence: ${clip.wikimediaTitle} (${meta.license})`);
        }

        // Deterministic opaque asset ID derived from caseCode + clipIdx (zero diagnostic words!)
        const opaqueHex = crypto
          .createHash('sha256')
          .update(`cardiology-masterclass-4b:${plan.caseCode}:${clipIdx}`)
          .digest('hex')
          .slice(0, 16);
        const assetId = `echo_asset_${opaqueHex}`;
        const opaqueFilename = `${assetId}.mp4`;
        const finalMp4Path = path.join(PRIVATE_ECHO_DIR, opaqueFilename);
        const rawSourcePath = path.join(tempDir, `${assetId}_source.ogv`);

        console.log(`  [${plan.caseCode} #${clipIdx + 1}] Downloading ${meta.title} (${(meta.size / 1024).toFixed(1)} KB, ${meta.license})...`);
        await downloadVerifiedWikimediaFile(meta.url, rawSourcePath);
        await sleep(800);

        console.log(`  [${plan.caseCode} #${clipIdx + 1}] Converting to H.264 MP4 (yuv420p, +faststart) via FFmpeg...`);
        const converted = await convertEchoVideoToBrowserMp4({
          sourcePath: rawSourcePath,
          outputPath: finalMp4Path,
          crf: 24,
        });

        totalConvertedBytes += converted.fileSizeBytes;
        if (totalConvertedBytes > MAX_PILOT_BUDGET_BYTES) {
          throw new Error(
            `Pilot storage budget exceeded: ${(totalConvertedBytes / (1024 * 1024)).toFixed(2)} MB > 50 MB.`
          );
        }

        const cleanCredit = stripHtml(meta.credit || meta.artist || meta.title);
        const doi = extractDoi(cleanCredit);
        const attributionText = `${cleanCredit} — Source: ${meta.descriptionurl} — Licence: ${meta.license} (${meta.licenseUrl}). Converted from Ogg Theora (.ogv) to H.264 MP4 preserving native frame sequence.`;

        if (!firstAttribution) {
          firstAttribution = attributionText;
          firstLicence = meta.license;
          firstLicenceUrl = meta.licenseUrl;
          firstDoi = doi;
          firstPageUrl = meta.descriptionurl;
        }
        sourceRecordIds.push(meta.title);

        const mediaAsset: EchoMediaAsset = {
          assetId,
          opaqueFilename,
          neutralLabel: `Clip ${clipIdx + 1} · ${clip.view}`,
          mediaKind: 'cine_video',
          mimeType: 'video/mp4',
          mediaUrl: `/api/cardiology/echo-assets/${assetId}`,
          view: clip.view,
          modality: clip.modality,
          widthPx: converted.convertedProbe.widthPx,
          heightPx: converted.convertedProbe.heightPx,
          durationSec: converted.convertedProbe.durationSec,
          frameTimingMode: 'approximate_video_seek',
          verifiedFrameCount: converted.convertedProbe.frameCount,
          variableFrameRatePossible: converted.convertedProbe.variableFrameRatePossible,
          fileSizeBytes: converted.fileSizeBytes,
          checksumSha256: converted.convertedSha256,
          calibration: {
            verificationStatus: 'unavailable',
            regions: [],
            calibrationSource:
              'Source peer-reviewed open-access video container carries no DICOM physical pixel spacing tags; quantitative measurement tools remain locked.',
            notes:
              'Qualitative visual assessment and non-quantitative geometric marking are permitted; calibrated clinical mm/cm/m/s calculations remain disabled.',
          },
          hasBurnedInDiagnosticLabel: clip.possibleBurnedInOverlay,
          physiologicallySynchronized: false,
          ecgTimingReferenceAvailable: false,
          sourceFormat: '.ogv (Ogg Theora)',
          convertedFormat: '.mp4 (H.264 Main yuv420p +faststart)',
          codec: converted.convertedProbe.codec,
          pixelFormat: converted.convertedProbe.pixelFormat,
          nominalFps: converted.convertedProbe.nominalFps,
          sourceChecksumSha256: converted.sourceSha256,
          convertedChecksumSha256: converted.convertedSha256,
          frameMappingVerified: converted.frameMappingVerified,
          frameCountOriginal: converted.sourceProbe.frameCount,
          frameCountConverted: converted.convertedProbe.frameCount,
          hasBlankFramesDetected: converted.hasBlankFramesDetected,
          decodeErrorCount: converted.decodeErrorCount,
          estimatedBitrateKbps: converted.convertedProbe.bitrateKbps,
          manifestSchemaVersion: '1.0.0',
        };

        caseAssets.push(mediaAsset);

        manifestAssets.push({
          schemaVersion: '1.0.0',
          assetId,
          caseId,
          opaqueFilename,
          datasetId: 'open-access-cardiology-echo-archive',
          originalSourceRecordId: meta.title,
          sourceFormat: '.ogv',
          convertedFormat: '.mp4 (H.264 yuv420p +faststart)',
          mimeType: 'video/mp4',
          mediaKind: 'cine_video',
          modality: clip.modality,
          view: clip.view,
          widthPx: converted.convertedProbe.widthPx,
          heightPx: converted.convertedProbe.heightPx,
          durationSec: converted.convertedProbe.durationSec,
          frameCount: converted.convertedProbe.frameCount,
          nominalFps: converted.convertedProbe.nominalFps,
          variableFrameRatePossible: converted.convertedProbe.variableFrameRatePossible,
          fileSizeBytes: converted.fileSizeBytes,
          sourceChecksumSha256: converted.sourceSha256,
          convertedChecksumSha256: converted.convertedSha256,
          calibration: mediaAsset.calibration,
          segmentationReferenceAvailable: false,
          measurementReferenceAvailable: false,
          deIdentificationStatus: 'Pending Verification',
          licence: meta.license,
          licenceUrl: meta.licenseUrl,
          attributionText,
          storagePersistence: 'repository_backed',
          importTimestampIso: nowIso,
          technicalQcStatus:
            converted.decodeErrorCount > 0
              ? 'fail'
              : converted.hasBlankFramesDetected || clip.possibleBurnedInOverlay
                ? 'needs_manual_inspection'
                : 'pass',
          specialistValidationStatus: 'Pending Specialist Validation',
          workflowStatus: 'Technical Validation',
          published: false,
        });

        console.log(
          `    ✓ ${opaqueFilename} | ${converted.convertedProbe.widthPx}x${converted.convertedProbe.heightPx} | ${converted.convertedProbe.durationSec}s | frames ${converted.sourceProbe.frameCount}→${converted.convertedProbe.frameCount} (mapped=${converted.frameMappingVerified}) | ${(converted.fileSizeBytes / 1024).toFixed(1)} KB`
        );
      }

      const caseRecord: CardiologyEchoCaseRecord = {
        id: caseId,
        caseCode: plan.caseCode,
        diagnosticTitle: plan.diagnosticTitle,
        learnerSafeTitle: plan.learnerSafeTitle,
        category: plan.category,
        difficulty: plan.difficulty,
        modalities: Array.from(new Set(caseAssets.map((a) => a.modality))),
        viewsIncluded: Array.from(new Set(caseAssets.map((a) => a.view))),
        clinicalVignette: plan.clinicalVignette,
        mediaAssets: caseAssets,
        storagePersistence: 'repository_backed',
        originalRecordId: sourceRecordIds.join(' | '),
        annotations: [],
        linkedQuestionIds: [],
        guidelineReferenceIds: [],
        provenance: {
          originalSource: firstPageUrl,
          datasetId: 'open-access-cardiology-echo-archive',
          datasetName: eligibility.dataset.datasetName,
          datasetVersion: '2026-11-30 Pilot Curation',
          sourceDoi: firstDoi,
          sourcePageUrl: firstPageUrl,
          licence: firstLicence,
          licenceUrl: firstLicenceUrl,
          attributionText: firstAttribution,
          deIdentificationStatus: 'Pending Verification',
          specialistValidationStatus: 'Pending Specialist Validation',
        },
        specialistChecklist: {
          mediaPlaybackVerified: false,
          viewLabelsVerified: false,
          calibrationVerifiedOrMarkedUnavailable: false,
          deIdentificationVerified: false,
          licenceAttributionVerified: false,
          clinicalInterpretationVerified: false,
          guidelineAlignmentVerified: false,
          examSuitabilityConfirmed: false,
        },
        suitableForExamination: false,
        // STRICT RULE: Never auto-publish imported clinical media
        workflowStatus: 'Technical Validation',
        published: false,
        version: 1,
        approvalHistory: [
          {
            action: 'imported',
            actorEmail: 'phase4b-curated-importer@cardiology-masterclass.local',
            actorUid: 'system-phase4b-curation',
            timestampIso: nowIso,
            fromStatus: 'Imported',
            toStatus: 'Technical Validation',
            notes:
              'Imported authentic peer-reviewed open-access clinical cine loop(s) with verified CC BY / CC BY-SA licence, FFmpeg H.264 MP4 conversion, SHA-256 verification, and automated technical QC. Awaiting specialist review and de-identification sign-off prior to publication.',
          },
        ],
        createdBy: 'system-phase4b-curation',
        createdAtIso: nowIso,
        updatedAtIso: nowIso,
      };

      const qc = runEchoTechnicalQualityControl({
        caseRecord,
        existingChecksums: seenChecksums,
      });
      caseRecord.technicalQcReport = qc;
      for (const a of caseAssets) {
        if (a.convertedChecksumSha256) seenChecksums.add(a.convertedChecksumSha256);
      }

      if (!qc.passed) {
        console.warn(`  [QC WARNING] ${plan.caseCode} had QC blockers:`, qc.blockingErrors);
      }

      manifestCases.push(caseRecord);
    }

    const manifest: EchoPilotMediaManifest = {
      schemaVersion: '1.0.0',
      generatedAtIso: nowIso,
      pilotDatasetId: 'open-access-cardiology-echo-archive',
      totalCases: manifestCases.length,
      totalAssets: manifestAssets.length,
      totalCineLoops: manifestAssets.filter((a) => a.mediaKind === 'cine_video').length,
      totalStaticImages: manifestAssets.filter((a) => a.mediaKind === 'static_image').length,
      totalBytes: totalConvertedBytes,
      storageBudgetLimitBytes: MAX_PILOT_BUDGET_BYTES,
      storagePersistence: 'repository_backed',
      assets: manifestAssets,
      cases: manifestCases,
    };

    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf8');
    console.log('\n============================================================');
    console.log(`✓ Phase 4B Pilot Curation Complete!`);
    console.log(`  Cases: ${manifest.totalCases} | Cine Loops: ${manifest.totalCineLoops} | Static Images: ${manifest.totalStaticImages}`);
    console.log(`  Total Private Storage: ${(manifest.totalBytes / (1024 * 1024)).toFixed(2)} MB / 50.00 MB budget`);
    console.log(`  Manifest: ${MANIFEST_PATH}`);
    console.log('============================================================');
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('Curation failed:', err);
  process.exit(1);
});
