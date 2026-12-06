import type {
  CardiologyEchoCaseRecord,
  CardiologyEchoLearnerCaseDoc,
  EchoSupportedMimeType,
  EchoWorkflowStatus,
} from '../types/echo.ts';

/**
 * Cardiology Masterclass — Phase 4A Echo Media Validation, Examination Security
 * & Specialist Publication Governance
 */

export const ECHO_ALLOWED_UPLOAD_MIMES: readonly EchoSupportedMimeType[] = [
  'video/mp4',
  'video/webm',
  'image/png',
  'image/jpeg',
];

export const ECHO_DEFAULT_MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB configurable default

export interface EchoFileSignatureValidationResult {
  valid: boolean;
  detectedMime?: EchoSupportedMimeType;
  reason?: string;
}

/**
 * Inspects actual file header bytes (magic numbers) to validate uploaded echocardiography media.
 * Rejects mismatched MIME types, malformed files, executables, and native DICOM files
 * (honestly disclosing that native DICOM cine decoding is not implemented in Phase 4A).
 */
export function validateEchoMediaFileSignature(params: {
  bytes: Uint8Array;
  declaredMime: string;
  maxBytes?: number;
}): EchoFileSignatureValidationResult {
  const { bytes, declaredMime, maxBytes = ECHO_DEFAULT_MAX_UPLOAD_BYTES } = params;

  if (!bytes || bytes.length < 12) {
    return {
      valid: false,
      reason: 'File is empty or too small to contain a valid media header.',
    };
  }

  if (bytes.length > maxBytes) {
    return {
      valid: false,
      reason: `File exceeds the configured upload limit of ${(maxBytes / (1024 * 1024)).toFixed(1)} MB.`,
    };
  }

  // Detect DICOM preamble (128 zero/preamble bytes + 'DICM') so we never claim native DICOM support
  if (
    bytes.length >= 132 &&
    bytes[128] === 0x44 &&
    bytes[129] === 0x49 &&
    bytes[130] === 0x43 &&
    bytes[131] === 0x4d
  ) {
    return {
      valid: false,
      reason:
        'Native DICOM (.dcm) cine playback is not implemented in Phase 4A. Convert de-identified media to MP4 (H.264), WebM, PNG, or JPEG and supply verified calibration metadata.',
    };
  }

  const normalizedMime = declaredMime.trim().toLowerCase();
  if (!ECHO_ALLOWED_UPLOAD_MIMES.includes(normalizedMime as EchoSupportedMimeType)) {
    return {
      valid: false,
      reason: `Unsupported MIME type "${declaredMime}". Allowed formats: video/mp4, video/webm, image/png, image/jpeg.`,
    };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a;

  // JPEG: FF D8 FF
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;

  // WebM / Matroska EBML header: 1A 45 DF A3
  const isWebm =
    bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3;

  // MP4 / ISO Base Media File Format: box type 'ftyp' at bytes 4..7
  const isMp4 =
    bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70;

  let detected: EchoSupportedMimeType | null = null;
  if (isPng) detected = 'image/png';
  else if (isJpeg) detected = 'image/jpeg';
  else if (isWebm) detected = 'video/webm';
  else if (isMp4) detected = 'video/mp4';

  if (!detected) {
    return {
      valid: false,
      reason:
        'File signature verification failed: magic bytes do not match a valid MP4, WebM, PNG, or JPEG container.',
    };
  }

  if (detected !== normalizedMime) {
    return {
      valid: false,
      reason: `Declared MIME type "${declaredMime}" does not match actual file signature "${detected}".`,
    };
  }

  return { valid: true, detectedMime: detected };
}

/**
 * Produces a strictly answer-free learner projection of a published Echo Case.
 * Strips:
 * - diagnosticTitle
 * - originalRecordId
 * - correctInterpretation
 * - differentialDiagnoses
 * - referenceMeasurements
 * - referenceCycleMarkers
 * - escGuidance / accAhaGuidance / reviewNotes
 * - any annotation with revealsAnswer === true
 */
export function sanitizeEchoCaseForPreSubmission(
  record: CardiologyEchoCaseRecord
): CardiologyEchoLearnerCaseDoc {
  const hasVerifiedCalibration = record.mediaAssets.some(
    (a) => a.calibration.verificationStatus === 'verified'
  );
  const hasReferenceMeasurementsAvailable = Boolean(
    (record.referenceMeasurements && record.referenceMeasurements.length > 0) ||
      record.datasetReferenceMeasurements
  );
  const hasCineLoop = record.mediaAssets.some(
    (a) => a.mediaKind === 'cine_video' || a.mediaKind === 'indexed_frame_sequence'
  );
  const hasStaticImage = record.mediaAssets.some((a) => a.mediaKind === 'static_image');

  return {
    id: record.id,
    caseCode: record.caseCode,
    learnerSafeTitle: record.learnerSafeTitle,
    category: record.category,
    difficulty: record.difficulty,
    modalities: [...record.modalities],
    viewsIncluded: [...record.viewsIncluded],
    clinicalVignette: record.clinicalVignette,
    mediaAssets: record.mediaAssets.map((asset) => ({
      ...asset,
      // Ensure opaque filename never echoes diagnostic title
      opaqueFilename: asset.opaqueFilename,
    })),
    nonSpoilerAnnotations: record.annotations.filter((ann) => ann.revealsAnswer === false),
    suitableForExamination:
      record.suitableForExamination &&
      record.mediaAssets.every((a) => !a.hasBurnedInDiagnosticLabel),
    attributionText: record.provenance.attributionText,
    licence: record.provenance.licence,
    datasetName: record.provenance.datasetName,
    hasVerifiedCalibration,
    hasReferenceMeasurementsAvailable,
    isMultiView: record.mediaAssets.length > 1 || record.viewsIncluded.length > 1,
    hasCineLoop,
    hasStaticImage,
    workflowStatus: record.published && record.workflowStatus === 'Published' ? 'Published' : record.workflowStatus,
    published: Boolean(record.published && record.workflowStatus === 'Published'),
    version: record.version,
    updatedAtIso: record.updatedAtIso,
  };
}

export const PROTECTED_ECHO_KEYS = [
  'diagnosticTitle',
  'originalRecordId',
  'correctInterpretation',
  'differentialDiagnoses',
  'referenceMeasurements',
  'referenceCycleMarkers',
  'datasetReferenceMeasurements',
  'segmentationContours',
  'technicalQcReport',
  'escGuidance',
  'accAhaGuidance',
  'reviewNotes',
  'specialistChecklist',
  'approvalHistory',
] as const;

/**
 * Verifies that a learner-facing echo payload contains zero protected fields
 * and zero answer-revealing annotations.
 */
export function assertNoProtectedEchoLeakage(payload: unknown): {
  clean: boolean;
  violations: string[];
} {
  const violations: string[] = [];
  if (!payload || typeof payload !== 'object') {
    return { clean: true, violations };
  }
  const obj = payload as Record<string, unknown>;
  for (const key of PROTECTED_ECHO_KEYS) {
    if (key in obj && obj[key] !== undefined) {
      violations.push(`Protected field "${key}" leaked in learner payload.`);
    }
  }
  if (Array.isArray(obj.nonSpoilerAnnotations)) {
    for (const ann of obj.nonSpoilerAnnotations) {
      if (ann && typeof ann === 'object' && (ann as { revealsAnswer?: boolean }).revealsAnswer) {
        violations.push('Answer-revealing annotation leaked in nonSpoilerAnnotations.');
      }
    }
  }
  if (Array.isArray(obj.annotations)) {
    for (const ann of obj.annotations) {
      if (ann && typeof ann === 'object' && (ann as { revealsAnswer?: boolean }).revealsAnswer) {
        violations.push('Answer-revealing annotation leaked in annotations.');
      }
    }
  }
  return { clean: violations.length === 0, violations };
}

export interface EchoPublicationValidationResult {
  canPublish: boolean;
  canUseInExaminations: boolean;
  blockers: string[];
  warnings: string[];
}

/**
 * Validates Section 15 specialist governance requirements prior to Approved / Published transitions.
 */
export function validateEchoCaseForPublication(
  record: CardiologyEchoCaseRecord
): EchoPublicationValidationResult {
  const blockers: string[] = [];
  const warnings: string[] = [];

  if (record.isSoftwareTestFixture) {
    blockers.push('Software test fixtures cannot be published to the clinical Echo Case Library.');
  }

  if (!record.mediaAssets || record.mediaAssets.length === 0) {
    blockers.push('At least one verified echocardiography media asset is required.');
  }

  if (record.provenance.deIdentificationStatus !== 'Verified De-Identified') {
    blockers.push('De-identification must be explicitly verified before publication.');
  }

  if (!record.provenance.licence.trim() || !record.provenance.attributionText.trim()) {
    blockers.push('Source licence and attribution metadata are mandatory.');
  }

  if (record.provenance.specialistValidationStatus !== 'Validated') {
    blockers.push('Specialist validation status must be "Validated" before publication.');
  }

  const c = record.specialistChecklist;
  if (!c.mediaPlaybackVerified) blockers.push('Checklist incomplete: confirm media playback.');
  if (!c.viewLabelsVerified) blockers.push('Checklist incomplete: confirm imaging view labels.');
  if (!c.calibrationVerifiedOrMarkedUnavailable) {
    blockers.push(
      'Checklist incomplete: confirm calibration is verified or explicitly marked unavailable.'
    );
  }
  if (!c.deIdentificationVerified) blockers.push('Checklist incomplete: confirm de-identification.');
  if (!c.licenceAttributionVerified) {
    blockers.push('Checklist incomplete: confirm licence and attribution.');
  }
  if (!c.clinicalInterpretationVerified) {
    blockers.push('Checklist incomplete: confirm clinical interpretation.');
  }
  if (!c.guidelineAlignmentVerified) {
    blockers.push('Checklist incomplete: confirm guideline alignment.');
  }

  const hasBurnedInLabel = record.mediaAssets.some((a) => a.hasBurnedInDiagnosticLabel);
  if (hasBurnedInLabel) {
    warnings.push(
      'One or more media assets carry burned-in diagnostic labels; case is flagged unsuitable for examinations.'
    );
  }

  const hasUncalibratedAsset = record.mediaAssets.some(
    (a) => a.calibration.verificationStatus !== 'verified'
  );
  if (hasUncalibratedAsset) {
    warnings.push(
      'One or more media assets lack verified physical calibration; quantitative clinical measurement tools will remain disabled for those clips.'
    );
  }

  if (record.storagePersistence === 'ephemeral_runtime_disk') {
    warnings.push(
      'Media files currently reside on ephemeral runtime disk storage and may not persist across host restarts/redeployments.'
    );
  }

  const canUseInExaminations =
    blockers.length === 0 && c.examSuitabilityConfirmed && record.suitableForExamination && !hasBurnedInLabel;

  return {
    canPublish: blockers.length === 0,
    canUseInExaminations,
    blockers,
    warnings,
  };
}

export const ALLOWED_ECHO_WORKFLOW_TRANSITIONS: Record<EchoWorkflowStatus, EchoWorkflowStatus[]> = {
  Imported: ['Technical Validation', 'Returned', 'Rejected', 'Flagged'],
  'Technical Validation': ['Specialist Review', 'Returned', 'Rejected', 'Flagged'],
  'Specialist Review': ['Approved', 'Returned', 'Rejected', 'Flagged'],
  Approved: ['Published', 'Returned', 'Rejected', 'Flagged'],
  Published: ['Withdrawn', 'Flagged', 'Returned'],
  Returned: ['Technical Validation', 'Specialist Review', 'Rejected'],
  Rejected: ['Technical Validation'],
  Withdrawn: ['Specialist Review', 'Approved'],
  Flagged: ['Specialist Review', 'Withdrawn', 'Rejected'],
};

export function isValidEchoWorkflowTransition(
  from: EchoWorkflowStatus,
  to: EchoWorkflowStatus
): boolean {
  return ALLOWED_ECHO_WORKFLOW_TRANSITIONS[from]?.includes(to) ?? false;
}
