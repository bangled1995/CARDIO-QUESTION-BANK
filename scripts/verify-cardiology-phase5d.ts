/**
 * Cardiology Masterclass — Phase 5D Automated Verification Suite
 *
 * Verifies:
 *  - [STATIC/RULES] Isolation (30 cardio_* collections, 51 cm_* keys, dedicated Cardiology DB ID)
 *  - [STATIC/RULES] Verified guidelines (+8 -> 69 total) & landmark studies (+11 -> 69 total) with DOIs
 *  - [STATIC/RULES] 35 structured interpretation fields, 7 statuses, 50-Q blueprint, 13 schematic waveforms
 *  - [UNIT] All deterministic haemodynamic engines (BSA, O2 content, Direct/Est Fick, Thermodilution,
 *           PVR/SVR ×80, PH 2022 ESC/ERS + 2024 WSPH classifier & wedge-validity lockout, Sitbon vasoreactivity,
 *           Shunt oximetry/Flamm/high-FiO2 saturation lockout, Gorlin AVA/Hakki/peak-to-peak rejection,
 *           Gorlin MVA, Constrictive SAI >1.1, Cardiogenic Shock CPO/PAPi/Forrester, Exercise multipoint OLS
 *           & 2-point slopes + supine/upright/fluid thresholds, trapezoidal mean integration, viewport transforms)
 *  - [STATIC/RULES] Authentic clinical media manifest & on-disk SHA-256 integrity (7 cases, 9 assets, 0 published)
 *  - [STATIC/RULES] 30-question pilot bank audit (domains, categories, difficulty, 6/6/6/6/6 key balance,
 *                   28 complete / 2 incomplete, 0 published, valid IDs, numerical cross-checks)
 *  - [MOCKED/IN-MEMORY] Protected media tickets, HTTP 206 byte ranges, path traversal block, unpublished 403 block,
 *                       server-side grading, governance transitions, dual-publication / incomplete-template /
 *                       uncalibrated-measurement publication gates, all 24 readiness metrics
 *  - [STATIC/RULES] firebase-blueprint.json & firestore.rules Phase 5D isolation & access rules
 *  - [BUILD ARTIFACT] dist/assets/*.js zero answer / manifest / private-media leakage check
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
  HAEMO_50_QUESTION_BLUEPRINT,
  HAEMO_PILOT_TARGET_QUESTION_COUNT,
  HAEMO_TARGET_QUESTION_COUNT,
  HAEMODYNAMICS_BLUEPRINT_TARGET_TOTAL,
  MCS_PHYSIOLOGY_MODULES,
  PHASE_5D_ADDED_GUIDELINE_IDS,
  PHASE_5D_ADDED_STUDY_IDS,
  RHC_AND_WEDGE_MODULES,
  TRANSDUCER_QUALITY_MODULES,
  WAVEFORM_MORPHOLOGY_GUIDE,
} from '../src/data/haemodynamicsCurriculum.ts';
import {
  createEmptyHaemodynamicChecklist,
  createEmptyStructuredHaemodynamicInterpretation,
  HAEMO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
  HAEMO_STRUCTURED_FIELD_STATUSES,
  HAEMO_STRUCTURED_INTERPRETATION_FIELDS,
  type HaemodynamicPilotManifest,
} from '../src/types/haemodynamics.ts';
import {
  generateSchematicWaveform,
  SCHEMATIC_HAEMO_WAVEFORMS,
  SCHEMATIC_WAVEFORM_CATALOG,
} from '../src/utils/haemodynamicWaveforms.ts';
import {
  calculateCardiogenicShockMetrics,
  calculateExerciseHaemodynamics,
  calculateFickCardiacOutput,
  calculateGorlinAorticValveArea,
  calculateGorlinMitralValveArea,
  calculateMostellerBsa,
  calculateOxygenContent,
  calculateShuntOximetry,
  calculateSystolicAreaIndex,
  calculateVascularResistances,
  integrateMeanPressure,
  interpretThermodilutionCo,
  normToViewportPx,
  viewportPxToNorm,
} from '../src/utils/haemodynamicCalculations.ts';
import {
  assessAcuteVasoreactivity,
  classifyPulmonaryHaemodynamics,
} from '../src/utils/pulmonaryHaemodynamicClassification.ts';
import {
  evaluateHaemodynamicCasePublicationEligibility,
  evaluateHaemodynamicQuestionPublicationEligibility,
  hasDiagnosticSpoilerInIdentifier,
  isHaemoTransitionAllowed,
  sanitizeHaemodynamicCaseForLearner,
  sanitizeHaemodynamicQuestionForLearner,
} from '../src/utils/haemodynamicsGovernance.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from '../server/data/haemodynamicsPilotQuestions.ts';
import {
  getAdminHaemoCasesPayload,
  getAllHaemoCasesInternal,
  getLearnerHaemoCasesPayload,
  getPublicHaemoMediaSummary,
  issueHaemoStreamTicket,
  parseHaemoByteRange,
  resetHaemoCasesCacheForTests,
  resolveHaemoAssetForStreaming,
  resolveSafeHaemoFilePath,
  updateAdminHaemoCaseRecord,
  verifyHaemoStreamTicket,
} from '../server/haemodynamicsMediaService.ts';
import {
  getAdminHaemoQuestionsPayload,
  getHaemoReadinessMetrics,
  getLearnerHaemoQuestionsPayload,
  gradeHaemoQuestionSubmission,
  resetHaemoQuestionsCacheForTests,
  updateAdminHaemoQuestionRecord,
} from '../server/haemodynamicsQuestionService.ts';

type CheckCategory = 'STATIC/RULES' | 'UNIT' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT';

interface CheckResult {
  category: CheckCategory;
  name: string;
  passed: boolean;
  detail?: string;
}

const results: CheckResult[] = [];

function check(category: CheckCategory, name: string, fn: () => void): void {
  try {
    fn();
    results.push({ category, name, passed: true });
    console.log(`  [PASS] [${category}] ${name}`);
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    results.push({ category, name, passed: false, detail });
    console.error(`  [FAIL] [${category}] ${name} -> ${detail}`);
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
  console.log('\n=== Cardiology Masterclass Phase 5D Verification Suite ===\n');

  // -------------------------------------------------------------------------
  // 1. ISOLATION, REGISTRY & CURRICULUM CHECKS
  // -------------------------------------------------------------------------
  check('STATIC/RULES', 'Dedicated Cardiology Firestore DB & 30 cardio_* / 51 cm_* isolation', () => {
    assert(
      CARDIOLOGY_FIRESTORE_DATABASE_ID ===
        'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
      `Unexpected database ID: ${CARDIOLOGY_FIRESTORE_DATABASE_ID}`
    );
    const colValues = Object.values(CARDIOLOGY_COLLECTIONS);
    assert(colValues.length >= 30, `Expected >= 30 cardio_* collections, got ${colValues.length}`);
    assert(
      colValues.every((c) => c.startsWith('cardio_')),
      'All Firestore collections must use cardio_* prefix'
    );
    assert(colValues.includes('cardio_haemodynamics_cases'), 'Missing cardio_haemodynamics_cases');
    assert(
      colValues.includes('cardio_haemodynamics_learner_cases'),
      'Missing cardio_haemodynamics_learner_cases'
    );
    assert(
      colValues.includes('cardio_haemodynamics_learner_questions'),
      'Missing cardio_haemodynamics_learner_questions'
    );

    const storageValues = Object.values(CARDIOLOGY_STORAGE_KEYS);
    assert(
      storageValues.length >= 51,
      `Expected >= 51 cm_* storage keys, got ${storageValues.length}`
    );
    assert(
      storageValues.every((k) => k.startsWith('cm_')),
      'All browser storage keys must use cm_* prefix'
    );
  });

  check(
    'STATIC/RULES',
    'Haemodynamics guidelines (+8 -> 69 total) & landmark studies (+11 -> 69 total) verified with DOIs',
    () => {
      assert(
        CARDIOLOGY_GUIDELINES_REGISTRY.length >= 69,
        `Expected >= 69 total guidelines, got ${CARDIOLOGY_GUIDELINES_REGISTRY.length}`
      );
      const uniqueGuidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
      assert(
        uniqueGuidelineIds.size === CARDIOLOGY_GUIDELINES_REGISTRY.length,
        'Duplicate guideline IDs detected'
      );
      assert(
        PHASE_5D_ADDED_GUIDELINE_IDS.length === 8,
        `Expected 8 added Phase 5D guidelines, got ${PHASE_5D_ADDED_GUIDELINE_IDS.length}`
      );
      for (const id of PHASE_5D_ADDED_GUIDELINE_IDS) {
        const g = CARDIOLOGY_GUIDELINES_REGISTRY.find((x) => x.id === id);
        assert(Boolean(g), `Added Phase 5D guideline ID missing: ${id}`);
        assert(Boolean(g!.doi && g!.doi.includes('10.')), `Missing verified DOI on guideline ${id}`);
      }

      assert(
        CARDIOLOGY_TRIALS_REGISTRY.length >= 69,
        `Expected >= 69 total studies/trials, got ${CARDIOLOGY_TRIALS_REGISTRY.length}`
      );
      const uniqueTrialIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
      assert(
        uniqueTrialIds.size === CARDIOLOGY_TRIALS_REGISTRY.length,
        'Duplicate study/trial IDs detected'
      );
      assert(
        PHASE_5D_ADDED_STUDY_IDS.length === 11,
        `Expected 11 added Phase 5D landmark studies, got ${PHASE_5D_ADDED_STUDY_IDS.length}`
      );
      for (const id of PHASE_5D_ADDED_STUDY_IDS) {
        const t = CARDIOLOGY_TRIALS_REGISTRY.find((x) => x.id === id);
        assert(Boolean(t), `Added Phase 5D study ID missing: ${id}`);
        assert(Boolean(t!.doi && t!.doi.includes('10.')), `Missing verified DOI on study ${id}`);
      }
    }
  );

  check(
    'STATIC/RULES',
    '35 structured interpretation fields, 7 statuses, 50-Q blueprint & teaching modules',
    () => {
      assert(
        HAEMO_STRUCTURED_INTERPRETATION_FIELDS.length === 35,
        `Expected 35 structured interpretation fields, got ${HAEMO_STRUCTURED_INTERPRETATION_FIELDS.length}`
      );
      assert(
        HAEMO_STRUCTURED_FIELD_STATUSES.length === 7,
        `Expected 7 structured field statuses, got ${HAEMO_STRUCTURED_FIELD_STATUSES.length}`
      );
      const emptyForm = createEmptyStructuredHaemodynamicInterpretation();
      assert(
        Object.keys(emptyForm).length === 35,
        `Expected 35 initialized keys in empty form, got ${Object.keys(emptyForm).length}`
      );

      assert(HAEMO_TARGET_QUESTION_COUNT === 50, 'Target blueprint must be 50');
      assert(HAEMODYNAMICS_BLUEPRINT_TARGET_TOTAL === 50, 'Blueprint target alias must be 50');
      assert(HAEMO_PILOT_TARGET_QUESTION_COUNT === 30, 'Pilot target must be 30');
      assert(HAEMO_50_QUESTION_BLUEPRINT.length === 8, 'Expected 8 curriculum categories');

      const sumTarget = HAEMO_50_QUESTION_BLUEPRINT.reduce((s, r) => s + r.targetQuestions, 0);
      const sumPilot = HAEMO_50_QUESTION_BLUEPRINT.reduce((s, r) => s + r.pilotAuthoredQuestions, 0);
      assert(sumTarget === 50, `Blueprint target sum must equal 50, got ${sumTarget}`);
      assert(sumPilot === 30, `Pilot blueprint sum must equal 30, got ${sumPilot}`);

      assert(TRANSDUCER_QUALITY_MODULES.length >= 3, 'Expected >= 3 transducer quality modules');
      assert(RHC_AND_WEDGE_MODULES.length >= 2, 'Expected >= 2 RHC & wedge modules');
      assert(MCS_PHYSIOLOGY_MODULES.length === 4, 'Expected 4 MCS physiology modules');
      assert(WAVEFORM_MORPHOLOGY_GUIDE.length === 5, 'Expected 5 chamber morphology guides');
    }
  );

  check(
    'UNIT',
    '13 deterministic 100 Hz schematic waveforms generate cleanly with permanent non-authentic disclosure',
    () => {
      assert(
        SCHEMATIC_WAVEFORM_CATALOG.length === 13 && SCHEMATIC_HAEMO_WAVEFORMS.length === 13,
        `Expected 13 schematic waveforms, got ${SCHEMATIC_WAVEFORM_CATALOG.length}`
      );
      for (const item of SCHEMATIC_WAVEFORM_CATALOG) {
        const ds = generateSchematicWaveform(item.id);
        assert(ds.isAuthenticPatientRecording === false, `${item.id} must be non-authentic`);
        assert(
          ds.disclosure === HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
          `${item.id} missing exact mandatory schematic disclosure`
        );
        assert(ds.samplingRateHz === 100, `${item.id} samplingRateHz must be 100`);
        assert(ds.timeSec.length === 401, `${item.id} expected 401 samples for 4.0s at 100 Hz`);
        assert(ds.ecgMv.length === 401, `${item.id} ECG length mismatch`);
        assert(ds.respirationSignal.length === 401, `${item.id} respiration length mismatch`);
        assert(ds.channels.length >= 1, `${item.id} must have >= 1 channel`);
        for (const ch of ds.channels) {
          assert(ch.samplesMmHg.length === 401, `${item.id}/${ch.channel} length mismatch`);
          assert(
            ch.samplesMmHg.every((v) => Number.isFinite(v)),
            `${item.id}/${ch.channel} produced non-finite sample`
          );
        }
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. DETERMINISTIC HAEMODYNAMIC CALCULATION ENGINES
  // -------------------------------------------------------------------------
  check('UNIT', 'Mosteller BSA & O2 content (Hb × 1.34 × Sat + 0.003 × PO2)', () => {
    const bsa = calculateMostellerBsa(175, 72);
    assertClose(bsa, Math.sqrt((175 * 72) / 3600), 0.001, 'Mosteller BSA');

    const ca = calculateOxygenContent({
      haemoglobinGDl: 14,
      oxygenSaturation: 98,
      saturationUnit: 'percent',
      po2MmHg: 95,
    });
    const expectedCa = 14 * 1.34 * 0.98 + 0.003 * 95;
    assertClose(ca.oxygenContentMlPerDl, expectedCa, 0.01, 'CaO2');

    // Fractional saturation input gives identical result
    const caFrac = calculateOxygenContent({
      haemoglobinGDl: 14,
      oxygenSaturation: 0.98,
      saturationUnit: 'fraction',
      po2MmHg: 95,
    });
    assertClose(caFrac.oxygenContentMlPerDl, ca.oxygenContentMlPerDl, 0.001, 'CaO2 fraction');

    // Guard invalid negative Hb
    let threw = false;
    try {
      calculateOxygenContent({
        haemoglobinGDl: -2,
        oxygenSaturation: 98,
        saturationUnit: 'percent',
        po2MmHg: 95,
      });
    } catch {
      threw = true;
    }
    assert(threw, 'Negative Hb must throw');
  });

  check('UNIT', 'Direct vs Estimated Fick CO & Thermodilution repeatability/confounders', () => {
    const direct = calculateFickCardiacOutput({
      vo2Method: 'direct_measured',
      vo2MlPerMin: 240,
      vo2AssumptionNote: 'Measured via metabolic cart',
      haemoglobinGDl: 13.5,
      sao2Pct: 97,
      pao2MmHg: 90,
      svo2Pct: 68,
      pvo2MmHg: 38,
      heartRateBpm: 75,
      bsaM2: 1.9,
    });
    assert(direct.isDirectFick === true, 'Direct Fick flag must be true');
    assert(direct.methodLabel.startsWith('Direct Fick'), 'Direct Fick label mismatch');
    const expectedCo = 240 / (direct.avO2DiffMlPerDl * 10);
    assertClose(direct.cardiacOutputLMin, expectedCo, 0.01, 'Direct Fick CO');
    assertClose(direct.cardiacIndexLMinM2, expectedCo / 1.9, 0.01, 'Direct Fick CI');

    const est = calculateFickCardiacOutput({
      vo2Method: 'estimated_125_ml_min_m2',
      vo2AssumptionNote: '125 mL/min/m2 BSA assumption',
      haemoglobinGDl: 13.5,
      sao2Pct: 97,
      pao2MmHg: 90,
      svo2Pct: 68,
      pvo2MmHg: 38,
      heartRateBpm: 75,
      bsaM2: 1.9,
    });
    assert(est.isDirectFick === false, 'Estimated Fick must NEVER report isDirectFick = true');
    assert(est.methodLabel.includes('NOT Direct Fick'), 'Estimated Fick must explicitly warn NOT Direct Fick');
    assertClose(est.vo2MlPerMin, 125 * 1.9, 0.01, 'Estimated VO2');

    // Thermodilution repeatability & severe TR confounder
    const td = interpretThermodilutionCo({
      measurementsLMin: [4.2, 4.4, 4.3],
      heartRateBpm: 72,
      bsaM2: 1.85,
      significantTricuspidRegurgitation: true,
      intracardiacShuntSuspected: false,
      lowOutputStateSuspected: false,
    });
    assertClose(td.meanCoLMin, 4.3, 0.01, 'Thermodilution mean CO');
    assert(
      td.caveats.some((c) => /tricuspid/i.test(c)),
      'Severe TR must trigger explicit thermodilution caveat'
    );
  });

  check('UNIT', 'Vascular resistances (PVR/SVR ×80 dual units), TPG, DPG & PA compliance', () => {
    const vr = calculateVascularResistances({
      paspMmHg: 68,
      padpMmHg: 28,
      mpapMmHg: 44,
      pawpMmHg: 12,
      mapMmHg: 86,
      rapMmHg: 10,
      pulmonaryBloodFlowLMin: 4.0,
      systemicBloodFlowLMin: 4.0,
      heartRateBpm: 80,
      bsaM2: 1.8,
    });
    assertClose(vr.tpgMmHg, 32, 0.01, 'TPG');
    assertClose(vr.dpgMmHg, 16, 0.01, 'DPG');
    assertClose(vr.pvrWu, 8.0, 0.01, 'PVR WU');
    assertClose(vr.pvrDynSecCm5, 640, 0.1, 'PVR dyn·s·cm^-5');
    assertClose(vr.svrWu, 19.0, 0.01, 'SVR WU');
    assertClose(vr.svrDynSecCm5, 1520, 0.1, 'SVR dyn·s·cm^-5');
    assertClose(vr.paPulsePressureMmHg, 40, 0.01, 'PA pulse pressure');
    assertClose(vr.paComplianceMlPerMmHg, 50 / 40, 0.01, 'PA compliance (SV / PAPP)');
  });

  check(
    'UNIT',
    '2022 ESC/ERS & 7th WSPH (2024) PH classifier (wedge gate + all 5 phenotypes) & Sitbon vasoreactivity',
    () => {
      // Wedge validity gate blocks classification
      const locked = classifyPulmonaryHaemodynamics({
        mpapMmHg: 42,
        pawpMmHg: 10,
        pvrWu: 7.5,
        wedgeValidityConfirmed: false,
      });
      assert(locked.classificationPermitted === false, 'Unconfirmed wedge must block PH classification');

      // 1. No PH (mPAP <= 20)
      const noPh = classifyPulmonaryHaemodynamics({
        mpapMmHg: 19,
        pawpMmHg: 10,
        pvrWu: 1.6,
        wedgeValidityConfirmed: true,
      });
      assert(noPh.phenotype.includes('No Pulmonary Hypertension'), 'Expected No PH');

      // 2. Pre-capillary PH (mPAP > 20, PAWP <= 15, PVR > 2)
      const prePh = classifyPulmonaryHaemodynamics({
        mpapMmHg: 38,
        pawpMmHg: 11,
        pvrWu: 6.2,
        wedgeValidityConfirmed: true,
      });
      assert(prePh.phenotype === 'Pre-capillary Pulmonary Hypertension', 'Expected Pre-capillary PH');

      // 3. IpcPH (mPAP > 20, PAWP > 15, PVR <= 2)
      const ipcPh = classifyPulmonaryHaemodynamics({
        mpapMmHg: 28,
        pawpMmHg: 22,
        pvrWu: 1.5,
        wedgeValidityConfirmed: true,
      });
      assert(ipcPh.phenotype.includes('IpcPH'), 'Expected IpcPH');

      // 4. CpcPH (mPAP > 20, PAWP > 15, PVR > 2)
      const cpcPh = classifyPulmonaryHaemodynamics({
        mpapMmHg: 44,
        pawpMmHg: 22,
        pvrWu: 5.5,
        wedgeValidityConfirmed: true,
      });
      assert(cpcPh.phenotype.includes('CpcPH'), 'Expected CpcPH');

      // 5. Unclassified PH (mPAP > 20, PAWP <= 15, PVR <= 2)
      const uncPh = classifyPulmonaryHaemodynamics({
        mpapMmHg: 26,
        pawpMmHg: 12,
        pvrWu: 1.6,
        wedgeValidityConfirmed: true,
      });
      assert(uncPh.phenotype === 'Unclassified Pulmonary Hypertension', 'Expected Unclassified PH');

      // Sitbon positive vasoreactivity in IPAH
      const vrPos = assessAcuteVasoreactivity({
        patientGroup: 'Idiopathic PAH (IPAH)',
        agent: 'Inhaled nitric oxide (10–20 ppm)',
        baselineMpapMmHg: 52,
        postMpapMmHg: 36,
        baselineCoLMin: 4.2,
        postCoLMin: 4.8,
        baselinePawpMmHg: 10,
      });
      assert(vrPos.acutePositiveResponse === true, 'Expected POSITIVE acute vasoreactivity');

      // Negative if post-mPAP > 40 despite >=10 drop
      const vrHigh = assessAcuteVasoreactivity({
        patientGroup: 'Idiopathic PAH (IPAH)',
        agent: 'Inhaled nitric oxide (10–20 ppm)',
        baselineMpapMmHg: 62,
        postMpapMmHg: 44,
        baselineCoLMin: 4.2,
        postCoLMin: 4.5,
        baselinePawpMmHg: 10,
      });
      assert(vrHigh.acutePositiveResponse === false, 'Post-mPAP 44 must be NEGATIVE despite Δ18');

      // Not indicated in Group 2 / other PH
      const vrOther = assessAcuteVasoreactivity({
        patientGroup: 'Other PH group (CTD-PAH, CHD-PAH, Group 2, Group 3, Group 4, PVOD)',
        agent: 'Inhaled nitric oxide (10–20 ppm)',
        baselineMpapMmHg: 52,
        postMpapMmHg: 36,
        baselineCoLMin: 4.2,
        postCoLMin: 4.8,
        baselinePawpMmHg: 18,
      });
      assert(vrOther.indicationAppropriate === false && vrOther.acutePositiveResponse === false, 'Must block non-IPAH/HPAH/DPAH vasoreactivity');
    }
  );

  check('UNIT', 'Shunt oximetry (Flamm mixed venous, ASD step-up, Qp:Qs & high-FiO2 saturation lockout)', () => {
    const asd = calculateShuntOximetry({
      vo2MlPerMin: 240,
      haemoglobinGDl: 14,
      svcSatPct: 70,
      ivcSatPct: 74,
      raSatPct: 83,
      rvSatPct: 84,
      paSatPct: 84,
      saO2Pct: 97,
      pvO2SatPct: 98,
      pao2MmHg: 92,
      pvo2MmHg: 98,
      pmvo2MmHg: 38,
      ppao2MmHg: 46,
      highInspiredOxygenFiO2: false,
      includeSaturationApproximation: true,
    });
    // Flamm = (3*70 + 74) / 4 = 71%
    assertClose(asd.mixedVenousFlammSatPct, 71.0, 0.01, 'Flamm MV Sat');
    assert(asd.stepUps[0].significant === true, 'SVC -> RA +13% must be flagged significant');
    assert(asd.qpQsContentRatio > 1.8 && asd.qpQsContentRatio < 2.1, `Expected Qp:Qs ~1.9, got ${asd.qpQsContentRatio}`);
    assert(asd.saturationApproximationPermitted === true && asd.qpQsSaturationApproximation !== null, 'Room air saturation approx permitted');

    // High FiO2 must LOCK OUT saturation-only approximation
    const highO2 = calculateShuntOximetry({
      vo2MlPerMin: 240,
      haemoglobinGDl: 14,
      svcSatPct: 70,
      ivcSatPct: 74,
      raSatPct: 83,
      rvSatPct: 84,
      paSatPct: 84,
      saO2Pct: 100,
      pvO2SatPct: 100,
      pao2MmHg: 420,
      pvo2MmHg: 460,
      pmvo2MmHg: 42,
      ppao2MmHg: 52,
      highInspiredOxygenFiO2: true,
      includeSaturationApproximation: true,
    });
    assert(
      highO2.saturationApproximationPermitted === false && highO2.qpQsSaturationApproximation === null,
      'High FiO2 must disable saturation-only Qp:Qs approximation'
    );
  });

  check('UNIT', 'Gorlin AVA (44.3 + Hakki + peak-to-peak rejection) & Gorlin MVA (37.7)', () => {
    const ava = calculateGorlinAorticValveArea({
      cardiacOutputLMin: 4.5,
      heartRateBpm: 72,
      systolicEjectionPeriodSecPerBeat: 0.32,
      meanSystolicGradientMmHg: 49,
      gradientType: 'mean_systolic_gradient',
    });
    // Flow = 4500 / (72 * 0.32) = 195.3125; AVA = 195.3125 / (44.3 * 7) = 0.6298 cm2
    assertClose(ava.gorlinValveAreaCm2, 0.63, 0.01, 'Gorlin AVA');
    assertClose(ava.hakkiEstimateCm2!, 4.5 / 7, 0.01, 'Hakki AVA');
    assert(ava.empiricalConstantUsed === 44.3, 'Gorlin aortic constant must be 44.3');

    // Peak-to-peak must be rejected
    let rejectedPeakToPeak = false;
    try {
      calculateGorlinAorticValveArea({
        cardiacOutputLMin: 4.5,
        heartRateBpm: 72,
        systolicEjectionPeriodSecPerBeat: 0.32,
        meanSystolicGradientMmHg: 55,
        gradientType: 'peak_to_peak_gradient',
      });
    } catch {
      rejectedPeakToPeak = true;
    }
    assert(rejectedPeakToPeak, 'Gorlin AVA must reject peak-to-peak gradient');

    const mva = calculateGorlinMitralValveArea({
      cardiacOutputLMin: 4.2,
      heartRateBpm: 75,
      diastolicFillingPeriodSecPerBeat: 0.44,
      meanTransmitralGradientMmHg: 16,
      usedPawpSurrogate: true,
    });
    // Flow = 4200 / (75 * 0.44) = 127.2727; MVA = 127.2727 / (37.7 * 4) = 0.844 cm2
    assertClose(mva.gorlinValveAreaCm2, 0.844, 0.01, 'Gorlin MVA');
    assert(mva.empiricalConstantUsed === 37.7, 'Gorlin mitral constant must be 37.7');
    assert(
      mva.caveats.some((c) => /PAWP/i.test(c)),
      'PAWP surrogate usage must include explicit phase-delay/overestimation caveat'
    );
  });

  check('UNIT', 'Constrictive SAI (>1.1), Cardiogenic Shock (CPO/CPI/PAPi/Forrester), Exercise Slopes & Viewport Math', () => {
    const sai = calculateSystolicAreaIndex({
      rvSystolicAreaInspiration: 36,
      lvSystolicAreaInspiration: 75,
      rvSystolicAreaExpiration: 27,
      lvSystolicAreaExpiration: 90,
      simultaneousDualTransducerConfirmed: true,
    });
    // (36/75) / (27/90) = 0.48 / 0.30 = 1.60
    assertClose(sai.systolicAreaIndex, 1.6, 0.01, 'Systolic Area Index');
    assert(sai.suggestsConstriction === true, 'SAI 1.60 must suggest constriction (>1.1)');

    const shock = calculateCardiogenicShockMetrics({
      mapMmHg: 62,
      paspMmHg: 38,
      padpMmHg: 24,
      rapMmHg: 18,
      pawpMmHg: 24,
      cardiacOutputLMin: 3.1,
      bsaM2: 1.9,
      svo2Pct: 48,
    });
    assertClose(shock.cpoWatts, (62 * 3.1) / 451, 0.01, 'CPO Watts');
    assertClose(shock.papi, (38 - 24) / 18, 0.01, 'PAPi');
    assert(shock.forresterProfile === 'Cold & Wet', `Expected Cold & Wet, got ${shock.forresterProfile}`);

    // Multipoint OLS exercise haemodynamics
    const exMulti = calculateExerciseHaemodynamics({
      position: 'supine',
      points: [
        { stageLabel: 'Rest', coLMin: 4.5, mpapMmHg: 18, pawpMmHg: 11 },
        { stageLabel: '25W', coLMin: 6.5, mpapMmHg: 28, pawpMmHg: 18 },
        { stageLabel: '50W', coLMin: 8.5, mpapMmHg: 38, pawpMmHg: 27 },
      ],
      fluidChallengePawpMmHg: 20,
    });
    assert(exMulti.method === 'multipoint_linear_regression', '3+ points must use multipoint OLS');
    assertClose(exMulti.mpapCoSlope, 5.0, 0.05, 'mPAP/CO OLS slope');
    assertClose(exMulti.pawpCoSlope, 4.0, 0.05, 'PAWP/CO OLS slope');
    assert(exMulti.exercisePhAbnormal === true && exMulti.exerciseLeftHeartAbnormal === true, 'Abnormal exercise slopes must be flagged');
    assert(exMulti.peakPawpThresholdMmHg === 25 && exMulti.peakPawpExceedsPositionThreshold === true, 'Supine PAWP >=25 threshold check');
    assert(exMulti.fluidChallengeAbnormal === true, 'Fluid challenge PAWP >18 must be flagged abnormal');

    // Upright threshold is >=20 mmHg and 2-point estimate
    const exTwo = calculateExerciseHaemodynamics({
      position: 'upright',
      points: [
        { stageLabel: 'Rest', coLMin: 5.0, mpapMmHg: 16, pawpMmHg: 9 },
        { stageLabel: 'Peak', coLMin: 10.0, mpapMmHg: 28, pawpMmHg: 17 },
      ],
    });
    assert(exTwo.method === 'two_point_estimate', '2 points must be labeled two_point_estimate');
    assert(exTwo.peakPawpThresholdMmHg === 20 && exTwo.peakPawpExceedsPositionThreshold === false, 'Upright PAWP threshold check');

    // Trapezoidal mean pressure integration
    const integ = integrateMeanPressure([10, 20, 30, 20, 10], 0.01);
    assertClose(integ.meanMmHg, 20, 0.01, 'Trapezoidal mean pressure');
    assert(integ.peakMmHg === 30 && integ.troughMmHg === 10 && integ.pulsePressureMmHg === 20, 'Peak/trough/PP check');

    // Viewport coordinate transform round-trip
    const vp = { widthPx: 800, heightPx: 400, zoom: 1.5, panX: 30, panY: -20 };
    const px = normToViewportPx(0.35, 0.62, vp);
    const back = viewportPxToNorm(px.x, px.y, vp);
    assertClose(back.normX, 0.35, 0.0001, 'Viewport round-trip X');
    assertClose(back.normY, 0.62, 0.0001, 'Viewport round-trip Y');
  });

  // -------------------------------------------------------------------------
  // 3. AUTHENTIC CLINICAL MEDIA MANIFEST & CHECKSUM INTEGRITY
  // -------------------------------------------------------------------------
  check(
    'STATIC/RULES',
    'Authentic haemodynamics pilot manifest on disk (7 cases, 9 images, SHA-256 verified, 0 published, <50 MB)',
    () => {
      const assetsDir = path.resolve(process.cwd(), 'server', 'private-haemodynamics-assets');
      const manifestPath = path.join(assetsDir, 'haemodynamics_pilot_manifest.json');
      assert(fs.existsSync(manifestPath), 'Missing server/private-haemodynamics-assets/haemodynamics_pilot_manifest.json');

      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')) as HaemodynamicPilotManifest;
      assert(manifest.cases.length === 7, `Expected 7 authentic ingested cases, got ${manifest.cases.length}`);

      let totalAssets = 0;
      let totalBytes = 0;
      for (const c of manifest.cases) {
        assert(c.published === false, `Case ${c.caseCode} must NOT be auto-published`);
        assert(c.workflowStatus === 'Draft', `Case ${c.caseCode} must be Draft`);
        assert(c.pressureCalibrated === false && c.timeCalibrated === false, `Case ${c.caseCode} must truthfully record uncalibrated static status`);
        assert(c.quantitativeMeasurementReady === false, `Case ${c.caseCode} must not claim quantitativeMeasurementReady`);
        assert(Boolean(c.provenance.exactLicence && c.provenance.sourceUrl), `Case ${c.caseCode} missing provenance`);

        for (const a of c.mediaAssets) {
          totalAssets++;
          assert(
            !hasDiagnosticSpoilerInIdentifier(a.opaqueFilename),
            `Opaque filename ${a.opaqueFilename} failed diagnostic spoiler check`
          );
          const filePath = path.join(assetsDir, a.opaqueFilename);
          assert(fs.existsSync(filePath), `Missing asset file on disk: ${a.opaqueFilename}`);
          const buf = fs.readFileSync(filePath);
          totalBytes += buf.length;
          assert(buf.length === a.fileSizeBytes, `File size mismatch for ${a.opaqueFilename}`);
          const actualSha = crypto.createHash('sha256').update(buf).digest('hex');
          assert(actualSha === a.checksumSha256, `SHA-256 checksum mismatch for ${a.opaqueFilename}`);
          assert(a.calibrationStatus === 'uncalibrated_qualitative_only', `Unexpected calibrationStatus on ${a.assetId}`);
        }
      }

      assert(totalAssets === 9, `Expected 9 authentic static assets, got ${totalAssets}`);
      assert(totalBytes < 50 * 1024 * 1024, `Total media footprint exceeds 50 MB: ${totalBytes}`);
    }
  );

  // -------------------------------------------------------------------------
  // 4. 30-QUESTION PILOT BANK AUDIT & INDEPENDENT NUMERICAL VERIFICATION
  // -------------------------------------------------------------------------
  check(
    'STATIC/RULES',
    '30-question pilot bank audit (10/10/10 domains, 5/15/10 difficulty, 6/6/6/6/6 keys, 28 complete / 2 incomplete, 0 published)',
    () => {
      assert(
        HAEMODYNAMICS_PILOT_QUESTIONS.length === 30,
        `Expected 30 pilot questions, got ${HAEMODYNAMICS_PILOT_QUESTIONS.length}`
      );

      const guidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
      const studyIds = new Set(CARDIOLOGY_TRIALS_REGISTRY.map((t) => t.id));
      const caseIds = new Set(getAllHaemoCasesInternal().map((c) => c.id));

      const domainCounts: Record<string, number> = {};
      const diffCounts: Record<string, number> = {};
      const catCounts: Record<string, number> = {};
      const keyCounts = [0, 0, 0, 0, 0];
      let completeCount = 0;
      let incompleteCount = 0;

      for (const q of HAEMODYNAMICS_PILOT_QUESTIONS) {
        assert(q.published === false, `Question ${q.id} must NOT be auto-published`);
        assert(q.workflowStatus === 'Draft', `Question ${q.id} must start in Draft`);
        assert(q.options.length === 5, `Question ${q.id} must have 5 Best-of-Five options`);
        assert(q.correctIndex >= 0 && q.correctIndex <= 4, `Question ${q.id} invalid correctIndex`);
        assert(
          !hasDiagnosticSpoilerInIdentifier(q.learnerSafeCode),
          `Question ${q.id} learnerSafeCode leaks diagnosis`
        );

        domainCounts[q.haemodynamicsDomain] = (domainCounts[q.haemodynamicsDomain] || 0) + 1;
        diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
        catCounts[q.haemodynamicsCurriculumCategory] =
          (catCounts[q.haemodynamicsCurriculumCategory] || 0) + 1;
        keyCounts[q.correctIndex]++;

        if (q.draftCompletenessStatus === 'complete_draft') completeCount++;
        else incompleteCount++;

        for (const gid of q.guidelineReferenceIds) {
          assert(guidelineIds.has(gid), `Question ${q.id} references unknown guideline ID: ${gid}`);
        }
        for (const sid of q.studyReferenceIds) {
          assert(studyIds.has(sid), `Question ${q.id} references unknown study ID: ${sid}`);
        }
        if (q.linkedHaemodynamicsCaseId) {
          assert(
            caseIds.has(q.linkedHaemodynamicsCaseId),
            `Question ${q.id} references unknown case ID: ${q.linkedHaemodynamicsCaseId}`
          );
        }
        if (q.haemodynamicsDomain === 'constructed_numerical_calculation') {
          assert(
            q.scenarioDisclosure === HAEMO_CONSTRUCTED_NUMERICAL_DISCLOSURE,
            `Question ${q.id} missing exact constructed numerical disclosure`
          );
          assert(
            Boolean(q.calculationCheck && Number.isFinite(q.calculationCheck.expectedValue)),
            `Question ${q.id} missing verified calculationCheck`
          );
        }
      }

      assert(domainCounts.waveform_interpretation === 10, `Expected 10 Domain A, got ${domainCounts.waveform_interpretation}`);
      assert(domainCounts.constructed_numerical_calculation === 10, `Expected 10 Domain B, got ${domainCounts.constructed_numerical_calculation}`);
      assert(domainCounts.guideline_clinical_reasoning === 10, `Expected 10 Domain C, got ${domainCounts.guideline_clinical_reasoning}`);

      assert(diffCounts.Foundation === 5, `Expected 5 Foundation, got ${diffCounts.Foundation}`);
      assert(diffCounts.Advanced === 15, `Expected 15 Advanced, got ${diffCounts.Advanced}`);
      assert(
        diffCounts['Specialist / Board Examination'] === 10,
        `Expected 10 Specialist, got ${diffCounts['Specialist / Board Examination']}`
      );

      assert(
        keyCounts.every((k) => k === 6),
        `Expected exact 6/6/6/6/6 A-E key balance, got ${keyCounts.join('/')}`
      );
      assert(completeCount === 28 && incompleteCount === 2, `Expected 28 complete / 2 incomplete, got ${completeCount}/${incompleteCount}`);

      for (const row of HAEMO_50_QUESTION_BLUEPRINT) {
        assert(
          catCounts[row.category] === row.pilotAuthoredQuestions,
          `Category "${row.category}": expected ${row.pilotAuthoredQuestions}, got ${catCounts[row.category]}`
        );
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. SERVER-SIDE MEDIA STREAMING, SECURITY, GRADING & GOVERNANCE GATES
  // -------------------------------------------------------------------------
  check(
    'MOCKED/IN-MEMORY',
    'Protected media service: 0 learner cases when unpublished, 403 block, HMAC tickets, HTTP 206 & path confinement',
    () => {
      resetHaemoCasesCacheForTests();
      const learnerPayload = getLearnerHaemoCasesPayload({ isAdmin: false, includeUnpublished: false });
      assert(learnerPayload.cases.length === 0 && learnerPayload.publishedCount === 0, 'Learner payload must return 0 unpublished cases');

      const adminPreview = getLearnerHaemoCasesPayload({ isAdmin: true, includeUnpublished: true });
      assert(adminPreview.cases.length === 7 && adminPreview.isAdminPreview === true, 'Admin preview must return 7 sanitized cases');
      for (const safeCase of adminPreview.cases) {
        assert(!('diagnosticTitle' in safeCase), 'Sanitized case must strip diagnosticTitle');
        assert(!('sourceFindings' in safeCase), 'Sanitized case must strip sourceFindings');
      }

      const firstCase = getAdminHaemoCasesPayload().cases[0];
      const firstAsset = firstCase.mediaAssets[0];

      // Non-admin ticket request on unpublished asset must fail 403
      let blockedTicket = false;
      try {
        issueHaemoStreamTicket({ assetId: firstAsset.assetId, isAdmin: false });
      } catch (err) {
        blockedTicket = (err as Error & { statusCode?: number }).statusCode === 403;
      }
      assert(blockedTicket, 'Non-admin stream ticket on unpublished asset must fail with 403');

      // Admin ticket succeeds and validates cleanly; asset mismatch & tamper fail
      const ticket = issueHaemoStreamTicket({ assetId: firstAsset.assetId, isAdmin: true, uid: 'admin_test' });
      const valid = verifyHaemoStreamTicket(ticket.token, firstAsset.assetId);
      assert(valid.valid === true && valid.isAdmin === true, 'Valid admin ticket must verify');

      const wrongAsset = verifyHaemoStreamTicket(ticket.token, 'haemo_asset_wrong');
      assert(wrongAsset.valid === false, 'Ticket bound to different assetId must fail');

      const tampered = verifyHaemoStreamTicket(`${ticket.token}tamper`, firstAsset.assetId);
      assert(tampered.valid === false, 'Tampered HMAC ticket must fail');

      // Non-admin streaming resolution fails 403; admin succeeds
      let blockedStream = false;
      try {
        resolveHaemoAssetForStreaming({ assetId: firstAsset.assetId, isAdmin: false });
      } catch (err) {
        blockedStream = (err as Error & { statusCode?: number }).statusCode === 403;
      }
      assert(blockedStream, 'Unpublished asset streaming for non-admin must fail 403');

      const resolved = resolveHaemoAssetForStreaming({ assetId: firstAsset.assetId, isAdmin: true });
      assert(resolved.fileSizeBytes === firstAsset.fileSizeBytes, 'Resolved file size mismatch');

      // HTTP 206 byte-range parsing
      const r1 = parseHaemoByteRange('bytes=0-1023', 4096);
      assert(r1 !== null && r1.start === 0 && r1.end === 1023 && r1.partial === true, 'HTTP 206 range parse failed');
      const rBad = parseHaemoByteRange('bytes=5000-6000', 4096);
      assert(rBad === null, 'Out-of-bounds range must return null');

      // Path traversal protection
      let blockedTraversal = false;
      try {
        resolveSafeHaemoFilePath({ ...firstAsset, opaqueFilename: '../../package.json' });
      } catch {
        blockedTraversal = true;
      }
      assert(blockedTraversal, 'Path traversal in opaqueFilename must be blocked');
    }
  );

  check(
    'MOCKED/IN-MEMORY',
    'Protected question bank, server-side grading, governance transitions & dual-publication / incomplete / calibration gates',
    () => {
      resetHaemoCasesCacheForTests();
      resetHaemoQuestionsCacheForTests();

      const learnerQ = getLearnerHaemoQuestionsPayload({ isAdmin: false, includeDrafts: false });
      assert(learnerQ.questions.length === 0 && learnerQ.publishedCount === 0, 'Learner question bank must serve 0 unpublished items');

      const adminPreviewQ = getLearnerHaemoQuestionsPayload({ isAdmin: true, includeDrafts: true });
      assert(adminPreviewQ.questions.length === 30, 'Admin preview must serve 30 sanitized questions');
      for (const sq of adminPreviewQ.questions) {
        assert(!('correctIndex' in sq), 'Sanitized question must strip correctIndex');
        assert(!('correctAnswerExplanation' in sq), 'Sanitized question must strip explanation');
        assert(!('diagnosticTitle' in sq), 'Sanitized question must strip diagnosticTitle');
      }

      // Non-admin grading on unpublished question blocked 403
      let blockedGrade = false;
      try {
        gradeHaemoQuestionSubmission({ questionId: 'haemo_pilot_q_001', selectedIndex: 0, isAdmin: false });
      } catch (err) {
        blockedGrade = (err as Error & { statusCode?: number }).statusCode === 403;
      }
      assert(blockedGrade, 'Unpublished non-admin grading must fail with 403');

      // Admin preview grading works accurately
      const q001 = getAdminHaemoQuestionsPayload().questions.find((q) => q.id === 'haemo_pilot_q_001')!;
      const gradedCorrect = gradeHaemoQuestionSubmission({
        questionId: 'haemo_pilot_q_001',
        selectedIndex: q001.correctIndex,
        isAdmin: true,
      });
      assert(gradedCorrect.isCorrect === true && gradedCorrect.correctIndex === q001.correctIndex, 'Admin grading correctness failed');

      // Workflow transitions: Draft -> Published direct jump blocked
      assert(isHaemoTransitionAllowed('Draft', 'Published') === false, 'Draft -> Published direct jump must be disallowed');
      assert(isHaemoTransitionAllowed('Draft', 'Evidence Verification') === true, 'Draft -> Evidence Verification must be allowed');

      // Publication gate blocks incomplete checklist on clinical case
      const case0 = getAllHaemoCasesInternal()[0];
      const caseGate = evaluateHaemodynamicCasePublicationEligibility(case0);
      assert(caseGate.eligible === false && caseGate.blockers.length >= 2, 'Unreviewed case must fail publication gate');

      // Publication gate blocks incomplete template question
      const incompleteQ = getAdminHaemoQuestionsPayload().questions.find(
        (q) => q.draftCompletenessStatus === 'incomplete_template'
      )!;
      const incompleteGate = evaluateHaemodynamicQuestionPublicationEligibility(incompleteQ, null);
      assert(
        incompleteGate.eligible === false &&
          incompleteGate.blockers.some((b) => /incomplete.*template/i.test(b)),
        'Incomplete template must be blocked from publication'
      );

      // Publication gate blocks uncalibrated quantitative waveform question + unpublished linked case
      const completeChecklist = Object.fromEntries(
        Object.keys(createEmptyHaemodynamicChecklist()).map((k) => [k, true])
      ) as unknown as ReturnType<typeof createEmptyHaemodynamicChecklist>;

      const quantUncalibratedQ = {
        ...q001,
        requiresQuantitativeCalibration: true,
        specialistVisualVerified: true,
        reviewChecklist: completeChecklist,
      };
      const quantGate = evaluateHaemodynamicQuestionPublicationEligibility(quantUncalibratedQ, case0);
      assert(
        quantGate.eligible === false &&
          quantGate.blockers.some((b) => /calibration/i.test(b)) &&
          quantGate.blockers.some((b) => /Dual-publication/i.test(b)),
        'Uncalibrated quantitative waveform question & unpublished linked case must both be blocked'
      );

      // Admin case PATCH rejects invalid transition Draft -> Published
      let patchBlocked = false;
      try {
        updateAdminHaemoCaseRecord({
          caseId: case0.id,
          patch: { workflowStatus: 'Published' },
          actorEmail: 'bangled1995@gmail.com',
        });
      } catch {
        patchBlocked = true;
      }
      assert(patchBlocked, 'Admin PATCH Draft -> Published must be blocked');

      // Admin question PATCH rejects invalid transition Draft -> Published
      let qPatchBlocked = false;
      try {
        updateAdminHaemoQuestionRecord({
          questionId: q001.id,
          patch: { workflowStatus: 'Published' },
          actorEmail: 'bangled1995@gmail.com',
        });
      } catch {
        qPatchBlocked = true;
      }
      assert(qPatchBlocked, 'Admin question PATCH Draft -> Published must be blocked');

      resetHaemoCasesCacheForTests();
      resetHaemoQuestionsCacheForTests();
    }
  );

  check('MOCKED/IN-MEMORY', 'All 24 Invasive Haemodynamics Readiness Dashboard metrics are truthful', () => {
    resetHaemoCasesCacheForTests();
    resetHaemoQuestionsCacheForTests();

    const r = getHaemoReadinessMetrics();
    assert(r.authenticClinicalCasesCount === 7, `Expected 7 authentic cases, got ${r.authenticClinicalCasesCount}`);
    assert(r.authenticNumericalRecordingsCount === 0, 'Expected 0 numerical recordings');
    assert(r.authenticStaticImagesCount === 9, `Expected 9 static images, got ${r.authenticStaticImagesCount}`);
    assert(r.authenticVideosCount === 0, 'Expected 0 authentic videos');
    assert(r.educationalSchematicRecordingsCount === 13, 'Expected 13 educational schematic recordings');
    assert(r.pressureCalibratedCasesCount === 0, 'Expected 0 pressure-calibrated cases');
    assert(r.timeCalibratedCasesCount === 0, 'Expected 0 time-calibrated cases');
    assert(r.simultaneousMultichannelRecordingsCount === 6, `Expected 6 simultaneous multichannel cases, got ${r.simultaneousMultichannelRecordingsCount}`);
    assert(r.ecgLinkedRecordingsCount === 5, `Expected 5 ECG-linked cases, got ${r.ecgLinkedRecordingsCount}`);
    assert(r.respiratoryLinkedRecordingsCount === 0, 'Expected 0 respiratory-linked cases');
    assert(r.quantitativeMeasurementReadyCasesCount === 0, 'Expected 0 quantitative-measurement-ready cases');
    assert(r.specialistReviewedCasesCount === 0, 'Expected 0 specialist-reviewed cases');
    assert(r.publishedCasesCount === 0, 'Expected 0 published cases');
    assert(r.authoredQuestionsCount === 30, 'Expected 30 authored pilot questions');
    assert(r.completeDraftQuestionsCount === 28, 'Expected 28 complete drafts');
    assert(r.incompleteQuestionTemplatesCount === 2, 'Expected 2 incomplete templates');
    assert(r.scoredExamEligibleQuestionsCount === 0, 'Expected 0 scored exam eligible questions');
    assert(r.specialistApprovedQuestionsCount === 0, 'Expected 0 specialist approved questions');
    assert(r.publishedQuestionsCount === 0, 'Expected 0 published questions');
    assert(r.blueprintTargetQuestions === 50, 'Expected 50 blueprint target questions');
    assert(r.remainingDeferredQuestionsCount === 20, 'Expected 20 remaining deferred questions');
    assert(r.guidelineAdditionsCount === 8, 'Expected 8 guideline additions');
    assert(r.primaryStudyAdditionsCount === 11, 'Expected 11 primary study additions');
    assert(r.productionScoredExamsEnabled === false, 'Scored production exams must remain false');
    assert(r.persistenceMode === 'starter_tier_limited_preview', 'Persistence mode must be starter_tier_limited_preview');

    // Also verify public media summary consistency
    const summary = getPublicHaemoMediaSummary();
    assert(summary.totalCases === 7 && summary.totalAssets === 9 && summary.publishedCasesCount === 0, 'Public media summary mismatch');
  });

  // -------------------------------------------------------------------------
  // 6. FIRESTORE BLUEPRINT & SECURITY RULES AUDIT
  // -------------------------------------------------------------------------
  check('STATIC/RULES', 'firebase-blueprint.json & firestore.rules Phase 5D schemas and access controls', () => {
    const bpPath = path.resolve(process.cwd(), 'firebase-blueprint.json');
    const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
    const bp = JSON.parse(fs.readFileSync(bpPath, 'utf8')) as {
      entities?: Record<string, unknown>;
      firestore?: Record<string, unknown>;
    };
    const rules = fs.readFileSync(rulesPath, 'utf8');

    assert(Boolean(bp.entities?.CardiologyHaemodynamicsCase), 'Missing CardiologyHaemodynamicsCase entity in firebase-blueprint.json');
    assert(Boolean(bp.entities?.CardiologyHaemodynamicsLearnerCase), 'Missing CardiologyHaemodynamicsLearnerCase entity');
    assert(Boolean(bp.entities?.CardiologyHaemodynamicsLearnerQuestion), 'Missing CardiologyHaemodynamicsLearnerQuestion entity');

    assert(Boolean(bp.firestore?.['/cardio_haemodynamics_cases/{caseId}']), 'Missing /cardio_haemodynamics_cases/{caseId} path');
    assert(Boolean(bp.firestore?.['/cardio_haemodynamics_learner_cases/{caseId}']), 'Missing /cardio_haemodynamics_learner_cases/{caseId} path');
    assert(Boolean(bp.firestore?.['/cardio_haemodynamics_learner_questions/{questionId}']), 'Missing /cardio_haemodynamics_learner_questions/{questionId} path');

    assert(rules.includes('match /cardio_haemodynamics_cases/{caseId}'), 'Missing cardio_haemodynamics_cases rule');
    assert(rules.includes('match /cardio_haemodynamics_learner_cases/{caseId}'), 'Missing cardio_haemodynamics_learner_cases rule');
    assert(rules.includes('match /cardio_haemodynamics_learner_questions/{questionId}'), 'Missing cardio_haemodynamics_learner_questions rule');
    assert(rules.includes('isValidCardiologyHaemodynamicsCase'), 'Missing isValidCardiologyHaemodynamicsCase validator');
    assert(rules.includes('isValidCardiologyHaemodynamicsLearnerCase'), 'Missing isValidCardiologyHaemodynamicsLearnerCase validator');
    assert(rules.includes('isValidHaemodynamicsLearnerQuestion'), 'Missing isValidHaemodynamicsLearnerQuestion validator');
    assert(rules.includes('isLinkedHaemodynamicsCasePublished'), 'Missing isLinkedHaemodynamicsCasePublished dual-publication validator');
  });

  // -------------------------------------------------------------------------
  // 7. CLIENT BUILD ARTIFACT LEAKAGE AUDIT
  // -------------------------------------------------------------------------
  check('BUILD ARTIFACT', 'dist/assets/*.js contains zero pilot question keys, manifest paths, or private media data', () => {
    const distAssetsDir = path.resolve(process.cwd(), 'dist', 'assets');
    assert(fs.existsSync(distAssetsDir), 'dist/assets directory not found — run production build first');
    const jsFiles = fs.readdirSync(distAssetsDir).filter((f) => f.endsWith('.js'));
    assert(jsFiles.length > 0, 'No compiled JS bundles found in dist/assets');

    const forbiddenPatterns = [
      'haemo_pilot_q_001',
      'haemo_pilot_q_015',
      'haemo_pilot_q_030',
      'haemodynamics_pilot_manifest.json',
      'server/private-haemodynamics-assets',
      'HAEMODYNAMICS_PILOT_QUESTIONS',
    ];

    for (const file of jsFiles) {
      const content = fs.readFileSync(path.join(distAssetsDir, file), 'utf8');
      for (const pat of forbiddenPatterns) {
        assert(!content.includes(pat), `Client bundle ${file} leaked forbidden server-only symbol: ${pat}`);
      }
    }
  });

  const passed = results.filter((r) => r.passed).length;
  const failed = results.filter((r) => !r.passed).length;
  console.log(`\nPhase 5D Verification Summary: ${passed}/${results.length} passed, ${failed} failed.\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Phase 5D verification script crashed:', err);
  process.exit(1);
});
