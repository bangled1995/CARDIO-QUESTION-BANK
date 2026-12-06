/**
 * Phase 5A: Protected Server-Side Coronary Angiography Question Bank & Readiness Service
 * - Serves 0 learner questions when published === 0 (never exposes drafts to learners)
 * - Serves sanitized pre-submission previews for verified Admin review
 * - Performs authoritative server-side grading (403 for unpublished non-admin callers)
 * - Enforces dual publication (linked case + question both Published, no incomplete templates, no uncalibrated measurement questions)
 * - Computes all 17 Section 30 Readiness Dashboard metrics truthfully
 */

import { ANGIO_FULL_BANK } from './data/imagingHaemodynamicsExpansion/index.ts';
import {
  getAllAngioCasesInternal,
  getAngioCaseByIdInternal,
  getPublicAngioMediaSummary,
} from './angioMediaService.ts';
import {
  PHASE_5A_ADDED_GUIDELINE_IDS,
  PHASE_5A_ADDED_TRIAL_IDS,
} from '../src/data/angioCurriculum.ts';
import type {
  AngioPilotQuestionRecord,
  AngioReadinessMetrics,
  GradedAngioQuestionResult,
  SanitizedPreSubmissionAngioQuestion,
} from '../src/types/angiography.ts';
import type { CardiologyContentWorkflowStatus } from '../src/types/cardiology.ts';
import {
  canTransitionAngioWorkflow,
  sanitizeAngioQuestionForPreSubmission,
  validateAngioQuestionForPublication,
} from '../src/utils/angioGovernance.ts';

let runtimeQuestions: AngioPilotQuestionRecord[] | null = null;

function ensureQuestionsLoaded(): AngioPilotQuestionRecord[] {
  if (runtimeQuestions === null) {
    runtimeQuestions = ANGIO_FULL_BANK.map((q) => ({
      ...q,
      published: false,
      workflowStatus: q.workflowStatus === 'Published' ? 'Draft' : q.workflowStatus,
    }));
  }
  return runtimeQuestions;
}

export function resetAngioQuestionsCacheForTests(): void {
  runtimeQuestions = null;
}

export function getAllAngioQuestionsInternal(): AngioPilotQuestionRecord[] {
  return ensureQuestionsLoaded();
}

export function getLearnerAngioQuestionsPayload(options: {
  isAdmin: boolean;
  includeDrafts: boolean;
}): {
  questions: SanitizedPreSubmissionAngioQuestion[];
  publishedCount: number;
  draftCatalogCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  isAdminPreview: boolean;
} {
  const all = ensureQuestionsLoaded();
  const casesById = new Map(getAllAngioCasesInternal().map((c) => [c.id, c]));

  const published = all.filter((q) => {
    if (!q.published || q.workflowStatus !== 'Published') return false;
    if (q.draftCompletenessStatus !== 'complete_draft') return false;
    if (q.linkedAngioCaseId) {
      const linked = casesById.get(q.linkedAngioCaseId);
      if (!linked || !linked.published || linked.workflowStatus !== 'Published') {
        return false;
      }
    }
    return true;
  });

  const eligible = options.isAdmin && options.includeDrafts ? all : published;
  const sanitized = eligible.map((q) => {
    const linked = q.linkedAngioCaseId ? casesById.get(q.linkedAngioCaseId) || null : null;
    return sanitizeAngioQuestionForPreSubmission(q, linked);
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

export function getAdminAngioQuestionsPayload(): {
  questions: AngioPilotQuestionRecord[];
  readiness: AngioReadinessMetrics;
} {
  return {
    questions: ensureQuestionsLoaded(),
    readiness: getAngioReadinessMetrics(),
  };
}

export function gradeAngioQuestionSubmission(params: {
  questionId: string;
  selectedIndex: number;
  isAdmin: boolean;
}): GradedAngioQuestionResult {
  const all = ensureQuestionsLoaded();
  const q = all.find((item) => item.id === params.questionId);
  if (!q) {
    throw Object.assign(new Error(`Angiography question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const linkedCase = q.linkedAngioCaseId ? getAngioCaseByIdInternal(q.linkedAngioCaseId) || null : null;
  const isPublished =
    q.published === true &&
    q.workflowStatus === 'Published' &&
    q.draftCompletenessStatus === 'complete_draft' &&
    (!q.linkedAngioCaseId ||
      Boolean(linkedCase && linkedCase.published && linkedCase.workflowStatus === 'Published'));

  if (!isPublished && !params.isAdmin) {
    throw Object.assign(
      new Error('Access denied: unpublished angiography questions cannot be graded or revealed to learners.'),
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
    isCorrect: params.selectedIndex === q.correctIndex,
    correctIndex: q.correctIndex,
    diagnosticTitle: q.diagnosticTitle,
    angioDomain: q.angioDomain,
    angioCurriculumCategory: q.angioCurriculumCategory,
    correctAnswerExplanation: q.correctAnswerExplanation,
    incorrectOptionExplanations: q.incorrectOptionExplanations,
    pathophysiology: q.pathophysiology,
    clinicalManagementImplications: q.clinicalManagementImplications,
    examinationPearl: q.examinationPearl,
    commonExaminationTrap: q.commonExaminationTrap,
    guidelineReferences: q.guidelineReferences,
    trialReferenceIds: q.trialReferenceIds,
    postSubmissionAttribution: linkedCase
      ? {
          datasetName: linkedCase.provenance.datasetName,
          licence: linkedCase.provenance.licence,
          attributionText: linkedCase.provenance.attributionText,
          sourceUrl: linkedCase.provenance.sourceUrl,
        }
      : undefined,
    revealedAnnotations: linkedCase ? linkedCase.annotations : [],
    calculationSpec: q.calculationSpec,
  };
}

export interface AdminAngioQuestionPatch {
  workflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  diagnosticTitle?: string;
  clinicalVignette?: string;
  correctAnswerExplanation?: string;
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
  specialistVisualVerified?: boolean;
}

export function updateAdminAngioQuestionRecord(params: {
  questionId: string;
  patch: AdminAngioQuestionPatch;
  actorEmail: string;
}): AngioPilotQuestionRecord {
  const all = ensureQuestionsLoaded();
  const idx = all.findIndex((q) => q.id === params.questionId);
  if (idx < 0) {
    throw Object.assign(new Error(`Angiography question "${params.questionId}" not found.`), {
      statusCode: 404,
    });
  }

  const current = all[idx];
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

  const candidate: AngioPilotQuestionRecord = {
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
    const linkedCase = candidate.linkedAngioCaseId
      ? getAngioCaseByIdInternal(candidate.linkedAngioCaseId) || null
      : null;
    const gate = validateAngioQuestionForPublication(candidate, linkedCase);
    if (!gate.canPublish) {
      throw Object.assign(
        new Error(`Publication gate blocked: ${gate.blockers.join(' ')}`),
        { statusCode: 400 }
      );
    }
  }

  all[idx] = candidate;
  return candidate;
}

export function getAngioReadinessMetrics(): AngioReadinessMetrics {
  const media = getPublicAngioMediaSummary();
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

  const byDomain = {
    angio_anatomy_interpretation: questions.filter(
      (q) => q.angioDomain === 'angio_anatomy_interpretation'
    ).length,
    constructed_physiology_calculation: questions.filter(
      (q) => q.angioDomain === 'constructed_physiology_calculation'
    ).length,
    guideline_pci_revascularisation: questions.filter(
      (q) => q.angioDomain === 'guideline_pci_revascularisation'
    ).length,
  };

  const byDifficulty = {
    Foundation: questions.filter((q) => q.difficulty === 'Foundation').length,
    Advanced: questions.filter((q) => q.difficulty === 'Advanced').length,
    'Specialist / Board Examination': questions.filter(
      (q) => q.difficulty === 'Specialist / Board Examination'
    ).length,
  };

  return {
    authenticAngioCasesImported: media.totalCases,
    authenticAngioMediaAssets: media.totalAssets,
    videoAssetsCount: media.videoAssetsCount,
    imageAssetsCount: media.imageAssetsCount,
    totalMediaStorageBytes: media.totalStorageBytes,
    calibratedCasesCount: media.calibratedCasesCount,
    ivusAuthenticMediaCount: media.ivusAuthenticMediaCount,
    octAuthenticMediaCount: media.octAuthenticMediaCount,
    specialistApprovedCasesCount: media.specialistApprovedCasesCount,
    publishedCasesCount: media.publishedCasesCount,
    examEligibleCasesCount: media.examEligibleCasesCount,
    draftQuestionsAuthored: questions.length,
    completeDraftQuestionsCount: completeDrafts.length,
    incompleteQuestionTemplatesCount: incompleteTemplates.length,
    specialistApprovedQuestionsCount: approvedQuestions.length,
    publishedQuestionsCount: publishedQuestions.length,
    blueprintTargetQuestions: 100,
    byDomain,
    byDifficulty,
    verifiedGuidelinesAddedCount: PHASE_5A_ADDED_GUIDELINE_IDS.length,
    verifiedTrialsAddedCount: PHASE_5A_ADDED_TRIAL_IDS.length,
    persistenceMode: 'starter_tier_limited_preview',
    dicomNativeSupported: false,
  };
}
