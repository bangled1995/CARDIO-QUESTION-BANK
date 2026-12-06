/**
 * Phase 5C: Server-Side Protected Cardiac CT Media & Case Service
 * Enforces:
 * - Strict path confinement (path.resolve + baseDir + path.sep) for bundled pilot assets & runtime uploads
 * - Ephemeral runtime disk honesty (server/.ct-runtime-uploads)
 * - Short-lived HMAC-SHA256 streaming tickets (120s TTL) bound to assetId + admin/learner scope
 * - HTTP Range (206 Partial Content) streaming for MP4/WebM 4D CT cine loops & static CT images
 * - HTTP 403 block on unpublished clinical CT media for non-admin callers
 * - Strict separation between Admin full records and answer-free Learner projections
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type {
  CardiologyCtCaseRecord,
  CardiologyCtLearnerCaseDoc,
  CtAcquisitionModeCode,
  CtAnnotation,
  CtDiagnosticCategory,
  CtMediaAsset,
  CtPilotMediaManifest,
  CtReconstructionViewCode,
  CtReferenceMeasurement,
  CtSupportedMimeType,
  StructuredCtInterpretation,
} from '../src/types/ct.ts';
import type {
  CardiologyContentWorkflowStatus,
  CardiologyQuestionDifficulty,
} from '../src/types/cardiology.ts';
import { CT_SIMULATED_CLINICAL_HISTORY_DISCLOSURE } from '../src/types/ct.ts';
import { createEmptyStructuredCtInterpretation } from '../src/data/ctCurriculum.ts';
import {
  canTransitionCtWorkflow,
  isOpaqueCtIdentifierSafe,
  sanitizeCtCaseForPreSubmission,
  validateCtCaseForPublication,
} from '../src/utils/ctGovernance.ts';

export const CT_MAX_UPLOAD_BYTES = 50 * 1024 * 1024; // 50 MB max single upload
export const CT_ALLOWED_MIME_TYPES = new Set<string>([
  'video/mp4',
  'video/webm',
  'image/png',
  'image/jpeg',
]);

const BUNDLED_ASSETS_DIR = path.resolve(process.cwd(), 'server', 'private-ct-assets');
const RUNTIME_UPLOADS_DIR = path.resolve(process.cwd(), 'server', '.ct-runtime-uploads');
const MANIFEST_PATH = path.join(BUNDLED_ASSETS_DIR, 'ct_pilot_manifest.json');

const STREAM_TICKET_SECRET =
  process.env.CT_STREAM_TICKET_SECRET || crypto.randomBytes(32).toString('hex');
const STREAM_TICKET_TTL_MS = 120_000; // 120 seconds

let inMemoryCases: CardiologyCtCaseRecord[] | null = null;
let manifestMeta = {
  schemaVersion: '1.0.0-phase5c',
  generatedAtIso: new Date().toISOString(),
};

function ensureCasesLoaded(): CardiologyCtCaseRecord[] {
  if (inMemoryCases !== null) return inMemoryCases;

  if (!fs.existsSync(MANIFEST_PATH)) {
    inMemoryCases = [];
    return inMemoryCases;
  }

  try {
    const raw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as CtPilotMediaManifest;
    manifestMeta = {
      schemaVersion: parsed.schemaVersion || '1.0.0-phase5c',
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
    console.error('Failed to load ct_pilot_manifest.json:', err);
    inMemoryCases = [];
  }
  return inMemoryCases;
}

export function resetCtCasesCacheForTests(): void {
  inMemoryCases = null;
}

export function getAllCtCasesInternal(): CardiologyCtCaseRecord[] {
  return ensureCasesLoaded();
}

export function getCtCaseByIdInternal(caseId: string): CardiologyCtCaseRecord | undefined {
  return ensureCasesLoaded().find((c) => c.id === caseId);
}

export function getCtAssetRecord(assetId: string): {
  caseRecord: CardiologyCtCaseRecord;
  asset: CtMediaAsset;
} | null {
  for (const c of ensureCasesLoaded()) {
    const found = c.mediaAssets.find((a) => a.assetId === assetId);
    if (found) return { caseRecord: c, asset: found };
  }
  return null;
}

export function resolveSafeCtFilePath(asset: CtMediaAsset): string {
  const baseDir =
    asset.storageOrigin === 'ephemeral_runtime_disk'
      ? RUNTIME_UPLOADS_DIR
      : BUNDLED_ASSETS_DIR;

  const safeFilename = path.basename(asset.opaqueFilename);
  if (safeFilename !== asset.opaqueFilename || safeFilename.includes('..') || !safeFilename) {
    throw Object.assign(new Error('Invalid opaque Cardiac CT media filename.'), { statusCode: 400 });
  }

  const resolved = path.resolve(baseDir, safeFilename);
  const confinedPrefix = baseDir.endsWith(path.sep) ? baseDir : `${baseDir}${path.sep}`;
  if (!resolved.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('Cardiac CT path traversal blocked.'), { statusCode: 403 });
  }
  return resolved;
}

export function issueCtStreamTicket(params: {
  assetId: string;
  isAdmin: boolean;
  uid?: string;
}): { token: string; expiresAtMs: number; streamUrl: string } {
  const lookup = getCtAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`Cardiac CT asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }

  const isPublished =
    lookup.caseRecord.published === true &&
    lookup.caseRecord.workflowStatus === 'Published';

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished clinical Cardiac CT media requires verified administrator approval.'),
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
    streamUrl: `/api/cardiology/ct-assets/${encodeURIComponent(params.assetId)}/stream?ticket=${encodeURIComponent(token)}`,
  };
}

export function verifyCtStreamTicket(
  token: string,
  expectedAssetId: string
): { valid: boolean; isAdmin: boolean; reason?: string } {
  if (!token || !token.includes('.')) {
    return { valid: false, isAdmin: false, reason: 'Missing or malformed Cardiac CT streaming ticket.' };
  }
  const [payloadB64, providedSig] = token.split('.');
  if (!payloadB64 || !providedSig) {
    return { valid: false, isAdmin: false, reason: 'Invalid Cardiac CT streaming ticket format.' };
  }
  let payload: string;
  try {
    payload = Buffer.from(payloadB64, 'base64url').toString('utf8');
  } catch {
    return { valid: false, isAdmin: false, reason: 'Corrupted Cardiac CT streaming ticket.' };
  }

  const expectedSig = crypto
    .createHmac('sha256', STREAM_TICKET_SECRET)
    .update(payload)
    .digest('base64url');

  const sigA = Buffer.from(providedSig);
  const sigB = Buffer.from(expectedSig);
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return { valid: false, isAdmin: false, reason: 'Cardiac CT streaming ticket signature invalid.' };
  }

  const [assetId, scope, expStr] = payload.split('|');
  const expMs = Number(expStr);
  if (assetId !== expectedAssetId) {
    return { valid: false, isAdmin: false, reason: 'Cardiac CT streaming ticket asset mismatch.' };
  }
  if (!Number.isFinite(expMs) || Date.now() > expMs) {
    return { valid: false, isAdmin: false, reason: 'Cardiac CT streaming ticket expired.' };
  }

  return { valid: true, isAdmin: scope === 'admin' };
}

export function parseCtByteRange(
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

export function resolveCtAssetForStreaming(params: {
  assetId: string;
  isAdmin: boolean;
}): { filePath: string; mimeType: string; fileSizeBytes: number; asset: CtMediaAsset } {
  const lookup = getCtAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`Cardiac CT asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }
  const isPublished =
    lookup.caseRecord.published === true &&
    lookup.caseRecord.workflowStatus === 'Published';
  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished clinical Cardiac CT media is blocked for non-admin callers.'),
      { statusCode: 403 }
    );
  }
  const filePath = resolveSafeCtFilePath(lookup.asset);
  if (!fs.existsSync(filePath)) {
    throw Object.assign(new Error('Cardiac CT media file is missing from server storage.'), {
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

export function getLearnerCtCasesPayload(options: {
  isAdmin: boolean;
  includeUnpublished: boolean;
}): {
  cases: CardiologyCtLearnerCaseDoc[];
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
    cases: eligible.map((c) => sanitizeCtCaseForPreSubmission(c)),
    publishedCount: publishedCases.length,
    totalCatalogCount: all.length,
    isAdminPreview: options.isAdmin && options.includeUnpublished,
  };
}

export function getPublicCtMediaSummary() {
  const cases = ensureCasesLoaded();
  const allAssets = cases.flatMap((c) => c.mediaAssets);
  const cineLoops = allAssets.filter((a) => a.mediaKind === 'video');
  const staticImages = allAssets.filter((a) => a.mediaKind === 'image');
  const orderedSliceStacks = allAssets.filter((a) => a.mediaKind === 'ordered_slice_stack');
  const totalStorageBytes = allAssets.reduce((sum, a) => sum + (a.fileSizeBytes || 0), 0);

  const reconstructionViewDistribution: Partial<Record<CtReconstructionViewCode, number>> = {};
  for (const a of allAssets) {
    reconstructionViewDistribution[a.reconstructionView] =
      (reconstructionViewDistribution[a.reconstructionView] || 0) + 1;
  }

  const verifiedLicencesCount = cases.filter(
    (c) =>
      c.provenance.educationalUsePermitted &&
      c.provenance.redistributionPermitted &&
      Boolean(c.provenance.licence)
  ).length;

  const samePatientMultiViewCasesCount = cases.filter(
    (c) => c.samePatientMultiViewConfirmed && c.mediaAssets.length > 1
  ).length;

  const spatiallyCalibratedCasesCount = cases.filter((c) =>
    c.mediaAssets.some(
      (a) =>
        a.spatialCalibrationVerified &&
        a.huCalibrationVerified &&
        a.calibrationStatus === 'verified_spatial_hu_calibration'
    )
  ).length;

  const calciumScoringReadyCasesCount = cases.filter((c) => c.calciumScoringReady).length;
  const quantitativeStenosisReadyCasesCount = cases.filter((c) => c.quantitativeStenosisReady).length;
  const taviMeasurementReadyCasesCount = cases.filter((c) => c.taviMeasurementReady).length;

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
    ctPhase: '5C',
    manifestSchemaVersion: manifestMeta.schemaVersion,
    manifestGeneratedAtIso: manifestMeta.generatedAtIso,
    totalCases: cases.length,
    totalAssets: allAssets.length,
    cineLoopsCount: cineLoops.length,
    staticImagesCount: staticImages.length,
    orderedSliceStacksCount: orderedSliceStacks.length,
    availableReconstructionViews: Object.keys(
      reconstructionViewDistribution
    ) as CtReconstructionViewCode[],
    reconstructionViewDistribution,
    totalStorageBytes,
    verifiedLicencesCount,
    samePatientMultiViewCasesCount,
    spatiallyCalibratedCasesCount,
    calciumScoringReadyCasesCount,
    quantitativeStenosisReadyCasesCount,
    taviMeasurementReadyCasesCount,
    specialistReviewedCasesCount,
    publishedCasesCount,
    dicomNativeSupported: false as const,
    niftiNativeSupported: false as const,
  };
}

export function getAdminCtCasesPayload(): {
  cases: CardiologyCtCaseRecord[];
  summary: ReturnType<typeof getPublicCtMediaSummary>;
} {
  return {
    cases: ensureCasesLoaded(),
    summary: getPublicCtMediaSummary(),
  };
}

export interface AdminUploadCtMediaInput {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  diagnosticTitle: string;
  learnerSafeTitle?: string;
  category: CtDiagnosticCategory;
  difficulty: CardiologyQuestionDifficulty;
  acquisitionMode: CtAcquisitionModeCode;
  reconstructionView: CtReconstructionViewCode;
  anatomicalRegion: string;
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

export function storeAdminUploadedCtCase(
  input: AdminUploadCtMediaInput
): CardiologyCtCaseRecord {
  if (!CT_ALLOWED_MIME_TYPES.has(input.mimeType)) {
    throw Object.assign(
      new Error(
        'Unsupported format. Upload de-identified MP4, WebM, PNG, or JPEG clinical Cardiac CT media only (native DICOM and NIfTI rendering are not supported in Phase 5C).'
      ),
      { statusCode: 400 }
    );
  }
  if (input.buffer.length === 0 || input.buffer.length > CT_MAX_UPLOAD_BYTES) {
    throw Object.assign(
      new Error(
        `File size must be between 1 byte and ${Math.round(CT_MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`
      ),
      { statusCode: 400 }
    );
  }
  if (!input.deIdentificationVerified) {
    throw Object.assign(
      new Error(
        'De-identification verification must be explicitly confirmed before uploading clinical Cardiac CT media.'
      ),
      { statusCode: 400 }
    );
  }

  fs.mkdirSync(RUNTIME_UPLOADS_DIR, { recursive: true });
  const cases = ensureCasesLoaded();
  const nextIndex = cases.length + 1;
  const suffix = crypto.randomBytes(4).toString('hex');
  const caseId = `cardio_ct_case_rt_${suffix}`;
  const caseCode = `CT-CASE-${String(nextIndex).padStart(3, '0')}`;
  const assetId = `ct_asset_rt_${suffix}`;
  const ext =
    input.mimeType === 'video/mp4'
      ? '.mp4'
      : input.mimeType === 'video/webm'
      ? '.webm'
      : input.mimeType === 'image/png'
      ? '.png'
      : '.jpg';
  const opaqueFilename = `${assetId}${ext}`;

  if (!isOpaqueCtIdentifierSafe(opaqueFilename)) {
    throw Object.assign(new Error('Generated opaque Cardiac CT filename failed safety check.'), {
      statusCode: 500,
    });
  }

  const targetPath = path.resolve(RUNTIME_UPLOADS_DIR, opaqueFilename);
  const confinedPrefix = `${RUNTIME_UPLOADS_DIR}${path.sep}`;
  if (!targetPath.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('Cardiac CT upload path confinement check failed.'), {
      statusCode: 403,
    });
  }
  fs.writeFileSync(targetPath, input.buffer);

  const sha256 = crypto.createHash('sha256').update(input.buffer).digest('hex');
  const nowIso = new Date().toISOString();
  const isVideo = input.mimeType.startsWith('video/');

  const newRecord: CardiologyCtCaseRecord = {
    id: caseId,
    caseCode,
    diagnosticTitle: input.diagnosticTitle.trim(),
    learnerSafeTitle:
      input.learnerSafeTitle?.trim() ||
      `Cardiac CT Case ${String(nextIndex).padStart(3, '0')} — Diagnostic Acquisition`,
    category: input.category || 'Normal coronary CT anatomy',
    difficulty: input.difficulty || 'Advanced',
    acquisitionModesIncluded: [input.acquisitionMode || 'PROSPECTIVE_ECG_AXIAL'],
    reconstructionViewsIncluded: [input.reconstructionView || 'AXIAL_THIN'],
    clinicalContext: input.clinicalContext.trim(),
    scenarioDisclosure: CT_SIMULATED_CLINICAL_HISTORY_DISCLOSURE,
    mediaAssets: [
      {
        assetId,
        opaqueFilename,
        storageOrigin: 'ephemeral_runtime_disk',
        mediaKind: isVideo ? 'video' : 'image',
        mimeType: input.mimeType as CtSupportedMimeType,
        viewLabel: 'Uploaded Acquisition A',
        acquisitionMode: input.acquisitionMode || 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: input.reconstructionView || 'AXIAL_THIN',
        anatomicalRegion: input.anatomicalRegion.trim() || 'Coronary & structural cardiac CT',
        sliceIndex: null,
        sliceThicknessMm: null,
        tubeVoltageKvp: null,
        cardiacPhasePct: null,
        isCineLoop: isVideo,
        frameCount: null,
        durationSec: null,
        fps: null,
        originalWidth: 512,
        originalHeight: 512,
        convertedWidth: 512,
        convertedHeight: 512,
        originalFileSizeBytes: input.buffer.length,
        fileSizeBytes: input.buffer.length,
        sourceChecksumSha256: sha256,
        checksumSha256: sha256,
        conversionNotes: 'Runtime uploaded via Admin Cardiac CT Studio to ephemeral preview disk.',
        calibrationStatus: 'uncalibrated_qualitative_only',
        spatialCalibrationVerified: false,
        huCalibrationVerified: false,
        mmPerPixelX: null,
        mmPerPixelY: null,
        calibrationNotes:
          'Runtime uploaded asset stored on ephemeral preview disk (server/.ct-runtime-uploads); uncalibrated qualitative assessment only.',
      },
    ],
    storagePersistence: 'ephemeral_runtime_disk',
    originalRecordId: input.originalName.slice(0, 180),
    calciumScoringReady: false,
    quantitativeStenosisReady: false,
    taviMeasurementReady: false,
    samePatientMultiViewConfirmed: false,
    sourceFindings: 'Uploaded via Admin Cardiac CT Studio; pending specialist verification.',
    specialistInterpretation: createEmptyStructuredCtInterpretation(),
    differentialDiagnoses: [],
    referenceMeasurements: [],
    annotations: [],
    linkedQuestionIds: [],
    guidelineReferenceIds: ['scct-acc-aha-2022-cadrads2'],
    studyReferenceIds: [],
    provenance: {
      datasetName: input.datasetName.trim() || 'Admin Clinical Cardiac CT Upload',
      publicationTitle: input.datasetName.trim() || 'Admin Clinical Cardiac CT Upload',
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
      importedAtIso: nowIso,
    },
    technicalValidationPassed: true,
    specialistChecklist: {
      deIdentificationConfirmed: true,
      licenceAndAttributionConfirmed: false,
      samePatientAndViewVerified: false,
      anatomicalPlaneAndSegmentVerified: false,
      calibrationAndHuStatusConfirmed: false,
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
        note: 'Uploaded via Admin Cardiac CT Studio to ephemeral preview storage; held unpublished.',
      },
    ],
    createdBy: input.actorUid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  cases.push(newRecord);
  return newRecord;
}

export interface AdminCtCasePatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  learnerSafeTitle?: string;
  clinicalContext?: string;
  annotations?: CtAnnotation[];
  referenceMeasurements?: CtReferenceMeasurement[];
  specialistInterpretation?: StructuredCtInterpretation;
  specialistChecklist?: CardiologyCtCaseRecord['specialistChecklist'];
  suitableForExamination?: boolean;
  attributionRevealsDiagnosis?: boolean;
  samePatientMultiViewConfirmed?: boolean;
}

export function updateAdminCtCaseRecord(params: {
  caseId: string;
  patch: AdminCtCasePatch;
  actorEmail: string;
}): CardiologyCtCaseRecord {
  const cases = ensureCasesLoaded();
  const idx = cases.findIndex((c) => c.id === params.caseId);
  if (idx < 0) {
    throw Object.assign(new Error(`Cardiac CT case "${params.caseId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = cases[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !canTransitionCtWorkflow(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid Cardiac CT workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const candidate: CardiologyCtCaseRecord = {
    ...current,
    diagnosticTitle: params.patch.diagnosticTitle ?? current.diagnosticTitle,
    learnerSafeTitle: params.patch.learnerSafeTitle ?? current.learnerSafeTitle,
    clinicalContext: params.patch.clinicalContext ?? current.clinicalContext,
    annotations: params.patch.annotations ?? current.annotations,
    referenceMeasurements: params.patch.referenceMeasurements ?? current.referenceMeasurements,
    specialistInterpretation:
      params.patch.specialistInterpretation ?? current.specialistInterpretation,
    specialistChecklist: params.patch.specialistChecklist ?? current.specialistChecklist,
    suitableForExamination:
      params.patch.suitableForExamination ?? current.suitableForExamination,
    samePatientMultiViewConfirmed:
      params.patch.samePatientMultiViewConfirmed ?? current.samePatientMultiViewConfirmed,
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
    const gate = validateCtCaseForPublication(candidate);
    if (!gate.eligible) {
      throw Object.assign(
        new Error(`Cardiac CT publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  cases[idx] = candidate;
  return candidate;
}
