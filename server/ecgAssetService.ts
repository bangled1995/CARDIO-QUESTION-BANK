import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import {
  APPROVED_ECG_REMOTE_HOSTS,
  ECG_DATASET_REGISTRY,
  getVerifiedDatasetEntry,
} from '../src/data/ecgDatasetRegistry.ts';
import type {
  CardiologyApprovalHistoryEntry,
  CardiologyContentWorkflowStatus,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from '../src/types/cardiology.ts';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_TOPICS,
} from '../src/types/cardiology.ts';
import {
  ECG_PILOT_CATEGORIES,
  type EcgAdminCatalogRecord,
  type EcgImportHistoryEntry,
  type EcgLearnerCaseSummary,
  type EcgPilotCategory,
  type EcgWaveformAssetV1,
} from '../src/types/ecg.ts';
import {
  buildOpaqueWaveformAssetV1,
  computeSha256Hex,
  computeWaveformFingerprint,
  decodeWfdbRecord,
  parseJsonWaveformImport,
} from '../src/utils/ecgWfdbImporter.ts';
import { validateAuthenticEcgWaveform } from '../src/utils/ecgWaveformQc.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';

const DATA_DIR = path.resolve(process.cwd(), 'server/data');
const ASSETS_DIR = path.resolve(DATA_DIR, 'ecg-assets');
const CATALOG_PATH = path.resolve(DATA_DIR, 'ecg-pilot-catalog.json');

const OPAQUE_ASSET_ID_REGEX = /^[a-zA-Z0-9_-]{4,64}$/;
const MAX_UPLOAD_DECODED_BYTES = 5 * 1024 * 1024; // 5 MB per uploaded file
const MAX_REMOTE_BATCH_SIZE = 20;

interface EcgCatalogFile {
  schemaVersion: string;
  updatedAtIso: string;
  databaseIsolationTarget: string;
  pilotSummary: {
    totalImported: number;
    publishedCount: number;
    unpublishedCount: number;
    totalRawDownloadedBytes: number;
    totalUncompressedAssetBytes: number;
    totalCompressedAssetBytes: number;
    maxNumericalFidelityErrorMv: number;
  };
  cases: EcgAdminCatalogRecord[];
  importHistory: EcgImportHistoryEntry[];
}

function createServiceError(message: string, statusCode: number): Error & { statusCode: number } {
  const err = new Error(message) as Error & { statusCode: number };
  err.statusCode = statusCode;
  return err;
}

function ensureStorageDirs(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(ASSETS_DIR)) fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

function loadCatalog(): EcgCatalogFile {
  ensureStorageDirs();
  if (!fs.existsSync(CATALOG_PATH)) {
    return {
      schemaVersion: '1.0',
      updatedAtIso: new Date().toISOString(),
      databaseIsolationTarget: 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
      pilotSummary: {
        totalImported: 0,
        publishedCount: 0,
        unpublishedCount: 0,
        totalRawDownloadedBytes: 0,
        totalUncompressedAssetBytes: 0,
        totalCompressedAssetBytes: 0,
        maxNumericalFidelityErrorMv: 0,
      },
      cases: [],
      importHistory: [],
    };
  }
  const raw = fs.readFileSync(CATALOG_PATH, 'utf8');
  const parsed = JSON.parse(raw) as EcgCatalogFile;
  parsed.cases = (parsed.cases || []).map((c) => {
    const isRepoPilot = c.caseId.startsWith('cardio_ecg_pilot_');
    const derivedLinkedIds = ECG_PILOT_QUESTION_DRAFTS.filter(
      (q) => q.linkedEcgCaseId === c.caseId
    ).map((q) => q.id);
    return {
      ...c,
      storagePersistence:
        c.storagePersistence || (isRepoPilot ? 'repository_immutable' : 'ephemeral_runtime_disk'),
      linkedQuestionIds:
        c.linkedQuestionIds && c.linkedQuestionIds.length > 0
          ? c.linkedQuestionIds
          : derivedLinkedIds,
    };
  });
  return parsed;
}

function saveCatalog(catalog: EcgCatalogFile): void {
  ensureStorageDirs();
  catalog.updatedAtIso = new Date().toISOString();
  catalog.pilotSummary.totalImported = catalog.cases.length;
  catalog.pilotSummary.publishedCount = catalog.cases.filter(
    (c) => c.published && c.workflowStatus === 'Published'
  ).length;
  catalog.pilotSummary.unpublishedCount =
    catalog.cases.length - catalog.pilotSummary.publishedCount;
  catalog.pilotSummary.totalCompressedAssetBytes = catalog.cases.reduce(
    (sum, c) => sum + (c.compressedAssetBytes || 0),
    0
  );
  catalog.pilotSummary.totalUncompressedAssetBytes = catalog.cases.reduce(
    (sum, c) => sum + (c.uncompressedAssetBytes || 0),
    0
  );
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2), 'utf8');
}

function resolveConfinedAssetPath(assetId: string): string {
  if (!OPAQUE_ASSET_ID_REGEX.test(assetId)) {
    throw createServiceError('Invalid ECG waveform asset identifier format.', 400);
  }
  const candidate = path.resolve(ASSETS_DIR, `${assetId}.json.gz`);
  const rel = path.relative(ASSETS_DIR, candidate);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    throw createServiceError('Asset path escapes confined ECG storage directory.', 400);
  }
  return candidate;
}

/**
 * Project a protected admin catalog record into a strictly sanitized learner-safe object.
 * Guarantees ZERO originalRecordId, ZERO SCP diagnostic codes, ZERO diagnostic titles, and ZERO answers.
 */
export function toLearnerSafeCaseSummary(
  record: EcgAdminCatalogRecord,
  isAdminPreviewOnly = false
): EcgLearnerCaseSummary {
  return {
    caseId: record.caseId,
    caseCode: record.caseCode,
    opaqueAssetId: record.opaqueAssetId,
    waveformAssetRef: record.waveformAssetRef,
    datasetId: record.datasetId,
    datasetName: record.datasetName,
    datasetVersion: record.datasetVersion,
    category: record.category,
    rhythmFilterTag: record.published ? record.rhythmTag : 'Pending Specialist Classification',
    difficulty: record.difficulty,
    leadConfiguration: record.leadConfiguration,
    leadNames: record.leadNames,
    samplingFrequencyHz: record.samplingFrequencyHz,
    durationSec: record.durationSec,
    voltageUnits: record.voltageUnits,
    linkedQuestionId: record.linkedQuestionId,
    provenance: {
      originalSource: record.provenance.originalSource,
      doi: record.provenance.doi,
      licence: record.provenance.licence,
      licenceUrl: record.provenance.licenceUrl,
      attribution: record.provenance.attribution,
      deIdentificationStatus: record.provenance.deIdentificationStatus,
      specialistValidationStatus: record.provenance.specialistValidationStatus,
    },
    workflowStatus: record.workflowStatus,
    published: record.published,
    ...(isAdminPreviewOnly ? { isAdminPreviewOnly: true } : {}),
  };
}

export function getEcgDatasetRegistryPayload() {
  const catalog = loadCatalog();
  return {
    datasets: ECG_DATASET_REGISTRY,
    pilotSummary: {
      totalImported: catalog.cases.length,
      publishedCount: catalog.cases.filter((c) => c.published && c.workflowStatus === 'Published')
        .length,
      unpublishedCount: catalog.cases.filter(
        (c) => !(c.published && c.workflowStatus === 'Published')
      ).length,
      totalCompressedAssetBytes: catalog.pilotSummary.totalCompressedAssetBytes,
      totalUncompressedAssetBytes: catalog.pilotSummary.totalUncompressedAssetBytes,
      updatedAtIso: catalog.updatedAtIso,
    },
  };
}

export function getLearnerEcgCaseLibrary(options: {
  isAdmin: boolean;
  includeUnpublished: boolean;
}): {
  cases: EcgLearnerCaseSummary[];
  publishedCount: number;
  unpublishedPilotCount: number;
} {
  const catalog = loadCatalog();
  const published = catalog.cases.filter((c) => c.published && c.workflowStatus === 'Published');
  const unpublishedCount = catalog.cases.length - published.length;

  if (options.isAdmin && options.includeUnpublished) {
    return {
      cases: catalog.cases.map((c) => toLearnerSafeCaseSummary(c, !c.published)),
      publishedCount: published.length,
      unpublishedPilotCount: unpublishedCount,
    };
  }

  return {
    cases: published.map((c) => toLearnerSafeCaseSummary(c, false)),
    publishedCount: published.length,
    unpublishedPilotCount: unpublishedCount,
  };
}

export function getOpaqueEcgWaveformAsset(
  assetId: string,
  options: { isAdmin: boolean }
): EcgWaveformAssetV1 {
  const assetPath = resolveConfinedAssetPath(assetId);
  const catalog = loadCatalog();
  const record = catalog.cases.find((c) => c.opaqueAssetId === assetId);

  if (!record) {
    throw createServiceError('Requested ECG waveform asset does not exist.', 404);
  }

  const isPublished = record.published === true && record.workflowStatus === 'Published';
  if (!isPublished && !options.isAdmin) {
    throw createServiceError(
      'Access denied: this clinical ECG recording is unpublished and restricted to authorized specialist reviewers.',
      403
    );
  }

  if (!fs.existsSync(assetPath)) {
    throw createServiceError('ECG waveform asset file missing from private storage.', 404);
  }

  const compressed = fs.readFileSync(assetPath);
  const jsonText = zlib.gunzipSync(compressed).toString('utf8');
  const parsed = JSON.parse(jsonText) as EcgWaveformAssetV1;

  // Defensive allowlist serialization: guarantee zero protected diagnostic fields leak on wire
  return {
    schemaVersion: '1.0',
    assetId: parsed.assetId,
    recordingCode: parsed.recordingCode,
    datasetId: parsed.datasetId,
    datasetVersion: parsed.datasetVersion,
    samplingFrequencyHz: parsed.samplingFrequencyHz,
    durationSec: parsed.durationSec,
    voltageUnits: 'mV',
    simultaneousAcquisition: parsed.simultaneousAcquisition !== false,
    leadConfiguration: parsed.leadConfiguration,
    leadNames: parsed.leadNames,
    ...(parsed.originalLeadLabels ? { originalLeadLabels: parsed.originalLeadLabels } : {}),
    leads: parsed.leads,
    signalQuality: parsed.signalQuality,
    importedAtIso: parsed.importedAtIso,
    convertedChecksumSha256: parsed.convertedChecksumSha256,
  };
}

export function getAdminEcgCatalogPayload() {
  const catalog = loadCatalog();
  return {
    datasets: ECG_DATASET_REGISTRY,
    pilotSummary: catalog.pilotSummary,
    cases: catalog.cases,
    importHistory: catalog.importHistory,
    updatedAtIso: catalog.updatedAtIso,
  };
}

function generateOpaqueId(seed: string): string {
  const digest = crypto
    .createHash('sha256')
    .update(`cardio_ecg_asset_v1:${seed}:${Date.now()}`)
    .digest('hex')
    .slice(0, 12);
  return `ecg_a${digest}`;
}

function assertApprovedPhysioNetUrl(rawUrl: string): URL {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw createServiceError('Invalid remote ECG URL.', 400);
  }
  if (parsed.protocol !== 'https:') {
    throw createServiceError('Remote ECG fetches must use HTTPS only.', 400);
  }
  if (!APPROVED_ECG_REMOTE_HOSTS.has(parsed.hostname.toLowerCase())) {
    throw createServiceError(
      `Host "${parsed.hostname}" is not in the approved PhysioNet ECG dataset host allowlist.`,
      403
    );
  }
  return parsed;
}

async function fetchApprovedPhysioNetBytes(url: string): Promise<Uint8Array> {
  assertApprovedPhysioNetUrl(url);
  const res = await fetch(url, {
    redirect: 'manual',
    headers: { 'User-Agent': 'CardiologyMasterclass-AdminImporter/1.0' },
  });

  if (res.status >= 300 && res.status < 400) {
    const location = res.headers.get('location');
    if (!location) throw createServiceError('Redirect missing location header.', 502);
    const redirectedUrl = new URL(location, url).toString();
    assertApprovedPhysioNetUrl(redirectedUrl);
    const redirectedRes = await fetch(redirectedUrl, {
      redirect: 'error',
      headers: { 'User-Agent': 'CardiologyMasterclass-AdminImporter/1.0' },
    });
    if (!redirectedRes.ok) {
      throw createServiceError(
        `PhysioNet returned HTTP ${redirectedRes.status} for approved ECG recording.`,
        502
      );
    }
    const ab = await redirectedRes.arrayBuffer();
    if (ab.byteLength > MAX_UPLOAD_DECODED_BYTES) {
      throw createServiceError('Remote ECG file exceeds the 5 MB safety limit.', 413);
    }
    return new Uint8Array(ab);
  }

  if (!res.ok) {
    throw createServiceError(`PhysioNet returned HTTP ${res.status} for requested ECG file.`, 502);
  }
  const ab = await res.arrayBuffer();
  if (ab.byteLength > MAX_UPLOAD_DECODED_BYTES) {
    throw createServiceError('Remote ECG file exceeds the 5 MB safety limit.', 413);
  }
  return new Uint8Array(ab);
}

export interface AdminUploadEcgRequest {
  datasetId: string;
  originalRecordId: string;
  pilotCategory?: EcgPilotCategory;
  category?: CardiologyTopic;
  rhythmTag?: string;
  difficulty?: CardiologyQuestionDifficulty;
  format: 'wfdb' | 'json';
  headerText?: string;
  datBase64?: string;
  jsonText?: string;
  sourceFileNames?: string[];
  originalDiagnosticCodes?: Record<string, number>;
  originalDiagnosticStatements?: string[];
}

export async function importAdminUploadedEcg(params: {
  request: AdminUploadEcgRequest;
  actorEmail: string;
  actorUid: string;
}): Promise<{
  record: EcgAdminCatalogRecord;
  historyEntry: EcgImportHistoryEntry;
}> {
  const { request, actorEmail, actorUid } = params;
  const dataset = getVerifiedDatasetEntry(request.datasetId);
  if (!dataset || dataset.verificationStatus !== 'Verified') {
    throw createServiceError(
      `Dataset "${request.datasetId}" is not verified for import in the ECG Dataset Registry.`,
      400
    );
  }

  const catalog = loadCatalog();
  const existingIndex = catalog.cases.map((c) => ({
    assetId: c.opaqueAssetId,
    sourceChecksumSha256: c.sourceChecksumSha256,
    waveformFingerprint: c.waveformFingerprint,
  }));

  let samplingFrequencyHz = 0;
  let durationSec = 0;
  let simultaneousAcquisition = true;
  let leadConfiguration: '12-lead' | 'limited-lead' = '12-lead';
  let leadNames: EcgAdminCatalogRecord['leadNames'] = [];
  let originalLeadLabels: EcgAdminCatalogRecord['originalLeadLabels'] = {};
  let leads: EcgWaveformAssetV1['leads'] = {};
  let sourceChecksumSha256 = '';
  let wfdbChecksumMismatches: string[] = [];
  let wfdbInitialValueMismatches: string[] = [];

  if (request.format === 'wfdb') {
    if (!request.headerText || !request.datBase64) {
      throw createServiceError('WFDB upload requires both .hea header text and .dat binary payload.', 400);
    }
    const datBuf = Buffer.from(request.datBase64, 'base64');
    if (datBuf.byteLength === 0 || datBuf.byteLength > MAX_UPLOAD_DECODED_BYTES) {
      throw createServiceError('WFDB .dat payload must be between 1 byte and 5 MB.', 400);
    }
    const heaBytes = new TextEncoder().encode(request.headerText);
    const combined = new Uint8Array(heaBytes.byteLength + datBuf.byteLength);
    combined.set(heaBytes, 0);
    combined.set(datBuf, heaBytes.byteLength);
    sourceChecksumSha256 = await computeSha256Hex(combined);

    const decoded = decodeWfdbRecord({
      headerText: request.headerText,
      datBytes: new Uint8Array(datBuf.buffer, datBuf.byteOffset, datBuf.byteLength),
    });
    samplingFrequencyHz = decoded.samplingFrequencyHz;
    durationSec = decoded.durationSec;
    simultaneousAcquisition = decoded.simultaneousAcquisition;
    leadConfiguration = decoded.leadConfiguration;
    leadNames = decoded.leadNames;
    originalLeadLabels = decoded.originalLeadLabels;
    leads = decoded.leads;
    wfdbChecksumMismatches = decoded.checksumMismatches;
    wfdbInitialValueMismatches = decoded.initialValueMismatches;
  } else if (request.format === 'json') {
    if (!request.jsonText || request.jsonText.length > MAX_UPLOAD_DECODED_BYTES) {
      throw createServiceError('JSON waveform upload must be non-empty and under 5 MB.', 400);
    }
    sourceChecksumSha256 = await computeSha256Hex(request.jsonText);
    const parsed = parseJsonWaveformImport(request.jsonText);
    samplingFrequencyHz = parsed.samplingFrequencyHz;
    durationSec = parsed.durationSec;
    simultaneousAcquisition = parsed.simultaneousAcquisition;
    leadConfiguration = parsed.leadConfiguration;
    leadNames = parsed.leadNames;
    originalLeadLabels = parsed.originalLeadLabels;
    leads = parsed.leads;
  } else {
    throw createServiceError('Unsupported upload format. Use "wfdb" or "json".', 400);
  }

  const waveformFingerprint = await computeWaveformFingerprint({
    samplingFrequencyHz,
    leadNames,
    leads,
  });

  const nextNum = catalog.cases.length + 1;
  const caseId = `cardio_ecg_${String(nextNum).padStart(3, '0')}_${Date.now().toString(36)}`;
  const caseCode = `ECG-IMP-${String(nextNum).padStart(3, '0')}`;
  const opaqueAssetId = generateOpaqueId(`${request.datasetId}:${request.originalRecordId}:${sourceChecksumSha256}`);
  const importedAtIso = new Date().toISOString();

  const preliminaryQc = validateAuthenticEcgWaveform({
    datasetId: request.datasetId,
    samplingFrequencyHz,
    durationSec,
    voltageUnits: 'mV',
    leadNames,
    leads,
    sourceChecksumSha256,
    convertedChecksumSha256: '0'.repeat(64),
    waveformFingerprint,
    wfdbChecksumMismatches,
    wfdbInitialValueMismatches,
    existingCatalogIndex: existingIndex,
    allowLimitedLead: leadConfiguration === 'limited-lead',
  });

  if (preliminaryQc.duplicateDetected) {
    throw createServiceError(
      `Duplicate ECG waveform rejected (matches existing asset ${preliminaryQc.duplicateOfAssetId}).`,
      409
    );
  }

  const opaqueAsset = await buildOpaqueWaveformAssetV1({
    assetId: opaqueAssetId,
    recordingCode: caseCode,
    datasetId: dataset.datasetId,
    datasetVersion: dataset.version,
    samplingFrequencyHz,
    durationSec,
    simultaneousAcquisition,
    leadConfiguration,
    leadNames,
    originalLeadLabels,
    leads,
    signalQuality: preliminaryQc.signalQuality,
    importedAtIso,
  });

  const finalQc = validateAuthenticEcgWaveform({
    datasetId: request.datasetId,
    samplingFrequencyHz: opaqueAsset.samplingFrequencyHz,
    durationSec: opaqueAsset.durationSec,
    voltageUnits: 'mV',
    leadNames: opaqueAsset.leadNames,
    leads: opaqueAsset.leads,
    sourceChecksumSha256,
    convertedChecksumSha256: opaqueAsset.convertedChecksumSha256,
    waveformFingerprint,
    wfdbChecksumMismatches,
    wfdbInitialValueMismatches,
    existingCatalogIndex: existingIndex,
    allowLimitedLead: leadConfiguration === 'limited-lead',
  });

  if (!finalQc.passed) {
    const errSummary = finalQc.issues
      .filter((i) => i.severity === 'error')
      .map((i) => i.message)
      .join(' | ');
    throw createServiceError(`ECG waveform failed technical quality control: ${errSummary}`, 422);
  }

  const serialized = JSON.stringify(opaqueAsset);
  const uncompressedBytes = Buffer.byteLength(serialized, 'utf8');
  const compressed = zlib.gzipSync(Buffer.from(serialized, 'utf8'), { level: 9 });
  fs.writeFileSync(resolveConfinedAssetPath(opaqueAssetId), compressed);

  const safeTopic: CardiologyTopic = CARDIOLOGY_TOPICS.includes(request.category as CardiologyTopic)
    ? (request.category as CardiologyTopic)
    : 'Arrhythmias';
  const safeDifficulty: CardiologyQuestionDifficulty = CARDIOLOGY_DIFFICULTIES.includes(
    request.difficulty as CardiologyQuestionDifficulty
  )
    ? (request.difficulty as CardiologyQuestionDifficulty)
    : 'Advanced';
  const safePilotCat: EcgPilotCategory = ECG_PILOT_CATEGORIES.includes(
    request.pilotCategory as EcgPilotCategory
  )
    ? (request.pilotCategory as EcgPilotCategory)
    : 'Other / Uncategorised';

  const record: EcgAdminCatalogRecord = {
    caseId,
    caseCode,
    opaqueAssetId,
    waveformAssetRef: `/api/cardiology/ecg-assets/${opaqueAssetId}`,
    datasetId: dataset.datasetId,
    datasetName: dataset.officialName,
    datasetVersion: dataset.version,
    originalRecordId: (request.originalRecordId || 'uploaded_record').slice(0, 128),
    sourceFiles: request.sourceFileNames?.slice(0, 6) || [`${request.originalRecordId}.${request.format}`],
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
    compressedAssetBytes: compressed.byteLength,
    uncompressedAssetBytes: uncompressedBytes,
    pilotCategory: safePilotCat,
    category: safeTopic,
    rhythmTag: (request.rhythmTag || 'Unclassified rhythm (pending specialist review)').slice(0, 120),
    difficulty: safeDifficulty,
    storagePersistence: 'ephemeral_runtime_disk',
    linkedQuestionIds: [],
    protectedClinicalLabels: {
      originalDiagnosticCodes: request.originalDiagnosticCodes || {},
      originalDiagnosticStatements: request.originalDiagnosticStatements || [
        'Admin-uploaded authentic waveform; specialist diagnostic annotation pending.',
      ],
      diagnosticSuperclasses: [],
      diagnosticConfidenceSummary: 'Admin uploaded file',
      rhythmAnnotations: [],
      recordingQualityNotes:
        finalQc.signalQuality.artefactWarnings.length > 0
          ? finalQc.signalQuality.artefactWarnings
          : ['Technical QC passed with no critical artefact flags.'],
      validatedByHuman: false,
      sourceDemographics: {},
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
        actorEmail,
        actorUid,
        timestampIso: importedAtIso,
        notes: `Imported via Admin Portal (${request.format.toUpperCase()}) from verified dataset ${dataset.datasetId}.`,
      },
      {
        action: 'technical_validated',
        fromStatus: 'Imported',
        toStatus: 'Technical Validation',
        actorEmail,
        actorUid,
        timestampIso: importedAtIso,
        notes: 'Technical QC passed. Held unpublished pending specialist cardiology review.',
      },
    ],
    importedBy: actorEmail,
    importedAtIso,
    updatedAtIso: importedAtIso,
  };

  const historyEntry: EcgImportHistoryEntry = {
    importId: `imp_upload_${Date.now()}`,
    timestampIso: importedAtIso,
    actorEmail,
    actorUid,
    datasetId: dataset.datasetId,
    sourceType: request.format === 'json' ? 'json_upload' : 'admin_file_upload',
    requestedCount: 1,
    importedCount: 1,
    rejectedCount: 0,
    duplicateCount: 0,
    importedCaseIds: [record.caseId],
    errors: [],
    notes: `Imported ${record.caseCode} (${record.originalRecordId}) as unpublished Technical Validation record.`,
  };

  catalog.cases.unshift(record);
  catalog.importHistory.unshift(historyEntry);
  saveCatalog(catalog);

  return { record, historyEntry };
}

/**
 * Controlled Admin Batch Import from official PhysioNet PTB-XL v1.0.3 record paths
 * (default 5, max 20; strict SSRF allowlist; never auto-publishes).
 */
export async function importPtbxlRemoteBatch(params: {
  recordPaths: string[];
  category?: CardiologyTopic;
  difficulty?: CardiologyQuestionDifficulty;
  actorEmail: string;
  actorUid: string;
}): Promise<{
  imported: EcgAdminCatalogRecord[];
  errors: string[];
  historyEntry: EcgImportHistoryEntry;
}> {
  const cleanedPaths = params.recordPaths
    .map((p) => p.trim().replace(/\.(hea|dat)$/i, ''))
    .filter(Boolean);

  if (cleanedPaths.length === 0) {
    throw createServiceError('Provide at least one PTB-XL record path (e.g. records500/00000/00001_hr).', 400);
  }
  if (cleanedPaths.length > MAX_REMOTE_BATCH_SIZE) {
    throw createServiceError(
      `Batch import size is capped at ${MAX_REMOTE_BATCH_SIZE} recordings per request (default 5).`,
      400
    );
  }

  const recordPathRegex = /^records(100|500)\/\d{5}\/\d{5}_(lr|hr)$/;
  const imported: EcgAdminCatalogRecord[] = [];
  const errors: string[] = [];
  let duplicateCount = 0;

  for (const recPath of cleanedPaths) {
    if (!recordPathRegex.test(recPath)) {
      errors.push(
        `Rejected "${recPath}": expected strict PTB-XL path format records500/00000/00001_hr or records100/00000/00001_lr.`
      );
      continue;
    }

    try {
      const heaUrl = `https://physionet.org/files/ptb-xl/1.0.3/${recPath}.hea`;
      const datUrl = `https://physionet.org/files/ptb-xl/1.0.3/${recPath}.dat`;
      const [heaBytes, datBytes] = await Promise.all([
        fetchApprovedPhysioNetBytes(heaUrl),
        fetchApprovedPhysioNetBytes(datUrl),
      ]);

      const { record } = await importAdminUploadedEcg({
        request: {
          datasetId: 'ptb-xl',
          originalRecordId: recPath,
          category: params.category,
          difficulty: params.difficulty,
          format: 'wfdb',
          headerText: new TextDecoder().decode(heaBytes),
          datBase64: Buffer.from(datBytes).toString('base64'),
          sourceFileNames: [`${recPath}.hea`, `${recPath}.dat`],
        },
        actorEmail: params.actorEmail,
        actorUid: params.actorUid,
      });
      imported.push(record);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes('duplicate')) duplicateCount += 1;
      errors.push(`${recPath}: ${msg}`);
    }
  }

  const catalog = loadCatalog();
  const historyEntry: EcgImportHistoryEntry = {
    importId: `imp_batch_${Date.now()}`,
    timestampIso: new Date().toISOString(),
    actorEmail: params.actorEmail,
    actorUid: params.actorUid,
    datasetId: 'ptb-xl',
    sourceType: 'admin_physionet_fetch',
    requestedCount: cleanedPaths.length,
    importedCount: imported.length,
    rejectedCount: errors.length - duplicateCount,
    duplicateCount,
    importedCaseIds: imported.map((r) => r.caseId),
    errors,
    notes: `Controlled PhysioNet PTB-XL batch fetch (${imported.length}/${cleanedPaths.length} imported, unpublished).`,
  };
  catalog.importHistory.unshift(historyEntry);
  saveCatalog(catalog);

  return { imported, errors, historyEntry };
}

export type AdminEcgWorkflowAction =
  | 'update_metadata'
  | 'advance_technical_validation'
  | 'submit_specialist_review'
  | 'approve'
  | 'publish'
  | 'unpublish'
  | 'return_for_revision'
  | 'reject';

export function updateAdminEcgCaseRecord(params: {
  caseId: string;
  action: AdminEcgWorkflowAction;
  actorEmail: string;
  actorUid: string;
  patch?: {
    category?: CardiologyTopic;
    pilotCategory?: EcgPilotCategory;
    rhythmTag?: string;
    difficulty?: CardiologyQuestionDifficulty;
    linkedQuestionId?: string;
    reviewNotes?: string;
  };
}): EcgAdminCatalogRecord {
  const catalog = loadCatalog();
  const idx = catalog.cases.findIndex((c) => c.caseId === params.caseId);
  if (idx === -1) {
    throw createServiceError(`ECG case "${params.caseId}" not found.`, 404);
  }

  const current = { ...catalog.cases[idx] };
  const fromStatus = current.workflowStatus;
  let toStatus: CardiologyContentWorkflowStatus = fromStatus;
  let historyAction: CardiologyApprovalHistoryEntry['action'] = 'edited';
  const nowIso = new Date().toISOString();

  if (params.patch) {
    if (params.patch.category && CARDIOLOGY_TOPICS.includes(params.patch.category)) {
      current.category = params.patch.category;
    }
    if (params.patch.pilotCategory && ECG_PILOT_CATEGORIES.includes(params.patch.pilotCategory)) {
      current.pilotCategory = params.patch.pilotCategory;
    }
    if (typeof params.patch.rhythmTag === 'string' && params.patch.rhythmTag.trim()) {
      current.rhythmTag = params.patch.rhythmTag.trim().slice(0, 120);
    }
    if (params.patch.difficulty && CARDIOLOGY_DIFFICULTIES.includes(params.patch.difficulty)) {
      current.difficulty = params.patch.difficulty;
    }
    if (typeof params.patch.linkedQuestionId === 'string') {
      const trimmedLink = params.patch.linkedQuestionId.trim();
      current.linkedQuestionId = trimmedLink ? trimmedLink.slice(0, 128) : undefined;
    }
    if (typeof params.patch.reviewNotes === 'string') {
      current.reviewNotes = params.patch.reviewNotes.trim().slice(0, 1200);
    }
  }

  switch (params.action) {
    case 'update_metadata':
      historyAction = 'edited';
      break;
    case 'advance_technical_validation':
      if (!current.qcReport.passed) {
        throw createServiceError('Cannot pass Technical Validation while QC errors remain.', 400);
      }
      toStatus = 'Technical Validation';
      historyAction = 'technical_validated';
      current.published = false;
      break;
    case 'submit_specialist_review':
      if (!current.qcReport.passed) {
        throw createServiceError('Technical QC must pass before submitting for Specialist Review.', 400);
      }
      toStatus = 'Specialist Review';
      historyAction = 'submitted_review';
      current.published = false;
      break;
    case 'approve':
      if (!current.qcReport.passed) {
        throw createServiceError('Technical QC must pass before specialist approval.', 400);
      }
      toStatus = 'Approved';
      historyAction = 'approved';
      current.reviewedBy = params.actorEmail;
      current.provenance = {
        ...current.provenance,
        specialistValidationStatus: 'Validated',
      };
      current.published = false;
      break;
    case 'publish':
      if (fromStatus !== 'Approved' && fromStatus !== 'Published') {
        throw createServiceError(
          'Explicit specialist approval ("Approved" stage) is required before publishing a clinical ECG case to learners.',
          400
        );
      }
      if (!current.qcReport.passed) {
        throw createServiceError('Cannot publish an ECG recording that failed technical QC.', 400);
      }
      if (current.provenance.deIdentificationStatus !== 'Verified De-Identified') {
        throw createServiceError('Cannot publish an ECG recording without Verified De-Identified provenance.', 400);
      }
      toStatus = 'Published';
      historyAction = 'published';
      current.reviewedBy = params.actorEmail;
      current.provenance = {
        ...current.provenance,
        specialistValidationStatus: 'Validated',
      };
      current.published = true;
      break;
    case 'unpublish':
      toStatus = 'Approved';
      historyAction = 'unpublished';
      current.published = false;
      break;
    case 'return_for_revision':
      toStatus = 'Returned for Revision';
      historyAction = 'returned_for_revision';
      current.published = false;
      break;
    case 'reject':
      toStatus = 'Rejected';
      historyAction = 'rejected';
      current.published = false;
      break;
    default:
      throw createServiceError(`Unsupported ECG workflow action "${String(params.action)}".`, 400);
  }

  current.workflowStatus = toStatus;
  current.version = (current.version || 1) + 1;
  current.updatedAtIso = nowIso;
  current.approvalHistory = [
    ...(current.approvalHistory || []),
    {
      action: historyAction,
      fromStatus,
      toStatus,
      actorEmail: params.actorEmail,
      actorUid: params.actorUid,
      timestampIso: nowIso,
      notes: params.patch?.reviewNotes || `Action: ${params.action}`,
    },
  ].slice(-35);

  catalog.cases[idx] = current;
  saveCatalog(catalog);
  return current;
}
