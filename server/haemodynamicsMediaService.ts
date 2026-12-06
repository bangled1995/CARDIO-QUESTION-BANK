/**
 * Phase 5D — Protected Server-Side Invasive Haemodynamics Media & Case Service
 *
 * Security & Governance Guarantees:
 * - Loads verified manifest from `server/private-haemodynamics-assets/haemodynamics_pilot_manifest.json`
 * - Never auto-publishes cases from manifest (forces published: false, Draft on load)
 * - Strict path confinement (`path.resolve` + `baseDir + path.sep`) blocking traversal
 * - Short-lived asset-bound HMAC-SHA256 streaming tickets (120s TTL)
 * - HTTP 206 Byte-Range streaming support for static images & videos
 * - HTTP 403 block on unpublished clinical haemodynamic media for non-admin callers
 * - Ephemeral runtime upload honesty (`server/.haemodynamics-runtime-uploads`)
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  createEmptyHaemodynamicChecklist,
  createEmptyStructuredHaemodynamicInterpretation,
  HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
  type HaemodynamicCaseCategory,
  type HaemodynamicClinicalCase,
  type HaemodynamicLearnerSafeCase,
  type HaemodynamicMediaAssetRecord,
  type HaemodynamicPilotManifest,
  type HaemodynamicPressureChannel,
  type HaemodynamicReviewChecklist,
  type HaemodynamicStructuredInterpretation,
  type HaemodynamicWaveformAnnotation,
} from '../src/types/haemodynamics.ts';
import type {
  CardiologyContentWorkflowStatus,
  CardiologyQuestionDifficulty,
} from '../src/types/cardiology.ts';
import {
  appendHaemoApprovalEntry,
  evaluateHaemodynamicCasePublicationEligibility,
  hasDiagnosticSpoilerInIdentifier,
  isHaemoTransitionAllowed,
  sanitizeHaemodynamicCaseForLearner,
} from '../src/utils/haemodynamicsGovernance.ts';

export const HAEMO_MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB max single upload
export const HAEMO_ALLOWED_MIME_TYPES = new Set<string>([
  'image/png',
  'image/jpeg',
  'video/mp4',
  'video/webm',
]);

const BUNDLED_ASSETS_DIR = path.resolve(process.cwd(), 'server', 'private-haemodynamics-assets');
const RUNTIME_UPLOADS_DIR = path.resolve(
  process.cwd(),
  'server',
  '.haemodynamics-runtime-uploads'
);
const MANIFEST_PATH = path.join(BUNDLED_ASSETS_DIR, 'haemodynamics_pilot_manifest.json');

const STREAM_TICKET_SECRET =
  process.env.HAEMO_STREAM_TICKET_SECRET || crypto.randomBytes(32).toString('hex');
const STREAM_TICKET_TTL_MS = 120_000; // 120 seconds

let inMemoryCases: HaemodynamicClinicalCase[] | null = null;
let manifestMeta = {
  schemaVersion: '1.0.0-phase5d',
  generatedAtIso: new Date().toISOString(),
};

function ensureCasesLoaded(): HaemodynamicClinicalCase[] {
  if (inMemoryCases !== null) return inMemoryCases;
  if (!fs.existsSync(MANIFEST_PATH)) {
    inMemoryCases = [];
    return inMemoryCases;
  }

  try {
    const raw = fs.readFileSync(MANIFEST_PATH, 'utf8');
    const parsed = JSON.parse(raw) as HaemodynamicPilotManifest;
    manifestMeta = {
      schemaVersion: parsed.schemaVersion || '1.0.0-phase5d',
      generatedAtIso: parsed.generatedAtIso || new Date().toISOString(),
    };
    inMemoryCases = Array.isArray(parsed.cases)
      ? parsed.cases.map((c) => ({
          ...c,
          published: false,
          workflowStatus: c.workflowStatus === 'Published' ? 'Draft' : c.workflowStatus,
        }))
      : [];
  } catch (err) {
    console.error('Failed to load haemodynamics_pilot_manifest.json:', err);
    inMemoryCases = [];
  }
  return inMemoryCases;
}

export function resetHaemoCasesCacheForTests(): void {
  inMemoryCases = null;
}

export function getAllHaemoCasesInternal(): HaemodynamicClinicalCase[] {
  return ensureCasesLoaded();
}

export function getHaemoCaseByIdInternal(caseId: string): HaemodynamicClinicalCase | undefined {
  return ensureCasesLoaded().find((c) => c.id === caseId);
}

export function getHaemoAssetRecord(assetId: string): {
  caseRecord: HaemodynamicClinicalCase;
  asset: HaemodynamicMediaAssetRecord;
} | null {
  for (const c of ensureCasesLoaded()) {
    const found = c.mediaAssets.find((a) => a.assetId === assetId);
    if (found) return { caseRecord: c, asset: found };
  }
  return null;
}

export function resolveSafeHaemoFilePath(asset: HaemodynamicMediaAssetRecord): string {
  const baseDir =
    asset.storageOrigin === 'ephemeral_runtime_upload'
      ? RUNTIME_UPLOADS_DIR
      : BUNDLED_ASSETS_DIR;

  const safeFilename = path.basename(asset.opaqueFilename);
  if (safeFilename !== asset.opaqueFilename || safeFilename.includes('..') || !safeFilename) {
    throw Object.assign(new Error('Invalid opaque haemodynamic media filename.'), {
      statusCode: 400,
    });
  }

  const resolved = path.resolve(baseDir, safeFilename);
  const confinedPrefix = baseDir.endsWith(path.sep) ? baseDir : `${baseDir}${path.sep}`;
  if (!resolved.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('Haemodynamic media path traversal blocked.'), {
      statusCode: 403,
    });
  }
  return resolved;
}

export function issueHaemoStreamTicket(params: {
  assetId: string;
  isAdmin: boolean;
  uid?: string;
}): { token: string; expiresAtMs: number; streamUrl: string } {
  const lookup = getHaemoAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`Haemodynamic asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }

  const isPublished =
    lookup.caseRecord.published === true && lookup.caseRecord.workflowStatus === 'Published';

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error(
        'Access denied: unpublished clinical haemodynamic media requires verified administrator approval.'
      ),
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
    streamUrl: `/api/cardiology/haemodynamics-assets/${encodeURIComponent(
      params.assetId
    )}/stream?ticket=${encodeURIComponent(token)}`,
  };
}

export function verifyHaemoStreamTicket(
  token: string,
  expectedAssetId: string
): { valid: boolean; isAdmin: boolean; reason?: string } {
  if (!token || !token.includes('.')) {
    return { valid: false, isAdmin: false, reason: 'Missing or malformed haemodynamics streaming ticket.' };
  }
  const [payloadB64, providedSig] = token.split('.');
  if (!payloadB64 || !providedSig) {
    return { valid: false, isAdmin: false, reason: 'Invalid haemodynamics streaming ticket format.' };
  }
  let payload: string;
  try {
    payload = Buffer.from(payloadB64, 'base64url').toString('utf8');
  } catch {
    return { valid: false, isAdmin: false, reason: 'Corrupted haemodynamics streaming ticket.' };
  }

  const expectedSig = crypto
    .createHmac('sha256', STREAM_TICKET_SECRET)
    .update(payload)
    .digest('base64url');

  const sigA = Buffer.from(providedSig);
  const sigB = Buffer.from(expectedSig);
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return { valid: false, isAdmin: false, reason: 'Haemodynamics streaming ticket signature invalid.' };
  }

  const [assetId, scope, expStr] = payload.split('|');
  const expMs = Number(expStr);
  if (assetId !== expectedAssetId) {
    return { valid: false, isAdmin: false, reason: 'Haemodynamics streaming ticket asset mismatch.' };
  }
  if (!Number.isFinite(expMs) || Date.now() > expMs) {
    return { valid: false, isAdmin: false, reason: 'Haemodynamics streaming ticket expired.' };
  }

  return { valid: true, isAdmin: scope === 'admin' };
}

export function parseHaemoByteRange(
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

export function resolveHaemoAssetForStreaming(params: {
  assetId: string;
  isAdmin: boolean;
}): { filePath: string; mimeType: string; fileSizeBytes: number; asset: HaemodynamicMediaAssetRecord } {
  const lookup = getHaemoAssetRecord(params.assetId);
  if (!lookup) {
    throw Object.assign(new Error(`Haemodynamic asset "${params.assetId}" not found.`), {
      statusCode: 404,
    });
  }
  const isPublished =
    lookup.caseRecord.published === true && lookup.caseRecord.workflowStatus === 'Published';
  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error(
        'Access denied: unpublished clinical haemodynamic media is blocked for non-admin callers.'
      ),
      { statusCode: 403 }
    );
  }
  const filePath = resolveSafeHaemoFilePath(lookup.asset);
  if (!fs.existsSync(filePath)) {
    throw Object.assign(new Error('Haemodynamic media file is missing from server storage.'), {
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

export function getLearnerHaemoCasesPayload(options: {
  isAdmin: boolean;
  includeUnpublished: boolean;
}): {
  cases: HaemodynamicLearnerSafeCase[];
  publishedCount: number;
  totalCatalogCount: number;
  isAdminPreview: boolean;
} {
  const all = ensureCasesLoaded();
  const publishedCases = all.filter(
    (c) => c.published === true && c.workflowStatus === 'Published'
  );
  const eligible = options.isAdmin && options.includeUnpublished ? all : publishedCases;

  return {
    cases: eligible.map((c) => sanitizeHaemodynamicCaseForLearner(c)),
    publishedCount: publishedCases.length,
    totalCatalogCount: all.length,
    isAdminPreview: options.isAdmin && options.includeUnpublished,
  };
}

export function getPublicHaemoMediaSummary() {
  const cases = ensureCasesLoaded();
  const allAssets = cases.flatMap((c) => c.mediaAssets);
  const numericalRecordingsCount = allAssets.filter((a) => a.mediaKind === 'numerical_recording').length;
  const staticImagesCount = allAssets.filter((a) => a.mediaKind === 'image').length;
  const videosCount = allAssets.filter((a) => a.mediaKind === 'video').length;
  const totalStorageBytes = allAssets.reduce((sum, a) => sum + (a.fileSizeBytes || 0), 0);

  return {
    haemodynamicsPhase: '5D',
    manifestSchemaVersion: manifestMeta.schemaVersion,
    manifestGeneratedAtIso: manifestMeta.generatedAtIso,
    totalCases: cases.length,
    totalAssets: allAssets.length,
    numericalRecordingsCount,
    staticImagesCount,
    videosCount,
    totalStorageBytes,
    pressureCalibratedCasesCount: cases.filter((c) => c.pressureCalibrated).length,
    timeCalibratedCasesCount: cases.filter((c) => c.timeCalibrated).length,
    simultaneousMultichannelCasesCount: cases.filter((c) => c.simultaneousMultichannel).length,
    ecgLinkedCasesCount: cases.filter((c) => c.ecgLinked).length,
    respiratoryLinkedCasesCount: cases.filter((c) => c.respiratoryLinked).length,
    quantitativeMeasurementReadyCasesCount: cases.filter((c) => c.quantitativeMeasurementReady).length,
    specialistReviewedCasesCount: cases.filter(
      (c) =>
        c.specialistReviewed ||
        c.workflowStatus === 'Approved' ||
        c.workflowStatus === 'Published'
    ).length,
    publishedCasesCount: cases.filter(
      (c) => c.published === true && c.workflowStatus === 'Published'
    ).length,
  };
}

export function getAdminHaemoCasesPayload(): {
  cases: HaemodynamicClinicalCase[];
  summary: ReturnType<typeof getPublicHaemoMediaSummary>;
} {
  return {
    cases: ensureCasesLoaded(),
    summary: getPublicHaemoMediaSummary(),
  };
}

export interface AdminUploadHaemoMediaInput {
  buffer: Buffer;
  originalName: string;
  mimeType: string;
  diagnosticTitle: string;
  learnerSafeTitle?: string;
  category: HaemodynamicCaseCategory;
  difficulty: CardiologyQuestionDifficulty;
  pressureChannels: HaemodynamicPressureChannel[];
  clinicalContext: string;
  originalSource: string;
  sourceUrl: string;
  exactLicence: string;
  authorAttribution: string;
  attributionRevealsDiagnosis: boolean;
  deIdentificationVerified: boolean;
  actorUid: string;
  actorEmail: string;
}

export function storeAdminUploadedHaemoCase(
  input: AdminUploadHaemoMediaInput
): HaemodynamicClinicalCase {
  if (!HAEMO_ALLOWED_MIME_TYPES.has(input.mimeType)) {
    throw Object.assign(
      new Error('Unsupported format. Upload de-identified PNG, JPEG, MP4, or WebM clinical waveform media only.'),
      { statusCode: 400 }
    );
  }
  if (input.buffer.length === 0 || input.buffer.length > HAEMO_MAX_UPLOAD_BYTES) {
    throw Object.assign(
      new Error(
        `File size must be between 1 byte and ${Math.round(HAEMO_MAX_UPLOAD_BYTES / (1024 * 1024))} MB.`
      ),
      { statusCode: 400 }
    );
  }
  if (!input.deIdentificationVerified) {
    throw Object.assign(
      new Error('De-identification verification must be confirmed before uploading clinical haemodynamic media.'),
      { statusCode: 400 }
    );
  }

  fs.mkdirSync(RUNTIME_UPLOADS_DIR, { recursive: true });
  const cases = ensureCasesLoaded();
  const nextIndex = cases.length + 1;
  const suffix = crypto.randomBytes(4).toString('hex');
  const caseId = `cardio_haemo_case_rt_${suffix}`;
  const caseCode = `HAEMO-CASE-${String(nextIndex).padStart(3, '0')}`;
  const assetId = `haemo_asset_rt_${suffix}`;
  const ext =
    input.mimeType === 'video/mp4'
      ? '.mp4'
      : input.mimeType === 'video/webm'
      ? '.webm'
      : input.mimeType === 'image/png'
      ? '.png'
      : '.jpg';
  const opaqueFilename = `${assetId}${ext}`;

  if (hasDiagnosticSpoilerInIdentifier(opaqueFilename)) {
    throw Object.assign(new Error('Generated opaque filename failed spoiler check.'), {
      statusCode: 500,
    });
  }

  const targetPath = path.resolve(RUNTIME_UPLOADS_DIR, opaqueFilename);
  const confinedPrefix = `${RUNTIME_UPLOADS_DIR}${path.sep}`;
  if (!targetPath.startsWith(confinedPrefix)) {
    throw Object.assign(new Error('Haemodynamics upload path confinement failed.'), {
      statusCode: 403,
    });
  }
  fs.writeFileSync(targetPath, input.buffer);

  const sha256 = crypto.createHash('sha256').update(input.buffer).digest('hex');
  const nowIso = new Date().toISOString();
  const isVideo = input.mimeType.startsWith('video/');

  const newRecord: HaemodynamicClinicalCase = {
    id: caseId,
    caseCode,
    diagnosticTitle: input.diagnosticTitle.trim(),
    learnerSafeTitle:
      input.learnerSafeTitle?.trim() ||
      `Haemodynamic Case ${String(nextIndex).padStart(3, '0')} — Pressure Recording`,
    category: input.category || 'Normal or reference catheterisation',
    difficulty: input.difficulty || 'Advanced',
    clinicalContext: input.clinicalContext.trim(),
    scenarioDisclosure: HAEMO_SIMULATED_CLINICAL_DISCLOSURE,
    mediaAssets: [
      {
        assetId,
        opaqueFilename,
        storageOrigin: 'ephemeral_runtime_upload',
        mediaKind: isVideo ? 'video' : 'image',
        mimeType: input.mimeType,
        viewLabel: 'Uploaded Recording A',
        pressureChannels: input.pressureChannels.length ? input.pressureChannels : ['PA'],
        pressureUnits: 'uncalibrated_image_pixels',
        timeCalibration: null,
        samplingFrequencyHz: null,
        respiratoryReferenceAvailable: false,
        ecgReferenceAvailable: false,
        simultaneousAcquisition: input.pressureChannels.length > 1,
        originalWidth: null,
        originalHeight: null,
        fileSizeBytes: input.buffer.length,
        originalFileSizeBytes: input.buffer.length,
        sourceChecksumSha256: sha256,
        checksumSha256: sha256,
        calibrationStatus: 'uncalibrated_qualitative_only',
        pressureCalibrationVerified: false,
        timeCalibrationVerified: false,
        calibrationNotes:
          'Uploaded via Admin Haemodynamics Studio to ephemeral preview disk; qualitative assessment only.',
      },
    ],
    storagePersistence: 'ephemeral_runtime_upload',
    quantitativeMeasurementReady: false,
    pressureCalibrated: false,
    timeCalibrated: false,
    simultaneousMultichannel: input.pressureChannels.length > 1,
    ecgLinked: false,
    respiratoryLinked: false,
    sourceFindings: 'Uploaded via Admin Haemodynamics Studio; pending specialist verification.',
    specialistInterpretation: createEmptyStructuredHaemodynamicInterpretation(),
    differentialDiagnoses: [],
    guidelineReferenceIds: ['esc-ers-2022-ph'],
    studyReferenceIds: [],
    annotations: [],
    provenance: {
      originalSource: input.originalSource.trim() || 'Admin Haemodynamics Upload',
      sourceUrl: input.sourceUrl.trim(),
      authorAttribution: input.authorAttribution.trim() || input.actorEmail,
      publicationTitle: input.originalName.slice(0, 180),
      doi: null,
      exactLicence: input.exactLicence.trim() || 'Institutional Educational Licence',
      licenceUrl: '',
      redistributionPermission: true,
      modificationPermission: false,
      shareAlikeRequired: /sa\b|share-?alike/i.test(input.exactLicence),
      deIdentificationStatus: 'Verified De-Identified',
      attributionRevealsDiagnosis: Boolean(input.attributionRevealsDiagnosis),
      samePatientLinkage: true,
      simultaneousAcquisitionStatus:
        input.pressureChannels.length > 1 ? 'confirmed_simultaneous' : 'sequential_single_channel',
      technicalValidationStatus: 'Passed',
      specialistValidationStatus: 'Pending Specialist Validation',
      storagePersistence: 'ephemeral_runtime_upload',
      ingestedAtIso: nowIso,
    },
    workflowStatus: 'Draft',
    published: false,
    examinationSuitability: input.attributionRevealsDiagnosis
      ? 'teaching_only'
      : 'exam_eligible_after_specialist_approval',
    reviewChecklist: createEmptyHaemodynamicChecklist(),
    specialistReviewed: false,
    version: 1,
    approvalHistory: [
      {
        action: 'imported',
        timestampIso: nowIso,
        actorEmail: input.actorEmail,
        actorUid: input.actorUid,
        fromStatus: 'Imported',
        toStatus: 'Draft',
        notes: 'Uploaded via Admin Haemodynamics Studio to ephemeral preview storage; held unpublished.',
      },
    ],
    createdBy: input.actorUid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  cases.push(newRecord);
  return newRecord;
}

export interface AdminHaemoCasePatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  learnerSafeTitle?: string;
  clinicalContext?: string;
  annotations?: HaemodynamicWaveformAnnotation[];
  specialistInterpretation?: HaemodynamicStructuredInterpretation;
  reviewChecklist?: HaemodynamicReviewChecklist;
  specialistReviewed?: boolean;
  attributionRevealsDiagnosis?: boolean;
}

export function updateAdminHaemoCaseRecord(params: {
  caseId: string;
  patch: AdminHaemoCasePatch;
  actorEmail: string;
}): HaemodynamicClinicalCase {
  const cases = ensureCasesLoaded();
  const idx = cases.findIndex((c) => c.id === params.caseId);
  if (idx < 0) {
    throw Object.assign(new Error(`Haemodynamics case "${params.caseId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = cases[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !isHaemoTransitionAllowed(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid haemodynamics workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const nextAttributionReveals =
    params.patch.attributionRevealsDiagnosis ?? current.provenance.attributionRevealsDiagnosis;
  const nextSpecialistReviewed = params.patch.specialistReviewed ?? current.specialistReviewed;

  const candidate: HaemodynamicClinicalCase = {
    ...current,
    diagnosticTitle: params.patch.diagnosticTitle ?? current.diagnosticTitle,
    learnerSafeTitle: params.patch.learnerSafeTitle ?? current.learnerSafeTitle,
    clinicalContext: params.patch.clinicalContext ?? current.clinicalContext,
    annotations: params.patch.annotations ?? current.annotations,
    specialistInterpretation:
      params.patch.specialistInterpretation ?? current.specialistInterpretation,
    reviewChecklist: params.patch.reviewChecklist ?? current.reviewChecklist,
    specialistReviewed: nextSpecialistReviewed,
    examinationSuitability: nextAttributionReveals
      ? 'teaching_only'
      : 'exam_eligible_after_specialist_approval',
    provenance: {
      ...current.provenance,
      attributionRevealsDiagnosis: nextAttributionReveals,
      specialistValidationStatus: nextSpecialistReviewed
        ? 'Validated'
        : current.provenance.specialistValidationStatus,
    },
    reviewNotes: params.patch.reviewNotes ?? current.reviewNotes,
    reviewedBy: params.actorEmail,
    workflowStatus: nextStatus,
    published: nextStatus === 'Published',
    version: current.version + 1,
    updatedAtIso: nowIso,
    approvalHistory: appendHaemoApprovalEntry(current.approvalHistory, {
      action:
        nextStatus === 'Published'
          ? 'published'
          : nextStatus === 'Approved'
          ? 'approved'
          : nextStatus === 'Returned for Revision'
          ? 'returned_for_revision'
          : nextStatus === 'Specialist Review'
          ? 'submitted_review'
          : nextStatus === 'Evidence Verification'
          ? 'submitted_evidence'
          : 'edited',
      timestampIso: nowIso,
      actorEmail: params.actorEmail,
      actorUid: params.actorEmail,
      fromStatus: current.workflowStatus,
      toStatus: nextStatus,
      notes: params.patch.reviewNotes || `Updated by ${params.actorEmail}`,
    }),
  };

  if (candidate.published) {
    const gate = evaluateHaemodynamicCasePublicationEligibility(candidate);
    if (!gate.eligible) {
      throw Object.assign(
        new Error(`Haemodynamics case publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  cases[idx] = candidate;
  return candidate;
}
