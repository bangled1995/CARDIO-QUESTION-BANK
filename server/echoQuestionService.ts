import {
  CARDIOLOGY_GUIDELINE_BY_ID,
} from '../src/data/cardiologyGuidelinesRegistry.ts';
import type { CardiologyContentWorkflowStatus } from '../src/types/cardiology.ts';
import type { EchoMediaAsset } from '../src/types/echo.ts';
import type {
  CardiologyEchoQuestionRecord,
  EchoQuestionDomain,
  EchoQuestionGradedResult,
  EchoPilotReadinessSummary,
  SanitizedPreSubmissionEchoQuestion,
} from '../src/types/echoQuestions.ts';
import {
  ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE,
  ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE,
  ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE,
} from '../src/types/echoQuestions.ts';
import {
  assertNoEchoQuestionAnswerLeakage,
  computeEcho200CurriculumProgress,
  computeEchoPhase4dReadinessSummary,
  sanitizeEchoQuestionForPreSubmission,
  validateEchoQuestion,
} from '../src/utils/echoQuestionGovernance.ts';
import { ECHO_MASTERCLASS_FULL_BANK } from './data/echoExpansion/index.ts';
import { getAdminEchoCasesCatalog } from './echoMediaService.ts';

class EchoQuestionHttpError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export type ServerEchoQuestionWorkflowAction =
  | 'edit'
  | 'submit_evidence'
  | 'submit_review'
  | 'verify_visual'
  | 'approve'
  | 'publish'
  | 'return_for_revision'
  | 'reject'
  | 'unpublish'
  | 'withdraw';

// Runtime overlay for manual admin drafts & in-session review actions (Firestore cardio_questions is persistent authority)
const runtimeEchoQuestionOverlay = new Map<string, CardiologyEchoQuestionRecord>();

function getAllCurrentEchoQuestions(): CardiologyEchoQuestionRecord[] {
  const merged = new Map<string, CardiologyEchoQuestionRecord>();
  for (const base of ECHO_MASTERCLASS_FULL_BANK) {
    merged.set(base.id, base);
  }
  for (const [id, override] of runtimeEchoQuestionOverlay.entries()) {
    merged.set(id, override);
  }
  return Array.from(merged.values()).sort((a, b) => a.id.localeCompare(b.id));
}

function getEchoCaseLookup(): {
  assetsByCaseId: Map<string, EchoMediaAsset[]>;
  publishedCaseIds: Set<string>;
  casesSummary: Array<{
    id: string;
    caseCode: string;
    learnerSafeTitle: string;
    published: boolean;
    workflowStatus: string;
    licence: string;
    attributionText: string;
    calibrationStatus: string;
    views: string[];
    assetIds: string[];
  }>;
} {
  const catalog = getAdminEchoCasesCatalog();
  const assetsByCaseId = new Map<string, EchoMediaAsset[]>();
  const publishedCaseIds = new Set<string>();
  const casesSummary = catalog.cases.map((c) => {
    assetsByCaseId.set(c.id, c.mediaAssets || []);
    if (c.published && c.workflowStatus === 'Published') {
      publishedCaseIds.add(c.id);
    }
    const anyCalibrated = (c.mediaAssets || []).some(
      (a) => a.calibration && a.calibration.verificationStatus === 'verified'
    );
    return {
      id: c.id,
      caseCode: c.caseCode,
      learnerSafeTitle: c.learnerSafeTitle,
      published: c.published,
      workflowStatus: c.workflowStatus,
      licence: c.provenance?.licence || 'Unknown',
      attributionText: c.provenance?.attributionText || '',
      calibrationStatus: anyCalibrated ? 'verified' : 'uncalibrated_qualitative_only',
      views: c.viewsIncluded || [],
      assetIds: (c.mediaAssets || []).map((a) => a.assetId),
    };
  });
  return { assetsByCaseId, publishedCaseIds, casesSummary };
}

function getLinkedAssetsForQuestion(
  question: CardiologyEchoQuestionRecord,
  assetsByCaseId: Map<string, EchoMediaAsset[]>
): EchoMediaAsset[] {
  if (!question.mediaBasedQuestion || !question.linkedEchoCaseId) return [];
  const allCaseAssets = assetsByCaseId.get(question.linkedEchoCaseId) || [];
  if (question.linkedAssetIds.length === 0) return allCaseAssets;
  const filtered = allCaseAssets.filter((a) => question.linkedAssetIds.includes(a.assetId));
  return filtered.length > 0 ? filtered : allCaseAssets;
}

/**
 * Public non-sensitive Phase 4D summary counters.
 * Contains ZERO answer keys, ZERO explanations, ZERO diagnostic titles.
 */
export function getPublicEchoQuestionBankSummary(geminiConfigured = false) {
  const all = getAllCurrentEchoQuestions();
  const { publishedCaseIds } = getEchoCaseLookup();
  const readiness = computeEchoPhase4dReadinessSummary(all, publishedCaseIds);

  return {
    phase: '4D',
    targetTotalQuestions: readiness.finalCurriculumTarget,
    totalAuthoredQuestions: readiness.totalAuthoredDrafts,
    completeDraftCount: readiness.completeDraftCount,
    incompleteTemplateCount: readiness.incompleteTemplateCount,
    domainACount: readiness.domainCounts.authentic_video_interpretation,
    domainBCount: readiness.domainCounts.constructed_haemodynamic_calculation,
    domainCCount: readiness.domainCounts.guideline_clinical_reasoning,
    difficultyDistribution: readiness.difficultyCounts,
    specialistApprovedCount: readiness.approvedNotPublishedCount + readiness.publishedCount,
    publishedCount: readiness.publishedCount,
    remainingTo200Target: Math.max(0, readiness.finalCurriculumTarget - readiness.totalAuthoredDrafts),
    curriculumProgress: readiness.curriculumProgress,
    publishedEchoCasesCount: publishedCaseIds.size,
    geminiConfigured,
    requiresGeminiApiForPilot: false,
    autoPublished: false,
  };
}

/**
 * Strictly admin-only payload returning all Echo questions (including unpublished drafts,
 * answer keys, QC reports, readiness dashboard metrics, and linked case metadata).
 */
export function getAdminEchoQuestionsPayload(): {
  questions: CardiologyEchoQuestionRecord[];
  readiness: EchoPilotReadinessSummary;
  casesSummary: ReturnType<typeof getEchoCaseLookup>['casesSummary'];
  publishedCaseIds: string[];
} {
  const all = getAllCurrentEchoQuestions();
  const { publishedCaseIds, casesSummary } = getEchoCaseLookup();
  const enriched = all.map((q) => ({
    ...q,
    qualityReport: validateEchoQuestion(q, {
      publishedEchoCaseIds: publishedCaseIds,
    }),
  }));
  const readiness = computeEchoPhase4dReadinessSummary(enriched, publishedCaseIds);
  return {
    questions: enriched,
    readiness,
    casesSummary,
    publishedCaseIds: Array.from(publishedCaseIds),
  };
}

/**
 * Strictly sanitized pre-submission learner question catalog.
 * - Non-admin callers ONLY receive Published + complete_draft items (and for Domain A, only when linked case is Published).
 * - Admin callers with `includeUnpublished: true` receive sanitized pre-submission previews for visual/workflow QA.
 * - Asserts ZERO protected answer/explanation/diagnostic-title keys leak pre-submission.
 */
export function getLearnerEchoQuestionsPayload(options: {
  isAdmin: boolean;
  includeUnpublished: boolean;
}): {
  questions: SanitizedPreSubmissionEchoQuestion[];
  publishedCount: number;
  totalAuthoredCount: number;
  adminPreviewMode: boolean;
  curriculumProgress: ReturnType<typeof computeEcho200CurriculumProgress>;
} {
  const all = getAllCurrentEchoQuestions();
  const { assetsByCaseId, publishedCaseIds } = getEchoCaseLookup();
  const adminPreviewMode = Boolean(options.isAdmin && options.includeUnpublished);

  const eligible = all.filter((q) => {
    if (adminPreviewMode) return true;
    if (!q.published || q.workflowStatus !== 'Published') return false;
    if (q.draftCompletenessStatus !== 'complete_draft') return false;
    if (q.mediaBasedQuestion && (!q.linkedEchoCaseId || !publishedCaseIds.has(q.linkedEchoCaseId))) {
      return false;
    }
    return true;
  });

  const sanitized = eligible.map((q) => {
    const assets = getLinkedAssetsForQuestion(q, assetsByCaseId);
    const s = sanitizeEchoQuestionForPreSubmission(q, assets);
    const leakCheck = assertNoEchoQuestionAnswerLeakage(s);
    if (!leakCheck.safe) {
      throw new EchoQuestionHttpError(
        `Pre-submission sanitization safeguard triggered: blocked keys [${leakCheck.leakedKeys.join(', ')}]`,
        500
      );
    }
    return s;
  });

  const publishedCount = all.filter(
    (q) => q.published && q.workflowStatus === 'Published'
  ).length;

  return {
    questions: sanitized,
    publishedCount,
    totalAuthoredCount: all.length,
    adminPreviewMode,
    curriculumProgress: computeEcho200CurriculumProgress(all),
  };
}

/**
 * Authenticated server-side grading endpoint for Phase 4D Echo questions.
 * - Enforces 403 for unpublished questions unless caller is an authorised specialist admin.
 * - Enforces 403 if examModeActive === true (prevents premature reveal before exam submission).
 * - Returns full 14-section post-submission educational explanation + full provenance & attribution.
 */
export function gradeEchoQuestionSubmission(params: {
  questionId: string;
  selectedIndex: number;
  isAdmin: boolean;
  examModeActive?: boolean;
}): EchoQuestionGradedResult {
  if (params.examModeActive) {
    throw new EchoQuestionHttpError(
      'Answer keys and explanations cannot be disclosed while an examination session is active prior to submission.',
      403
    );
  }

  if (
    typeof params.selectedIndex !== 'number' ||
    !Number.isInteger(params.selectedIndex) ||
    params.selectedIndex < 0 ||
    params.selectedIndex > 4
  ) {
    throw new EchoQuestionHttpError('selectedIndex must be an integer between 0 and 4.', 400);
  }

  const all = getAllCurrentEchoQuestions();
  const question = all.find((q) => q.id === params.questionId);
  if (!question) {
    throw new EchoQuestionHttpError(`Echo question "${params.questionId}" was not found.`, 404);
  }

  const { publishedCaseIds } = getEchoCaseLookup();
  const isPubliclyPublished =
    question.published &&
    question.workflowStatus === 'Published' &&
    question.draftCompletenessStatus === 'complete_draft' &&
    (!question.mediaBasedQuestion ||
      (Boolean(question.linkedEchoCaseId) && publishedCaseIds.has(question.linkedEchoCaseId!)));

  if (!isPubliclyPublished && !params.isAdmin) {
    throw new EchoQuestionHttpError(
      'Unpublished echocardiography question drafts are restricted to authorised Cardiology specialist administrators.',
      403
    );
  }

  return {
    questionId: question.id,
    learnerSafeCode: question.learnerSafeCode,
    title: question.title,
    echoDomain: question.echoDomain,
    echoCurriculumCategory: question.echoCurriculumCategory,
    options: [...question.options] as [string, string, string, string, string],
    selectedIndex: params.selectedIndex,
    correctIndex: question.correctIndex,
    isCorrect: params.selectedIndex === question.correctIndex,
    optionExplanations: [...question.optionExplanations] as [string, string, string, string, string],
    incorrectOptionExplanations: { ...question.incorrectOptionExplanations },
    correctAnswerExplanation: question.correctAnswerExplanation,
    pathophysiology: question.pathophysiology,
    diagnosticReasoningPathway: question.diagnosticReasoningPathway,
    clinicalManagementImplications: question.clinicalManagementImplications,
    examinationPearl: question.examinationPearl,
    commonExaminationTrap: question.commonExaminationTrap,
    guidelineComparisonNotes: question.guidelineComparisonNotes,
    limitationsOfSingleViewOrData: question.limitationsOfSingleViewOrData,
    calculationSpec: question.calculationSpec ? { ...question.calculationSpec } : undefined,
    structuredEchoInterpretationSummary: question.structuredEchoInterpretationSummary,
    postSubmissionAnnotations: [...(question.postSubmissionAnnotations || [])],
    provenance: { ...question.provenance },
    guidelineReferences: question.guidelineReferences.map((g) => ({ ...g })),
    guidelineComparisonId: question.guidelineComparisonId,
    trialReferenceIds: [...question.trialReferenceIds],
    isAdminPreview: !isPubliclyPublished && params.isAdmin,
    version: question.version,
    gradedAtIso: new Date().toISOString(),
  };
}

export interface CreateManualEchoQuestionPayload {
  id?: string;
  echoDomain: EchoQuestionDomain;
  echoCurriculumCategory: CardiologyEchoQuestionRecord['echoCurriculumCategory'];
  title: string;
  category: CardiologyEchoQuestionRecord['category'];
  subcategory: string;
  difficulty: CardiologyEchoQuestionRecord['difficulty'];
  questionType: CardiologyEchoQuestionRecord['questionType'];
  guidelineFramework: CardiologyEchoQuestionRecord['guidelineFramework'];
  estimatedTimeSec?: number;
  linkedEchoCaseId?: string | null;
  linkedAssetIds?: string[];
  imagingModality?: CardiologyEchoQuestionRecord['imagingModality'];
  imagingViews?: CardiologyEchoQuestionRecord['imagingViews'];
  recommendedFrameIndex?: number | null;
  recommendedTimestampSec?: number | null;
  requiresVisualFrameVerification?: boolean;
  isUncalibratedMeasurementQuestion?: boolean;
  patientDemographics?: string;
  medicalHistory?: string;
  clinicalExamination?: string;
  investigations?: Array<{ parameter: string; siValue: string; conventionalValue?: string }>;
  clinicalVignette: string;
  options: [string, string, string, string, string];
  correctIndex: number;
  optionExplanations: [string, string, string, string, string];
  correctAnswerExplanation: string;
  pathophysiology: string;
  diagnosticReasoningPathway: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineComparisonNotes?: string;
  limitationsOfSingleViewOrData?: string;
  guidelineIds: string[];
  trialReferenceIds?: string[];
  draftCompletenessStatus?: 'complete_draft' | 'incomplete_template';
}

/**
 * Manual specialist draft creation (strictly unpublished Draft, v1).
 */
export function createAdminEchoQuestionDraft(params: {
  payload: CreateManualEchoQuestionPayload;
  actorEmail: string;
  actorUid: string;
}): CardiologyEchoQuestionRecord {
  const p = params.payload;
  const all = getAllCurrentEchoQuestions();
  const { casesSummary, publishedCaseIds } = getEchoCaseLookup();

  if (!p.title?.trim() || !p.clinicalVignette?.trim()) {
    throw new EchoQuestionHttpError('Title and clinical vignette are required.', 400);
  }
  if (!Array.isArray(p.options) || p.options.length !== 5) {
    throw new EchoQuestionHttpError('Exactly five answer options are required.', 400);
  }
  if (!Number.isInteger(p.correctIndex) || p.correctIndex < 0 || p.correctIndex > 4) {
    throw new EchoQuestionHttpError('correctIndex must be an integer between 0 and 4.', 400);
  }

  const isVideoDomain = p.echoDomain === 'authentic_video_interpretation';
  const linkedCase = isVideoDomain && p.linkedEchoCaseId
    ? casesSummary.find((c) => c.id === p.linkedEchoCaseId)
    : undefined;

  if (isVideoDomain && !linkedCase) {
    throw new EchoQuestionHttpError(
      'Domain A video-linked questions must select a valid authentic pilot echo case.',
      400
    );
  }

  const guidelineReferences = (p.guidelineIds || [])
    .map((gid) => CARDIOLOGY_GUIDELINE_BY_ID[gid])
    .filter((g) => Boolean(g) && !g.superseded)
    .map((g) => ({
      id: g.id,
      organization: g.organization,
      title: g.title,
      year: String(g.publicationYear),
      url: g.officialUrl,
      documentType: g.documentType,
      verificationStatus: 'verified' as const,
    }));

  if (guidelineReferences.length === 0) {
    throw new EchoQuestionHttpError(
      'At least one verified, non-superseded official guideline reference is required.',
      400
    );
  }

  const nowIso = new Date().toISOString();
  const nextIndex = all.length + 1;
  const id =
    p.id && /^[a-zA-Z0-9_-]{4,64}$/.test(p.id)
      ? p.id
      : `cardio_echo_q_manual_${String(nextIndex).padStart(3, '0')}_${Date.now().toString(36)}`;

  const scenarioDisclosure = isVideoDomain
    ? ECHO_AUTHENTIC_VIDEO_SCENARIO_DISCLOSURE
    : p.echoDomain === 'constructed_haemodynamic_calculation'
      ? ECHO_CONSTRUCTED_NUMERICAL_SCENARIO_DISCLOSURE
      : ECHO_GUIDELINE_REASONING_SCENARIO_DISCLOSURE;

  const incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string> = {
    '0': p.optionExplanations?.[0] || '',
    '1': p.optionExplanations?.[1] || '',
    '2': p.optionExplanations?.[2] || '',
    '3': p.optionExplanations?.[3] || '',
    '4': p.optionExplanations?.[4] || '',
  };

  const draftCompleteness =
    p.draftCompletenessStatus ||
    (isVideoDomain && p.requiresVisualFrameVerification ? 'incomplete_template' : 'complete_draft');

  const record: CardiologyEchoQuestionRecord = {
    id,
    modality: 'echo',
    echoDomain: p.echoDomain,
    echoCurriculumCategory: p.echoCurriculumCategory,
    title: p.title.trim(),
    learnerSafeCode: `ECHO-Q-M${String(nextIndex).padStart(3, '0')}`,
    linkedEchoCaseId: linkedCase ? linkedCase.id : null,
    linkedEchoCaseCode: linkedCase ? linkedCase.caseCode : null,
    linkedAssetIds: linkedCase
      ? p.linkedAssetIds && p.linkedAssetIds.length > 0
        ? p.linkedAssetIds
        : linkedCase.assetIds
      : [],
    imagingModality:
      p.imagingModality ||
      (isVideoDomain ? '2D_TTE' : 'Media-Free Numerical / Guideline'),
    imagingViews:
      p.imagingViews && p.imagingViews.length > 0
        ? p.imagingViews
        : ((linkedCase?.views || []) as CardiologyEchoQuestionRecord['imagingViews']),
    mediaCalibrationStatus: isVideoDomain
      ? (linkedCase?.calibrationStatus as CardiologyEchoQuestionRecord['mediaCalibrationStatus']) ||
        'uncalibrated_qualitative_only'
      : 'not_applicable',
    mediaBasedQuestion: isVideoDomain,
    requiresVisualFrameVerification: Boolean(isVideoDomain && p.requiresVisualFrameVerification),
    specialistVisualVerified: false,
    isUncalibratedMeasurementQuestion: Boolean(p.isUncalibratedMeasurementQuestion),
    recommendedFrameIndex: p.recommendedFrameIndex ?? null,
    recommendedTimestampSec: p.recommendedTimestampSec ?? null,
    clinicalVignette: p.clinicalVignette.trim(),
    scenarioDisclosure,
    simulatedScenarioDisclosed: true,
    patientDemographics: p.patientDemographics?.trim() || 'Adult cardiology patient',
    medicalHistory: p.medicalHistory?.trim() || 'See clinical vignette.',
    clinicalExamination: p.clinicalExamination?.trim() || 'See clinical vignette.',
    investigations: Array.isArray(p.investigations) ? p.investigations : [],
    options: p.options,
    correctIndex: p.correctIndex as 0 | 1 | 2 | 3 | 4,
    optionExplanations: p.optionExplanations,
    incorrectOptionExplanations,
    correctAnswerExplanation: p.correctAnswerExplanation.trim(),
    pathophysiology: p.pathophysiology.trim(),
    diagnosticReasoningPathway: p.diagnosticReasoningPathway.trim(),
    clinicalManagementImplications: p.clinicalManagementImplications.trim(),
    examinationPearl: p.examinationPearl.trim(),
    commonExaminationTrap: p.commonExaminationTrap.trim(),
    guidelineComparisonNotes: p.guidelineComparisonNotes?.trim() || '',
    limitationsOfSingleViewOrData: p.limitationsOfSingleViewOrData?.trim() || '',
    postSubmissionAnnotations: [],
    category: p.category,
    subcategory: p.subcategory.trim() || p.echoCurriculumCategory,
    difficulty: p.difficulty,
    questionType: p.questionType,
    guidelineFramework: p.guidelineFramework,
    estimatedTimeSec: Math.min(300, Math.max(30, Number(p.estimatedTimeSec || 90))),
    guidelineReferences,
    trialReferenceIds: p.trialReferenceIds || [],
    dateOfEvidenceVerification: nowIso.slice(0, 10),
    provenance: linkedCase
      ? {
          mediaOrigin: 'authentic_clinical_pilot',
          sourceAttribution: linkedCase.attributionText,
          licenceReference: linkedCase.licence,
          shareAlikeRequired: linkedCase.licence.toUpperCase().includes('SA'),
          attributionRevealsDiagnosis: true,
          attributionHandlingNote:
            'Authentic clinical echo media linked; full source citation displayed post-submission.',
          deIdentificationStatus: 'Verified De-Identified',
        }
      : {
          mediaOrigin:
            p.echoDomain === 'constructed_haemodynamic_calculation'
              ? 'constructed_educational_numerical'
              : 'constructed_guideline_vignette',
          shareAlikeRequired: false,
          attributionRevealsDiagnosis: false,
          attributionHandlingNote: 'Media-free original educational question.',
          deIdentificationStatus: 'Not Applicable (Media-Free Constructed Scenario)',
        },
    draftCompletenessStatus: draftCompleteness,
    specialistReviewStatus:
      draftCompleteness === 'incomplete_template'
        ? 'specialist_visual_verification_required'
        : 'specialist_review_required',
    examinationSuitability:
      draftCompleteness === 'incomplete_template'
        ? 'blocked_visual_verification_required'
        : 'eligible_after_specialist_approval',
    workflowStatus: 'Draft',
    published: false,
    isAiGenerated: false,
    version: 1,
    approvalHistory: [
      {
        action: 'created',
        fromStatus: 'Draft',
        toStatus: 'Draft',
        actorEmail: params.actorEmail,
        actorUid: params.actorUid,
        timestampIso: nowIso,
        notes: 'Manual Echo Question Studio draft created (unpublished).',
      },
    ],
    createdBy: params.actorUid,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  record.qualityReport = validateEchoQuestion(record, {
    existingQuestions: all,
    publishedEchoCaseIds: publishedCaseIds,
  });

  runtimeEchoQuestionOverlay.set(record.id, record);
  return record;
}

/**
 * Runtime specialist governance transition handler (mirrors Firestore transactional checks).
 */
export function updateAdminEchoQuestionRuntime(params: {
  questionId: string;
  action: ServerEchoQuestionWorkflowAction;
  actorEmail: string;
  actorUid: string;
  reviewNotes?: string;
  patch?: Partial<CardiologyEchoQuestionRecord>;
}): CardiologyEchoQuestionRecord {
  const all = getAllCurrentEchoQuestions();
  const current = all.find((q) => q.id === params.questionId);
  if (!current) {
    throw new EchoQuestionHttpError(`Echo question "${params.questionId}" not found.`, 404);
  }
  const { publishedCaseIds } = getEchoCaseLookup();
  const nowIso = new Date().toISOString();

  const next: CardiologyEchoQuestionRecord = {
    ...current,
    ...(params.patch || {}),
    id: current.id,
    modality: 'echo',
    version: current.version + 1,
    reviewedBy: params.actorEmail,
    reviewNotes: params.reviewNotes ?? current.reviewNotes,
    updatedAtIso: nowIso,
  };

  let targetStatus: CardiologyContentWorkflowStatus = next.workflowStatus;
  let targetPublished = next.published;
  let historyAction: CardiologyEchoQuestionRecord['approvalHistory'][number]['action'] = 'edited';

  switch (params.action) {
    case 'edit':
      historyAction = 'edited';
      break;
    case 'submit_evidence':
      targetStatus = 'Evidence Verification';
      targetPublished = false;
      historyAction = 'submitted_evidence';
      break;
    case 'submit_review':
      targetStatus = 'Specialist Review';
      targetPublished = false;
      historyAction = 'submitted_review';
      break;
    case 'verify_visual':
      next.specialistVisualVerified = true;
      next.draftCompletenessStatus = 'complete_draft';
      next.specialistReviewStatus = 'specialist_review_required';
      next.examinationSuitability = 'eligible_after_specialist_approval';
      historyAction = 'edited';
      break;
    case 'approve': {
      const qc = validateEchoQuestion(next, { publishedEchoCaseIds: publishedCaseIds });
      if (!qc.passed) {
        throw new EchoQuestionHttpError(
          `Cannot approve: QC failed (${qc.issues
            .filter((i) => i.severity === 'error')
            .map((i) => i.message)
            .join('; ')})`,
          400
        );
      }
      if (next.draftCompletenessStatus !== 'complete_draft') {
        throw new EchoQuestionHttpError(
          'Incomplete visual templates cannot be approved until specialist visual verification is complete.',
          400
        );
      }
      targetStatus = 'Approved';
      targetPublished = false;
      next.specialistReviewStatus = 'specialist_validated';
      historyAction = 'approved';
      break;
    }
    case 'publish': {
      const qc = validateEchoQuestion(next, { publishedEchoCaseIds: publishedCaseIds });
      if (!qc.publishEligible) {
        throw new EchoQuestionHttpError(
          `Publication blocked: ${qc.publishBlockers.join(' ')}`,
          400
        );
      }
      targetStatus = 'Published';
      targetPublished = true;
      next.specialistReviewStatus = 'specialist_validated';
      historyAction = 'published';
      break;
    }
    case 'return_for_revision':
      targetStatus = 'Returned for Revision';
      targetPublished = false;
      historyAction = 'returned_for_revision';
      break;
    case 'reject':
      targetStatus = 'Rejected';
      targetPublished = false;
      historyAction = 'rejected';
      break;
    case 'unpublish':
      targetStatus = 'Approved';
      targetPublished = false;
      historyAction = 'unpublished';
      break;
    case 'withdraw':
      targetStatus = 'Withdrawn';
      targetPublished = false;
      historyAction = 'withdrawn';
      break;
  }

  next.workflowStatus = targetStatus;
  next.published = targetPublished;
  next.qualityReport = validateEchoQuestion(next, { publishedEchoCaseIds: publishedCaseIds });
  next.approvalHistory = [
    ...(current.approvalHistory || []),
    {
      action: historyAction,
      fromStatus: current.workflowStatus,
      toStatus: targetStatus,
      actorEmail: params.actorEmail,
      actorUid: params.actorUid,
      timestampIso: nowIso,
      notes: params.reviewNotes,
    },
  ].slice(-30);

  runtimeEchoQuestionOverlay.set(next.id, next);
  return next;
}
