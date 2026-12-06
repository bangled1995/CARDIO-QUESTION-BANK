/**
 * Phase 5D — Protected Server-Side Invasive Haemodynamics Question Bank & Readiness Service
 *
 * Security & Governance Guarantees:
 * - Serves 0 learner questions when published === 0 (never leaks drafts to learners)
 * - Strips correctIndex, explanations, diagnosticTitle, and calculationCheck pre-submission
 * - Server-side authoritative grading (blocks unpublished non-admin callers with HTTP 403)
 * - Enforces dual publication (linked clinical case + question both Approved/Published)
 * - Blocks incomplete templates and uncalibrated quantitative waveform questions
 * - Computes all 24 Readiness Dashboard metrics truthfully
 */

import { HAEMO_FULL_BANK } from './data/imagingHaemodynamicsExpansion/index.ts';
import {
  getAllHaemoCasesInternal,
  getHaemoCaseByIdInternal,
  getPublicHaemoMediaSummary,
} from './haemodynamicsMediaService.ts';
import {
  HAEMODYNAMICS_BLUEPRINT_TARGET_TOTAL,
  PHASE_5D_ADDED_GUIDELINE_IDS,
  PHASE_5D_ADDED_STUDY_IDS,
} from '../src/data/haemodynamicsCurriculum.ts';
import { SCHEMATIC_HAEMO_WAVEFORMS } from '../src/utils/haemodynamicWaveforms.ts';
import type {
  HaemodynamicLearnerSafeQuestion,
  HaemodynamicPilotQuestion,
  HaemodynamicReadinessMetrics,
  HaemodynamicReviewChecklist,
} from '../src/types/haemodynamics.ts';
import type { CardiologyContentWorkflowStatus } from '../src/types/cardiology.ts';
import {
  appendHaemoApprovalEntry,
  evaluateHaemodynamicQuestionPublicationEligibility,
  isHaemoTransitionAllowed,
  sanitizeHaemodynamicQuestionForLearner,
} from '../src/utils/haemodynamicsGovernance.ts';

let runtimeQuestions: HaemodynamicPilotQuestion[] | null = null;

function ensureQuestionsLoaded(): HaemodynamicPilotQuestion[] {
  if (runtimeQuestions === null) {
    runtimeQuestions = HAEMO_FULL_BANK.map((q) => ({
      ...q,
      published: false,
      workflowStatus: q.workflowStatus === 'Published' ? 'Draft' : q.workflowStatus,
    }));
  }
  return runtimeQuestions;
}

export function resetHaemoQuestionsCacheForTests(): void {
  runtimeQuestions = null;
}

export function getAllHaemoQuestionsInternal(): HaemodynamicPilotQuestion[] {
  return ensureQuestionsLoaded();
}

export function getLearnerHaemoQuestionsPayload(options: {
  isAdmin: boolean;
  includeDrafts: boolean;
}): {
  questions: HaemodynamicLearnerSafeQuestion[];
  publishedCount: number;
  draftCatalogCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  isAdminPreview: boolean;
} {
  const all = ensureQuestionsLoaded();
  const casesById = new Map(getAllHaemoCasesInternal().map((c) => [c.id, c]));

  const published = all.filter((q) => {
    if (!q.published || q.workflowStatus !== 'Published') return false;
    if (q.draftCompletenessStatus !== 'complete_draft') return false;
    if (q.linkedHaemodynamicsCaseId) {
      const linked = casesById.get(q.linkedHaemodynamicsCaseId);
      if (!linked || !linked.published || linked.workflowStatus !== 'Published') {
        return false;
      }
    }
    return true;
  });

  const eligible = options.isAdmin && options.includeDrafts ? all : published;

  return {
    questions: eligible.map((q) => sanitizeHaemodynamicQuestionForLearner(q)),
    publishedCount: published.length,
    draftCatalogCount: all.length,
    completeDraftCount: all.filter((q) => q.draftCompletenessStatus === 'complete_draft').length,
    incompleteTemplateCount: all.filter((q) => q.draftCompletenessStatus === 'incomplete_template')
      .length,
    isAdminPreview: options.isAdmin && options.includeDrafts,
  };
}

export function getAdminHaemoQuestionsPayload(): {
  questions: HaemodynamicPilotQuestion[];
  readiness: HaemodynamicReadinessMetrics;
} {
  return {
    questions: ensureQuestionsLoaded(),
    readiness: getHaemoReadinessMetrics(),
  };
}

export interface GradedHaemoQuestionResult {
  questionId: string;
  selectedIndex: number;
  correctIndex: 0 | 1 | 2 | 3 | 4;
  isCorrect: boolean;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalReasoningPathway: string;
  managementImplications: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  postSubmissionAttribution?: string;
  postSubmissionSourceUrl?: string;
  postSubmissionLicence?: string;
  gradedAtIso: string;
}

export function gradeHaemoQuestionSubmission(params: {
  questionId: string;
  selectedIndex: number;
  isAdmin: boolean;
}): GradedHaemoQuestionResult {
  const all = ensureQuestionsLoaded();
  const q = all.find((item) => item.id === params.questionId);
  if (!q) {
    throw Object.assign(new Error(`Haemodynamics question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const linkedCase = q.linkedHaemodynamicsCaseId
    ? getHaemoCaseByIdInternal(q.linkedHaemodynamicsCaseId) || null
    : null;

  const isPublished =
    q.published === true &&
    q.workflowStatus === 'Published' &&
    q.draftCompletenessStatus === 'complete_draft' &&
    (!q.linkedHaemodynamicsCaseId ||
      Boolean(linkedCase && linkedCase.published && linkedCase.workflowStatus === 'Published'));

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error(
        'Access denied: unpublished Invasive Haemodynamics questions cannot be graded or revealed to learners.'
      ),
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
    pathophysiology: q.pathophysiology,
    clinicalReasoningPathway: q.clinicalReasoningPathway,
    managementImplications: q.managementImplications,
    clinicalPearl: q.clinicalPearl,
    examinationTrap: q.examinationTrap,
    guidelineReferenceIds: q.guidelineReferenceIds,
    studyReferenceIds: q.studyReferenceIds,
    postSubmissionAttribution: linkedCase
      ? `${linkedCase.provenance.authorAttribution} — ${linkedCase.provenance.publicationTitle}`
      : undefined,
    postSubmissionSourceUrl: linkedCase ? linkedCase.provenance.sourceUrl : undefined,
    postSubmissionLicence: linkedCase ? linkedCase.provenance.exactLicence : undefined,
    gradedAtIso: new Date().toISOString(),
  };
}

export interface AdminHaemoQuestionPatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  clinicalVignette?: string;
  correctAnswerExplanation?: string;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
  specialistVisualVerified?: boolean;
  reviewChecklist?: HaemodynamicReviewChecklist;
}

export function updateAdminHaemoQuestionRecord(params: {
  questionId: string;
  patch: AdminHaemoQuestionPatch;
  actorEmail: string;
}): HaemodynamicPilotQuestion {
  const all = ensureQuestionsLoaded();
  const idx = all.findIndex((q) => q.id === params.questionId);
  if (idx < 0) {
    throw Object.assign(new Error(`Haemodynamics question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = all[idx];
  const nowIso = new Date().toISOString();
  const nextStatus = params.patch.workflowStatus ?? current.workflowStatus;

  if (
    params.patch.workflowStatus &&
    params.patch.workflowStatus !== current.workflowStatus &&
    !isHaemoTransitionAllowed(current.workflowStatus, params.patch.workflowStatus)
  ) {
    throw Object.assign(
      new Error(
        `Invalid haemodynamics question workflow transition from "${current.workflowStatus}" to "${params.patch.workflowStatus}".`
      ),
      { statusCode: 400 }
    );
  }

  const candidate: HaemodynamicPilotQuestion = {
    ...current,
    diagnosticTitle: params.patch.diagnosticTitle ?? current.diagnosticTitle,
    clinicalVignette: params.patch.clinicalVignette ?? current.clinicalVignette,
    correctAnswerExplanation:
      params.patch.correctAnswerExplanation ?? current.correctAnswerExplanation,
    draftCompletenessStatus:
      params.patch.draftCompletenessStatus ?? current.draftCompletenessStatus,
    specialistVisualVerified:
      params.patch.specialistVisualVerified ?? current.specialistVisualVerified,
    reviewChecklist: params.patch.reviewChecklist ?? current.reviewChecklist,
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
    const linkedCase = candidate.linkedHaemodynamicsCaseId
      ? getHaemoCaseByIdInternal(candidate.linkedHaemodynamicsCaseId) || null
      : null;
    const gate = evaluateHaemodynamicQuestionPublicationEligibility(candidate, linkedCase);
    if (!gate.eligible) {
      throw Object.assign(
        new Error(`Haemodynamics question publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  all[idx] = candidate;
  return candidate;
}

export function getHaemoReadinessMetrics(): HaemodynamicReadinessMetrics {
  const media = getPublicHaemoMediaSummary();
  const questions = ensureQuestionsLoaded();

  const completeDrafts = questions.filter((q) => q.draftCompletenessStatus === 'complete_draft');
  const incompleteTemplates = questions.filter(
    (q) => q.draftCompletenessStatus === 'incomplete_template'
  );
  const teachingOnly = questions.filter((q) => q.examinationSuitability === 'teaching_only');
  const approvedQuestions = questions.filter(
    (q) => q.workflowStatus === 'Approved' || q.workflowStatus === 'Published'
  );
  const publishedQuestions = questions.filter(
    (q) => q.published === true && q.workflowStatus === 'Published'
  );
  const scoredExamEligible = questions.filter(
    (q) =>
      q.published === true &&
      q.workflowStatus === 'Published' &&
      q.draftCompletenessStatus === 'complete_draft' &&
      q.examinationSuitability === 'exam_eligible_after_specialist_approval'
  );

  return {
    authenticClinicalCasesCount: media.totalCases,
    authenticNumericalRecordingsCount: media.numericalRecordingsCount,
    authenticStaticImagesCount: media.staticImagesCount,
    authenticVideosCount: media.videosCount,
    educationalSchematicRecordingsCount: SCHEMATIC_HAEMO_WAVEFORMS.length,
    pressureCalibratedCasesCount: media.pressureCalibratedCasesCount,
    timeCalibratedCasesCount: media.timeCalibratedCasesCount,
    simultaneousMultichannelRecordingsCount: media.simultaneousMultichannelCasesCount,
    ecgLinkedRecordingsCount: media.ecgLinkedCasesCount,
    respiratoryLinkedRecordingsCount: media.respiratoryLinkedCasesCount,
    quantitativeMeasurementReadyCasesCount: media.quantitativeMeasurementReadyCasesCount,
    specialistReviewedCasesCount: media.specialistReviewedCasesCount,
    publishedCasesCount: media.publishedCasesCount,
    authoredQuestionsCount: questions.length,
    completeDraftQuestionsCount: completeDrafts.length,
    incompleteQuestionTemplatesCount: incompleteTemplates.length,
    teachingOnlyQuestionsCount: teachingOnly.length,
    scoredExamEligibleQuestionsCount: scoredExamEligible.length,
    specialistApprovedQuestionsCount: approvedQuestions.length,
    publishedQuestionsCount: publishedQuestions.length,
    blueprintTargetQuestions: HAEMODYNAMICS_BLUEPRINT_TARGET_TOTAL,
    remainingDeferredQuestionsCount: Math.max(
      0,
      HAEMODYNAMICS_BLUEPRINT_TARGET_TOTAL - questions.length
    ),
    byDomain: {
      waveform_interpretation: questions.filter(
        (q) => q.haemodynamicsDomain === 'waveform_interpretation'
      ).length,
      constructed_numerical_calculation: questions.filter(
        (q) => q.haemodynamicsDomain === 'constructed_numerical_calculation'
      ).length,
      guideline_clinical_reasoning: questions.filter(
        (q) => q.haemodynamicsDomain === 'guideline_clinical_reasoning'
      ).length,
    },
    byDifficulty: {
      Foundation: questions.filter((q) => q.difficulty === 'Foundation').length,
      Advanced: questions.filter((q) => q.difficulty === 'Advanced').length,
      'Specialist / Board Examination': questions.filter(
        (q) => q.difficulty === 'Specialist / Board Examination'
      ).length,
    },
    guidelineAdditionsCount: PHASE_5D_ADDED_GUIDELINE_IDS.length,
    primaryStudyAdditionsCount: PHASE_5D_ADDED_STUDY_IDS.length,
    totalMediaStorageBytes: media.totalStorageBytes,
    firestoreSeedingStatus: 'client_authenticated_admin_studio_required',
    persistenceMode: 'starter_tier_limited_preview',
    productionScoredExamsEnabled: false,
  };
}
