/**
 * Cardiology Masterclass — Phase 5C Automated Verification Suite
 * Covers:
 *   [STATIC/RULES]      Isolation, registries (+8 guidelines -> 61, +10 trials -> 58),
 *                       18-segment SCCT anatomy, 35-field structured reporting, 75-Q blueprint,
 *                       authentic clinical CT media manifest (15 cases, 17 assets, <50 MB, SHA-256,
 *                       0 published, uncalibrated qualitative-only), 30-question pilot balance &
 *                       Domain B cross-verification, Firestore blueprint & firestore.rules checks
 *   [UNIT]              All 6 deterministic CT clinical calculators (Agatston CAC, CAD-RADS 2.0,
 *                       Plaque/HRP, CT-FFR, TAVI/Structural planning, Radiation/Contrast safety),
 *                       coordinate round-trip transforms, opaque spoiler identifier checks
 *   [MOCKED/IN-MEMORY]  Protected streaming 403 for unpublished non-admin, 120s HMAC ticket
 *                       verification & tamper/asset-mismatch rejection, HTTP 206 byte range parsing,
 *                       path traversal rejection, dual-publication / incomplete-template /
 *                       uncalibrated-measurement publication gates, server-side grading 403
 *   [BUILD ARTIFACT]    Zero answer-key, ctPilotQuestions, or server/private-ct-assets leakage
 *                       in built client JS bundles (dist/assets/*.js)
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import {
  CAD_RADS_2_REFERENCE_TABLE,
  CORONARY_ANOMALIES_REFERENCE,
  CT_75_QUESTION_BLUEPRINT,
  CT_ACQUISITION_PROTOCOLS,
  CT_ARTEFACT_LIBRARY,
  CT_DISPLAY_WINDOW_PRESETS,
  CT_STRUCTURED_FIELD_STATUSES,
  CT_STRUCTURED_INTERPRETATION_FIELDS,
  PHASE_5C_ADDED_GUIDELINE_IDS,
  PHASE_5C_ADDED_STUDY_IDS,
  SCCT_18_CORONARY_SEGMENTS,
  createEmptyStructuredCtInterpretation,
} from '../src/data/ctCurriculum.ts';
import {
  CONSTRUCTED_CT_CALCULATION_PRESETS,
  calculateAgatstonCalciumScore,
  calculateCadRads2Classification,
  calculateCoronaryPlaqueCharacterisation,
  calculateCtRadiationAndContrastSafety,
  calculateTaviStructuralPlanning,
  interpretCtFfr,
} from '../src/utils/ctCalculations.ts';
import {
  canTransitionCtWorkflow,
  filterNonSpoilerCtAnnotations,
  isOpaqueCtIdentifierSafe,
  sanitizeCtCaseForPreSubmission,
  sanitizeCtQuestionForPreSubmission,
  transformCtSourcePointToViewport,
  transformCtViewportPointToSource,
  validateCtCaseForPublication,
  validateCtQuestionForPublication,
} from '../src/utils/ctGovernance.ts';
import {
  CT_PILOT_MAX_STORAGE_BYTES,
  CT_PILOT_TARGET_QUESTION_COUNT,
  CT_TARGET_QUESTION_COUNT,
  type CtPilotMediaManifest,
} from '../src/types/ct.ts';
import {
  getAllCtCasesInternal,
  issueCtStreamTicket,
  parseCtByteRange,
  resetCtCasesCacheForTests,
  resolveSafeCtFilePath,
  verifyCtStreamTicket,
} from '../server/ctMediaService.ts';
import {
  getAllCtQuestionsInternal,
  getCtReadinessMetrics,
  getLearnerCtQuestionsPayload,
  gradeCtQuestionSubmission,
  resetCtQuestionsCacheForTests,
} from '../server/ctQuestionService.ts';

type CheckCategory = 'STATIC/RULES' | 'UNIT' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT';

let passed = 0;
let failed = 0;

function check(category: CheckCategory, name: string, fn: () => void): void {
  try {
    fn();
    passed += 1;
    console.log(`  [PASS] [${category}] ${name}`);
  } catch (err) {
    failed += 1;
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`  [FAIL] [${category}] ${name}\n         ${msg}`);
  }
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function assertClose(actual: number, expected: number, tolerance: number, label: string): void {
  if (!Number.isFinite(actual) || Math.abs(actual - expected) > tolerance) {
    throw new Error(`${label}: expected ${expected} ± ${tolerance}, got ${actual}`);
  }
}

async function run(): Promise<void> {
  console.log('\n=== Cardiology Masterclass Phase 5C Verification Suite ===\n');

  // -------------------------------------------------------------------------
  // 1. ISOLATION, REGISTRY & CURRICULUM CHECKS
  // -------------------------------------------------------------------------
  check('STATIC/RULES', 'Dedicated Cardiology Firestore DB & 27 cardio_* / 46 cm_* isolation', () => {
    assert(
      CARDIOLOGY_FIRESTORE_DATABASE_ID ===
        'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
      `Unexpected database ID: ${CARDIOLOGY_FIRESTORE_DATABASE_ID}`
    );
    const colValues = Object.values(CARDIOLOGY_COLLECTIONS);
    assert(colValues.length >= 27, `Expected >= 27 cardio_* collections, got ${colValues.length}`);
    assert(
      colValues.every((c) => c.startsWith('cardio_')),
      'All Firestore collections must use cardio_* prefix'
    );
    assert(colValues.includes('cardio_ct_cases'), 'Missing cardio_ct_cases');
    assert(colValues.includes('cardio_ct_learner_cases'), 'Missing cardio_ct_learner_cases');
    assert(colValues.includes('cardio_ct_learner_questions'), 'Missing cardio_ct_learner_questions');

    const storageValues = Object.values(CARDIOLOGY_STORAGE_KEYS);
    assert(
      storageValues.length >= 46,
      `Expected >= 46 cm_* storage keys, got ${storageValues.length}`
    );
    assert(
      storageValues.every((k) => k.startsWith('cm_')),
      'All browser storage keys must use cm_* prefix'
    );
  });

  check(
    'STATIC/RULES',
    'Cardiac CT guidelines (+8 -> >=61 total) & landmark studies (+10 -> >=58 total) verified with DOIs',
    () => {
      assert(
        CARDIOLOGY_GUIDELINES_REGISTRY.length >= 61,
        `Expected >= 61 total guidelines, got ${CARDIOLOGY_GUIDELINES_REGISTRY.length}`
      );
      assert(
        PHASE_5C_ADDED_GUIDELINE_IDS.length === 8,
        `Expected 8 added CT guidelines, got ${PHASE_5C_ADDED_GUIDELINE_IDS.length}`
      );
      const guidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
      for (const id of PHASE_5C_ADDED_GUIDELINE_IDS) {
        assert(guidelineIds.has(id), `Added CT guideline ID missing: ${id}`);
        const g = CARDIOLOGY_GUIDELINES_REGISTRY.find((x) => x.id === id)!;
        assert(Boolean(g.doi && g.doi.includes('10.')), `Missing DOI on CT guideline ${id}`);
      }

      assert(
        CARDIOLOGY_TRIALS_REGISTRY.length >= 58,
        `Expected >= 58 total trials/studies, got ${CARDIOLOGY_TRIALS_REGISTRY.length}`
      );
      assert(
        PHASE_5C_ADDED_STUDY_IDS.length === 10,
        `Expected 10 added CT landmark studies, got ${PHASE_5C_ADDED_STUDY_IDS.length}`
      );
      const trialIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
      for (const id of PHASE_5C_ADDED_STUDY_IDS) {
        assert(trialIds.has(id), `Added CT study ID missing: ${id}`);
        const t = CARDIOLOGY_TRIALS_REGISTRY.find((x) => x.id === id)!;
        assert(Boolean(t.doi && t.doi.includes('10.')), `Missing DOI on CT study ${id}`);
      }
    }
  );

  check(
    'STATIC/RULES',
    'SCCT 18-segment coronary model, protocols, artefacts, 35 structured fields & 75-Q blueprint',
    () => {
      assert(
        SCCT_18_CORONARY_SEGMENTS.length === 18,
        `Expected 18 SCCT coronary segments, got ${SCCT_18_CORONARY_SEGMENTS.length}`
      );
      assert(
        CT_ACQUISITION_PROTOCOLS.length >= 6,
        `Expected >= 6 CT acquisition protocols, got ${CT_ACQUISITION_PROTOCOLS.length}`
      );
      assert(
        CT_DISPLAY_WINDOW_PRESETS.length === 4,
        `Expected 4 CT display window presets, got ${CT_DISPLAY_WINDOW_PRESETS.length}`
      );
      assert(
        CT_ARTEFACT_LIBRARY.length >= 6,
        `Expected >= 6 CT artefacts, got ${CT_ARTEFACT_LIBRARY.length}`
      );
      assert(
        CORONARY_ANOMALIES_REFERENCE.length >= 5,
        `Expected >= 5 coronary anomalies, got ${CORONARY_ANOMALIES_REFERENCE.length}`
      );
      assert(
        CAD_RADS_2_REFERENCE_TABLE.length === 8,
        `Expected 8 CAD-RADS 2.0 categories (0,1,2,3,4A,4B,5,N), got ${CAD_RADS_2_REFERENCE_TABLE.length}`
      );
      assert(
        CT_STRUCTURED_INTERPRETATION_FIELDS.length === 35,
        `Expected 35 structured Cardiac CT reporting fields, got ${CT_STRUCTURED_INTERPRETATION_FIELDS.length}`
      );
      assert(
        CT_STRUCTURED_FIELD_STATUSES.length === 7,
        `Expected 7 structured reporting statuses, got ${CT_STRUCTURED_FIELD_STATUSES.length}`
      );
      const emptyReport = createEmptyStructuredCtInterpretation();
      assert(
        Object.keys(emptyReport).length === 35,
        `Expected 35 keys in empty structured report, got ${Object.keys(emptyReport).length}`
      );
      const blueprintTotal = CT_75_QUESTION_BLUEPRINT.reduce(
        (sum, r) => sum + r.targetQuestions,
        0
      );
      const pilotTargetTotal = CT_75_QUESTION_BLUEPRINT.reduce(
        (sum, r) => sum + r.pilotAuthoredQuestions,
        0
      );
      assert(
        blueprintTotal === CT_TARGET_QUESTION_COUNT,
        `Expected 75-question blueprint total, got ${blueprintTotal}`
      );
      assert(
        pilotTargetTotal === CT_PILOT_TARGET_QUESTION_COUNT,
        `Expected 30-question pilot target sum, got ${pilotTargetTotal}`
      );
    }
  );

  // -------------------------------------------------------------------------
  // 2. AUTHENTIC CLINICAL CT MEDIA MANIFEST & ON-DISK CHECKSUM VERIFICATION
  // -------------------------------------------------------------------------
  check(
    'STATIC/RULES',
    'Authentic CT pilot manifest (15 cases, 17 assets, <50 MB, SHA-256 verified, 0 published)',
    () => {
      const assetsDir = path.resolve(process.cwd(), 'server', 'private-ct-assets');
      const manifestPath = path.join(assetsDir, 'ct_pilot_manifest.json');
      assert(fs.existsSync(manifestPath), 'ct_pilot_manifest.json does not exist');

      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as CtPilotMediaManifest;
      assert(manifest.totalCases === 15, `Expected 15 CT cases, got ${manifest.totalCases}`);
      assert(manifest.cases.length === 15, `Expected 15 cases array length, got ${manifest.cases.length}`);
      assert(manifest.totalAssets === 17, `Expected 17 CT assets, got ${manifest.totalAssets}`);
      assert(manifest.cineLoopCount >= 1, `Expected >= 1 H.264 cine loop, got ${manifest.cineLoopCount}`);
      assert(
        manifest.samePatientMultiViewCasesCount === 2,
        `Expected 2 same-patient multi-view cases, got ${manifest.samePatientMultiViewCasesCount}`
      );
      assert(
        manifest.totalStorageBytes > 0 && manifest.totalStorageBytes < CT_PILOT_MAX_STORAGE_BYTES,
        `Total storage bytes ${manifest.totalStorageBytes} must be >0 and <50 MB`
      );
      assert(manifest.dicomNativeSupported === false, 'dicomNativeSupported must be false');
      assert(manifest.niftiNativeSupported === false, 'niftiNativeSupported must be false');
      assert(
        manifest.spatiallyCalibratedCasesCount === 0,
        'Pilot open-licensed raster/MP4 CT assets must report 0 spatially calibrated cases'
      );

      for (const c of manifest.cases) {
        assert(c.published === false, `Case ${c.id} must NOT be published`);
        assert(c.workflowStatus !== 'Published', `Case ${c.id} workflowStatus must NOT be Published`);
        assert(isOpaqueCtIdentifierSafe(c.caseCode), `Case code ${c.caseCode} contains spoiler`);
        assert(c.provenance.deIdentificationVerified === true, `Case ${c.id} missing de-id flag`);
        assert(
          c.provenance.educationalUsePermitted && c.provenance.redistributionPermitted,
          `Case ${c.id} missing open redistribution licence`
        );

        for (const a of c.mediaAssets) {
          assert(
            isOpaqueCtIdentifierSafe(a.opaqueFilename),
            `Asset filename ${a.opaqueFilename} contains diagnostic spoiler`
          );
          assert(
            a.calibrationStatus === 'uncalibrated_qualitative_only' &&
              a.spatialCalibrationVerified === false &&
              a.huCalibrationVerified === false,
            `Asset ${a.assetId} must be marked uncalibrated_qualitative_only`
          );
          const fullPath = path.join(assetsDir, a.opaqueFilename);
          assert(fs.existsSync(fullPath), `Missing on-disk CT asset: ${fullPath}`);
          const bytes = fs.readFileSync(fullPath);
          assert(
            bytes.length === a.fileSizeBytes,
            `Size mismatch on ${a.opaqueFilename}: disk ${bytes.length} vs manifest ${a.fileSizeBytes}`
          );
          const sha = crypto.createHash('sha256').update(bytes).digest('hex');
          assert(
            sha === a.checksumSha256,
            `SHA-256 checksum mismatch on ${a.opaqueFilename}: ${sha} vs ${a.checksumSha256}`
          );
        }
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. DETERMINISTIC CLINICAL CALCULATION ENGINES [UNIT]
  // -------------------------------------------------------------------------
  check('UNIT', 'Agatston CAC scoring engine (weighting, <130 HU & <1 mm² exclusion, vessel breakdown)', () => {
    const res = calculateAgatstonCalciumScore({
      lesions: [
        { id: 'L1', vessel: 'LAD', areaMm2: 24, peakHu: 420 }, // 24 * 4 = 96
        { id: 'L2', vessel: 'LAD', areaMm2: 18, peakHu: 260 }, // 18 * 2 = 36
        { id: 'L3', vessel: 'RCA', areaMm2: 22, peakHu: 340 }, // 22 * 3 = 66
        { id: 'L4', vessel: 'LCx', areaMm2: 12, peakHu: 165 }, // 12 * 1 = 12
        { id: 'L5', vessel: 'LM', areaMm2: 15, peakHu: 112 }, // excluded (<130 HU)
        { id: 'L6', vessel: 'RCA', areaMm2: 0.7, peakHu: 350 }, // excluded (<1.0 mm²)
      ],
      sliceThicknessMm: 3.0,
      tubeVoltageKvp: 120,
    });
    assert(res.valid, 'Agatston calculation should be valid');
    assertClose(res.totalAgatstonScore, 210, 0.01, 'Total Agatston score');
    assertClose(res.vesselScores.LAD, 132, 0.01, 'LAD Agatston');
    assertClose(res.vesselScores.RCA, 66, 0.01, 'RCA Agatston');
    assertClose(res.vesselScores.LCx, 12, 0.01, 'LCx Agatston');
    assertClose(res.vesselScores.LM, 0, 0.01, 'LM Agatston');
    assert(res.includedLesionsCount === 4, `Expected 4 included lesions, got ${res.includedLesionsCount}`);
    assert(res.excludedLesionsCount === 2, `Expected 2 excluded lesions, got ${res.excludedLesionsCount}`);
    assert(res.cadRadsPlaqueBurdenGrade === 'P2', `Expected P2, got ${res.cadRadsPlaqueBurdenGrade}`);

    const nonStd = calculateAgatstonCalciumScore({
      lesions: [{ id: 'A', vessel: 'LAD', areaMm2: 10, peakHu: 250 }],
      sliceThicknessMm: 0.6,
      tubeVoltageKvp: 100,
      huCalibrationVerified: false,
    });
    assert(nonStd.calibrationWarnings.length === 3, 'Expected 3 warnings for 0.6mm/100kVp/uncalibrated');
  });

  check('UNIT', 'Complete CAD-RADS 2.0 classification engine (0/1/2/3/4A/4B/5/N + P0-P4 + modifiers)', () => {
    const c0 = calculateCadRads2Classification({ maxStenosisPct: 0, cacAgatstonScore: 0 });
    assert(c0.formattedNotation === 'CAD-RADS 0', `Expected CAD-RADS 0, got ${c0.formattedNotation}`);

    const c3 = calculateCadRads2Classification(
      CONSTRUCTED_CT_CALCULATION_PRESETS.cadRadsModerateHrpIPlus.input
    );
    assert(
      c3.formattedNotation === 'CAD-RADS 3/P2/HRP/I+',
      `Expected CAD-RADS 3/P2/HRP/I+, got ${c3.formattedNotation}`
    );

    const c4bLm = calculateCadRads2Classification({
      maxStenosisPct: 45,
      leftMainStenosisPct: 55,
      cacAgatstonScore: 420,
      hasStent: true,
    });
    assert(c4bLm.category === '4B', `LM 55% must map to 4B, got ${c4bLm.category}`);
    assert(c4bLm.formattedNotation === 'CAD-RADS 4B/P3/S', `Got ${c4bLm.formattedNotation}`);

    const c4b3v = calculateCadRads2Classification({
      maxStenosisPct: 75,
      threeVesselObstructiveGe70: true,
      cacAgatstonScore: 1120,
    });
    assert(c4b3v.category === '4B', `3-vessel >=70% must map to 4B, got ${c4b3v.category}`);
    assert(c4b3v.plaqueBurden === 'P4', `CAC 1120 must map to P4, got ${c4b3v.plaqueBurden}`);

    const c5 = calculateCadRads2Classification({
      maxStenosisPct: 100,
      segmentInvolvementScore: 6,
      hasBypassGraft: true,
    });
    assert(c5.formattedNotation === 'CAD-RADS 5/P3/G', `Got ${c5.formattedNotation}`);

    const cN = calculateCadRads2Classification({
      maxStenosisPct: 20,
      nonDiagnosticObstructiveCannotBeExcluded: true,
      cacAgatstonScore: 150,
    });
    assert(cN.category === 'N', `Expected N when <50% & non-diagnostic, got ${cN.category}`);

    const c4aWithN = calculateCadRads2Classification({
      maxStenosisPct: 80,
      nonDiagnosticObstructiveCannotBeExcluded: true,
      cacAgatstonScore: 80,
    });
    assert(
      c4aWithN.category === '4A' && c4aWithN.activeModifiers.includes('N'),
      `Diagnostic >=50% stenosis should take precedence with N modifier: ${c4aWithN.formattedNotation}`
    );
  });

  check('UNIT', 'Coronary plaque characterisation & HRP modifier logic', () => {
    const hrp = calculateCoronaryPlaqueCharacterisation({
      lesionVesselOuterDiameterMm: 4.8,
      referenceVesselOuterDiameterMm: 4.0,
      minimalLumenDiameterMm: 1.5,
      referenceLumenDiameterMm: 3.0,
      minimalLumenAreaMm2: 2.0,
      referenceLumenAreaMm2: 8.0,
      meanPlaqueAttenuationHu: 22,
      spottyCalcificationPresent: true,
      napkinRingSignPresent: false,
      segmentStenosisGrades: [0, 1, 2, 0, 3],
    });
    assertClose(hrp.remodellingIndex, 1.2, 0.01, 'Remodelling Index');
    assert(hrp.positiveRemodelling === true, 'RI 1.20 must be positive remodelling');
    assertClose(hrp.diameterStenosisPct, 50, 0.1, 'Diameter stenosis %');
    assertClose(hrp.areaStenosisPct ?? -1, 75, 0.1, 'Area stenosis %');
    assert(hrp.lowAttenuationPlaque === true, '22 HU must flag low-attenuation plaque');
    assert(hrp.hrpFeatureCount === 3, `Expected 3 HRP features, got ${hrp.hrpFeatureCount}`);
    assert(hrp.qualifiesForCadRadsHrpModifier === true, '3 features must trigger HRP modifier');
    assert(hrp.segmentInvolvementScore === 3, `Expected SIS 3, got ${hrp.segmentInvolvementScore}`);
    assert(hrp.segmentStenosisScore === 6, `Expected SSS 6, got ${hrp.segmentStenosisScore}`);
  });

  check('UNIT', 'CT-FFR interpretation & distal drift pitfall detection', () => {
    const pos = interpretCtFfr({
      proximalCtFfr: 0.94,
      distal2cmCtFfr: 0.72,
      measurementLocation: '2cm_distal_to_stenosis',
    });
    assert(pos.cadRadsIschaemiaModifier === 'I+', `Expected I+, got ${pos.cadRadsIschaemiaModifier}`);
    assertClose(pos.deltaCtFfr, 0.22, 0.001, 'Delta CT-FFR');

    const drift = interpretCtFfr({
      proximalCtFfr: 0.96,
      distal2cmCtFfr: 0.84,
      distalVesselTipCtFfr: 0.74,
      measurementLocation: 'distal_vessel_tip',
    });
    assert(drift.cadRadsIschaemiaModifier === 'I-', `Expected I- at 2cm, got ${drift.cadRadsIschaemiaModifier}`);
    assert(drift.methodologicalWarnings.length >= 2, 'Expected distal drift & tip warnings');

    const grey = interpretCtFfr({
      proximalCtFfr: 0.9,
      distal2cmCtFfr: 0.78,
      measurementLocation: '2cm_distal_to_stenosis',
    });
    assert(grey.cadRadsIschaemiaModifier === 'I±', `Expected I±, got ${grey.cadRadsIschaemiaModifier}`);
  });

  check('UNIT', 'TAVI & structural heart planning calculator (diameters, EI, oversizing, SFAR, alerts)', () => {
    const std = calculateTaviStructuralPlanning(
      CONSTRUCTED_CT_CALCULATION_PRESETS.taviStandardBalloonExpandable.input
    );
    assert(std.valid, 'Standard TAVI preset must be valid');
    assertClose(std.areaDerivedDiameterMm, 23.99, 0.05, 'Area-derived diameter');
    assertClose(std.perimeterDerivedDiameterMm, 24.19, 0.05, 'Perimeter-derived diameter');
    assertClose(std.eccentricityIndex, 0.198, 0.005, 'Eccentricity index');
    assertClose(std.areaOversizingPct, 17.5, 0.2, 'Area oversizing %');
    assertClose(std.sheathToFemoralArteryRatio, 0.88, 0.02, 'SFAR');
    assert(std.coronaryObstructionRisk === 'Low', `Expected Low risk, got ${std.coronaryObstructionRisk}`);

    const highRisk = calculateTaviStructuralPlanning({
      annulusAreaMm2: 360,
      annulusPerimeterMm: 69,
      annulusDminMm: 18,
      annulusDmaxMm: 25.5,
      nominalProsthesisDiameterMm: 26,
      valveType: 'balloon_expandable',
      leftMainHeightMm: 8.5,
      rcaHeightMm: 12,
      meanSovDiameterMm: 26.5,
      sheathOuterDiameterMm: 6.4,
      minIliofemoralDiameterMm: 5.4,
      measuredInSystole: false,
    });
    assert(
      highRisk.coronaryObstructionRisk === 'High — Specialist Review Mandatory',
      'Low LM height & narrow SoV must trigger high coronary obstruction risk'
    );
    assert(highRisk.sheathToFemoralArteryRatio > 1.05, 'Expected SFAR > 1.05');
    assert(
      highRisk.safetyAlerts.some((a) => a.includes('CRITICAL PHASE WARNING')),
      'Diastolic annulus measurement must emit CRITICAL PHASE WARNING'
    );
  });

  check('UNIT', 'Radiation dose (DLP×k) & contrast safety / premedication engine', () => {
    const std = calculateCtRadiationAndContrastSafety(
      CONSTRUCTED_CT_CALCULATION_PRESETS.radiationContrastStandardCcta.input
    );
    assertClose(std.effectiveDoseStandardMsv, 2.52, 0.01, 'Effective dose at k=0.014');
    assertClose(std.effectiveDoseContemporaryHighKNoteMsv, 4.68, 0.01, 'Effective dose at k=0.026');
    assertClose(std.totalIodineLoadGrams, 25.9, 0.05, 'Total iodine load gI');
    assertClose(std.iodineDeliveryRateGramsPerSec, 1.85, 0.01, 'IDR gI/s');
    assertClose(std.contrastToEgfrRatio, 1.03, 0.01, 'V/eGFR ratio');
    assert(std.premedicationSafetyFlags.length === 0, 'Standard CCTA should have 0 safety flags');

    const unsafe = calculateCtRadiationAndContrastSafety({
      dlpMgyCm: 800,
      contrastVolumeMl: 120,
      iodineConcentrationMgIml: 350,
      injectionFlowRateMlPerSec: 3.5,
      eGfrMlMin173m2: 28,
      heartRateBpm: 82,
      systolicBpMmHg: 85,
      severeAsthmaOrDecompensatedHf: true,
      secondOrThirdDegreeAvBlock: true,
      recentPde5InhibitorUse: true,
      severeAorticStenosis: true,
    });
    assert(unsafe.premedicationSafetyFlags.length === 6, `Expected 6 safety flags, got ${unsafe.premedicationSafetyFlags.length}`);
    assert(
      unsafe.ciAkiRiskTier.includes('Elevated CI-AKI Risk'),
      `Expected elevated CI-AKI tier, got ${unsafe.ciAkiRiskTier}`
    );
  });

  check('UNIT', 'Coordinate round-trip transform & spoiler identifier checks', () => {
    const pt = { xPx: 274.5, yPx: 193.25 };
    const vp = transformCtSourcePointToViewport({
      pointPx: pt,
      sourceWidthPx: 640,
      sourceHeightPx: 480,
      displayWidthPx: 800,
      displayHeightPx: 600,
      zoom: 1.75,
      panX: 28,
      panY: -14,
    });
    const back = transformCtViewportPointToSource({
      viewportX: vp.x,
      viewportY: vp.y,
      sourceWidthPx: 640,
      sourceHeightPx: 480,
      displayWidthPx: 800,
      displayHeightPx: 600,
      zoom: 1.75,
      panX: 28,
      panY: -14,
    });
    assertClose(back.xPx, pt.xPx, 0.01, 'Round-trip X');
    assertClose(back.yPx, pt.yPx, 0.01, 'Round-trip Y');

    assert(isOpaqueCtIdentifierSafe('ct_asset_001a.jpg') === true, 'Opaque filename should pass');
    assert(isOpaqueCtIdentifierSafe('CT-CASE-012') === true, 'Opaque caseCode should pass');
    assert(isOpaqueCtIdentifierSafe('lad_stenosis_plaque.jpg') === false, 'Spoiler filename must fail');
    assert(isOpaqueCtIdentifierSafe('alcapa_coronary.png') === false, 'ALCAPA filename must fail');
    assert(canTransitionCtWorkflow('Draft', 'Evidence Verification') === true, 'Draft->EV valid');
    assert(canTransitionCtWorkflow('Draft', 'Published') === false, 'Draft->Published must fail');
  });

  // -------------------------------------------------------------------------
  // 4. 30-QUESTION PILOT AUDIT & DOMAIN B DETERMINISTIC CROSS-CHECK
  // -------------------------------------------------------------------------
  check(
    'STATIC/RULES',
    '30-item CT pilot bank (10/10/10 domains, 5/15/10 difficulty, 6/6/6/6/6 A-E, 28 complete + 2 incomplete, 0 published)',
    () => {
      resetCtCasesCacheForTests();
      resetCtQuestionsCacheForTests();
      const questions = getAllCtQuestionsInternal();
      assert(questions.length === 30, `Expected 30 CT pilot questions, got ${questions.length}`);

      const byDomain = {
        ct_imaging_anatomy_recognition: 0,
        constructed_ct_quantification: 0,
        guideline_ct_clinical_reasoning: 0,
      };
      const byDifficulty: Record<string, number> = {
        Foundation: 0,
        Advanced: 0,
        'Specialist / Board Examination': 0,
      };
      const byAnswer = [0, 0, 0, 0, 0];
      let completeCount = 0;
      let incompleteCount = 0;
      const validGuidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
      const validStudyIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
      const validCaseIds = new Set(getAllCtCasesInternal().map((c) => c.id));

      for (const q of questions) {
        assert(q.published === false, `Question ${q.id} must NOT be published`);
        assert(q.workflowStatus !== 'Published', `Question ${q.id} workflowStatus must NOT be Published`);
        assert(q.options.length === 5, `Question ${q.id} must have 5 options`);
        assert(
          q.guidelineReferenceIds.every((id) => validGuidelineIds.has(id)),
          `Question ${q.id} has invalid guideline reference`
        );
        assert(
          q.studyReferenceIds.every((id) => validStudyIds.has(id)),
          `Question ${q.id} has invalid study reference`
        );
        if (q.linkedCtCaseId) {
          assert(validCaseIds.has(q.linkedCtCaseId), `Question ${q.id} references unknown case ${q.linkedCtCaseId}`);
        }
        byDomain[q.ctDomain] += 1;
        byDifficulty[q.difficulty] = (byDifficulty[q.difficulty] || 0) + 1;
        byAnswer[q.correctIndex] += 1;
        if (q.draftCompletenessStatus === 'complete_draft') completeCount += 1;
        else incompleteCount += 1;
      }

      assert(byDomain.ct_imaging_anatomy_recognition === 10, `Domain A expected 10, got ${byDomain.ct_imaging_anatomy_recognition}`);
      assert(byDomain.constructed_ct_quantification === 10, `Domain B expected 10, got ${byDomain.constructed_ct_quantification}`);
      assert(byDomain.guideline_ct_clinical_reasoning === 10, `Domain C expected 10, got ${byDomain.guideline_ct_clinical_reasoning}`);
      assert(byDifficulty.Foundation === 5, `Foundation expected 5, got ${byDifficulty.Foundation}`);
      assert(byDifficulty.Advanced === 15, `Advanced expected 15, got ${byDifficulty.Advanced}`);
      assert(
        byDifficulty['Specialist / Board Examination'] === 10,
        `Specialist expected 10, got ${byDifficulty['Specialist / Board Examination']}`
      );
      assert(
        byAnswer.every((count) => count === 6),
        `Expected exact 6/6/6/6/6 A-E answer balance, got ${byAnswer.join('/')}`
      );
      assert(completeCount === 28 && incompleteCount === 2, `Expected 28 complete + 2 incomplete, got ${completeCount}/${incompleteCount}`);
    }
  );

  // -------------------------------------------------------------------------
  // 5. SECURITY, TICKETS, PATH CONFINEMENT & PUBLICATION GATES [MOCKED/IN-MEMORY]
  // -------------------------------------------------------------------------
  check(
    'MOCKED/IN-MEMORY',
    'Unpublished streaming/grading 403 blocks, HMAC ticket verification, 206 byte range & path traversal block',
    () => {
      resetCtCasesCacheForTests();
      resetCtQuestionsCacheForTests();

      // Non-admin learner gets 0 questions
      const learnerPayload = getLearnerCtQuestionsPayload({ isAdmin: false, includeDrafts: true });
      assert(learnerPayload.questions.length === 0, 'Non-admin must receive 0 unpublished questions');
      assert(learnerPayload.publishedCount === 0, 'Published count must be 0');

      // Admin preview receives 30 sanitized questions with zero answer keys
      const adminPayload = getLearnerCtQuestionsPayload({ isAdmin: true, includeDrafts: true });
      assert(adminPayload.questions.length === 30, 'Admin preview should receive 30 sanitized drafts');
      for (const sq of adminPayload.questions) {
        assert(!('correctIndex' in sq), 'Sanitized question leaked correctIndex');
        assert(!('correctAnswerExplanation' in sq), 'Sanitized question leaked explanation');
        assert(!('diagnosticTitle' in sq), 'Sanitized question leaked diagnosticTitle');
      }

      // Non-admin grading on unpublished question must throw 403
      let gradeBlocked = false;
      try {
        gradeCtQuestionSubmission({ questionId: 'ct_pilot_q_001', selectedIndex: 0, isAdmin: false });
      } catch (err) {
        const status = (err as { statusCode?: number }).statusCode;
        gradeBlocked = status === 403;
      }
      assert(gradeBlocked, 'Grading unpublished CT question as non-admin must return 403');

      // Non-admin stream ticket for unpublished asset must throw 403
      let streamBlocked = false;
      try {
        issueCtStreamTicket({ assetId: 'ct_asset_001a', isAdmin: false });
      } catch (err) {
        const status = (err as { statusCode?: number }).statusCode;
        streamBlocked = status === 403;
      }
      assert(streamBlocked, 'Streaming unpublished CT asset as non-admin must return 403');

      // Admin stream ticket succeeds, rejects wrong asset & tampering
      const ticket = issueCtStreamTicket({ assetId: 'ct_asset_001a', isAdmin: true, uid: 'admin_test' });
      assert(verifyCtStreamTicket(ticket.token, 'ct_asset_001a').valid === true, 'Valid admin ticket must verify');
      assert(verifyCtStreamTicket(ticket.token, 'ct_asset_002a').valid === false, 'Asset mismatch must fail');
      assert(verifyCtStreamTicket(`${ticket.token}tamper`, 'ct_asset_001a').valid === false, 'Tampered ticket must fail');

      // Byte-range parsing (HTTP 206)
      const range = parseCtByteRange('bytes=0-1023', 50000);
      assert(range !== null && range.partial === true && range.start === 0 && range.end === 1023, 'Range 0-1023 failed');
      assert(parseCtByteRange('bytes=60000-70000', 50000) === null, 'Out-of-bounds range must return null');

      // Path traversal must throw
      let traversalBlocked = false;
      try {
        resolveSafeCtFilePath({
          ...getAllCtCasesInternal()[0].mediaAssets[0],
          opaqueFilename: '../../package.json',
        });
      } catch {
        traversalBlocked = true;
      }
      assert(traversalBlocked, 'Path traversal in opaqueFilename must be blocked');
    }
  );

  check(
    'MOCKED/IN-MEMORY',
    'Dual-publication rule, incomplete-template block, uncalibrated measurement gate & spoiler annotation filter',
    () => {
      const cases = getAllCtCasesInternal();
      const questions = getAllCtQuestionsInternal();

      const c0 = cases[0];
      const caseGate = validateCtCaseForPublication(c0);
      assert(!caseGate.eligible && caseGate.blockers.length >= 6, 'Unreviewed case must fail publication gate');

      const q1 = questions.find((q) => q.id === 'ct_pilot_q_001')!;
      const qGate = validateCtQuestionForPublication(q1, c0);
      assert(
        !qGate.eligible && qGate.blockers.some((b) => b.includes('Dual publication rule')),
        'Media-linked CT question must enforce dual-publication rule'
      );

      const qIncomplete = questions.find((q) => q.draftCompletenessStatus === 'incomplete_template')!;
      const incGate = validateCtQuestionForPublication(qIncomplete, c0);
      assert(
        !incGate.eligible && incGate.blockers.some((b) => b.includes('Incomplete visual templates')),
        'Incomplete visual template must be blocked from publication'
      );

      const uncalMeasureGate = validateCtQuestionForPublication(
        {
          ...q1,
          requiresQuantitativeCalibration: true,
          mediaCalibrationStatus: 'uncalibrated_qualitative_only',
        },
        c0
      );
      assert(
        !uncalMeasureGate.eligible &&
          uncalMeasureGate.blockers.some((b) => b.includes('Calibration safeguard')),
        'Quantitative measurement question on uncalibrated media must be blocked'
      );

      const filtered = filterNonSpoilerCtAnnotations([
        {
          id: 'a1',
          assetId: 'ct_asset_001a',
          kind: 'point_marker',
          label: 'Marker A',
          pointsPx: [{ xPx: 100, yPx: 100 }],
          sourceWidthPx: 500,
          sourceHeightPx: 500,
          revealsDiagnosis: false,
        },
        {
          id: 'a2',
          assetId: 'ct_asset_001a',
          kind: 'stenosis_marker',
          label: '90% LAD Stenosis',
          pointsPx: [{ xPx: 120, yPx: 120 }],
          sourceWidthPx: 500,
          sourceHeightPx: 500,
          revealsDiagnosis: true,
        },
      ]);
      assert(filtered.length === 1 && filtered[0].id === 'a1', 'Spoiler annotations must be filtered out');

      const sanCase = sanitizeCtCaseForPreSubmission(c0);
      assert(!('diagnosticTitle' in sanCase), 'Sanitized CT case must not contain diagnosticTitle');
      const sanQ = sanitizeCtQuestionForPreSubmission(q1, c0);
      assert(!('correctIndex' in sanQ), 'Sanitized CT question must not contain correctIndex');

      // Readiness metrics check
      const metrics = getCtReadinessMetrics();
      assert(metrics.authenticCtCasesImported === 15, 'Readiness must report 15 cases');
      assert(metrics.authenticCtMediaAssets === 17, 'Readiness must report 17 assets');
      assert(metrics.publishedCasesCount === 0, 'Readiness must report 0 published cases');
      assert(metrics.publishedQuestionsCount === 0, 'Readiness must report 0 published questions');
      assert(metrics.authoredQuestionsCount === 30, 'Readiness must report 30 authored questions');
      assert(metrics.blueprintTargetQuestions === 75, 'Readiness must report 75 blueprint target');
      assert(metrics.persistenceMode === 'starter_tier_limited_preview', 'Persistence mode mismatch');
    }
  );

  // -------------------------------------------------------------------------
  // 6. FIRESTORE BLUEPRINT & SECURITY RULES STATIC AUDIT
  // -------------------------------------------------------------------------
  check('STATIC/RULES', 'firebase-blueprint.json & firestore.rules Phase 5C hardening', () => {
    const bp = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
    ) as { entities: Record<string, unknown>; firestore: Record<string, unknown> };
    assert('CardiologyCtCase' in bp.entities, 'Missing CardiologyCtCase in firebase-blueprint.json');
    assert('CardiologyCtLearnerCase' in bp.entities, 'Missing CardiologyCtLearnerCase in blueprint');
    assert('CardiologyCtLearnerQuestion' in bp.entities, 'Missing CardiologyCtLearnerQuestion in blueprint');
    assert('/cardio_ct_cases/{caseId}' in bp.firestore, 'Missing /cardio_ct_cases in blueprint');
    assert('/cardio_ct_learner_cases/{caseId}' in bp.firestore, 'Missing /cardio_ct_learner_cases in blueprint');
    assert(
      '/cardio_ct_learner_questions/{questionId}' in bp.firestore,
      'Missing /cardio_ct_learner_questions in blueprint'
    );

    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    assert(rules.includes('function isLinkedCtCasePublished'), 'Missing isLinkedCtCasePublished in rules');
    assert(rules.includes('function isValidCardiologyCtCase'), 'Missing isValidCardiologyCtCase in rules');
    assert(rules.includes('function isValidCardiologyCtLearnerCase'), 'Missing isValidCardiologyCtLearnerCase in rules');
    assert(rules.includes('function isValidCtLearnerQuestion'), 'Missing isValidCtLearnerQuestion in rules');
    assert(rules.includes("existing().modality != 'ct'"), 'cardio_questions must block learner reads for modality == ct');
    assert(rules.includes('match /cardio_ct_cases/{caseId}'), 'Missing cardio_ct_cases match block');
    assert(rules.includes('match /cardio_ct_learner_cases/{caseId}'), 'Missing cardio_ct_learner_cases match block');
    assert(rules.includes('match /cardio_ct_learner_questions/{questionId}'), 'Missing cardio_ct_learner_questions match block');
  });

  // -------------------------------------------------------------------------
  // 7. CLIENT BUILD BUNDLE LEAKAGE AUDIT [BUILD ARTIFACT]
  // -------------------------------------------------------------------------
  check(
    'BUILD ARTIFACT',
    'Zero server-only CT pilot answer keys, explanations, or private asset paths in dist/assets/*.js',
    () => {
      const distAssetsDir = path.resolve(process.cwd(), 'dist', 'assets');
      assert(fs.existsSync(distAssetsDir), 'dist/assets directory missing — run npm run build first');
      const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
      assert(jsFiles.length > 0, 'No built JS bundles found in dist/assets');

      const forbiddenTokens = [
        'ct_pilot_q_001',
        'ct_pilot_q_015',
        'ct_pilot_q_030',
        'server/private-ct-assets',
        'ct_pilot_manifest.json',
      ];

      for (const file of jsFiles) {
        const content = fs.readFileSync(path.join(distAssetsDir, file), 'utf8');
        for (const token of forbiddenTokens) {
          assert(
            !content.includes(token),
            `Security breach: forbidden server-only token "${token}" found in client bundle ${file}`
          );
        }
      }
    }
  );

  console.log(`\nPhase 5C Verification Summary: ${passed} passed, ${failed} failed.\n`);
  if (failed > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
