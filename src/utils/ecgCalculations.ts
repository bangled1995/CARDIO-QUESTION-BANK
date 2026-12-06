import {
  STANDARD_ECG_LEADS,
  type EcgAnnotation,
  type EcgCaliperMeasurementType,
  type EcgCaliperPoint,
  type EcgCaliperResult,
  type EcgGainSetting,
  type EcgLayoutMode,
  type EcgLeadName,
  type EcgPaperSpeed,
  type EcgVoltageUnits,
  type EcgWaveformPayload,
} from '../types/ecg';

export interface EcgGridMetrics {
  paperSpeedMmPerSec: EcgPaperSpeed;
  gainMmPerMv: EcgGainSetting;
  msPerSmallSquare: number;
  msPerLargeSquare: number;
  mvPerSmallSquare: number;
  mvPerLargeSquare: number;
  calibrationPulseWidthMm: number; // Always 200 ms -> 5 mm at 25 mm/s, 10 mm at 50 mm/s
  calibrationPulseHeightMm: number; // Always 1.0 mV -> 5/10/20 mm
}

/**
 * Derive exact ECG paper calibration constants from paper speed and gain.
 * Independent of physical monitor DPI or browser viewport width.
 */
export function getEcgGridMetrics(
  paperSpeedMmPerSec: EcgPaperSpeed,
  gainMmPerMv: EcgGainSetting
): EcgGridMetrics {
  const msPerSmallSquare = 1000 / paperSpeedMmPerSec; // 40 ms @ 25 mm/s, 20 ms @ 50 mm/s
  const msPerLargeSquare = msPerSmallSquare * 5; // 200 ms @ 25 mm/s, 100 ms @ 50 mm/s
  const mvPerSmallSquare = 1 / gainMmPerMv; // 0.1 mV @ 10 mm/mV, 0.2 @ 5, 0.05 @ 20
  const mvPerLargeSquare = mvPerSmallSquare * 5; // 0.5 mV @ 10 mm/mV, 1.0 @ 5, 0.25 @ 20

  return {
    paperSpeedMmPerSec,
    gainMmPerMv,
    msPerSmallSquare,
    msPerLargeSquare,
    mvPerSmallSquare,
    mvPerLargeSquare,
    calibrationPulseWidthMm: 0.2 * paperSpeedMmPerSec,
    calibrationPulseHeightMm: 1.0 * gainMmPerMv,
  };
}

export function timeSecToGridMm(timeSec: number, paperSpeed: EcgPaperSpeed): number {
  return timeSec * paperSpeed;
}

export function gridMmToTimeSec(mm: number, paperSpeed: EcgPaperSpeed): number {
  return mm / paperSpeed;
}

export function voltageMvToGridMm(voltageMv: number, gain: EcgGainSetting): number {
  return voltageMv * gain;
}

export function gridMmToVoltageMv(mm: number, gain: EcgGainSetting): number {
  return mm / gain;
}

export function normalizeSampleToMv(rawValue: number, units: EcgVoltageUnits): number {
  return units === 'uV' ? rawValue / 1000 : rawValue;
}

/**
 * Sample waveform voltage in mV at an arbitrary timestamp using linear interpolation
 * over the underlying numerical array and sampling frequency.
 */
export function getSampleVoltageAtTimeSec(
  samples: number[] | undefined,
  timeSec: number,
  samplingFrequencyHz: number,
  units: EcgVoltageUnits = 'mV'
): number {
  if (!samples || samples.length === 0 || samplingFrequencyHz <= 0) return 0;
  const exactIndex = timeSec * samplingFrequencyHz;
  if (exactIndex <= 0) return normalizeSampleToMv(samples[0], units);
  if (exactIndex >= samples.length - 1) {
    return normalizeSampleToMv(samples[samples.length - 1], units);
  }
  const lower = Math.floor(exactIndex);
  const upper = Math.ceil(exactIndex);
  const frac = exactIndex - lower;
  const interpolated = samples[lower] + (samples[upper] - samples[lower]) * frac;
  return normalizeSampleToMv(interpolated, units);
}

/**
 * Compute exact digital caliper measurements directly from waveform coordinates (timeSec, voltageMv)
 * and calibration settings (never from pixel approximations).
 */
export function computeCaliperMeasurement(
  pointA: EcgCaliperPoint,
  pointB: EcgCaliperPoint,
  measurementType: EcgCaliperMeasurementType,
  paperSpeed: EcgPaperSpeed,
  gain: EcgGainSetting
): EcgCaliperResult {
  const start = pointA.timeSec <= pointB.timeSec ? pointA : pointB;
  const end = pointA.timeSec <= pointB.timeSec ? pointB : pointA;

  const deltaTimeMs = Math.round((end.timeSec - start.timeSec) * 10000) / 10; // 0.1 ms precision
  const signedVoltageMv = Math.round((end.voltageMv - start.voltageMv) * 1000) / 1000;
  const absVoltageMv = Math.round(Math.abs(end.voltageMv - start.voltageMv) * 1000) / 1000;

  const grid = getEcgGridMetrics(paperSpeed, gain);
  const horizontalSmallSquares = Math.round((deltaTimeMs / grid.msPerSmallSquare) * 100) / 100;
  const horizontalLargeSquares = Math.round((deltaTimeMs / grid.msPerLargeSquare) * 100) / 100;
  const verticalSmallSquares = Math.round((absVoltageMv / grid.mvPerSmallSquare) * 100) / 100;
  const verticalLargeSquares = Math.round((absVoltageMv / grid.mvPerLargeSquare) * 100) / 100;

  const calculatedHeartRateBpm =
    measurementType === 'rr_interval' && deltaTimeMs > 0
      ? calculateHeartRateFromRrMs(deltaTimeMs)
      : null;

  return {
    measurementType,
    lead: start.lead,
    startTimeSec: start.timeSec,
    endTimeSec: end.timeSec,
    startVoltageMv: Math.round(start.voltageMv * 1000) / 1000,
    endVoltageMv: Math.round(end.voltageMv * 1000) / 1000,
    deltaTimeMs,
    signedVoltageMv,
    absVoltageMv,
    horizontalSmallSquares,
    horizontalLargeSquares,
    verticalSmallSquares,
    verticalLargeSquares,
    calculatedHeartRateBpm,
  };
}

/**
 * Heart rate (bpm) from RR interval in milliseconds.
 */
export function calculateHeartRateFromRrMs(rrIntervalMs: number): number {
  if (!Number.isFinite(rrIntervalMs) || rrIntervalMs <= 0) {
    throw new Error('RR interval must be a positive number in milliseconds.');
  }
  return Math.round((60000 / rrIntervalMs) * 10) / 10;
}

/**
 * Bazett formula: QTcB = QT / sqrt(RR in seconds)
 */
export function calculateQtcBazett(qtMs: number, rrIntervalMs: number): number {
  if (qtMs <= 0 || rrIntervalMs <= 0) throw new Error('QT and RR must be positive.');
  const rrSec = rrIntervalMs / 1000;
  return Math.round((qtMs / Math.sqrt(rrSec)) * 10) / 10;
}

/**
 * Fridericia formula: QTcF = QT / cbrt(RR in seconds)
 */
export function calculateQtcFridericia(qtMs: number, rrIntervalMs: number): number {
  if (qtMs <= 0 || rrIntervalMs <= 0) throw new Error('QT and RR must be positive.');
  const rrSec = rrIntervalMs / 1000;
  return Math.round((qtMs / Math.cbrt(rrSec)) * 10) / 10;
}

/**
 * Framingham linear formula (Sagie et al., Am J Cardiol 1992):
 * QTcFram = QT + 154 * (1 - RR in seconds)
 */
export function calculateQtcFramingham(qtMs: number, rrIntervalMs: number): number {
  if (qtMs <= 0 || rrIntervalMs <= 0) throw new Error('QT and RR must be positive.');
  const rrSec = rrIntervalMs / 1000;
  return Math.round((qtMs + 154 * (1 - rrSec)) * 10) / 10;
}

/**
 * Hodges linear formula:
 * QTcH = QT + 1.75 * (HR - 60)
 */
export function calculateQtcHodges(qtMs: number, rrIntervalMs: number): number {
  if (qtMs <= 0 || rrIntervalMs <= 0) throw new Error('QT and RR must be positive.');
  const hrBpm = 60000 / rrIntervalMs;
  return Math.round((qtMs + 1.75 * (hrBpm - 60)) * 10) / 10;
}

export interface EcgQtcSummary {
  qtMs: number;
  rrIntervalMs: number;
  rrIntervalSec: number;
  heartRateBpm: number;
  bazettMs: number;
  fridericiaMs: number;
  framinghamMs: number;
  hodgesMs: number;
  formulaNotes: {
    name: string;
    equation: string;
    valueMs: number;
    limitation: string;
  }[];
  clinicalDisclaimer: string;
}

export function calculateAllQtcFormulas(qtMs: number, rrIntervalMs: number): EcgQtcSummary {
  const hrBpm = calculateHeartRateFromRrMs(rrIntervalMs);
  const bazettMs = calculateQtcBazett(qtMs, rrIntervalMs);
  const fridericiaMs = calculateQtcFridericia(qtMs, rrIntervalMs);
  const framinghamMs = calculateQtcFramingham(qtMs, rrIntervalMs);
  const hodgesMs = calculateQtcHodges(qtMs, rrIntervalMs);

  return {
    qtMs,
    rrIntervalMs,
    rrIntervalSec: Math.round((rrIntervalMs / 1000) * 1000) / 1000,
    heartRateBpm: hrBpm,
    bazettMs,
    fridericiaMs,
    framinghamMs,
    hodgesMs,
    formulaNotes: [
      {
        name: 'Bazett',
        equation: 'QTc = QT / √RR(s)',
        valueMs: bazettMs,
        limitation:
          'Over-corrects at heart rates > 90 bpm and under-corrects at heart rates < 60 bpm.',
      },
      {
        name: 'Fridericia',
        equation: 'QTc = QT / ∛RR(s)',
        valueMs: fridericiaMs,
        limitation:
          'Preferred at tachycardic and bradycardic rates; still less reliable in wide QRS or irregular rhythms.',
      },
      {
        name: 'Framingham',
        equation: 'QTc = QT + 154 × (1 − RR(s))',
        valueMs: framinghamMs,
        limitation:
          'Linear population-derived correction; requires clinical correlation in bundle branch block or atrial fibrillation.',
      },
      {
        name: 'Hodges',
        equation: 'QTc = QT + 1.75 × (HR − 60)',
        valueMs: hodgesMs,
        limitation:
          'Linear HR-based correction; does not substitute for clinical assessment of QRS widening or electrolyte status.',
      },
    ],
    clinicalDisclaimer:
      'Calculated intervals are mathematical aids only and do not establish a clinical diagnosis. Always correlate with QRS duration, rhythm regularity, lead selection, and clinical context.',
  };
}

export interface FrontalQrsAxisResult {
  axisDegrees: number;
  leadINetMv: number;
  leadAVFNetMv: number;
  quadrantLabel: string;
  equationNote: string;
  limitationNote: string;
}

/**
 * Estimate frontal-plane QRS electrical axis using orthogonal Leads I (0°) and aVF (+90°).
 * Uses exact atan2(aVF, I) converted to degrees in (-180°, +180°].
 * Does not diagnose pathology solely from the numeric angle.
 */
export function calculateFrontalQrsAxis(
  leadINetMv: number,
  leadAVFNetMv: number
): FrontalQrsAxisResult {
  if (!Number.isFinite(leadINetMv) || !Number.isFinite(leadAVFNetMv)) {
    throw new Error('Lead I and aVF net QRS amplitudes must be finite numbers.');
  }
  if (Math.abs(leadINetMv) < 1e-6 && Math.abs(leadAVFNetMv) < 1e-6) {
    throw new Error('Indeterminate axis: both Lead I and aVF net amplitudes are zero.');
  }
  const radians = Math.atan2(leadAVFNetMv, leadINetMv);
  const axisDegrees = Math.round((radians * (180 / Math.PI)) * 10) / 10;

  let quadrantLabel = 'Quadrant: 0° to +90° (Inferior-Left)';
  if (axisDegrees >= -30 && axisDegrees <= 90) {
    quadrantLabel = 'Reference Range Segment (−30° to +90°)';
  } else if (axisDegrees < -30 && axisDegrees >= -90) {
    quadrantLabel = 'Superior-Left Quadrant (−30° to −90°)';
  } else if (axisDegrees > 90 && axisDegrees <= 180) {
    quadrantLabel = 'Inferior-Right Quadrant (+90° to +180°)';
  } else {
    quadrantLabel = 'Superior-Right / Extreme Quadrant (−90° to −180°)';
  }

  return {
    axisDegrees,
    leadINetMv,
    leadAVFNetMv,
    quadrantLabel,
    equationNote: 'Axis (°) = atan2(Net QRS aVF, Net QRS I) × (180 / π)',
    limitationNote:
      'Assumes standard Einthoven limb-lead geometry and accurate R−S net deflection measurement. Axis angle alone does not establish a clinical diagnosis.',
  };
}

export interface EcgPanelSlot {
  panelKey: string;
  lead: EcgLeadName;
  row: number;
  col: number;
  startTimeSec: number;
  endTimeSec: number;
  isRhythmStrip: boolean;
  acquisitionModeLabel: 'Sequential segment' | 'Simultaneous trace' | 'Continuous rhythm strip';
}

export interface EcgLayoutPlan {
  mode: EcgLayoutMode;
  rows: number;
  cols: number;
  hasBottomRhythmStrip: boolean;
  slots: EcgPanelSlot[];
  acquisitionBanner: string;
}

/**
 * Deterministic panel layout plan for 3x4, 6x2, 12x1, and single-lead views.
 * Explicitly differentiates sequentially windowed segments from simultaneously recorded full-width traces.
 */
export function buildEcgLayoutPlan(params: {
  mode: EcgLayoutMode;
  durationSec: number;
  rhythmLead: EcgLeadName;
  singleLead: EcgLeadName;
  simultaneousAcquisition: boolean;
  availableLeads?: EcgLeadName[];
}): EcgLayoutPlan {
  const dur = Math.max(2.5, params.durationSec || 10);
  const presentLeads =
    params.availableLeads && params.availableLeads.length > 0
      ? params.availableLeads
      : [...STANDARD_ECG_LEADS];
  const isLimitedLead = presentLeads.length < 12;
  const safeRhythmLead = presentLeads.includes(params.rhythmLead)
    ? params.rhythmLead
    : presentLeads[0];
  const safeSingleLead = presentLeads.includes(params.singleLead)
    ? params.singleLead
    : presentLeads[0];

  // Limited-lead recordings (e.g. 2-lead MIT-BIH) display ONLY available channels full-width,
  // never fabricating missing standard leads.
  if (isLimitedLead && params.mode !== 'single') {
    const slots: EcgPanelSlot[] = presentLeads.map((lead, idx) => ({
      panelKey: `limited_${idx}_${lead}`,
      lead,
      row: idx,
      col: 0,
      startTimeSec: 0,
      endTimeSec: dur,
      isRhythmStrip: false,
      acquisitionModeLabel: params.simultaneousAcquisition
        ? 'Simultaneous trace'
        : 'Sequential segment',
    }));
    return {
      mode: '12x1',
      rows: presentLeads.length,
      cols: 1,
      hasBottomRhythmStrip: false,
      slots,
      acquisitionBanner: `Limited-lead recording (${presentLeads.length} available channel${presentLeads.length === 1 ? '' : 's'}: ${presentLeads.join(', ')}): displaying only authentic recorded leads across 0.0–${dur.toFixed(1)} s; absent leads are not fabricated.`,
    };
  }

  if (params.mode === '3x4') {
    const colOrder: EcgLeadName[][] = [
      ['I', 'II', 'III'],
      ['aVR', 'aVL', 'aVF'],
      ['V1', 'V2', 'V3'],
      ['V4', 'V5', 'V6'],
    ];
    const segDur = dur / 4;
    const slots: EcgPanelSlot[] = [];
    for (let col = 0; col < 4; col += 1) {
      for (let row = 0; row < 3; row += 1) {
        slots.push({
          panelKey: `3x4_${col}_${row}_${colOrder[col][row]}`,
          lead: colOrder[col][row],
          row,
          col,
          startTimeSec: Math.round(col * segDur * 1000) / 1000,
          endTimeSec: Math.round((col + 1) * segDur * 1000) / 1000,
          isRhythmStrip: false,
          acquisitionModeLabel: 'Sequential segment',
        });
      }
    }
    slots.push({
      panelKey: `3x4_rhythm_${safeRhythmLead}`,
      lead: safeRhythmLead,
      row: 3,
      col: 0,
      startTimeSec: 0,
      endTimeSec: dur,
      isRhythmStrip: true,
      acquisitionModeLabel: 'Continuous rhythm strip',
    });

    return {
      mode: '3x4',
      rows: 4,
      cols: 4,
      hasBottomRhythmStrip: true,
      slots,
      acquisitionBanner:
        '3×4 standard display: Each column shows a sequential 2.5 s lead segment (columns 1–4 progress left-to-right in time); leads within the same vertical column are simultaneous, and the bottom strip is continuous across the full recording.',
    };
  }

  if (params.mode === '6x2') {
    const leftLeads: EcgLeadName[] = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF'];
    const rightLeads: EcgLeadName[] = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'];
    const halfDur = dur / 2;
    const slots: EcgPanelSlot[] = [];
    for (let row = 0; row < 6; row += 1) {
      slots.push({
        panelKey: `6x2_0_${row}_${leftLeads[row]}`,
        lead: leftLeads[row],
        row,
        col: 0,
        startTimeSec: 0,
        endTimeSec: halfDur,
        isRhythmStrip: false,
        acquisitionModeLabel: 'Sequential segment',
      });
      slots.push({
        panelKey: `6x2_1_${row}_${rightLeads[row]}`,
        lead: rightLeads[row],
        row,
        col: 1,
        startTimeSec: halfDur,
        endTimeSec: dur,
        isRhythmStrip: false,
        acquisitionModeLabel: 'Sequential segment',
      });
    }
    return {
      mode: '6x2',
      rows: 6,
      cols: 2,
      hasBottomRhythmStrip: false,
      slots,
      acquisitionBanner:
        '6×2 display: Left column displays simultaneous limb leads (0.0–5.0 s) and right column displays sequential precordial leads (5.0–10.0 s).',
    };
  }

  if (params.mode === '12x1') {
    const slots: EcgPanelSlot[] = STANDARD_ECG_LEADS.map((lead, idx) => ({
      panelKey: `12x1_${idx}_${lead}`,
      lead,
      row: idx,
      col: 0,
      startTimeSec: 0,
      endTimeSec: dur,
      isRhythmStrip: false,
      acquisitionModeLabel: params.simultaneousAcquisition
        ? 'Simultaneous trace'
        : 'Sequential segment',
    }));
    return {
      mode: '12x1',
      rows: 12,
      cols: 1,
      hasBottomRhythmStrip: false,
      slots,
      acquisitionBanner: params.simultaneousAcquisition
        ? '12×1 simultaneous display: All 12 leads are time-aligned from 0.0 s across the full recording for direct beat-to-beat comparison.'
        : '12×1 stacked display: All 12 leads displayed full-width.',
    };
  }

  // Single-lead focus view
  return {
    mode: 'single',
    rows: 1,
    cols: 1,
    hasBottomRhythmStrip: false,
    slots: [
      {
        panelKey: `single_${safeSingleLead}`,
        lead: safeSingleLead,
        row: 0,
        col: 0,
        startTimeSec: 0,
        endTimeSec: dur,
        isRhythmStrip: true,
        acquisitionModeLabel: 'Continuous rhythm strip',
      },
    ],
    acquisitionBanner: `Single-lead high-resolution view: Lead ${safeSingleLead} displayed continuously across 0.0–${dur.toFixed(1)} s.`,
  };
}

/**
 * Filter annotations for safe display.
 * CRITICAL: In learner mode prior to answer submission, ALL answer-revealing annotations
 * are stripped so the diagnosis is never exposed.
 */
export function filterVisibleEcgAnnotations(params: {
  annotations: EcgAnnotation[];
  learnerMode: boolean;
  answerSubmitted: boolean;
  annotationsEnabled: boolean;
}): EcgAnnotation[] {
  if (!params.annotationsEnabled) return [];
  if (params.learnerMode && !params.answerSubmitted) {
    return params.annotations.filter((a) => !a.revealsAnswer);
  }
  return params.annotations;
}

/**
 * Build an SVG polyline path string for a single lead segment directly from numerical samples.
 * Coordinates are in ECG grid millimetres (1 SVG unit = 1 mm on ECG paper),
 * scaled strictly by `paperSpeed` (mm/s) and `gain` (mm/mV).
 */
export function buildLeadSegmentSvgPath(params: {
  waveform: EcgWaveformPayload;
  lead: EcgLeadName;
  startTimeSec: number;
  endTimeSec: number;
  originXMm: number;
  baselineYMm: number;
  paperSpeed: EcgPaperSpeed;
  gain: EcgGainSetting;
  maxPoints?: number;
}): string {
  const samples = params.waveform.leads[params.lead];
  if (!samples || samples.length === 0 || params.waveform.samplingFrequencyHz <= 0) return '';

  const fs = params.waveform.samplingFrequencyHz;
  const startIdx = Math.max(0, Math.floor(params.startTimeSec * fs));
  const endIdx = Math.min(samples.length - 1, Math.ceil(params.endTimeSec * fs));
  if (endIdx <= startIdx) return '';

  const totalSamples = endIdx - startIdx + 1;
  const maxPts = params.maxPoints ?? 2000;

  // Envelope-preserving decimation only if sample count exceeds maxPts (preserves exact R/S peaks!)
  if (totalSamples <= maxPts) {
    const parts: string[] = [];
    for (let i = startIdx; i <= endIdx; i += 1) {
      const tSec = i / fs;
      const xMm = params.originXMm + (tSec - params.startTimeSec) * params.paperSpeed;
      const mv = normalizeSampleToMv(samples[i], params.waveform.voltageUnits);
      const yMm = params.baselineYMm - mv * params.gain;
      parts.push(
        `${i === startIdx ? 'M' : 'L'}${xMm.toFixed(2)},${yMm.toFixed(2)}`
      );
    }
    return parts.join(' ');
  }

  const bucketCount = Math.floor(maxPts / 2);
  const bucketSize = totalSamples / bucketCount;
  const parts: string[] = [];
  let first = true;

  for (let b = 0; b < bucketCount; b += 1) {
    const bStart = startIdx + Math.floor(b * bucketSize);
    const bEnd = Math.min(endIdx, startIdx + Math.floor((b + 1) * bucketSize) - 1);
    let minIdx = bStart;
    let maxIdx = bStart;
    let minVal = samples[bStart];
    let maxVal = samples[bStart];
    for (let i = bStart + 1; i <= bEnd; i += 1) {
      if (samples[i] < minVal) {
        minVal = samples[i];
        minIdx = i;
      }
      if (samples[i] > maxVal) {
        maxVal = samples[i];
        maxIdx = i;
      }
    }
    const ordered = minIdx <= maxIdx ? [minIdx, maxIdx] : [maxIdx, minIdx];
    for (const idx of ordered) {
      const tSec = idx / fs;
      const xMm = params.originXMm + (tSec - params.startTimeSec) * params.paperSpeed;
      const mv = normalizeSampleToMv(samples[idx], params.waveform.voltageUnits);
      const yMm = params.baselineYMm - mv * params.gain;
      parts.push(`${first ? 'M' : 'L'}${xMm.toFixed(2)},${yMm.toFixed(2)}`);
      first = false;
    }
  }

  return parts.join(' ');
}

/**
 * Build standard 1.0 mV x 200 ms rectangular calibration pulse path in mm units.
 */
export function buildCalibrationPulseSvgPath(params: {
  originXMm: number;
  baselineYMm: number;
  paperSpeed: EcgPaperSpeed;
  gain: EcgGainSetting;
}): string {
  const leadIn = 1.5;
  const widthMm = 0.2 * params.paperSpeed; // 5 mm @ 25 mm/s, 10 mm @ 50 mm/s
  const heightMm = 1.0 * params.gain; // 5 / 10 / 20 mm
  const x0 = params.originXMm;
  const x1 = x0 + leadIn;
  const x2 = x1 + widthMm;
  const x3 = x2 + leadIn;
  const yBase = params.baselineYMm;
  const yTop = yBase - heightMm;
  return `M${x0.toFixed(2)},${yBase.toFixed(2)} L${x1.toFixed(2)},${yBase.toFixed(2)} L${x1.toFixed(2)},${yTop.toFixed(2)} L${x2.toFixed(2)},${yTop.toFixed(2)} L${x2.toFixed(2)},${yBase.toFixed(2)} L${x3.toFixed(2)},${yBase.toFixed(2)}`;
}
