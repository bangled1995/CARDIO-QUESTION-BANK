/**
 * Protected Server-Side General Cardiology Question Bank Service (Phase 7A)
 *
 * Strictly server-only. NEVER import from src/ or expose in public/ or client bundles.
 * - Serves all repository-backed Phase 7A general cardiology questions (Option A target: 2,100 across 22 categories).
 * - Maintains persistent authoring checkpoint manifest at server/data/general-cardiology-authoring-manifest.json.
 * - Enforces fail-closed learner protection: non-admins receive ZERO unpublished drafts and HTTP 403 on unpublished grading.
 * - Runs full extended QC, verified guideline/trial checks, and cross-bank duplicate detection against both
 *   Phase 7A general questions AND all 350 existing specialist/evidence questions.
 * - Preserves all existing 39 cardio_* collections, 61 cm_* keys, and Nephrology isolation.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
} from '../src/data/cardiologyCurriculum.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_DIFFICULTY_WEIGHTS,
  type CardiologyContentWorkflowStatus,
  type CardiologyGuidelineFramework,
  type CardiologyModuleId,
  type CardiologyQualityReport,
  type CardiologyQuestion,
  type CardiologyQuestionDifficulty,
  type CardiologyQuestionType,
  type CardiologyTopic,
} from '../src/types/cardiology.ts';
import {
  canPublishCardiologyQuestion,
  computeSemanticStemSimilarity,
  validateCardiologyQuestionExtended,
} from '../src/utils/cardiologyQualityControl.ts';
import {
  GENERAL_CARDIOLOGY_BATCH_METADATA,
  GENERAL_CARDIOLOGY_QUESTION_BANK,
  type GeneralCardiologyBatchDescriptor,
} from './data/generalCardiology/index.ts';
import { ECHO_PILOT_QUESTION_BANK } from './data/echoPilotQuestionBank.ts';
import { ANGIO_PILOT_QUESTIONS } from './data/angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from './data/cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from './data/ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from './data/haemodynamicsPilotQuestions.ts';
import { INTEGRATED_PILOT_QUESTIONS } from './data/integratedClinicalCaseQuestions.ts';
import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';
import { getIncompleteQuestionQueue } from './specialistGovernanceService.ts';

const ROOT_DIR = process.cwd();
export const GENERAL_CARDIOLOGY_MANIFEST_PATH = path.resolve(
  ROOT_DIR,
  'server/data/general-cardiology-authoring-manifest.json'
);
const DRAFT_OVERRIDES_PATH = path.resolve(
  ROOT_DIR,
  'server/data/general-cardiology-draft-overrides.json'
);

const ALLOWED_WORKFLOW_TRANSITIONS: Record<
  CardiologyContentWorkflowStatus,
  CardiologyContentWorkflowStatus[]
> = {
  Imported: ['Technical Validation', 'Draft', 'Rejected'],
  'Technical Validation': ['Draft', 'Returned for Revision', 'Rejected'],
  Draft: ['Evidence Verification', 'Returned for Revision', 'Rejected'],
  'Evidence Verification': ['Specialist Review', 'Returned for Revision', 'Draft'],
  'Specialist Review': ['Approved', 'Returned for Revision', 'Rejected'],
  Approved: ['Published', 'Returned for Revision', 'Withdrawn'],
  Published: ['Withdrawn', 'Returned for Revision'],
  'Returned for Revision': ['Draft', 'Evidence Verification', 'Rejected'],
  Rejected: ['Draft'],
  Withdrawn: ['Draft'],
};

const GUIDELINE_MAP = new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g]));
const TRIAL_MAP = new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t]));

export interface LearnerSafeGeneralQuestion {
  id: string;
  category: CardiologyTopic;
  subcategory: string;
  learningObjective?: string;
  difficulty: CardiologyQuestionDifficulty;
  questionType: CardiologyQuestionType;
  guidelineFramework: CardiologyGuidelineFramework;
  estimatedTimeSec: number;
  patientDemographics: string;
  medicalHistory: string;
  clinicalExamination: string;
  clinicalVignette: string;
  investigations: CardiologyQuestion['investigations'];
  options: [string, string, string, string, string];
  mediaItems: CardiologyQuestion['mediaItems'];
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  modality: CardiologyQuestion['modality'];
  simulatedScenarioDisclosed?: boolean;
  authoringBatchId?: string;
  relatedModuleLinks?: CardiologyModuleId[];
  guidelineCount: number;
  trialCount: number;
}

export interface GeneralQuestionDuplicateMatch {
  questionId: string;
  comparedWithId: string;
  comparedBank: 'general_cardiology' | 'existing_specialist_bank';
  similarity: number;
  severity: 'high_risk' | 'moderate_review';
}

export interface CategoryAuthoringProgressRow {
  number: number;
  category: CardiologyTopic;
  targetQuestions: number;
  authoredQuestions: number;
  completeDrafts: number;
  incompleteTemplates: number;
  publishedQuestions: number;
  remainingQuestions: number;
  completionPct: number;
}

export interface GeneralCardiologyAuthoringManifest {
  manifestVersion: string;
  phase: '7A';
  status: 'in_progress' | 'completed';
  generatedAtIso: string;
  targetBlueprintOption: 'Option A (2,100 General Cardiology Questions across 22 Curriculum Categories)';
  totalTarget: number;
  authoredCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  publishedCount: number;
  remainingCount: number;
  completionPct: number;
  nextCheckpoint: string;
  existingSpecialistBankPreserved: {
    totalQuestions: number;
    completeDrafts: number;
    incompleteTemplates: number;
    breakdown: Record<string, number>;
  };
  completedBatches: GeneralCardiologyBatchDescriptor[];
  authoredQuestionIds: string[];
  categoryProgress: CategoryAuthoringProgressRow[];
  difficultyBreakdown: Record<
    CardiologyQuestionDifficulty,
    { authored: number; targetPct: number; actualPct: number; fullBankTarget: number }
  >;
  optionIndexBreakdown: Record<'0' | '1' | '2' | '3' | '4', { label: string; count: number; pct: number }>;
  qualitySummary: {
    passedCount: number;
    failedCount: number;
    totalErrors: number;
    totalWarnings: number;
    failedQuestionIds: string[];
  };
  duplicateSummary: {
    comparedAgainstGeneralCount: number;
    comparedAgainstSpecialistCount: number;
    highRiskCount: number;
    moderateReviewCount: number;
    highRiskMatches: GeneralQuestionDuplicateMatch[];
    moderateReviewMatches: GeneralQuestionDuplicateMatch[];
  };
  evidenceSummary: {
    totalGuidelineCitations: number;
    verifiedGuidelineCitations: number;
    unverifiedGuidelineCitations: number;
    supersededGuidelineCitations: number;
    totalTrialCitations: number;
    verifiedTrialCitations: number;
    unverifiedTrialCitations: number;
    uniqueGuidelineIdsCited: number;
    uniqueTrialIdsCited: number;
  };
  governanceStatus: {
    allUnpublishedDrafts: boolean;
    publishedCount: number;
    approvedAwaitingPublicationCount: number;
    inSpecialistReviewCount: number;
    returnedForRevisionCount: number;
    overallProductionReady: false;
    scoredLearnerExamsEnabled: false;
    persistenceMode: 'starter_tier_limited_preview';
    deferredProductionItems: string[];
  };
  fileChecksums: Record<string, string>;
}

interface ExistingCrossBankCorpusItem {
  id: string;
  title: string;
  clinicalVignette: string;
}

let cachedCrossBankCorpus: ExistingCrossBankCorpusItem[] | null = null;
let cachedOverrides: Record<string, CardiologyQuestion> | null = null;

function loadDraftOverrides(): Record<string, CardiologyQuestion> {
  if (cachedOverrides) return cachedOverrides;
  try {
    if (fs.existsSync(DRAFT_OVERRIDES_PATH)) {
      const raw = fs.readFileSync(DRAFT_OVERRIDES_PATH, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        cachedOverrides = parsed as Record<string, CardiologyQuestion>;
        return cachedOverrides;
      }
    }
  } catch {
    // Ignore malformed optional override cache and fall back cleanly to repository baseline.
  }
  cachedOverrides = {};
  return cachedOverrides;
}

function saveDraftOverrides(overrides: Record<string, CardiologyQuestion>): void {
  cachedOverrides = overrides;
  fs.writeFileSync(DRAFT_OVERRIDES_PATH, JSON.stringify(overrides, null, 2) + '\n', 'utf8');
}

function extractCrossBankText(raw: object): ExistingCrossBankCorpusItem {
  const rec = raw as Record<string, unknown>;
  const id = String(rec.id || '');
  const title = String(rec.title || rec.subcategory || rec.domain || '');
  const clinicalVignette = String(
    rec.clinicalVignette || rec.stem || rec.vignette || rec.prompt || rec.questionText || ''
  );
  return { id, title, clinicalVignette };
}

function getExistingSpecialistCrossBankCorpus(): ExistingCrossBankCorpusItem[] {
  if (cachedCrossBankCorpus) return cachedCrossBankCorpus;
  const items: ExistingCrossBankCorpusItem[] = [
    ...ECG_PILOT_QUESTION_DRAFTS.map(extractCrossBankText),
    ...ECHO_PILOT_QUESTION_BANK.map(extractCrossBankText),
    ...ANGIO_PILOT_QUESTIONS.map(extractCrossBankText),
    ...CMR_PILOT_QUESTIONS.map(extractCrossBankText),
    ...CT_PILOT_QUESTIONS.map(extractCrossBankText),
    ...HAEMODYNAMICS_PILOT_QUESTIONS.map(extractCrossBankText),
    ...INTEGRATED_PILOT_QUESTIONS.map(extractCrossBankText),
    ...EVIDENCE_PILOT_QUESTIONS.map(extractCrossBankText),
  ];

  cachedCrossBankCorpus = items;
  return items;
}

export function getAllGeneralCardiologyQuestions(): CardiologyQuestion[] {
  const overrides = loadDraftOverrides();
  return GENERAL_CARDIOLOGY_QUESTION_BANK.map((q) => overrides[q.id] || q);
}

export function getGeneralCardiologyQuestionById(id: string): CardiologyQuestion | undefined {
  const normalized = String(id || '').trim();
  if (!normalized) return undefined;
  return getAllGeneralCardiologyQuestions().find((q) => q.id === normalized);
}

/**
 * Strictly sanitises a question before sending it to any pre-answer API consumer.
 * Removes title (preventing spoiler leaks), correctIndex, all answer explanations,
 * pathophysiology, reasoning, management pearls, traps, and internal review metadata.
 */
export function toLearnerSafeGeneralQuestion(
  q: CardiologyQuestion
): LearnerSafeGeneralQuestion {
  return {
    id: q.id,
    category: q.category,
    subcategory: q.subcategory,
    learningObjective: q.learningObjective,
    difficulty: q.difficulty,
    questionType: q.questionType,
    guidelineFramework: q.guidelineFramework,
    estimatedTimeSec: q.estimatedTimeSec,
    patientDemographics: q.patientDemographics,
    medicalHistory: q.medicalHistory,
    clinicalExamination: q.clinicalExamination,
    clinicalVignette: q.clinicalVignette,
    investigations: q.investigations,
    options: q.options,
    mediaItems: q.mediaItems,
    workflowStatus: q.workflowStatus,
    published: q.published,
    modality: q.modality,
    simulatedScenarioDisclosed: q.simulatedScenarioDisclosed,
    authoringBatchId: q.authoringBatchId,
    relatedModuleLinks: q.relatedModuleLinks,
    guidelineCount: q.guidelineReferences.length,
    trialCount: (q.trialReferenceIds || []).length,
  };
}

function deterministicShuffle<T>(items: T[], seedStr: string): T[] {
  const arr = [...items];
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextRand = () => {
    hash += 0x6d2b79f5;
    let t = Math.imul(hash ^ (hash >>> 15), 1 | hash);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export interface GeneralQuestionQueryParams {
  categories?: string[];
  subcategory?: string;
  difficulty?: string;
  guidelineFramework?: string;
  questionType?: string;
  workflowStatus?: string;
  batchId?: string;
  trialOnly?: boolean;
  search?: string;
  page?: number;
  pageSize?: number;
  shuffleSeed?: string;
  includeDrafts?: boolean;
  isVerifiedAdmin: boolean;
}

export function queryGeneralCardiologyQuestions(params: GeneralQuestionQueryParams) {
  const all = getAllGeneralCardiologyQuestions();
  const canSeeDrafts = Boolean(params.isVerifiedAdmin && params.includeDrafts);

  // Fail-closed: non-admins ONLY ever receive published questions.
  let filtered = canSeeDrafts
    ? all
    : all.filter((q) => q.published === true && q.workflowStatus === 'Published');

  if (params.categories && params.categories.length > 0) {
    const set = new Set(params.categories.map((c) => c.trim().toLowerCase()));
    filtered = filtered.filter((q) => set.has(q.category.toLowerCase()));
  }
  if (params.subcategory && params.subcategory.trim()) {
    const sub = params.subcategory.trim().toLowerCase();
    filtered = filtered.filter((q) => q.subcategory.toLowerCase().includes(sub));
  }
  if (params.difficulty && params.difficulty.trim() && params.difficulty !== 'All') {
    filtered = filtered.filter((q) => q.difficulty === params.difficulty);
  }
  if (
    params.guidelineFramework &&
    params.guidelineFramework.trim() &&
    params.guidelineFramework !== 'All'
  ) {
    filtered = filtered.filter((q) => q.guidelineFramework === params.guidelineFramework);
  }
  if (params.questionType && params.questionType.trim() && params.questionType !== 'All') {
    filtered = filtered.filter((q) => q.questionType === params.questionType);
  }
  if (canSeeDrafts && params.workflowStatus && params.workflowStatus !== 'All') {
    filtered = filtered.filter((q) => q.workflowStatus === params.workflowStatus);
  }
  if (canSeeDrafts && params.batchId && params.batchId !== 'All') {
    filtered = filtered.filter((q) => q.authoringBatchId === params.batchId);
  }
  if (params.trialOnly) {
    filtered = filtered.filter((q) => (q.trialReferenceIds || []).length > 0);
  }
  if (params.search && params.search.trim()) {
    const needle = params.search.trim().toLowerCase();
    filtered = filtered.filter((q) => {
      // Non-admin search never inspects hidden title/answers/explanations
      const safeFields = [
        q.id,
        q.category,
        q.subcategory,
        q.clinicalVignette,
        q.patientDemographics,
        q.medicalHistory,
        ...(q.options || []),
      ];
      if (canSeeDrafts) {
        safeFields.push(q.title, q.learningObjective || '', ...(q.trialReferenceIds || []));
      }
      return safeFields.join(' ').toLowerCase().includes(needle);
    });
  }

  if (params.shuffleSeed && params.shuffleSeed.trim()) {
    filtered = deterministicShuffle(filtered, params.shuffleSeed.trim());
  }

  const totalMatching = filtered.length;
  const pageSize = Math.min(Math.max(Number(params.pageSize) || 20, 1), 50);
  const totalPages = Math.max(1, Math.ceil(totalMatching / pageSize));
  const page = Math.min(Math.max(Number(params.page) || 1, 1), totalPages);
  const start = (page - 1) * pageSize;
  const slice = filtered.slice(start, start + pageSize);

  return {
    page,
    pageSize,
    totalMatching,
    totalPages,
    totalAuthoredInBank: all.length,
    totalPublishedInBank: all.filter((q) => q.published && q.workflowStatus === 'Published').length,
    draftPreviewMode: canSeeDrafts,
    items: slice.map(toLearnerSafeGeneralQuestion),
  };
}

export function queryAdminFullGeneralQuestions(params: Omit<GeneralQuestionQueryParams, 'isVerifiedAdmin' | 'includeDrafts'>) {
  const all = getAllGeneralCardiologyQuestions();
  let filtered = [...all];

  if (params.categories && params.categories.length > 0) {
    const set = new Set(params.categories.map((c) => c.trim().toLowerCase()));
    filtered = filtered.filter((q) => set.has(q.category.toLowerCase()));
  }
  if (params.subcategory && params.subcategory.trim()) {
    const sub = params.subcategory.trim().toLowerCase();
    filtered = filtered.filter((q) => q.subcategory.toLowerCase().includes(sub));
  }
  if (params.difficulty && params.difficulty !== 'All') {
    filtered = filtered.filter((q) => q.difficulty === params.difficulty);
  }
  if (params.guidelineFramework && params.guidelineFramework !== 'All') {
    filtered = filtered.filter((q) => q.guidelineFramework === params.guidelineFramework);
  }
  if (params.workflowStatus && params.workflowStatus !== 'All') {
    filtered = filtered.filter((q) => q.workflowStatus === params.workflowStatus);
  }
  if (params.batchId && params.batchId !== 'All') {
    filtered = filtered.filter((q) => q.authoringBatchId === params.batchId);
  }
  if (params.trialOnly) {
    filtered = filtered.filter((q) => (q.trialReferenceIds || []).length > 0);
  }
  if (params.search && params.search.trim()) {
    const needle = params.search.trim().toLowerCase();
    filtered = filtered.filter((q) =>
      [
        q.id,
        q.title,
        q.category,
        q.subcategory,
        q.learningObjective || '',
        q.clinicalVignette,
        q.correctAnswerExplanation,
        ...(q.trialReferenceIds || []),
        ...q.guidelineReferences.map((g) => g.id),
      ]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    );
  }

  const totalMatching = filtered.length;
  const pageSize = Math.min(Math.max(Number(params.pageSize) || 20, 1), 50);
  const totalPages = Math.max(1, Math.ceil(totalMatching / pageSize));
  const page = Math.min(Math.max(Number(params.page) || 1, 1), totalPages);
  const start = (page - 1) * pageSize;
  const slice = filtered.slice(start, start + pageSize);

  return {
    page,
    pageSize,
    totalMatching,
    totalPages,
    items: slice.map((q) => ({
      question: q,
      qcReport: validateCardiologyQuestionExtended(q, []),
    })),
  };
}

export function gradeGeneralCardiologyQuestion(params: {
  questionId: string;
  selectedIndex: number;
  isVerifiedAdmin: boolean;
}) {
  const question = getGeneralCardiologyQuestionById(params.questionId);
  if (!question) {
    return { ok: false as const, status: 404, error: 'General cardiology question not found.' };
  }

  if (
    typeof params.selectedIndex !== 'number' ||
    !Number.isInteger(params.selectedIndex) ||
    params.selectedIndex < 0 ||
    params.selectedIndex > 4
  ) {
    return {
      ok: false as const,
      status: 400,
      error: 'selectedIndex must be an integer between 0 and 4.',
    };
  }

  const isPublished = question.published === true && question.workflowStatus === 'Published';
  if (!isPublished && !params.isVerifiedAdmin) {
    return {
      ok: false as const,
      status: 403,
      error:
        'Unpublished draft question is restricted to verified administrators until specialist review and publication.',
    };
  }

  return {
    ok: true as const,
    status: 200,
    result: {
      questionId: question.id,
      selectedIndex: params.selectedIndex,
      correctIndex: question.correctIndex,
      isCorrect: params.selectedIndex === question.correctIndex,
      title: question.title,
      learningObjective: question.learningObjective,
      correctAnswerExplanation: question.correctAnswerExplanation,
      incorrectOptionExplanations: question.incorrectOptionExplanations,
      pathophysiology: question.pathophysiology,
      clinicalReasoning: question.clinicalReasoning,
      clinicalManagementImplications: question.clinicalManagementImplications,
      examinationPearl: question.examinationPearl,
      commonExaminationTrap: question.commonExaminationTrap,
      guidelineReferences: question.guidelineReferences,
      trialReferenceIds: question.trialReferenceIds || [],
      relatedModuleLinks: question.relatedModuleLinks || [],
      simulatedScenarioDisclosed: Boolean(question.simulatedScenarioDisclosed),
      workflowStatus: question.workflowStatus,
      published: question.published,
      scoredExamCreditAllowed: false,
    },
  };
}

export interface AdminDraftUpdatePatch {
  title?: string;
  subcategory?: string;
  learningObjective?: string;
  clinicalVignette?: string;
  correctAnswerExplanation?: string;
  pathophysiology?: string;
  clinicalReasoning?: string;
  clinicalManagementImplications?: string;
  examinationPearl?: string;
  commonExaminationTrap?: string;
  targetWorkflowStatus?: CardiologyContentWorkflowStatus;
  reviewNotes?: string;
  confirmHumanSpecialistPublication?: boolean;
}

export function updateGeneralCardiologyDraft(params: {
  questionId: string;
  actorEmail: string;
  actorUid: string;
  patch: AdminDraftUpdatePatch;
}) {
  const existing = getGeneralCardiologyQuestionById(params.questionId);
  if (!existing) {
    return { ok: false as const, status: 404, error: 'Question not found.' };
  }

  const nowIso = new Date().toISOString();
  const next: CardiologyQuestion = {
    ...existing,
    title: typeof params.patch.title === 'string' && params.patch.title.trim() ? params.patch.title.trim() : existing.title,
    subcategory:
      typeof params.patch.subcategory === 'string' && params.patch.subcategory.trim()
        ? params.patch.subcategory.trim()
        : existing.subcategory,
    learningObjective:
      typeof params.patch.learningObjective === 'string'
        ? params.patch.learningObjective.trim()
        : existing.learningObjective,
    clinicalVignette:
      typeof params.patch.clinicalVignette === 'string' && params.patch.clinicalVignette.trim()
        ? params.patch.clinicalVignette.trim()
        : existing.clinicalVignette,
    correctAnswerExplanation:
      typeof params.patch.correctAnswerExplanation === 'string' &&
      params.patch.correctAnswerExplanation.trim()
        ? params.patch.correctAnswerExplanation.trim()
        : existing.correctAnswerExplanation,
    pathophysiology:
      typeof params.patch.pathophysiology === 'string' && params.patch.pathophysiology.trim()
        ? params.patch.pathophysiology.trim()
        : existing.pathophysiology,
    clinicalReasoning:
      typeof params.patch.clinicalReasoning === 'string' && params.patch.clinicalReasoning.trim()
        ? params.patch.clinicalReasoning.trim()
        : existing.clinicalReasoning,
    clinicalManagementImplications:
      typeof params.patch.clinicalManagementImplications === 'string' &&
      params.patch.clinicalManagementImplications.trim()
        ? params.patch.clinicalManagementImplications.trim()
        : existing.clinicalManagementImplications,
    examinationPearl:
      typeof params.patch.examinationPearl === 'string' && params.patch.examinationPearl.trim()
        ? params.patch.examinationPearl.trim()
        : existing.examinationPearl,
    commonExaminationTrap:
      typeof params.patch.commonExaminationTrap === 'string' &&
      params.patch.commonExaminationTrap.trim()
        ? params.patch.commonExaminationTrap.trim()
        : existing.commonExaminationTrap,
    reviewNotes:
      typeof params.patch.reviewNotes === 'string' ? params.patch.reviewNotes.trim() : existing.reviewNotes,
    updatedAtIso: nowIso,
    version: (existing.version || 1) + 1,
  };

  let targetStatus = existing.workflowStatus;
  if (params.patch.targetWorkflowStatus && params.patch.targetWorkflowStatus !== existing.workflowStatus) {
    const allowed = ALLOWED_WORKFLOW_TRANSITIONS[existing.workflowStatus] || [];
    if (!allowed.includes(params.patch.targetWorkflowStatus)) {
      return {
        ok: false as const,
        status: 400,
        error: `Invalid workflow transition from "${existing.workflowStatus}" to "${params.patch.targetWorkflowStatus}".`,
      };
    }

    if (params.patch.targetWorkflowStatus === 'Published') {
      if (!params.patch.confirmHumanSpecialistPublication) {
        return {
          ok: false as const,
          status: 400,
          error:
            'Automatic publication is disabled. Explicit human specialist publication confirmation is required.',
        };
      }
      if (!next.reviewNotes || next.reviewNotes.length < 10) {
        return {
          ok: false as const,
          status: 400,
          error: 'Detailed human specialist review notes (≥10 characters) are required prior to publication.',
        };
      }
      const qc = validateCardiologyQuestionExtended(next, []);
      const gate = canPublishCardiologyQuestion(next, qc);
      if (!gate.allowed) {
        return {
          ok: false as const,
          status: 400,
          error: `Publication blocked by quality gate: ${gate.reasons.join(' ')}`,
        };
      }
      next.published = true;
      next.reviewedBy = params.actorEmail;
    } else {
      next.published = false;
      if (params.patch.targetWorkflowStatus === 'Approved') {
        next.reviewedBy = params.actorEmail;
      }
    }
    targetStatus = params.patch.targetWorkflowStatus;
    next.workflowStatus = targetStatus;
  }

  next.contentChecksum = crypto
    .createHash('sha256')
    .update(
      JSON.stringify({
        id: next.id,
        category: next.category,
        subcategory: next.subcategory,
        difficulty: next.difficulty,
        clinicalVignette: next.clinicalVignette,
        options: next.options,
        correctIndex: next.correctIndex,
        guidelineIds: next.guidelineReferences.map((g) => g.id),
        trialIds: next.trialReferenceIds || [],
      })
    )
    .digest('hex');

  const historyAction: CardiologyQuestion['approvalHistory'][number]['action'] =
    targetStatus === 'Published'
      ? 'published'
      : targetStatus === 'Approved'
        ? 'approved'
        : targetStatus === 'Returned for Revision'
          ? 'returned_for_revision'
          : targetStatus === 'Rejected'
            ? 'rejected'
            : targetStatus === 'Withdrawn'
              ? 'withdrawn'
              : 'edited';

  next.approvalHistory = [
    ...(existing.approvalHistory || []),
    {
      action: historyAction,
      fromStatus: existing.workflowStatus,
      toStatus: targetStatus,
      actorEmail: params.actorEmail,
      actorUid: params.actorUid,
      timestampIso: nowIso,
      notes: params.patch.reviewNotes || 'Admin draft update via Phase 7A General Question Bank console.',
    },
  ];

  const overrides = { ...loadDraftOverrides(), [next.id]: next };
  saveDraftOverrides(overrides);
  syncGeneralCardiologyAuthoringManifest();

  return {
    ok: true as const,
    status: 200,
    question: next,
    qcReport: validateCardiologyQuestionExtended(next, []),
  };
}

function computeFileChecksums(): Record<string, string> {
  const relFiles = [
    'server/data/generalCardiology/generalCardiologyHelpers.ts',
    'server/data/generalCardiology/index.ts',
    ...GENERAL_CARDIOLOGY_BATCH_METADATA.flatMap((b) => b.sourceFiles),
  ];
  const checksums: Record<string, string> = {};
  for (const rel of relFiles) {
    const abs = path.resolve(ROOT_DIR, rel);
    if (fs.existsSync(abs)) {
      checksums[rel] = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
    }
  }
  return checksums;
}

export function buildGeneralCardiologyAuthoringManifest(): GeneralCardiologyAuthoringManifest {
  const questions = getAllGeneralCardiologyQuestions();
  const specialistCorpus = getExistingSpecialistCrossBankCorpus();

  // Quality control across all general questions
  let passedCount = 0;
  let failedCount = 0;
  let totalErrors = 0;
  let totalWarnings = 0;
  const failedQuestionIds: string[] = [];

  const qcReports = new Map<string, CardiologyQualityReport>();
  for (const q of questions) {
    const rep = validateCardiologyQuestionExtended(q, []);
    qcReports.set(q.id, rep);
    if (rep.passed) {
      passedCount += 1;
    } else {
      failedCount += 1;
      failedQuestionIds.push(q.id);
    }
    totalErrors += rep.errorCount;
    totalWarnings += rep.warningCount;
  }

  // Intra-bank + cross-bank duplicate scan (mathematically lossless 3-word shingle inverted index:
  // any pair with combined similarity >= 0.72 MUST have shingle Jaccard >= (0.72 - 0.35)/0.65 = 0.569,
  // so it is mathematically guaranteed to share >=1 3-word shingle.)
  const highRiskMatches: GeneralQuestionDuplicateMatch[] = [];
  const moderateReviewMatches: GeneralQuestionDuplicateMatch[] = [];

  const extractShingles3 = (text: string): string[] => {
    const norm = text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!norm) return [];
    const tokens = norm.split(' ').filter(Boolean);
    if (tokens.length < 3) return [norm];
    const out = new Set<string>();
    for (let k = 0; k <= tokens.length - 3; k += 1) {
      out.add(`${tokens[k]} ${tokens[k + 1]} ${tokens[k + 2]}`);
    }
    return Array.from(out);
  };

  // Build inverted index over general questions
  const generalShinglePostings = new Map<string, number[]>();
  const generalShingles: string[][] = questions.map((q, idx) => {
    const sh = extractShingles3(q.clinicalVignette);
    for (const s of sh) {
      let arr = generalShinglePostings.get(s);
      if (!arr) {
        arr = [];
        generalShinglePostings.set(s, arr);
      }
      arr.push(idx);
    }
    return sh;
  });

  // Intra-bank candidate pairs sharing >= 3 shingles (or >=1 for tiny stems)
  for (let i = 0; i < questions.length; i += 1) {
    const qa = questions[i];
    const shA = generalShingles[i];
    const overlapCounts = new Map<number, number>();
    for (const s of shA) {
      const posting = generalShinglePostings.get(s);
      if (!posting || posting.length > 400) continue;
      for (const j of posting) {
        if (j <= i) continue;
        overlapCounts.set(j, (overlapCounts.get(j) || 0) + 1);
      }
    }
    const minNeeded = Math.max(1, Math.floor(shA.length * 0.25));
    for (const [j, shared] of overlapCounts.entries()) {
      if (shared < minNeeded) continue;
      const qb = questions[j];
      const sim = computeSemanticStemSimilarity(qa.clinicalVignette, qb.clinicalVignette);
      if (sim >= 0.85) {
        highRiskMatches.push({
          questionId: qa.id,
          comparedWithId: qb.id,
          comparedBank: 'general_cardiology',
          similarity: sim,
          severity: 'high_risk',
        });
      } else if (sim >= 0.72) {
        moderateReviewMatches.push({
          questionId: qa.id,
          comparedWithId: qb.id,
          comparedBank: 'general_cardiology',
          similarity: sim,
          severity: 'moderate_review',
        });
      }
    }
  }

  // Cross-bank candidate pairs against existing 350 specialist questions
  for (const other of specialistCorpus) {
    if (!other.clinicalVignette || other.clinicalVignette.length < 30) continue;
    const shOther = extractShingles3(other.clinicalVignette);
    const overlapCounts = new Map<number, number>();
    for (const s of shOther) {
      const posting = generalShinglePostings.get(s);
      if (!posting || posting.length > 400) continue;
      for (const idx of posting) {
        overlapCounts.set(idx, (overlapCounts.get(idx) || 0) + 1);
      }
    }
    const minNeeded = Math.max(1, Math.floor(shOther.length * 0.25));
    for (const [idx, shared] of overlapCounts.entries()) {
      if (shared < minNeeded) continue;
      const qa = questions[idx];
      const sim = computeSemanticStemSimilarity(qa.clinicalVignette, other.clinicalVignette);
      if (sim >= 0.85) {
        highRiskMatches.push({
          questionId: qa.id,
          comparedWithId: other.id,
          comparedBank: 'existing_specialist_bank',
          similarity: sim,
          severity: 'high_risk',
        });
      } else if (sim >= 0.72) {
        moderateReviewMatches.push({
          questionId: qa.id,
          comparedWithId: other.id,
          comparedBank: 'existing_specialist_bank',
          similarity: sim,
          severity: 'moderate_review',
        });
      }
    }
  }

  // Category progress across all 22 curriculum categories
  const categoryProgress: CategoryAuthoringProgressRow[] = CARDIOLOGY_CURRICULUM_DOMAINS.map((domain) => {
    const inCat = questions.filter((q) => q.category === domain.topic);
    const completeDrafts = inCat.filter((q) => q.draftCompletenessStatus !== 'incomplete_template').length;
    const incompleteTemplates = inCat.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length;
    const publishedQuestions = inCat.filter((q) => q.published && q.workflowStatus === 'Published').length;
    const remainingQuestions = Math.max(0, domain.targetQuestions - inCat.length);
    return {
      number: domain.number,
      category: domain.topic,
      targetQuestions: domain.targetQuestions,
      authoredQuestions: inCat.length,
      completeDrafts,
      incompleteTemplates,
      publishedQuestions,
      remainingQuestions,
      completionPct: Math.round((inCat.length / domain.targetQuestions) * 1000) / 10,
    };
  });

  // Difficulty breakdown
  const difficultyBreakdown = {} as GeneralCardiologyAuthoringManifest['difficultyBreakdown'];
  for (const diff of CARDIOLOGY_DIFFICULTIES) {
    const count = questions.filter((q) => q.difficulty === diff).length;
    const targetPct = CARDIOLOGY_DIFFICULTY_WEIGHTS[diff];
    difficultyBreakdown[diff] = {
      authored: count,
      targetPct,
      actualPct: questions.length > 0 ? Math.round((count / questions.length) * 1000) / 10 : 0,
      fullBankTarget: Math.round((CARDIOLOGY_TARGET_TOTAL_QUESTIONS * targetPct) / 100),
    };
  }

  // Option A-E breakdown
  const optionLabels = ['A', 'B', 'C', 'D', 'E'] as const;
  const optionIndexBreakdown = {} as GeneralCardiologyAuthoringManifest['optionIndexBreakdown'];
  (['0', '1', '2', '3', '4'] as const).forEach((k, idx) => {
    const count = questions.filter((q) => q.correctIndex === idx).length;
    optionIndexBreakdown[k] = {
      label: optionLabels[idx],
      count,
      pct: questions.length > 0 ? Math.round((count / questions.length) * 1000) / 10 : 0,
    };
  });

  // Evidence verification summary
  let totalGuidelineCitations = 0;
  let verifiedGuidelineCitations = 0;
  let unverifiedGuidelineCitations = 0;
  let supersededGuidelineCitations = 0;
  let totalTrialCitations = 0;
  let verifiedTrialCitations = 0;
  let unverifiedTrialCitations = 0;
  const uniqueGuidelineIds = new Set<string>();
  const uniqueTrialIds = new Set<string>();

  for (const q of questions) {
    for (const ref of q.guidelineReferences) {
      totalGuidelineCitations += 1;
      const g = GUIDELINE_MAP.get(ref.id);
      if (g && g.verificationStatus === 'verified') {
        verifiedGuidelineCitations += 1;
        uniqueGuidelineIds.add(g.id);
        if (g.superseded) supersededGuidelineCitations += 1;
      } else {
        unverifiedGuidelineCitations += 1;
      }
    }
    for (const tid of q.trialReferenceIds || []) {
      totalTrialCitations += 1;
      const t = TRIAL_MAP.get(tid);
      if (t && t.verificationStatus === 'verified') {
        verifiedTrialCitations += 1;
        uniqueTrialIds.add(t.id);
      } else {
        unverifiedTrialCitations += 1;
      }
    }
  }

  const completeDraftCount = questions.filter((q) => q.draftCompletenessStatus !== 'incomplete_template').length;
  const incompleteTemplateCount = questions.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length;
  const publishedCount = questions.filter((q) => q.published && q.workflowStatus === 'Published').length;
  const remainingCount = Math.max(0, CARDIOLOGY_TARGET_TOTAL_QUESTIONS - questions.length);
  const nextBatchNum = GENERAL_CARDIOLOGY_BATCH_METADATA.length + 1;
  const nextStart = questions.length + 1;
  const nextEnd = Math.min(CARDIOLOGY_TARGET_TOTAL_QUESTIONS, questions.length + 50);
  const pad4 = (n: number) => String(n).padStart(4, '0');
  const nextCheckpoint =
    remainingCount > 0
      ? `phase-7a-batch-${String(nextBatchNum).padStart(2, '0')} (GC-${pad4(nextStart)} to GC-${pad4(nextEnd)})`
      : 'Phase 7A target complete — proceed to Phase 7B';

  const incompleteQueue = getIncompleteQuestionQueue();
  const specialistIncomplete = incompleteQueue.totalIncomplete;
  const specialistComplete = Math.max(0, specialistCorpus.length - specialistIncomplete);

  return {
    manifestVersion: '7A.1.0',
    phase: '7A',
    status: remainingCount === 0 ? 'completed' : 'in_progress',
    generatedAtIso: new Date().toISOString(),
    targetBlueprintOption:
      'Option A (2,100 General Cardiology Questions across 22 Curriculum Categories)',
    totalTarget: CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
    authoredCount: questions.length,
    completeDraftCount,
    incompleteTemplateCount,
    publishedCount,
    remainingCount,
    completionPct: Math.round((questions.length / CARDIOLOGY_TARGET_TOTAL_QUESTIONS) * 1000) / 10,
    nextCheckpoint,
    existingSpecialistBankPreserved: {
      totalQuestions: specialistCorpus.length,
      completeDrafts: specialistComplete,
      incompleteTemplates: specialistIncomplete,
      breakdown: {
        ecg: ECG_PILOT_QUESTION_DRAFTS.length,
        echo: ECHO_PILOT_QUESTION_BANK.length,
        angiography: ANGIO_PILOT_QUESTIONS.length,
        cmr: CMR_PILOT_QUESTIONS.length,
        ct: CT_PILOT_QUESTIONS.length,
        haemodynamics: HAEMODYNAMICS_PILOT_QUESTIONS.length,
        integratedCases: INTEGRATED_PILOT_QUESTIONS.length,
        evidenceMasterclass: EVIDENCE_PILOT_QUESTIONS.length,
      },
    },
    completedBatches: GENERAL_CARDIOLOGY_BATCH_METADATA,
    authoredQuestionIds: questions.map((q) => q.id),
    categoryProgress,
    difficultyBreakdown,
    optionIndexBreakdown,
    qualitySummary: {
      passedCount,
      failedCount,
      totalErrors,
      totalWarnings,
      failedQuestionIds,
    },
    duplicateSummary: {
      comparedAgainstGeneralCount: questions.length,
      comparedAgainstSpecialistCount: specialistCorpus.length,
      highRiskCount: highRiskMatches.length,
      moderateReviewCount: moderateReviewMatches.length,
      highRiskMatches,
      moderateReviewMatches,
    },
    evidenceSummary: {
      totalGuidelineCitations,
      verifiedGuidelineCitations,
      unverifiedGuidelineCitations,
      supersededGuidelineCitations,
      totalTrialCitations,
      verifiedTrialCitations,
      unverifiedTrialCitations,
      uniqueGuidelineIdsCited: uniqueGuidelineIds.size,
      uniqueTrialIdsCited: uniqueTrialIds.size,
    },
    governanceStatus: {
      allUnpublishedDrafts: publishedCount === 0,
      publishedCount,
      approvedAwaitingPublicationCount: questions.filter((q) => q.workflowStatus === 'Approved').length,
      inSpecialistReviewCount: questions.filter((q) => q.workflowStatus === 'Specialist Review').length,
      returnedForRevisionCount: questions.filter((q) => q.workflowStatus === 'Returned for Revision').length,
      overallProductionReady: false,
      scoredLearnerExamsEnabled: false,
      persistenceMode: 'starter_tier_limited_preview',
      deferredProductionItems: [
        'External Firebase project creation (deferred by owner)',
        'Firestore database migration (deferred by owner)',
        'Production IAM / service-account provisioning (deferred by owner)',
        'Render free hosting deployment (deferred by owner)',
        'External scheduler configuration (deferred by owner)',
        'Production learner activation & scored examinations (deferred by owner)',
      ],
    },
    fileChecksums: computeFileChecksums(),
  };
}

export function syncGeneralCardiologyAuthoringManifest(): GeneralCardiologyAuthoringManifest {
  const manifest = buildGeneralCardiologyAuthoringManifest();
  fs.writeFileSync(
    GENERAL_CARDIOLOGY_MANIFEST_PATH,
    JSON.stringify(manifest, null, 2) + '\n',
    'utf8'
  );
  return manifest;
}

export function exportGeneralCardiologyBackupPayload() {
  const manifest = buildGeneralCardiologyAuthoringManifest();
  const questions = getAllGeneralCardiologyQuestions();
  const payload = {
    exportType: 'cardiology_masterclass_phase7a_general_question_bank_backup',
    exportedAtIso: new Date().toISOString(),
    targetCollection: 'cardio_questions',
    manifest,
    questions,
  };
  const sha256 = crypto
    .createHash('sha256')
    .update(JSON.stringify(questions))
    .digest('hex');
  return { ...payload, questionsSha256: sha256 };
}

/**
 * Generates deterministic, idempotent Firestore seeding batches (for deferred production activation)
 * targeting strictly `cardio_questions` in `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb`.
 */
export function buildFirestoreSeedingBatches(batchSize = 25) {
  const questions = getAllGeneralCardiologyQuestions();
  const safeBatchSize = Math.min(Math.max(batchSize, 1), 100);
  const batches: Array<{
    batchNumber: number;
    collection: 'cardio_questions';
    documentIds: string[];
    documents: CardiologyQuestion[];
  }> = [];

  for (let i = 0; i < questions.length; i += safeBatchSize) {
    const slice = questions.slice(i, i + safeBatchSize);
    batches.push({
      batchNumber: batches.length + 1,
      collection: 'cardio_questions',
      documentIds: slice.map((q) => q.id),
      documents: slice,
    });
  }

  return {
    targetCollection: 'cardio_questions' as const,
    totalDocuments: questions.length,
    totalBatches: batches.length,
    idempotentMergeKey: 'id',
    batches,
  };
}
