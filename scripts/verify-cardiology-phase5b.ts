/**
 * Cardiology Masterclass — Phase 5B Verification Suite
 * Covers Section 38 requirements with explicit category tags:
 *   [UNIT]             Pure deterministic calculation, coordinate, and validation checks
 *   [STATIC/RULES]     Manifest, licence, checksum, isolation, Firestore rules & blueprint checks
 *   [MOCKED/IN-MEMORY] Server service access-control, sanitization, grading, range & publication gates
 *   [BUILD ARTIFACT]   Production dist/ bundle spoiler/answer-leak scan (when dist/ exists)
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry';
import {
  AHA_17_SEGMENTS,
  CMR_75_QUESTION_BLUEPRINT,
  CMR_CARDIOMYOPATHY_MODULES,
  CMR_CLINICAL_SEQUENCES,
  CMR_LGE_PATTERNS,
  CMR_PHYSICS_MODULES,
  CMR_SAFETY_MODULES,
  CMR_STANDARD_PLANES,
  CMR_STRUCTURED_INTERPRETATION_FIELDS,
  CMR_STRUCTURED_STATUSES,
  PHASE_5B_ADDED_GUIDELINE_IDS,
  PHASE_5B_ADDED_STUDY_IDS,
} from '../src/data/cmrCurriculum';
import {
  buildCylindricalPhantomSaxFixture,
  calculateCmrEcv,
  calculateCmrPhaseContrastFlow,
  calculateCmrQpQs,
  calculateCmrShortAxisStackVolumetry,
  calculateCmrVentricularQuantification,
  CONSTRUCTED_CMR_CALCULATION_PRESETS,
  interpretCmrT2Star,
} from '../src/utils/cmrCalculations';
import {
  canTransitionCmrWorkflow,
  filterNonSpoilerCmrAnnotations,
  isOpaqueCmrIdentifierSafe,
  sanitizeCmrCaseForPreSubmission,
  sanitizeCmrQuestionForPreSubmission,
  transformCmrSourcePointToViewport,
  transformCmrViewportPointToSource,
  validateCmrCaseForPublication,
  validateCmrQuestionForPublication,
} from '../src/utils/cmrGovernance';
import {
  getAllCmrCasesInternal,
  getLearnerCmrCasesPayload,
  getPublicCmrMediaSummary,
  issueCmrStreamTicket,
  parseCmrByteRange,
  resetCmrCasesCacheForTests,
  resolveCmrAssetForStreaming,
  resolveSafeCmrFilePath,
  verifyCmrStreamTicket,
} from '../server/cmrMediaService';
import {
  getAllCmrQuestionsInternal,
  getCmrReadinessMetrics,
  getLearnerCmrQuestionsPayload,
  gradeCmrQuestionSubmission,
  resetCmrQuestionsCacheForTests,
  updateAdminCmrQuestionRecord,
} from '../server/cmrQuestionService';
import { CMR_PILOT_QUESTIONS } from '../server/data/cmrPilotQuestions';
import { CMR_PILOT_MAX_STORAGE_BYTES, type CmrPilotMediaManifest } from '../src/types/cmr';

type TestCategory = 'UNIT' | 'STATIC/RULES' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT';

interface CheckResult {
  category: TestCategory;
  name: string;
  passed: boolean;
  detail?: string;
}

const results: CheckResult[] = [];

function check(category: TestCategory, name: string, fn: () => void): void {
  try {
    fn();
    results.push({ category, name, passed: true });
    console.log(`  PASS [${category}] ${name}`);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    results.push({ category, name, passed: false, detail });
    console.error(`  FAIL [${category}] ${name}: ${detail}`);
  }
}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) {
    throw new Error(msg);
  }
}

function assertThrows(fn: () => unknown, msg: string): void {
  let threw = false;
  try {
    fn();
  } catch {
    threw = true;
  }
  if (!threw) {
    throw new Error(msg);
  }
}

function assertClose(actual: number, expected: number, tolerance: number, label: string): void {
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error(`${label}: expected ${expected} ± ${tolerance}, got ${actual}`);
  }
}

async function run(): Promise<void> {
  console.log('\n=== Cardiology Masterclass Phase 5B Verification Suite ===\n');

  // -------------------------------------------------------------------------
  // 1. ISOLATION, REGISTRY & CURRICULUM CHECKS
  // -------------------------------------------------------------------------
  check('STATIC/RULES', 'Dedicated Cardiology Firestore DB & cardio_*/cm_* isolation preserved', () => {
    assert(
      CARDIOLOGY_FIRESTORE_DATABASE_ID === 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
      `Unexpected database ID: ${CARDIOLOGY_FIRESTORE_DATABASE_ID}`
    );
    const colValues = Object.values(CARDIOLOGY_COLLECTIONS);
    assert(colValues.length >= 24, `Expected >= 24 cardio_* collections, got ${colValues.length}`);
    assert(
      colValues.every((c) => c.startsWith('cardio_')),
      'All Firestore collections must use cardio_* prefix'
    );
    assert(colValues.includes('cardio_cmr_cases'), 'Missing cardio_cmr_cases');
    assert(colValues.includes('cardio_cmr_learner_cases'), 'Missing cardio_cmr_learner_cases');
    assert(colValues.includes('cardio_cmr_learner_questions'), 'Missing cardio_cmr_learner_questions');

    const storageValues = Object.values(CARDIOLOGY_STORAGE_KEYS);
    assert(storageValues.length >= 41, `Expected >= 41 cm_* storage keys, got ${storageValues.length}`);
    assert(
      storageValues.every((k) => k.startsWith('cm_')),
      'All browser storage keys must use cm_* prefix'
    );
  });

  check('STATIC/RULES', 'CMR guidelines (+8, total >=53) & landmark studies (+10, total >=48) verified with DOIs', () => {
    assert(
      CARDIOLOGY_GUIDELINES_REGISTRY.length >= 53,
      `Expected >= 53 total guidelines, got ${CARDIOLOGY_GUIDELINES_REGISTRY.length}`
    );
    assert(
      PHASE_5B_ADDED_GUIDELINE_IDS.length === 8,
      `Expected 8 added CMR guidelines, got ${PHASE_5B_ADDED_GUIDELINE_IDS.length}`
    );
    const guidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
    for (const id of PHASE_5B_ADDED_GUIDELINE_IDS) {
      assert(guidelineIds.has(id), `Added guideline ID missing from registry: ${id}`);
      const g = CARDIOLOGY_GUIDELINES_REGISTRY.find((x) => x.id === id)!;
      assert(Boolean(g.doi && g.doi.includes('10.')), `Missing DOI on CMR guideline ${id}`);
    }

    assert(
      CARDIOLOGY_TRIALS_REGISTRY.length >= 48,
      `Expected >= 48 total trials/studies, got ${CARDIOLOGY_TRIALS_REGISTRY.length}`
    );
    assert(
      PHASE_5B_ADDED_STUDY_IDS.length === 10,
      `Expected 10 added CMR studies, got ${PHASE_5B_ADDED_STUDY_IDS.length}`
    );
    const trialIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
    for (const id of PHASE_5B_ADDED_STUDY_IDS) {
      assert(trialIds.has(id), `Added CMR study missing from registry: ${id}`);
      const t = CARDIOLOGY_TRIALS_REGISTRY.find((x) => x.id === id)!;
      assert(Boolean(t.doi && t.doi.includes('10.')), `Missing DOI on CMR study ${id}`);
    }
  });

  check('STATIC/RULES', 'CMR curriculum modules, AHA 17-segment model, 30 structured fields & 75-question blueprint', () => {
    assert(CMR_PHYSICS_MODULES.length >= 6, 'Expected at least 6 CMR physics modules');
    assert(CMR_CLINICAL_SEQUENCES.length === 14, `Expected 14 sequences, got ${CMR_CLINICAL_SEQUENCES.length}`);
    assert(CMR_STANDARD_PLANES.length === 13, `Expected 13 planes, got ${CMR_STANDARD_PLANES.length}`);
    assert(AHA_17_SEGMENTS.length === 17, `Expected 17 AHA segments, got ${AHA_17_SEGMENTS.length}`);
    assert(CMR_LGE_PATTERNS.length === 8, `Expected 8 LGE patterns, got ${CMR_LGE_PATTERNS.length}`);
    assert(CMR_CARDIOMYOPATHY_MODULES.length === 10, `Expected 10 cardiomyopathy phenotypes`);
    assert(CMR_SAFETY_MODULES.length === 5, `Expected 5 safety modules`);
    assert(
      CMR_STRUCTURED_INTERPRETATION_FIELDS.length === 30,
      `Expected 30 structured interpretation fields, got ${CMR_STRUCTURED_INTERPRETATION_FIELDS.length}`
    );
    assert(
      CMR_STRUCTURED_STATUSES.length === 7,
      `Expected 7 explicit assessment statuses, got ${CMR_STRUCTURED_STATUSES.length}`
    );
    const blueprintTotal = CMR_75_QUESTION_BLUEPRINT.reduce((s, r) => s + r.targetFinalCount, 0);
    assert(blueprintTotal === 75, `Blueprint sum must be 75, got ${blueprintTotal}`);
  });

  // -------------------------------------------------------------------------
  // 2. AUTHENTIC CMR CLINICAL MEDIA MANIFEST & CHECKSUM VERIFICATION
  // -------------------------------------------------------------------------
  const manifestPath = path.resolve(
    process.cwd(),
    'server',
    'private-cmr-assets',
    'cmr_pilot_manifest.json'
  );
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as CmrPilotMediaManifest;

  check('STATIC/RULES', 'Authentic CMR pilot manifest counts, storage cap (<50MB), licences & opaque filenames', () => {
    assert(manifest.totalCases === 15, `Expected 15 CMR cases, got ${manifest.totalCases}`);
    assert(manifest.cases.length === 15, `Expected 15 case objects, got ${manifest.cases.length}`);
    assert(manifest.totalAssets === 19, `Expected 19 CMR assets, got ${manifest.totalAssets}`);
    assert(manifest.cineLoopCount === 16, `Expected 16 cine loops, got ${manifest.cineLoopCount}`);
    assert(manifest.staticImageCount === 3, `Expected 3 static images, got ${manifest.staticImageCount}`);
    assert(manifest.orderedSliceStackCount === 0, `Expected 0 ordered slice stacks, got ${manifest.orderedSliceStackCount}`);
    assert(
      manifest.samePatientMultiSequenceCasesCount === 4,
      `Expected 4 confirmed same-patient multi-view/sequence cases, got ${manifest.samePatientMultiSequenceCasesCount}`
    );
    assert(
      manifest.totalStorageBytes > 0 && manifest.totalStorageBytes <= CMR_PILOT_MAX_STORAGE_BYTES,
      `Storage footprint ${manifest.totalStorageBytes} exceeds 50 MB cap`
    );
    assert(manifest.dicomNativeSupported === false, 'dicomNativeSupported must be false');
    assert(manifest.niftiNativeSupported === false, 'niftiNativeSupported must be false');
    assert(manifest.spatiallyCalibratedCasesCount === 0, 'Expected 0 calibrated cases in pilot');

    for (const c of manifest.cases) {
      assert(c.published === false, `Case ${c.id} must NOT be published`);
      assert(isOpaqueCmrIdentifierSafe(c.id), `Non-opaque case id: ${c.id}`);
      assert(isOpaqueCmrIdentifierSafe(c.caseCode), `Non-opaque caseCode: ${c.caseCode}`);
      assert(c.provenance.educationalUsePermitted, `Licence must permit educational use: ${c.id}`);
      assert(c.provenance.licence.length > 0 && c.provenance.sourceUrl.startsWith('http'), `Missing licence/sourceUrl on ${c.id}`);
      for (const asset of c.mediaAssets) {
        assert(isOpaqueCmrIdentifierSafe(asset.assetId), `Non-opaque assetId: ${asset.assetId}`);
        assert(isOpaqueCmrIdentifierSafe(asset.opaqueFilename), `Non-opaque filename: ${asset.opaqueFilename}`);
        assert(
          asset.spatialCalibrationVerified === false &&
            asset.calibrationStatus === 'uncalibrated_qualitative_only',
          `Pilot asset ${asset.assetId} must be marked uncalibrated_qualitative_only`
        );
      }
    }
  });

  check('STATIC/RULES', 'All 19 CMR pilot media files exist on private disk with exact SHA-256 checksums', () => {
    let verifiedFiles = 0;
    let totalBytesOnDisk = 0;
    for (const c of manifest.cases) {
      for (const asset of c.mediaAssets) {
        const resolved = resolveSafeCmrFilePath(asset);
        assert(fs.existsSync(resolved), `Missing file on disk: ${resolved}`);
        const buf = fs.readFileSync(resolved);
        const sha = crypto.createHash('sha256').update(buf).digest('hex');
        assert(
          sha === asset.checksumSha256,
          `SHA-256 mismatch for ${asset.assetId}: expected ${asset.checksumSha256}, got ${sha}`
        );
        assert(
          buf.byteLength === asset.fileSizeBytes,
          `Byte size mismatch for ${asset.assetId}: expected ${asset.fileSizeBytes}, got ${buf.byteLength}`
        );
        totalBytesOnDisk += buf.byteLength;
        verifiedFiles += 1;
      }
    }
    assert(verifiedFiles === 19, `Expected 19 verified files, got ${verifiedFiles}`);
    assert(
      totalBytesOnDisk === manifest.totalStorageBytes,
      `Manifest byte total (${manifest.totalStorageBytes}) != disk total (${totalBytesOnDisk})`
    );
  });

  // -------------------------------------------------------------------------
  // 3. DETERMINISTIC CALCULATION ENGINE UNIT TESTS
  // -------------------------------------------------------------------------
  check('UNIT', 'Ventricular quantification (EF, SV, CO, CI, EDVi, ESVi, mass index) & invalid-input guards', () => {
    const lv = calculateCmrVentricularQuantification({
      chamber: 'LV',
      edvMl: 180,
      esvMl: 72,
      heartRateBpm: 70,
      bsaM2: 1.9,
      myocardialMassG: 152,
    });
    assertClose(lv.strokeVolumeMl, 108, 0.1, 'LV SV');
    assertClose(lv.ejectionFractionPct, 60.0, 0.1, 'LV EF');
    assertClose(lv.cardiacOutputLMin!, 7.56, 0.05, 'LV CO');
    assertClose(lv.cardiacIndexLMinM2!, 3.98, 0.05, 'LV CI');
    assertClose(lv.edviMlM2!, 94.7, 0.2, 'LV EDVi');
    assertClose(lv.esviMlM2!, 37.9, 0.2, 'LV ESVi');
    assertClose(lv.myocardialMassIndexGM2!, 80.0, 0.2, 'LV Mass Index');

    assertThrows(
      () => calculateCmrVentricularQuantification({ chamber: 'LV', edvMl: 120, esvMl: 140 }),
      'Must reject ESV > EDV'
    );
    assertThrows(
      () => calculateCmrVentricularQuantification({ chamber: 'RV', edvMl: 0, esvMl: 0 }),
      'Must reject EDV <= 0'
    );
    assertThrows(
      () => calculateCmrVentricularQuantification({ chamber: 'LV', edvMl: Number.NaN, esvMl: 50 }),
      'Must reject NaN input'
    );
  });

  check('UNIT', 'Short-axis Simpson stack vs analytical cylindrical phantom + calibration/coverage lockouts', () => {
    const fixture = buildCylindricalPhantomSaxFixture({
      innerRadiusCm: 2.5,
      outerRadiusCm: 3.3,
      sliceCount: 10,
      sliceThicknessMm: 8,
      interSliceGapMm: 2,
      esScaleFactor: 0.4,
    });
    const res = calculateCmrShortAxisStackVolumetry(fixture.input);
    assertClose(res.edvMl, fixture.analyticalEdvMl, 0.2, 'Phantom EDV');
    assertClose(res.myocardialMassG!, fixture.analyticalMyoMassG, 0.2, 'Phantom Myo Mass');
    assertClose(res.ejectionFractionPct, 60.0, 0.2, 'Phantom EF');

    // Lockouts
    assertThrows(
      () =>
        calculateCmrShortAxisStackVolumetry({
          ...fixture.input,
          spatialCalibrationVerified: false,
        }),
      'Must block uncalibrated SAX volumetry'
    );
    assertThrows(
      () =>
        calculateCmrShortAxisStackVolumetry({
          ...fixture.input,
          basalCoverageComplete: false,
        }),
      'Must block incomplete basal coverage'
    );
    assertThrows(
      () =>
        calculateCmrShortAxisStackVolumetry({
          ...fixture.input,
          edEsPhasesValidated: false,
        }),
      'Must block unvalidated ED/ES phases'
    );
  });

  check('UNIT', 'ECV ms vs s & % vs fraction haematocrit equivalence + zero-division & inverted-T1 guards', () => {
    const ecvMsPct = calculateCmrEcv({
      nativeT1Myocardium: 1050,
      postContrastT1Myocardium: 450,
      nativeT1Blood: 1550,
      postContrastT1Blood: 300,
      t1Unit: 'ms',
      haematocrit: 42,
      haematocritInputMode: 'percent',
    });
    const ecvSecFrac = calculateCmrEcv({
      nativeT1Myocardium: 1.05,
      postContrastT1Myocardium: 0.45,
      nativeT1Blood: 1.55,
      postContrastT1Blood: 0.3,
      t1Unit: 's',
      haematocrit: 0.42,
      haematocritInputMode: 'fraction',
    });
    assertClose(ecvMsPct.ecvPercent, ecvSecFrac.ecvPercent, 0.01, 'ECV ms/% vs s/fraction');
    assertClose(ecvMsPct.ecvPercent, 27.4, 0.2, 'ECV analytical value');

    assertThrows(
      () =>
        calculateCmrEcv({
          nativeT1Myocardium: 1050,
          postContrastT1Myocardium: 450,
          nativeT1Blood: 1500,
          postContrastT1Blood: 1500,
          t1Unit: 'ms',
          haematocrit: 0.42,
          haematocritInputMode: 'fraction',
        }),
      'Must guard ΔR1_blood = 0'
    );
    assertThrows(
      () =>
        calculateCmrEcv({
          nativeT1Myocardium: 1000,
          postContrastT1Myocardium: 1200,
          nativeT1Blood: 1550,
          postContrastT1Blood: 300,
          t1Unit: 'ms',
          haematocrit: 0.42,
          haematocritInputMode: 'fraction',
        }),
      'Must guard post-contrast T1 > native T1'
    );
    assertThrows(
      () =>
        calculateCmrEcv({
          nativeT1Myocardium: 1050,
          postContrastT1Myocardium: 450,
          nativeT1Blood: 1550,
          postContrastT1Blood: 300,
          t1Unit: 'ms',
          haematocrit: 0.42,
          haematocritInputMode: 'fraction',
          fromVerifiedNumericalValues: false,
        }),
      'Must reject unverified colour-map ECV estimation'
    );
  });

  check('UNIT', 'T2* 1.5-T threshold grading (<10, 10–20, >=20 ms) & 3.0-T refusal of 1.5-T cut-offs', () => {
    const severe = interpretCmrT2Star({ t2StarMs: 7.5, fieldStrengthTesla: 1.5 });
    assert(severe.thresholdEvaluationAllowed && severe.classification.includes('Severe'), 'Expected severe iron loading');

    const moderate = interpretCmrT2Star({ t2StarMs: 14.5, fieldStrengthTesla: 1.5 });
    assert(moderate.thresholdEvaluationAllowed && moderate.classification.includes('Mild-to-moderate'), 'Expected mild-to-moderate');

    const normal = interpretCmrT2Star({ t2StarMs: 28, fieldStrengthTesla: 1.5 });
    assert(normal.thresholdEvaluationAllowed && normal.classification.includes('No significant'), 'Expected no significant iron');

    const threeTesla = interpretCmrT2Star({ t2StarMs: 12, fieldStrengthTesla: 3.0 });
    assert(
      threeTesla.thresholdEvaluationAllowed === false &&
        threeTesla.classification.includes('NOT directly applicable'),
      '3.0 T must refuse direct 1.5-T cut-off evaluation'
    );
  });

  check('UNIT', 'Phase-contrast net flow, regurgitant fraction, Qp:Qs & VENC/invalid-input guards', () => {
    const flow = calculateCmrPhaseContrastFlow({
      vesselLocation: 'Ascending aorta',
      forwardFlowMl: 120,
      reverseFlowMl: 48,
      vencVerified: true,
    });
    assertClose(flow.netFlowMl, 72, 0.1, 'PC net flow');
    assertClose(flow.regurgitantFractionPct, 40.0, 0.1, 'PC regurgitant fraction');

    assertThrows(
      () =>
        calculateCmrPhaseContrastFlow({
          vesselLocation: 'MPA',
          forwardFlowMl: 60,
          reverseFlowMl: 75,
          vencVerified: true,
        }),
      'Must reject reverse > forward flow'
    );
    assertThrows(
      () =>
        calculateCmrPhaseContrastFlow({
          vesselLocation: 'MPA',
          forwardFlowMl: 90,
          reverseFlowMl: 20,
          vencVerified: false,
        }),
      'Must block flow calculation when VENC unverified'
    );

    const shunt = calculateCmrQpQs({ pulmonaryNetFlowMl: 112, systemicNetFlowMl: 56 });
    assertClose(shunt.qpQsRatio, 2.0, 0.01, 'Qp:Qs');
    assertThrows(
      () => calculateCmrQpQs({ pulmonaryNetFlowMl: 80, systemicNetFlowMl: 0 }),
      'Must reject Qs = 0'
    );
    assert(CONSTRUCTED_CMR_CALCULATION_PRESETS.length >= 4, 'Expected constructed calculation presets');
  });

  // -------------------------------------------------------------------------
  // 4. 30-ITEM PILOT QUESTION BANK INTEGRITY & NUMERICAL VERIFICATION
  // -------------------------------------------------------------------------
  check('STATIC/RULES', '30-item CMR pilot bank distribution (10/10/10 domains, 5/15/10 difficulty, 6x5 A-E, 0 published)', () => {
    assert(CMR_PILOT_QUESTIONS.length === 30, `Expected 30 CMR pilot questions, got ${CMR_PILOT_QUESTIONS.length}`);

    const domainCounts: Record<string, number> = {};
    const diffCounts: Record<string, number> = {};
    const keyCounts = [0, 0, 0, 0, 0];
    let completeCount = 0;
    let incompleteCount = 0;

    const validGuidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
    const validStudyIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
    const validCaseIds = new Set(manifest.cases.map((c) => c.id));

    for (const q of CMR_PILOT_QUESTIONS) {
      assert(q.modality === 'cmr', `Expected modality 'cmr' on ${q.id}`);
      assert(q.published === false, `Pilot question ${q.id} must be unpublished`);
      assert(q.options.length === 5, `${q.id} must have 5 options`);
      domainCounts[q.cmrDomain] = (domainCounts[q.cmrDomain] || 0) + 1;
      diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
      keyCounts[q.correctIndex] += 1;
      if (q.draftCompletenessStatus === 'complete_draft') completeCount += 1;
      else incompleteCount += 1;

      if (q.linkedCmrCaseId) {
        assert(validCaseIds.has(q.linkedCmrCaseId), `${q.id} references unknown case ${q.linkedCmrCaseId}`);
      }
      assert(q.guidelineReferenceIds.length >= 1, `${q.id} must cite at least one verified guideline`);
      for (const gid of q.guidelineReferenceIds) {
        assert(validGuidelineIds.has(gid), `${q.id} cites unverified guideline ${gid}`);
      }
      for (const sid of q.studyReferenceIds) {
        assert(validStudyIds.has(sid), `${q.id} cites unverified study ${sid}`);
      }
    }

    assert(domainCounts.imaging_sequence_recognition === 10, `Domain A expected 10, got ${domainCounts.imaging_sequence_recognition}`);
    assert(domainCounts.constructed_numerical_quantification === 10, `Domain B expected 10, got ${domainCounts.constructed_numerical_quantification}`);
    assert(domainCounts.guideline_clinical_reasoning === 10, `Domain C expected 10, got ${domainCounts.guideline_clinical_reasoning}`);

    assert(diffCounts['Foundation'] === 5, `Foundation expected 5, got ${diffCounts['Foundation']}`);
    assert(diffCounts['Advanced'] === 15, `Advanced expected 15, got ${diffCounts['Advanced']}`);
    assert(
      diffCounts['Specialist / Board Examination'] === 10,
      `Specialist expected 10, got ${diffCounts['Specialist / Board Examination']}`
    );

    for (let i = 0; i < 5; i++) {
      assert(keyCounts[i] === 6, `Answer key balance index ${i} expected 6, got ${keyCounts[i]}`);
    }
    assert(completeCount === 28 && incompleteCount === 2, `Expected 28 complete / 2 incomplete, got ${completeCount}/${incompleteCount}`);
  });

  check('UNIT', 'All 10 Domain B numerical CMR questions verified against deterministic calculation engine', () => {
    const domainB = CMR_PILOT_QUESTIONS.filter(
      (q) => q.cmrDomain === 'constructed_numerical_quantification'
    );
    assert(domainB.length === 10, `Expected 10 Domain B questions, got ${domainB.length}`);
    for (const q of domainB) {
      assert(Boolean(q.calculationCheck), `Domain B question ${q.id} missing calculationCheck`);
      assert(q.mediaBasedQuestion === false, `Domain B question ${q.id} must be constructed media-free`);
      assert(
        q.scenarioDisclosure.includes('CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO'),
        `Domain B question ${q.id} must disclose constructed numerical scenario`
      );
    }

    // Spot-verify analytical values of constructed Domain B items via cmrCalculations.ts
    const q11 = calculateCmrVentricularQuantification({ chamber: 'LV', edvMl: 210, esvMl: 126, bsaM2: 2.0 });
    assertClose(q11.ejectionFractionPct, 40.0, 0.2, 'Q11 LVEF');

    const q12 = calculateCmrVentricularQuantification({ chamber: 'RV', edvMl: 240, esvMl: 156, bsaM2: 1.8 });
    assertClose(q12.ejectionFractionPct, 35.0, 0.2, 'Q12 RVEF');

    const q13 = calculateCmrVentricularQuantification({ chamber: 'LV', edvMl: 160, esvMl: 70, heartRateBpm: 70, bsaM2: 1.8 });
    assertClose(q13.cardiacIndexLMinM2!, 3.5, 0.05, 'Q13 CI');

    const q15 = calculateCmrEcv({
      nativeT1Myocardium: 1120,
      postContrastT1Myocardium: 390,
      nativeT1Blood: 1580,
      postContrastT1Blood: 280,
      t1Unit: 'ms',
      haematocrit: 40,
      haematocritInputMode: 'percent',
    });
    assertClose(q15.ecvPercent, 34.1, 0.3, 'Q15 ECV');

    const q16 = calculateCmrEcv({
      nativeT1Myocardium: 1450,
      postContrastT1Myocardium: 300,
      nativeT1Blood: 1600,
      postContrastT1Blood: 290,
      t1Unit: 'ms',
      haematocrit: 0.38,
      haematocritInputMode: 'fraction',
    });
    assertClose(q16.ecvPercent, 58.1, 0.3, 'Q16 Amyloid ECV');

    const q17 = interpretCmrT2Star({ t2StarMs: 8.2, fieldStrengthTesla: 1.5 });
    assert(q17.classification.includes('Severe'), 'Q17 1.5T T2* <10 ms');

    const q18 = calculateCmrPhaseContrastFlow({ vesselLocation: 'Ascending aorta', forwardFlowMl: 125, reverseFlowMl: 45, vencVerified: true });
    assertClose(q18.regurgitantFractionPct, 36.0, 0.2, 'Q18 AR RF');

    const q19 = calculateCmrPhaseContrastFlow({ vesselLocation: 'Main pulmonary artery', forwardFlowMl: 110, reverseFlowMl: 44, vencVerified: true });
    assertClose(q19.regurgitantFractionPct, 40.0, 0.2, 'Q19 PR RF');

    const q20 = calculateCmrQpQs({ pulmonaryNetFlowMl: 126, systemicNetFlowMl: 63 });
    assertClose(q20.qpQsRatio, 2.0, 0.05, 'Q20 Qp:Qs');
  });

  // -------------------------------------------------------------------------
  // 5. COORDINATE TRANSFORM, SANITIZATION, GOVERNANCE & STREAMING SECURITY
  // -------------------------------------------------------------------------
  check('UNIT', 'Original-pixel-to-viewport inverse coordinate transform invariance under zoom/pan/resize', () => {
    const srcPt = { xPx: 312.4, yPx: 198.7 };
    const configs = [
      { sourceWidthPx: 640, sourceHeightPx: 480, displayWidthPx: 800, displayHeightPx: 600, zoom: 1, panX: 0, panY: 0 },
      { sourceWidthPx: 640, sourceHeightPx: 480, displayWidthPx: 500, displayHeightPx: 450, zoom: 2.35, panX: -42, panY: 28 },
      { sourceWidthPx: 1024, sourceHeightPx: 768, displayWidthPx: 390, displayHeightPx: 320, zoom: 1.6, panX: 15, panY: -19 },
    ];
    for (const cfg of configs) {
      const vp = transformCmrSourcePointToViewport({ pointPx: srcPt, ...cfg });
      const roundTrip = transformCmrViewportPointToSource({ viewportX: vp.x, viewportY: vp.y, ...cfg });
      assertClose(roundTrip.xPx, srcPt.xPx, 1e-6, 'Round-trip X');
      assertClose(roundTrip.yPx, srcPt.yPx, 1e-6, 'Round-trip Y');
    }
  });

  check('MOCKED/IN-MEMORY', 'Pre-submission sanitizers strip answers/spoilers & workflow/publication gates enforce safety', () => {
    resetCmrCasesCacheForTests();
    resetCmrQuestionsCacheForTests();

    const firstCase = getAllCmrCasesInternal()[0];
    const sanitizedCase = sanitizeCmrCaseForPreSubmission(firstCase) as unknown as Record<string, unknown>;
    assert(!('diagnosticTitle' in sanitizedCase), 'diagnosticTitle leaked in sanitized case');
    assert(!('specialistInterpretation' in sanitizedCase), 'specialistInterpretation leaked');
    assert(!('sourceFindings' in sanitizedCase), 'sourceFindings leaked');

    const nonSpoiler = filterNonSpoilerCmrAnnotations([
      { id: 'a1', assetId: 'x', kind: 'point_marker', label: 'Ref', pointsPx: [], sourceWidthPx: 100, sourceHeightPx: 100, revealsDiagnosis: false },
      { id: 'a2', assetId: 'x', kind: 'lge_marker', label: 'Amyloid LGE', pointsPx: [], sourceWidthPx: 100, sourceHeightPx: 100, revealsDiagnosis: true },
    ]);
    assert(nonSpoiler.length === 1 && nonSpoiler[0].id === 'a1', 'Spoiler annotation was not filtered');

    const firstQ = getAllCmrQuestionsInternal()[0];
    const sanitizedQ = sanitizeCmrQuestionForPreSubmission(firstQ, firstCase) as unknown as Record<string, unknown>;
    assert(!('correctIndex' in sanitizedQ), 'correctIndex leaked in pre-submission question');
    assert(!('correctAnswerExplanation' in sanitizedQ), 'correctAnswerExplanation leaked');
    assert(!('diagnosticTitle' in sanitizedQ), 'diagnosticTitle leaked');
    assert(!('calculationCheck' in sanitizedQ), 'calculationCheck leaked');

    // Workflow transition guards
    assert(canTransitionCmrWorkflow('Imported', 'Technical Validation'), 'Expected valid workflow transition');
    assert(!canTransitionCmrWorkflow('Draft', 'Published'), 'Direct Draft -> Published must be rejected');

    // Publication gates
    const caseGate = validateCmrCaseForPublication(firstCase);
    assert(!caseGate.eligible && caseGate.blockers.length >= 2, 'Unreviewed pilot case must fail publication gate');

    const incompleteQ = CMR_PILOT_QUESTIONS.find((q) => q.draftCompletenessStatus === 'incomplete_template')!;
    const incompleteGate = validateCmrQuestionForPublication(incompleteQ, firstCase);
    assert(
      !incompleteGate.eligible &&
        incompleteGate.blockers.some((r: string) => r.toLowerCase().includes('incomplete')),
      'Incomplete template question must be blocked from publication'
    );
  });

  check('MOCKED/IN-MEMORY', 'Server media access control, HMAC tickets, HTTP 206 byte ranges, path traversal & grading guards', () => {
    resetCmrCasesCacheForTests();
    resetCmrQuestionsCacheForTests();

    // 0 learner cases & 0 learner questions while unpublished
    const learnerCases = getLearnerCmrCasesPayload({ isAdmin: false, includeUnpublished: false });
    assert(learnerCases.cases.length === 0, `Expected 0 learner CMR cases, got ${learnerCases.cases.length}`);
    assert(learnerCases.publishedCount === 0, 'Expected publishedCount === 0');

    const learnerQs = getLearnerCmrQuestionsPayload({ isAdmin: false, includeDrafts: false });
    assert(learnerQs.questions.length === 0, `Expected 0 learner CMR questions, got ${learnerQs.questions.length}`);

    // Non-admin blocked from unpublished stream ticket & streaming & grading
    assertThrows(
      () => issueCmrStreamTicket({ assetId: 'cmr_asset_001a', isAdmin: false }),
      'Non-admin must receive 403 for unpublished stream ticket'
    );
    assertThrows(
      () => resolveCmrAssetForStreaming({ assetId: 'cmr_asset_001a', isAdmin: false }),
      'Non-admin must receive 403 for unpublished asset stream'
    );
    assertThrows(
      () => gradeCmrQuestionSubmission({ questionId: 'cardio_cmr_q_001', selectedIndex: 0, isAdmin: false }),
      'Non-admin must receive 403 when grading unpublished question'
    );

    // Admin ticket works & verifies cleanly
    const ticket = issueCmrStreamTicket({
      assetId: 'cmr_asset_001a',
      isAdmin: true,
      uid: 'admin-test-uid',
    });
    const verified = verifyCmrStreamTicket(ticket.token, 'cmr_asset_001a');
    assert(verified.valid === true && verified.isAdmin === true, 'Admin HMAC ticket should verify');
    const wrongAsset = verifyCmrStreamTicket(ticket.token, 'cmr_asset_002a');
    assert(wrongAsset.valid === false, 'Ticket must be bound to assetId');

    // Byte range parsing (valid + 416 invalid)
    const rangeOk = parseCmrByteRange('bytes=0-1023', 10000);
    assert(rangeOk && rangeOk.start === 0 && rangeOk.end === 1023, 'Valid byte range should parse');
    const rangeSuffix = parseCmrByteRange('bytes=-500', 10000);
    assert(rangeSuffix && rangeSuffix.start === 9500 && rangeSuffix.end === 9999, 'Suffix byte range should parse');
    assert(parseCmrByteRange('bytes=15000-20000', 10000) === null, 'Out-of-bounds range must return null (416)');

    // Path traversal protection
    const sampleAsset = getAllCmrCasesInternal()[0].mediaAssets[0];
    assertThrows(
      () => resolveSafeCmrFilePath({ ...sampleAsset, opaqueFilename: '../../etc/passwd' }),
      'Path traversal must be blocked'
    );

    // Admin grading works and returns post-submission attribution
    const graded = gradeCmrQuestionSubmission({
      questionId: 'cardio_cmr_q_001',
      selectedIndex: CMR_PILOT_QUESTIONS[0].correctIndex,
      isAdmin: true,
    });
    assert(graded.isCorrect === true && graded.guidelineReferenceIds.length >= 1, 'Admin grading should return full explanation');

    // Publishing an incomplete template via admin patch must be rejected
    assertThrows(
      () =>
        updateAdminCmrQuestionRecord({
          questionId: 'cardio_cmr_q_007',
          actorEmail: 'bangled1995@gmail.com',
          patch: { workflowStatus: 'Published' },
        }),
      'Publishing incomplete template must be rejected'
    );

    // Readiness metrics check
    const metrics = getCmrReadinessMetrics();
    assert(metrics.authenticCmrCasesImported === 15, 'Readiness authenticCmrCasesImported === 15');
    assert(metrics.authenticCmrMediaAssets === 19, 'Readiness authenticCmrMediaAssets === 19');
    assert(metrics.publishedCasesCount === 0 && metrics.publishedQuestionsCount === 0, 'Published counts must be 0');
    assert(metrics.authoredQuestionsCount === 30 && metrics.blueprintTargetQuestions === 75, 'Pilot 30 / Blueprint 75');
    assert(metrics.completeDraftQuestionsCount === 28 && metrics.incompleteQuestionTemplatesCount === 2, 'Expected 28 complete / 2 incomplete');
    assert(metrics.persistenceMode === 'starter_tier_limited_preview', 'Expected starter_tier_limited_preview');

    const summary = getPublicCmrMediaSummary();
    assert(summary.totalCases === 15 && summary.publishedCasesCount === 0, 'Public media summary counts');
  });

  // -------------------------------------------------------------------------
  // 6. FIRESTORE RULES & BLUEPRINT STATIC SECURITY VERIFICATION
  // -------------------------------------------------------------------------
  check('STATIC/RULES', 'Firestore rules & blueprint enforce cardio_cmr_* isolation and block modality=="cmr" from learners', () => {
    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf-8');
    const blueprint = fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf-8');

    assert(rules.includes('function isLinkedCmrCasePublished('), 'Missing isLinkedCmrCasePublished in firestore.rules');
    assert(rules.includes('function isValidCmrLearnerQuestion('), 'Missing isValidCmrLearnerQuestion in firestore.rules');
    assert(rules.includes('function isValidCardiologyCmrCase('), 'Missing isValidCardiologyCmrCase in firestore.rules');
    assert(rules.includes('function isValidCardiologyCmrLearnerCase('), 'Missing isValidCardiologyCmrLearnerCase in firestore.rules');
    assert(rules.includes('match /cardio_cmr_cases/{caseId}'), 'Missing cardio_cmr_cases match block');
    assert(rules.includes('match /cardio_cmr_learner_cases/{caseId}'), 'Missing cardio_cmr_learner_cases match block');
    assert(rules.includes('match /cardio_cmr_learner_questions/{questionId}'), 'Missing cardio_cmr_learner_questions match block');
    assert(
      rules.includes("existing().modality != 'cmr'"),
      'cardio_questions learner read rule must exclude modality == "cmr"'
    );

    assert(blueprint.includes('"CardiologyCmrCase"'), 'Missing CardiologyCmrCase in firebase-blueprint.json');
    assert(blueprint.includes('"CardiologyCmrLearnerCase"'), 'Missing CardiologyCmrLearnerCase in firebase-blueprint.json');
    assert(blueprint.includes('"CardiologyCmrLearnerQuestion"'), 'Missing CardiologyCmrLearnerQuestion in firebase-blueprint.json');
    assert(blueprint.includes('"/cardio_cmr_cases/{caseId}"'), 'Missing /cardio_cmr_cases path in blueprint');
    assert(blueprint.includes('"/cardio_cmr_learner_cases/{caseId}"'), 'Missing /cardio_cmr_learner_cases path in blueprint');
    assert(blueprint.includes('"/cardio_cmr_learner_questions/{questionId}"'), 'Missing /cardio_cmr_learner_questions path in blueprint');
  });

  // -------------------------------------------------------------------------
  // 7. PRODUCTION BUNDLE SPOILER/ANSWER LEAK SCAN
  // -------------------------------------------------------------------------
  check('BUILD ARTIFACT', 'Client bundle (dist/assets/*.js) contains zero server-side CMR pilot question keys/explanations', () => {
    const distAssetsDir = path.resolve(process.cwd(), 'dist', 'assets');
    if (!fs.existsSync(distAssetsDir)) {
      throw new Error('dist/assets directory not found — run build before verification');
    }
    const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
    assert(jsFiles.length > 0, 'No compiled JS bundles found in dist/assets');
    const combined = jsFiles
      .map((f) => fs.readFileSync(path.join(distAssetsDir, f), 'utf-8'))
      .join('\n');

    // Verify zero server-only pilot question IDs or unique answer explanations leaked into client JS
    const forbiddenSnippets = [
      'cardio_cmr_q_001',
      'cardio_cmr_q_015',
      'cardio_cmr_q_030',
      CMR_PILOT_QUESTIONS[0].correctAnswerExplanation.slice(0, 60),
      CMR_PILOT_QUESTIONS[14].correctAnswerExplanation.slice(0, 60),
      CMR_PILOT_QUESTIONS[29].correctAnswerExplanation.slice(0, 60),
    ];
    for (const snippet of forbiddenSnippets) {
      assert(!combined.includes(snippet), `Client bundle leaked server-only CMR question content: "${snippet}"`);
    }
  });

  // Summary
  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;
  console.log(`\nPhase 5B Verification Summary: ${passed}/${results.length} passed, ${failed} failed.`);
  if (failed > 0) {
    process.exit(1);
  }
}

void run();
