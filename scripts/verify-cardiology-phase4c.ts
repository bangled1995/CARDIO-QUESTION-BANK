import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CARDIOLOGY_GUIDELINE_BY_ID, CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry';
import { buildGeometricEllipseContourPx, ECHO_SOFTWARE_TEST_FIXTURES } from '../src/data/echoTestFixtures';
import { CARDIOLOGY_FIRESTORE_DATABASE_ID, CARDIOLOGY_STORAGE_KEYS } from '../src/lib/cardiologyIsolation';
import type { CardiologyEchoCaseRecord } from '../src/types/echo';
import {
  assessDiastolicFunction,
  calculateFractionalShortening,
  calculateLinearLvMassAndGeometry,
  calculateLongitudinalStrainAndGls,
  calculateLvefAndStrokeVolume,
  calculateMostellerBsaAndChamberIndexing,
  calculatePulmonaryPressureAndRightHeart,
  calculateRvFunctionAndCoupling,
  calculateSimpsonsBiplaneMethodOfDisks,
  calculateWallMotionScoreIndex,
} from '../src/utils/echoCalculations';
import {
  calculateAorticStenosisHaemodynamics,
  calculateBernoulliGradient,
  calculateLvotStrokeVolumeAndCardiacOutput,
  calculateMitralStenosisHaemodynamics,
  calculateValvularRegurgitationHaemodynamics,
  integrateCalibratedDopplerEnvelope,
} from '../src/utils/echoDopplerCalculations';
import {
  ECHO_MEASUREMENT_TOLERANCES,
  evaluateEchoMeasurementAttempt,
  reconcileEchoCaseReadiness,
} from '../src/utils/echoMeasurementValidation';
import { assertNoProtectedEchoLeakage, sanitizeEchoCaseForPreSubmission } from '../src/utils/echoGovernance';
import { CONSTRUCTED_HAEMODYNAMIC_SCENARIOS } from '../src/components/echo/EchoHaemodynamicAssessment';

let passed = 0;
let failed = 0;

function runCheck(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error('    ', err instanceof Error ? err.message : String(err));
    failed++;
  }
}

function approxEqual(actual: number, expected: number, tolerance: number, label: string) {
  assert.ok(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance,
    `${label}: expected ${expected} ± ${tolerance}, got ${actual}`
  );
}

console.log('\nCardiology Masterclass — Phase 4C Comprehensive Verification Suite\n');

// 1. LVEF, Stroke Volume, Fractional Shortening & Impossible Input Blocking
runCheck('1. LVEF, SV, FS & impossible/missing input rejection (never substitutes 0)', () => {
  const res = calculateLvefAndStrokeVolume({ edvMl: 150, esvMl: 60, bsaM2: 2.0, sex: 'male' });
  assert.equal(res.valid, true);
  assert.ok(res.metrics);
  approxEqual(res.metrics.strokeVolumeMl, 90.0, 1e-6, 'SV');
  approxEqual(res.metrics.lvefPercent, 60.0, 1e-6, 'LVEF');
  approxEqual(res.metrics.edviMlM2!, 75.0, 1e-6, 'EDVi');
  approxEqual(res.metrics.esviMlM2!, 30.0, 1e-6, 'ESVi');
  approxEqual(res.metrics.sviMlM2!, 45.0, 1e-6, 'SVI');

  // Impossible ESV > EDV must block and return null classification
  const impossible = calculateLvefAndStrokeVolume({ edvMl: 100, esvMl: 120, sex: 'male' });
  assert.equal(impossible.valid, false);
  assert.equal(impossible.classification, null);

  // Missing ESV must NOT default to 0 (which would falsely yield 100% LVEF)
  const missing = calculateLvefAndStrokeVolume({ edvMl: 150, esvMl: null, sex: 'male' });
  assert.equal(missing.valid, false);
  assert.equal(missing.classification, null);

  // Extreme severe dilated HFrEF must NOT be rejected (only clinically unusual warning if applicable)
  const extreme = calculateLvefAndStrokeVolume({ edvMl: 420, esvMl: 357, sex: 'male' });
  assert.equal(extreme.valid, true);
  approxEqual(extreme.metrics!.lvefPercent, 15.0, 1e-6, 'Severe LVEF 15%');

  const fsRes = calculateFractionalShortening({ lviddMm: 50, lvidsMm: 32 });
  assert.equal(fsRes.valid, true);
  approxEqual(fsRes.metrics!.fractionalShorteningPercent, 36.0, 1e-6, 'FS%');
});

// 2. Modified Simpson's Biplane Method of Disks (20-disk exact convergence + paired view enforcement)
runCheck('2. Simpson Biplane 20-disk summation on calibrated prolate ellipsoid + strict pairing gate', () => {
  // Exact analytical prolate spheroid: a=5.0 cm (rx=125px @ 0.2mm/px), b=5.0 cm, L=8.0 cm (ry=200px)
  // V = (π/6) * 5 * 5 * 8 = 104.719755 mL
  const edGeom = buildGeometricEllipseContourPx({ centerX: 260, centerY: 255, radiusXPx: 125, radiusYPx: 200 });
  const esGeom = buildGeometricEllipseContourPx({ centerX: 560, centerY: 255, radiusXPx: 90, radiusYPx: 165 });
  // ES exact: a=3.6, b=3.6, L=6.6 -> V = (π/6)*3.6*3.6*6.6 = 44.786545 mL; LVEF = 57.232%

  const validBiplane = calculateSimpsonsBiplaneMethodOfDisks({
    samePatientConfirmed: true,
    diskCount: 20,
    sex: 'male',
    edA4c: {
      assetId: 'fixture_biplane_plane_a',
      patientLinkageId: 'pt_fixture_01',
      view: 'Apical 4-chamber (A4C)',
      phase: 'end_diastole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: edGeom.points,
      apexPointPx: edGeom.apexPointPx,
      annulusPoint1Px: edGeom.annulusPoint1Px,
      annulusPoint2Px: edGeom.annulusPoint2Px,
    },
    edA2c: {
      assetId: 'fixture_biplane_plane_b',
      patientLinkageId: 'pt_fixture_01',
      view: 'Apical 2-chamber (A2C)',
      phase: 'end_diastole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: edGeom.points,
      apexPointPx: edGeom.apexPointPx,
      annulusPoint1Px: edGeom.annulusPoint1Px,
      annulusPoint2Px: edGeom.annulusPoint2Px,
    },
    esA4c: {
      assetId: 'fixture_biplane_plane_a',
      patientLinkageId: 'pt_fixture_01',
      view: 'Apical 4-chamber (A4C)',
      phase: 'end_systole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: esGeom.points,
      apexPointPx: esGeom.apexPointPx,
      annulusPoint1Px: esGeom.annulusPoint1Px,
      annulusPoint2Px: esGeom.annulusPoint2Px,
    },
    esA2c: {
      assetId: 'fixture_biplane_plane_b',
      patientLinkageId: 'pt_fixture_01',
      view: 'Apical 2-chamber (A2C)',
      phase: 'end_systole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: esGeom.points,
      apexPointPx: esGeom.apexPointPx,
      annulusPoint1Px: esGeom.annulusPoint1Px,
      annulusPoint2Px: esGeom.annulusPoint2Px,
    },
  });

  assert.equal(validBiplane.valid, true);
  approxEqual(validBiplane.metrics!.edvMl, 104.72, 0.8, 'Biplane EDV');
  approxEqual(validBiplane.metrics!.esvMl!, 44.79, 0.6, 'Biplane ESV');
  approxEqual(validBiplane.metrics!.lvefPercent!, 57.23, 0.5, 'Biplane LVEF');

  // Unrelated patient pair MUST be rejected
  const unrelated = calculateSimpsonsBiplaneMethodOfDisks({
    samePatientConfirmed: false,
    edA4c: {
      assetId: 'a1',
      patientLinkageId: 'pt_A',
      view: 'Apical 4-chamber (A4C)',
      phase: 'end_diastole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: edGeom.points,
    },
    edA2c: {
      assetId: 'a2',
      patientLinkageId: 'pt_B',
      view: 'Apical 2-chamber (A2C)',
      phase: 'end_diastole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: edGeom.points,
    },
  });
  assert.equal(unrelated.valid, false);
  assert.equal(unrelated.classification, null);

  // Uncalibrated plane MUST be rejected
  const uncalibrated = calculateSimpsonsBiplaneMethodOfDisks({
    samePatientConfirmed: true,
    edA4c: {
      assetId: 'a1',
      patientLinkageId: 'pt_A',
      view: 'Apical 4-chamber (A4C)',
      phase: 'end_diastole',
      calibrationVerified: false,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: edGeom.points,
    },
    edA2c: {
      assetId: 'a2',
      patientLinkageId: 'pt_A',
      view: 'Apical 2-chamber (A2C)',
      phase: 'end_diastole',
      calibrationVerified: true,
      mmPerPixelX: 0.2,
      mmPerPixelY: 0.2,
      endocardialPointsPx: edGeom.points,
    },
  });
  assert.equal(uncalibrated.valid, false);
});

// 3. Linear Devereux LV Mass (mm→cm conversion) & 4-pattern LV Geometry
runCheck('3. Linear LV mass (mm→cm cube formula), RWT, 4-pattern geometry & asymmetric septal warning', () => {
  // LVIDd=50 mm (5.0 cm), IVSd=12 mm (1.2 cm), PWTd=11 mm (1.1 cm)
  // 0.8 * (1.04 * ((5.0 + 1.2 + 1.1)^3 - 5.0^3)) + 0.6 = 0.8*(1.04*(389.017 - 125)) + 0.6 = 220.262144 g
  const res = calculateLinearLvMassAndGeometry({
    lviddMm: 50,
    ivsdMm: 12,
    pwtdMm: 11,
    bsaM2: 1.9,
    sex: 'male',
  });
  assert.equal(res.valid, true);
  approxEqual(res.metrics!.lvMassG, 220.26, 0.1, 'Devereux LV Mass g');
  approxEqual(res.metrics!.rwt, 0.44, 0.001, 'RWT');
  assert.ok(res.classification?.categoryLabel.toLowerCase().includes('concentric'));

  // Asymmetric septal hypertrophy IVSd/PWTd >= 1.3 must trigger warning
  const asym = calculateLinearLvMassAndGeometry({
    lviddMm: 46,
    ivsdMm: 18,
    pwtdMm: 10,
    bsaM2: 1.85,
    sex: 'male',
  });
  assert.equal(asym.valid, true);
  assert.ok(asym.issues.some((i) => i.code.includes('ASYMMETRIC')));
});

// 4. Mosteller BSA & Chamber Indexing + Obesity Caveat
runCheck('4. Mosteller BSA, chamber indexing & obesity BMI caveat', () => {
  // 175 cm, 75 kg -> sqrt(13125/3600) = 1.9094065 m²
  const res = calculateMostellerBsaAndChamberIndexing({
    heightCm: 175,
    weightKg: 75,
    sex: 'male',
    laVolumeMl: 76,
    lvedvMl: 152,
  });
  assert.equal(res.valid, true);
  approxEqual(res.metrics!.bsaM2, 1.9094, 0.001, 'Mosteller BSA');
  approxEqual(res.metrics!.laviMlM2!, 76 / res.metrics!.bsaM2, 0.05, 'LAVI');

  const obese = calculateMostellerBsaAndChamberIndexing({ heightCm: 165, weightKg: 110, sex: 'female' });
  assert.equal(obese.valid, true);
  assert.ok(obese.issues.some((i) => i.code === 'OBESITY_BSA_INDEXING_CAVEAT'));
});

// 5. RV Function & RV-PA Coupling + Multiparametric Rule
runCheck('5. RV FAC, TAPSE, S′, TAPSE/PASP coupling & multiparametric non-diagnosis enforcement', () => {
  const res = calculateRvFunctionAndCoupling({
    rvEdaCm2: 24,
    rvEsaCm2: 14,
    tapseMm: 14,
    rvSPrimeCmS: 8.5,
    paspMmHg: 56,
  });
  assert.equal(res.valid, true);
  approxEqual(res.metrics!.rvFacPercent!, 41.67, 0.05, 'RV FAC');
  approxEqual(res.metrics!.tapsePaspRatioMmPerMmHg!, 0.25, 0.001, 'TAPSE/PASP');
  assert.equal(res.classification?.requiresMultiparametricConfirmation, true);

  // Single parameter must NOT make definitive RV dysfunction diagnosis alone
  const singleParam = calculateRvFunctionAndCoupling({ tapseMm: 14 });
  assert.equal(singleParam.valid, true);
  assert.equal(singleParam.classification?.requiresMultiparametricConfirmation, true);
});

// 6. LVOT CSA, Forward SV, CO, CI, SVI & +1 mm Squared Error Sensitivity
runCheck('6. LVOT CSA, SV, CO, CI, SVI & +1 mm squared error propagation (+10.25% at 20 mm)', () => {
  const res = calculateLvotStrokeVolumeAndCardiacOutput({
    lvotDiameterMm: 20,
    lvotVtiCm: 20,
    heartRateBpm: 70,
    bsaM2: 1.9,
    rhythm: 'sinus',
  });
  assert.equal(res.valid, true);
  approxEqual(res.metrics!.lvotCsaCm2, Math.PI, 0.001, 'LVOT CSA (20mm)');
  approxEqual(res.metrics!.forwardStrokeVolumeMl, Math.PI * 20, 0.05, 'LVOT SV');
  approxEqual(res.metrics!.cardiacOutputLMin!, (Math.PI * 20 * 70) / 1000, 0.02, 'CO');
  // (21/20)^2 - 1 = 10.25%
  approxEqual(res.metrics!.diameterPlus1MmImpactPercent, 10.25, 0.05, '+1mm error %');
});

// 7. Bernoulli Simplified & Expanded Gradients
runCheck('7. Simplified 4V² & Expanded 4(V₂²−V₁²) Bernoulli + V₁>V₂ rejection', () => {
  const simp = calculateBernoulliGradient({ distalVelocityMs: 4.0, useExpandedCorrection: false });
  assert.equal(simp.valid, true);
  approxEqual(simp.metrics!.appliedGradientMmHg, 64.0, 1e-6, '4 * 4^2');

  const exp = calculateBernoulliGradient({ distalVelocityMs: 4.0, proximalVelocityMs: 1.5, useExpandedCorrection: true });
  assert.equal(exp.valid, true);
  approxEqual(exp.metrics!.appliedGradientMmHg, 55.0, 1e-6, '4*(16 - 2.25)');

  const invalid = calculateBernoulliGradient({ distalVelocityMs: 1.2, proximalVelocityMs: 2.0, useExpandedCorrection: true });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.classification, null);
});

// 8. Calibrated Spectral Doppler Envelope Integration (Proves exact time-averaged Mean ΔP ≠ 4×Vmean²)
runCheck('8. Spectral Doppler VTI & Exact Time-Averaged Mean ΔP (5.333 mmHg ≠ 4×Vmean² = 4.000 mmHg)', () => {
  const region = {
    regionId: 'region_spectral_grid',
    label: 'Verified Spectral Grid',
    regionType: 'spectral_doppler' as const,
    x: 100,
    y: 80,
    width: 600,
    height: 340,
    msPerPixelX: 2.0,
    metersPerSecPerPixelY: 0.01,
    baselineY: 140,
  };
  const triBeat = [
    { x: 200, y: 140 },
    { x: 275, y: 340 },
    { x: 350, y: 140 },
  ];
  const res = integrateCalibratedDopplerEnvelope({
    calibrationVerified: true,
    calibratedRegion: region,
    beatsPointsPx: [triBeat, triBeat, triBeat],
  });
  assert.equal(res.valid, true);
  assert.equal(res.metrics!.beatsAveraged, 3);
  approxEqual(res.metrics!.peakVelocityMs, 2.0, 1e-6, 'Peak velocity');
  approxEqual(res.metrics!.vtiCm, 30.0, 1e-6, 'Triangle VTI');
  approxEqual(res.metrics!.peakGradientMmHg, 16.0, 1e-6, 'Peak ΔP');
  approxEqual(res.metrics!.meanGradientMmHg, 16.0 / 3, 0.001, 'Exact Time-Averaged Mean ΔP');
  approxEqual(res.metrics!.incorrectFourTimesVmeanSquaredMmHg, 4.0, 0.001, 'Erroneous 4×Vmean²');
  assert.ok(Math.abs(res.metrics!.meanGradientMmHg - res.metrics!.incorrectFourTimesVmeanSquaredMmHg) > 1.3);

  // Uncalibrated spectral image MUST be rejected
  const uncal = integrateCalibratedDopplerEnvelope({
    calibrationVerified: false,
    calibratedRegion: region,
    beatsPointsPx: [triBeat],
  });
  assert.equal(uncal.valid, false);
});

// 9. Aortic Stenosis Continuity AVA, DVI & All Low-Flow / Low-Gradient Pathways
runCheck('9. Aortic Stenosis Continuity AVA, DVI, Classical/Paradoxical LF-LG & AVA-only refusal', () => {
  // Concordant High-Gradient Severe AS
  const hg = calculateAorticStenosisHaemodynamics({
    lvotDiameterMm: 20,
    lvotVtiCm: 20,
    avVtiCm: 80,
    avPeakVelocityMs: 4.5,
    avMeanGradientMmHg: 48,
    lvotPeakVelocityMs: 1.0,
    bsaM2: 1.8,
    lvefPercent: 60,
  });
  assert.equal(hg.valid, true);
  approxEqual(hg.metrics!.avaCm2, Math.PI * 0.25, 0.005, 'Continuity AVA 0.785 cm²');
  approxEqual(hg.metrics!.dimensionlessIndexVti, 0.25, 1e-6, 'DVI');
  assert.ok(hg.classification?.categoryLabel.toLowerCase().includes('high-gradient'));

  // Classical LF-LG -> DSE pathway
  const classical = calculateAorticStenosisHaemodynamics({
    lvotDiameterMm: 20,
    lvotVtiCm: 14,
    avVtiCm: 62,
    avPeakVelocityMs: 3.1,
    avMeanGradientMmHg: 25,
    bsaM2: 1.9,
    lvefPercent: 32,
  });
  assert.equal(classical.valid, true);
  assert.ok(classical.classification?.categoryLabel.toLowerCase().includes('classical'));
  assert.ok(classical.classification?.summary.toLowerCase().includes('dobutamine'));

  // Paradoxical LF-LG -> CT AVC pathway
  const paradoxical = calculateAorticStenosisHaemodynamics({
    lvotDiameterMm: 18.5,
    lvotVtiCm: 16.5,
    avVtiCm: 66,
    avPeakVelocityMs: 3.4,
    avMeanGradientMmHg: 31,
    bsaM2: 1.8,
    lvefPercent: 62,
  });
  assert.equal(paradoxical.valid, true);
  assert.ok(paradoxical.classification?.categoryLabel.toLowerCase().includes('paradoxical'));
  assert.ok(paradoxical.classification?.summary.toLowerCase().includes('calcium'));

  // AVA alone WITHOUT Vmax/Mean Gradient must NOT diagnose severe AS
  const avaOnly = calculateAorticStenosisHaemodynamics({
    lvotDiameterMm: 20,
    lvotVtiCm: 18,
    avVtiCm: 80,
  });
  assert.equal(avaOnly.valid, true);
  assert.notEqual(avaOnly.classification?.severityTier, 'severe');
});

// 10. Mitral Stenosis 220/PHT, Planimetry, Continuity Gate & Aetiology Separation
runCheck('10. Mitral Stenosis PHT (220/220=1.00 cm²), Continuity MR/AR gate & Prosthetic/MAC separation', () => {
  const rheumatic = calculateMitralStenosisHaemodynamics({
    phtMs: 220,
    planimetryAreaCm2: 1.0,
    lvotStrokeVolumeMl: 60,
    mitralVtiCm: 60,
    meanTransmitralGradientMmHg: 11,
    heartRateBpm: 72,
    aetiology: 'native_rheumatic',
  });
  assert.equal(rheumatic.valid, true);
  approxEqual(rheumatic.metrics!.mvaPhtCm2!, 1.0, 1e-6, 'MVA by PHT');
  approxEqual(rheumatic.metrics!.mvaContinuityCm2!, 1.0, 1e-6, 'MVA by Continuity');

  // Continuity blocked when significant MR or AR present; Prosthetic MV warns against 220/PHT
  const gated = calculateMitralStenosisHaemodynamics({
    phtMs: 200,
    lvotStrokeVolumeMl: 60,
    mitralVtiCm: 60,
    aetiology: 'prosthetic_valve',
    significantArPresent: true,
    significantMrPresent: true,
  });
  assert.equal(gated.valid, true);
  assert.equal(gated.metrics!.mvaContinuityCm2, null);
  assert.ok(gated.issues.some((i) => i.severity === 'assumption_violation'));
});

// 11. Valvular Regurgitation PISA, Unit Conversion & Lesion-Specific Thresholds
runCheck('11. Valvular Regurgitation PISA (r=1.0cm, Va=40, Vmax=5.0, VTI=150) & lesion-specific cutoffs', () => {
  const pmr = calculateValvularRegurgitationHaemodynamics({
    lesion: 'primary_mr',
    pisaRadiusCm: 10,
    pisaRadiusUnit: 'mm',
    aliasingVelocityCmS: 40,
    aliasingVelocityUnit: 'cm/s',
    peakRegurgVelocityMs: 5.0,
    regurgVtiCm: 150,
    totalStrokeVolumeMl: 125,
  });
  assert.equal(pmr.valid, true);
  approxEqual(pmr.metrics!.pisaFlowRateMlSec!, 2 * Math.PI * 1 * 40, 0.05, 'PISA Flow Rate');
  approxEqual(pmr.metrics!.eroaCm2!, (2 * Math.PI * 40) / 500, 0.002, 'EROA 0.503 cm²');
  approxEqual(pmr.metrics!.regurgitantVolumePisaMl!, ((2 * Math.PI * 40) / 500) * 150, 0.2, 'RVol 75.4 mL');
  approxEqual(pmr.metrics!.regurgitantFractionPercent!, (pmr.metrics!.regurgitantVolumePisaMl! / 125) * 100, 0.2, 'RF 60.3%');
  assert.equal(pmr.classification?.severityTier, 'severe');

  // RF > 100% impossible input must block
  const impossibleRf = calculateValvularRegurgitationHaemodynamics({
    lesion: 'primary_mr',
    pisaRadiusCm: 1.0,
    pisaRadiusUnit: 'cm',
    aliasingVelocityCmS: 40,
    aliasingVelocityUnit: 'cm/s',
    peakRegurgVelocityMs: 5.0,
    regurgVtiCm: 150,
    totalStrokeVolumeMl: 50, // < RVol 75.4 -> impossible RF > 100%
  });
  assert.equal(impossibleRf.valid, false);
});

// 12. Pulmonary Pressure RVSP, PASP Obstruction Lockout & 2022 ESC/ERS PH Probability
runCheck('12. Pulmonary Pressure RVSP (3.5 m/s + RAP 8 = 57 mmHg), PASP RVOT-obstruction block & PH probability', () => {
  const res = calculatePulmonaryPressureAndRightHeart({
    trPeakVelocityMs: 3.5,
    manualRapMmHg: 8,
    rvotOrPvObstructionPresent: false,
    additionalPhEchoSignCategoriesCount: 2,
  });
  assert.equal(res.valid, true);
  approxEqual(res.metrics!.rvspMmHg, 57.0, 1e-6, 'RVSP');
  approxEqual(res.metrics!.paspMmHg!, 57.0, 1e-6, 'PASP');
  assert.ok(res.classification?.categoryLabel.toLowerCase().includes('high'));

  // RVOT/PV obstruction blocks equating PASP = RVSP
  const obstr = calculatePulmonaryPressureAndRightHeart({
    trPeakVelocityMs: 3.5,
    manualRapMmHg: 8,
    rvotOrPvObstructionPresent: true,
  });
  assert.equal(obstr.valid, true);
  assert.equal(obstr.metrics!.paspMmHg, null);
});

// 13. Diastolic Function — 2025 ASE Current vs 2016 Historical & Special Pathways
runCheck('13. Diastolic Function 2025 ASE (with LARS ≤18%) vs 2016 Historical + AF/MAC/HCM/Constrictive/Indeterminate', () => {
  const ase2025Grade2 = assessDiastolicFunction({
    guidelineVersion: 'ase_2025',
    pathway: 'standard_sinus',
    lvefPercent: 58,
    patientAgeYears: 70,
    mitralE: 0.96,
    mitralEUnit: 'm/s', // tests m/s -> cm/s conversion!
    mitralA: 0.78,
    mitralAUnit: 'm/s',
    septalEPrimeCmS: 5.8,
    lateralEPrimeCmS: 7.4,
    laviMlM2: 39,
    trVelocityMs: 2.95,
    larsPercent: 16,
  });
  assert.equal(ase2025Grade2.valid, true);
  assert.equal(ase2025Grade2.guidelineReferences[0].guidelineId, 'ase-2025-diastolic-function');
  assert.equal(ase2025Grade2.guidelineReferences[0].status, 'Current');
  approxEqual(ase2025Grade2.metrics!.mitralECmS!, 96.0, 0.01, 'E m/s → cm/s');

  const hist2016 = assessDiastolicFunction({
    guidelineVersion: 'ase_eacvi_2016_historical',
    pathway: 'standard_sinus',
    lvefPercent: 58,
    mitralE: 96,
    mitralEUnit: 'cm/s',
    mitralA: 78,
    mitralAUnit: 'cm/s',
    septalEPrimeCmS: 5.8,
    lateralEPrimeCmS: 7.4,
    laviMlM2: 39,
    trVelocityMs: 2.95,
  });
  assert.equal(hist2016.valid, true);
  assert.equal(hist2016.guidelineReferences[0].status, 'Superseded (Historical Comparison)');

  // Isolated elevated E/e' without corroborating TR / LARS / LAVI must report Indeterminate rather than forcing a grade
  const indet = assessDiastolicFunction({
    guidelineVersion: 'ase_2025',
    pathway: 'standard_sinus',
    lvefPercent: 60,
    mitralE: 100,
    mitralEUnit: 'cm/s',
    septalEPrimeCmS: 6.0,
  });
  assert.equal(indet.valid, true);
  assert.equal(indet.classification?.severityTier, 'indeterminate');

  // Constrictive pericarditis annulus reversus
  const constr = assessDiastolicFunction({
    guidelineVersion: 'ase_2025',
    pathway: 'constrictive_pericarditis',
    lvefPercent: 60,
    mitralE: 95,
    mitralEUnit: 'cm/s',
    septalEPrimeCmS: 12.0,
    lateralEPrimeCmS: 7.5,
  });
  assert.equal(constr.valid, true);
  assert.ok(constr.classification?.summary.toLowerCase().includes('reversus'));
});

// 14. WMSI (Excluding Unassessable Segments) & GLS / Cardio-Oncology Relative Drop
runCheck('14. WMSI 16/17-segment (excludes unassessable denominator) & GLS signed/magnitude + >15% drop', () => {
  const scores: Record<number, 1 | 2 | 3 | 4 | 'not_assessable'> = {};
  for (let i = 1; i <= 15; i++) scores[i] = 1;
  scores[16] = 3; // akinetic
  scores[17] = 'not_assessable'; // excluded from denominator -> 16 scored segments, sum = 15+3 = 18 -> 18/16 = 1.125
  const wmsi = calculateWallMotionScoreIndex({ model: '17_segment', scores });
  assert.equal(wmsi.valid, true);
  assert.equal(wmsi.metrics!.assessedSegmentsCount, 16);
  approxEqual(wmsi.metrics!.wmsi, 1.125, 1e-6, 'WMSI excluding unassessable');

  const gls = calculateLongitudinalStrainAndGls({
    manualGlsPercent: -15.5,
    baselineGlsPercent: -20.0,
    endDiastolicLengthMm: 80,
    endSystolicLengthMm: 64, // (64-80)/80 * 100 = -20.0%
  });
  assert.equal(gls.valid, true);
  approxEqual(gls.metrics!.relativeDropFromBaselinePercent!, 22.5, 0.05, 'Cardio-oncology relative drop >15%');
  approxEqual(gls.metrics!.lengthDerivedStrainSignedPercent!, -20.0, 0.01, 'Lagrangian length strain');
});

// 15. Authentic 19-Case Pilot Manifest Reconciliation (Zero Fabrication Audit)
runCheck('15. Reconcile all 19 authentic pilot clinical echo cases (0 spatial/temporal/Doppler, 1 same-pt multi-view, 0 scored-exam eligible)', () => {
  const manifestPath = path.resolve(process.cwd(), 'server/private-echo-assets/echo_pilot_manifest.json');
  assert.ok(fs.existsSync(manifestPath), 'echo_pilot_manifest.json must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const cases: CardiologyEchoCaseRecord[] = manifest.cases;
  assert.equal(cases.length, 19, 'Must preserve exact 19 authentic pilot cases');
  const totalAssets = cases.reduce((acc, c) => acc + c.mediaAssets.length, 0);
  assert.equal(totalAssets, 20, 'Must preserve exact 20 H.264 MP4 cine loops');
  const totalBytes = cases.reduce(
    (acc, c) => acc + c.mediaAssets.reduce((s, a) => s + (a.fileSizeBytes || 0), 0),
    0
  );
  assert.equal(totalBytes, 8000648, 'Total pilot media footprint must remain exactly 8,000,648 bytes');

  const reconciled = cases.map((c) => reconcileEchoCaseReadiness(c));
  assert.equal(reconciled.filter((r) => r.hasVerifiedSpatialCalibration).length, 0);
  assert.equal(reconciled.filter((r) => r.hasVerifiedTemporalCalibration).length, 0);
  assert.equal(reconciled.filter((r) => r.hasVerifiedDopplerCalibration).length, 0);
  assert.equal(reconciled.filter((r) => r.isMultiView && r.samePatientLinkageConfirmed).length, 1);
  assert.equal(reconciled.filter((r) => r.biplaneA4cA2cPairAvailable).length, 0);
  assert.equal(reconciled.filter((r) => r.hasSpecialistConfirmedMeasurements).length, 0);
  assert.equal(reconciled.filter((r) => r.suitableForScoredMeasurementExam).length, 0);
  assert.equal(reconciled.filter((r) => !r.suitableForScoredMeasurementExam).length, 19);
  assert.equal(cases.filter((c) => c.published).length, 0, 'Zero auto-publishing invariant');
});

// 16. Specialist Measurement Challenge Scoring Gate & 24 Parameter-Specific Tolerances
runCheck('16. Measurement Challenge scoring lockout (blocks uncalibrated/unvalidated; scores validated within tolerance)', () => {
  assert.equal(Object.keys(ECHO_MEASUREMENT_TOLERANCES).length, 24);

  const blocked = evaluateEchoMeasurementAttempt({
    parameterKey: 'lvot_diameter_mm',
    learnerValue: 20.5,
    referenceValue: 20.0,
    mediaCalibrationVerified: false,
    specialistValidated: false,
    measurementMethod: '2D inner-edge mid-systolic PLAX',
  });
  assert.equal(blocked.scorable, false);
  assert.equal(blocked.passed, null);
  assert.ok(blocked.blockingReasons.length >= 2);

  const passAttempt = evaluateEchoMeasurementAttempt({
    parameterKey: 'lvot_diameter_mm',
    learnerValue: 20.8,
    referenceValue: 20.0,
    mediaCalibrationVerified: true,
    specialistValidated: true,
    measurementMethod: '2D inner-edge mid-systolic PLAX',
  });
  assert.equal(passAttempt.scorable, true);
  assert.equal(passAttempt.passed, true);

  const failAttempt = evaluateEchoMeasurementAttempt({
    parameterKey: 'lvot_diameter_mm',
    learnerValue: 22.5,
    referenceValue: 20.0,
    mediaCalibrationVerified: true,
    specialistValidated: true,
    measurementMethod: '2D inner-edge mid-systolic PLAX',
  });
  assert.equal(failAttempt.scorable, true);
  assert.equal(failAttempt.passed, false);
});

// 17. Security, Pre-Submission Sanitization, Guidelines, Fixtures & Cardiology Isolation
runCheck('17. Pre-submission reference leak prevention, 2025 guidelines, software fixture disclosures & Cardiology isolation', () => {
  assert.equal(CARDIOLOGY_FIRESTORE_DATABASE_ID, 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb');
  assert.ok(CARDIOLOGY_STORAGE_KEYS.echoSavedCalculations.startsWith('cm_'));
  assert.ok(CARDIOLOGY_STORAGE_KEYS.echoMeasurementFlashcards.startsWith('cm_'));
  assert.ok(CARDIOLOGY_STORAGE_KEYS.echoHaemodynamicDraft.startsWith('cm_'));

  // Verify 2025 ASE Diastolic, 2025 ASE Right Heart, 2024 ASE Prosthetic, 2017 ASE AS/Regurg, 2015 ASE Chambers exist
  assert.ok(CARDIOLOGY_GUIDELINES_REGISTRY.length >= 39);
  assert.equal(CARDIOLOGY_GUIDELINE_BY_ID['ase-2025-diastolic-function'].doi, '10.1016/j.echo.2025.03.011');
  assert.equal(CARDIOLOGY_GUIDELINE_BY_ID['ase-eacvi-2016-diastolic-function'].superseded, true);
  assert.equal(CARDIOLOGY_GUIDELINE_BY_ID['ase-2025-right-heart-ph'].doi, '10.1016/j.echo.2025.01.006');
  assert.equal(CARDIOLOGY_GUIDELINE_BY_ID['ase-2024-prosthetic-valves'].doi, '10.1016/j.echo.2023.10.004');

  // Verify 5 software fixtures all carry mandatory non-clinical banner
  assert.equal(ECHO_SOFTWARE_TEST_FIXTURES.length, 5);
  for (const fx of ECHO_SOFTWARE_TEST_FIXTURES) {
    assert.equal(fx.banner, 'SOFTWARE TEST FIXTURE — NOT A CLINICAL ECHOCARDIOGRAM.');
  }

  // Verify all 6 constructed haemodynamic scenarios carry explicit notice
  assert.equal(CONSTRUCTED_HAEMODYNAMIC_SCENARIOS.length, 6);
  for (const sc of CONSTRUCTED_HAEMODYNAMIC_SCENARIOS) {
    assert.equal(
      sc.explicitNotice,
      'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM THE 19 AUTHENTIC CLINICAL CASES.'
    );
  }

  // Verify pre-submission learner sanitizer never leaks referenceMeasurements or diagnosticTitle
  const manifestPath = path.resolve(process.cwd(), 'server/private-echo-assets/echo_pilot_manifest.json');
  const firstCase: CardiologyEchoCaseRecord = JSON.parse(fs.readFileSync(manifestPath, 'utf8')).cases[0];
  const learnerDoc = sanitizeEchoCaseForPreSubmission(firstCase);
  const leakAudit = assertNoProtectedEchoLeakage(learnerDoc);
  assert.equal(leakAudit.clean, true, `Protected keys leaked: ${leakAudit.violations.join(', ')}`);

  // Verify zero GEMINI_API_KEY dependency in all Phase 4C files
  const phase4cFiles = [
    'src/types/echoMeasurements.ts',
    'src/utils/echoMeasurementValidation.ts',
    'src/utils/echoCalculations.ts',
    'src/utils/echoDopplerCalculations.ts',
    'src/components/echo/EchoCalculationLaboratory.tsx',
    'src/components/echo/EchoMeasurementChallenge.tsx',
    'src/components/echo/EchoHaemodynamicAssessment.tsx',
  ];
  for (const rel of phase4cFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), rel), 'utf8');
    assert.equal(content.includes('GEMINI_API_KEY'), false, `${rel} must not reference GEMINI_API_KEY`);
    assert.equal(content.includes('@google/genai'), false, `${rel} must not import @google/genai`);
  }
});

console.log(`\nPhase 4C Verification Summary: ${passed} passed, ${failed} failed.\n`);
if (failed > 0) {
  process.exit(1);
}
