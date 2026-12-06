import { getVerifiedDatasetEntry } from '../data/ecgDatasetRegistry.ts';
import {
  STANDARD_ECG_LEADS,
  type EcgLeadName,
  type EcgSignalQualityMetadata,
  type EcgWaveformQcIssue,
  type EcgWaveformQcReport,
} from '../types/ecg.ts';

export interface EcgWaveformQcInput {
  datasetId: string;
  samplingFrequencyHz: number;
  durationSec: number;
  voltageUnits: string;
  leadNames: EcgLeadName[];
  leads: Partial<Record<EcgLeadName, number[]>>;
  sourceChecksumSha256?: string;
  convertedChecksumSha256?: string;
  waveformFingerprint?: string;
  wfdbChecksumMismatches?: string[];
  wfdbInitialValueMismatches?: string[];
  existingCatalogIndex?: {
    assetId: string;
    sourceChecksumSha256: string;
    waveformFingerprint: string;
  }[];
  allowLimitedLead?: boolean;
}

const TECHNICAL_QC_DISCLAIMER =
  'Technical signal quality check only — does not constitute specialist diagnostic validation.' as const;

/**
 * Automated Waveform Quality Control Engine (Phase 3B Section 13).
 * Verifies technical integrity, calibration bounds, provenance, duplicates, and artefact warnings.
 * Deliberately tolerant of authentic clinically abnormal ECGs (e.g. high-voltage LVH, marked ST elevation,
 * wide-complex tachycardias, irregular AF, AV block pauses).
 */
export function validateAuthenticEcgWaveform(input: EcgWaveformQcInput): EcgWaveformQcReport {
  const issues: EcgWaveformQcIssue[] = [];
  const flatlineLeads: string[] = [];
  const clippedLeads: string[] = [];
  const artefactWarnings: string[] = [];
  let missingSampleCount = 0;
  let baselineDriftIndicator = false;
  let highFrequencyNoiseIndicator = false;

  // 1. Provenance & licence verification against verified Dataset Registry
  const dataset = getVerifiedDatasetEntry(input.datasetId);
  if (!dataset || dataset.verificationStatus !== 'Verified') {
    issues.push({
      severity: 'error',
      code: 'UNVERIFIED_DATASET_PROVENANCE',
      message: `Dataset "${input.datasetId}" is not present as a verified redistributable source in the ECG Dataset Registry.`,
    });
  } else if (dataset.redistributionEligibility !== 'Permitted with Attribution') {
    issues.push({
      severity: 'error',
      code: 'REDISTRIBUTION_NOT_PERMITTED',
      message: `Dataset "${dataset.officialName}" redistribution status is "${dataset.redistributionEligibility}".`,
    });
  }

  // 2. Sampling frequency & voltage unit checks
  if (!Number.isFinite(input.samplingFrequencyHz) || input.samplingFrequencyHz < 50 || input.samplingFrequencyHz > 2000) {
    issues.push({
      severity: 'error',
      code: 'INVALID_SAMPLING_FREQUENCY',
      message: `Sampling frequency ${input.samplingFrequencyHz} Hz is outside the supported clinical range (50–2000 Hz).`,
    });
  }

  if (input.voltageUnits !== 'mV') {
    issues.push({
      severity: 'error',
      code: 'INVALID_VOLTAGE_UNITS',
      message: `Standardised ECG waveform assets must store calibrated millivolts ("mV"), received "${input.voltageUnits}".`,
    });
  }

  // 3. Lead list & limited-lead validation (never fabricating missing leads)
  const validLeadSet = new Set<string>(STANDARD_ECG_LEADS);
  const uniqueLeads = Array.from(new Set(input.leadNames));
  if (uniqueLeads.length === 0) {
    issues.push({
      severity: 'error',
      code: 'NO_VALID_LEADS',
      message: 'Waveform contains zero recognised ECG leads.',
    });
  }

  for (const lead of uniqueLeads) {
    if (!validLeadSet.has(lead)) {
      issues.push({
        severity: 'error',
        code: 'UNSUPPORTED_LEAD_NAME',
        message: `Unsupported lead identifier "${lead}".`,
        lead,
      });
    }
  }

  if (uniqueLeads.length < 12 && !input.allowLimitedLead) {
    issues.push({
      severity: 'warning',
      code: 'LIMITED_LEAD_CONFIGURATION',
      message: `Limited-lead recording (${uniqueLeads.length}/12 leads: ${uniqueLeads.join(', ')}). Missing leads are preserved as absent and never fabricated.`,
    });
  }

  // 4. Duration & sample count consistency across all available leads
  const sampleCounts = uniqueLeads.map((lead) => input.leads[lead]?.length ?? 0);
  const expectedSamplesPerLead = sampleCounts[0] || 0;
  const computedDurationSec =
    input.samplingFrequencyHz > 0
      ? Math.round((expectedSamplesPerLead / input.samplingFrequencyHz) * 10000) / 10000
      : 0;

  if (expectedSamplesPerLead < input.samplingFrequencyHz * 2) {
    issues.push({
      severity: 'error',
      code: 'DURATION_TOO_SHORT',
      message: `Recording duration (${computedDurationSec.toFixed(2)} s) is shorter than the 2.0 s minimum required for clinical ECG review.`,
    });
  }

  if (computedDurationSec > 120) {
    issues.push({
      severity: 'warning',
      code: 'LONG_RECORDING_DURATION',
      message: `Recording duration (${computedDurationSec.toFixed(1)} s) exceeds standard 10–15 s ECG view windows; consider excerpt windowing for teaching.`,
    });
  }

  for (let i = 0; i < uniqueLeads.length; i += 1) {
    const lead = uniqueLeads[i];
    const samples = input.leads[lead];
    if (!samples || samples.length !== expectedSamplesPerLead) {
      issues.push({
        severity: 'error',
        code: 'INCONSISTENT_SAMPLE_COUNT',
        message: `Lead ${lead} has ${samples?.length ?? 0} samples vs expected ${expectedSamplesPerLead}.`,
        lead,
      });
      continue;
    }

    // Per-lead signal integrity: non-finite values, flatline, clipping, extreme saturation, drift/noise
    let minVal = Number.POSITIVE_INFINITY;
    let maxVal = Number.NEGATIVE_INFINITY;
    let sum = 0;
    let validCount = 0;
    let leadMissing = 0;
    let highDiffCount = 0;
    let extremeAmplitudeCount = 0;

    for (let s = 0; s < samples.length; s += 1) {
      const v = samples[s];
      if (!Number.isFinite(v)) {
        leadMissing += 1;
        missingSampleCount += 1;
        continue;
      }
      validCount += 1;
      sum += v;
      if (v < minVal) minVal = v;
      if (v > maxVal) maxVal = v;
      if (Math.abs(v) > 12) {
        extremeAmplitudeCount += 1;
      }
      if (s > 0 && Number.isFinite(samples[s - 1])) {
        // Sudden > 3.5 mV single-sample step is likely saturation/artefact (real QRS slopes are smoother at >=100 Hz)
        if (Math.abs(v - samples[s - 1]) > 3.5) {
          highDiffCount += 1;
        }
      }
    }

    if (leadMissing > 0) {
      const missingRatio = leadMissing / samples.length;
      issues.push({
        severity: missingRatio > 0.05 ? 'error' : 'warning',
        code: 'MISSING_OR_NON_FINITE_SAMPLES',
        message: `Lead ${lead} contains ${leadMissing} missing/non-finite samples (${(missingRatio * 100).toFixed(2)}%).`,
        lead,
      });
    }

    if (validCount === 0) {
      flatlineLeads.push(lead);
      issues.push({
        severity: 'error',
        code: 'EMPTY_LEAD_SIGNAL',
        message: `Lead ${lead} has zero finite voltage samples.`,
        lead,
      });
      continue;
    }

    const peakToPeakMv = maxVal - minVal;
    // Flatline check (< 0.02 mV total peak-to-peak across entire recording)
    if (peakToPeakMv < 0.02) {
      flatlineLeads.push(lead);
      issues.push({
        severity: 'error',
        code: 'FLATLINE_LEAD_DETECTED',
        message: `Lead ${lead} appears flatlined (peak-to-peak ${peakToPeakMv.toFixed(4)} mV < 0.02 mV).`,
        lead,
      });
    }

    // Clipping / rail saturation check: >= 1.5% of samples pinned identically to min or max with |val| >= 2.0 mV
    let pinnedHigh = 0;
    let pinnedLow = 0;
    for (let s = 0; s < samples.length; s += 1) {
      const v = samples[s];
      if (!Number.isFinite(v)) continue;
      if (Math.abs(maxVal) >= 2.0 && Math.abs(v - maxVal) < 1e-6) pinnedHigh += 1;
      if (Math.abs(minVal) >= 2.0 && Math.abs(v - minVal) < 1e-6) pinnedLow += 1;
    }
    const clippedRatio = Math.max(pinnedHigh, pinnedLow) / validCount;
    if (clippedRatio >= 0.015) {
      clippedLeads.push(lead);
      artefactWarnings.push(`Lead ${lead} shows possible amplitude clipping (${(clippedRatio * 100).toFixed(1)}% pinned).`);
      issues.push({
        severity: 'warning',
        code: 'AMPLITUDE_CLIPPING_WARNING',
        message: `Lead ${lead} shows potential saturation/clipping at ${maxVal.toFixed(2)} / ${minVal.toFixed(2)} mV.`,
        lead,
      });
    }

    // Calibration / scaling sanity check: real human surface ECGs rarely exceed +/- 12 mV (even severe LVH is ~3-6 mV)
    if (extremeAmplitudeCount > Math.max(5, Math.floor(validCount * 0.005))) {
      issues.push({
        severity: 'error',
        code: 'CALIBRATION_SCALING_OUT_OF_RANGE',
        message: `Lead ${lead} exceeds ±12 mV across ${extremeAmplitudeCount} samples (max ${maxVal.toFixed(2)} mV, min ${minVal.toFixed(2)} mV) — possible ADC gain or uV/mV scaling error.`,
        lead,
      });
    }

    // Gentle baseline drift indicator (comparing first vs second half mean; warning only — never rejects real ECGs)
    const half = Math.floor(samples.length / 2);
    let sumA = 0;
    let sumB = 0;
    let cntA = 0;
    let cntB = 0;
    for (let s = 0; s < samples.length; s += 1) {
      const v = samples[s];
      if (!Number.isFinite(v)) continue;
      if (s < half) {
        sumA += v;
        cntA += 1;
      } else {
        sumB += v;
        cntB += 1;
      }
    }
    const meanShiftMv = cntA > 0 && cntB > 0 ? Math.abs(sumA / cntA - sumB / cntB) : 0;
    if (meanShiftMv > 0.6) {
      baselineDriftIndicator = true;
      artefactWarnings.push(`Lead ${lead} baseline wander indicator (half-window mean shift ${meanShiftMv.toFixed(2)} mV).`);
    }

    // High-frequency artefact spike indicator (warning only)
    if (highDiffCount > Math.max(4, Math.floor(computedDurationSec * 2))) {
      highFrequencyNoiseIndicator = true;
      artefactWarnings.push(`Lead ${lead} high-frequency impulse spikes (${highDiffCount} transitions > 3.5 mV/sample).`);
    }

    void sum;
  }

  // 5. WFDB binary checksum & initial value verification
  if (input.wfdbChecksumMismatches && input.wfdbChecksumMismatches.length > 0) {
    issues.push({
      severity: 'error',
      code: 'WFDB_CHECKSUM_MISMATCH',
      message: `WFDB binary checksum verification failed on ${input.wfdbChecksumMismatches.length} channel(s): ${input.wfdbChecksumMismatches.slice(0, 3).join('; ')}.`,
    });
  }
  if (input.wfdbInitialValueMismatches && input.wfdbInitialValueMismatches.length > 0) {
    issues.push({
      severity: 'warning',
      code: 'WFDB_INITIAL_VALUE_MISMATCH',
      message: `WFDB initial sample differed from header on ${input.wfdbInitialValueMismatches.length} channel(s).`,
    });
  }

  const checksumVerified =
    Boolean(input.sourceChecksumSha256 && input.sourceChecksumSha256.length === 64) &&
    Boolean(input.convertedChecksumSha256 && input.convertedChecksumSha256.length === 64) &&
    (!input.wfdbChecksumMismatches || input.wfdbChecksumMismatches.length === 0);

  if (!checksumVerified && (!input.wfdbChecksumMismatches || input.wfdbChecksumMismatches.length === 0)) {
    issues.push({
      severity: 'warning',
      code: 'CHECKSUM_INCOMPLETE',
      message: 'SHA-256 source or converted asset checksum was not provided during technical validation.',
    });
  }

  // 6. Duplicate detection (source checksum OR waveform fingerprint)
  let duplicateDetected = false;
  let duplicateOfAssetId: string | undefined;
  if (input.existingCatalogIndex && input.existingCatalogIndex.length > 0) {
    const match = input.existingCatalogIndex.find(
      (entry) =>
        (input.sourceChecksumSha256 && entry.sourceChecksumSha256 === input.sourceChecksumSha256) ||
        (input.waveformFingerprint && entry.waveformFingerprint === input.waveformFingerprint)
    );
    if (match) {
      duplicateDetected = true;
      duplicateOfAssetId = match.assetId;
      issues.push({
        severity: 'error',
        code: 'DUPLICATE_WAVEFORM_DETECTED',
        message: `Duplicate ECG waveform detected (matches existing asset "${match.assetId}").`,
      });
    }
  }

  if (baselineDriftIndicator) {
    issues.push({
      severity: 'warning',
      code: 'BASELINE_DRIFT_INDICATOR',
      message: 'Mild baseline drift detected in one or more leads (raw signal preserved without silent filtering).',
    });
  }

  if (highFrequencyNoiseIndicator) {
    issues.push({
      severity: 'warning',
      code: 'HIGH_FREQUENCY_ARTEFACT_INDICATOR',
      message: 'High-frequency artefact spikes detected in one or more leads (raw signal preserved without silent filtering).',
    });
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const passed = errorCount === 0;
  const calibrationVerified = !issues.some(
    (i) =>
      i.code === 'INVALID_SAMPLING_FREQUENCY' ||
      i.code === 'INVALID_VOLTAGE_UNITS' ||
      i.code === 'CALIBRATION_SCALING_OUT_OF_RANGE'
  );

  const signalQuality: EcgSignalQualityMetadata = {
    status: !passed ? 'failed' : warningCount > 0 ? 'warnings' : 'clean',
    missingSampleCount,
    flatlineLeads,
    clippedLeads,
    artefactWarnings: artefactWarnings.slice(0, 8),
    baselineDriftIndicator,
    highFrequencyNoiseIndicator,
    technicalNotice: TECHNICAL_QC_DISCLAIMER,
  };

  return {
    passed,
    errorCount,
    warningCount,
    duplicateDetected,
    duplicateOfAssetId,
    checksumVerified,
    calibrationVerified,
    leadCount: uniqueLeads.length,
    expectedSamplesPerLead,
    durationSec: computedDurationSec,
    samplingFrequencyHz: input.samplingFrequencyHz,
    issues,
    signalQuality,
    checkedAtIso: new Date().toISOString(),
    disclaimer: TECHNICAL_QC_DISCLAIMER,
  };
}
