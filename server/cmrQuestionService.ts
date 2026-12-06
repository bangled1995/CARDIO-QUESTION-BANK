/**
 * Phase 5B: Protected Server-Side Cardiac MRI (CMR) Question Bank & Readiness Service
 * - Serves 0 learner questions when published === 0 (never exposes drafts to learners)
 * - Serves sanitized pre-submission previews for verified Admin review
 * - Performs authoritative server-side grading (403 for unpublished non-admin callers)
 * - Enforces dual publication (linked case + question both Published, no incomplete templates, no uncalibrated measurement questions)
 * - Computes all 22 Section 35 Readiness Dashboard metrics truthfully
 */

import { CMR_FULL_BANK } from './data/imagingHaemodynamicsExpansion/index.ts';
import {
  getAllCmrCasesInternal,
  getCmrCaseByIdInternal,
  getPublicCmrMediaSummary,
} from './cmrMediaService.ts';
import {
  PHASE_5B_ADDED_GUIDELINE_IDS,
  PHASE_5B_ADDED_STUDY_IDS,
} from '../src/data/cmrCurriculum.ts';
import type {
  CmrPilotQuestionRecord,
  CmrReadinessMetrics,
  GradedCmrQuestionResult,
  SanitizedPreSubmissionCmrQuestion,
} from '../src/types/cmr.ts';
import { CMR_TARGET_QUESTION_COUNT } from '../src/types/cmr.ts';
import type { CardiologyContentWorkflowStatus } from '../src/types/cardiology.ts';
import {
  canTransitionCmrWorkflow,
  sanitizeCmrQuestionForPreSubmission,
  validateCmrQuestionForPublication,
} from '../src/utils/cmrGovernance.ts';

let runtimeQuestions: CmrPilotQuestionRecord[] | null = null;

function ensureQuestionsLoaded(): CmrPilotQuestionRecord[] {
  if (runtimeQuestions === null) {
    runtimeQuestions = CMR_FULL_BANK.map((q) => ({
      ...q,
      published: false,
      workflowStatus: q.workflowStatus === 'Published' ? 'Draft' : q.workflowStatus,
    }));
  }
  return runtimeQuestions;
}

export function resetCmrQuestionsCacheForTests(): void {
  runtimeQuestions = null;
}

export function getAllCmrQuestionsInternal(): CmrPilotQuestionRecord[] {
  return ensureQuestionsLoaded();
}

export function getLearnerCmrQuestionsPayload(options: {
  isAdmin: boolean;
  includeDrafts: boolean;
}): {
  questions: SanitizedPreSubmissionCmrQuestion[];
  publishedCount: number;
  draftCatalogCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  isAdminPreview: boolean;
} {
  const all = ensureQuestionsLoaded();
  const casesById = new Map(getAllCmrCasesInternal().map((c) => [c.id, c]));

  const published = all.filter((q) => {
    if (!q.published || q.workflowStatus !== 'Published') return false;
    if (q.draftCompletenessStatus !== 'complete_draft') return false;
    if (q.linkedCmrCaseId) {
      const linked = casesById.get(q.linkedCmrCaseId);
      if (!linked || !linked.published || linked.workflowStatus !== 'Published') {
        return false;
      }
    }
    return true;
  });

  const eligible = options.isAdmin && options.includeDrafts ? all : published;
  const sanitized = eligible.map((q) => {
    const linked = q.linkedCmrCaseId ? casesById.get(q.linkedCmrCaseId) || null : null;
    return sanitizeCmrQuestionForPreSubmission(q, linked);
  });

  return {
    questions: sanitized,
    publishedCount: published.length,
    draftCatalogCount: all.length,
    completeDraftCount: all.filter((q) => q.draftCompletenessStatus === 'complete_draft').length,
    incompleteTemplateCount: all.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length,
    isAdminPreview: options.isAdmin && options.includeDrafts,
  };
}

export function getAdminCmrQuestionsPayload(): {
  questions: CmrPilotQuestionRecord[];
  readiness: CmrReadinessMetrics;
} {
  return {
    questions: ensureQuestionsLoaded(),
    readiness: getCmrReadinessMetrics(),
  };
}

export function gradeCmrQuestionSubmission(params: {
  questionId: string;
  selectedIndex: number;
  isAdmin: boolean;
}): GradedCmrQuestionResult {
  const all = ensureQuestionsLoaded();
  const q = all.find((item) => item.id === params.questionId);
  if (!q) {
    throw Object.assign(new Error(`CMR question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const linkedCase = q.linkedCmrCaseId ? getCmrCaseByIdInternal(q.linkedCmrCaseId) || null : null;
  const isPublished =
    q.published === true &&
    q.workflowStatus === 'Published' &&
    q.draftCompletenessStatus === 'complete_draft' &&
    (!q.linkedCmrCaseId ||
      Boolean(linkedCase && linkedCase.published && linkedCase.workflowStatus === 'Published'));

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished CMR questions cannot be graded or revealed to learners.'),
      { statusCode: 403 }
    );
  }

  if (
    typeof params.selectedIndex !== 'number' ||
    !Number.isInteger(params.selectedIndex) ||
    params.selectedIndex < 0 ||
    params.selectedIndex > 4
  ) {
    throw Object.assign(new Error('Provide a valid selectedIndex integer between 0 and 4.'), {
      statusCode: 400,
    });
  }

  return {
    questionId: q.id,
    selectedIndex: params.selectedIndex,
    correctIndex: q.correctIndex,
    isCorrect: params.selectedIndex === q.correctIndex,
    diagnosticTitle: q.diagnosticTitle,
    correctAnswerExplanation: q.correctAnswerExplanation,
    incorrectOptionExplanations: q.incorrectOptionExplanations,
    clinicalReasoningPathway: q.clinicalReasoningPathway,
    clinicalPearl: q.clinicalPearl,
    examinationTrap: q.examinationTrap,
    guidelineReferenceIds: q.guidelineReferenceIds,
    studyReferenceIds: q.studyReferenceIds,
    postSubmissionAttribution: linkedCase ? linkedCase.provenance.attributionText : undefined,
    postSubmissionSourceUrl: linkedCase ? linkedCase.provenance.sourceUrl : undefined,
    postSubmissionLicence: linkedCase ? linkedCase.provenance.licence : undefined,
    gradedAtIso: new Date().toISOString(),
  };
}

export interface AdminCmrQuestionPatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  clinicalVignette?: string;
  correctAnswerExplanation?: string;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
  specialistVisualVerified?: boolean;
}

export function updateAdminCmrQuestionRecord(params: {
  questionId: string;
  patch: AdminCmrQuestionPatch;
  actorEmail: string;
}): CmrPilotQuestionRecord {
  const all = ensureQuestionsLoaded();
  const idx = all.findIndex((q) => q.id === params.questionId);
  if (idx < 0) {
    throw Object.assign(new Error(`CMR question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = all[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !canTransitionCmrWorkflow(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid CMR question workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const candidate: CmrPilotQuestionRecord = {
    ...current,
    diagnosticTitle: params.patch.diagnosticTitle ?? current.diagnosticTitle,
    clinicalVignette: params.patch.clinicalVignette ?? current.clinicalVignette,
    correctAnswerExplanation:
      params.patch.correctAnswerExplanation ?? current.correctAnswerExplanation,
    draftCompletenessStatus:
      params.patch.draftCompletenessStatus ?? current.draftCompletenessStatus,
    specialistVisualVerified:
      params.patch.specialistVisualVerified ?? current.specialistVisualVerified,
    reviewNotes: params.patch.reviewNotes ?? current.reviewNotes,
    reviewedBy: params.actorEmail,
    workflowStatus: nextStatus,
    published: nextStatus === 'Published',
    version: current.version + 1,
    updatedAtIso: nowIso,
  };

  if (candidate.published) {
    const linkedCase = candidate.linkedCmrCaseId
      ? getCmrCaseByIdInternal(candidate.linkedCmrCaseId) || null
      : null;
    const gate = validateCmrQuestionForPublication(candidate, linkedCase);
    if (!gate.eligible) {
      throw Object.assign(
        new Error(`CMR question publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  all[idx] = candidate;
  return candidate;
}

export function getCmrReadinessMetrics(): CmrReadinessMetrics {
  const media = getPublicCmrMediaSummary();
  const questions = ensureQuestionsLoaded();

  const completeDrafts = questions.filter((q) => q.draftCompletenessStatus === 'complete_draft');
  const incompleteTemplates = questions.filter(
    (q) => q.draftCompletenessStatus === 'incomplete_template'
  );
  const approvedQuestions = questions.filter(
    (q) => q.workflowStatus === 'Approved' || q.workflowStatus === 'Published'
  );
  const publishedQuestions = questions.filter(
    (q) => q.published === true && q.workflowStatus === 'Published'
  );
  const examEligibleQuestions = questions.filter(
    (q) =>
      q.published === true &&
      q.workflowStatus === 'Published' &&
      q.draftCompletenessStatus === 'complete_draft' &&
      q.examinationSuitability === 'exam_eligible_after_specialist_approval'
  );

  return {
    authenticCmrCasesImported: media.totalCases,
    authenticCmrMediaAssets: media.totalAssets,
    cineLoopsCount: media.cineLoopsCount,
    staticImagesCount: media.staticImagesCount,
    orderedSliceStacksCount: media.orderedSliceStacksCount,
    availableSequences: media.availableSequences,
    sequenceDistribution: media.sequenceDistribution,
    totalMediaStorageBytes: media.totalStorageBytes,
    verifiedLicencesCount: media.verifiedLicencesCount,
    samePatientMultiSequenceCasesCount: media.samePatientMultiSequenceCasesCount,
    spatiallyCalibratedCasesCount: media.spatiallyCalibratedCasesCount,
    volumetryReadyCasesCount: media.volumetryReadyCasesCount,
    mappingReadyCasesCount: media.mappingReadyCasesCount,
    flowMeasurementReadyCasesCount: media.flowMeasurementReadyCasesCount,
    specialistReviewedCasesCount: media.specialistReviewedCasesCount,
    publishedCasesCount: media.publishedCasesCount,
    authoredQuestionsCount: questions.length,
    completeDraftQuestionsCount: completeDrafts.length,
    incompleteQuestionTemplatesCount: incompleteTemplates.length,
    specialistApprovedQuestionsCount: approvedQuestions.length,
    publishedQuestionsCount: publishedQuestions.length,
    examinationEligibleQuestionsCount: examEligibleQuestions.length,
    blueprintTargetQuestions: CMR_TARGET_QUESTION_COUNT,
    byDomain: {
      imaging_sequence_recognition: questions.filter(
        (q) => q.cmrDomain === 'imaging_sequence_recognition'
      ).length,
      constructed_numerical_quantification: questions.filter(
        (q) => q.cmrDomain === 'constructed_numerical_quantification'
      ).length,
      guideline_clinical_reasoning: questions.filter(
        (q) => q.cmrDomain === 'guideline_clinical_reasoning'
      ).length,
    },
    byDifficulty: {
      Foundation: questions.filter((q) => q.difficulty === 'Foundation').length,
      Advanced: questions.filter((q) => q.difficulty === 'Advanced').length,
      'Specialist / Board Examination': questions.filter(
        (q) => q.difficulty === 'Specialist / Board Examination'
      ).length,
    },
    verifiedGuidelinesAddedCount: PHASE_5B_ADDED_GUIDELINE_IDS.length,
    verifiedStudiesAddedCount: PHASE_5B_ADDED_STUDY_IDS.length,
    persistenceMode: 'starter_tier_limited_preview',
    dicomNativeSupported: false,
    niftiNativeSupported: false,
  };
}
