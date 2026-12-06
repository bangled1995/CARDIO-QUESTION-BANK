/**
 * Phase 5A: Server-Side Protected Coronary Angiography Media & Case Service
 * Enforces:
 * - Strict path confinement (path.resolve + baseDir + path.sep) for bundled pilot assets & runtime uploads
 * - Ephemeral runtime disk honesty (server/.angio-runtime-uploads)
 * - Short-lived HMAC-SHA256 streaming tickets (120s TTL) bound to assetId + admin/public scope
 * - HTTP Range (206 Partial Content) streaming for MP4/WebM cine loops & static images
 * - HTTP 403 block on unpublished clinical media for non-admin callers
 * - Strict separation between Admin full records and answer-free Learner projections
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type {
  AngioAnnotation,
  AngioMediaAsset,
  AngioPilotMediaManifest,
  AngioProjectionCode,
  CardiologyAngioCaseRecord,
  CardiologyAngioLearnerCaseDoc,
  StructuredAngioInterpretation,
} from '../src/types/angiography.ts';
import type { CardiologyContentWorkflowStatus, CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';
import { createEmptyStructuredAngioInterpretation } from '../src/data/angioCurriculum.ts';
import {
  canTransitionAngioWorkflow,
  isOpaqueAngioIdentifierSafe,
  sanitizeAngioCaseForPreSubmission,
  validateAngioCaseForPublication,
} from '../src/utils/angioGovernance.ts';

export const ANGIO_MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB max single upload
export const ANGIO_ALLOWED_MIME_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'image/png',
  'image/jpeg',
]);

const BUNDLED_ASSETS_DIR = path.resolve(process.cwd(), 'server', 'private-angio-assets');
const RUNTIME_UPLOADS_DIR = path.resolve(process.cwd(), 'server', '.angio-runtime-uploads');
const MANIFEST_PATH = path.join(BUNDLED_ASSETS_DIR, 'angio_pilot_manifest.json');

const STREAM_TICKET_SECRET =
  process.env.ANGIO_STREAM_TICKET_SECRET ||
  crypto.randomBytes(32).toString('hex');
const STREAM_TICKET_TTL_MS = 120_000; // 120 seconds

let inMemoryCases: CardiologyAngioCaseRecord[] | null = null;
let manifestMetadata: Pick<
  AngioPilotMediaManifest,
  'schemaVersion' | 'generatedAtIso' | 'ivusAuthenticMediaCount' | 'octAuthenticMediaCount'
> = {
  schemaVersion: '1.0.0',
  generatedAtIso: new Date().toISOString(),
  ivusAuthenticMediaCount: 0,
  octAuthenticMediaCount: 0,
};

function ensureCasesLoaded(): CardiologyAngioCaseRecord[] {
  if (inMemoryCases !== null) return inMemoryCases;

  if (!fs.existsSync(MANIFEST_PATH)) {
    inMemoryCases = [];
    return inMemoryCases;
  }

  try {
    const raw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as AngioPilotMediaManifest;
    manifestMetadata = {
      schemaVersion: parsed.schemaVersion || '1.0.0',
      generatedAtIso: parsed.generatedAtIso || new Date().toISOString(),
      ivusAuthenticMediaCount: Number(parsed.ivusAuthenticMediaCount || 0),
      octAuthenticMediaCount: Number(parsed.octAuthenticMediaCount || 0),
    };
    inMemoryCases = Array.isArray(parsed.cases)
      ? parsed.cases.map((c) => ({
          ...c,
          published: false, // Never auto-publish from manifest
          workflowStatus: c.workflowStatus === 'Published' ? 'Draft' : c.workflowStatus,
        }))
      : [];
  } catch (err) {
    console.error('Failed to load angio_pilot_manifest.json:', err);
    inMemoryCases = [];
  }
  return inMemoryCases;
}

export function resetAngioCasesCacheForTests(): void {
  inMemoryCases = null;
}

export function getAllAngioCasesInternal(): CardiologyAngioCaseRecord[] {
  return ensureCasesLoaded();
}

export function getAngioCaseByIdInternal(caseId: string): CardiologyAngioCaseRecord | undefined {
  return ensureCasesLoaded().find((c) => c.id === caseId);
}

export function getAngioAssetRecord(assetId: string): {
  caseRecord: CardiologyAngioCaseRecord;
  asset: AngioMediaAsset;
} | null {
  for (const c of ensureCasesLoaded()) {
    const found = c.mediaAssets.find((a) => a.assetId === assetId);
    if (found) {
      return { caseRecord: c, asset: found };
    }
  }
  return null;
}

export function resolveSafeAngioFilePath(asset: AngioMediaAsset): string {
  const baseDir =
    asset.storageOrigin === 'ephemeral_runtime_disk'
      ? RUNTIME_UPLOADS_DIR
      : BUNDLED_ASSETS_DIR;

  const safeFilename = path.basename(asset.opaqueFilename);
  if (safeFilename !== asset.opaqueFilename || safeFilename.includes('..') || !safeFilename) {
    throw Object.assign(new Error('Invalid opaque media filename.'), { statusCode: 400 });
  }

  const resolved = path.resolve(baseDir, safeFilename);
  const confinedPrefix = baseDir.endsWith(path.sep) ? baseDir : `${baseDir}${path.sep}`;
  if (!resolved.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('Path traversal blocked.'), { statusCode: 403 });
  }
  return resolved;
}

export function issueAngioStreamTicket(params: {
  assetId: string;
  isAdmin: boolean;
  uid?: string;
}): { token: string; expiresAtMs: number; streamUrl: string } {
  const lookup = getAngioAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`Angiography asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }

  const isPublished =
    lookup.caseRecord.published === true &&
    lookup.caseRecord.workflowStatus === 'Published';

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished clinical angiography media requires verified administrator approval.'),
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
    streamUrl: `/api/cardiology/angio-assets/${encodeURIComponent(params.assetId)}/stream?ticket=${encodeURIComponent(token)}`,
  };
}

export function verifyAngioStreamTicket(
  token: string,
  expectedAssetId: string
): { valid: boolean; isAdmin: boolean; reason?: string } {
  if (!token || !token.includes('.')) {
    return { valid: false, isAdmin: false, reason: 'Missing or malformed streaming ticket.' };
  }
  const [payloadB64, providedSig] = token.split('.');
  if (!payloadB64 || !providedSig) {
    return { valid: false, isAdmin: false, reason: 'Invalid streaming ticket format.' };
  }
  let payload: string;
  try {
    payload = Buffer.from(payloadB64, 'base64url').toString('utf8');
  } catch {
    return { valid: false, isAdmin: false, reason: 'Corrupted streaming ticket.' };
  }
  const expectedSig = crypto
    .createHmac('sha256', STREAM_TICKET_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBufA = Buffer.from(providedSig);
  const sigBufB = Buffer.from(expectedSig);
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return { valid: false, isAdmin: false, reason: 'Streaming ticket signature verification failed.' };
  }

  const [assetId, scope, expStr] = payload.split('|');
  const expMs = Number(expStr);
  if (assetId !== expectedAssetId) {
    return { valid: false, isAdmin: false, reason: 'Streaming ticket does not match requested asset.' };
  }
  if (!Number.isFinite(expMs) || Date.now() > expMs) {
    return { valid: false, isAdmin: false, reason: 'Streaming ticket has expired.' };
  }

  return { valid: true, isAdmin: scope === 'admin' };
}

export function parseAngioByteRange(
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

export function resolveAngioAssetForStreaming(params: {
  assetId: string;
  isAdmin: boolean;
}): { filePath: string; mimeType: string; fileSizeBytes: number; asset: AngioMediaAsset } {
  const lookup = getAngioAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`Angiography asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }
  const isPublished =
    lookup.caseRecord.published === true &&
    lookup.caseRecord.workflowStatus === 'Published';
  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished clinical angiography media is blocked for non-admin callers.'),
      { statusCode: 403 }
    );
  }
  const filePath = resolveSafeAngioFilePath(lookup.asset);
  if (!fs.existsSync(filePath)) {
    throw Object.assign(new Error('Angiography media file is missing from server storage.'), {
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

export function getLearnerAngioCasesPayload(options: {
  isAdmin: boolean;
  includeUnpublished: boolean;
}): {
  cases: CardiologyAngioLearnerCaseDoc[];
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
    cases: eligible.map((c) => sanitizeAngioCaseForPreSubmission(c)),
    publishedCount: publishedCases.length,
    totalCatalogCount: all.length,
    isAdminPreview: options.isAdmin && options.includeUnpublished,
  };
}

export function getAdminAngioCasesPayload(): {
  cases: CardiologyAngioCaseRecord[];
  summary: ReturnType<typeof getPublicAngioMediaSummary>;
} {
  return {
    cases: ensureCasesLoaded(),
    summary: getPublicAngioMediaSummary(),
  };
}

export function getPublicAngioMediaSummary() {
  const cases = ensureCasesLoaded();
  const allAssets = cases.flatMap((c) => c.mediaAssets);
  const videoAssets = allAssets.filter((a) => a.mediaKind === 'video');
  const imageAssets = allAssets.filter((a) => a.mediaKind === 'image');
  const totalStorageBytes = allAssets.reduce((sum, a) => sum + (a.fileSizeBytes || 0), 0);
  const calibratedCases = cases.filter((c) =>
    c.mediaAssets.some((a) => a.calibrated && a.calibrationStatus === 'verified')
  );
  const publishedCases = cases.filter(
    (c) => c.published === true && c.workflowStatus === 'Published'
  );
  const approvedCases = cases.filter(
    (c) => c.workflowStatus === 'Approved' || c.workflowStatus === 'Published'
  );
  const examEligibleCases = cases.filter(
    (c) => c.suitableForExamination && !c.provenance.attributionRevealsDiagnosis
  );

  return {
    angioPhase: '5A',
    manifestSchemaVersion: manifestMetadata.schemaVersion,
    manifestGeneratedAtIso: manifestMetadata.generatedAtIso,
    totalCases: cases.length,
    totalAssets: allAssets.length,
    videoAssetsCount: videoAssets.length,
    imageAssetsCount: imageAssets.length,
    totalStorageBytes,
    calibratedCasesCount: calibratedCases.length,
    publishedCasesCount: publishedCases.length,
    specialistApprovedCasesCount: approvedCases.length,
    examEligibleCasesCount: examEligibleCases.length,
    ivusAuthenticMediaCount: manifestMetadata.ivusAuthenticMediaCount,
    octAuthenticMediaCount: manifestMetadata.octAuthenticMediaCount,
    dicomNativeSupported: false,
  };
}

export interface AdminUploadAngioMediaInput {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  diagnosticTitle: string;
  learnerSafeTitle?: string;
  category: string;
  difficulty: CardiologyQuestionDifficulty;
  projectionCode: AngioProjectionCode;
  vesselFocus: string;
  clinicalVignette: string;
  datasetName: string;
  sourceUrl: string;
  licence: string;
  attributionText: string;
  attributionRevealsDiagnosis: boolean;
  deIdentificationVerified: boolean;
  actorUid: string;
  actorEmail: string;
}

export function storeAdminUploadedAngioCase(
  input: AdminUploadAngioMediaInput
): CardiologyAngioCaseRecord {
  if (!ANGIO_ALLOWED_MIME_TYPES.has(input.mimeType)) {
    throw Object.assign(
      new Error('Unsupported format. Upload MP4, WebM, PNG, or JPEG clinical angiography media only (native DICOM is not supported in Phase 5A).'),
      { statusCode: 400 }
    );
  }
  if (input.buffer.length === 0 || input.buffer.length > ANGIO_MAX_UPLOAD_BYTES) {
    throw Object.assign(
      new Error(`File size must be between 1 byte and ${Math.round(ANGIO_MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`),
      { statusCode: 400 }
    );
  }
  if (!input.deIdentificationVerified) {
    throw Object.assign(
      new Error('De-identification verification must be explicitly confirmed before uploading clinical media.'),
      { statusCode: 400 }
    );
  }

  fs.mkdirSync(RUNTIME_UPLOADS_DIR, { recursive: true });
  const cases = ensureCasesLoaded();
  const nextIndex = cases.length + 1;
  const suffix = crypto.randomBytes(4).toString('hex');
  const caseId = `cardio_angio_case_rt_${suffix}`;
  const caseCode = `ANGIO-CASE-${String(nextIndex).padStart(3, '0')}`;
  const assetId = `angio_asset_rt_${suffix}`;
  const ext =
    input.mimeType === 'video/mp4'
      ? '.mp4'
      : input.mimeType === 'video/webm'
      ? '.webm'
      : input.mimeType === 'image/png'
      ? '.png'
      : '.jpg';
  const opaqueFilename = `${assetId}${ext}`;

  if (!isOpaqueAngioIdentifierSafe(opaqueFilename)) {
    throw Object.assign(new Error('Generated opaque filename failed safety check.'), {
      statusCode: 500,
    });
  }

  const targetPath = path.resolve(RUNTIME_UPLOADS_DIR, opaqueFilename);
  const confinedPrefix = `${RUNTIME_UPLOADS_DIR}${path.sep}`;
  if (!targetPath.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('Upload path confinement check failed.'), { statusCode: 403 });
  }
  fs.writeFileSync(targetPath, input.buffer);

  const sha256 = crypto.createHash('sha256').update(input.buffer).digest('hex');
  const nowIso = new Date().toISOString();
  const mediaKind = input.mimeType.startsWith('video/') ? 'video' : 'image';

  const newRecord: CardiologyAngioCaseRecord = {
    id: caseId,
    caseCode,
    diagnosticTitle: input.diagnosticTitle.trim(),
    learnerSafeTitle:
      input.learnerSafeTitle?.trim() ||
      `Coronary Angiogram Case ${String(nextIndex).padStart(3, '0')} — Diagnostic Acquisition`,
    category: input.category.trim() || 'Coronary Angiography',
    difficulty: input.difficulty || 'Advanced',
    vesselsIncluded: [input.vesselFocus.trim() || 'Coronary Tree'],
    projectionsIncluded: [input.projectionCode || 'RAO_CRANIAL'],
    clinicalVignette: input.clinicalVignette.trim(),
    mediaAssets: [
      {
        assetId,
        opaqueFilename,
        storageOrigin: 'ephemeral_runtime_disk',
        mediaKind,
        mimeType: input.mimeType,
        viewLabel: 'Uploaded Acquisition A',
        projectionCode: input.projectionCode || 'RAO_CRANIAL',
        vesselFocus: input.vesselFocus.trim() || 'Coronary Tree',
        stageTag: 'diagnostic',
        width: 512,
        height: 512,
        durationSec: null,
        fps: null,
        fileSizeBytes: input.buffer.length,
        checksumSha256: sha256,
        calibrationStatus: 'uncalibrated_qualitative_only',
        calibrated: false,
        mmPerPixel: null,
        calibrationNotes:
          'Runtime uploaded asset stored on ephemeral preview disk (server/.angio-runtime-uploads); uncalibrated qualitative assessment only.',
      },
    ],
    storagePersistence: 'ephemeral_runtime_disk',
    originalRecordId: input.originalName.slice(0, 180),
    correctInterpretation: createEmptyStructuredAngioInterpretation(),
    differentialDiagnoses: [],
    annotations: [],
    linkedQuestionIds: [],
    guidelineReferenceIds: ['esc-2024-ccs'],
    trialReferenceIds: [],
    provenance: {
      datasetName: input.datasetName.trim() || 'Admin Clinical Upload',
      sourceUrl: input.sourceUrl.trim(),
      sourceTitle: input.originalName.slice(0, 180),
      licence: input.licence.trim(),
      attributionText: input.attributionText.trim(),
      attributionRevealsDiagnosis: Boolean(input.attributionRevealsDiagnosis),
      examinationEligibility: input.attributionRevealsDiagnosis
        ? 'teaching_only_attribution_reveals_diagnosis'
        : 'exam_eligible_pending_specialist_review',
      deIdentificationVerified: true,
      deIdentificationNotes: `Confirmed by admin ${input.actorEmail} on ${nowIso}. Ephemeral preview disk storage.`,
      importedAtIso: nowIso,
    },
    specialistChecklist: {
      deIdentificationConfirmed: true,
      licenceAndAttributionConfirmed: false,
      projectionAndAnatomyVerified: false,
      calibrationStatusConfirmed: false,
      clinicalInterpretationVerified: false,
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
        note: 'Uploaded via Angiography Admin Studio to ephemeral preview storage; held unpublished.',
      },
    ],
    createdBy: input.actorUid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  cases.push(newRecord);
  return newRecord;
}

export interface AdminAngioCasePatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  learnerSafeTitle?: string;
  clinicalVignette?: string;
  annotations?: AngioAnnotation[];
  correctInterpretation?: StructuredAngioInterpretation;
  specialistChecklist?: CardiologyAngioCaseRecord['specialistChecklist'];
  suitableForExamination?: boolean;
  attributionRevealsDiagnosis?: boolean;
}

export function updateAdminAngioCaseRecord(params: {
  caseId: string;
  patch: AdminAngioCasePatch;
  actorEmail: string;
}): CardiologyAngioCaseRecord {
  const cases = ensureCasesLoaded();
  const idx = cases.findIndex((c) => c.id === params.caseId);
  if (idx < 0) {
    throw Object.assign(new Error(`Angiography case "${params.caseId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = cases[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !canTransitionAngioWorkflow(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const candidate: CardiologyAngioCaseRecord = {
    ...current,
    diagnosticTitle: params.patch.diagnosticTitle ?? current.diagnosticTitle,
    learnerSafeTitle: params.patch.learnerSafeTitle ?? current.learnerSafeTitle,
    clinicalVignette: params.patch.clinicalVignette ?? current.clinicalVignette,
    annotations: params.patch.annotations ?? current.annotations,
    correctInterpretation: params.patch.correctInterpretation ?? current.correctInterpretation,
    specialistChecklist: params.patch.specialistChecklist ?? current.specialistChecklist,
    suitableForExamination:
      params.patch.suitableForExamination ?? current.suitableForExamination,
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
    const gate = validateAngioCaseForPublication(candidate);
    if (!gate.canPublish) {
      throw Object.assign(
        new Error(`Publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  cases[idx] = candidate;
  return candidate;
}
