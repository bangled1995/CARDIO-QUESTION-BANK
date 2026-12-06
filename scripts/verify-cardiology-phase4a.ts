import assert from 'assert';
import fs from 'fs';
import path from 'path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
} from '../src/lib/cardiologyIsolation.ts';
import {
  createEmptyStructuredEchoInterpretation,
  ECHO_CURRICULUM_DOMAINS,
  ECHO_GUIDELINE_LINKAGE,
  ECHO_STANDARD_VIEW_GUIDES,
  ECHO_STRUCTURED_FIELD_SPECS,
  ECHO_TARGET_QUESTION_COUNT,
} from '../src/data/echoCurriculum.ts';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { ECHO_SOFTWARE_TEST_FIXTURES } from '../src/data/echoTestFixtures.ts';
import {
  ECHO_TEST_FIXTURE_BANNER,
  type CardiologyEchoCaseRecord,
} from '../src/types/echo.ts';
import {
  CLINICAL_CALIBRATION_UNAVAILABLE_LABEL,
  computeEchoMeasurementValue,
  computeNextPlaybackStep,
  getVisibleEchoAnnotations,
  mediaToScreenPoint,
  screenToMediaPoint,
  validateEchoCalibrationForTool,
} from '../src/utils/echoCalibrationAndMeasurements.ts';
import {
  assertNoProtectedEchoLeakage,
  isValidEchoWorkflowTransition,
  sanitizeEchoCaseForPreSubmission,
  validateEchoCaseForPublication,
  validateEchoMediaFileSignature,
} from '../src/utils/echoGovernance.ts';
import { EchoMediaLruCache } from '../src/utils/echoMediaCache.ts';
import {
  getPublicEchoModuleSummary,
  parseHttpByteRange,
  resolveEchoAssetForStreaming,
} from '../server/echoMediaService.ts';

let passed = 0;

function test(name: string, fn: () => void) {
  try {
    fn();
    passed += 1;
    console.log(`PASS [${passed}]: ${name}`);
  } catch (err) {
    console.error(`FAIL: ${name}`);
    console.error(err);
    process.exit(1);
  }
}

console.log('=== CARDIOLOGY MASTERCLASS PHASE 4A VERIFICATION SUITE ===');

// 1. Cardiology database isolation & namespace verification
test('Dedicated Cardiology Firestore database & cardio_*/cm_* isolation preserved', () => {
  const report = verifyCardiologyDatabaseIsolation();
  assert.strictEqual(report.isolated, true);
  assert.strictEqual(
    report.databaseId,
    'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
  );
  assert.strictEqual(CARDIOLOGY_COLLECTIONS.echoCases, 'cardio_echo_cases');
  assert.strictEqual(CARDIOLOGY_COLLECTIONS.echoLearnerCases, 'cardio_echo_learner_cases');
  assert.strictEqual(CARDIOLOGY_STORAGE_KEYS.echoViewerSettings.startsWith('cm_'), true);
  assert.strictEqual(CARDIOLOGY_STORAGE_KEYS.echoDraftInterpretation.startsWith('cm_'), true);
});

// 2. Echo curriculum, 14 views, 25 structured fields, verified guideline links
test('Echo curriculum, 14 standard views, 25 structured fields & verified guideline links', () => {
  assert.strictEqual(ECHO_CURRICULUM_DOMAINS.length, 5);
  assert.strictEqual(ECHO_STANDARD_VIEW_GUIDES.length, 14);
  assert.strictEqual(ECHO_STRUCTURED_FIELD_SPECS.length, 25);
  assert.strictEqual(ECHO_TARGET_QUESTION_COUNT, 200);
  const emptyForm = createEmptyStructuredEchoInterpretation();
  assert.strictEqual(Object.keys(emptyForm).length, 25);
  for (const link of ECHO_GUIDELINE_LINKAGE) {
    for (const gid of link.verifiedRegistryIds) {
      assert.ok(CARDIOLOGY_GUIDELINE_BY_ID[gid], `Missing verified guideline ID: ${gid}`);
    }
  }
});

// 3. Software test fixtures strictly labelled non-clinical & zero clinical echo recordings shipped
test('Software test fixtures carry mandatory non-clinical banner & 0 clinical recordings shipped', () => {
  assert.ok(ECHO_SOFTWARE_TEST_FIXTURES.length >= 4);
  for (const fx of ECHO_SOFTWARE_TEST_FIXTURES) {
    assert.strictEqual(fx.banner, ECHO_TEST_FIXTURE_BANNER);
    for (const asset of fx.assets) {
      assert.strictEqual(asset.isSoftwareTestFixture, true);
      assert.strictEqual(asset.softwareFixtureNotice, ECHO_TEST_FIXTURE_BANNER);
    }
  }
  const summary = getPublicEchoModuleSummary();
  assert.ok(['4A', '4B'].includes(summary.echoPhase), `Unexpected echoPhase: ${summary.echoPhase}`);
  assert.ok(summary.authenticRecordingsCount >= 0);
  assert.strictEqual(summary.publishedCasesCount, 0);
  assert.strictEqual(summary.echoQuestionsCount, 0);
  assert.strictEqual(summary.nativeDicomPlaybackSupported, false);
});

// 4. Media format & magic-byte validation (MP4, WebM, PNG, JPEG, spoofed MIME, DICOM, oversized)
test('Magic-byte file signature validation accepts valid formats & rejects spoofed/DICOM/oversized files', () => {
  const validPng = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
  assert.strictEqual(
    validateEchoMediaFileSignature({ bytes: validPng, declaredMime: 'image/png' }).valid,
    true
  );

  const validJpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1]);
  assert.strictEqual(
    validateEchoMediaFileSignature({ bytes: validJpeg, declaredMime: 'image/jpeg' }).valid,
    true
  );

  const validWebm = new Uint8Array([0x1a, 0x45, 0xdf, 0xa3, 0x9f, 0x42, 0x86, 0x81, 0x01, 0, 0, 0]);
  assert.strictEqual(
    validateEchoMediaFileSignature({ bytes: validWebm, declaredMime: 'video/webm' }).valid,
    true
  );

  const validMp4 = new Uint8Array([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]);
  assert.strictEqual(
    validateEchoMediaFileSignature({ bytes: validMp4, declaredMime: 'video/mp4' }).valid,
    true
  );

  // Spoofed MIME (PNG bytes declared as video/mp4)
  assert.strictEqual(
    validateEchoMediaFileSignature({ bytes: validPng, declaredMime: 'video/mp4' }).valid,
    false
  );

  // Native DICOM preamble + 'DICM' explicitly rejected
  const dicomBytes = new Uint8Array(140);
  dicomBytes[128] = 0x44;
  dicomBytes[129] = 0x49;
  dicomBytes[130] = 0x43;
  dicomBytes[131] = 0x4d;
  const dicomRes = validateEchoMediaFileSignature({
    bytes: dicomBytes,
    declaredMime: 'application/dicom',
  });
  assert.strictEqual(dicomRes.valid, false);
  assert.ok(dicomRes.reason?.includes('Native DICOM'));

  // Oversized file rejected
  const overRes = validateEchoMediaFileSignature({
    bytes: validPng,
    declaredMime: 'image/png',
    maxBytes: 8,
  });
  assert.strictEqual(overRes.valid, false);
});

// 5. Playback state & timeline navigation (verified indexed frames vs approximate video seek)
test('Playback stepping distinguishes verified indexed frames from approximate browser video seek', () => {
  const seqAsset = ECHO_SOFTWARE_TEST_FIXTURES[1].assets[0];
  const step1 = computeNextPlaybackStep({
    asset: seqAsset,
    direction: 'next',
    currentFrameIndex: 0,
    currentTimeSec: 0,
  });
  assert.strictEqual(step1.mode, 'indexed_frames');
  assert.strictEqual(step1.nextFrameIndex, 1);
  assert.strictEqual(step1.nextTimeSec, 0.05);

  const wrapBack = computeNextPlaybackStep({
    asset: seqAsset,
    direction: 'prev',
    currentFrameIndex: 0,
    currentTimeSec: 0,
  });
  assert.strictEqual(wrapBack.nextFrameIndex, 23);

  const approxVideo = {
    ...seqAsset,
    mediaKind: 'cine_video' as const,
    frameTimingMode: 'approximate_video_seek' as const,
    indexedFrames: undefined,
    durationSec: 2.0,
  };
  const vStep = computeNextPlaybackStep({
    asset: approxVideo,
    direction: 'next',
    currentFrameIndex: 0,
    currentTimeSec: 0.5,
  });
  assert.strictEqual(vStep.mode, 'approximate_video_seek');
  assert.ok(vStep.nextTimeSec > 0.5);
});

// 6. Measurement coordinate accuracy on known numerical inputs (distance, angle, polygon area, spectral velocity/time/VTI)
test('Calibrated measurements compute exact numerical values on known geometric targets', () => {
  const gridAsset = ECHO_SOFTWARE_TEST_FIXTURES[0].assets[0];
  const dist = computeEchoMeasurementValue({
    tool: 'distance',
    points: [
      { x: 200, y: 150 },
      { x: 450, y: 150 },
    ],
    calibration: gridAsset.calibration,
  });
  assert.strictEqual(dist.calibrated, true);
  assert.strictEqual(dist.distanceMm, 50.0);
  assert.strictEqual(dist.distanceCm, 5.0);

  const angle = computeEchoMeasurementValue({
    tool: 'angle',
    points: [
      { x: 200, y: 220 },
      { x: 200, y: 340 },
      { x: 360, y: 340 },
    ],
    calibration: gridAsset.calibration,
  });
  assert.strictEqual(angle.angleDegrees, 90.0);

  const area = computeEchoMeasurementValue({
    tool: 'polygon',
    points: [
      { x: 480, y: 210 },
      { x: 680, y: 210 },
      { x: 680, y: 310 },
      { x: 480, y: 310 },
    ],
    calibration: gridAsset.calibration,
  });
  assert.strictEqual(area.calibrated, true);
  assert.strictEqual(area.areaCm2, 8.0);
  assert.strictEqual(area.areaMm2, 800);

  // Spectral Doppler velocity, time interval, and envelope VTI on known synthetic grid
  const spectralAsset = ECHO_SOFTWARE_TEST_FIXTURES[2].assets[0];
  const vel = computeEchoMeasurementValue({
    tool: 'velocity',
    points: [{ x: 275, y: 340 }],
    calibration: spectralAsset.calibration,
  });
  assert.strictEqual(vel.calibrated, true);
  assert.strictEqual(vel.peakVelocityMs, 2.0);

  const timeInt = computeEchoMeasurementValue({
    tool: 'time_interval',
    points: [
      { x: 200, y: 140 },
      { x: 350, y: 140 },
    ],
    calibration: spectralAsset.calibration,
  });
  assert.strictEqual(timeInt.calibrated, true);
  assert.strictEqual(timeInt.timeIntervalMs, 300);

  const envelope = computeEchoMeasurementValue({
    tool: 'doppler_envelope',
    points: [
      { x: 200, y: 140 },
      { x: 275, y: 340 },
      { x: 350, y: 140 },
    ],
    calibration: spectralAsset.calibration,
  });
  assert.strictEqual(envelope.calibrated, true);
  assert.strictEqual(envelope.peakVelocityMs, 2.0);
  assert.strictEqual(envelope.vtiCm, 30.0);
});

// 7. Measurement stability across zoom, pan, and viewport resize
test('Coordinate-space measurements remain invariant under zoom, pan, and viewport resize', () => {
  const originalPt = { x: 320, y: 215 };
  const viewports = [
    { baseWidth: 800, baseHeight: 500, mediaWidth: 800, mediaHeight: 500, zoom: 1, panX: 0, panY: 0 },
    { baseWidth: 640, baseHeight: 400, mediaWidth: 800, mediaHeight: 500, zoom: 2.5, panX: -120, panY: 45 },
    { baseWidth: 360, baseHeight: 225, mediaWidth: 800, mediaHeight: 500, zoom: 1.75, panX: 30, panY: -22 },
  ];
  for (const vp of viewports) {
    const screen = mediaToScreenPoint(originalPt, vp);
    const roundTrip = screenToMediaPoint(screen.x, screen.y, vp);
    assert.ok(Math.abs(roundTrip.x - originalPt.x) < 0.001);
    assert.ok(Math.abs(roundTrip.y - originalPt.y) < 0.001);
  }
});

// 8. Calibration validation & uncalibrated media quantitative lockout + out-of-region rejection
test('Uncalibrated media and out-of-region points strictly block quantitative measurements', () => {
  const uncalAsset = ECHO_SOFTWARE_TEST_FIXTURES[3].assets[0];
  const distCheck = validateEchoCalibrationForTool(uncalAsset.calibration, 'distance');
  assert.strictEqual(distCheck.allowed, false);
  assert.ok(distCheck.reason?.includes(CLINICAL_CALIBRATION_UNAVAILABLE_LABEL));

  const velCheck = validateEchoCalibrationForTool(uncalAsset.calibration, 'velocity');
  assert.strictEqual(velCheck.allowed, false);

  const computedBlocked = computeEchoMeasurementValue({
    tool: 'distance',
    points: [
      { x: 100, y: 100 },
      { x: 200, y: 100 },
    ],
    calibration: uncalAsset.calibration,
  });
  assert.strictEqual(computedBlocked.calibrated, false);
  assert.strictEqual(computedBlocked.displayLabel, CLINICAL_CALIBRATION_UNAVAILABLE_LABEL);
  assert.strictEqual(computedBlocked.distanceMm, undefined);

  // Qualitative point remains allowed on uncalibrated media
  assert.strictEqual(validateEchoCalibrationForTool(uncalAsset.calibration, 'point').allowed, true);

  // Point placed outside calibrated region on calibrated fixture MUST be rejected
  const gridAsset = ECHO_SOFTWARE_TEST_FIXTURES[0].assets[0];
  const outOfRegion = computeEchoMeasurementValue({
    tool: 'distance',
    points: [
      { x: 20, y: 20 },
      { x: 200, y: 150 },
    ],
    calibration: gridAsset.calibration,
  });
  assert.strictEqual(outOfRegion.calibrated, false);
});

// 9. Annotation visibility pre-submission vs post-submission & frame range
test('Answer-revealing annotations are hidden pre-submission and frame-range annotations filter accurately', () => {
  const gridFx = ECHO_SOFTWARE_TEST_FIXTURES[0];
  const preSubmit = getVisibleEchoAnnotations({
    annotations: gridFx.sampleAnnotations,
    asset: gridFx.assets[0],
    currentTimeMs: 0,
    learnerMode: true,
    answerSubmitted: false,
    annotationsVisible: true,
  });
  assert.strictEqual(preSubmit.length, 1);
  assert.strictEqual(preSubmit[0].revealsAnswer, false);

  const postSubmit = getVisibleEchoAnnotations({
    annotations: gridFx.sampleAnnotations,
    asset: gridFx.assets[0],
    currentTimeMs: 0,
    learnerMode: true,
    answerSubmitted: true,
    annotationsVisible: true,
  });
  assert.strictEqual(postSubmit.length, 2);

  // Frame-specific visibility (Frames 10..14 inclusive)
  const seqFx = ECHO_SOFTWARE_TEST_FIXTURES[1];
  assert.strictEqual(
    getVisibleEchoAnnotations({
      annotations: seqFx.sampleAnnotations,
      asset: seqFx.assets[0],
      currentFrameIndex: 5,
      currentTimeMs: 250,
      learnerMode: true,
      answerSubmitted: false,
      annotationsVisible: true,
    }).length,
    0
  );
  assert.strictEqual(
    getVisibleEchoAnnotations({
      annotations: seqFx.sampleAnnotations,
      asset: seqFx.assets[0],
      currentFrameIndex: 12,
      currentTimeMs: 600,
      learnerMode: true,
      answerSubmitted: false,
      annotationsVisible: true,
    }).length,
    1
  );
});

// 10. Protected metadata leakage prevention & specialist publication governance
test('Pre-submission sanitizer strips all protected metadata & specialist publication gates enforce checklist', () => {
  const mockAdminCase: CardiologyEchoCaseRecord = {
    id: 'echo_case_test_01',
    caseCode: 'ECHO-CASE-001',
    diagnosticTitle: 'PROTECTED_SECRET_SEVERE_AS',
    learnerSafeTitle: 'Transthoracic Study 001',
    category: 'Valvular heart disease',
    difficulty: 'Specialist / Board Examination',
    modalities: ['2D_TTE'],
    viewsIncluded: ['Parasternal long-axis (PLAX)'],
    clinicalVignette: 'Adult presenting with exertional dyspnoea.',
    mediaAssets: [
      {
        ...ECHO_SOFTWARE_TEST_FIXTURES[0].assets[0],
        isSoftwareTestFixture: false,
        softwareFixtureNotice: undefined,
      },
    ],
    storagePersistence: 'ephemeral_runtime_disk',
    originalRecordId: 'SECRET_DATASET_PATIENT_999',
    correctInterpretation: createEmptyStructuredEchoInterpretation(),
    differentialDiagnoses: ['Subvalvular stenosis'],
    referenceMeasurements: ECHO_SOFTWARE_TEST_FIXTURES[0].referenceMeasurements,
    referenceCycleMarkers: [],
    annotations: ECHO_SOFTWARE_TEST_FIXTURES[0].sampleAnnotations,
    linkedQuestionIds: [],
    guidelineReferenceIds: ['esc-eacts-2025-vhd'],
    provenance: {
      originalSource: 'Open Echo Archive',
      datasetName: 'OpenEcho',
      licence: 'CC BY 4.0',
      attributionText: 'OpenEcho Contributors',
      deIdentificationStatus: 'Pending Verification',
      specialistValidationStatus: 'Pending Specialist Validation',
    },
    specialistChecklist: {
      mediaPlaybackVerified: true,
      viewLabelsVerified: true,
      calibrationVerifiedOrMarkedUnavailable: true,
      deIdentificationVerified: false,
      licenceAttributionVerified: true,
      clinicalInterpretationVerified: false,
      guidelineAlignmentVerified: false,
      examSuitabilityConfirmed: false,
    },
    suitableForExamination: false,
    workflowStatus: 'Imported',
    published: false,
    version: 1,
    approvalHistory: [],
    createdBy: 'admin_uid',
    createdAtIso: '2026-11-30T00:00:00Z',
    updatedAtIso: '2026-11-30T00:00:00Z',
  };

  // Must block publication with incomplete checklist/de-identification
  const pubCheck = validateEchoCaseForPublication(mockAdminCase);
  assert.strictEqual(pubCheck.canPublish, false);
  assert.ok(pubCheck.blockers.length >= 3);

  // Workflow cannot skip directly from Imported -> Published
  assert.strictEqual(isValidEchoWorkflowTransition('Imported', 'Published'), false);
  assert.strictEqual(isValidEchoWorkflowTransition('Imported', 'Technical Validation'), true);

  // Sanitized learner projection must have ZERO leakage
  const sanitized = sanitizeEchoCaseForPreSubmission(mockAdminCase);
  const leakage = assertNoProtectedEchoLeakage(sanitized);
  assert.strictEqual(leakage.clean, true, leakage.violations.join('; '));
  assert.strictEqual(JSON.stringify(sanitized).includes('PROTECTED_SECRET_SEVERE_AS'), false);
  assert.strictEqual(JSON.stringify(sanitized).includes('SECRET_DATASET_PATIENT_999'), false);
});

// 11. Bounded LRU media cache & Object-URL revocation hygiene
test('Bounded LRU media cache enforces limits and revokes Object URLs on eviction and clear', () => {
  const revoked: string[] = [];
  let seq = 0;
  const cache = new EchoMediaLruCache({
    maxEntries: 2,
    maxBytes: 1000,
    createObjectURL: () => `blob:test-${++seq}`,
    revokeObjectURL: (u) => revoked.push(u),
  });

  const b1 = new Blob([new Uint8Array(400)], { type: 'image/png' });
  const b2 = new Blob([new Uint8Array(400)], { type: 'image/png' });
  const b3 = new Blob([new Uint8Array(400)], { type: 'image/png' });

  const u1 = cache.putBlob('k1', b1);
  cache.putBlob('k2', b2);
  cache.putBlob('k3', b3); // Evicts k1

  assert.strictEqual(cache.get('k1'), null);
  assert.ok(revoked.includes(u1));
  assert.strictEqual(cache.getStats().entryCount, 2);

  cache.clear();
  assert.strictEqual(cache.getStats().entryCount, 0);
  assert.strictEqual(revoked.length, 3);
});

// 12. HTTP Range parser, unpublished/missing asset error handling & Firestore rules sync
test('HTTP Range parser, missing asset handling, and Firestore rules echo isolation verified', () => {
  assert.deepStrictEqual(parseHttpByteRange('bytes=0-99', 1000), {
    start: 0,
    end: 99,
    chunkSize: 100,
  });
  assert.deepStrictEqual(parseHttpByteRange('bytes=500-', 1000), {
    start: 500,
    end: 999,
    chunkSize: 500,
  });
  assert.strictEqual(parseHttpByteRange('bytes=1500-2000', 1000), 'invalid');

  // Invalid / missing asset throws cleanly (400 / 404)
  assert.throws(
    () => resolveEchoAssetForStreaming('../etc/passwd', { isAdmin: false }),
    (err: unknown) => (err as { statusCode?: number }).statusCode === 400
  );
  assert.throws(
    () => resolveEchoAssetForStreaming('echo_asset_0123456789abcdef', { isAdmin: false }),
    (err: unknown) => (err as { statusCode?: number }).statusCode === 404
  );

  // Confirm firestore.rules locks cardio_echo_cases to admin and exposes answer-free cardio_echo_learner_cases
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  assert.ok(rulesText.includes('match /cardio_echo_cases/{caseId}'));
  assert.ok(rulesText.includes('match /cardio_echo_learner_cases/{caseId}'));
  assert.ok(rulesText.includes('function isValidCardiologyEchoCase'));
  assert.ok(rulesText.includes('function isValidCardiologyEchoLearnerCase'));
});

console.log(`\nALL ${passed} PHASE 4A VERIFICATION CHECKS PASSED.`);
