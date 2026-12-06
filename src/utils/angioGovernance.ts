import type { CardiologyContentWorkflowStatus } from '../types/cardiology.ts';
import type {
  AngioAnnotation,
  AngioPilotQuestionRecord,
  CardiologyAngioCaseRecord,
  CardiologyAngioLearnerCaseDoc,
  SanitizedPreSubmissionAngioQuestion,
} from '../types/angiography.ts';
import { CARDIOLOGY_GUIDELINE_BY_ID } from '../data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIAL_BY_ID } from '../data/cardiologyTrialsRegistry.ts';

export const ANGIO_PROTECTED_QUESTION_KEYS = [
  'diagnosticTitle',
  'correctIndex',
  'correctAnswerExplanation',
  'incorrectOptionExplanations',
  'pathophysiology',
  'clinicalManagementImplications',
  'examinationPearl',
  'commonExaminationTrap',
  'calculationSpec',
  'reviewedBy',
  'reviewNotes',
  'approvalHistory',
] as const;

export const ANGIO_ALLOWED_WORKFLOW_TRANSITIONS: Record<
  CardiologyContentWorkflowStatus,
  CardiologyContentWorkflowStatus[]
> = {
  Imported: ['Technical Validation', 'Draft', 'Rejected', 'Withdrawn'],
  'Technical Validation': ['Draft', 'Evidence Verification', 'Returned for Revision', 'Rejected'],
  Draft: ['Evidence Verification', 'Returned for Revision', 'Rejected', 'Withdrawn'],
  'Evidence Verification': ['Specialist Review', 'Returned for Revision', 'Rejected'],
  'Specialist Review': ['Approved', 'Returned for Revision', 'Rejected'],
  Approved: ['Published', 'Returned for Revision', 'Withdrawn'],
  Published: ['Withdrawn', 'Returned for Revision'],
  'Returned for Revision': ['Draft', 'Evidence Verification', 'Specialist Review', 'Rejected'],
  Rejected: ['Draft'],
  Withdrawn: ['Draft'],
};

export function canTransitionAngioWorkflow(
  fromStatus: CardiologyContentWorkflowStatus,
  toStatus: CardiologyContentWorkflowStatus
): boolean {
  if (fromStatus === toStatus) return true;
  return (ANGIO_ALLOWED_WORKFLOW_TRANSITIONS[fromStatus] || []).includes(toStatus);
}

export const isValidAngioWorkflowTransition = canTransitionAngioWorkflow;

/** Detects whether a filename or opaque ID leaks diagnostic terminology */
const DIAGNOSTIC_SPOILER_PATTERNS = [
  /stenosis/i,
  /occlusion/i,
  /aneurysm/i,
  /fistula/i,
  /dissection/i,
  /scad/i,
  /stemi/i,
  /nstemi/i,
  /hypoplasia/i,
  /anomalous/i,
  /alcapa/i,
  /myxoma/i,
  /wellens/i,
  /thromb/i,
  /cto/i,
  /bifurcation/i,
  /infarct/i,
  /myocardial/i,
];

export function isOpaqueAngioIdentifierSafe(identifier: string): boolean {
  if (!identifier || !/^[a-zA-Z0-9_.-]+$/.test(identifier)) return false;
  return !DIAGNOSTIC_SPOILER_PATTERNS.some((rx) => rx.test(identifier));
}

export function filterNonSpoilerAngioAnnotations(annotations: AngioAnnotation[]): AngioAnnotation[] {
  return (annotations || []).filter((a) => a.revealsDiagnosis === false);
}

/**
 * Produces strictly answer-free learner projection for `cardio_angio_learner_cases`.
 * Conceals diagnosticTitle, correctInterpretation, spoiler annotations,
 * and diagnosis-revealing source citations pre-submission.
 */
export function sanitizeAngioCaseForPreSubmission(
  caseRecord: CardiologyAngioCaseRecord
): CardiologyAngioLearnerCaseDoc {
  const attributionReveals = Boolean(caseRecord.provenance.attributionRevealsDiagnosis);
  const preSubmissionLicenceNote = attributionReveals
    ? `Open-licensed clinical angiography media (${caseRecord.provenance.licence}). Full source publication title and author attribution are revealed post-submission to prevent premature diagnostic disclosure.`
    : `Source: ${caseRecord.provenance.attributionText} (${caseRecord.provenance.licence})`;

  const isMultiView = caseRecord.mediaAssets.length > 1;
  const hasPrePostComparison =
    caseRecord.mediaAssets.some((a) => a.stageTag === 'pre_pci') &&
    caseRecord.mediaAssets.some((a) => a.stageTag === 'post_pci');
  const calibrationStatus = caseRecord.mediaAssets.some((a) => a.calibrated)
    ? 'verified'
    : 'uncalibrated_qualitative_only';

  return {
    id: caseRecord.id,
    caseCode: caseRecord.caseCode,
    learnerSafeTitle: caseRecord.learnerSafeTitle,
    category: attributionReveals ? 'Clinical Coronary Angiography' : caseRecord.category,
    difficulty: caseRecord.difficulty,
    vesselsIncluded: caseRecord.vesselsIncluded,
    projectionsIncluded: caseRecord.projectionsIncluded,
    clinicalVignette: caseRecord.clinicalVignette,
    mediaAssets: caseRecord.mediaAssets,
    nonSpoilerAnnotations: filterNonSpoilerAngioAnnotations(caseRecord.annotations),
    isMultiView,
    hasPrePostComparison,
    preSubmissionLicenceNote,
    calibrationStatus,
    workflowStatus: caseRecord.workflowStatus,
    published: caseRecord.published,
    version: caseRecord.version,
    updatedAtIso: caseRecord.updatedAtIso,
  };
}

/**
 * Produces strictly answer-free learner projection for `cardio_angio_learner_questions`
 * and pre-submission API payloads. Contains ZERO answer keys, diagnostic titles, or explanations.
 */
export function sanitizeAngioQuestionForPreSubmission(
  question: AngioPilotQuestionRecord,
  linkedCase?: CardiologyAngioCaseRecord | null
): SanitizedPreSubmissionAngioQuestion {
  const linkedMediaAssets =
    question.mediaBasedQuestion && linkedCase ? linkedCase.mediaAssets : [];

  const nonSpoilerAnnotations =
    question.mediaBasedQuestion && linkedCase
      ? filterNonSpoilerAngioAnnotations(linkedCase.annotations)
      : [];

  const preSubmissionAttributionNote = linkedCase
    ? question.attributionRevealsDiagnosis || linkedCase.provenance.attributionRevealsDiagnosis
      ? `Open-licensed clinical angiography media (${linkedCase.provenance.licence}). Full publication citation is displayed post-submission to avoid revealing the diagnosis.`
      : `Source: ${linkedCase.provenance.attributionText} (${linkedCase.provenance.licence})`
    : 'Original media-free Cardiology Masterclass educational vignette.';

  return {
    id: question.id,
    modality: 'angio',
    learnerSafeCode: question.learnerSafeCode,
    angioDomain: question.angioDomain,
    angioCurriculumCategory: question.angioCurriculumCategory,
    category: question.category,
    subcategory: question.subcategory,
    difficulty: question.difficulty,
    questionType: question.questionType,
    guidelineFramework: question.guidelineFramework,
    estimatedTimeSec: question.estimatedTimeSec,
    mediaBasedQuestion: question.mediaBasedQuestion,
    linkedAngioCaseId: question.linkedAngioCaseId,
    linkedAngioCaseCode: question.linkedAngioCaseCode,
    linkedMediaAssets,
    mediaCalibrationStatus: question.mediaCalibrationStatus,
    scenarioDisclosure: question.scenarioDisclosure,
    clinicalVignette: question.clinicalVignette,
    options: question.options,
    nonSpoilerAnnotations,
    preSubmissionAttributionNote,
    attributionRevealsDiagnosis: question.attributionRevealsDiagnosis,
    examinationSuitability: question.examinationSuitability,
    draftCompletenessStatus: question.draftCompletenessStatus,
    workflowStatus: question.workflowStatus,
    published: question.published,
    version: question.version,
    updatedAtIso: question.updatedAtIso,
  };
}

export interface AngioPublicationGateResult {
  canPublish: boolean;
  blockers: string[];
}

export function validateAngioCaseForPublication(
  caseRecord: CardiologyAngioCaseRecord
): AngioPublicationGateResult {
  const blockers: string[] = [];

  if (!caseRecord.provenance.sourceUrl || !caseRecord.provenance.licence) {
    blockers.push('Verified source provenance URL and licence are required.');
  }
  if (!caseRecord.provenance.deIdentificationVerified || !caseRecord.specialistChecklist.deIdentificationConfirmed) {
    blockers.push('Specialist visual de-identification confirmation (zero PHI) is required.');
  }
  if (!caseRecord.specialistChecklist.licenceAndAttributionConfirmed) {
    blockers.push('Specialist licence and attribution compliance confirmation is required.');
  }
  if (!caseRecord.specialistChecklist.projectionAndAnatomyVerified) {
    blockers.push('Specialist angiographic projection and coronary anatomy verification is required.');
  }
  if (!caseRecord.specialistChecklist.calibrationStatusConfirmed) {
    blockers.push('Specialist calibration status confirmation is required.');
  }
  if (!caseRecord.specialistChecklist.clinicalInterpretationVerified) {
    blockers.push('Consultant clinical interpretation verification is required.');
  }
  if (!caseRecord.reviewedBy || caseRecord.reviewedBy.trim().length < 3) {
    blockers.push('Named specialist reviewer attribution is required.');
  }
  if (caseRecord.workflowStatus !== 'Approved' && caseRecord.workflowStatus !== 'Published') {
    blockers.push('Case must reach Approved status before publication.');
  }
  if (caseRecord.mediaAssets.some((a) => !isOpaqueAngioIdentifierSafe(a.opaqueFilename))) {
    blockers.push('One or more media filenames expose diagnostic terminology.');
  }

  return { canPublish: blockers.length === 0, blockers };
}

export function validateAngioQuestionForPublication(
  question: AngioPilotQuestionRecord,
  linkedCase?: CardiologyAngioCaseRecord | null
): AngioPublicationGateResult {
  const blockers: string[] = [];

  if (question.draftCompletenessStatus !== 'complete_draft') {
    blockers.push('Incomplete visual templates are strictly excluded from approval and publication.');
  }
  if (question.options.length !== 5 || question.options.some((o) => !o.trim())) {
    blockers.push('Exactly 5 non-empty answer options are required.');
  }
  if (question.correctIndex < 0 || question.correctIndex > 4) {
    blockers.push('Valid single best answer index (0–4) is required.');
  }
  if (!question.scenarioDisclosure || question.scenarioDisclosure.trim().length < 15) {
    blockers.push('Explicit constructed/simulated scenario disclosure is required.');
  }
  if (!question.guidelineReferences || question.guidelineReferences.length === 0) {
    blockers.push('At least one verified guideline reference is required.');
  } else {
    for (const ref of question.guidelineReferences) {
      const rec = CARDIOLOGY_GUIDELINE_BY_ID[ref.guidelineId];
      if (!rec || rec.verificationStatus !== 'verified' || rec.superseded) {
        blockers.push(`Guideline reference "${ref.guidelineId}" is missing, unverified, or superseded.`);
      }
    }
  }
  for (const tid of question.trialReferenceIds || []) {
    const t = CARDIOLOGY_TRIAL_BY_ID[tid];
    if (!t || t.verificationStatus !== 'verified') {
      blockers.push(`Trial reference "${tid}" is missing or unverified.`);
    }
  }
  if (question.mediaBasedQuestion || question.requiresVisualFrameVerification) {
    if (!question.specialistVisualVerified) {
      blockers.push('Media-linked questions require specialist visual frame verification.');
    }
    if (!linkedCase || !linkedCase.published || linkedCase.workflowStatus !== 'Published') {
      blockers.push('Linked clinical angiography case must be specialist-approved and published first (dual publication).');
    }
  }
  if (!question.reviewedBy || question.reviewedBy.trim().length < 3) {
    blockers.push('Specialist reviewer attribution is required.');
  }
  if (question.workflowStatus !== 'Approved' && question.workflowStatus !== 'Published') {
    blockers.push('Question must reach Approved status before publication.');
  }

  return { canPublish: blockers.length === 0, blockers };
}

/** Clamps normalized [0..1] media coordinates and scales to viewport pixel coordinates */
export function projectNormalizedAngioCoord(
  xNorm: number,
  yNorm: number,
  viewportWidth: number,
  viewportHeight: number
): { x: number; y: number } {
  const cx = Math.max(0, Math.min(1, Number.isFinite(xNorm) ? xNorm : 0));
  const cy = Math.max(0, Math.min(1, Number.isFinite(yNorm) ? yNorm : 0));
  return {
    x: cx * viewportWidth,
    y: cy * viewportHeight,
  };
}
