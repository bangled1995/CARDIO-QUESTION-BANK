import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { ECG_DATASET_BY_ID } from '../src/data/ecgDatasetRegistry.ts';
import type { CardiologyTopic } from '../src/types/cardiology.ts';
import type {
  EcgAdminCatalogRecord,
  EcgImportHistoryEntry,
  EcgPilotCategory,
} from '../src/types/ecg.ts';
import {
  buildOpaqueWaveformAssetV1,
  computeSha256Hex,
  computeWaveformFingerprint,
  decodeWfdbRecord,
  parseCsvRecords,
  parsePtbxlScpCodes,
} from '../src/utils/ecgWfdbImporter.ts';
import { validateAuthenticEcgWaveform } from '../src/utils/ecgWaveformQc.ts';

const PTBXL_BASE_URL = 'https://physionet.org/files/ptb-xl/1.0.3';
const TMP_DIR = '/tmp/ptbxl_pilot';
const ASSETS_DIR = path.resolve(process.cwd(), 'server/data/ecg-assets');
const CATALOG_PATH = path.resolve(process.cwd(), 'server/data/ecg-pilot-catalog.json');

interface PtbxlRow {
  ecg_id: string;
  patient_id: string;
  age: string;
  sex: string;
  site: string;
  device: string;
  heart_axis: string;
  validated_by_human: string;
  baseline_drift: string;
  static_noise: string;
  burst_noise: string;
  electrodes_problems: string;
  extra_beats: string;
  pacemaker: string;
  scp_codes: string;
  filename_lr: string;
  filename_hr: string;
}

interface ScpStatementInfo {
  code: string;
  description: string;
  diagnostic: boolean;
  form: boolean;
  rhythm: boolean;
  diagnosticClass: string;
  statementCategory: string;
}

interface PilotTargetSlot {
  slotIndex: number;
  pilotCategory: EcgPilotCategory;
  cardiologyTopic: CardiologyTopic;
  rhythmTag: string;
  difficulty: 'Foundation' | 'Advanced' | 'Specialist / Board Examination';
  preferredCodes: string[];
  fallbackCodes: string[];
  excludeCodes?: string[];
  minConfidence: number;
}

const PILOT_20_SLOTS: PilotTargetSlot[] = [
  // 1-2: Normal ECG (2)
  {
    slotIndex: 1,
    pilotCategory: 'Normal ECG',
    cardiologyTopic: 'Preventive cardiology and dyslipidaemia',
    rhythmTag: 'Normal sinus rhythm',
    difficulty: 'Foundation',
    preferredCodes: ['NORM'],
    fallbackCodes: ['NORM'],
    excludeCodes: ['AFIB', 'AFLT', 'CLBBB', 'CRBBB', 'AMI', 'IMI', 'LVH', '1AVB', 'PVC'],
    minConfidence: 100,
  },
  {
    slotIndex: 2,
    pilotCategory: 'Normal ECG',
    cardiologyTopic: 'Preventive cardiology and dyslipidaemia',
    rhythmTag: 'Normal sinus rhythm',
    difficulty: 'Foundation',
    preferredCodes: ['NORM'],
    fallbackCodes: ['NORM'],
    excludeCodes: ['AFIB', 'AFLT', 'CLBBB', 'CRBBB', 'AMI', 'IMI', 'LVH', '1AVB', 'PVC'],
    minConfidence: 100,
  },

  // 3-5: Atrial fibrillation / atrial flutter (3)
  {
    slotIndex: 3,
    pilotCategory: 'Atrial fibrillation / atrial flutter',
    cardiologyTopic: 'Arrhythmias',
    rhythmTag: 'Atrial fibrillation',
    difficulty: 'Foundation',
    preferredCodes: ['AFIB'],
    fallbackCodes: ['AFIB'],
    minConfidence: 80,
  },
  {
    slotIndex: 4,
    pilotCategory: 'Atrial fibrillation / atrial flutter',
    cardiologyTopic: 'Arrhythmias',
    rhythmTag: 'Atrial fibrillation',
    difficulty: 'Advanced',
    preferredCodes: ['AFIB'],
    fallbackCodes: ['AFIB'],
    minConfidence: 80,
  },
  {
    slotIndex: 5,
    pilotCategory: 'Atrial fibrillation / atrial flutter',
    cardiologyTopic: 'Arrhythmias',
    rhythmTag: 'Atrial flutter',
    difficulty: 'Advanced',
    preferredCodes: ['AFLT'],
    fallbackCodes: ['AFIB'],
    minConfidence: 80,
  },

  // 6-7: Other supraventricular tachycardia (2)
  {
    slotIndex: 6,
    pilotCategory: 'Other supraventricular tachycardia',
    cardiologyTopic: 'Arrhythmias',
    rhythmTag: 'Supraventricular tachycardia',
    difficulty: 'Specialist / Board Examination',
    preferredCodes: ['SVTAC', 'PSVT'],
    fallbackCodes: ['STACH'],
    excludeCodes: ['AFIB', 'AFLT'],
    minConfidence: 0, // Rhythm SCP codes in PTB-XL frequently use 0.0 (present without likelihood score)
  },
  {
    slotIndex: 7,
    pilotCategory: 'Other supraventricular tachycardia',
    cardiologyTopic: 'Arrhythmias',
    rhythmTag: 'Supraventricular tachycardia',
    difficulty: 'Advanced',
    preferredCodes: ['PSVT', 'SVTAC', 'SVARR'],
    fallbackCodes: ['STACH'],
    excludeCodes: ['AFIB', 'AFLT'],
    minConfidence: 0,
  },

  // 8-9: Ventricular ectopy or ventricular rhythm abnormality (2)
  {
    slotIndex: 8,
    pilotCategory: 'Ventricular ectopy or ventricular rhythm abnormality',
    cardiologyTopic: 'Arrhythmias',
    rhythmTag: 'Ventricular ectopy / bigeminy',
    difficulty: 'Advanced',
    preferredCodes: ['BIGU', 'TRIGU', 'PVC'],
    fallbackCodes: ['PVC'],
    minConfidence: 0,
  },
  {
    slotIndex: 9,
    pilotCategory: 'Ventricular ectopy or ventricular rhythm abnormality',
    cardiologyTopic: 'Electrophysiology and cardiac devices',
    rhythmTag: 'Ventricular ectopy / rhythm',
    difficulty: 'Specialist / Board Examination',
    preferredCodes: ['PVC', 'TRIGU', 'BIGU'],
    fallbackCodes: ['PVC'],
    minConfidence: 0,
  },

  // 10-11: AV conduction abnormality (2)
  {
    slotIndex: 10,
    pilotCategory: 'AV conduction abnormality',
    cardiologyTopic: 'Electrophysiology and cardiac devices',
    rhythmTag: 'First-degree AV block',
    difficulty: 'Foundation',
    preferredCodes: ['1AVB'],
    fallbackCodes: ['1AVB'],
    minConfidence: 80,
  },
  {
    slotIndex: 11,
    pilotCategory: 'AV conduction abnormality',
    cardiologyTopic: 'Electrophysiology and cardiac devices',
    rhythmTag: 'High-grade / second- or third-degree AV block',
    difficulty: 'Specialist / Board Examination',
    preferredCodes: ['3AVB', '2AVB'],
    fallbackCodes: ['1AVB'],
    minConfidence: 80,
  },

  // 12-14: Bundle branch block or intraventricular conduction delay (3)
  {
    slotIndex: 12,
    pilotCategory: 'Bundle branch block or intraventricular conduction delay',
    cardiologyTopic: 'Electrophysiology and cardiac devices',
    rhythmTag: 'Complete left bundle branch block',
    difficulty: 'Advanced',
    preferredCodes: ['CLBBB'],
    fallbackCodes: ['ILBBB'],
    minConfidence: 100,
  },
  {
    slotIndex: 13,
    pilotCategory: 'Bundle branch block or intraventricular conduction delay',
    cardiologyTopic: 'Electrophysiology and cardiac devices',
    rhythmTag: 'Complete right bundle branch block',
    difficulty: 'Advanced',
    preferredCodes: ['CRBBB'],
    fallbackCodes: ['IRBBB'],
    minConfidence: 100,
  },
  {
    slotIndex: 14,
    pilotCategory: 'Bundle branch block or intraventricular conduction delay',
    cardiologyTopic: 'Electrophysiology and cardiac devices',
    rhythmTag: 'Intraventricular conduction delay / fascicular block',
    difficulty: 'Specialist / Board Examination',
    preferredCodes: ['IVCD', 'LAFB'],
    fallbackCodes: ['LAFB', 'LPFB'],
    minConfidence: 80,
  },

  // 15-18: Myocardial infarction / ischaemic abnormality (4)
  {
    slotIndex: 15,
    pilotCategory: 'Myocardial infarction / ischaemic abnormality',
    cardiologyTopic: 'Acute coronary syndromes',
    rhythmTag: 'Anterior / anteroseptal myocardial infarction',
    difficulty: 'Advanced',
    preferredCodes: ['AMI', 'ASMI'],
    fallbackCodes: ['ALMI'],
    minConfidence: 100,
  },
  {
    slotIndex: 16,
    pilotCategory: 'Myocardial infarction / ischaemic abnormality',
    cardiologyTopic: 'Acute coronary syndromes',
    rhythmTag: 'Inferior myocardial infarction',
    difficulty: 'Advanced',
    preferredCodes: ['IMI'],
    fallbackCodes: ['ILMI'],
    minConfidence: 100,
  },
  {
    slotIndex: 17,
    pilotCategory: 'Myocardial infarction / ischaemic abnormality',
    cardiologyTopic: 'Acute coronary syndromes',
    rhythmTag: 'Anterolateral / inferolateral myocardial infarction',
    difficulty: 'Specialist / Board Examination',
    preferredCodes: ['ALMI', 'ILMI'],
    fallbackCodes: ['AMI', 'IMI'],
    minConfidence: 100,
  },
  {
    slotIndex: 18,
    pilotCategory: 'Myocardial infarction / ischaemic abnormality',
    cardiologyTopic: 'Chronic coronary syndromes',
    rhythmTag: 'ST-T ischaemic abnormality',
    difficulty: 'Advanced',
    preferredCodes: ['ISCAL', 'ISCAN', 'ISCI', 'ISC_', 'NST_'],
    fallbackCodes: ['NST_', 'STD_'],
    minConfidence: 80,
  },

  // 19-20: Ventricular hypertrophy or structural abnormality (2)
  {
    slotIndex: 19,
    pilotCategory: 'Ventricular hypertrophy or structural abnormality',
    cardiologyTopic: 'Hypertension',
    rhythmTag: 'Left ventricular hypertrophy',
    difficulty: 'Advanced',
    preferredCodes: ['LVH'],
    fallbackCodes: ['LVH'],
    minConfidence: 100,
  },
  {
    slotIndex: 20,
    pilotCategory: 'Ventricular hypertrophy or structural abnormality',
    cardiologyTopic: 'Pulmonary hypertension',
    rhythmTag: 'Right ventricular hypertrophy / structural abnormality',
    difficulty: 'Specialist / Board Examination',
    preferredCodes: ['RVH'],
    fallbackCodes: ['LVH', 'LAO/LAE', 'RAO/RAE'],
    minConfidence: 80,
  },
];

async function downloadBuffer(url: string): Promise<Uint8Array> {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'CardiologyMasterclass-Phase3B-PilotImporter/1.0' },
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} fetching ${url}`);
  }
  const ab = await response.arrayBuffer();
  return new Uint8Array(ab);
}

function isCleanQualityRow(row: PtbxlRow): boolean {
  const validated = row.validated_by_human.toLowerCase() === 'true';
  if (!validated) return false;
  if (row.baseline_drift && row.baseline_drift.trim() !== '') return false;
  if (row.static_noise && row.static_noise.trim() !== '') return false;
  if (row.burst_noise && row.burst_noise.trim() !== '') return false;
  if (row.electrodes_problems && row.electrodes_problems.trim() !== '') return false;
  if (row.pacemaker && row.pacemaker.trim() !== '') return false;
  if (!row.filename_hr || !row.filename_hr.startsWith('records500/')) return false;
  return true;
}

function matchesCodeList(
  codes: Record<string, number>,
  targetCodes: string[],
  minConfidence: number,
  excludeCodes?: string[]
): boolean {
  if (excludeCodes) {
    for (const ex of excludeCodes) {
      if (ex in codes) return false;
    }
  }
  for (const target of targetCodes) {
    if (target in codes) {
      const val = codes[target];
      if (minConfidence <= 0 || val >= minConfidence) return true;
    }
  }
  return false;
}

function generateOpaqueAssetId(originalRecordId: string, sourceChecksumHex: string): string {
  // Deterministic opaque identifier (zero record ID or diagnosis leakage)
  const digest = crypto
    .createHash('sha256')
    .update(`cardio_ecg_asset_v1:${originalRecordId}:${sourceChecksumHex}`)
    .digest('hex')
    .slice(0, 12);
  return `ecg_a${digest}`;
}

async function run(): Promise<void> {
  const dataset = ECG_DATASET_BY_ID['ptb-xl'];
  if (!dataset || dataset.verificationStatus !== 'Verified') {
    throw new Error('PTB-XL dataset registry entry is not verified.');
  }

  fs.mkdirSync(TMP_DIR, { recursive: true });
  fs.mkdirSync(ASSETS_DIR, { recursive: true });

  console.log('1. Downloading PTB-XL v1.0.3 metadata CSVs ONLY (ptbxl_database.csv + scp_statements.csv)...');
  const [dbCsvBytes, scpCsvBytes] = await Promise.all([
    downloadBuffer(`${PTBXL_BASE_URL}/ptbxl_database.csv`),
    downloadBuffer(`${PTBXL_BASE_URL}/scp_statements.csv`),
  ]);

  fs.writeFileSync(path.join(TMP_DIR, 'ptbxl_database.csv'), dbCsvBytes);
  fs.writeFileSync(path.join(TMP_DIR, 'scp_statements.csv'), scpCsvBytes);
  console.log(
    `   Downloaded ptbxl_database.csv (${(dbCsvBytes.byteLength / 1024).toFixed(1)} KB) and scp_statements.csv (${(scpCsvBytes.byteLength / 1024).toFixed(1)} KB)`
  );

  const scpRows = parseCsvRecords(new TextDecoder().decode(scpCsvBytes));
  const scpMap = new Map<string, ScpStatementInfo>();
  for (const r of scpRows) {
    const code = r[''] || Object.values(r)[0] || '';
    if (!code) continue;
    scpMap.set(code, {
      code,
      description: r.description || code,
      diagnostic: r.diagnostic === '1.0' || r.diagnostic === '1',
      form: r.form === '1.0' || r.form === '1',
      rhythm: r.rhythm === '1.0' || r.rhythm === '1',
      diagnosticClass: r.diagnostic_class || '',
      statementCategory: r['Statement Category'] || '',
    });
  }

  const dbRows = parseCsvRecords(new TextDecoder().decode(dbCsvBytes)) as unknown as PtbxlRow[];
  console.log(`   Parsed ${dbRows.length} total PTB-XL metadata rows and ${scpMap.size} SCP statement definitions.`);

  const cleanRows = dbRows.filter(isCleanQualityRow);
  console.log(`   Filtered to ${cleanRows.length} human-validated clean-signal 500 Hz candidate rows.`);

  // Select 20 distinct-patient recordings matching the 8 requested pilot diagnostic categories
  const usedEcgIds = new Set<string>();
  const usedPatientIds = new Set<string>();
  const selectedPairs: { slot: PilotTargetSlot; row: PtbxlRow; scpCodes: Record<string, number> }[] = [];

  for (const slot of PILOT_20_SLOTS) {
    let chosen: { row: PtbxlRow; scpCodes: Record<string, number> } | null = null;

    // Pass 1: Strict clean rows + preferred codes
    for (const row of cleanRows) {
      if (usedEcgIds.has(row.ecg_id) || usedPatientIds.has(row.patient_id)) continue;
      const codes = parsePtbxlScpCodes(row.scp_codes);
      if (
        slot.pilotCategory === 'Normal ECG' &&
        Object.keys(codes).some((c) => scpMap.get(c)?.diagnostic && c !== 'NORM')
      ) {
        continue;
      }
      if (matchesCodeList(codes, slot.preferredCodes, slot.minConfidence, slot.excludeCodes)) {
        chosen = { row, scpCodes: codes };
        break;
      }
    }

    // Pass 2: Clean rows + fallback codes
    if (!chosen) {
      for (const row of cleanRows) {
        if (usedEcgIds.has(row.ecg_id) || usedPatientIds.has(row.patient_id)) continue;
        const codes = parsePtbxlScpCodes(row.scp_codes);
        if (matchesCodeList(codes, slot.fallbackCodes, slot.minConfidence, slot.excludeCodes)) {
          chosen = { row, scpCodes: codes };
          break;
        }
      }
    }

    // Pass 3: Human-validated rows even if mild noise tag exists (for rare arrhythmias like 3AVB/SVTAC)
    if (!chosen) {
      for (const row of dbRows) {
        if (row.validated_by_human.toLowerCase() !== 'true') continue;
        if (!row.filename_hr?.startsWith('records500/')) continue;
        if (usedEcgIds.has(row.ecg_id) || usedPatientIds.has(row.patient_id)) continue;
        const codes = parsePtbxlScpCodes(row.scp_codes);
        if (matchesCodeList(codes, slot.preferredCodes, 0, slot.excludeCodes)) {
          chosen = { row, scpCodes: codes };
          break;
        }
      }
    }

    if (!chosen) {
      throw new Error(`Unable to find a PTB-XL recording for pilot slot #${slot.slotIndex} (${slot.pilotCategory}).`);
    }

    usedEcgIds.add(chosen.row.ecg_id);
    usedPatientIds.add(chosen.row.patient_id);
    selectedPairs.push({ slot, row: chosen.row, scpCodes: chosen.scpCodes });
  }

  console.log(`2. Selected exactly ${selectedPairs.length} distinct authentic PTB-XL v1.0.3 500 Hz recordings. Downloading ONLY those 20 .hea + .dat pairs...`);

  const catalogRecords: EcgAdminCatalogRecord[] = [];
  const existingIndex: { assetId: string; sourceChecksumSha256: string; waveformFingerprint: string }[] = [];
  let totalRawDownloadedBytes = 0;
  let totalCompressedAssetBytes = 0;
  let totalUncompressedAssetBytes = 0;
  let maxNumericalFidelityErrorMv = 0;

  for (const item of selectedPairs) {
    const { slot, row, scpCodes } = item;
    const hrPath = row.filename_hr; // e.g. records500/00000/00001_hr
    const heaUrl = `${PTBXL_BASE_URL}/${hrPath}.hea`;
    const datUrl = `${PTBXL_BASE_URL}/${hrPath}.dat`;

    const [heaBytes, datBytes] = await Promise.all([
      downloadBuffer(heaUrl),
      downloadBuffer(datUrl),
    ]);

    totalRawDownloadedBytes += heaBytes.byteLength + datBytes.byteLength;
    const headerText = new TextDecoder().decode(heaBytes);

    // Combined source SHA-256 over raw .hea + .dat bytes
    const combinedSource = new Uint8Array(heaBytes.byteLength + datBytes.byteLength);
    combinedSource.set(heaBytes, 0);
    combinedSource.set(datBytes, heaBytes.byteLength);
    const sourceChecksumSha256 = await computeSha256Hex(combinedSource);

    // Authentic WFDB Format 16 decode -> exact mV
    const decoded = decodeWfdbRecord({ headerText, datBytes });

    // Independent bit-exact fidelity cross-check directly against raw Int16LE .dat values
    const rawView = new DataView(datBytes.buffer, datBytes.byteOffset, datBytes.byteLength);
    for (let ch = 0; ch < decoded.header.numSignals; ch += 1) {
      const spec = decoded.header.signals[ch];
      const leadName = spec.mappedLeadName;
      if (!leadName) continue;
      const decodedArr = decoded.leads[leadName];
      if (!decodedArr) continue;
      for (let s = 0; s < decodedArr.length; s += 1) {
        const rawInt16 = rawView.getInt16((s * decoded.header.numSignals + ch) * 2, true);
        const expectedMv = (rawInt16 - spec.baseline) / spec.adcGain;
        const diff = Math.abs(decodedArr[s] - expectedMv);
        if (diff > maxNumericalFidelityErrorMv) {
          maxNumericalFidelityErrorMv = diff;
        }
      }
    }

    const opaqueAssetId = generateOpaqueAssetId(hrPath, sourceChecksumSha256);
    const caseCode = `ECG-P3B-${String(slot.slotIndex).padStart(3, '0')}`;
    const caseId = `cardio_ecg_pilot_${String(slot.slotIndex).padStart(3, '0')}`;
    const importedAtIso = new Date().toISOString();

    const waveformFingerprint = await computeWaveformFingerprint({
      samplingFrequencyHz: decoded.samplingFrequencyHz,
      leadNames: decoded.leadNames,
      leads: decoded.leads,
    });

    // Preliminary QC run before building final checksummed opaque asset
    const initialQc = validateAuthenticEcgWaveform({
      datasetId: 'ptb-xl',
      samplingFrequencyHz: decoded.samplingFrequencyHz,
      durationSec: decoded.durationSec,
      voltageUnits: decoded.voltageUnits,
      leadNames: decoded.leadNames,
      leads: decoded.leads,
      sourceChecksumSha256,
      convertedChecksumSha256: '0'.repeat(64),
      waveformFingerprint,
      wfdbChecksumMismatches: decoded.checksumMismatches,
      wfdbInitialValueMismatches: decoded.initialValueMismatches,
      existingCatalogIndex: existingIndex,
    });

    const opaqueAsset = await buildOpaqueWaveformAssetV1({
      assetId: opaqueAssetId,
      recordingCode: caseCode,
      datasetId: 'ptb-xl',
      datasetVersion: dataset.version,
      samplingFrequencyHz: decoded.samplingFrequencyHz,
      durationSec: decoded.durationSec,
      simultaneousAcquisition: decoded.simultaneousAcquisition,
      leadConfiguration: decoded.leadConfiguration,
      leadNames: decoded.leadNames,
      originalLeadLabels: decoded.originalLeadLabels,
      leads: decoded.leads,
      signalQuality: initialQc.signalQuality,
      importedAtIso,
    });

    // Final QC run with real convertedChecksumSha256
    const finalQc = validateAuthenticEcgWaveform({
      datasetId: 'ptb-xl',
      samplingFrequencyHz: opaqueAsset.samplingFrequencyHz,
      durationSec: opaqueAsset.durationSec,
      voltageUnits: opaqueAsset.voltageUnits,
      leadNames: opaqueAsset.leadNames,
      leads: opaqueAsset.leads,
      sourceChecksumSha256,
      convertedChecksumSha256: opaqueAsset.convertedChecksumSha256,
      waveformFingerprint,
      wfdbChecksumMismatches: decoded.checksumMismatches,
      wfdbInitialValueMismatches: decoded.initialValueMismatches,
      existingCatalogIndex: existingIndex,
    });

    if (!finalQc.passed) {
      throw new Error(
        `Pilot record ${hrPath} failed technical QC: ${finalQc.issues
          .filter((i) => i.severity === 'error')
          .map((i) => i.message)
          .join('; ')}`
      );
    }

    // Write compressed opaque waveform asset to private server storage
    const serializedJson = JSON.stringify(opaqueAsset);
    const uncompressedBytes = Buffer.byteLength(serializedJson, 'utf8');
    const compressedBuffer = zlib.gzipSync(Buffer.from(serializedJson, 'utf8'), { level: 9 });
    const compressedBytes = compressedBuffer.byteLength;

    fs.writeFileSync(path.join(ASSETS_DIR, `${opaqueAssetId}.json.gz`), compressedBuffer);
    totalUncompressedAssetBytes += uncompressedBytes;
    totalCompressedAssetBytes += compressedBytes;

    existingIndex.push({
      assetId: opaqueAssetId,
      sourceChecksumSha256,
      waveformFingerprint,
    });

    // Build protected specialist clinical labels strictly from verified PTB-XL metadata
    const originalDiagnosticStatements: string[] = [];
    const diagnosticSuperclasses = new Set<string>();
    const rhythmAnnotations: string[] = [];

    for (const [code, conf] of Object.entries(scpCodes)) {
      const info = scpMap.get(code);
      const desc = info ? info.description : code;
      originalDiagnosticStatements.push(`${code} (${conf}%): ${desc}`);
      if (info?.diagnosticClass) diagnosticSuperclasses.add(info.diagnosticClass);
      if (info?.rhythm) rhythmAnnotations.push(`${code}: ${desc}`);
    }

    const qualityNotes: string[] = [];
    if (row.baseline_drift) qualityNotes.push(`baseline_drift: ${row.baseline_drift}`);
    if (row.static_noise) qualityNotes.push(`static_noise: ${row.static_noise}`);
    if (row.burst_noise) qualityNotes.push(`burst_noise: ${row.burst_noise}`);
    if (row.electrodes_problems) qualityNotes.push(`electrodes_problems: ${row.electrodes_problems}`);
    if (row.extra_beats) qualityNotes.push(`extra_beats: ${row.extra_beats}`);
    if (qualityNotes.length === 0) qualityNotes.push('No PTB-XL artefact flags recorded');

    const ageNum = row.age ? Number.parseFloat(row.age) : null;
    const sexLabel: 'Male' | 'Female' | 'Unknown' =
      row.sex === '0' ? 'Male' : row.sex === '1' ? 'Female' : 'Unknown';

    const record: EcgAdminCatalogRecord = {
      caseId,
      caseCode,
      opaqueAssetId,
      waveformAssetRef: `/api/cardiology/ecg-assets/${opaqueAssetId}`,
      datasetId: 'ptb-xl',
      datasetName: dataset.officialName,
      datasetVersion: dataset.version,
      originalRecordId: `ecg_id=${row.ecg_id} (${hrPath})`,
      sourceFiles: [`${hrPath}.hea`, `${hrPath}.dat`],
      sourceChecksumSha256,
      convertedChecksumSha256: opaqueAsset.convertedChecksumSha256,
      waveformFingerprint,
      samplingFrequencyHz: opaqueAsset.samplingFrequencyHz,
      durationSec: opaqueAsset.durationSec,
      voltageUnits: 'mV',
      simultaneousAcquisition: opaqueAsset.simultaneousAcquisition,
      leadConfiguration: opaqueAsset.leadConfiguration,
      leadNames: opaqueAsset.leadNames,
      ...(opaqueAsset.originalLeadLabels ? { originalLeadLabels: opaqueAsset.originalLeadLabels } : {}),
      compressedAssetBytes: compressedBytes,
      uncompressedAssetBytes: uncompressedBytes,
      pilotCategory: slot.pilotCategory,
      category: slot.cardiologyTopic,
      rhythmTag: slot.rhythmTag,
      difficulty: slot.difficulty,
      protectedClinicalLabels: {
        originalDiagnosticCodes: scpCodes,
        originalDiagnosticStatements,
        diagnosticSuperclasses: Array.from(diagnosticSuperclasses),
        diagnosticConfidenceSummary: Object.entries(scpCodes)
          .map(([k, v]) => `${k}:${v}%`)
          .join(', '),
        rhythmAnnotations:
          rhythmAnnotations.length > 0 ? rhythmAnnotations : ['No explicit rhythm-flag SCP tag'],
        recordingQualityNotes: qualityNotes,
        validatedByHuman: row.validated_by_human.toLowerCase() === 'true',
        sourceDemographics: {
          ageYears: Number.isFinite(ageNum) ? ageNum : null,
          sex: sexLabel,
          recordingDevice: row.device || undefined,
          recordingSite: row.site ? Number.parseInt(row.site, 10) : null,
          heartAxis: row.heart_axis || null,
        },
      },
      qcReport: finalQc,
      provenance: {
        originalSource: dataset.sourceUrl,
        doi: dataset.doi,
        licence: dataset.licenceName,
        licenceUrl: dataset.licenceUrl,
        attribution: dataset.attributionText,
        deIdentificationStatus: 'Verified De-Identified',
        specialistValidationStatus: 'Pending Specialist Validation',
      },
      workflowStatus: 'Technical Validation',
      published: false,
      version: 1,
      approvalHistory: [
        {
          action: 'imported',
          fromStatus: 'Imported',
          toStatus: 'Imported',
          actorEmail: 'bangled1995@gmail.com',
          actorUid: 'phase3b_pilot_importer',
          timestampIso: importedAtIso,
          notes: `Imported authentic 12-lead 500 Hz WFDB Format 16 recording from PTB-XL v1.0.3 (${hrPath}).`,
        },
        {
          action: 'technical_validated',
          fromStatus: 'Imported',
          toStatus: 'Technical Validation',
          actorEmail: 'bangled1995@gmail.com',
          actorUid: 'phase3b_pilot_importer',
          timestampIso: importedAtIso,
          notes: `Automated technical QC passed (0 errors, ${finalQc.warningCount} warning(s)). Held unpublished pending specialist cardiology review.`,
        },
      ],
      importedBy: 'bangled1995@gmail.com',
      importedAtIso,
      updatedAtIso: importedAtIso,
    };

    catalogRecords.push(record);
    console.log(
      `   [${String(slot.slotIndex).padStart(2, '0')}/20] ${caseCode} -> ${opaqueAssetId} | ${slot.pilotCategory} | PTB-XL ecg_id=${row.ecg_id} | SCP={${Object.entries(
        scpCodes
      )
        .map(([k, v]) => `${k}:${v}`)
        .join(', ')}} | ${(compressedBytes / 1024).toFixed(1)} KB gz`
    );
  }

  const importHistoryEntry: EcgImportHistoryEntry = {
    importId: `imp_ptbxl_pilot_${Date.now()}`,
    timestampIso: new Date().toISOString(),
    actorEmail: 'bangled1995@gmail.com',
    actorUid: 'phase3b_pilot_importer',
    datasetId: 'ptb-xl',
    sourceType: 'physionet_ptbxl_pilot',
    requestedCount: PILOT_20_SLOTS.length,
    importedCount: catalogRecords.length,
    rejectedCount: 0,
    duplicateCount: 0,
    importedCaseIds: catalogRecords.map((c) => c.caseId),
    errors: [],
    notes:
      'Controlled Phase 3B pilot import of 20 authentic human-validated 12-lead 500 Hz clinical ECG recordings from PTB-XL v1.0.3 (CC-BY 4.0). All records held unpublished awaiting specialist cardiology review.',
  };

  const catalogPayload = {
    schemaVersion: '1.0',
    updatedAtIso: new Date().toISOString(),
    databaseIsolationTarget: 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
    pilotSummary: {
      totalImported: catalogRecords.length,
      publishedCount: 0,
      unpublishedCount: catalogRecords.length,
      totalRawDownloadedBytes,
      totalUncompressedAssetBytes,
      totalCompressedAssetBytes,
      maxNumericalFidelityErrorMv,
    },
    cases: catalogRecords,
    importHistory: [importHistoryEntry],
  };

  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalogPayload, null, 2), 'utf8');

  // Clean up temporary /tmp/ptbxl_pilot folder so no bulk CSVs remain
  fs.rmSync(TMP_DIR, { recursive: true, force: true });

  console.log('\n=== PHASE 3B PILOT IMPORT SUMMARY ===');
  console.log(`Imported authentic PTB-XL v1.0.3 ECGs: ${catalogRecords.length}`);
  console.log(`Published count: 0 (all held unpublished for specialist review)`);
  console.log(`Raw WFDB downloaded (20 .hea + 20 .dat): ${(totalRawDownloadedBytes / 1024).toFixed(1)} KB`);
  console.log(
    `Converted opaque assets (uncompressed JSON): ${(totalUncompressedAssetBytes / (1024 * 1024)).toFixed(2)} MB`
  );
  console.log(
    `Stored opaque assets (gzip level 9): ${(totalCompressedAssetBytes / (1024 * 1024)).toFixed(2)} MB (avg ${(
      totalCompressedAssetBytes /
      catalogRecords.length /
      1024
    ).toFixed(1)} KB/ECG)`
  );
  console.log(`Max numerical fidelity error across 1,200,000 samples: ${maxNumericalFidelityErrorMv.toExponential(3)} mV`);
  console.log(`Temporary directory ${TMP_DIR} removed cleanly.`);
}

run().catch((err) => {
  console.error('PTB-XL pilot import failed:', err);
  process.exit(1);
});
