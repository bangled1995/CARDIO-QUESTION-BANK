/**
 * Cardiology Masterclass — Phase 5D: Deterministic Mathematical Schematic Waveform Generator
 *
 * Generates 13 original mathematical educational pressure waveform datasets
 * (100 Hz sampling, 3.6 seconds = 3–4 cardiac cycles) with ECG and respiratory references.
 * Every waveform carries the permanent schematic disclosure and is strictly
 * separated from authentic clinical case counts.
 */

import {
  HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
  type HaemodynamicPressureChannel,
} from '../types/haemodynamics.ts';

export type SchematicWaveformId =
  | 'normal_rhc_series'
  | 'normal_lv_ao'
  | 'large_ra_v_wave_tr'
  | 'cannon_a_waves_av_dissoc'
  | 'pulmonary_hypertension'
  | 'severe_mr_pawp_v_wave'
  | 'fixed_aortic_stenosis'
  | 'dynamic_lvot_hocm_bbm'
  | 'constrictive_pericarditis'
  | 'restrictive_cardiomyopathy'
  | 'cardiac_tamponade'
  | 'overdamped_arterial'
  | 'underdamped_arterial';

export interface SchematicChannelSeries {
  channel: HaemodynamicPressureChannel;
  label: string;
  color: string;
  samplesMmHg: number[];
}

export interface SchematicWaveformParameters {
  heartRateBpm?: number;
  /** Scaling offset for educational parameter exploration (-20 to +40 mmHg) */
  pressureShiftMmHg?: number;
  /** Respiratory swing amplitude multiplier (0.5 to 2.0) */
  respiratorySwingFactor?: number;
}

export interface SchematicWaveformDataset {
  id: SchematicWaveformId;
  title: string;
  category: string;
  disclosure: typeof HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE;
  isAuthenticPatientRecording: false;
  samplingRateHz: number;
  durationSec: number;
  defaultYMinMmHg: number;
  defaultYMaxMmHg: number;
  timeSec: number[];
  ecgMv: number[];
  respirationSignal: number[]; // +1 inspiration, -1 expiration
  channels: SchematicChannelSeries[];
  keyFeatures: string[];
  teachingSummary: string;
  markers: Array<{ timeSec: number; label: string; channel?: HaemodynamicPressureChannel }>;
}

export interface SchematicCatalogEntry {
  id: SchematicWaveformId;
  title: string;
  category: string;
  channels: HaemodynamicPressureChannel[];
  defaultHeartRateBpm: number;
  summary: string;
}

export const SCHEMATIC_WAVEFORM_CATALOG: SchematicCatalogEntry[] = [
  {
    id: 'normal_rhc_series',
    title: 'Normal Right Heart Pressures (RA, RV, PA & PAWP)',
    category: 'Normal Physiology',
    channels: ['RA', 'RV', 'PA', 'PAWP'],
    defaultHeartRateBpm: 72,
    summary: 'Normal physiological RA (a, c, v waves; x, y descents), RV, PA with dicrotic notch, and delayed PAWP waveform.',
  },
  {
    id: 'normal_lv_ao',
    title: 'Normal Simultaneous LV & Aortic Pressure',
    category: 'Normal Physiology',
    channels: ['LV', 'AO'],
    defaultHeartRateBpm: 72,
    summary: 'Normal systolic pressure match across open aortic valve, clear aortic dicrotic notch, and normal LVEDP (~8–10 mmHg).',
  },
  {
    id: 'large_ra_v_wave_tr',
    title: 'Severe Tricuspid Regurgitation — Prominent RA v Wave (Ventricularisation)',
    category: 'Right Atrial Waveforms',
    channels: ['RA', 'RV'],
    defaultHeartRateBpm: 80,
    summary: 'Blunted/absent x descent merging into a tall regurgitant c-v wave ("ventricularisation" of RA trace) with rapid y descent.',
  },
  {
    id: 'cannon_a_waves_av_dissoc',
    title: 'Cannon a Waves (Atrioventricular Dissociation)',
    category: 'Right Atrial Waveforms',
    channels: ['RA'],
    defaultHeartRateBpm: 54,
    summary: 'Intermittent giant a waves when atrial contraction occurs against a closed tricuspid valve during ventricular systole.',
  },
  {
    id: 'pulmonary_hypertension',
    title: 'Severe Pre-Capillary Pulmonary Hypertension',
    category: 'Pulmonary Hypertension',
    channels: ['RV', 'PA', 'PAWP', 'RA'],
    defaultHeartRateBpm: 82,
    summary: 'Markedly elevated RV systolic and PA pressures (78/32, mPAP ~48 mmHg) with normal PAWP (~10 mmHg).',
  },
  {
    id: 'severe_mr_pawp_v_wave',
    title: 'Severe Mitral Regurgitation — Giant PAWP v Wave',
    category: 'Valvular Haemodynamics',
    channels: ['PAWP', 'LV', 'PA'],
    defaultHeartRateBpm: 84,
    summary: 'Giant systolic regurgitant v wave (>45 mmHg) on PAWP tracing occurring after ventricular systole due to transmission delay.',
  },
  {
    id: 'fixed_aortic_stenosis',
    title: 'Severe Fixed Aortic Stenosis (Simultaneous LV–Ao Gradient)',
    category: 'Valvular Haemodynamics',
    channels: ['LV', 'AO'],
    defaultHeartRateBpm: 70,
    summary: 'Large sustained systolic gradient (LV 195 vs Ao 118 mmHg) with delayed aortic upstroke (pulsus parvus et tardus) and elevated LVEDP.',
  },
  {
    id: 'dynamic_lvot_hocm_bbm',
    title: 'Dynamic LVOT Obstruction (HOCM) — Brockenbrough–Braunwald–Morrow Sign',
    category: 'Valvular Haemodynamics',
    channels: ['LV', 'AO'],
    defaultHeartRateBpm: 72,
    summary: 'Spike-and-dome aortic contour; post-PVC beat shows increased LV pressure & gradient with paradoxical FALL in aortic pulse pressure.',
  },
  {
    id: 'constrictive_pericarditis',
    title: 'Constrictive Pericarditis — Dip-and-Plateau & Respiratory Discordance',
    category: 'Pericardial & Restrictive',
    channels: ['LV', 'RV', 'RA'],
    defaultHeartRateBpm: 78,
    summary: 'Elevated RAP with steep x & y descents ("M/W" pattern), ventricular dip-and-plateau, and inspiratory RV↑ / LV↓ systolic discordance.',
  },
  {
    id: 'restrictive_cardiomyopathy',
    title: 'Restrictive Cardiomyopathy — Dip-and-Plateau & Respiratory Concordance',
    category: 'Pericardial & Restrictive',
    channels: ['LV', 'RV', 'RA'],
    defaultHeartRateBpm: 76,
    summary: 'Markedly elevated LVEDP (>RVEDP), steep dip-and-plateau, elevated RVSP (>50 mmHg), and concordant inspiratory LV & RV systolic fall.',
  },
  {
    id: 'cardiac_tamponade',
    title: 'Cardiac Tamponade — Attenuated y Descent & Pulsus Paradoxus',
    category: 'Pericardial & Restrictive',
    channels: ['RA', 'PERIPHERAL_ART'],
    defaultHeartRateBpm: 102,
    summary: 'Elevated mean RAP (~18 mmHg) with preserved x descent, blunted/absent y descent, and inspiratory >10 mmHg arterial pressure fall.',
  },
  {
    id: 'overdamped_arterial',
    title: 'Overdamped Arterial Waveform & Fast-Flush Square-Wave Test',
    category: 'Measurement Quality & Damping',
    channels: ['AO', 'PERIPHERAL_ART'],
    defaultHeartRateBpm: 72,
    summary: 'Sluggish upstroke, absent dicrotic notch, artificially low systolic / high diastolic pressure, and zero rebound on square-wave flush.',
  },
  {
    id: 'underdamped_arterial',
    title: 'Underdamped (Resonant) Arterial Waveform & Fast-Flush Ringing',
    category: 'Measurement Quality & Damping',
    channels: ['AO', 'PERIPHERAL_ART'],
    defaultHeartRateBpm: 72,
    summary: 'Artificial systolic overshoot spikes, exaggerated pulse pressure, and >2 high-frequency oscillations following square-wave flush.',
  },
];

export const SCHEMATIC_HAEMO_WAVEFORMS = SCHEMATIC_WAVEFORM_CATALOG;

function gauss(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z);
}

function generateEcgSample(phase: number): number {
  // phase in [0, 1) representing one R-R cycle (R wave at phase = 0.20)
  const p = 0.14 * gauss(phase, 0.09, 0.025);
  const q = -0.12 * gauss(phase, 0.175, 0.008);
  const r = 1.15 * gauss(phase, 0.20, 0.011);
  const s = -0.22 * gauss(phase, 0.225, 0.01);
  const t = 0.28 * gauss(phase, 0.44, 0.055);
  return p + q + r + s + t;
}

export function generateSchematicWaveform(
  id: SchematicWaveformId,
  params: SchematicWaveformParameters = {}
): SchematicWaveformDataset {
  const entry = SCHEMATIC_WAVEFORM_CATALOG.find((c) => c.id === id);
  if (!entry) {
    throw new Error(`Unknown schematic waveform ID: ${id}`);
  }

  const hr = Math.max(40, Math.min(150, params.heartRateBpm ?? entry.defaultHeartRateBpm));
  const shift = Math.max(-20, Math.min(40, params.pressureShiftMmHg ?? 0));
  const respFactor = Math.max(0.4, Math.min(2.2, params.respiratorySwingFactor ?? 1.0));

  const samplingRateHz = 100;
  const durationSec = 4.0;
  const n = Math.floor(samplingRateHz * durationSec) + 1;
  const rr = 60 / hr;

  const timeSec: number[] = new Array(n);
  const ecgMv: number[] = new Array(n);
  const respirationSignal: number[] = new Array(n);

  // Pre-allocate channel arrays
  const chData: Record<string, number[]> = {};
  const initCh = (ch: HaemodynamicPressureChannel) => {
    if (!chData[ch]) chData[ch] = new Array(n);
  };
  entry.channels.forEach(initCh);

  for (let i = 0; i < n; i++) {
    const t = i / samplingRateHz;
    timeSec[i] = Number(t.toFixed(3));
    const beatIndex = Math.floor(t / rr);
    const phase = (t % rr) / rr;
    // Respiratory cycle ~4.0 seconds: inspiration peak at t = 1.0s, expiration peak at t = 3.0s
    const resp = Math.sin((2 * Math.PI * t) / 4.0); // +1 = inspiration, -1 = expiration
    respirationSignal[i] = Number(resp.toFixed(4));
    ecgMv[i] = Number(generateEcgSample(phase).toFixed(4));

    const inspSwing = -2.2 * resp * respFactor; // Normal intrathoracic pressure drops on inspiration

    switch (id) {
      case 'normal_rhc_series': {
        const ra =
          4.5 +
          2.6 * gauss(phase, 0.13, 0.04) + // a wave
          1.1 * gauss(phase, 0.24, 0.025) - // c wave
          2.2 * gauss(phase, 0.34, 0.055) + // x descent
          2.2 * gauss(phase, 0.56, 0.055) - // v wave
          1.6 * gauss(phase, 0.72, 0.06) + // y descent
          inspSwing * 0.7 +
          shift * 0.25;
        const rvSys = phase >= 0.20 && phase <= 0.52 ? Math.max(0, Math.sin(((phase - 0.20) / 0.32) * Math.PI)) : 0;
        const rv =
          2.5 +
          21.5 * Math.pow(rvSys, 0.85) +
          2.5 * gauss(phase, 0.94, 0.08) +
          inspSwing * 0.8 +
          shift * 0.5;
        const paUp = phase >= 0.23 && phase <= 0.54 ? Math.sin(((phase - 0.23) / 0.31) * Math.PI) : 0;
        const paDiastDecay = phase > 0.54 ? Math.exp(-(phase - 0.54) * 2.2) : Math.exp(-(phase + 0.46) * 2.2);
        const pa =
          9.0 +
          13.5 * paUp +
          4.2 * paDiastDecay +
          1.4 * gauss(phase, 0.56, 0.025) + // dicrotic notch rebound
          inspSwing * 0.8 +
          shift * 0.5;
        const pawp =
          8.5 +
          2.4 * gauss(phase, 0.22, 0.05) + // delayed a wave
          3.2 * gauss(phase, 0.66, 0.065) - // delayed v wave
          1.8 * gauss(phase, 0.44, 0.06) - // x
          1.6 * gauss(phase, 0.82, 0.06) + // y
          inspSwing * 0.9 +
          shift * 0.35;
        chData.RA[i] = Number(ra.toFixed(2));
        chData.RV[i] = Number(rv.toFixed(2));
        chData.PA[i] = Number(pa.toFixed(2));
        chData.PAWP[i] = Number(pawp.toFixed(2));
        break;
      }
      case 'normal_lv_ao': {
        const lvSys = phase >= 0.19 && phase <= 0.53 ? Math.max(0, Math.sin(((phase - 0.19) / 0.34) * Math.PI)) : 0;
        const lv =
          6.0 +
          114.0 * Math.pow(lvSys, 0.72) +
          4.5 * gauss(phase, 0.14, 0.04) + // atrial kick -> LVEDP ~10
          shift;
        const aoEj = phase >= 0.23 && phase <= 0.53 ? Math.sin(((phase - 0.23) / 0.30) * Math.PI) : 0;
        const aoRunoff = phase > 0.53 ? Math.exp(-(phase - 0.53) * 1.45) : Math.exp(-(phase + 0.47) * 1.45);
        const ao =
          70.0 +
          42.0 * aoEj +
          26.0 * aoRunoff +
          4.2 * gauss(phase, 0.56, 0.022) + // dicrotic notch
          shift;
        chData.LV[i] = Number(lv.toFixed(2));
        chData.AO[i] = Number(ao.toFixed(2));
        break;
      }
      case 'large_ra_v_wave_tr': {
        const ra =
          11.0 +
          2.0 * gauss(phase, 0.13, 0.04) +
          16.5 * gauss(phase, 0.46, 0.10) - // giant regurgitant c-v wave
          4.5 * gauss(phase, 0.72, 0.07) + // steep y descent
          inspSwing * 0.5 +
          shift * 0.4;
        const rvSys = phase >= 0.20 && phase <= 0.52 ? Math.max(0, Math.sin(((phase - 0.20) / 0.32) * Math.PI)) : 0;
        const rv = 10.0 + 36.0 * Math.pow(rvSys, 0.85) + 3.0 * gauss(phase, 0.94, 0.08) + shift * 0.6;
        chData.RA[i] = Number(ra.toFixed(2));
        chData.RV[i] = Number(rv.toFixed(2));
        break;
      }
      case 'cannon_a_waves_av_dissoc': {
        // Every 2nd beat has atrial contraction colliding with ventricular systole -> giant cannon a wave
        const isCannon = beatIndex % 2 === 1;
        const ra =
          6.0 +
          (isCannon ? 18.0 * gauss(phase, 0.30, 0.045) : 3.2 * gauss(phase, 0.12, 0.04)) +
          2.0 * gauss(phase, 0.56, 0.055) -
          1.8 * gauss(phase, 0.72, 0.06) +
          inspSwing * 0.6 +
          shift * 0.3;
        chData.RA[i] = Number(ra.toFixed(2));
        break;
      }
      case 'pulmonary_hypertension': {
        const rvSys = phase >= 0.19 && phase <= 0.53 ? Math.max(0, Math.sin(((phase - 0.19) / 0.34) * Math.PI)) : 0;
        const rv = 9.0 + 69.0 * Math.pow(rvSys, 0.82) + 4.0 * gauss(phase, 0.13, 0.045) + shift * 0.6;
        const paEj = phase >= 0.23 && phase <= 0.53 ? Math.sin(((phase - 0.23) / 0.30) * Math.PI) : 0;
        const paRunoff = phase > 0.53 ? Math.exp(-(phase - 0.53) * 1.55) : Math.exp(-(phase + 0.47) * 1.55);
        const pa = 27.0 + 43.0 * paEj + 18.0 * paRunoff + 3.5 * gauss(phase, 0.56, 0.025) + shift * 0.6;
        const pawp =
          9.5 + 2.2 * gauss(phase, 0.22, 0.05) + 2.8 * gauss(phase, 0.65, 0.06) + inspSwing * 0.7 + shift * 0.2;
        const ra =
          10.5 + 4.5 * gauss(phase, 0.13, 0.04) - 2.0 * gauss(phase, 0.34, 0.05) + 2.4 * gauss(phase, 0.56, 0.055) + shift * 0.2;
        chData.RV[i] = Number(rv.toFixed(2));
        chData.PA[i] = Number(pa.toFixed(2));
        chData.PAWP[i] = Number(pawp.toFixed(2));
        chData.RA[i] = Number(ra.toFixed(2));
        break;
      }
      case 'severe_mr_pawp_v_wave': {
        const lvSys = phase >= 0.19 && phase <= 0.52 ? Math.max(0, Math.sin(((phase - 0.19) / 0.33) * Math.PI)) : 0;
        const lv = 14.0 + 108.0 * Math.pow(lvSys, 0.75) + shift;
        const pawp =
          16.0 +
          3.0 * gauss(phase, 0.20, 0.045) +
          34.0 * gauss(phase, 0.56, 0.075) - // giant regurgitant v wave ~50 mmHg
          5.0 * gauss(phase, 0.76, 0.065) +
          shift * 0.5;
        const paEj = phase >= 0.23 && phase <= 0.53 ? Math.sin(((phase - 0.23) / 0.30) * Math.PI) : 0;
        const pa = 24.0 + 34.0 * paEj + 12.0 * gauss(phase, 0.58, 0.07) + shift * 0.5;
        chData.PAWP[i] = Number(pawp.toFixed(2));
        chData.LV[i] = Number(lv.toFixed(2));
        chData.PA[i] = Number(pa.toFixed(2));
        break;
      }
      case 'fixed_aortic_stenosis': {
        const lvSys = phase >= 0.18 && phase <= 0.56 ? Math.max(0, Math.sin(((phase - 0.18) / 0.38) * Math.PI)) : 0;
        const lv =
          15.0 +
          182.0 * Math.pow(lvSys, 0.78) +
          7.0 * gauss(phase, 0.13, 0.04) + // prominent atrial kick (LVEDP ~22)
          shift;
        // Pulsus parvus et tardus: delayed slow systolic aortic rise peaking near phase 0.44
        const aoTardus = phase >= 0.23 && phase <= 0.58 ? Math.pow(Math.max(0, Math.sin(((phase - 0.23) / 0.35) * Math.PI)), 1.25) : 0;
        const aoRunoff = phase > 0.58 ? Math.exp(-(phase - 0.58) * 1.15) : Math.exp(-(phase + 0.42) * 1.15);
        const ao = 64.0 + 38.0 * aoTardus + 20.0 * aoRunoff + shift;
        chData.LV[i] = Number(lv.toFixed(2));
        chData.AO[i] = Number(ao.toFixed(2));
        break;
      }
      case 'dynamic_lvot_hocm_bbm': {
        // Beat 0: sinus; Beat 1: PVC; Beat 2: post-PVC Brockenbrough-Braunwald-Morrow potentiated beat; Beat 3+: sinus
        const isPostPvc = beatIndex === 2;
        const isPvc = beatIndex === 1;
        const lvAmp = isPostPvc ? 198 : isPvc ? 115 : 158;
        const lvSys = phase >= 0.19 && phase <= 0.53 ? Math.max(0, Math.sin(((phase - 0.19) / 0.34) * Math.PI)) : 0;
        const lv = 14.0 + lvAmp * Math.pow(lvSys, 0.72) + shift;
        // Spike-and-dome Ao morphology; post-PVC shows PARADOXICAL DROP in aortic systolic & pulse pressure
        const spikeAmp = isPostPvc ? 24 : isPvc ? 20 : 40;
        const domeAmp = isPostPvc ? 12 : isPvc ? 11 : 22;
        const aoDia = isPostPvc ? 62 : 68;
        const ao =
          aoDia +
          spikeAmp * gauss(phase, 0.27, 0.032) + // rapid early spike before SAM
          domeAmp * gauss(phase, 0.43, 0.065) + // mid-systolic dip & late dome
          14.0 * (phase > 0.54 ? Math.exp(-(phase - 0.54) * 1.4) : Math.exp(-(phase + 0.46) * 1.4)) +
          shift;
        chData.LV[i] = Number(lv.toFixed(2));
        chData.AO[i] = Number(ao.toFixed(2));
        break;
      }
      case 'constrictive_pericarditis': {
        // Inspiratory LV/RV SYSTOLIC DISCORDANCE (resp > 0 => RV UP, LV DOWN)
        const lvAmp = 102 - 14 * resp * respFactor;
        const rvAmp = 24 + 9 * resp * respFactor;
        const sys = phase >= 0.19 && phase <= 0.48 ? Math.max(0, Math.sin(((phase - 0.19) / 0.29) * Math.PI)) : 0;
        // Dip-and-plateau: sharp early diastolic drop at 0.53 then flat plateau at ~19 mmHg
        const dip = -11.0 * gauss(phase, 0.54, 0.035);
        const lv = 19.0 + lvAmp * Math.pow(sys, 0.72) + dip + shift * 0.5;
        const rv = 18.5 + rvAmp * Math.pow(sys, 0.80) + dip * 0.92 + shift * 0.5;
        // Elevated RAP with sharp x and y descents ("M/W" pattern) and Kussmaul (flat/slight rise on inspiration)
        const ra =
          18.5 +
          3.2 * gauss(phase, 0.13, 0.035) -
          5.8 * gauss(phase, 0.34, 0.04) + // steep x
          3.2 * gauss(phase, 0.52, 0.04) -
          6.5 * gauss(phase, 0.66, 0.04) + // steep y
          1.2 * resp * respFactor + // Kussmaul non-fall/slight rise
          shift * 0.3;
        chData.LV[i] = Number(lv.toFixed(2));
        chData.RV[i] = Number(rv.toFixed(2));
        chData.RA[i] = Number(ra.toFixed(2));
        break;
      }
      case 'restrictive_cardiomyopathy': {
        // Inspiratory LV/RV SYSTOLIC CONCORDANCE (both fall slightly with inspiration)
        const lvAmp = 106 - 7 * resp * respFactor;
        const rvAmp = 42 - 5 * resp * respFactor; // Elevated RVSP >50 mmHg typical of RCM
        const sys = phase >= 0.19 && phase <= 0.49 ? Math.max(0, Math.sin(((phase - 0.19) / 0.30) * Math.PI)) : 0;
        const dip = -9.5 * gauss(phase, 0.55, 0.038);
        // LVEDP (~26) > RVEDP (~18) separation > 5 mmHg
        const lv = 26.0 + lvAmp * Math.pow(sys, 0.74) + dip + shift * 0.5;
        const rv = 18.0 + rvAmp * Math.pow(sys, 0.82) + dip * 0.85 + shift * 0.5;
        const ra =
          16.5 +
          3.5 * gauss(phase, 0.13, 0.04) -
          4.0 * gauss(phase, 0.34, 0.045) +
          3.8 * gauss(phase, 0.55, 0.05) -
          5.0 * gauss(phase, 0.70, 0.045) +
          inspSwing * 0.5 +
          shift * 0.3;
        chData.LV[i] = Number(lv.toFixed(2));
        chData.RV[i] = Number(rv.toFixed(2));
        chData.RA[i] = Number(ra.toFixed(2));
        break;
      }
      case 'cardiac_tamponade': {
        // Elevated RAP with preserved x descent and BLUNTED / ABSENT y descent
        const ra =
          18.5 +
          2.6 * gauss(phase, 0.14, 0.045) -
          5.2 * gauss(phase, 0.35, 0.05) + // preserved x descent
          2.4 * gauss(phase, 0.58, 0.06) + // elevated plateau, NO y descent
          inspSwing * 0.4 +
          shift * 0.3;
        // Pulsus paradoxus: >10 mmHg inspiratory drop in systolic arterial pressure (106 -> 84 mmHg)
        const paradoxFactor = 1.0 - 0.24 * Math.max(0, resp) * respFactor;
        const artEj = phase >= 0.23 && phase <= 0.53 ? Math.sin(((phase - 0.23) / 0.30) * Math.PI) : 0;
        const artRunoff = phase > 0.53 ? Math.exp(-(phase - 0.53) * 1.5) : Math.exp(-(phase + 0.47) * 1.5);
        const art = 62.0 + (34.0 * artEj + 14.0 * artRunoff) * paradoxFactor + shift * 0.6;
        chData.RA[i] = Number(ra.toFixed(2));
        chData.PERIPHERAL_ART[i] = Number(art.toFixed(2));
        break;
      }
      case 'overdamped_arterial': {
        // True reference Ao vs overdamped peripheral line + fast-flush square-wave test at t = 2.4–2.9s
        const aoEj = phase >= 0.23 && phase <= 0.53 ? Math.sin(((phase - 0.23) / 0.30) * Math.PI) : 0;
        const aoRunoff = phase > 0.53 ? Math.exp(-(phase - 0.53) * 1.45) : Math.exp(-(phase + 0.47) * 1.45);
        const trueAo = 72.0 + 44.0 * aoEj + 22.0 * aoRunoff + 4.0 * gauss(phase, 0.56, 0.022) + shift;
        let damped: number;
        if (t >= 2.4 && t <= 2.75) {
          // Square wave flush pulse to 200 mmHg
          damped = 185;
        } else if (t > 2.75 && t <= 3.15) {
          // Sluggish exponential return to baseline with ZERO undershoot/oscillation (overdamped)
          damped = 94 + 91 * Math.exp(-(t - 2.75) * 9.5);
        } else {
          // Narrowed pulse pressure, blunted upstroke, lost dicrotic notch
          damped = 84.0 + 18.0 * gauss(phase, 0.40, 0.14) + shift;
        }
        chData.AO[i] = Number(trueAo.toFixed(2));
        chData.PERIPHERAL_ART[i] = Number(damped.toFixed(2));
        break;
      }
      case 'underdamped_arterial': {
        const aoEj = phase >= 0.23 && phase <= 0.53 ? Math.sin(((phase - 0.23) / 0.30) * Math.PI) : 0;
        const aoRunoff = phase > 0.53 ? Math.exp(-(phase - 0.53) * 1.45) : Math.exp(-(phase + 0.47) * 1.45);
        const trueAo = 72.0 + 44.0 * aoEj + 22.0 * aoRunoff + 4.0 * gauss(phase, 0.56, 0.022) + shift;
        let resonant: number;
        if (t >= 2.4 && t <= 2.75) {
          resonant = 185;
        } else if (t > 2.75 && t <= 3.35) {
          // Underdamped ringing: >3 high-frequency damped oscillations after square-wave release
          const dt = t - 2.75;
          resonant = 94 + 55 * Math.exp(-dt * 4.2) * Math.cos(2 * Math.PI * 7.5 * dt);
        } else {
          // Artificial systolic overshoot (+28 mmHg) and diastolic ringing
          const overshoot = 28.0 * gauss(phase, 0.30, 0.022) - 10.0 * gauss(phase, 0.35, 0.02);
          const ring = 6.0 * Math.sin(2 * Math.PI * 6 * phase) * Math.exp(-phase * 2.5);
          resonant = trueAo + overshoot + ring - 4.0;
        }
        chData.AO[i] = Number(trueAo.toFixed(2));
        chData.PERIPHERAL_ART[i] = Number(resonant.toFixed(2));
        break;
      }
    }
  }

  const CHANNEL_STYLES: Record<HaemodynamicPressureChannel, { label: string; color: string }> = {
    RA: { label: 'Right Atrium (RA)', color: '#0284c7' },
    RV: { label: 'Right Ventricle (RV)', color: '#7c3aed' },
    PA: { label: 'Pulmonary Artery (PA)', color: '#d97706' },
    PAWP: { label: 'Pulmonary Artery Wedge (PAWP)', color: '#059669' },
    LA: { label: 'Left Atrium (LA)', color: '#0d9488' },
    LV: { label: 'Left Ventricle (LV)', color: '#dc2626' },
    AO: { label: 'Aorta (Ao)', color: '#e11d48' },
    PERIPHERAL_ART: { label: 'Peripheral Arterial', color: '#f97316' },
  };

  const channels: SchematicChannelSeries[] = entry.channels.map((ch) => ({
    channel: ch,
    label: CHANNEL_STYLES[ch].label,
    color: CHANNEL_STYLES[ch].color,
    samplesMmHg: chData[ch],
  }));

  const metaById: Record<
    SchematicWaveformId,
    { yMin: number; yMax: number; features: string[]; teaching: string; markers: SchematicWaveformDataset['markers'] }
  > = {
    normal_rhc_series: {
      yMin: 0,
      yMax: 35,
      features: ['RA mean 2–6 mmHg (a > v)', 'RV 20–25 / 2–6 mmHg', 'PA 22/10 (mPAP ~14 mmHg)', 'PAWP 8–12 mmHg (delayed vs ECG)'],
      teaching: 'Observe the physiological phase lag of PAWP relative to the ECG QRS and normal low right-heart filling pressures.',
      markers: [
        { timeSec: 0.11, label: 'RA a wave', channel: 'RA' },
        { timeSec: 0.45, label: 'PA dicrotic notch', channel: 'PA' },
        { timeSec: 0.56, label: 'PAWP v wave', channel: 'PAWP' },
      ],
    },
    normal_lv_ao: {
      yMin: 0,
      yMax: 150,
      features: ['Zero peak-to-peak LV–Ao gradient', 'Crisp aortic dicrotic notch at valve closure', 'Normal LVEDP ~8–10 mmHg after atrial kick'],
      teaching: 'During systolic ejection across a normal aortic valve, LV and central aortic systolic contours superimpose closely.',
      markers: [
        { timeSec: 0.30, label: 'LV–Ao systolic match', channel: 'AO' },
        { timeSec: 0.47, label: 'Dicrotic notch', channel: 'AO' },
      ],
    },
    large_ra_v_wave_tr: {
      yMin: 0,
      yMax: 55,
      features: ['Blunted/absent x descent', 'Tall systolic c-v wave ("ventricularisation")', 'Rapid y descent upon tricuspid opening'],
      teaching: 'Severe tricuspid regurgitation causes RV systolic pressure to transmit directly into the RA, obliterating the x descent.',
      markers: [{ timeSec: 0.35, label: 'Giant c-v wave', channel: 'RA' }],
    },
    cannon_a_waves_av_dissoc: {
      yMin: 0,
      yMax: 35,
      features: ['Intermittent giant cannon a waves', 'Occurs during AV dissociation / complete heart block', 'Atrial systole against closed tricuspid valve'],
      teaching: 'Irregular cannon a waves reflect AV dissociation; regular cannon a waves occur in AVNRT or junctional rhythm with 1:1 retrograde conduction.',
      markers: [{ timeSec: 1.45, label: 'Cannon a wave', channel: 'RA' }],
    },
    pulmonary_hypertension: {
      yMin: 0,
      yMax: 95,
      features: ['PASP ~78 / PADP ~32 (mPAP ~48 mmHg)', 'Normal PAWP ~10 mmHg (pre-capillary gradient)', 'Elevated RVSP and prominent RA a wave'],
      teaching: 'Wide transpulmonary gradient (mPAP − PAWP ≈ 38 mmHg) with normal PAWP exemplifies pre-capillary pulmonary hypertension.',
      markers: [{ timeSec: 0.28, label: 'Elevated PASP', channel: 'PA' }],
    },
    severe_mr_pawp_v_wave: {
      yMin: 0,
      yMax: 140,
      features: ['Giant PAWP v wave (~50 mmHg)', 'Transmission delay after LV systole', 'Note: v wave height also depends on LA compliance'],
      teaching: 'A giant PAWP v wave (>2× mean PAWP) suggests severe mitral regurgitation (especially acute MR into a non-compliant LA), though VSD and stiff LA also cause tall v waves.',
      markers: [{ timeSec: 0.40, label: 'Giant PAWP v wave', channel: 'PAWP' }],
    },
    fixed_aortic_stenosis: {
      yMin: 0,
      yMax: 220,
      features: ['Large sustained LV–Ao systolic gradient', 'Delayed aortic upstroke (pulsus parvus et tardus)', 'Elevated LVEDP (~22 mmHg) with strong atrial kick'],
      teaching: 'Calculate valve area using the integrated MEAN systolic gradient (Gorlin formula), never the peak-to-peak gradient.',
      markers: [{ timeSec: 0.30, label: 'LV–Ao systolic gradient', channel: 'LV' }],
    },
    dynamic_lvot_hocm_bbm: {
      yMin: 0,
      yMax: 230,
      features: ['Spike-and-dome aortic waveform', 'Post-PVC increased LV pressure & gradient', 'Brockenbrough–Braunwald–Morrow sign: FALL in post-PVC aortic pulse pressure'],
      teaching: 'Unlike fixed AS (where post-PVC aortic pulse pressure INCREASES), dynamic HOCM obstruction worsens with post-extrasystolic potentiation, dropping aortic pulse pressure.',
      markers: [{ timeSec: 1.95, label: 'Post-PVC BBM sign', channel: 'AO' }],
    },
    constrictive_pericarditis: {
      yMin: 0,
      yMax: 135,
      features: ['Elevated RAP with steep x & y descents (M/W)', 'Ventricular dip-and-plateau & diastolic equalisation', 'Inspiratory RV↑ / LV↓ systolic DISCORDANCE'],
      teaching: 'Enhanced ventricular interdependence produces opposite respiratory changes in RV and LV systolic pressure areas (Systolic Area Index >1.1).',
      markers: [
        { timeSec: 1.0, label: 'Inspiration: RV↑ LV↓', channel: 'RV' },
        { timeSec: 3.0, label: 'Expiration: LV↑ RV↓', channel: 'LV' },
      ],
    },
    restrictive_cardiomyopathy: {
      yMin: 0,
      yMax: 150,
      features: ['Dip-and-plateau filling pattern', 'LVEDP > RVEDP by >5 mmHg + elevated RVSP >50', 'Inspiratory LV & RV systolic CONCORDANCE'],
      teaching: 'Both constriction and restriction can display dip-and-plateau physiology; respiratory systolic concordance favours restrictive cardiomyopathy.',
      markers: [{ timeSec: 1.0, label: 'Inspiration: LV↓ RV↓ concordant', channel: 'LV' }],
    },
    cardiac_tamponade: {
      yMin: 0,
      yMax: 120,
      features: ['Elevated RAP (~18 mmHg) with preserved x descent', 'Attenuated / absent y descent (impaired early diastolic emptying)', 'Pulsus paradoxus (>10 mmHg inspiratory SBP drop)'],
      teaching: 'High intrapericardial pressure prevents early diastolic atrial emptying (lost y descent); positive-pressure ventilation can mask classical pulsus paradoxus.',
      markers: [
        { timeSec: 0.42, label: 'Blunted y descent', channel: 'RA' },
        { timeSec: 1.0, label: 'Inspiratory SBP drop', channel: 'PERIPHERAL_ART' },
      ],
    },
    overdamped_arterial: {
      yMin: 40,
      yMax: 210,
      features: ['Sluggish upstroke & absent dicrotic notch', 'Underestimates SBP, overestimates DBP (MAP often preserved)', 'Fast-flush test (2.4–2.8 s): slow return with 0 oscillations'],
      teaching: 'Overdamping is typically caused by air bubbles, blood clots, kinked catheters, or overly compliant tubing.',
      markers: [{ timeSec: 2.75, label: 'Square-wave flush: 0 oscillations', channel: 'PERIPHERAL_ART' }],
    },
    underdamped_arterial: {
      yMin: 40,
      yMax: 210,
      features: ['Artificial systolic overshoot & narrow high spikes', 'Overestimates SBP, underestimates DBP', 'Fast-flush test (2.4–2.8 s): >2 ringing oscillations'],
      teaching: 'Underdamping (catheter whip / resonant stiff tubing) inflates systolic pressure spikes and can mimic hypertension or alter apparent LV–Ao gradients.',
      markers: [{ timeSec: 2.85, label: 'Square-wave flush: ringing (>2 oscillations)', channel: 'PERIPHERAL_ART' }],
    },
  };

  const meta = metaById[id];
  return {
    id,
    title: entry.title,
    category: entry.category,
    disclosure: HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
    isAuthenticPatientRecording: false,
    samplingRateHz,
    durationSec,
    defaultYMinMmHg: meta.yMin,
    defaultYMaxMmHg: meta.yMax,
    timeSec,
    ecgMv,
    respirationSignal,
    channels,
    keyFeatures: meta.features,
    teachingSummary: meta.teaching,
    markers: meta.markers,
  };
}
