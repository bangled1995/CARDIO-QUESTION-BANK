/**
 * Phase 5C: Cardiac CT Governance, Pre-Submission Sanitization,
 * Coordinate Transformation & Publication Gate Utilities
 */

import type { CardiologyContentWorkflowStatus } from '../types/cardiology.ts';
import type {
  CardiologyCtCaseRecord,
  CardiologyCtLearnerCaseDoc,
  CtAnnotation,
  CtOverlayPoint,
  CtPilotQuestionRecord,
  SanitizedPreSubmissionCtQuestion,
} from '../types/ct.ts';

const CT_DIAGNOSTIC_SPOILER_PATTERNS = [
  /stenosis/i,
  /occlusion/i,
  /thrombus/i,
  /aneurysm/i,
  /dissection/i,
  /anomalous/i,
  /alcapa/i,
  /bridging/i,
  /calcium/i,
  /calcified/i,
  /calcification/i,
  /stent/i,
  /bypass/i,
  /cabg/i,
  /tavi/i,
  /tavr/i,
  /bicuspid/i,
  /pericarditis/i,
  /constrictive/i,
  /tamponade/i,
  /fistula/i,
  /plaque/i,
  /infarct/i,
  /myxoma/i,
  /normal_coronary/i,
];

export function isOpaqueCtIdentifierSafe(identifier: string): boolean {
  if (!identifier || identifier.trim().length < 3) return false;
  return !CT_DIAGNOSTIC_SPOILER_PATTERNS.some((re) => re.test(identifier));
}

const ALLOWED_CT_WORKFLOW_TRANSITIONS: Record<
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

export function canTransitionCtWorkflow(
  fromStatus: CardiologyContentWorkflowStatus,
  toStatus: CardiologyContentWorkflowStatus
): boolean {
  if (fromStatus === toStatus) return true;
  return (ALLOWED_CT_WORKFLOW_TRANSITIONS[fromStatus] || []).includes(toStatus);
}

/**
 * Transform original image pixel coordinates into displayed viewport coordinates
 * preserving accuracy across zoom, pan, and responsive aspect-ratio scaling.
 */
export function transformCtSourcePointToViewport(params: {
  pointPx: CtOverlayPoint;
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
 * so authored markers remain invariant to viewport size and zoom.
 */
export function transformCtViewportPointToSource(params: {
  viewportX: number;
  viewportY: number;
  sourceWidthPx: number;
  sourceHeightPx: number;
  displayWidthPx: number;
  displayHeightPx: number;
  zoom?: number;
  panX?: number;
  panY?: number;
}): CtOverlayPoint {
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

export function filterNonSpoilerCtAnnotations(annotations: CtAnnotation[]): CtAnnotation[] {
  return (annotations || []).filter((a) => a.revealsDiagnosis === false);
}

export function sanitizeCtCaseForPreSubmission(
  caseRecord: CardiologyCtCaseRecord
): CardiologyCtLearnerCaseDoc {
  const hasVerifiedSpatialHuCalibration = caseRecord.mediaAssets.some(
    (a) =>
      a.spatialCalibrationVerified &&
      a.huCalibrationVerified &&
      a.calibrationStatus === 'verified_spatial_hu_calibration'
  );

  const preSubmissionLicenceNote = caseRecord.provenance.attributionRevealsDiagnosis
    ? `Open-licensed clinical Cardiac CT (${caseRecord.provenance.licence}). Source citation withheld during teaching exercise because the publication title discloses the diagnosis; full licence attribution is displayed immediately after submission (classified teaching-only per licence compliance).`
    : `${caseRecord.provenance.licence} — ${caseRecord.provenance.attributionText}`;

  return {
    id: caseRecord.id,
    caseCode: caseRecord.caseCode,
    learnerSafeTitle: caseRecord.learnerSafeTitle,
    category: caseRecord.category,
    difficulty: caseRecord.difficulty,
    acquisitionModesIncluded: [...caseRecord.acquisitionModesIncluded],
    reconstructionViewsIncluded: [...caseRecord.reconstructionViewsIncluded],
    clinicalContext: caseRecord.clinicalContext,
    scenarioDisclosure: caseRecord.scenarioDisclosure,
    mediaAssets: caseRecord.mediaAssets.map((a) => ({ ...a })),
    nonSpoilerAnnotations: filterNonSpoilerCtAnnotations(caseRecord.annotations),
    hasVerifiedSpatialHuCalibration,
    calciumScoringReady: caseRecord.calciumScoringReady,
    quantitativeStenosisReady: caseRecord.quantitativeStenosisReady,
    taviMeasurementReady: caseRecord.taviMeasurementReady,
    samePatientMultiViewConfirmed: caseRecord.samePatientMultiViewConfirmed,
    suitableForExamination: caseRecord.suitableForExamination,
    preSubmissionLicenceNote,
    attributionRevealsDiagnosis: caseRecord.provenance.attributionRevealsDiagnosis,
    workflowStatus: caseRecord.workflowStatus,
    published: caseRecord.published,
    version: caseRecord.version,
    updatedAtIso: caseRecord.updatedAtIso,
  };
}

export function sanitizeCtQuestionForPreSubmission(
  question: CtPilotQuestionRecord,
  linkedCase: CardiologyCtCaseRecord | null
): SanitizedPreSubmissionCtQuestion {
  const preSubmissionLicenceNote = linkedCase
    ? linkedCase.provenance.attributionRevealsDiagnosis
      ? `Authentic clinical Cardiac CT (${linkedCase.provenance.licence}). Full source attribution is shown post-submission because the publication title reveals the diagnosis (teaching-only item).`
      : `${linkedCase.provenance.licence} — ${linkedCase.provenance.attributionText}`
    : 'Original Cardiology Masterclass educational item — no external patient media attached.';

  return {
    id: question.id,
    modality: 'ct',
    learnerSafeCode: question.learnerSafeCode,
    ctDomain: question.ctDomain,
    ctCurriculumCategory: question.ctCurriculumCategory,
    category: question.category,
    subcategory: question.subcategory,
    difficulty: question.difficulty,
    questionType: question.questionType,
    guidelineFramework: question.guidelineFramework,
    estimatedTimeSec: question.estimatedTimeSec,
    mediaBasedQuestion: question.mediaBasedQuestion,
    linkedCtCaseId: question.linkedCtCaseId,
    linkedCtCaseCode: question.linkedCtCaseCode,
    linkedMediaAssets: linkedCase ? linkedCase.mediaAssets.map((a) => ({ ...a })) : [],
    mediaCalibrationStatus: question.mediaCalibrationStatus,
    clinicalVignette: question.clinicalVignette,
    scenarioDisclosure: question.scenarioDisclosure,
    options: [...question.options] as [string, string, string, string, string],
    nonSpoilerAnnotations: linkedCase
      ? filterNonSpoilerCtAnnotations(linkedCase.annotations)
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

export function validateCtCaseForPublication(caseRecord: CardiologyCtCaseRecord): {
  eligible: boolean;
  blockers: string[];
} {
  const blockers: string[] = [];

  if (!isOpaqueCtIdentifierSafe(caseRecord.caseCode)) {
    blockers.push('Case code must be opaque and free of diagnostic spoilers.');
  }
  if (!caseRecord.mediaAssets.length) {
    blockers.push('At least one verified clinical Cardiac CT media asset is required.');
  }
  for (const a of caseRecord.mediaAssets) {
    if (!isOpaqueCtIdentifierSafe(a.opaqueFilename) || !isOpaqueCtIdentifierSafe(a.assetId)) {
      blockers.push(`Media asset ${a.assetId} filename/ID contains diagnostic keywords.`);
    }
  }
  if (!caseRecord.provenance.deIdentificationVerified) {
    blockers.push('De-identification verification must be confirmed.');
  }
  if (
    !caseRecord.provenance.licence ||
    !caseRecord.provenance.educationalUsePermitted ||
    !caseRecord.provenance.redistributionPermitted
  ) {
    blockers.push('Verified licence with educational and web-redistribution permissions is required.');
  }
  if (!caseRecord.technicalValidationPassed) {
    blockers.push('Technical validation must pass before publication.');
  }
  const c = caseRecord.specialistChecklist;
  if (!c.deIdentificationConfirmed) {
    blockers.push('Checklist: De-identification not confirmed by specialist.');
  }
  if (!c.licenceAndAttributionConfirmed) {
    blockers.push('Checklist: Licence & attribution not confirmed by specialist.');
  }
  if (!c.samePatientAndViewVerified) {
    blockers.push('Checklist: Same-patient linkage & acquisition views not verified.');
  }
  if (!c.anatomicalPlaneAndSegmentVerified) {
    blockers.push('Checklist: Anatomical planes & SCCT coronary segments not verified.');
  }
  if (!c.calibrationAndHuStatusConfirmed) {
    blockers.push('Checklist: Spatial and HU calibration status not confirmed.');
  }
  if (!c.specialistInterpretationVerified) {
    blockers.push('Checklist: Specialist clinical interpretation not confirmed.');
  }
  if (!caseRecord.reviewedBy || caseRecord.reviewedBy.trim().length < 3) {
    blockers.push('Named consultant Cardiac CT specialist reviewer attribution is required.');
  }
  if (caseRecord.workflowStatus !== 'Approved' && caseRecord.workflowStatus !== 'Published') {
    blockers.push('Case must reach Approved stage before Published transition.');
  }

  return { eligible: blockers.length === 0, blockers };
}

export function validateCtQuestionForPublication(
  question: CtPilotQuestionRecord,
  linkedCase: CardiologyCtCaseRecord | null
): {
  eligible: boolean;
  blockers: string[];
} {
  const blockers: string[] = [];

  if (question.draftCompletenessStatus !== 'complete_draft') {
    blockers.push('Incomplete visual templates cannot be approved or published.');
  }
  if (question.requiresVisualFrameVerification && !question.specialistVisualVerified) {
    blockers.push('Consultant Cardiac CT specialist visual frame verification is required.');
  }
  if (question.mediaBasedQuestion && !linkedCase) {
    blockers.push('Media-based Cardiac CT question must reference an existing clinical CT case.');
  }
  if (linkedCase && (!linkedCase.published || linkedCase.workflowStatus !== 'Published')) {
    blockers.push('Dual publication rule: linked Cardiac CT clinical case must be Published first.');
  }
  if (
    question.requiresQuantitativeCalibration &&
    question.mediaCalibrationStatus !== 'verified_spatial_hu_calibration'
  ) {
    blockers.push(
      'Calibration safeguard: quantitative CT measurement question blocked because clinical media lacks verified physical spatial and HU calibration.'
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
