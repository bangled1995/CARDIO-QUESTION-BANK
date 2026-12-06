import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import {
  ECHO_DATASET_BY_ID,
  ECHO_DATASET_REGISTRY,
  assertEchoDatasetEligibleForImport,
} from '../src/data/echoDatasetRegistry';
import {
  inspectEchoIncomingFormat,
  mergeEchoCasesWithFirestoreAuthority,
  parseEchoDatasetMetadataCsv,
  runEchoTechnicalQualityControl,
  validateEchoSegmentationContourAlignment,
} from '../src/utils/echoTechnicalQc';
import {
  assertNoProtectedEchoLeakage,
  sanitizeEchoCaseForPreSubmission,
  validateEchoCaseForPublication,
} from '../src/utils/echoGovernance';
import {
  computeFileSha256,
  convertEchoVideoToBrowserMp4,
  probeEchoMediaFile,
} from '../server/echoVideoConverter';
import {
  getAdminEchoCasesCatalog,
  getLearnerEchoCaseLibrary,
  getPublicEchoModuleSummary,
  issueEchoStreamTicket,
  parseHttpByteRange,
  resolveEchoAssetForStreaming,
  verifyEchoStreamTicket,
} from '../server/echoMediaService';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation';
import type { CardiologyEchoCaseRecord, EchoPilotMediaManifest } from '../src/types/echo';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const PRIVATE_DIR = path.join(ROOT, 'server', 'private-echo-assets');
const MANIFEST_PATH = path.join(PRIVATE_DIR, 'echo_pilot_manifest.json');
const PUBLIC_DIR = path.join(ROOT, 'public');
const MAX_PILOT_BUDGET_BYTES = 50 * 1024 * 1024; // 50 MB

async function run(): Promise<void> {
  let passedChecks = 0;
  const pass = (label: string) => {
    passedChecks += 1;
    console.log(`  [PASS ${passedChecks}] ${label}`);
  };

  console.log('\n=== CARDIOLOGY MASTERCLASS — PHASE 4B VERIFICATION SUITE ===\n');

  // 1. Echo Dataset Registry & Legal Eligibility Gates
  assert.equal(ECHO_DATASET_REGISTRY.length, 8, 'Expected 8 documented echo datasets');
  const openAccess = ECHO_DATASET_BY_ID['open-access-cardiology-echo-archive'];
  assert.ok(openAccess, 'open-access-cardiology-echo-archive must exist');
  assert.equal(openAccess.verificationStatus, 'Verified and eligible');
  assert.equal(openAccess.licenceBreakdown.redistributionPermitted, true);

  const openAccessGate = assertEchoDatasetEligibleForImport('open-access-cardiology-echo-archive');
  assert.equal(openAccessGate.eligible, true);
  assert.equal(openAccessGate.dataset?.datasetId, 'open-access-cardiology-echo-archive');

  const restrictedIds = [
    'echonet-dynamic',
    'echonet-lvh',
    'camus',
    'unity-imaging',
    'mimic-iv-echo',
    'tmed-2',
    'hmc-qu',
  ];
  for (const id of restrictedIds) {
    const entry = ECHO_DATASET_BY_ID[id];
    assert.ok(entry, `Dataset ${id} must be documented`);
    assert.equal(entry.verificationStatus, 'Restricted', `${id} must be Restricted`);
    assert.equal(
      entry.licenceBreakdown.redistributionPermitted,
      false,
      `${id} must not permit redistribution`
    );
    const gate = assertEchoDatasetEligibleForImport(id);
    assert.equal(gate.eligible, false, `assertEchoDatasetEligibleForImport must block ${id}`);
    assert.ok(gate.reason && gate.reason.length > 10, `Blocking reason required for ${id}`);
  }
  const unity = ECHO_DATASET_BY_ID['unity-imaging'];
  assert.match(unity.licenceBreakdown.codeLicence, /MIT/i);
  assert.match(unity.licenceBreakdown.modelWeightsLicence || '', /CC BY 4\.0/i);
  assert.match(unity.licenceBreakdown.clinicalMediaLicence, /CC BY-NC-ND 4\.0/i);
  pass(
    'Echo Dataset Registry verifies 1 eligible dataset and strictly blocks all 7 restricted datasets (including UNITY split licences)'
  );

  // 2. Private Pilot Manifest, Disk Integrity, SHA-256 Verification, Storage Budget & Zero Public Exposure
  assert.ok(fs.existsSync(MANIFEST_PATH), 'Private pilot manifest must exist');
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8')) as EchoPilotMediaManifest;
  assert.equal(manifest.schemaVersion, '1.0.0');
  assert.equal(manifest.storagePersistence, 'repository_backed');
  assert.equal(manifest.cases.length, 19, 'Expected 19 authentic pilot echo cases');
  assert.equal(manifest.totalAssets, 20, 'Expected 20 authentic pilot echo cine loops');
  assert.equal(manifest.totalCineLoops, 20);
  assert.equal(manifest.totalStaticImages, 0);
  assert.ok(
    manifest.totalBytes > 0 && manifest.totalBytes <= MAX_PILOT_BUDGET_BYTES,
    `Pilot storage (${manifest.totalBytes}) must stay within 50 MB budget`
  );

  const publicFiles = fs.existsSync(PUBLIC_DIR) ? fs.readdirSync(PUBLIC_DIR) : [];
  for (const fname of publicFiles) {
    assert.ok(
      !fname.toLowerCase().includes('echo_asset_') && !fname.endsWith('.mp4'),
      `Clinical echo media must NEVER be placed in public/: found ${fname}`
    );
  }

  let measuredBytes = 0;
  let totalAssetsVerified = 0;
  for (const c of manifest.cases) {
    assert.equal(c.published, false, `Pilot case ${c.id} must NOT be auto-published`);
    assert.equal(
      c.workflowStatus,
      'Technical Validation',
      `Pilot case ${c.id} must be in Technical Validation`
    );
    assert.equal(c.provenance.specialistValidationStatus, 'Pending Specialist Validation');
    assert.equal(
      c.provenance.deIdentificationStatus,
      'Pending Verification',
      'Automated import must require human specialist visual inspection before marking Verified De-Identified'
    );
    assert.match(c.provenance.licence, /^CC BY(-SA)? (2\.0|3\.0|4\.0)/);
    assert.ok(c.provenance.attributionText.length >= 20, `Attribution required for ${c.id}`);
    assert.ok(
      c.provenance.attributionText.length <= 800,
      `Attribution must fit firestore.rules bound for ${c.id}`
    );
    assert.equal(c.storagePersistence, 'repository_backed');

    // Verify publication gate blocks unpublished pilot cases until specialist validates
    const pubCheck = validateEchoCaseForPublication(c);
    assert.equal(
      pubCheck.canPublish,
      false,
      `Unvalidated pilot case ${c.id} must be blocked from publication`
    );

    for (const asset of c.mediaAssets) {
      totalAssetsVerified += 1;
      assert.equal(asset.mediaKind, 'cine_video');
      assert.equal(asset.mimeType, 'video/mp4');
      assert.ok(asset.opaqueFilename, `Asset ${asset.assetId} must have opaqueFilename`);
      const diskPath = path.join(PRIVATE_DIR, path.basename(asset.opaqueFilename));
      assert.ok(fs.existsSync(diskPath), `Private asset missing on disk: ${diskPath}`);
      const stat = fs.statSync(diskPath);
      measuredBytes += stat.size;
      assert.equal(stat.size, asset.fileSizeBytes, `Byte size mismatch for ${asset.assetId}`);
      assert.match(asset.sourceChecksumSha256 || '', /^[a-f0-9]{64}$/);
      assert.match(asset.convertedChecksumSha256 || '', /^[a-f0-9]{64}$/);
      const liveSha = computeFileSha256(diskPath);
      assert.equal(liveSha, asset.convertedChecksumSha256, `SHA-256 mismatch on disk for ${asset.assetId}`);
      assert.equal(asset.frameMappingVerified, true, `Frame mapping must be verified for ${asset.assetId}`);
      assert.equal(
        asset.calibration.verificationStatus,
        'unavailable',
        `Uncalibrated pilot media must never fabricate calibration (${asset.assetId})`
      );
    }
  }
  assert.equal(totalAssetsVerified, 20);
  assert.equal(measuredBytes, manifest.totalBytes);
  pass(
    `All 19 pilot cases & 20 private H.264 MP4 cine loops (${(measuredBytes / (1024 * 1024)).toFixed(2)} MB <= 50 MB) verified on disk with exact SHA-256 checksums, zero public/ exposure, and zero auto-publishing`
  );

  // 3. Real FFmpeg AVI -> H.264 MP4 Conversion Verification
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cardio-echo-4b-test-'));
  try {
    const sampleAvi = path.join(tmpDir, 'synthetic_test.avi');
    const convertedMp4 = path.join(tmpDir, 'converted_test.mp4');
    await execFileAsync('ffmpeg', [
      '-y',
      '-f',
      'lavfi',
      '-i',
      'testsrc=duration=0.5:size=160x120:rate=20',
      '-c:v',
      'mpeg4',
      '-q:v',
      '5',
      sampleAvi,
    ]);
    const convResult = await convertEchoVideoToBrowserMp4({
      sourcePath: sampleAvi,
      outputPath: convertedMp4,
    });
    assert.equal(convResult.sourceProbe.widthPx, 160);
    assert.equal(convResult.sourceProbe.heightPx, 120);
    assert.equal(convResult.convertedProbe.codec, 'h264');
    assert.equal(convResult.convertedProbe.pixelFormat, 'yuv420p');
    assert.equal(convResult.convertedProbe.widthPx, 160);
    assert.equal(convResult.convertedProbe.heightPx, 120);
    assert.equal(convResult.frameMappingVerified, true);
    assert.equal(convResult.decodeErrorCount, 0);
    assert.match(convResult.sourceSha256, /^[a-f0-9]{64}$/);
    assert.match(convResult.convertedSha256, /^[a-f0-9]{64}$/);
    assert.notEqual(convResult.sourceSha256, convResult.convertedSha256);
    const reProbe = await probeEchoMediaFile(convertedMp4);
    assert.equal(reProbe.codec, 'h264');
    pass(
      'FFmpeg server-side AVI -> H.264 MP4 conversion verified (exact dimensions, 1:1 frame mapping, yuv420p, 0 decode errors, dual SHA-256)'
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  // 4. Unsupported Clinical Format Safe Rejection
  for (const filename of ['study01.dcm', 'patient_2ch.mhd', 'patient_2ch.raw', 'lv_mask.nii', 'lv_mask.nii.gz']) {
    const check = inspectEchoIncomingFormat(filename);
    assert.equal(check.supportedDirectly, false, `${filename} must not be supported directly`);
    assert.equal(check.requiresServerConversion, false, `${filename} must not silently transcode`);
    assert.ok(
      check.conversionInstructions && check.conversionInstructions.length > 20,
      `Conversion guidance required for ${filename}`
    );
  }
  assert.equal(inspectEchoIncomingFormat('clip.avi').requiresServerConversion, true);
  assert.equal(inspectEchoIncomingFormat('clip.ogv').requiresServerConversion, true);
  assert.equal(inspectEchoIncomingFormat('clip.mp4').supportedDirectly, true);
  assert.equal(inspectEchoIncomingFormat('frame.png').supportedDirectly, true);
  pass(
    'Unsupported formats (.dcm, .mhd, .raw, .nii, .nii.gz) safely rejected with explicit offline conversion guidance'
  );

  // 5. Automated Technical QC (Strictly Distinct from Specialist Validation) & Duplicate SHA-256 Detection
  const firstCase = manifest.cases[0];
  const qcClean = runEchoTechnicalQualityControl({
    caseRecord: firstCase,
    existingChecksums: new Set<string>(),
  });
  assert.equal(
    qcClean.isSpecialistClinicalValidation,
    false,
    'Technical QC must NEVER be specialist clinical validation'
  );
  assert.equal(qcClean.passed, true, 'Pilot case should pass technical QC');
  assert.ok(
    qcClean.warnings.length > 0,
    'Uncalibrated pilot clip should emit explicit calibration/VFR warning'
  );

  const existingHashes = new Set<string>([firstCase.mediaAssets[0].convertedChecksumSha256!]);
  const qcDuplicate = runEchoTechnicalQualityControl({
    caseRecord: firstCase,
    existingChecksums: existingHashes,
  });
  assert.equal(qcDuplicate.passed, false, 'Duplicate SHA-256 must fail Technical QC');
  assert.ok(
    qcDuplicate.checks.some(
      (ch) => ch.code.startsWith('DUPLICATE_') && ch.status === 'fail'
    )
  );
  pass(
    'Automated Technical QC separates technical checks from specialist validation and catches duplicate SHA-256 checksums'
  );

  // 6. Dataset CSV Metadata Importer (EchoNet-Dynamic, EchoNet-LVH)
  const echoNetDynamicCsv = [
    'FileName,EF,ESV,EDV,FrameHeight,FrameWidth,FPS,NumberOfFrames,Split',
    '0X100009310A3BD7FC,78.498,14.88,69.21,112,112,50,174,VAL',
  ].join('\n');
  const dynParsed = parseEchoDatasetMetadataCsv(echoNetDynamicCsv, 'EchoNet-Dynamic (Owner Upload)');
  assert.equal(dynParsed.detectedSchema, 'echonet_dynamic');
  assert.equal(dynParsed.rows.length, 1);
  assert.equal(dynParsed.rows[0].sourceRecordId, '0X100009310A3BD7FC');
  assert.equal(dynParsed.rows[0].datasetReferenceMeasurements.lvefPercent, 78.498);
  assert.equal(dynParsed.rows[0].datasetReferenceMeasurements.edvMl, 69.21);
  assert.equal(dynParsed.rows[0].datasetReferenceMeasurements.esvMl, 14.88);
  assert.equal(
    dynParsed.rows[0].datasetReferenceMeasurements.measurementOrigin,
    'dataset_supplied_reference'
  );

  const echoNetLvhCsv = [
    'HashedFileName,Calc,CalcValue,Frame,X1,X2,Y1,Y2,Frames,FPS,Width,Height',
    '0XABC123,IVSd,1.42,12,200,240,150,180,90,30,636,422',
    '0XABC123,LVIDd,4.65,12,240,340,180,250,90,30,636,422',
    '0XABC123,LVPWd,1.35,12,340,380,250,280,90,30,636,422',
  ].join('\n');
  const lvhParsed = parseEchoDatasetMetadataCsv(echoNetLvhCsv, 'EchoNet-LVH (Owner Upload)');
  assert.equal(lvhParsed.detectedSchema, 'echonet_lvh');
  assert.equal(lvhParsed.rows.length, 1);
  assert.equal(lvhParsed.rows[0].datasetReferenceMeasurements.ivsdMm, 14.2);
  assert.equal(lvhParsed.rows[0].datasetReferenceMeasurements.lviddMm, 46.5);
  assert.equal(lvhParsed.rows[0].datasetReferenceMeasurements.lvpwdMm, 13.5);
  pass(
    'CSV metadata importer parses EchoNet-Dynamic FileList.csv & EchoNet-LVH MeasurementsList.csv without fabricating pixel calibration'
  );

  // 7. Segmentation Contour Alignment Validation
  const sampleAsset = firstCase.mediaAssets[0];
  const validContourCheck = validateEchoSegmentationContourAlignment(
    {
      id: 'seg-1',
      assetId: sampleAsset.assetId,
      view: sampleAsset.view,
      phase: 'end_diastole',
      frameIndex: 0,
      structure: 'lv_endocardium',
      expectedWidthPx: sampleAsset.widthPx,
      expectedHeightPx: sampleAsset.heightPx,
      points: [
        { x: 10, y: 10 },
        { x: 50, y: 10 },
        { x: 50, y: 50 },
        { x: 10, y: 50 },
      ],
      provenance: 'dataset_ground_truth',
      sourceLabel: 'Verified Validation Test',
      revealsAnswer: true,
    },
    sampleAsset
  );
  assert.equal(validContourCheck.valid, true);

  const badDimensionCheck = validateEchoSegmentationContourAlignment(
    {
      id: 'seg-bad',
      assetId: sampleAsset.assetId,
      view: sampleAsset.view,
      phase: 'end_systole',
      frameIndex: 0,
      structure: 'lv_endocardium',
      expectedWidthPx: sampleAsset.widthPx + 100,
      expectedHeightPx: sampleAsset.heightPx,
      points: [
        { x: 10, y: 10 },
        { x: sampleAsset.widthPx + 50, y: 10 },
        { x: 20, y: 20 },
      ],
      provenance: 'automated_segmentation_unverified',
      sourceLabel: 'Mismatch Test',
      revealsAnswer: true,
    },
    sampleAsset
  );
  assert.equal(badDimensionCheck.valid, false);
  assert.ok(badDimensionCheck.errors.length >= 2);
  pass(
    'Segmentation contour alignment validator verifies frame/dimension/view/bounds and rejects misaligned overlays'
  );

  // 8. Protected Clinical Metadata & Pre-Submission Zero-Leak Verification Across ALL 19 Curated Cases
  for (const c of manifest.cases) {
    const sanitized = sanitizeEchoCaseForPreSubmission({
      ...c,
      datasetReferenceMeasurements: {
        measurementOrigin: 'dataset_supplied_reference',
        sourceProvenance: 'Test Reference',
        lvefPercent: 28,
        edvMl: 210,
        esvMl: 151,
      },
      segmentationContours: [
        {
          id: 'seg-hidden',
          assetId: c.mediaAssets[0].assetId,
          view: c.mediaAssets[0].view,
          phase: 'end_diastole',
          frameIndex: 0,
          structure: 'lv_endocardium',
          expectedWidthPx: c.mediaAssets[0].widthPx,
          expectedHeightPx: c.mediaAssets[0].heightPx,
          points: [
            { x: 5, y: 5 },
            { x: 20, y: 5 },
            { x: 20, y: 20 },
          ],
          provenance: 'dataset_ground_truth',
          sourceLabel: 'Test',
          revealsAnswer: true,
        },
      ],
    });
    assertNoProtectedEchoLeakage(sanitized as unknown as Record<string, unknown>);
    assert.equal('diagnosticTitle' in sanitized, false);
    assert.equal('originalRecordId' in sanitized, false);
    assert.equal('datasetReferenceMeasurements' in sanitized, false);
    assert.equal('segmentationContours' in sanitized, false);
    assert.equal('technicalQcReport' in sanitized, false);
  }
  const learnerLib = getLearnerEchoCaseLibrary({ isAdmin: false, includeUnpublished: false });
  assert.equal(learnerLib.cases.length, 0, 'Zero unpublished cases may appear in learner listing');
  const adminCatalog = getAdminEchoCasesCatalog();
  assert.equal(adminCatalog.cases.length, 19, 'All 19 pilot cases must be visible in admin catalog');
  pass(
    'Pre-submission sanitizer strips all protected diagnostic/reference/contour/QC fields across all 19 curated cases (0 learner leakage)'
  );

  // 9. Short-Lived HMAC-SHA256 Streaming Ticket Security (Zero Long-Lived Tokens in URLs)
  const testAssetId = firstCase.mediaAssets[0].assetId;
  assert.throws(
    () => issueEchoStreamTicket({ assetId: testAssetId, isAdmin: false }),
    /unpublished|published/i,
    'Learners must not receive streaming tickets for unpublished echo assets'
  );
  const adminTicket = issueEchoStreamTicket({ assetId: testAssetId, isAdmin: true, ttlSeconds: 60 });
  assert.ok(adminTicket.ticket.includes('.'), 'Ticket must carry signed payload');
  assert.ok(!adminTicket.ticket.includes('Bearer'), 'Ticket must not contain Bearer prefix');
  assert.equal(
    adminTicket.ticket.split('.').length,
    5,
    'Ticket must use 5-field HMAC format (assetId.exp.role.nonce.sig), not a Firebase JWT'
  );
  assert.equal(verifyEchoStreamTicket(adminTicket.ticket, testAssetId).valid, true);
  assert.equal(verifyEchoStreamTicket(adminTicket.ticket, 'wrong_asset_id').valid, false);
  assert.equal(verifyEchoStreamTicket(`${adminTicket.ticket}tampered`, testAssetId).valid, false);
  // Test expired ticket explicitly by forging past expiry timestamp
  const expiredParts = adminTicket.ticket.split('.');
  expiredParts[1] = String(Math.floor(Date.now() / 1000) - 60);
  assert.equal(verifyEchoStreamTicket(expiredParts.join('.'), testAssetId).valid, false);
  pass(
    'Short-lived single-asset HMAC-SHA256 streaming tickets enforce authorization, asset binding, tamper resistance, and expiry'
  );

  // 10. Private Asset Streaming Authorization & HTTP Byte-Range Parser
  assert.throws(
    () => resolveEchoAssetForStreaming(testAssetId, { isAdmin: false }),
    /unpublished/i,
    'Non-admin streaming of unpublished asset must fail with 403'
  );
  const resolved = resolveEchoAssetForStreaming(testAssetId, { isAdmin: true });
  assert.ok(fs.existsSync(resolved.filePath));
  assert.equal(resolved.mimeType, 'video/mp4');
  assert.deepEqual(parseHttpByteRange('bytes=0-1023', 10000), {
    start: 0,
    end: 1023,
    chunkSize: 1024,
  });
  assert.deepEqual(parseHttpByteRange('bytes=500-', 1000), {
    start: 500,
    end: 999,
    chunkSize: 500,
  });
  assert.deepEqual(parseHttpByteRange('bytes=-200', 1000), {
    start: 800,
    end: 999,
    chunkSize: 200,
  });
  assert.equal(parseHttpByteRange('bytes=20000-30000', 1000), 'invalid');
  assert.equal(parseHttpByteRange(undefined, 1000), null);
  pass('Private asset streaming resolver & HTTP 206/416 Byte-Range parser verified');

  // 11. Firestore Publication & Withdrawal Authority Override
  const simulatedPublishedLocal: CardiologyEchoCaseRecord = {
    ...firstCase,
    workflowStatus: 'Published',
    published: true,
    version: 2,
  };
  const firestoreWithdrawn: CardiologyEchoCaseRecord = {
    ...firstCase,
    workflowStatus: 'Withdrawn',
    published: false,
    version: 3,
    reviewNotes: 'Withdrawn by specialist reviewer',
  };
  const merged = mergeEchoCasesWithFirestoreAuthority(
    [simulatedPublishedLocal],
    [firestoreWithdrawn]
  );
  assert.equal(merged.length, 1);
  assert.equal(merged[0].workflowStatus, 'Withdrawn');
  assert.equal(merged[0].published, false, 'Firestore Withdrawn status MUST override local manifest');

  const firestoreRejected: CardiologyEchoCaseRecord = {
    ...firstCase,
    workflowStatus: 'Rejected',
    published: false,
    version: 4,
  };
  const mergedRejected = mergeEchoCasesWithFirestoreAuthority(
    [simulatedPublishedLocal],
    [firestoreRejected]
  );
  assert.equal(mergedRejected[0].workflowStatus, 'Rejected');
  assert.equal(
    mergedRejected[0].published,
    false,
    'Firestore Rejected status MUST override local manifest'
  );
  pass(
    'Firestore publication/withdrawal authority strictly overrides local repository manifest (withdrawn/rejected cases never resurrect)'
  );

  // 12. Cardiology Isolation & Media Summary Check
  assert.equal(
    CARDIOLOGY_FIRESTORE_DATABASE_ID,
    'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
  );
  assert.ok(
    Object.values(CARDIOLOGY_STORAGE_KEYS).every((k) => k.startsWith('cm_')),
    'All browser storage keys must remain under cm_* namespace'
  );
  assert.equal(CARDIOLOGY_COLLECTIONS.echoCases, 'cardio_echo_cases');
  assert.equal(CARDIOLOGY_COLLECTIONS.echoLearnerCases, 'cardio_echo_learner_cases');

  const summary = getPublicEchoModuleSummary();
  assert.equal(summary.echoPhase, '4B');
  assert.equal(summary.authenticCasesCount, 19);
  assert.equal(summary.authenticRecordingsCount, 20);
  assert.equal(summary.publishedCasesCount, 0);
  assert.ok(summary.pilotStorageBytes <= MAX_PILOT_BUDGET_BYTES);
  pass(
    'Cardiology isolation (dedicated DB, cardio_* collections, cm_* storage) & Phase 4B public module summary verified'
  );

  console.log(`\n✅ PHASE 4B VERIFICATION PASSED (${passedChecks}/${passedChecks} checks).\n`);
}

run().catch((err) => {
  console.error('\n❌ PHASE 4B VERIFICATION FAILED:', err);
  process.exit(1);
});
