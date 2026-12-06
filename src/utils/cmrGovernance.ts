/**
 * Phase 5B: Cardiac MRI Governance, Pre-Submission Sanitization,
 * Coordinate Transformation & Publication Gate Utilities
 */

import type { CardiologyContentWorkflowStatus } from '../types/cardiology.ts';
import type {
  CardiologyCmrCaseRecord,
  CardiologyCmrLearnerCaseDoc,
  CmrAnnotation,
  CmrOverlayPoint,
  CmrPilotQuestionRecord,
  SanitizedPreSubmissionCmrQuestion,
} from '../types/cmr.ts';

const DIAGNOSTIC_SPOILER_PATTERNS = [
  /infarct/i,
  /scar/i,
  /myocarditis/i,
  /amyloid/i,
  /sarcoid/i,
  /hypertrophic/i,
  /hcm/i,
  /dcm/i,
  /dilated/i,
  /arvc/i,
  /arvd/i,
  /arrhythmogenic/i,
  /constrictive/i,
  /pericarditis/i,
  /danon/i,
  /fabry/i,
  /dressler/i,
  /rupture/i,
  /takotsubo/i,
  /pheochromocytoma/i,
  /normal_heart/i,
];

export function isOpaqueCmrIdentifierSafe(identifier: string): boolean {
  if (!identifier || identifier.trim().length < 3) return false;
  return !DIAGNOSTIC_SPOILER_PATTERNS.some((re) => re.test(identifier));
}

const ALLOWED_CMR_WORKFLOW_TRANSITIONS: Record<
  CardiologyContentWorkflowStatus,
  CardiologyContentWorkflowStatus[]
> = {
  Imported: ['Technical Validation', 'Draft', 'Rejected', 'Withdrawn'],
  'Technical Validation': ['Draft', 'Returned for Revision', 'Rejected', 'Withdrawn'],
  Draft: ['Evidence Verification', 'Returned for Revision', 'Rejected', 'Withdrawn'],
  'Evidence Verification': ['Specialist Review', 'Returned for Revision', 'Rejected', 'Withdrawn'],
  'Specialist Review': ['Approved', 'Returned for Revision', 'Rejected', 'Withdrawn'],
  Approved: ['Published', 'Returned for Revision', 'Withdrawn'],
  Published: ['Withdrawn', 'Returned for Revision'],
  'Returned for Revision': ['Draft', 'Evidence Verification', 'Rejected', 'Withdrawn'],
  Rejected: ['Draft'],
  Withdrawn: ['Draft'],
};

export function canTransitionCmrWorkflow(
  fromStatus: CardiologyContentWorkflowStatus,
  toStatus: CardiologyContentWorkflowStatus
): boolean {
  if (fromStatus === toStatus) return true;
  return (ALLOWED_CMR_WORKFLOW_TRANSITIONS[fromStatus] || []).includes(toStatus);
}

/**
 * Transform original image pixel coordinates into displayed viewport coordinates
 * preserving accuracy across zoom, pan, and responsive aspect-ratio scaling.
 */
export function transformCmrSourcePointToViewport(params: {
  pointPx: CmrOverlayPoint;
  sourceWidthPx: number;
  sourceHeightPx: number;
  displayWidthPx: number;
  displayHeightPx: number;
  zoom?: number;
  panX?: number;
  panY?: number;
}): { x: number; y: number } {
  const safeSrcW = Math.max(1, params.sourceWidthPx);
  const safeSrcH = Math.max(1, params.sourceHeightPx);
  const clampedX = Math.min(safeSrcW, Math.max(0, params.pointPx.xPx));
  const clampedY = Math.min(safeSrcH, Math.max(0, params.pointPx.yPx));
  const zoom = params.zoom ?? 1;
  const panX = params.panX ?? 0;
  const panY = params.panY ?? 0;

  const baseX = (clampedX / safeSrcW) * params.displayWidthPx;
  const baseY = (clampedY / safeSrcH) * params.displayHeightPx;

  const cx = params.displayWidthPx / 2;
  const cy = params.displayHeightPx / 2;

  return {
    x: cx + (baseX - cx) * zoom + panX,
    y: cy + (baseY - cy) * zoom + panY,
  };
}

/**
 * Inverse transform: convert pointer display coordinates back to original image pixels
 * so authored contours and annotations remain invariant to viewport size and zoom.
 */
export function transformCmrViewportPointToSource(params: {
  viewportX: number;
  viewportY: number;
  sourceWidthPx: number;
  sourceHeightPx: number;
  displayWidthPx: number;
  displayHeightPx: number;
  zoom?: number;
  panX?: number;
  panY?: number;
}): CmrOverlayPoint {
  const safeDispW = Math.max(1, params.displayWidthPx);
  const safeDispH = Math.max(1, params.displayHeightPx);
  const zoom = Math.max(0.1, params.zoom ?? 1);
  const panX = params.panX ?? 0;
  const panY = params.panY ?? 0;

  const cx = safeDispW / 2;
  const cy = safeDispH / 2;

  const baseX = (params.viewportX - panX - cx) / zoom + cx;
  const baseY = (params.viewportY - panY - cy) / zoom + cy;

  return {
    xPx: Math.min(params.sourceWidthPx, Math.max(0, (baseX / safeDispW) * params.sourceWidthPx)),
    yPx: Math.min(params.sourceHeightPx, Math.max(0, (baseY / safeDispH) * params.sourceHeightPx)),
  };
}

export function filterNonSpoilerCmrAnnotations(
  annotations: CmrAnnotation[]
): CmrAnnotation[] {
  return (annotations || []).filter((a) => a.revealsDiagnosis === false);
}

export function sanitizeCmrCaseForPreSubmission(
  caseRecord: CardiologyCmrCaseRecord
): CardiologyCmrLearnerCaseDoc {
  const hasVerifiedSpatialCalibration = caseRecord.mediaAssets.some(
    (a) => a.spatialCalibrationVerified && a.calibrationStatus === 'verified_spatial_calibration'
  );

  const preSubmissionLicenceNote = caseRecord.provenance.attributionRevealsDiagnosis
    ? `Open-licensed clinical CMR (${caseRecord.provenance.licence}). Source citation withheld during teaching exercise because the publication title discloses the diagnosis; full licence attribution is displayed immediately after submission (classified teaching-only per licence compliance).`
    : `${caseRecord.provenance.licence} — ${caseRecord.provenance.attributionText}`;

  return {
    id: caseRecord.id,
    caseCode: caseRecord.caseCode,
    learnerSafeTitle: caseRecord.learnerSafeTitle,
    category: caseRecord.category,
    difficulty: caseRecord.difficulty,
    sequencesIncluded: [...caseRecord.sequencesIncluded],
    planesIncluded: [...caseRecord.planesIncluded],
    clinicalContext: caseRecord.clinicalContext,
    scenarioDisclosure: caseRecord.scenarioDisclosure,
    mediaAssets: caseRecord.mediaAssets.map((a) => ({ ...a })),
    nonSpoilerAnnotations: filterNonSpoilerCmrAnnotations(caseRecord.annotations),
    fieldStrengthTesla: caseRecord.fieldStrengthTesla,
    hasVerifiedSpatialCalibration,
    volumetryReady: caseRecord.volumetryReady,
    mappingReady: caseRecord.mappingReady,
    flowMeasurementReady: caseRecord.flowMeasurementReady,
    samePatientMultiSequenceConfirmed: caseRecord.samePatientMultiSequenceConfirmed,
    suitableForExamination: caseRecord.suitableForExamination,
    preSubmissionLicenceNote,
    attributionRevealsDiagnosis: caseRecord.provenance.attributionRevealsDiagnosis,
    workflowStatus: caseRecord.workflowStatus,
    published: caseRecord.published,
    version: caseRecord.version,
    updatedAtIso: caseRecord.updatedAtIso,
  };
}

export function sanitizeCmrQuestionForPreSubmission(
  question: CmrPilotQuestionRecord,
  linkedCase: CardiologyCmrCaseRecord | null
): SanitizedPreSubmissionCmrQuestion {
  const preSubmissionLicenceNote = linkedCase
    ? linkedCase.provenance.attributionRevealsDiagnosis
      ? `Authentic clinical CMR (${linkedCase.provenance.licence}). Full source attribution is shown post-submission because the publication title reveals the diagnosis (teaching-only item).`
      : `${linkedCase.provenance.licence} — ${linkedCase.provenance.attributionText}`
    : 'Original Cardiology Masterclass educational item — no external patient media attached.';

  return {
    id: question.id,
    modality: 'cmr',
    learnerSafeCode: question.learnerSafeCode,
    cmrDomain: question.cmrDomain,
    cmrCurriculumCategory: question.cmrCurriculumCategory,
    category: question.category,
    subcategory: question.subcategory,
    difficulty: question.difficulty,
    questionType: question.questionType,
    guidelineFramework: question.guidelineFramework,
    estimatedTimeSec: question.estimatedTimeSec,
    mediaBasedQuestion: question.mediaBasedQuestion,
    linkedCmrCaseId: question.linkedCmrCaseId,
    linkedCmrCaseCode: question.linkedCmrCaseCode,
    linkedMediaAssets: linkedCase ? linkedCase.mediaAssets.map((a) => ({ ...a })) : [],
    mediaCalibrationStatus: question.mediaCalibrationStatus,
    clinicalVignette: question.clinicalVignette,
    scenarioDisclosure: question.scenarioDisclosure,
    options: [...question.options] as [string, string, string, string, string],
    nonSpoilerAnnotations: linkedCase
      ? filterNonSpoilerCmrAnnotations(linkedCase.annotations)
      : [],
    preSubmissionLicenceNote,
    attributionRevealsDiagnosis: question.attributionRevealsDiagnosis,
    examinationSuitability: question.examinationSuitability,
    draftCompletenessStatus: question.draftCompletenessStatus,
    workflowStatus: question.workflowStatus,
    published: question.published,
    version: question.version,
    updatedAtIso: question.updatedAtIso,
  };
}

export function validateCmrCaseForPublication(caseRecord: CardiologyCmrCaseRecord): {
  eligible: boolean;
  blockers: string[];
} {
  const blockers: string[] = [];

  if (!isOpaqueCmrIdentifierSafe(caseRecord.caseCode)) {
    blockers.push('Case code must be opaque and free of diagnostic spoilers.');
  }
  if (!caseRecord.mediaAssets.length) {
    blockers.push('At least one verified clinical CMR media asset is required.');
  }
  for (const a of caseRecord.mediaAssets) {
    if (!isOpaqueCmrIdentifierSafe(a.opaqueFilename) || !isOpaqueCmrIdentifierSafe(a.assetId)) {
      blockers.push(`Media asset ${a.assetId} filename/ID contains diagnostic keywords.`);
    }
  }
  if (!caseRecord.provenance.deIdentificationVerified) {
    blockers.push('De-identification verification must be confirmed.');
  }
  if (!caseRecord.provenance.licence || !caseRecord.provenance.educationalUsePermitted || !caseRecord.provenance.redistributionPermitted) {
    blockers.push('Verified licence with educational and web-redistribution permissions is required.');
  }
  if (!caseRecord.technicalValidationPassed) {
    blockers.push('Technical validation must pass before publication.');
  }
  const c = caseRecord.specialistChecklist;
  if (!c.deIdentificationConfirmed) blockers.push('Checklist: De-identification not confirmed by specialist.');
  if (!c.licenceAndAttributionConfirmed) blockers.push('Checklist: Licence & attribution not confirmed by specialist.');
  if (!c.samePatientAndSequenceVerified) blockers.push('Checklist: Same-patient linkage & sequences not verified.');
  if (!c.planeAndSliceOrderVerified) blockers.push('Checklist: Imaging planes & slice order not verified.');
  if (!c.calibrationStatusConfirmed) blockers.push('Checklist: Calibration status not confirmed.');
  if (!c.specialistInterpretationVerified) blockers.push('Checklist: Specialist clinical interpretation not confirmed.');
  if (!caseRecord.reviewedBy || caseRecord.reviewedBy.trim().length < 3) {
    blockers.push('Named consultant CMR specialist reviewer attribution is required.');
  }
  if (caseRecord.workflowStatus !== 'Approved' && caseRecord.workflowStatus !== 'Published') {
    blockers.push('Case must reach Approved stage before Published transition.');
  }

  return { eligible: blockers.length === 0, blockers };
}

export function validateCmrQuestionForPublication(
  question: CmrPilotQuestionRecord,
  linkedCase: CardiologyCmrCaseRecord | null
): {
  eligible: boolean;
  blockers: string[];
} {
  const blockers: string[] = [];

  if (question.draftCompletenessStatus !== 'complete_draft') {
    blockers.push('Incomplete visual templates cannot be approved or published.');
  }
  if (question.requiresVisualFrameVerification && !question.specialistVisualVerified) {
    blockers.push('Consultant CMR specialist visual frame verification is required.');
  }
  if (question.mediaBasedQuestion && !linkedCase) {
    blockers.push('Media-based CMR question must reference an existing clinical CMR case.');
  }
  if (linkedCase && (!linkedCase.published || linkedCase.workflowStatus !== 'Published')) {
    blockers.push('Dual publication rule: linked CMR clinical case must be Published first.');
  }
  if (
    question.requiresQuantitativeCalibration &&
    question.mediaCalibrationStatus !== 'verified_spatial_calibration'
  ) {
    blockers.push(
      'Calibration safeguard: quantitative measurement question blocked because clinical media lacks verified physical calibration.'
    );
  }
  if (!question.scenarioDisclosure || question.scenarioDisclosure.trim().length < 10) {
    blockers.push('Explicit scenario disclosure is mandatory.');
  }
  if (!question.guidelineReferenceIds.length) {
    blockers.push('At least one verified guideline reference is required.');
  }
  if (!question.reviewedBy || question.reviewedBy.trim().length < 3) {
    blockers.push('Named specialist reviewer attribution is required.');
  }
  if (question.workflowStatus !== 'Approved' && question.workflowStatus !== 'Published') {
    blockers.push('Question must reach Approved workflow status before publication.');
  }

  return { eligible: blockers.length === 0, blockers };
}
