/**
 * Phase 5C: Protected Server-Side Cardiac CT Question Bank & Readiness Service
 * - Serves 0 learner questions when published === 0 (never exposes drafts to learners)
 * - Serves sanitized pre-submission previews for verified Admin review
 * - Performs authoritative server-side grading (403 for unpublished non-admin callers)
 * - Enforces dual publication (linked case + question both Published, no incomplete templates, no uncalibrated measurement questions)
 * - Computes all 24 Readiness Dashboard metrics truthfully
 */

import { CT_FULL_BANK } from './data/imagingHaemodynamicsExpansion/index.ts';
import {
  getAllCtCasesInternal,
  getCtCaseByIdInternal,
  getPublicCtMediaSummary,
} from './ctMediaService.ts';
import {
  PHASE_5C_ADDED_GUIDELINE_IDS,
  PHASE_5C_ADDED_STUDY_IDS,
} from '../src/data/ctCurriculum.ts';
import type {
  CtPilotQuestionRecord,
  CtReadinessMetrics,
  GradedCtQuestionResult,
  SanitizedPreSubmissionCtQuestion,
} from '../src/types/ct.ts';
import { CT_TARGET_QUESTION_COUNT } from '../src/types/ct.ts';
import type { CardiologyContentWorkflowStatus } from '../src/types/cardiology.ts';
import {
  canTransitionCtWorkflow,
  sanitizeCtQuestionForPreSubmission,
  validateCtQuestionForPublication,
} from '../src/utils/ctGovernance.ts';

let runtimeQuestions: CtPilotQuestionRecord[] | null = null;

function ensureQuestionsLoaded(): CtPilotQuestionRecord[] {
  if (runtimeQuestions === null) {
    runtimeQuestions = CT_FULL_BANK.map((q) => ({
      ...q,
      published: false,
      workflowStatus: q.workflowStatus === 'Published' ? 'Draft' : q.workflowStatus,
    }));
  }
  return runtimeQuestions;
}

export function resetCtQuestionsCacheForTests(): void {
  runtimeQuestions = null;
}

export function getAllCtQuestionsInternal(): CtPilotQuestionRecord[] {
  return ensureQuestionsLoaded();
}

export function getLearnerCtQuestionsPayload(options: {
  isAdmin: boolean;
  includeDrafts: boolean;
}): {
  questions: SanitizedPreSubmissionCtQuestion[];
  publishedCount: number;
  draftCatalogCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  isAdminPreview: boolean;
} {
  const all = ensureQuestionsLoaded();
  const casesById = new Map(getAllCtCasesInternal().map((c) => [c.id, c]));

  const published = all.filter((q) => {
    if (!q.published || q.workflowStatus !== 'Published') return false;
    if (q.draftCompletenessStatus !== 'complete_draft') return false;
    if (q.linkedCtCaseId) {
      const linked = casesById.get(q.linkedCtCaseId);
      if (!linked || !linked.published || linked.workflowStatus !== 'Published') {
        return false;
      }
    }
    return true;
  });

  const eligible = options.isAdmin && options.includeDrafts ? all : published;
  const sanitized = eligible.map((q) => {
    const linked = q.linkedCtCaseId ? casesById.get(q.linkedCtCaseId) || null : null;
    return sanitizeCtQuestionForPreSubmission(q, linked);
  });

  return {
    questions: sanitized,
    publishedCount: published.length,
    draftCatalogCount: all.length,
    completeDraftCount: all.filter((q) => q.draftCompletenessStatus === 'complete_draft').length,
    incompleteTemplateCount: all.filter((q) => q.draftCompletenessStatus === 'incomplete_template')
      .length,
    isAdminPreview: options.isAdmin && options.includeDrafts,
  };
}

export function getAdminCtQuestionsPayload(): {
  questions: CtPilotQuestionRecord[];
  readiness: CtReadinessMetrics;
} {
  return {
    questions: ensureQuestionsLoaded(),
    readiness: getCtReadinessMetrics(),
  };
}

export function gradeCtQuestionSubmission(params: {
  questionId: string;
  selectedIndex: number;
  isAdmin: boolean;
}): GradedCtQuestionResult {
  const all = ensureQuestionsLoaded();
  const q = all.find((item) => item.id === params.questionId);
  if (!q) {
    throw Object.assign(new Error(`Cardiac CT question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const linkedCase = q.linkedCtCaseId ? getCtCaseByIdInternal(q.linkedCtCaseId) || null : null;
  const isPublished =
    q.published === true &&
    q.workflowStatus === 'Published' &&
    q.draftCompletenessStatus === 'complete_draft' &&
    (!q.linkedCtCaseId ||
      Boolean(linkedCase && linkedCase.published && linkedCase.workflowStatus === 'Published'));

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished Cardiac CT questions cannot be graded or revealed to learners.'),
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

export interface AdminCtQuestionPatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  clinicalVignette?: string;
  correctAnswerExplanation?: string;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
  specialistVisualVerified?: boolean;
}

export function updateAdminCtQuestionRecord(params: {
  questionId: string;
  patch: AdminCtQuestionPatch;
  actorEmail: string;
}): CtPilotQuestionRecord {
  const all = ensureQuestionsLoaded();
  const idx = all.findIndex((q) => q.id === params.questionId);
  if (idx < 0) {
    throw Object.assign(new Error(`Cardiac CT question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = all[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !canTransitionCtWorkflow(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid Cardiac CT question workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const candidate: CtPilotQuestionRecord = {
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
    const linkedCase = candidate.linkedCtCaseId
      ? getCtCaseByIdInternal(candidate.linkedCtCaseId) || null
      : null;
    const gate = validateCtQuestionForPublication(candidate, linkedCase);
    if (!gate.eligible) {
      throw Object.assign(
        new Error(`Cardiac CT question publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  all[idx] = candidate;
  return candidate;
}

export function getCtReadinessMetrics(): CtReadinessMetrics {
  const media = getPublicCtMediaSummary();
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
    authenticCtCasesImported: media.totalCases,
    authenticCtMediaAssets: media.totalAssets,
    cineLoopsCount: media.cineLoopsCount,
    staticImagesCount: media.staticImagesCount,
    orderedSliceStacksCount: media.orderedSliceStacksCount,
    availableReconstructionViews: media.availableReconstructionViews,
    reconstructionViewDistribution: media.reconstructionViewDistribution,
    totalMediaStorageBytes: media.totalStorageBytes,
    verifiedLicencesCount: media.verifiedLicencesCount,
    samePatientMultiViewCasesCount: media.samePatientMultiViewCasesCount,
    spatiallyCalibratedCasesCount: media.spatiallyCalibratedCasesCount,
    calciumScoringReadyCasesCount: media.calciumScoringReadyCasesCount,
    quantitativeStenosisReadyCasesCount: media.quantitativeStenosisReadyCasesCount,
    taviMeasurementReadyCasesCount: media.taviMeasurementReadyCasesCount,
    specialistReviewedCasesCount: media.specialistReviewedCasesCount,
    publishedCasesCount: media.publishedCasesCount,
    authoredQuestionsCount: questions.length,
    completeDraftQuestionsCount: completeDrafts.length,
    incompleteQuestionTemplatesCount: incompleteTemplates.length,
    specialistApprovedQuestionsCount: approvedQuestions.length,
    publishedQuestionsCount: publishedQuestions.length,
    examinationEligibleQuestionsCount: examEligibleQuestions.length,
    blueprintTargetQuestions: CT_TARGET_QUESTION_COUNT,
    byDomain: {
      ct_imaging_anatomy_recognition: questions.filter(
        (q) => q.ctDomain === 'ct_imaging_anatomy_recognition'
      ).length,
      constructed_ct_quantification: questions.filter(
        (q) => q.ctDomain === 'constructed_ct_quantification'
      ).length,
      guideline_ct_clinical_reasoning: questions.filter(
        (q) => q.ctDomain === 'guideline_ct_clinical_reasoning'
      ).length,
    },
    byDifficulty: {
      Foundation: questions.filter((q) => q.difficulty === 'Foundation').length,
      Advanced: questions.filter((q) => q.difficulty === 'Advanced').length,
      'Specialist / Board Examination': questions.filter(
        (q) => q.difficulty === 'Specialist / Board Examination'
      ).length,
    },
    verifiedGuidelinesAddedCount: PHASE_5C_ADDED_GUIDELINE_IDS.length,
    verifiedStudiesAddedCount: PHASE_5C_ADDED_STUDY_IDS.length,
    persistenceMode: 'starter_tier_limited_preview',
    dicomNativeSupported: false,
    niftiNativeSupported: false,
  };
}
