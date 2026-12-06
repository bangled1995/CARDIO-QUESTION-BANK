/**
 * Phase 5B: Server-Side Protected Cardiac Magnetic Resonance (CMR) Media & Case Service
 * Enforces:
 * - Strict path confinement (path.resolve + baseDir + path.sep) for bundled pilot assets & runtime uploads
 * - Ephemeral runtime disk honesty (server/.cmr-runtime-uploads)
 * - Short-lived HMAC-SHA256 streaming tickets (120s TTL) bound to assetId + admin/public scope
 * - HTTP Range (206 Partial Content) streaming for MP4/WebM cine loops & static images
 * - HTTP 403 block on unpublished clinical media for non-admin callers
 * - Strict separation between Admin full records and answer-free Learner projections
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type {
  CardiologyCmrCaseRecord,
  CardiologyCmrLearnerCaseDoc,
  CmrAnnotation,
  CmrDiagnosticCategory,
  CmrFieldStrengthTesla,
  CmrImagingPlaneCode,
  CmrMediaAsset,
  CmrPilotMediaManifest,
  CmrReferenceContour,
  CmrReferenceMeasurement,
  CmrSequenceCode,
  CmrSupportedMimeType,
  StructuredCmrInterpretation,
} from '../src/types/cmr.ts';
import type { CardiologyContentWorkflowStatus, CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';
import { CMR_SIMULATED_CLINICAL_HISTORY_DISCLOSURE } from '../src/types/cmr.ts';
import { createEmptyStructuredCmrInterpretation } from '../src/data/cmrCurriculum.ts';
import {
  canTransitionCmrWorkflow,
  isOpaqueCmrIdentifierSafe,
  sanitizeCmrCaseForPreSubmission,
  validateCmrCaseForPublication,
} from '../src/utils/cmrGovernance.ts';

export const CMR_MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB max single upload
export const CMR_ALLOWED_MIME_TYPES = new Set<string>([
  'video/mp4',
  'video/webm',
  'image/png',
  'image/jpeg',
]);

const BUNDLED_ASSETS_DIR = path.resolve(process.cwd(), 'server', 'private-cmr-assets');
const RUNTIME_UPLOADS_DIR = path.resolve(process.cwd(), 'server', '.cmr-runtime-uploads');
const MANIFEST_PATH = path.join(BUNDLED_ASSETS_DIR, 'cmr_pilot_manifest.json');

const STREAM_TICKET_SECRET =
  process.env.CMR_STREAM_TICKET_SECRET ||
  crypto.randomBytes(32).toString('hex');
const STREAM_TICKET_TTL_MS = 120_000; // 120 seconds

let inMemoryCases: CardiologyCmrCaseRecord[] | null = null;
let manifestMeta = {
  schemaVersion: '1.0.0',
  generatedAtIso: new Date().toISOString(),
};

function ensureCasesLoaded(): CardiologyCmrCaseRecord[] {
  if (inMemoryCases !== null) return inMemoryCases;

  if (!fs.existsSync(MANIFEST_PATH)) {
    inMemoryCases = [];
    return inMemoryCases;
  }

  try {
    const raw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as CmrPilotMediaManifest;
    manifestMeta = {
      schemaVersion: parsed.schemaVersion || '1.0.0',
      generatedAtIso: parsed.generatedAtIso || new Date().toISOString(),
    };
    inMemoryCases = Array.isArray(parsed.cases)
      ? parsed.cases.map((c) => ({
          ...c,
          published: false, // Never auto-publish from manifest
          workflowStatus: c.workflowStatus === 'Published' ? 'Draft' : c.workflowStatus,
        }))
      : [];
  } catch (err) {
    console.error('Failed to load cmr_pilot_manifest.json:', err);
    inMemoryCases = [];
  }
  return inMemoryCases;
}

export function resetCmrCasesCacheForTests(): void {
  inMemoryCases = null;
}

export function getAllCmrCasesInternal(): CardiologyCmrCaseRecord[] {
  return ensureCasesLoaded();
}

export function getCmrCaseByIdInternal(caseId: string): CardiologyCmrCaseRecord | undefined {
  return ensureCasesLoaded().find((c) => c.id === caseId);
}

export function getCmrAssetRecord(assetId: string): {
  caseRecord: CardiologyCmrCaseRecord;
  asset: CmrMediaAsset;
} | null {
  for (const c of ensureCasesLoaded()) {
    const found = c.mediaAssets.find((a) => a.assetId === assetId);
    if (found) return { caseRecord: c, asset: found };
  }
  return null;
}

export function resolveSafeCmrFilePath(asset: CmrMediaAsset): string {
  const baseDir =
    asset.storageOrigin === 'ephemeral_runtime_disk'
      ? RUNTIME_UPLOADS_DIR
      : BUNDLED_ASSETS_DIR;

  const safeFilename = path.basename(asset.opaqueFilename);
  if (safeFilename !== asset.opaqueFilename || safeFilename.includes('..') || !safeFilename) {
    throw Object.assign(new Error('Invalid opaque CMR media filename.'), { statusCode: 400 });
  }

  const resolved = path.resolve(baseDir, safeFilename);
  const confinedPrefix = baseDir.endsWith(path.sep) ? baseDir : `${baseDir}${path.sep}`;
  if (!resolved.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('CMR path traversal blocked.'), { statusCode: 403 });
  }
  return resolved;
}

export function issueCmrStreamTicket(params: {
  assetId: string;
  isAdmin: boolean;
  uid?: string;
}): { token: string; expiresAtMs: number; streamUrl: string } {
  const lookup = getCmrAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`CMR asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }

  const isPublished =
    lookup.caseRecord.published === true &&
    lookup.caseRecord.workflowStatus === 'Published';

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished clinical CMR media requires verified administrator approval.'),
      { statusCode: 403 }
    );
  }

  const expiresAtMs = Date.now() + STREAM_TICKET_TTL_MS;
  const scope = params.isAdmin ? 'admin' : 'learner';
  const payload = `${params.assetId}|${scope}|${expiresAtMs}|${params.uid || 'guest'}`;
  const sig = crypto
    .createHmac('sha256', STREAM_TICKET_SECRET)
    .update(payload)
    .digest('base64url');

  const token = `${Buffer.from(payload, 'utf8').toString('base64url')}.${sig}`;
  return {
    token,
    expiresAtMs,
    streamUrl: `/api/cardiology/cmr-assets/${encodeURIComponent(params.assetId)}/stream?ticket=${encodeURIComponent(token)}`,
  };
}

export function verifyCmrStreamTicket(
  token: string,
  expectedAssetId: string
): { valid: boolean; isAdmin: boolean; reason?: string } {
  if (!token || !token.includes('.')) {
    return { valid: false, isAdmin: false, reason: 'Missing or malformed CMR streaming ticket.' };
  }
  const [payloadB64, providedSig] = token.split('.');
  if (!payloadB64 || !providedSig) {
    return { valid: false, isAdmin: false, reason: 'Invalid CMR streaming ticket format.' };
  }
  let payload: string;
  try {
    payload = Buffer.from(payloadB64, 'base64url').toString('utf8');
  } catch {
    return { valid: false, isAdmin: false, reason: 'Corrupted CMR streaming ticket.' };
  }

  const expectedSig = crypto
    .createHmac('sha256', STREAM_TICKET_SECRET)
    .update(payload)
    .digest('base64url');

  const sigA = Buffer.from(providedSig);
  const sigB = Buffer.from(expectedSig);
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return { valid: false, isAdmin: false, reason: 'CMR streaming ticket signature invalid.' };
  }

  const [assetId, scope, expStr] = payload.split('|');
  const expMs = Number(expStr);
  if (assetId !== expectedAssetId) {
    return { valid: false, isAdmin: false, reason: 'CMR streaming ticket asset mismatch.' };
  }
  if (!Number.isFinite(expMs) || Date.now() > expMs) {
    return { valid: false, isAdmin: false, reason: 'CMR streaming ticket expired.' };
  }

  return { valid: true, isAdmin: scope === 'admin' };
}

export function parseCmrByteRange(
  rangeHeader: string | undefined,
  totalBytes: number
): { start: number; end: number; partial: boolean } | null {
  if (!rangeHeader) return { start: 0, end: Math.max(0, totalBytes - 1), partial: false };
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) return null;
  const [, startStr, endStr] = match;
  let start = startStr ? Number(startStr) : 0;
  let end = endStr ? Number(endStr) : totalBytes - 1;
  if (!startStr && endStr) {
    const suffix = Number(endStr);
    start = Math.max(0, totalBytes - suffix);
    end = totalBytes - 1;
  }
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end >= totalBytes ||
    start > end
  ) {
    return null;
  }
  return { start, end, partial: true };
}

export function resolveCmrAssetForStreaming(params: {
  assetId: string;
  isAdmin: boolean;
}): { filePath: string; mimeType: string; fileSizeBytes: number; asset: CmrMediaAsset } {
  const lookup = getCmrAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`CMR asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }
  const isPublished =
    lookup.caseRecord.published === true &&
    lookup.caseRecord.workflowStatus === 'Published';
  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished clinical CMR media is blocked for non-admin callers.'),
      { statusCode: 403 }
    );
  }
  const filePath = resolveSafeCmrFilePath(lookup.asset);
  if (!fs.existsSync(filePath)) {
    throw Object.assign(new Error('CMR media file is missing from server storage.'), {
      statusCode: 404,
    });
  }
  const stat = fs.statSync(filePath);
  return {
    filePath,
    mimeType: lookup.asset.mimeType,
    fileSizeBytes: stat.size,
    asset: lookup.asset,
  };
}

export function getLearnerCmrCasesPayload(options: {
  isAdmin: boolean;
  includeUnpublished: boolean;
}): {
  cases: CardiologyCmrLearnerCaseDoc[];
  publishedCount: number;
  totalCatalogCount: number;
  isAdminPreview: boolean;
} {
  const all = ensureCasesLoaded();
  const publishedCases = all.filter(
    (c) => c.published === true && c.workflowStatus === 'Published'
  );
  const eligible =
    options.isAdmin && options.includeUnpublished ? all : publishedCases;

  return {
    cases: eligible.map((c) => sanitizeCmrCaseForPreSubmission(c)),
    publishedCount: publishedCases.length,
    totalCatalogCount: all.length,
    isAdminPreview: options.isAdmin && options.includeUnpublished,
  };
}

export function getPublicCmrMediaSummary() {
  const cases = ensureCasesLoaded();
  const allAssets = cases.flatMap((c) => c.mediaAssets);
  const cineLoops = allAssets.filter((a) => a.mediaKind === 'video');
  const staticImages = allAssets.filter((a) => a.mediaKind === 'image');
  const orderedSliceStacks = allAssets.filter((a) => a.mediaKind === 'ordered_slice_stack');
  const totalStorageBytes = allAssets.reduce((sum, a) => sum + (a.fileSizeBytes || 0), 0);

  const sequenceDistribution: Partial<Record<CmrSequenceCode, number>> = {};
  for (const a of allAssets) {
    sequenceDistribution[a.sequenceCode] = (sequenceDistribution[a.sequenceCode] || 0) + 1;
  }

  const verifiedLicencesCount = cases.filter(
    (c) =>
      c.provenance.educationalUsePermitted &&
      c.provenance.redistributionPermitted &&
      Boolean(c.provenance.licence)
  ).length;

  const samePatientMultiSequenceCasesCount = cases.filter(
    (c) => c.samePatientMultiSequenceConfirmed && c.mediaAssets.length > 1
  ).length;

  const spatiallyCalibratedCasesCount = cases.filter((c) =>
    c.mediaAssets.some(
      (a) => a.spatialCalibrationVerified && a.calibrationStatus === 'verified_spatial_calibration'
    )
  ).length;

  const volumetryReadyCasesCount = cases.filter((c) => c.volumetryReady).length;
  const mappingReadyCasesCount = cases.filter((c) => c.mappingReady).length;
  const flowMeasurementReadyCasesCount = cases.filter((c) => c.flowMeasurementReady).length;

  const specialistReviewedCasesCount = cases.filter(
    (c) =>
      c.workflowStatus === 'Approved' ||
      c.workflowStatus === 'Published' ||
      c.specialistChecklist.specialistInterpretationVerified
  ).length;

  const publishedCasesCount = cases.filter(
    (c) => c.published === true && c.workflowStatus === 'Published'
  ).length;

  return {
    cmrPhase: '5B',
    manifestSchemaVersion: manifestMeta.schemaVersion,
    manifestGeneratedAtIso: manifestMeta.generatedAtIso,
    totalCases: cases.length,
    totalAssets: allAssets.length,
    cineLoopsCount: cineLoops.length,
    staticImagesCount: staticImages.length,
    orderedSliceStacksCount: orderedSliceStacks.length,
    availableSequences: Object.keys(sequenceDistribution) as CmrSequenceCode[],
    sequenceDistribution,
    totalStorageBytes,
    verifiedLicencesCount,
    samePatientMultiSequenceCasesCount,
    spatiallyCalibratedCasesCount,
    volumetryReadyCasesCount,
    mappingReadyCasesCount,
    flowMeasurementReadyCasesCount,
    specialistReviewedCasesCount,
    publishedCasesCount,
    dicomNativeSupported: false as const,
    niftiNativeSupported: false as const,
  };
}

export function getAdminCmrCasesPayload(): {
  cases: CardiologyCmrCaseRecord[];
  summary: ReturnType<typeof getPublicCmrMediaSummary>;
} {
  return {
    cases: ensureCasesLoaded(),
    summary: getPublicCmrMediaSummary(),
  };
}

export interface AdminUploadCmrMediaInput {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  diagnosticTitle: string;
  learnerSafeTitle?: string;
  category: CmrDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  sequenceCode: CmrSequenceCode;
  imagingPlane: CmrImagingPlaneCode;
  anatomicalSlicePosition: string;
  fieldStrengthTesla: CmrFieldStrengthTesla;
  clinicalContext: string;
  datasetName: string;
  sourceUrl: string;
  licence: string;
  attributionText: string;
  attributionRevealsDiagnosis: boolean;
  deIdentificationVerified: boolean;
  actorUid: string;
  actorEmail: string;
}

export function storeAdminUploadedCmrCase(
  input: AdminUploadCmrMediaInput
): CardiologyCmrCaseRecord {
  if (!CMR_ALLOWED_MIME_TYPES.has(input.mimeType)) {
    throw Object.assign(
      new Error(
        'Unsupported format. Upload de-identified MP4, WebM, PNG, or JPEG clinical CMR media only (native DICOM and NIfTI rendering are not supported in Phase 5B).'
      ),
      { statusCode: 400 }
    );
  }
  if (input.buffer.length === 0 || input.buffer.length > CMR_MAX_UPLOAD_BYTES) {
    throw Object.assign(
      new Error(`File size must be between 1 byte and ${Math.round(CMR_MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`),
      { statusCode: 400 }
    );
  }
  if (!input.deIdentificationVerified) {
    throw Object.assign(
      new Error('De-identification verification must be explicitly confirmed before uploading clinical CMR media.'),
      { statusCode: 400 }
    );
  }

  fs.mkdirSync(RUNTIME_UPLOADS_DIR, { recursive: true });
  const cases = ensureCasesLoaded();
  const nextIndex = cases.length + 1;
  const suffix = crypto.randomBytes(4).toString('hex');
  const caseId = `cardio_cmr_case_rt_${suffix}`;
  const caseCode = `CMR-CASE-${String(nextIndex).padStart(3, '0')}`;
  const assetId = `cmr_asset_rt_${suffix}`;
  const ext =
    input.mimeType === 'video/mp4'
      ? '.mp4'
      : input.mimeType === 'video/webm'
      ? '.webm'
      : input.mimeType === 'image/png'
      ? '.png'
      : '.jpg';
  const opaqueFilename = `${assetId}${ext}`;

  if (!isOpaqueCmrIdentifierSafe(opaqueFilename)) {
    throw Object.assign(new Error('Generated opaque CMR filename failed safety check.'), {
      statusCode: 500,
    });
  }

  const targetPath = path.resolve(RUNTIME_UPLOADS_DIR, opaqueFilename);
  const confinedPrefix = `${RUNTIME_UPLOADS_DIR}${path.sep}`;
  if (!targetPath.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('CMR upload path confinement check failed.'), { statusCode: 403 });
  }
  fs.writeFileSync(targetPath, input.buffer);

  const sha256 = crypto.createHash('sha256').update(input.buffer).digest('hex');
  const nowIso = new Date().toISOString();
  const isVideo = input.mimeType.startsWith('video/');

  const newRecord: CardiologyCmrCaseRecord = {
    id: caseId,
    caseCode,
    diagnosticTitle: input.diagnosticTitle.trim(),
    learnerSafeTitle:
      input.learnerSafeTitle?.trim() ||
      `CMR Case ${String(nextIndex).padStart(3, '0')} — Diagnostic Acquisition`,
    category: input.category || 'Normal cardiac anatomy and ventricular function',
    difficulty: input.difficulty || 'Advanced',
    sequencesIncluded: [input.sequenceCode || 'bSSFP_CINE'],
    planesIncluded: [input.imagingPlane || '4CH_LAX'],
    clinicalContext: input.clinicalContext.trim(),
    scenarioDisclosure: CMR_SIMULATED_CLINICAL_HISTORY_DISCLOSURE,
    mediaAssets: [
      {
        assetId,
        opaqueFilename,
        storageOrigin: 'ephemeral_runtime_disk',
        mediaKind: isVideo ? 'video' : 'image',
        mimeType: input.mimeType as CmrSupportedMimeType,
        viewLabel: 'Uploaded Acquisition A',
        sequenceCode: input.sequenceCode || 'bSSFP_CINE',
        imagingPlane: input.imagingPlane || '4CH_LAX',
        anatomicalSlicePosition: input.anatomicalSlicePosition.trim() || 'Unspecified slice position',
        sliceIndex: null,
        sliceThicknessMm: null,
        interSliceSpacingMm: null,
        isCardiacCycleCine: isVideo,
        frameCount: null,
        frameTimingMs: null,
        durationSec: null,
        fps: null,
        timingSyncVerified: false,
        fieldStrengthTesla: input.fieldStrengthTesla ?? null,
        originalWidth: 512,
        originalHeight: 512,
        convertedWidth: 512,
        convertedHeight: 512,
        originalFileSizeBytes: input.buffer.length,
        fileSizeBytes: input.buffer.length,
        sourceChecksumSha256: sha256,
        checksumSha256: sha256,
        conversionNotes: 'Runtime uploaded via Admin CMR Studio to ephemeral preview disk.',
        calibrationStatus: 'uncalibrated_qualitative_only',
        spatialCalibrationVerified: false,
        temporalCalibrationVerified: false,
        mmPerPixelX: null,
        mmPerPixelY: null,
        vencCmPerSec: null,
        numericalMappingVerified: false,
        calibrationNotes:
          'Runtime uploaded asset stored on ephemeral preview disk (server/.cmr-runtime-uploads); uncalibrated qualitative assessment only.',
      },
    ],
    storagePersistence: 'ephemeral_runtime_disk',
    originalRecordId: input.originalName.slice(0, 180),
    fieldStrengthTesla: input.fieldStrengthTesla ?? null,
    volumetryReady: false,
    mappingReady: false,
    flowMeasurementReady: false,
    samePatientMultiSequenceConfirmed: false,
    sourceFindings: 'Uploaded via Admin CMR Studio; pending specialist verification.',
    specialistInterpretation: createEmptyStructuredCmrInterpretation(),
    differentialDiagnoses: [],
    referenceMeasurements: [],
    referenceContours: [],
    annotations: [],
    linkedQuestionIds: [],
    guidelineReferenceIds: ['scmr-2020-standardized-protocols'],
    studyReferenceIds: [],
    provenance: {
      datasetName: input.datasetName.trim() || 'Admin Clinical CMR Upload',
      publicationTitle: input.datasetName.trim() || 'Admin Clinical CMR Upload',
      sourceUrl: input.sourceUrl.trim(),
      sourceTitle: input.originalName.slice(0, 180),
      doi: null,
      authorAttribution: input.actorEmail,
      licence: input.licence.trim(),
      licenceUrl: '',
      attributionText: input.attributionText.trim(),
      educationalUsePermitted: true,
      redistributionPermitted: true,
      modificationPermitted: false,
      shareAlikeRequired: /sa\b|share-?alike/i.test(input.licence),
      attributionRevealsDiagnosis: Boolean(input.attributionRevealsDiagnosis),
      examinationEligibility: input.attributionRevealsDiagnosis
        ? 'teaching_only_attribution_reveals_diagnosis'
        : 'exam_eligible_after_specialist_approval',
      deIdentificationVerified: true,
      deIdentificationNotes: `Confirmed by admin ${input.actorEmail} on ${nowIso}. Ephemeral preview disk storage.`,
      sourceConfirmedFindings: '',
      samePatientConfirmed: true,
      samePatientNotes: 'Single uploaded clinical asset.',
      spatialRegistrationVerified: false,
      importedAtIso: nowIso,
    },
    technicalValidationPassed: true,
    specialistChecklist: {
      deIdentificationConfirmed: true,
      licenceAndAttributionConfirmed: false,
      samePatientAndSequenceVerified: false,
      planeAndSliceOrderVerified: false,
      calibrationStatusConfirmed: false,
      specialistInterpretationVerified: false,
    },
    suitableForExamination: false,
    workflowStatus: 'Draft',
    published: false,
    version: 1,
    approvalHistory: [
      {
        timestampIso: nowIso,
        actor: input.actorEmail,
        fromStatus: 'Imported',
        toStatus: 'Draft',
        note: 'Uploaded via Admin CMR Studio to ephemeral preview storage; held unpublished.',
      },
    ],
    createdBy: input.actorUid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  cases.push(newRecord);
  return newRecord;
}

export interface AdminCmrCasePatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  learnerSafeTitle?: string;
  clinicalContext?: string;
  annotations?: CmrAnnotation[];
  referenceContours?: CmrReferenceContour[];
  referenceMeasurements?: CmrReferenceMeasurement[];
  specialistInterpretation?: StructuredCmrInterpretation;
  specialistChecklist?: CardiologyCmrCaseRecord['specialistChecklist'];
  suitableForExamination?: boolean;
  attributionRevealsDiagnosis?: boolean;
  samePatientMultiSequenceConfirmed?: boolean;
}

export function updateAdminCmrCaseRecord(params: {
  caseId: string;
  patch: AdminCmrCasePatch;
  actorEmail: string;
}): CardiologyCmrCaseRecord {
  const cases = ensureCasesLoaded();
  const idx = cases.findIndex((c) => c.id === params.caseId);
  if (idx < 0) {
    throw Object.assign(new Error(`CMR case "${params.caseId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = cases[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !canTransitionCmrWorkflow(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid CMR workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const candidate: CardiologyCmrCaseRecord = {
    ...current,
    diagnosticTitle: params.patch.diagnosticTitle ?? current.diagnosticTitle,
    learnerSafeTitle: params.patch.learnerSafeTitle ?? current.learnerSafeTitle,
    clinicalContext: params.patch.clinicalContext ?? current.clinicalContext,
    annotations: params.patch.annotations ?? current.annotations,
    referenceContours: params.patch.referenceContours ?? current.referenceContours,
    referenceMeasurements: params.patch.referenceMeasurements ?? current.referenceMeasurements,
    specialistInterpretation:
      params.patch.specialistInterpretation ?? current.specialistInterpretation,
    specialistChecklist: params.patch.specialistChecklist ?? current.specialistChecklist,
    suitableForExamination:
      params.patch.suitableForExamination ?? current.suitableForExamination,
    samePatientMultiSequenceConfirmed:
      params.patch.samePatientMultiSequenceConfirmed ?? current.samePatientMultiSequenceConfirmed,
    provenance: {
      ...current.provenance,
      attributionRevealsDiagnosis:
        params.patch.attributionRevealsDiagnosis ??
        current.provenance.attributionRevealsDiagnosis,
    },
    reviewNotes: params.patch.reviewNotes ?? current.reviewNotes,
    reviewedBy: params.actorEmail,
    workflowStatus: nextStatus,
    published: nextStatus === 'Published',
    version: current.version + 1,
    updatedAtIso: nowIso,
    approvalHistory: [
      ...current.approvalHistory,
      {
        timestampIso: nowIso,
        actor: params.actorEmail,
        fromStatus: current.workflowStatus,
        toStatus: nextStatus,
        note: params.patch.reviewNotes || `Updated by ${params.actorEmail}`,
      },
    ],
  };

  if (candidate.published) {
    const gate = validateCmrCaseForPublication(candidate);
    if (!gate.eligible) {
      throw Object.assign(
        new Error(`CMR publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  cases[idx] = candidate;
  return candidate;
}
