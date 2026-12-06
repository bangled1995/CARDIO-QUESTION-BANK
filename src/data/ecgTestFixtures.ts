import {
  STANDARD_ECG_LEADS,
  type EcgLeadName,
  type EcgSimulatedTestFixture,
} from '../types/ecg';
import {
  calculateAllQtcFormulas,
  calculateFrontalQrsAxis,
  calculateHeartRateFromRrMs,
} from '../utils/ecgCalculations';

export const MANDATORY_SIMULATED_FIXTURE_LABEL =
  'SIMULATED WAVEFORM — FOR SOFTWARE TESTING ONLY — NOT A VALIDATED CLINICAL ECG.' as const;

interface SyntheticBeatSpec {
  samplingFrequencyHz: number;
  durationSec: number;
  rrIntervalMs: number;
  prIntervalMs: number;
  qrsDurationMs: number;
  qtIntervalMs: number;
  /** Target Lead I & aVF net QRS amplitudes for exact axis testing */
  leadIRMv: number;
  leadISMv: number;
  leadAVFRMv: number;
  leadAVFSMv: number;
  /** Optional deterministic ST-segment shift in precordial leads V2–V4 for caliper testing */
  precordialStShiftMv: number;
}

function gaussian(t: number, center: number, sigma: number): number {
  const z = (t - center) / sigma;
  return Math.exp(-0.5 * z * z);
}

/**
 * Generate a deterministic mathematical 12-lead waveform using piecewise analytic Gaussians
 * and exact Einthoven limb-lead identities:
 *   II = I + III  (so III = II - I)
 *   aVR = -(I + II) / 2
 *   aVL = I - II / 2
 *   aVF = II - I / 2  =>  II = aVF + I / 2,  III = aVF - I / 2
 *
 * Strictly for software rendering, calibration, layout, and caliper accuracy testing.
 * NOT an authentic clinical ECG.
 */
function synthesizeDeterministic12Lead(spec: SyntheticBeatSpec): Record<EcgLeadName, number[]> {
  const totalSamples = Math.round(spec.samplingFrequencyHz * spec.durationSec);
  const rrSec = spec.rrIntervalMs / 1000;
  const prSec = spec.prIntervalMs / 1000;
  const qrsSec = spec.qrsDurationMs / 1000;
  const qtSec = spec.qtIntervalMs / 1000;

  // Place first P-wave onset at 0.300 s so every beat sits cleanly away from t=0 boundary
  const firstPOnsetSec = 0.3;

  // Pre-allocate arrays
  const leads: Record<EcgLeadName, number[]> = {
    I: new Array(totalSamples).fill(0),
    II: new Array(totalSamples).fill(0),
    III: new Array(totalSamples).fill(0),
    aVR: new Array(totalSamples).fill(0),
    aVL: new Array(totalSamples).fill(0),
    aVF: new Array(totalSamples).fill(0),
    V1: new Array(totalSamples).fill(0),
    V2: new Array(totalSamples).fill(0),
    V3: new Array(totalSamples).fill(0),
    V4: new Array(totalSamples).fill(0),
    V5: new Array(totalSamples).fill(0),
    V6: new Array(totalSamples).fill(0),
  };

  // Precordial deterministic templates (R, S, T, ST-shift)
  const precordialConfig: Record<
    'V1' | 'V2' | 'V3' | 'V4' | 'V5' | 'V6',
    { p: number; r: number; s: number; t: number; st: number }
  > = {
    V1: { p: 0.06, r: 0.2, s: -0.95, t: -0.1, st: 0 },
    V2: { p: 0.08, r: 0.45, s: -0.85, t: 0.25, st: spec.precordialStShiftMv },
    V3: { p: 0.09, r: 0.85, s: -0.5, t: 0.3, st: spec.precordialStShiftMv },
    V4: { p: 0.1, r: 1.25, s: -0.25, t: 0.32, st: spec.precordialStShiftMv * 0.75 },
    V5: { p: 0.1, r: 1.15, s: -0.12, t: 0.28, st: 0 },
    V6: { p: 0.09, r: 0.95, s: -0.05, t: 0.24, st: 0 },
  };

  // Exact limb orthogonal components from I and aVF via Einthoven equations:
  // II = aVF + 0.5 * I; III = aVF - 0.5 * I; aVR = -(0.75 * I + 0.5 * aVF); aVL = 0.75 * I - 0.5 * aVF
  const leadINetTarget = spec.leadIRMv - spec.leadISMv;
  const leadAVFNetTarget = spec.leadAVFRMv - spec.leadAVFSMv;

  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / spec.samplingFrequencyHz;
    if (t < firstPOnsetSec - 0.04) continue;

    const beatIndex = Math.floor((t - firstPOnsetSec + 0.04) / rrSec);
    const beatOrigin = firstPOnsetSec + beatIndex * rrSec;
    const localT = t - beatOrigin; // 0 = P onset

    // Landmark centers relative to P-wave onset
    const pCenter = 0.045;
    const pSigma = 0.015;

    const qrsOnset = prSec;
    const qCenter = qrsOnset + qrsSec * 0.18;
    const rCenter = qrsOnset + qrsSec * 0.5;
    const sCenter = qrsOnset + qrsSec * 0.82;
    const qrsSigma = qrsSec * 0.11;

    const jPoint = qrsOnset + qrsSec;
    const tCenter = qrsOnset + qtSec - 0.07;
    const tSigma = 0.032;

    const pShape = gaussian(localT, pCenter, pSigma);
    const qShape = gaussian(localT, qCenter, qrsSigma * 0.85);
    const rShape = gaussian(localT, rCenter, qrsSigma);
    const sShape = gaussian(localT, sCenter, qrsSigma * 0.9);
    const tShape = gaussian(localT, tCenter, tSigma);

    // Smooth flat plateau for deterministic ST-segment deviation testing between J-point and T onset
    const stWindow =
      localT >= jPoint && localT <= jPoint + 0.08
        ? Math.sin(Math.PI * Math.min(1, (localT - jPoint) / 0.08)) * 0.15 + 0.85
        : localT > jPoint + 0.08 && localT < jPoint + 0.12
        ? Math.max(0, 1 - (localT - (jPoint + 0.08)) / 0.04) * 0.85
        : 0;

    // Synthesize exact Lead I & Lead aVF
    const valI =
      0.11 * pShape +
      spec.leadIRMv * rShape -
      spec.leadISMv * sShape -
      0.06 * qShape +
      0.22 * tShape;

    const valAVF =
      0.1 * pShape +
      spec.leadAVFRMv * rShape -
      spec.leadAVFSMv * sShape -
      0.04 * qShape +
      0.2 * tShape;

    // Exact Einthoven / Goldberger derivations from I and aVF
    const valII = valAVF + 0.5 * valI;
    const valIII = valAVF - 0.5 * valI;
    const valAVR = -(valI + valII) / 2;
    const valAVL = valI - valII / 2;

    leads.I[i] = Math.round(valI * 10000) / 10000;
    leads.II[i] = Math.round(valII * 10000) / 10000;
    leads.III[i] = Math.round(valIII * 10000) / 10000;
    leads.aVR[i] = Math.round(valAVR * 10000) / 10000;
    leads.aVL[i] = Math.round(valAVL * 10000) / 10000;
    leads.aVF[i] = Math.round(valAVF * 10000) / 10000;

    for (const pLead of ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'] as const) {
      const cfg = precordialConfig[pLead];
      const v =
        cfg.p * pShape +
        cfg.r * rShape +
        cfg.s * sShape +
        cfg.t * tShape +
        cfg.st * stWindow;
      leads[pLead][i] = Math.round(v * 10000) / 10000;
    }

    // Keep unused target vars referenced to document intent
    void leadINetTarget;
    void leadAVFNetTarget;
  }

  return leads;
}

function buildFixture(params: {
  id: string;
  recordingCode: string;
  label: string;
  purpose: string;
  spec: SyntheticBeatSpec;
}): EcgSimulatedTestFixture {
  const leads = synthesizeDeterministic12Lead(params.spec);
  const qtc = calculateAllQtcFormulas(params.spec.qtIntervalMs, params.spec.rrIntervalMs);
  const leadINetMv = Math.round((params.spec.leadIRMv - params.spec.leadISMv) * 1000) / 1000;
  const leadAVFNetMv = Math.round((params.spec.leadAVFRMv - params.spec.leadAVFSMv) * 1000) / 1000;
  const axis = calculateFrontalQrsAxis(leadINetMv, leadAVFNetMv);
  const hr = calculateHeartRateFromRrMs(params.spec.rrIntervalMs);

  // Measure actual peak R-wave in Lead II for exact fixture verification
  const leadIIMax = Math.round(Math.max(...leads.II) * 1000) / 1000;

  const firstPOnset = 0.3;
  const prSec = params.spec.prIntervalMs / 1000;
  const qrsSec = params.spec.qrsDurationMs / 1000;
  const qtSec = params.spec.qtIntervalMs / 1000;
  const rrSec = params.spec.rrIntervalMs / 1000;

  const firstRPeak = firstPOnset + prSec + qrsSec * 0.5;
  const secondRPeak = firstRPeak + rrSec;

  return {
    id: params.id,
    label: params.label,
    purpose: params.purpose,
    mandatoryDisclaimer: MANDATORY_SIMULATED_FIXTURE_LABEL,
    waveform: {
      id: params.id,
      recordingCode: params.recordingCode,
      samplingFrequencyHz: params.spec.samplingFrequencyHz,
      durationSec: params.spec.durationSec,
      voltageUnits: 'mV',
      simultaneousAcquisition: true,
      leadNames: [...STANDARD_ECG_LEADS],
      leads,
      isSimulatedTestFixture: true,
      fixtureNotice: MANDATORY_SIMULATED_FIXTURE_LABEL,
    },
    knownGroundTruth: {
      samplingFrequencyHz: params.spec.samplingFrequencyHz,
      durationSec: params.spec.durationSec,
      rrIntervalMs: params.spec.rrIntervalMs,
      heartRateBpm: hr,
      prIntervalMs: params.spec.prIntervalMs,
      qrsDurationMs: params.spec.qrsDurationMs,
      qtIntervalMs: params.spec.qtIntervalMs,
      qtcBazettMs: qtc.bazettMs,
      qtcFridericiaMs: qtc.fridericiaMs,
      qtcFraminghamMs: qtc.framinghamMs,
      qtcHodgesMs: qtc.hodgesMs,
      leadINetMv,
      leadAVFNetMv,
      frontalQrsAxisDeg: axis.axisDegrees,
      leadIIRWaveMv: leadIIMax,
      v2StElevationMv: params.spec.precordialStShiftMv,
    },
    sampleAnnotations: [
      {
        id: `${params.id}_ann_p`,
        category: 'p_wave',
        lead: 'II',
        startTimeSec: firstPOnset + 0.045,
        label: 'P-wave peak (test marker)',
        teachingNote: 'Deterministic Gaussian P-wave test marker.',
        revealsAnswer: false,
      },
      {
        id: `${params.id}_ann_pr`,
        category: 'pr_interval',
        lead: 'II',
        startTimeSec: firstPOnset,
        endTimeSec: firstPOnset + prSec,
        label: `PR interval (${params.spec.prIntervalMs} ms)`,
        teachingNote: 'Measured from P-wave onset to QRS onset.',
        revealsAnswer: true,
      },
      {
        id: `${params.id}_ann_qrs`,
        category: 'qrs',
        lead: 'II',
        startTimeSec: firstPOnset + prSec,
        endTimeSec: firstPOnset + prSec + qrsSec,
        label: `QRS complex (${params.spec.qrsDurationMs} ms)`,
        teachingNote: 'Deterministic QRS test complex.',
        revealsAnswer: true,
      },
      {
        id: `${params.id}_ann_qt`,
        category: 'qt_interval',
        lead: 'II',
        startTimeSec: firstPOnset + prSec,
        endTimeSec: firstPOnset + prSec + qtSec,
        label: `QT interval (${params.spec.qtIntervalMs} ms)`,
        teachingNote: 'Measured from QRS onset to end of T wave.',
        revealsAnswer: true,
      },
      ...(params.spec.precordialStShiftMv > 0
        ? [
            {
              id: `${params.id}_ann_st`,
              category: 'st_segment' as const,
              lead: 'V2' as const,
              startTimeSec: firstPOnset + prSec + qrsSec,
              endTimeSec: firstPOnset + prSec + qrsSec + 0.08,
              voltageMv: params.spec.precordialStShiftMv,
              label: `Simulated ST offset (+${params.spec.precordialStShiftMv.toFixed(2)} mV)`,
              teachingNote: 'Synthetic mathematical plateau used only to test vertical voltage calipers.',
              revealsAnswer: true,
            },
          ]
        : []),
      {
        id: `${params.id}_ann_diag`,
        category: 'diagnostic_label',
        lead: 'II',
        startTimeSec: secondRPeak,
        label: `Test Fixture Reference (${hr} bpm · Axis ${axis.axisDegrees}°)`,
        teachingNote: 'Answer-revealing label hidden in learner mode until submission.',
        revealsAnswer: true,
      },
    ],
    measurementTargets: [
      {
        id: `${params.id}_meas_rr`,
        measurementType: 'rr_interval',
        lead: 'II',
        startTimeSec: firstRPeak,
        endTimeSec: secondRPeak,
        expectedValueMs: params.spec.rrIntervalMs,
        toleranceMs: 20,
        label: `RR Interval (Target ${params.spec.rrIntervalMs} ms = ${hr} bpm)`,
        revealsAnswer: true,
      },
      {
        id: `${params.id}_meas_pr`,
        measurementType: 'pr_interval',
        lead: 'II',
        startTimeSec: firstPOnset,
        endTimeSec: firstPOnset + prSec,
        expectedValueMs: params.spec.prIntervalMs,
        toleranceMs: 15,
        label: `PR Interval (Target ${params.spec.prIntervalMs} ms)`,
        revealsAnswer: true,
      },
      {
        id: `${params.id}_meas_qt`,
        measurementType: 'qt_interval',
        lead: 'II',
        startTimeSec: firstPOnset + prSec,
        endTimeSec: firstPOnset + prSec + qtSec,
        expectedValueMs: params.spec.qtIntervalMs,
        toleranceMs: 20,
        label: `QT Interval (Target ${params.spec.qtIntervalMs} ms)`,
        revealsAnswer: true,
      },
    ],
  };
}

export const ECG_SIMULATED_TEST_FIXTURES: EcgSimulatedTestFixture[] = [
  buildFixture({
    id: 'sim_ecg_fixture_500hz_60bpm',
    recordingCode: 'TEST-FIXTURE-01 (500 Hz)',
    label: 'Fixture 1: 500 Hz Baseline Calibration (60 bpm, Axis +30°)',
    purpose:
      'Verifies 500 Hz sampling, 25/50 mm/s paper speed, 5/10/20 mm/mV gain, 1000 ms RR (60 bpm), 160 ms PR, 80 ms QRS, 400 ms QT (all QTc formulas equal 400 ms at 60 bpm), and +30° frontal axis.',
    spec: {
      samplingFrequencyHz: 500,
      durationSec: 10,
      rrIntervalMs: 1000,
      prIntervalMs: 160,
      qrsDurationMs: 80,
      qtIntervalMs: 400,
      leadIRMv: 0.866,
      leadISMv: 0,
      leadAVFRMv: 0.5,
      leadAVFSMv: 0,
      precordialStShiftMv: 0,
    },
  }),
  buildFixture({
    id: 'sim_ecg_fixture_250hz_100bpm',
    recordingCode: 'TEST-FIXTURE-02 (250 Hz)',
    label: 'Fixture 2: 250 Hz Rate & Voltage Caliper Test (100 bpm, +0.20 mV ST offset)',
    purpose:
      'Verifies 250 Hz sampling frequency handling, divergence between Bazett/Fridericia/Framingham/Hodges QTc at 100 bpm (RR 600 ms, QT 360 ms), and +0.20 mV vertical caliper deflection in V2–V3.',
    spec: {
      samplingFrequencyHz: 250,
      durationSec: 10,
      rrIntervalMs: 600,
      prIntervalMs: 200,
      qrsDurationMs: 100,
      qtIntervalMs: 360,
      leadIRMv: 0.7,
      leadISMv: 0.1,
      leadAVFRMv: 0.7,
      leadAVFSMv: 0.1,
      precordialStShiftMv: 0.2,
    },
  }),
  buildFixture({
    id: 'sim_ecg_fixture_500hz_50bpm_axis',
    recordingCode: 'TEST-FIXTURE-03 (500 Hz)',
    label: 'Fixture 3: 500 Hz Bradycardic & Superior-Left Axis Test (50 bpm, Axis −60°)',
    purpose:
      'Verifies bradycardic QTc behaviour (RR 1200 ms, QT 440 ms), superior-left frontal axis calculation (Lead I +0.50 mV, aVF −0.866 mV = −60°), and 12×1 simultaneous vs 3×4 sequential layouts.',
    spec: {
      samplingFrequencyHz: 500,
      durationSec: 10,
      rrIntervalMs: 1200,
      prIntervalMs: 180,
      qrsDurationMs: 110,
      qtIntervalMs: 440,
      leadIRMv: 0.6,
      leadISMv: 0.1,
      leadAVFRMv: 0.134,
      leadAVFSMv: 1.0,
      precordialStShiftMv: 0,
    },
  }),
];

export const ECG_SIMULATED_FIXTURE_BY_ID: Record<string, EcgSimulatedTestFixture> =
  Object.fromEntries(ECG_SIMULATED_TEST_FIXTURES.map((f) => [f.id, f]));
