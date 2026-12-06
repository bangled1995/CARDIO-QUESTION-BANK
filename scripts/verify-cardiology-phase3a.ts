/**
 * Cardiology Masterclass — Phase 3A Automated Verification Suite
 * Covers Section 13 testing requirements using known deterministic numerical inputs:
 *  1. Independent Isolation & Zero Gemini API Dependency in ECG Viewer
 *  2. Deterministic Simulated Test Fixture Labelling & Einthoven Lead Identities
 *  3. Paper Speed Calibration (25 & 50 mm/s) & Gain Calibration (5, 10, 20 mm/mV)
 *  4. ECG Waveform Rendering & SVG Path Geometry + Calibration Pulse Scaling
 *  5. Lead Layouts (3x4 + Rhythm Strip, 6x2, 12x1, Single Lead) & Sequential vs Simultaneous Distinction
 *  6. Digital Caliper Accuracy (Time ms, Voltage mV, Grid Squares, HR, Invariance Across Gain/Speed)
 *  7. Heart Rate & QTc Formulae (Bazett, Fridericia, Framingham, Hodges) + Frontal QRS Axis
 *  8. Annotation Visibility Guard (Learner Mode Pre-Submit Suppression vs Post-Submit Reveal)
 *  9. Missing Waveform, Error Handling, Bounded LRU Cache & Firestore Rules Integrity
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
} from '../src/lib/cardiologyIsolation.ts';
import {
  ECG_SIMULATED_TEST_FIXTURES,
  MANDATORY_SIMULATED_FIXTURE_LABEL,
} from '../src/data/ecgTestFixtures.ts';
import { STANDARD_ECG_LEADS } from '../src/types/ecg.ts';
import {
  buildCalibrationPulseSvgPath,
  buildEcgLayoutPlan,
  buildLeadSegmentSvgPath,
  calculateAllQtcFormulas,
  calculateFrontalQrsAxis,
  calculateHeartRateFromRrMs,
  calculateQtcBazett,
  calculateQtcFramingham,
  calculateQtcFridericia,
  calculateQtcHodges,
  computeCaliperMeasurement,
  filterVisibleEcgAnnotations,
  getEcgGridMetrics,
  getSampleVoltageAtTimeSec,
} from '../src/utils/ecgCalculations.ts';
import {
  clearWaveformCache,
  getCachedWaveform,
  loadExternalEcgWaveform,
  setCachedWaveform,
} from '../src/utils/ecgWaveformLoader.ts';

async function runPhase3aTests() {
  console.log('=== Cardiology Masterclass Phase 3A ECG Viewer Automated Verification ===\n');

  // 1. Isolation & Zero Gemini API Dependency
  const isolation = verifyCardiologyDatabaseIsolation();
  assert.equal(isolation.isolated, true, 'Cardiology database isolation must hold');
  assert.equal(
    isolation.databaseId,
    'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb'
  );
  assert.ok(CARDIOLOGY_STORAGE_KEYS.ecgViewerSettings.startsWith('cm_'));
  assert.ok(CARDIOLOGY_COLLECTIONS.ecgCases.startsWith('cardio_'));

  const ecgFiles = [
    'src/types/ecg.ts',
    'src/utils/ecgCalculations.ts',
    'src/utils/ecgWaveformLoader.ts',
    'src/data/ecgTestFixtures.ts',
    'src/components/ecg/InteractiveEcgViewer.tsx',
    'src/components/ecg/EcgCalculatorsPanel.tsx',
    'src/components/ecg/EcgStructuredInterpretationForm.tsx',
    'src/components/CardiologyEcgMasterclassView.tsx',
  ];
  for (const rel of ecgFiles) {
    const src = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.ok(
      !/@google\/genai|GEMINI_API_KEY|\/api\/cardiology\/generate-questions/i.test(src),
      `ECG viewer module ${rel} must NOT depend on Gemini API`
    );
    assert.ok(
      !/ESENeph|KDIGO|glomerulonephritis|haemodialysis/i.test(src),
      `ECG module ${rel} must NOT contain Nephrology references`
    );
  }
  console.log('[PASS] 1. Isolated Cardiology Namespace & Zero Gemini API Dependency');

  // 2. Test Fixture Mandatory Labelling & Einthoven Mathematical Identities
  assert.ok(ECG_SIMULATED_TEST_FIXTURES.length >= 3);
  for (const fx of ECG_SIMULATED_TEST_FIXTURES) {
    assert.equal(fx.mandatoryDisclaimer, MANDATORY_SIMULATED_FIXTURE_LABEL);
    assert.equal(fx.waveform.isSimulatedTestFixture, true);
    assert.equal(fx.waveform.fixtureNotice, MANDATORY_SIMULATED_FIXTURE_LABEL);
    assert.equal(fx.waveform.leadNames.length, 12);
    for (const lead of STANDARD_ECG_LEADS) {
      const arr = fx.waveform.leads[lead];
      assert.ok(arr && arr.length === fx.waveform.samplingFrequencyHz * fx.waveform.durationSec);
    }
    // Verify Einthoven's Law at mid-beat sample: II = I + III, aVR = -(I+II)/2
    const idx = Math.round(0.5 * fx.waveform.samplingFrequencyHz);
    const lI = fx.waveform.leads.I![idx];
    const lII = fx.waveform.leads.II![idx];
    const lIII = fx.waveform.leads.III![idx];
    const aVR = fx.waveform.leads.aVR![idx];
    assert.ok(Math.abs(lII - (lI + lIII)) < 0.002, 'Einthoven identity II = I + III failed');
    assert.ok(Math.abs(aVR - -(lI + lII) / 2) < 0.002, 'Goldberger identity aVR = -(I+II)/2 failed');
  }
  console.log('[PASS] 2. Test Fixture Mandatory Disclaimer & Einthoven Lead Identities');

  // 3. Paper Speed Calibration (25 & 50 mm/s) & Gain Calibration (5, 10, 20 mm/mV)
  const m25_10 = getEcgGridMetrics(25, 10);
  assert.equal(m25_10.msPerSmallSquare, 40);
  assert.equal(m25_10.msPerLargeSquare, 200);
  assert.equal(m25_10.mvPerSmallSquare, 0.1);
  assert.equal(m25_10.mvPerLargeSquare, 0.5);
  assert.equal(m25_10.calibrationPulseWidthMm, 5);
  assert.equal(m25_10.calibrationPulseHeightMm, 10);

  const m50_10 = getEcgGridMetrics(50, 10);
  assert.equal(m50_10.msPerSmallSquare, 20);
  assert.equal(m50_10.msPerLargeSquare, 100);
  assert.equal(m50_10.calibrationPulseWidthMm, 10);
  assert.equal(m50_10.calibrationPulseHeightMm, 10);

  const m25_5 = getEcgGridMetrics(25, 5);
  assert.equal(m25_5.mvPerSmallSquare, 0.2);
  assert.equal(m25_5.mvPerLargeSquare, 1.0);
  assert.equal(m25_5.calibrationPulseHeightMm, 5);

  const m25_20 = getEcgGridMetrics(25, 20);
  assert.equal(m25_20.mvPerSmallSquare, 0.05);
  assert.equal(m25_20.mvPerLargeSquare, 0.25);
  assert.equal(m25_20.calibrationPulseHeightMm, 20);
  console.log('[PASS] 3. Paper Speed (25/50 mm/s) & Gain (5/10/20 mm/mV) Calibration');

  // 4. ECG Waveform Rendering & Calibration Pulse SVG Path Generation
  const fx1 = ECG_SIMULATED_TEST_FIXTURES[0]; // 500 Hz, 60 bpm
  const fx2 = ECG_SIMULATED_TEST_FIXTURES[1]; // 250 Hz, 100 bpm

  const path25 = buildLeadSegmentSvgPath({
    waveform: fx1.waveform,
    lead: 'II',
    startTimeSec: 0,
    endTimeSec: 2.5,
    originXMm: 10,
    baselineYMm: 20,
    paperSpeed: 25,
    gain: 10,
  });
  assert.ok(path25.startsWith('M10.00,'), 'SVG path should start at originXMm=10');
  assert.ok(path25.includes('L72.50,') || path25.includes('L72.45,'), '2.5s @ 25 mm/s spans 62.5 mm');

  const path50 = buildLeadSegmentSvgPath({
    waveform: fx2.waveform,
    lead: 'V2',
    startTimeSec: 0,
    endTimeSec: 2.5,
    originXMm: 10,
    baselineYMm: 20,
    paperSpeed: 50,
    gain: 20,
  });
  assert.ok(path50.startsWith('M10.00,'));
  assert.ok(path50.includes('L135.00,') || path50.includes('L134.80,'), '2.5s @ 50 mm/s spans 125 mm');

  const calPath20 = buildCalibrationPulseSvgPath({
    originXMm: 4,
    baselineYMm: 25,
    paperSpeed: 50,
    gain: 20,
  });
  assert.ok(calPath20.includes('L5.50,5.00 L15.50,5.00'), 'Cal pulse @ 50mm/s & 20mm/mV = 10mm wide x 20mm high');
  console.log('[PASS] 4. Vector SVG Waveform & Calibration Pulse Rendering (250 Hz & 500 Hz)');

  // 5. Lead Layout Tests (3x4 + Rhythm Strip, 6x2, 12x1, Single)
  const plan3x4 = buildEcgLayoutPlan({
    mode: '3x4',
    durationSec: 10,
    rhythmLead: 'II',
    singleLead: 'V1',
    simultaneousAcquisition: true,
  });
  assert.equal(plan3x4.slots.length, 13, '3x4 + rhythm strip must have 13 slots');
  assert.equal(plan3x4.hasBottomRhythmStrip, true);
  assert.equal(plan3x4.slots[0].startTimeSec, 0);
  assert.equal(plan3x4.slots[0].endTimeSec, 2.5);
  assert.equal(plan3x4.slots[3].startTimeSec, 2.5);
  assert.equal(plan3x4.slots[3].endTimeSec, 5.0);
  assert.equal(plan3x4.slots[12].isRhythmStrip, true);
  assert.equal(plan3x4.slots[12].endTimeSec, 10);

  const plan6x2 = buildEcgLayoutPlan({
    mode: '6x2',
    durationSec: 10,
    rhythmLead: 'II',
    singleLead: 'V1',
    simultaneousAcquisition: true,
  });
  assert.equal(plan6x2.slots.length, 12);
  assert.equal(plan6x2.cols, 2);

  const plan12x1 = buildEcgLayoutPlan({
    mode: '12x1',
    durationSec: 10,
    rhythmLead: 'II',
    singleLead: 'V1',
    simultaneousAcquisition: true,
  });
  assert.equal(plan12x1.slots.length, 12);
  assert.ok(plan12x1.slots.every((s) => s.startTimeSec === 0 && s.endTimeSec === 10));
  assert.ok(plan12x1.slots.every((s) => s.acquisitionModeLabel === 'Simultaneous trace'));

  const planSingle = buildEcgLayoutPlan({
    mode: 'single',
    durationSec: 10,
    rhythmLead: 'II',
    singleLead: 'V5',
    simultaneousAcquisition: true,
  });
  assert.equal(planSingle.slots.length, 1);
  assert.equal(planSingle.slots[0].lead, 'V5');
  console.log('[PASS] 5. Lead Layouts (3x4 + Rhythm Strip, 6x2, 12x1, Single Lead)');

  // 6. Digital Caliper Accuracy & Invariance Across Paper Speed and Gain
  const r1Time = 0.3 + 0.16 + 0.04; // 0.500 s (first R peak in Fixture 1)
  const r2Time = r1Time + 1.0; // 1.500 s (second R peak, RR = 1000 ms)
  const vAtR1 = getSampleVoltageAtTimeSec(fx1.waveform.leads.II, r1Time, 500, 'mV');
  const vAtR2 = getSampleVoltageAtTimeSec(fx1.waveform.leads.II, r2Time, 500, 'mV');

  const cal25 = computeCaliperMeasurement(
    { lead: 'II', panelKey: 'r', timeSec: r1Time, voltageMv: vAtR1 },
    { lead: 'II', panelKey: 'r', timeSec: r2Time, voltageMv: vAtR2 },
    'rr_interval',
    25,
    10
  );
  assert.equal(cal25.deltaTimeMs, 1000);
  assert.equal(cal25.calculatedHeartRateBpm, 60);
  assert.equal(cal25.horizontalSmallSquares, 25);
  assert.equal(cal25.horizontalLargeSquares, 5);

  // Switch to 50 mm/s & 20 mm/mV: ms & HR MUST remain identical, grid squares double
  const cal50 = computeCaliperMeasurement(
    { lead: 'II', panelKey: 'r', timeSec: r1Time, voltageMv: vAtR1 },
    { lead: 'II', panelKey: 'r', timeSec: r2Time, voltageMv: vAtR2 },
    'rr_interval',
    50,
    20
  );
  assert.equal(cal50.deltaTimeMs, 1000);
  assert.equal(cal50.calculatedHeartRateBpm, 60);
  assert.equal(cal50.horizontalSmallSquares, 50);
  assert.equal(cal50.horizontalLargeSquares, 10);

  // ST elevation vertical voltage caliper test on Fixture 2 (+0.20 mV in V2)
  const stBaselineTime = 0.1; // isoelectric 0.00 mV
  const stPlateauTime = 0.3 + 0.2 + 0.1 + 0.04; // J + 40 ms in V2
  const vBase = getSampleVoltageAtTimeSec(fx2.waveform.leads.V2, stBaselineTime, 250, 'mV');
  const vSt = getSampleVoltageAtTimeSec(fx2.waveform.leads.V2, stPlateauTime, 250, 'mV');
  const calSt = computeCaliperMeasurement(
    { lead: 'V2', panelKey: 'v2', timeSec: stBaselineTime, voltageMv: vBase },
    { lead: 'V2', panelKey: 'v2', timeSec: stPlateauTime, voltageMv: vSt },
    'st_deviation',
    25,
    10
  );
  assert.ok(
    Math.abs(calSt.signedVoltageMv - 0.2) < 0.025,
    `Expected ~+0.20 mV ST deviation in V2, got ${calSt.signedVoltageMv}`
  );
  assert.equal(calSt.calculatedHeartRateBpm, null, 'Non-RR caliper should not compute HR');
  console.log('[PASS] 6. Digital Caliper Accuracy (RR/HR, ST Voltage & Gain/Speed Invariance)');

  // 7. Heart Rate, All 4 QTc Formulae, and Frontal QRS Axis
  assert.equal(calculateHeartRateFromRrMs(1000), 60);
  assert.equal(calculateHeartRateFromRrMs(600), 100);
  assert.equal(calculateHeartRateFromRrMs(1200), 50);
  assert.equal(calculateHeartRateFromRrMs(750), 80);
  assert.throws(() => calculateHeartRateFromRrMs(0));

  // At 60 bpm (RR = 1000 ms, QT = 400 ms), all 4 QTc formulas equal 400.0 ms
  const qtc60 = calculateAllQtcFormulas(400, 1000);
  assert.equal(qtc60.bazettMs, 400);
  assert.equal(qtc60.fridericiaMs, 400);
  assert.equal(qtc60.framinghamMs, 400);
  assert.equal(qtc60.hodgesMs, 400);

  // At 100 bpm (RR = 600 ms, QT = 360 ms):
  // Bazett: 360 / sqrt(0.6) = 464.758 -> 464.8
  // Fridericia: 360 / cbrt(0.6) = 426.829 -> 426.8
  // Framingham: 360 + 154 * (1 - 0.6) = 421.6
  // Hodges: 360 + 1.75 * (100 - 60) = 430.0
  assert.equal(calculateQtcBazett(360, 600), 464.8);
  assert.equal(calculateQtcFridericia(360, 600), 426.8);
  assert.equal(calculateQtcFramingham(360, 600), 421.6);
  assert.equal(calculateQtcHodges(360, 600), 430.0);

  // Frontal QRS Axis
  assert.equal(calculateFrontalQrsAxis(0.866, 0.5).axisDegrees, 30);
  assert.equal(calculateFrontalQrsAxis(1.0, 1.0).axisDegrees, 45);
  assert.equal(calculateFrontalQrsAxis(0.5, -0.866).axisDegrees, -60);
  assert.equal(calculateFrontalQrsAxis(0, 1.0).axisDegrees, 90);
  assert.throws(() => calculateFrontalQrsAxis(0, 0));
  console.log('[PASS] 7. HR, Bazett/Fridericia/Framingham/Hodges QTc & Frontal QRS Axis');

  // 8. Annotation Visibility Guard (Learner Mode Pre-Submit vs Post-Submit)
  const preSubmitVisible = filterVisibleEcgAnnotations({
    annotations: fx1.sampleAnnotations,
    learnerMode: true,
    answerSubmitted: false,
    annotationsEnabled: true,
  });
  assert.ok(
    preSubmitVisible.every((a) => !a.revealsAnswer),
    'Learner mode MUST hide all answer-revealing annotations before submission'
  );
  assert.ok(preSubmitVisible.length < fx1.sampleAnnotations.length);

  const postSubmitVisible = filterVisibleEcgAnnotations({
    annotations: fx1.sampleAnnotations,
    learnerMode: true,
    answerSubmitted: true,
    annotationsEnabled: true,
  });
  assert.equal(postSubmitVisible.length, fx1.sampleAnnotations.length);

  const toggledOff = filterVisibleEcgAnnotations({
    annotations: fx1.sampleAnnotations,
    learnerMode: true,
    answerSubmitted: true,
    annotationsEnabled: false,
  });
  assert.equal(toggledOff.length, 0);
  console.log('[PASS] 8. Annotation Visibility Guard (Pre-Submit Lock & Post-Submit Toggle)');

  // 9. Missing Waveform Handling, Bounded LRU Cache & Firestore Rules Integrity
  const emptyPath = buildLeadSegmentSvgPath({
    waveform: { ...fx1.waveform, leads: {} },
    lead: 'II',
    startTimeSec: 0,
    endTimeSec: 2.5,
    originXMm: 0,
    baselineYMm: 10,
    paperSpeed: 25,
    gain: 10,
  });
  assert.equal(emptyPath, '', 'Missing lead waveform must degrade gracefully to empty path');

  const nullLoad = await loadExternalEcgWaveform(undefined);
  assert.equal(nullLoad, null);

  let rejectedNonHttps = false;
  try {
    await loadExternalEcgWaveform('http://insecure.example.com/ecg.json');
  } catch {
    rejectedNonHttps = true;
  }
  assert.equal(rejectedNonHttps, true, 'Non-HTTPS external waveform ref must be rejected');

  // Verify bounded LRU cache (max 8 entries)
  clearWaveformCache();
  for (let k = 0; k < 10; k += 1) {
    setCachedWaveform(`/assets/test_${k}.json`, { ...fx1.waveform, id: `k_${k}` });
  }
  assert.equal(getCachedWaveform('/assets/test_0.json'), null, 'Oldest entry should be evicted');
  assert.ok(getCachedWaveform('/assets/test_9.json'), 'Newest entry should remain cached');
  clearWaveformCache();

  // Verify Firestore rules protect cardio_ecg_cases with external waveformAssetRef and no inline raw arrays
  const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  assert.ok(rulesText.includes('match /cardio_ecg_cases/{caseId}'));
  assert.ok(rulesText.includes("'waveformAssetRef'"));
  assert.ok(rulesText.includes("'samplingFrequencyHz'"));
  assert.ok(!rulesText.includes("'rawSamples'"), 'Must not allow oversized inline waveform arrays in Firestore');
  console.log('[PASS] 9. Missing Waveform Handling, Bounded LRU Cache & Firestore Rules Integrity');

  console.log('\nALL PHASE 3A ECG VIEWER VERIFICATION CHECKS PASSED.');
}

runPhase3aTests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
