import {
  STANDARD_ECG_LEADS,
  type EcgLeadConfiguration,
  type EcgLeadName,
  type EcgSignalQualityMetadata,
  type EcgWaveformAssetV1,
  type EcgWaveformPayload,
} from '../types/ecg.ts';

export const SUPPORTED_WFDB_FORMATS = new Set<number>([16, 212, 61, 80]);

export interface WfdbSignalSpec {
  fileName: string;
  format: number;
  samplesPerFrame: number;
  skew: number;
  byteOffset: number;
  adcGain: number;
  baseline: number;
  units: string;
  adcResolutionBits: number;
  adcZero: number;
  initialValue: number;
  checksum: number;
  blockSize: number;
  description: string;
  mappedLeadName: EcgLeadName | null;
}

export interface WfdbHeader {
  recordName: string;
  numSignals: number;
  samplingFrequencyHz: number;
  numSamples: number;
  baseTime?: string;
  baseDate?: string;
  signals: WfdbSignalSpec[];
  comments: string[];
}

export interface WfdbAnnotationMarker {
  sampleIndex: number;
  timeSec: number;
  annotationCode: number;
  symbol: string;
}

export interface DecodedWfdbRecord {
  header: WfdbHeader;
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: 'mV';
  simultaneousAcquisition: boolean;
  leadConfiguration: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  originalLeadLabels: Partial<Record<EcgLeadName, string>>;
  leads: Partial<Record<EcgLeadName, number[]>>;
  unmappedChannels: string[];
  missingSentinelCount: number;
  checksumMismatches: string[];
  initialValueMismatches: string[];
}

const LEAD_ALIAS_MAP: Record<string, EcgLeadName> = {
  I: 'I',
  II: 'II',
  III: 'III',
  AVR: 'aVR',
  AVL: 'aVL',
  AVF: 'aVF',
  V1: 'V1',
  V2: 'V2',
  V3: 'V3',
  V4: 'V4',
  V5: 'V5',
  V6: 'V6',
  // Standard ambulatory Holter modified limb-lead aliases (preserves original label in originalLeadLabels)
  MLI: 'I',
  MLII: 'II',
  MLIII: 'III',
  'LEAD I': 'I',
  'LEAD II': 'II',
  'LEAD III': 'III',
  'LEAD AVR': 'aVR',
  'LEAD AVL': 'aVL',
  'LEAD AVF': 'aVF',
  'ECG I': 'I',
  'ECG II': 'II',
  'ECG III': 'III',
};

/**
 * Normalize an ECG channel label to one of the 12 standard leads without inventing missing leads.
 */
export function mapSourceLeadName(rawDescription: string): EcgLeadName | null {
  const cleaned = rawDescription.trim().replace(/\s+/g, ' ').toUpperCase();
  if (!cleaned) return null;
  if (LEAD_ALIAS_MAP[cleaned]) return LEAD_ALIAS_MAP[cleaned];
  // Check exact match after stripping punctuation
  const compact = cleaned.replace(/[^A-Z0-9]/g, '');
  if (LEAD_ALIAS_MAP[compact]) return LEAD_ALIAS_MAP[compact];
  return null;
}

/**
 * Parse a WFDB `.hea` header file strictly according to the PhysioNet WFDB header specification.
 * Rejects malformed headers or unsupported binary signal formats instead of guessing.
 */
export function parseWfdbHeader(headerText: string): WfdbHeader {
  const rawLines = headerText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (rawLines.length < 2) {
    throw new Error('Malformed WFDB header: expected record line and at least one signal specification line.');
  }

  const comments: string[] = [];
  const dataLines: string[] = [];
  for (const line of rawLines) {
    if (line.startsWith('#')) {
      comments.push(line.slice(1).trim());
    } else {
      dataLines.push(line);
    }
  }

  if (dataLines.length < 2) {
    throw new Error('Malformed WFDB header: no signal specification lines found.');
  }

  // Record line: <record_name>[/<num_segments>] <num_signals> [<fs>[/<counter_freq>[(<base_counter>)]] [<num_samples> [<base_time> [<base_date>]]]]
  const recTokens = dataLines[0].split(/\s+/);
  if (recTokens.length < 2) {
    throw new Error('Malformed WFDB record line: missing signal count.');
  }

  const recordNameRaw = recTokens[0];
  if (recordNameRaw.includes('/')) {
    throw new Error('Multi-segment WFDB headers are not supported in single-file import without explicit segment assembly.');
  }

  const numSignals = Number.parseInt(recTokens[1], 10);
  if (!Number.isInteger(numSignals) || numSignals < 1 || numSignals > 32) {
    throw new Error(`Invalid WFDB signal count: "${recTokens[1]}".`);
  }

  let samplingFrequencyHz = 250; // WFDB default when omitted
  if (recTokens[2]) {
    const fsPart = recTokens[2].split('/')[0];
    samplingFrequencyHz = Number.parseFloat(fsPart);
  }
  if (!Number.isFinite(samplingFrequencyHz) || samplingFrequencyHz < 25 || samplingFrequencyHz > 5000) {
    throw new Error(`Unsupported or invalid WFDB sampling frequency: ${recTokens[2] || 'missing'}.`);
  }

  const numSamples = recTokens[3] ? Number.parseInt(recTokens[3], 10) : 0;
  if (!Number.isInteger(numSamples) || numSamples < 0) {
    throw new Error(`Invalid WFDB sample count: "${recTokens[3]}".`);
  }

  const baseTime = recTokens[4];
  const baseDate = recTokens[5];

  if (dataLines.length - 1 < numSignals) {
    throw new Error(
      `WFDB header declares ${numSignals} signals but only ${dataLines.length - 1} signal specification lines are present.`
    );
  }

  const signals: WfdbSignalSpec[] = [];
  for (let i = 0; i < numSignals; i += 1) {
    const line = dataLines[1 + i];
    const tokens = line.split(/\s+/);
    if (tokens.length < 2) {
      throw new Error(`Malformed WFDB signal specification at channel ${i + 1}.`);
    }

    const fileName = tokens[0];
    // Format field: <format>[x<samples_per_frame>][:<skew>][+<byte_offset>]
    const fmtMatch = /^(\d+)(?:x(\d+))?(?::(\d+))?(?:\+(\d+))?$/.exec(tokens[1]);
    if (!fmtMatch) {
      throw new Error(`Unsupported or malformed WFDB format token "${tokens[1]}" at channel ${i + 1}.`);
    }

    const format = Number.parseInt(fmtMatch[1], 10);
    const samplesPerFrame = fmtMatch[2] ? Number.parseInt(fmtMatch[2], 10) : 1;
    const skew = fmtMatch[3] ? Number.parseInt(fmtMatch[3], 10) : 0;
    const byteOffset = fmtMatch[4] ? Number.parseInt(fmtMatch[4], 10) : 0;

    if (!SUPPORTED_WFDB_FORMATS.has(format)) {
      throw new Error(
        `Unsupported WFDB binary encoding Format ${format} (channel ${i + 1}). Supported formats: 16, 212, 61, 80. Refusing to guess binary layout.`
      );
    }
    if (samplesPerFrame !== 1) {
      throw new Error(
        `Unsupported multi-rate WFDB samples-per-frame (${samplesPerFrame}) at channel ${i + 1}.`
      );
    }

    // ADC gain field: [<gain>[(<baseline>)][/<units>]]
    let adcGain = 200; // WFDB spec default = 200 ADC units/mV when 0 or omitted
    let baselineSpecified = false;
    let baseline = 0;
    let units = 'mV';

    if (tokens[2]) {
      const gainMatch = /^([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(?:\(([+-]?\d+)\))?(?:\/(.+))?$/.exec(
        tokens[2]
      );
      if (!gainMatch) {
        throw new Error(`Malformed WFDB ADC gain token "${tokens[2]}" at channel ${i + 1}.`);
      }
      const parsedGain = Number.parseFloat(gainMatch[1]);
      adcGain = parsedGain === 0 ? 200 : parsedGain;
      if (gainMatch[2] !== undefined) {
        baseline = Number.parseInt(gainMatch[2], 10);
        baselineSpecified = true;
      }
      if (gainMatch[3]) {
        units = gainMatch[3].trim();
      }
    }

    if (!Number.isFinite(adcGain) || adcGain <= 0) {
      throw new Error(`Invalid ADC gain (${adcGain}) at channel ${i + 1}.`);
    }

    const adcResolutionBits = tokens[3] ? Number.parseInt(tokens[3], 10) : 12;
    const adcZero = tokens[4] ? Number.parseInt(tokens[4], 10) : 0;
    if (!baselineSpecified) {
      baseline = adcZero;
    }

    const initialValue = tokens[5] ? Number.parseInt(tokens[5], 10) : adcZero;
    const checksum = tokens[6] ? Number.parseInt(tokens[6], 10) : 0;
    const blockSize = tokens[7] ? Number.parseInt(tokens[7], 10) : 0;
    const description = tokens.length > 8 ? tokens.slice(8).join(' ').trim() : `CH${i + 1}`;

    signals.push({
      fileName,
      format,
      samplesPerFrame,
      skew,
      byteOffset,
      adcGain,
      baseline,
      units,
      adcResolutionBits,
      adcZero,
      initialValue,
      checksum,
      blockSize,
      description,
      mappedLeadName: mapSourceLeadName(description),
    });
  }

  return {
    recordName: recordNameRaw,
    numSignals,
    samplingFrequencyHz,
    numSamples,
    baseTime,
    baseDate,
    signals,
    comments,
  };
}

function getUnitMultiplierToMv(units: string): number {
  const u = units.trim().toLowerCase();
  if (u === 'mv') return 1;
  if (u === 'uv' || u === 'µv' || u === 'μv') return 0.001;
  if (u === 'v') return 1000;
  throw new Error(`Unsupported ECG amplitude unit "${units}". Only mV, uV, or V are supported.`);
}

function signExtend12Bit(unsigned12: number): number {
  return unsigned12 >= 2048 ? unsigned12 - 4096 : unsigned12;
}

function wrapInt16(sum: number): number {
  const masked = sum & 0xffff;
  return masked >= 0x8000 ? masked - 0x10000 : masked;
}

/**
 * Decode authentic WFDB `.hea` + `.dat` binary samples into calibrated `mV` arrays.
 * Preserves the original sampling frequency and raw sample values without smoothing,
 * filtering, resampling, or fabricating missing leads.
 */
export function decodeWfdbRecord(params: {
  headerText: string;
  datBytes: Uint8Array;
  maxSamplesToDecode?: number;
}): DecodedWfdbRecord {
  const header = parseWfdbHeader(params.headerText);
  const { datBytes } = params;

  if (!datBytes || datBytes.byteLength === 0) {
    throw new Error('WFDB signal (.dat) binary payload is empty.');
  }

  // Verify all signals reference the same signal file and format (standard multiplexed WFDB .dat)
  const primaryFormat = header.signals[0].format;
  const primaryFileName = header.signals[0].fileName;
  const primaryByteOffset = header.signals[0].byteOffset;

  for (const sig of header.signals) {
    if (sig.fileName !== primaryFileName) {
      throw new Error(
        `Multi-file WFDB signal storage (${primaryFileName} vs ${sig.fileName}) requires separate per-channel .dat files; single .dat import rejected.`
      );
    }
    if (sig.format !== primaryFormat) {
      throw new Error(
        `Mixed WFDB channel formats (${primaryFormat} vs ${sig.format}) within one .dat file are unsupported.`
      );
    }
    if (sig.byteOffset !== primaryByteOffset) {
      throw new Error('Inconsistent byte offsets across channels in WFDB header.');
    }
  }

  const numSignals = header.numSignals;
  const availableBytes = datBytes.byteLength - primaryByteOffset;
  if (availableBytes <= 0) {
    throw new Error('WFDB .dat byte offset exceeds file size.');
  }

  let totalSamplesInDat = 0;
  if (primaryFormat === 16 || primaryFormat === 61) {
    const bytesPerFrame = numSignals * 2;
    totalSamplesInDat = Math.floor(availableBytes / bytesPerFrame);
  } else if (primaryFormat === 80) {
    totalSamplesInDat = Math.floor(availableBytes / numSignals);
  } else if (primaryFormat === 212) {
    // 2 samples packed into 3 bytes
    const totalRawValues = Math.floor((availableBytes * 2) / 3);
    totalSamplesInDat = Math.floor(totalRawValues / numSignals);
  }

  const declaredSamples = header.numSamples > 0 ? header.numSamples : totalSamplesInDat;
  if (declaredSamples <= 0) {
    throw new Error('No ECG samples available to decode in WFDB .dat payload.');
  }
  if (totalSamplesInDat < declaredSamples) {
    throw new Error(
      `Truncated WFDB .dat file: header expects ${declaredSamples} samples/lead, but binary payload contains only ${totalSamplesInDat}.`
    );
  }

  const sampleCount =
    params.maxSamplesToDecode && params.maxSamplesToDecode > 0
      ? Math.min(declaredSamples, params.maxSamplesToDecode)
      : declaredSamples;

  const rawChannels: Int32Array[] = Array.from({ length: numSignals }, () => new Int32Array(sampleCount));
  const view = new DataView(datBytes.buffer, datBytes.byteOffset + primaryByteOffset, availableBytes);

  if (primaryFormat === 16) {
    let offset = 0;
    for (let s = 0; s < sampleCount; s += 1) {
      for (let ch = 0; ch < numSignals; ch += 1) {
        rawChannels[ch][s] = view.getInt16(offset, true); // little-endian
        offset += 2;
      }
    }
  } else if (primaryFormat === 61) {
    let offset = 0;
    for (let s = 0; s < sampleCount; s += 1) {
      for (let ch = 0; ch < numSignals; ch += 1) {
        rawChannels[ch][s] = view.getInt16(offset, false); // big-endian
        offset += 2;
      }
    }
  } else if (primaryFormat === 80) {
    let offset = 0;
    for (let s = 0; s < sampleCount; s += 1) {
      for (let ch = 0; ch < numSignals; ch += 1) {
        rawChannels[ch][s] = view.getUint8(offset) - 128; // 8-bit offset binary
        offset += 1;
      }
    }
  } else if (primaryFormat === 212) {
    // WFDB Format 212: every 3 bytes encode 2 signed 12-bit integers
    const totalValuesNeeded = sampleCount * numSignals;
    let bytePos = 0;
    let valIdx = 0;
    while (valIdx < totalValuesNeeded) {
      const b0 = view.getUint8(bytePos);
      const b1 = view.getUint8(bytePos + 1);
      const b2 = view.getUint8(bytePos + 2);
      bytePos += 3;

      const lowNibble = b1 & 0x0f;
      const highNibble = (b1 >> 4) & 0x0f;
      const sample0 = signExtend12Bit(b0 | (lowNibble << 8));
      const sample1 = signExtend12Bit(b2 | (highNibble << 8));

      const s0 = Math.floor(valIdx / numSignals);
      const ch0 = valIdx % numSignals;
      rawChannels[ch0][s0] = sample0;
      valIdx += 1;

      if (valIdx < totalValuesNeeded) {
        const s1 = Math.floor(valIdx / numSignals);
        const ch1 = valIdx % numSignals;
        rawChannels[ch1][s1] = sample1;
        valIdx += 1;
      }
    }
  }

  const leads: Partial<Record<EcgLeadName, number[]>> = {};
  const leadNames: EcgLeadName[] = [];
  const originalLeadLabels: Partial<Record<EcgLeadName, string>> = {};
  const unmappedChannels: string[] = [];
  const checksumMismatches: string[] = [];
  const initialValueMismatches: string[] = [];
  let missingSentinelCount = 0;

  const sentinelValue = primaryFormat === 16 || primaryFormat === 61 ? -32768 : primaryFormat === 212 ? -2048 : -128;
  const verifyFullChecksums = sampleCount === declaredSamples;

  for (let ch = 0; ch < numSignals; ch += 1) {
    const spec = header.signals[ch];
    const raw = rawChannels[ch];

    // Verify WFDB initial value & 16-bit modular checksum when full record is decoded
    if (sampleCount > 0 && spec.initialValue !== 0 && raw[0] !== spec.initialValue) {
      initialValueMismatches.push(
        `${spec.description}: header initialValue=${spec.initialValue} vs decoded=${raw[0]}`
      );
    }

    if (verifyFullChecksums && spec.checksum !== 0) {
      let sum = 0;
      for (let s = 0; s < sampleCount; s += 1) {
        sum += raw[s];
      }
      const computedMod16 = sum & 0xffff;
      const expectedMod16 = spec.checksum & 0xffff;
      if (computedMod16 !== expectedMod16) {
        checksumMismatches.push(
          `${spec.description}: header checksum=${spec.checksum} (mod16=${expectedMod16}) vs computed=${wrapInt16(sum)} (mod16=${computedMod16})`
        );
      }
    }

    const mapped = spec.mappedLeadName;
    if (!mapped) {
      unmappedChannels.push(spec.description);
      continue;
    }

    if (leads[mapped]) {
      // Do not overwrite an already-mapped standard lead silently
      unmappedChannels.push(`${spec.description} (duplicate of ${mapped})`);
      continue;
    }

    const unitScaleToMv = getUnitMultiplierToMv(spec.units);
    const mvSamples = new Array<number>(sampleCount);
    for (let s = 0; s < sampleCount; s += 1) {
      const adcVal = raw[s];
      if (adcVal === sentinelValue) {
        missingSentinelCount += 1;
        mvSamples[s] = Number.NaN;
      } else {
        // Exact WFDB conversion: V(mV) = ((ADC - baseline) / adcGain) * unitScaleToMv
        // Rounded strictly to 6 decimal places (0.001 uV precision) — zero smoothing or filtering.
        const mv = ((adcVal - spec.baseline) / spec.adcGain) * unitScaleToMv;
        mvSamples[s] = Math.round(mv * 1_000_000) / 1_000_000;
      }
    }

    leads[mapped] = mvSamples;
    leadNames.push(mapped);
    if (spec.description.toUpperCase() !== mapped.toUpperCase()) {
      originalLeadLabels[mapped] = spec.description;
    }
  }

  // Sort leadNames in canonical clinical order without adding any missing leads
  const orderedLeadNames = STANDARD_ECG_LEADS.filter((lead) => leadNames.includes(lead));
  const leadConfiguration: EcgLeadConfiguration =
    orderedLeadNames.length === 12 ? '12-lead' : 'limited-lead';

  const durationSec = Math.round((sampleCount / header.samplingFrequencyHz) * 10000) / 10000;

  return {
    header,
    samplingFrequencyHz: header.samplingFrequencyHz,
    durationSec,
    voltageUnits: 'mV',
    simultaneousAcquisition: true,
    leadConfiguration,
    leadNames: orderedLeadNames,
    originalLeadLabels,
    leads,
    unmappedChannels,
    missingSentinelCount,
    checksumMismatches,
    initialValueMismatches,
  };
}

/**
 * Parse a JSON waveform upload (supports either Phase 3B EcgWaveformAssetV1 or raw EcgWaveformPayload).
 * Normalizes `uV` to `mV` strictly by linear scaling without smoothing or fabricating missing leads.
 */
export function parseJsonWaveformImport(rawJsonText: string): {
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: 'mV';
  simultaneousAcquisition: boolean;
  leadConfiguration: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  originalLeadLabels: Partial<Record<EcgLeadName, string>>;
  leads: Partial<Record<EcgLeadName, number[]>>;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJsonText);
  } catch {
    throw new Error('Malformed JSON waveform file: unable to parse JSON syntax.');
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON waveform payload: root must be a JSON object.');
  }

  const obj = parsed as Partial<EcgWaveformPayload & EcgWaveformAssetV1>;
  const fs = Number(obj.samplingFrequencyHz);
  if (!Number.isFinite(fs) || fs < 25 || fs > 5000) {
    throw new Error('JSON waveform must provide a valid samplingFrequencyHz between 25 and 5000 Hz.');
  }

  const rawUnits = (obj.voltageUnits || 'mV').toString();
  const unitScale = getUnitMultiplierToMv(rawUnits);

  if (!obj.leads || typeof obj.leads !== 'object') {
    throw new Error('JSON waveform is missing a "leads" map of lead arrays.');
  }

  const leads: Partial<Record<EcgLeadName, number[]>> = {};
  const originalLeadLabels: Partial<Record<EcgLeadName, string>> = {};
  const foundLeads: EcgLeadName[] = [];

  for (const [rawKey, arr] of Object.entries(obj.leads)) {
    const mapped = mapSourceLeadName(rawKey);
    if (!mapped) continue;
    if (!Array.isArray(arr) || arr.length === 0) {
      throw new Error(`Lead "${rawKey}" contains an empty or non-array sample series.`);
    }
    const scaled = arr.map((v) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.round(n * unitScale * 1_000_000) / 1_000_000 : Number.NaN;
    });
    leads[mapped] = scaled;
    foundLeads.push(mapped);
    if (rawKey.toUpperCase() !== mapped.toUpperCase()) {
      originalLeadLabels[mapped] = rawKey;
    }
  }

  const orderedLeadNames = STANDARD_ECG_LEADS.filter((lead) => foundLeads.includes(lead));
  if (orderedLeadNames.length === 0) {
    throw new Error('JSON waveform does not contain any recognised standard ECG leads (I–V6 or MLII).');
  }

  const firstLen = leads[orderedLeadNames[0]]?.length || 0;
  const durationSec = Math.round((firstLen / fs) * 10000) / 10000;

  return {
    samplingFrequencyHz: fs,
    durationSec,
    voltageUnits: 'mV',
    simultaneousAcquisition: obj.simultaneousAcquisition !== false,
    leadConfiguration: orderedLeadNames.length === 12 ? '12-lead' : 'limited-lead',
    leadNames: orderedLeadNames,
    originalLeadLabels,
    leads,
  };
}

/**
 * Parse basic WFDB MIT-BIH `.atr` binary annotation files (standard 2-byte MIT format).
 * Returns beat/rhythm sample positions and MIT annotation symbols.
 */
const MIT_ANNOTATION_SYMBOLS: Record<number, string> = {
  1: 'N', // Normal beat
  2: 'L', // Left bundle branch block beat
  3: 'R', // Right bundle branch block beat
  4: 'a', // Aberrated atrial premature beat
  5: 'V', // Premature ventricular contraction
  6: 'F', // Fusion of ventricular and normal beat
  7: 'J', // Nodal (junctional) premature beat
  8: 'A', // Atrial premature beat
  9: 'S', // Supraventricular premature beat
  10: 'E', // Ventricular escape beat
  11: 'j', // Nodal (junctional) escape beat
  12: '/', // Paced beat
  13: 'Q', // Unclassifiable beat
  14: '~', // Signal quality change
  28: '+', // Rhythm change
};

export function parseWfdbMitAnnotations(
  atrBytes: Uint8Array,
  samplingFrequencyHz: number
): WfdbAnnotationMarker[] {
  const markers: WfdbAnnotationMarker[] = [];
  if (!atrBytes || atrBytes.byteLength < 2 || samplingFrequencyHz <= 0) return markers;

  let pos = 0;
  let sampleTime = 0;

  while (pos + 1 < atrBytes.byteLength) {
    const low = atrBytes[pos];
    const high = atrBytes[pos + 1];
    pos += 2;

    const code = (high >> 2) & 0x3f;
    const interval = ((high & 0x03) << 8) | low;

    if (code === 0 && interval === 0) break; // EOF

    if (code === 59) {
      // SKIP: next 4 bytes hold PDP-11 32-bit signed time delta
      if (pos + 3 >= atrBytes.byteLength) break;
      const hi16 = atrBytes[pos] | (atrBytes[pos + 1] << 8);
      const lo16 = atrBytes[pos + 2] | (atrBytes[pos + 3] << 8);
      pos += 4;
      const delta = (hi16 << 16) | lo16;
      sampleTime += delta;
      continue;
    }

    if (code === 63) {
      // AUX string: interval = byte length (padded to even)
      pos += interval + (interval % 2);
      continue;
    }

    if (code === 60 || code === 61 || code === 62) {
      // NUM / SUB / CHN metadata modifiers
      continue;
    }

    sampleTime += interval;
    markers.push({
      sampleIndex: sampleTime,
      timeSec: Math.round((sampleTime / samplingFrequencyHz) * 10000) / 10000,
      annotationCode: code,
      symbol: MIT_ANNOTATION_SYMBOLS[code] || `CODE_${code}`,
    });
  }

  return markers;
}

/**
 * RFC-4180 compliant CSV parser for `ptbxl_database.csv` and `scp_statements.csv`.
 */
export function parseCsvRecords(csvText: string): Record<string, string>[] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i += 1) {
    const ch = csvText[i];
    if (inQuotes) {
      if (ch === '"') {
        if (csvText[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && csvText[i + 1] === '\n') i += 1;
      currentRow.push(currentField);
      currentField = '';
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
    } else {
      currentField += ch;
    }
  }
  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  const records: Record<string, string>[] = [];
  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c += 1) {
      obj[headers[c]] = (row[c] ?? '').trim();
    }
    records.push(obj);
  }
  return records;
}

/**
 * Parse Python dict-literal style `scp_codes` string from `ptbxl_database.csv`
 * e.g. `{'NORM': 100.0, 'LVOLT': 0.0, 'SR': 0.0}`.
 */
export function parsePtbxlScpCodes(rawScpString: string): Record<string, number> {
  const result: Record<string, number> = {};
  if (!rawScpString) return result;
  const regex = /'([^']+)'\s*:\s*([+-]?\d+(?:\.\d+)?)/g;
  let match: RegExpExecArray | null = regex.exec(rawScpString);
  while (match) {
    result[match[1]] = Number.parseFloat(match[2]);
    match = regex.exec(rawScpString);
  }
  return result;
}

/**
 * Cross-platform SHA-256 hex digest (WebCrypto API — works in Node.js 20+ and all modern browsers).
 */
export async function computeSha256Hex(input: Uint8Array | string): Promise<string> {
  const bytes = typeof input === 'string' ? new TextEncoder().encode(input) : input;
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', copy.buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Compute a deterministic waveform fingerprint from calibrated lead samples for duplicate detection.
 * Independent of filename, asset ID, or metadata headers.
 */
export async function computeWaveformFingerprint(params: {
  samplingFrequencyHz: number;
  leadNames: EcgLeadName[];
  leads: Partial<Record<EcgLeadName, number[]>>;
}): Promise<string> {
  const parts: string[] = [`fs=${params.samplingFrequencyHz}`];
  for (const lead of params.leadNames) {
    const arr = params.leads[lead] || [];
    const step = Math.max(1, Math.floor(arr.length / 64));
    const sampled: string[] = [];
    for (let i = 0; i < arr.length; i += step) {
      const val = arr[i];
      sampled.push(Number.isFinite(val) ? val.toFixed(4) : 'NaN');
    }
    parts.push(`${lead}:${arr.length}:${sampled.join(',')}`);
  }
  return computeSha256Hex(parts.join('|'));
}

/**
 * Build a strictly learner-safe, versioned, opaque Phase 3B Waveform Asset (Section 6).
 * Guarantees ZERO originalRecordId, ZERO SCP diagnostic codes, and ZERO clinical answers inside.
 */
export async function buildOpaqueWaveformAssetV1(params: {
  assetId: string;
  recordingCode: string;
  datasetId: string;
  datasetVersion: string;
  samplingFrequencyHz: number;
  durationSec: number;
  simultaneousAcquisition: boolean;
  leadConfiguration: EcgLeadConfiguration;
  leadNames: EcgLeadName[];
  originalLeadLabels?: Partial<Record<EcgLeadName, string>>;
  leads: Partial<Record<EcgLeadName, number[]>>;
  signalQuality: EcgSignalQualityMetadata;
  importedAtIso: string;
}): Promise<EcgWaveformAssetV1> {
  const baseBody = {
    schemaVersion: '1.0' as const,
    assetId: params.assetId,
    recordingCode: params.recordingCode,
    datasetId: params.datasetId,
    datasetVersion: params.datasetVersion,
    samplingFrequencyHz: params.samplingFrequencyHz,
    durationSec: params.durationSec,
    voltageUnits: 'mV' as const,
    simultaneousAcquisition: params.simultaneousAcquisition,
    leadConfiguration: params.leadConfiguration,
    leadNames: params.leadNames,
    ...(params.originalLeadLabels && Object.keys(params.originalLeadLabels).length > 0
      ? { originalLeadLabels: params.originalLeadLabels }
      : {}),
    leads: params.leads,
    signalQuality: params.signalQuality,
    importedAtIso: params.importedAtIso,
  };

  const convertedChecksumSha256 = await computeSha256Hex(JSON.stringify(baseBody));
  return {
    ...baseBody,
    convertedChecksumSha256,
  };
}
