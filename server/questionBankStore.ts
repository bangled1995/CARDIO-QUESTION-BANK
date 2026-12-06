import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import { INITIAL_GUIDELINES } from '../src/data/guidelines.ts';
import { PATHOLOGY_QUESTIONS } from '../src/data/pathologyQuestions.ts';
import { INITIAL_QUESTIONS } from '../src/data/questions.ts';
import { INITIAL_TRIALS } from '../src/data/trials.ts';
import {
  EXPANSION_CURRICULUM_BUCKETS,
  type ApprovalHistoryEntry,
  type ESENephTopic,
  type ExpansionBatchRecord,
  type ExpansionBucketId,
  type ExpansionCurriculumBucket,
  type ExpansionDashboardStatus,
  hasUnresolvedEvidenceFlag,
  isQuestionExamEligible,
  isQuestionRejected,
  type LabValue,
  type LightweightQuestionIndexItem,
  type PaginatedQuestionsResponse,
  type Question,
  type QuestionBankSummaryResponse,
  type QuestionDifficulty,
  resolveExpansionBucketForTopic,
} from '../src/types/nephrology.ts';
import {
  normalizeCuratedEvidence,
  rankAndFilterEvidence,
} from '../src/utils/evidenceRetriever.ts';
import { callGeminiWithRetry, GEMINI_CASE_MODEL } from '../src/utils/geminiRetry.ts';
import {
  detectQuestionDuplicates,
  enforceAiDraftGovernance,
  runClinicalQualityChecks,
} from '../src/utils/questionQualityControl.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const CURATED_BANK_FILE = path.resolve(DATA_DIR, 'curated-eseneph-bank.json');
const PERSISTENT_CURATED_BANK_FILE = path.resolve(
  process.cwd(),
  'server',
  'data',
  'curated-eseneph-bank.json'
);
const DYNAMIC_STORE_FILE = path.resolve(DATA_DIR, 'question-bank-store.json');
const EXPANSION_STATE_FILE = path.resolve(DATA_DIR, 'qbank-expansion-state.json');

function resolveCuratedBankFile(): string {
  if (fs.existsSync(CURATED_BANK_FILE)) return CURATED_BANK_FILE;
  if (fs.existsSync(PERSISTENT_CURATED_BANK_FILE)) return PERSISTENT_CURATED_BANK_FILE;
  return CURATED_BANK_FILE;
}

interface StoredQuestionEntry {
  question: Question;
  createdAtIso: string;
  updatedAtIso: string;
}

interface ExpansionPersistentState {
  runnerStatus: 'idle' | 'running' | 'paused' | 'completed' | 'error';
  maxBatchesPerRun: number;
  batchesCompletedInCurrentRun: number;
  totalBatchesCompleted: number;
  totalBatchesFailed: number;
  lastCompletedBatch: ExpansionBatchRecord | null;
  recentBatches: ExpansionBatchRecord[];
  failedBatches: ExpansionBatchRecord[];
  lastCheckpointIso: string | null;
  activeErrorMessage: string | null;
  subtopicCursorByBucket: Record<string, number>;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

let inMemoryMap: Map<string, StoredQuestionEntry> | null = null;
let cachedSummary: QuestionBankSummaryResponse | null = null;
let pauseRequested = false;
let activeRunnerPromise: Promise<void> | null = null;

function readJsonArrayFile<T>(filePath: string): T[] {
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function reloadQuestionBankFromDisk(): void {
  inMemoryMap = null;
  cachedSummary = null;
  ensureLoaded();
}

function ensureLoaded(): Map<string, StoredQuestionEntry> {
  if (inMemoryMap) return inMemoryMap;
  ensureDataDir();

  const map = new Map<string, StoredQuestionEntry>();
  const baselineIso = '2026-11-15T08:00:00.000Z';

  // 1. Load 30 audited baseline questions (never overwritten by batch drafts)
  for (const q of INITIAL_QUESTIONS) {
    map.set(q.id, {
      question: q,
      createdAtIso: baselineIso,
      updatedAtIso: q.lastReviewedDate ? `${q.lastReviewedDate}T08:00:00.000Z` : baselineIso,
    });
  }

  // 2. Load curated specialist ESENeph bank from data/curated-eseneph-bank.json (or persistent server/data fallback)
  const curatedItems = readJsonArrayFile<Question | StoredQuestionEntry>(resolveCuratedBankFile());
  for (const item of curatedItems) {
    const q = 'question' in item && item.question ? item.question : (item as Question);
    if (!q?.id || map.has(q.id)) continue;
    const createdIso =
      ('createdAtIso' in item && item.createdAtIso) ||
      q.generationMetadata?.generatedAtIso ||
      '2026-11-16T12:00:00.000Z';
    const updatedIso =
      ('updatedAtIso' in item && item.updatedAtIso) ||
      (q.lastReviewedDate ? `${q.lastReviewedDate}T12:00:00.000Z` : createdIso);
    map.set(q.id, {
      question: q,
      createdAtIso: createdIso,
      updatedAtIso: updatedIso,
    });
  }

  // 3. Load dynamic AI-generated drafts & admin overrides from data/question-bank-store.json
  const dynamicItems = readJsonArrayFile<StoredQuestionEntry | Question>(DYNAMIC_STORE_FILE);
  for (const item of dynamicItems) {
    const entry: StoredQuestionEntry =
      'question' in item && item.question
        ? (item as StoredQuestionEntry)
        : {
            question: item as Question,
            createdAtIso:
              (item as Question).generationMetadata?.generatedAtIso || new Date().toISOString(),
            updatedAtIso: new Date().toISOString(),
          };
    if (!entry.question?.id) continue;
    const existing = map.get(entry.question.id);
    // Never overwrite an approved curated/baseline question with an unapproved AI draft
    if (
      existing &&
      isQuestionExamEligible(existing.question) &&
      !isQuestionExamEligible(entry.question) &&
      entry.question.isAiGenerated
    ) {
      continue;
    }
    map.set(entry.question.id, entry);
  }

  inMemoryMap = map;
  cachedSummary = null;
  return map;
}

function saveDynamicEntriesToDisk(): void {
  ensureDataDir();
  const map = ensureLoaded();
  const curatedIds = new Set(
    readJsonArrayFile<Question | StoredQuestionEntry>(resolveCuratedBankFile()).map((it) =>
      'question' in it && it.question ? it.question.id : (it as Question).id
    )
  );
  const baselineIds = new Set(INITIAL_QUESTIONS.map((q) => q.id));

  const toPersist: StoredQuestionEntry[] = [];
  for (const [id, entry] of map.entries()) {
    // Persist all dynamic items plus any baseline/curated items explicitly edited by an admin
    const hasAdminHistory = (entry.question.approvalHistory || []).length > 0;
    if (!baselineIds.has(id) && !curatedIds.has(id)) {
      toPersist.push(entry);
    } else if (hasAdminHistory) {
      toPersist.push(entry);
    }
  }
  fs.writeFileSync(DYNAMIC_STORE_FILE, JSON.stringify(toPersist, null, 2), 'utf8');
  cachedSummary = null;
}

function loadExpansionState(): ExpansionPersistentState {
  ensureDataDir();
  const fallback: ExpansionPersistentState = {
    runnerStatus: 'idle',
    maxBatchesPerRun: 2,
    batchesCompletedInCurrentRun: 0,
    totalBatchesCompleted: 0,
    totalBatchesFailed: 0,
    lastCompletedBatch: null,
    recentBatches: [],
    failedBatches: [],
    lastCheckpointIso: null,
    activeErrorMessage: null,
    subtopicCursorByBucket: {},
  };
  if (!fs.existsSync(EXPANSION_STATE_FILE)) return fallback;
  try {
    const parsed = JSON.parse(
      fs.readFileSync(EXPANSION_STATE_FILE, 'utf8')
    ) as Partial<ExpansionPersistentState>;
    return {
      ...fallback,
      ...parsed,
      // Reset stale 'running' state on cold boot if no active promise is running
      runnerStatus:
        parsed.runnerStatus === 'running' && !activeRunnerPromise
          ? 'paused'
          : parsed.runnerStatus || 'idle',
      recentBatches: Array.isArray(parsed.recentBatches) ? parsed.recentBatches : [],
      failedBatches: Array.isArray(parsed.failedBatches) ? parsed.failedBatches : [],
      subtopicCursorByBucket: parsed.subtopicCursorByBucket || {},
    };
  } catch {
    return fallback;
  }
}

function saveExpansionState(state: ExpansionPersistentState): void {
  ensureDataDir();
  fs.writeFileSync(EXPANSION_STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
}

export function getQuestionBankSummary(): QuestionBankSummaryResponse {
  if (cachedSummary) return cachedSummary;
  const map = ensureLoaded();

  let approvedPublished = 0;
  let draftPendingVerification = 0;
  let awaitingReview = 0;
  let rejected = 0;
  let unresolvedEvidence = 0;
  let duplicateWarningsCount = 0;
  let missingGuidelineRefsCount = 0;

  const difficultyBreakdown = {
    Intermediate: 0,
    Advanced: 0,
    'Expert / Consultant': 0,
    Basic: 0,
  };

  const bucketStats = new Map<
    ExpansionBucketId,
    { stored: number; approved: number; draft: number; rejected: number }
  >();
  for (const b of EXPANSION_CURRICULUM_BUCKETS) {
    bucketStats.set(b.id, { stored: 0, approved: 0, draft: 0, rejected: 0 });
  }

  const index: LightweightQuestionIndexItem[] = [];

  for (const entry of map.values()) {
    const q = entry.question;
    const bucketId = resolveExpansionBucketForTopic(q.topic);
    const bStat = bucketStats.get(bucketId)!;
    bStat.stored += 1;

    const rej = isQuestionRejected(q);
    const approved = !rej && isQuestionExamEligible(q);
    const unres = hasUnresolvedEvidenceFlag(q);
    const dupCheck = q.qualityReport?.checks?.find((c) => c.name === 'Duplicate Stem Detection');
    const dupWarn = Boolean(dupCheck && dupCheck.status !== 'pass');

    if (rej) {
      rejected += 1;
      bStat.rejected += 1;
    } else if (approved) {
      approvedPublished += 1;
      bStat.approved += 1;
    } else {
      draftPendingVerification += 1;
      awaitingReview += 1;
      bStat.draft += 1;
    }

    if (unres) unresolvedEvidence += 1;
    if (dupWarn) duplicateWarningsCount += 1;
    if (
      (q.guidelineReferences || []).length === 0 &&
      (q.explanation?.references || []).length === 0
    ) {
      missingGuidelineRefsCount += 1;
    }

    difficultyBreakdown[q.difficulty] = (difficultyBreakdown[q.difficulty] || 0) + 1;

    index.push({
      id: q.id,
      topic: q.topic,
      expansionBucket: bucketId,
      subtopic: q.subtopic || q.topic,
      difficulty: q.difficulty,
      verificationStatus: q.verificationStatus || 'Needs Expert Review',
      published: q.published !== false,
      isAiGenerated: q.isAiGenerated === true,
      isRejected: rej,
      hasUnresolvedEvidence: unres,
      duplicateWarning: dupWarn,
      reviewedBy: q.reviewedBy,
      createdAtIso: entry.createdAtIso,
      updatedAtIso: entry.updatedAtIso,
    });
  }

  cachedSummary = {
    targetTotal: 1000,
    totalStored: map.size,
    approvedPublished,
    draftPendingVerification,
    awaitingReview,
    rejected,
    unresolvedEvidence,
    availableForPractice: approvedPublished,
    remainingApprovedNeeded: Math.max(0, 1000 - approvedPublished),
    duplicateWarningsCount,
    missingGuidelineRefsCount,
    difficultyBreakdown,
    bucketProgress: EXPANSION_CURRICULUM_BUCKETS.map((b) => {
      const st = bucketStats.get(b.id)!;
      return {
        bucketId: b.id,
        title: b.title,
        targetCount: b.targetCount,
        storedCount: st.stored,
        approvedPublishedCount: st.approved,
        draftPendingCount: st.draft,
        rejectedCount: st.rejected,
        remainingApprovedNeeded: Math.max(0, b.targetCount - st.approved),
      };
    }),
    index,
    generatedAtIso: new Date().toISOString(),
  };

  return cachedSummary;
}

export function queryPaginatedQuestions(params: {
  page?: number;
  pageSize?: number;
  topic?: string;
  expansionBucket?: string;
  subtopic?: string;
  difficulty?: string;
  search?: string;
  ids?: string[];
  excludeIds?: string[];
  randomOrder?: boolean;
  randomSeed?: string;
  allowDraftsForAdmin: boolean;
  governanceFilter?:
    | 'ALL'
    | 'PENDING_VERIFICATION'
    | 'APPROVED'
    | 'UNRESOLVED_EVIDENCE'
    | 'REJECTED';
}): PaginatedQuestionsResponse {
  const map = ensureLoaded();
  const safePage = Math.max(1, Math.floor(Number(params.page) || 1));
  const safePageSize = Math.min(100, Math.max(1, Math.floor(Number(params.pageSize) || 20)));

  const idsSet = params.ids && params.ids.length > 0 ? new Set(params.ids) : null;
  const excludeSet =
    params.excludeIds && params.excludeIds.length > 0 ? new Set(params.excludeIds) : null;
  const searchLower = (params.search || '').trim().toLowerCase();

  // First collect available subtopics for the selected topic/bucket (among eligible questions)
  const subtopicSet = new Set<string>();
  const matched: Question[] = [];

  for (const entry of map.values()) {
    const q = entry.question;
    const rej = isQuestionRejected(q);
    const approved = !rej && isQuestionExamEligible(q);

    // STRICT LEARNER GATING: Never expose drafts, unverified AI items, or rejected items unless caller is verified admin
    if (!params.allowDraftsForAdmin) {
      if (!approved) continue;
    } else if (params.governanceFilter && params.governanceFilter !== 'ALL') {
      if (params.governanceFilter === 'PENDING_VERIFICATION' && (approved || rej)) continue;
      if (params.governanceFilter === 'APPROVED' && !approved) continue;
      if (params.governanceFilter === 'REJECTED' && !rej) continue;
      if (params.governanceFilter === 'UNRESOLVED_EVIDENCE' && !hasUnresolvedEvidenceFlag(q)) {
        continue;
      }
    }

    if (params.topic && params.topic !== 'ALL' && q.topic !== params.topic) continue;
    if (
      params.expansionBucket &&
      params.expansionBucket !== 'ALL' &&
      resolveExpansionBucketForTopic(q.topic) !== params.expansionBucket
    ) {
      continue;
    }

    if (q.subtopic) subtopicSet.add(q.subtopic);

    if (params.subtopic && params.subtopic !== 'ALL' && (q.subtopic || q.topic) !== params.subtopic) {
      continue;
    }
    if (params.difficulty && params.difficulty !== 'ALL' && q.difficulty !== params.difficulty) {
      continue;
    }
    if (idsSet && !idsSet.has(q.id)) continue;
    if (excludeSet && excludeSet.has(q.id)) continue;

    if (searchLower) {
      const hay = [
        q.id,
        q.topic,
        q.subtopic || '',
        q.stem,
        ...(q.options || []),
        ...(q.guidelineReferences || []),
        ...(q.clinicalTrialReferences || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(searchLower)) continue;
    }

    matched.push(q);
  }

  // Preserve requested ID order when explicit IDs are passed (e.g., Mock Exam sitting)
  if (params.ids && params.ids.length > 0 && !params.randomOrder) {
    const orderMap = new Map(params.ids.map((id, idx) => [id, idx]));
    matched.sort((a, b) => (orderMap.get(a.id) ?? 99999) - (orderMap.get(b.id) ?? 99999));
  } else if (params.randomOrder) {
    const seedStr = params.randomSeed || 'eseneph';
    matched.sort((a, b) => {
      const ha = crypto.createHash('md5').update(`${seedStr}:${a.id}`).digest('hex');
      const hb = crypto.createHash('md5').update(`${seedStr}:${b.id}`).digest('hex');
      return ha.localeCompare(hb);
    });
  }

  const totalMatched = matched.length;
  const totalPages = Math.max(1, Math.ceil(totalMatched / safePageSize));
  const clampedPage = Math.min(safePage, totalPages);
  const start = (clampedPage - 1) * safePageSize;
  const pageQuestions = matched.slice(start, start + safePageSize);

  return {
    questions: pageQuestions,
    totalMatched,
    page: clampedPage,
    pageSize: safePageSize,
    totalPages,
    availableSubtopics: Array.from(subtopicSet).sort(),
  };
}

export function getQuestionsByIds(params: {
  ids: string[];
  allowDraftsForAdmin: boolean;
}): Question[] {
  const map = ensureLoaded();
  const out: Question[] = [];
  for (const rawId of params.ids.slice(0, 250)) {
    const id = String(rawId || '').trim();
    const entry = map.get(id);
    if (!entry) continue;
    const q = entry.question;
    if (!params.allowDraftsForAdmin && (isQuestionRejected(q) || !isQuestionExamEligible(q))) {
      continue;
    }
    out.push(q);
  }
  return out;
}

export function upsertQuestionInServerStore(question: Question): Question {
  const map = ensureLoaded();
  const nowIso = new Date().toISOString();
  const existing = map.get(question.id);
  map.set(question.id, {
    question,
    createdAtIso: existing?.createdAtIso || nowIso,
    updatedAtIso: nowIso,
  });
  saveDynamicEntriesToDisk();
  return question;
}

export function reviewQuestionsInServerStore(params: {
  questionIds: string[];
  decision: 'approve' | 'reject' | 'flag_guideline';
  reviewerEmail: string;
  reviewerUid: string;
  notes?: string;
}): Question[] {
  const map = ensureLoaded();
  const nowIso = new Date().toISOString();
  const today = nowIso.slice(0, 10);
  const updated: Question[] = [];

  for (const id of params.questionIds) {
    const entry = map.get(id);
    if (!entry) continue;
    const prev = entry.question;

    const historyEntry: ApprovalHistoryEntry = {
      action:
        params.decision === 'approve'
          ? 'Approved & Published'
          : params.decision === 'reject'
          ? 'Rejected / Held'
          : 'Flagged for Guideline Update',
      actorEmail: params.reviewerEmail,
      actorUid: params.reviewerUid,
      timestampIso: nowIso,
      evidenceVersion: prev.evidenceVersion || today,
      notes:
        params.notes?.trim() ||
        (params.decision === 'approve'
          ? 'Human specialist medical verification completed.'
          : params.decision === 'reject'
          ? '[REJECTED] Held from publication.'
          : 'Flagged for guideline verification.'),
    };

    const nextQuestion: Question =
      params.decision === 'approve'
        ? {
            ...prev,
            isCustom: true,
            verificationStatus: 'Verified & Approved',
            published: true,
            reviewedBy: params.reviewerEmail,
            lastReviewedDate: today,
            reviewNotes: (prev.reviewNotes || '').replace(/\[REJECTED\]\s*/gi, '').trim() ||
              historyEntry.notes,
            approvalHistory: [...(prev.approvalHistory || []).slice(-20), historyEntry],
          }
        : params.decision === 'reject'
        ? {
            ...prev,
            isCustom: true,
            verificationStatus: 'Draft / Unverified',
            published: false,
            lastReviewedDate: today,
            reviewNotes: `[REJECTED] ${historyEntry.notes.replace(/^\[REJECTED\]\s*/i, '')}`.slice(
              0,
              950
            ),
            approvalHistory: [...(prev.approvalHistory || []).slice(-20), historyEntry],
          }
        : {
            ...prev,
            isCustom: true,
            verificationStatus: 'Requires Guideline Review',
            published: false,
            lastReviewedDate: today,
            reviewNotes: historyEntry.notes.slice(0, 950),
            approvalHistory: [...(prev.approvalHistory || []).slice(-20), historyEntry],
          };

    map.set(id, {
      question: nextQuestion,
      createdAtIso: entry.createdAtIso,
      updatedAtIso: nowIso,
    });
    updated.push(nextQuestion);
  }

  saveDynamicEntriesToDisk();
  return updated;
}

export function getExpansionDashboardStatus(): ExpansionDashboardStatus {
  const state = loadExpansionState();
  return {
    runnerStatus: state.runnerStatus,
    maxBatchesPerRun: state.maxBatchesPerRun,
    batchesCompletedInCurrentRun: state.batchesCompletedInCurrentRun,
    totalBatchesCompleted: state.totalBatchesCompleted,
    totalBatchesFailed: state.totalBatchesFailed,
    lastCompletedBatch: state.lastCompletedBatch,
    recentBatches: state.recentBatches.slice(0, 15),
    failedBatches: state.failedBatches.slice(0, 10),
    lastCheckpointIso: state.lastCheckpointIso,
    activeErrorMessage: state.activeErrorMessage,
    summary: getQuestionBankSummary(),
  };
}

export interface MigrationSourceExportPayload {
  exportedAtIso: string;
  curatedFilePath: string;
  dynamicStoreFileExists: boolean;
  expansionStateFileExists: boolean;
  counts: {
    baselineTs: number;
    curatedJson: number;
    localDynamicJson: number;
    pathologyTs: number;
  };
  baselineQuestions: Question[];
  curatedQuestions: Question[];
  localDynamicQuestions: Question[];
  pathologyQuestions: typeof PATHOLOGY_QUESTIONS;
  expansionState: ExpansionPersistentState | null;
}

/**
 * Purely read-only snapshot of all static and local JSON question sources for Phase 2G
 * dry-run auditing and controlled admin batch migration. Never modifies or creates files on disk.
 */
export function getMigrationSourceExport(): MigrationSourceExportPayload {
  const curatedPath = resolveCuratedBankFile();
  const curatedRaw = readJsonArrayFile<Question | StoredQuestionEntry>(curatedPath);
  const curatedQuestions: Question[] = [];
  for (const item of curatedRaw) {
    const q = 'question' in item && item.question ? item.question : (item as Question);
    if (q?.id) curatedQuestions.push(q);
  }

  const dynamicExists = fs.existsSync(DYNAMIC_STORE_FILE);
  const dynamicRaw = dynamicExists
    ? readJsonArrayFile<StoredQuestionEntry | Question>(DYNAMIC_STORE_FILE)
    : [];
  const localDynamicQuestions: Question[] = [];
  for (const item of dynamicRaw) {
    const q = 'question' in item && item.question ? item.question : (item as Question);
    if (q?.id) localDynamicQuestions.push(q);
  }

  const expansionExists = fs.existsSync(EXPANSION_STATE_FILE);
  let expansionState: ExpansionPersistentState | null = null;
  if (expansionExists) {
    try {
      expansionState = JSON.parse(
        fs.readFileSync(EXPANSION_STATE_FILE, 'utf8')
      ) as ExpansionPersistentState;
    } catch {
      expansionState = null;
    }
  }

  return {
    exportedAtIso: new Date().toISOString(),
    curatedFilePath: path.relative(process.cwd(), curatedPath),
    dynamicStoreFileExists: dynamicExists,
    expansionStateFileExists: expansionExists,
    counts: {
      baselineTs: INITIAL_QUESTIONS.length,
      curatedJson: curatedQuestions.length,
      localDynamicJson: localDynamicQuestions.length,
      pathologyTs: PATHOLOGY_QUESTIONS.length,
    },
    baselineQuestions: INITIAL_QUESTIONS,
    curatedQuestions,
    localDynamicQuestions,
    pathologyQuestions: PATHOLOGY_QUESTIONS,
    expansionState,
  };
}

function selectNextDeficitBucket(): ExpansionCurriculumBucket {
  const summary = getQuestionBankSummary();
  let bestBucket = EXPANSION_CURRICULUM_BUCKETS[0];
  let highestDeficit = -1;

  for (const bp of summary.bucketProgress) {
    const totalNonRejected = bp.approvedPublishedCount + bp.draftPendingCount;
    const deficit = bp.targetCount - totalNonRejected;
    if (deficit > highestDeficit) {
      highestDeficit = deficit;
      bestBucket =
        EXPANSION_CURRICULUM_BUCKETS.find((b) => b.id === bp.bucketId) || bestBucket;
    }
  }
  return bestBucket;
}

function chooseCalibratedDifficulty(override?: QuestionDifficulty): QuestionDifficulty {
  if (override) return override;
  const summary = getQuestionBankSummary();
  const total = Math.max(
    1,
    summary.difficultyBreakdown.Intermediate +
      summary.difficultyBreakdown.Advanced +
      summary.difficultyBreakdown['Expert / Consultant']
  );
  const interShare = summary.difficultyBreakdown.Intermediate / total;
  const expertShare = summary.difficultyBreakdown['Expert / Consultant'] / total;
  if (interShare < 0.19) return 'Intermediate';
  if (expertShare < 0.19) return 'Expert / Consultant';
  return 'Advanced';
}

export async function runSingleControlledExpansionBatch(params: {
  ai: GoogleGenAI;
  triggeredByEmail: string;
  triggeredByUid: string;
  bucketId?: ExpansionBucketId;
  subtopic?: string;
  difficulty?: QuestionDifficulty;
  count?: number;
}): Promise<ExpansionBatchRecord> {
  const map = ensureLoaded();
  const state = loadExpansionState();
  const startedAtIso = new Date().toISOString();

  const bucket =
    (params.bucketId &&
      EXPANSION_CURRICULUM_BUCKETS.find((b) => b.id === params.bucketId)) ||
    selectNextDeficitBucket();

  const cursor = state.subtopicCursorByBucket[bucket.id] ?? 0;
  const chosenSubtopic =
    params.subtopic?.trim() || bucket.subtopics[cursor % bucket.subtopics.length];
  state.subtopicCursorByBucket[bucket.id] = cursor + 1;

  const chosenTopic: ESENephTopic = bucket.mappedTopics[cursor % bucket.mappedTopics.length];
  const chosenDifficulty = chooseCalibratedDifficulty(params.difficulty);
  const requestedCount = Math.min(20, Math.max(5, Math.floor(Number(params.count) || 10)));

  const batchId = `exp_batch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  try {
    const curatedEvidence = normalizeCuratedEvidence({
      guidelines: INITIAL_GUIDELINES,
      trials: INITIAL_TRIALS,
    });
    const evidencePacket = rankAndFilterEvidence(curatedEvidence, {
      topic: chosenTopic,
      subtopic: chosenSubtopic,
      evidenceSource: 'All verified sources',
      clinicalFocus: bucket.title,
      maxItems: 10,
    });

    const fallbackEvidence =
      evidencePacket.length > 0 ? evidencePacket : curatedEvidence.slice(0, 8);
    const packetById = new Map(fallbackEvidence.map((e) => [e.id, e]));

    const evidenceContextBlock = fallbackEvidence
      .map(
        (ev, idx) =>
          `[${idx + 1}] sourceId="${ev.id}" | type="${ev.sourceType}" | title="${ev.title}" | publisher="${ev.publisher}" (${ev.year}) | id="${ev.doiOrPmid}" | url="${ev.url}"\nSummary: ${ev.excerpt || ev.title}`
      )
      .join('\n\n');

    // Split >10 into sequential sub-chunks of ≤10 so structured JSON never truncates
    const chunkSizes: number[] =
      requestedCount <= 10 ? [requestedCount] : [10, requestedCount - 10];

    const savedIds: string[] = [];
    let duplicateSkippedCount = 0;

    for (let cIdx = 0; cIdx < chunkSizes.length; cIdx++) {
      const subCount = chunkSizes[cIdx];
      const existingAll = Array.from(map.values()).map((e) => e.question);
      const recentTopicStems = existingAll
        .filter((q) => resolveExpansionBucketForTopic(q.topic) === bucket.id)
        .slice(-18)
        .map((q) => `- [${q.id}] ${q.stem.slice(0, 130)}`)
        .join('\n');

      const rotateSubtopicsNote = bucket.subtopics
        .map((s, idx) => `${idx + 1}. ${s}`)
        .join('\n');

      const { result: response } = await callGeminiWithRetry(
        () =>
          params.ai.models.generateContent({
            model: GEMINI_CASE_MODEL,
            contents: `Generate ${subCount} original, distinct, postgraduate ESENeph-level Best-of-Five multiple-choice questions.
- Study-Bank Curriculum Domain: ${bucket.title}
- Primary ESENeph Topic Tag: ${chosenTopic}
- Primary Subtopic Focus: ${chosenSubtopic} (also vary across related subtopics below so every question tests a DIFFERENT clinical scenario and learning objective)
- Difficulty Level: ${chosenDifficulty}

SUBTOPICS TO COVER DISTINCTLY ACROSS THIS BATCH:
${rotateSubtopicsNote}

VERIFIED EVIDENCE PACKET (cite ONLY sources, PMIDs, DOIs, URLs, and trial results present below — NEVER invent PMIDs, DOIs, or guideline dates):
${evidenceContextBlock}

EXISTING STEMS IN THIS DOMAIN TO STRICTLY AVOID REPEATING:
${recentTopicStems || '(None)'}

MANDATORY QUALITY RULES:
1. Every question MUST present a unique realistic nephrology clinical scenario, diagnostic challenge, biopsy/electrolyte interpretation, or guideline/trial decision — zero minor wording variations.
2. Laboratory values in SI / European ESENeph units (µmol/L, mmol/L, g/L, mg/mmol or g/g) with referenceRange and Normal/High/Low/Critical flag.
3. Exactly 5 plausible options (options[0..4]) with ONE unequivocally best answer (correctIndex 0–4).
4. optionBreakdowns[0..4] must explain specifically why the keyed option is correct ("Option X is correct: ...") and why each of the other 4 options is incorrect ("Option Y is incorrect: ...").
5. Provide concise, rigorous correctRationale, pathophysiology, clinicalReasoning, kdigoRecommendation, europeanAndAmericanGuidelines, supportingTrials, examPearls[], takeHomeMessage, citedSourceIds[], and references[] matching the Verified Evidence Packet.`,
            config: {
              systemInstruction:
                'You are a Senior European Specialty Examination in Nephrology (ESENeph) Question Writer creating original candidate items for mandatory human specialist review. Never fabricate citations, PMIDs, DOIs, or trial hazard ratios.',
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  questions: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        subtopic: { type: Type.STRING },
                        learningObjective: { type: Type.STRING },
                        stem: { type: Type.STRING },
                        labs: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              parameter: { type: Type.STRING },
                              value: { type: Type.STRING },
                              referenceRange: { type: Type.STRING },
                              flag: {
                                type: Type.STRING,
                                enum: ['Normal', 'High', 'Low', 'Critical'],
                              },
                            },
                            required: ['parameter', 'value', 'referenceRange', 'flag'],
                          },
                        },
                        options: { type: Type.ARRAY, items: { type: Type.STRING } },
                        correctIndex: { type: Type.INTEGER },
                        correctRationale: { type: Type.STRING },
                        optionBreakdowns: { type: Type.ARRAY, items: { type: Type.STRING } },
                        pathophysiology: { type: Type.STRING },
                        clinicalReasoning: { type: Type.STRING },
                        kdigoRecommendation: { type: Type.STRING },
                        europeanAndAmericanGuidelines: { type: Type.STRING },
                        supportingTrials: { type: Type.STRING },
                        examPearls: { type: Type.ARRAY, items: { type: Type.STRING } },
                        takeHomeMessage: { type: Type.STRING },
                        guidelineReferences: { type: Type.ARRAY, items: { type: Type.STRING } },
                        clinicalTrialReferences: { type: Type.ARRAY, items: { type: Type.STRING } },
                        citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                        references: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              citation: { type: Type.STRING },
                              year: { type: Type.STRING },
                              doiOrPmid: { type: Type.STRING },
                              url: { type: Type.STRING },
                            },
                            required: ['citation', 'year', 'doiOrPmid', 'url'],
                          },
                        },
                      },
                      required: [
                        'subtopic',
                        'learningObjective',
                        'stem',
                        'labs',
                        'options',
                        'correctIndex',
                        'correctRationale',
                        'optionBreakdowns',
                        'pathophysiology',
                        'clinicalReasoning',
                        'kdigoRecommendation',
                        'europeanAndAmericanGuidelines',
                        'supportingTrials',
                        'examPearls',
                        'takeHomeMessage',
                        'guidelineReferences',
                        'clinicalTrialReferences',
                        'citedSourceIds',
                        'references',
                      ],
                    },
                  },
                },
                required: ['questions'],
              },
            },
          }),
        { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 8000 }
      );

      const parsed = JSON.parse((response.text || '{}').trim()) as {
        questions?: Array<{
          subtopic?: string;
          learningObjective?: string;
          stem?: string;
          labs?: LabValue[];
          options?: string[];
          correctIndex?: number;
          correctRationale?: string;
          optionBreakdowns?: string[];
          pathophysiology?: string;
          clinicalReasoning?: string;
          kdigoRecommendation?: string;
          europeanAndAmericanGuidelines?: string;
          supportingTrials?: string;
          examPearls?: string[];
          takeHomeMessage?: string;
          guidelineReferences?: string[];
          clinicalTrialReferences?: string[];
          citedSourceIds?: string[];
          references?: { citation: string; year: string; doiOrPmid: string; url: string }[];
        }>;
      };

      const rawList = Array.isArray(parsed.questions) ? parsed.questions : [];
      const letters = ['A', 'B', 'C', 'D', 'E'] as const;
      const nowIso = new Date().toISOString();
      const today = nowIso.slice(0, 10);

      for (let i = 0; i < rawList.length; i++) {
        const raw = rawList[i];
        const opts = (raw.options || []).map((o) =>
          String(o || '')
            .replace(/^[A-E][.)]\s*/i, '')
            .trim()
        );
        const cIdx = Number(raw.correctIndex);
        if (opts.length !== 5 || opts.some((o) => o.length < 2) || !Number.isInteger(cIdx) || cIdx < 0 || cIdx > 4) {
          continue;
        }

        const breakdownsRaw = Array.isArray(raw.optionBreakdowns) ? raw.optionBreakdowns : [];
        const safeBreakdowns = [0, 1, 2, 3, 4].map((idx) => {
          const text = String(breakdownsRaw[idx] || '').trim();
          if (text.length >= 15) return text;
          return idx === cIdx
            ? `Option ${letters[idx]} is correct: ${String(raw.correctRationale || '').slice(0, 180)}`
            : `Option ${letters[idx]} is incorrect: Not the best management/diagnostic choice in this scenario.`;
        }) as [string, string, string, string, string];

        // Map cited evidence strictly to verified Evidence Packet records
        const matchedSources = (raw.citedSourceIds || [])
          .map((sid) => packetById.get(sid))
          .filter((s): s is NonNullable<typeof s> => Boolean(s));
        const provenance = matchedSources.length > 0 ? matchedSources : fallbackEvidence.slice(0, 2);

        const verifiedRefs = provenance.map((src) => ({
          citation: `${src.title} (${src.publisher})`,
          year: src.year,
          doiOrPmid: src.doiOrPmid,
          url: src.url,
        }));

        const deterministicHash = crypto
          .createHash('sha1')
          .update(`${bucket.id}:${(raw.stem || '').trim().toLowerCase()}`)
          .digest('hex')
          .slice(0, 10);
        const qId = `q_ai_${bucket.id.slice(0, 8)}_${deterministicHash}`;

        // Idempotent guard: never overwrite an existing question with the same deterministic ID
        if (map.has(qId)) {
          duplicateSkippedCount += 1;
          continue;
        }

        const candidate: Question = {
          id: qId,
          topic: chosenTopic,
          subtopic: String(raw.subtopic || chosenSubtopic).trim().slice(0, 140),
          difficulty: chosenDifficulty,
          stem: String(raw.stem || '').trim(),
          labs: Array.isArray(raw.labs) ? raw.labs.slice(0, 12) : [],
          options: opts as [string, string, string, string, string],
          correctIndex: cIdx as 0 | 1 | 2 | 3 | 4,
          explanation: {
            correctRationale: String(raw.correctRationale || '').trim(),
            optionBreakdowns: safeBreakdowns,
            pathophysiology: String(raw.pathophysiology || '').trim(),
            clinicalReasoning: String(raw.clinicalReasoning || '').trim(),
            kdigoRecommendation: String(raw.kdigoRecommendation || '').trim(),
            europeanAndAmericanGuidelines: String(raw.europeanAndAmericanGuidelines || '').trim(),
            supportingTrials: String(raw.supportingTrials || '').trim(),
            examPearls: (raw.examPearls || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 5),
            takeHomeMessage: String(raw.takeHomeMessage || '').trim(),
            references: verifiedRefs,
          },
          guidelineReferences:
            (raw.guidelineReferences || []).length > 0
              ? (raw.guidelineReferences || []).slice(0, 6)
              : provenance.map((p) => `${p.title} (${p.year})`),
          clinicalTrialReferences: (raw.clinicalTrialReferences || []).slice(0, 6),
          lastReviewedDate: today,
          isCustom: true,
          isAiGenerated: true,
          verificationStatus: 'Pending Medical Verification',
          published: false,
          reviewedBy: '',
          reviewNotes:
            'DRAFT — PENDING MEDICAL VERIFICATION. Generated via controlled ESENeph expansion batch; requires human specialist verification before learner publication.',
          evidenceVersion: today,
          generationMetadata: {
            model: GEMINI_CASE_MODEL,
            generatedAtIso: nowIso,
            topic: chosenTopic,
            subtopic: String(raw.subtopic || chosenSubtopic).trim(),
            difficulty: chosenDifficulty,
            requestedCount,
            evidenceFilter: 'All verified sources',
            clinicalFocus: bucket.title,
            generatorRequestId: batchId,
            curriculumDomainId: bucket.id,
            questionType: 'Clinical vignette',
            learningObjective: String(raw.learningObjective || '').trim(),
          },
          evidenceProvenance: provenance,
        };

        const currentBankQuestions = Array.from(map.values()).map((e) => e.question);
        const dup = detectQuestionDuplicates(candidate, currentBankQuestions);
        if (dup.hasHighRisk) {
          duplicateSkippedCount += 1;
          continue;
        }

        const qc = runClinicalQualityChecks(candidate, {
          existingQuestions: currentBankQuestions,
          verifiedEvidencePool: fallbackEvidence,
        });

        const governed = enforceAiDraftGovernance(
          {
            ...candidate,
            evidenceVersion: today,
            verificationStatus: 'Pending Medical Verification',
            published: false,
          },
          qc,
          {
            email: params.triggeredByEmail,
            uid: params.triggeredByUid,
          }
        );

        // Explicitly label DRAFT — PENDING MEDICAL VERIFICATION
        const strictDraft: Question = {
          ...governed,
          verificationStatus: 'Pending Medical Verification',
          published: false,
          reviewedBy: '',
        };

        map.set(strictDraft.id, {
          question: strictDraft,
          createdAtIso: nowIso,
          updatedAtIso: nowIso,
        });
        savedIds.push(strictDraft.id);
      }
    }

    saveDynamicEntriesToDisk();

    const completedAtIso = new Date().toISOString();
    const record: ExpansionBatchRecord = {
      batchId,
      bucketId: bucket.id,
      bucketTitle: bucket.title,
      topic: chosenTopic,
      subtopic: chosenSubtopic,
      difficulty: chosenDifficulty,
      requestedCount,
      savedDraftCount: savedIds.length,
      duplicateSkippedCount,
      status: 'completed',
      startedAtIso,
      completedAtIso,
      triggeredBy: params.triggeredByEmail,
      questionIds: savedIds,
    };

    const latestState = loadExpansionState();
    latestState.totalBatchesCompleted += 1;
    latestState.lastCompletedBatch = record;
    latestState.recentBatches = [record, ...latestState.recentBatches].slice(0, 25);
    latestState.lastCheckpointIso = completedAtIso;
    latestState.activeErrorMessage = null;
    latestState.subtopicCursorByBucket = state.subtopicCursorByBucket;
    saveExpansionState(latestState);

    return record;
  } catch (err) {
    const completedAtIso = new Date().toISOString();
    const message = err instanceof Error ? err.message : 'Batch generation failed.';
    const failedRecord: ExpansionBatchRecord = {
      batchId,
      bucketId: bucket.id,
      bucketTitle: bucket.title,
      topic: chosenTopic,
      subtopic: chosenSubtopic,
      difficulty: chosenDifficulty,
      requestedCount,
      savedDraftCount: 0,
      duplicateSkippedCount: 0,
      status: 'failed',
      startedAtIso,
      completedAtIso,
      triggeredBy: params.triggeredByEmail,
      errorMessage: message,
      questionIds: [],
    };
    const latestState = loadExpansionState();
    latestState.totalBatchesFailed += 1;
    latestState.failedBatches = [failedRecord, ...latestState.failedBatches].slice(0, 15);
    latestState.lastCheckpointIso = completedAtIso;
    latestState.activeErrorMessage = message;
    saveExpansionState(latestState);
    throw err;
  }
}

export function controlResumableBatchRunner(params: {
  action: 'start' | 'pause' | 'resume';
  aiFactory: () => GoogleGenAI;
  triggeredByEmail: string;
  triggeredByUid: string;
  bucketId?: ExpansionBucketId;
  difficulty?: QuestionDifficulty;
  batchSize?: number;
  maxBatches?: number;
}): { message: string; status: ExpansionDashboardStatus } {
  const state = loadExpansionState();

  if (params.action === 'pause') {
    pauseRequested = true;
    state.runnerStatus = 'paused';
    saveExpansionState(state);
    return {
      message: 'Pause requested: runner will halt cleanly after any in-flight batch checkpoint completes.',
      status: getExpansionDashboardStatus(),
    };
  }

  if (activeRunnerPromise) {
    return {
      message: 'Controlled batch runner is already executing.',
      status: getExpansionDashboardStatus(),
    };
  }

  const cappedMaxBatches = Math.min(5, Math.max(1, Math.floor(Number(params.maxBatches) || 2)));
  const safeBatchSize = Math.min(20, Math.max(10, Math.floor(Number(params.batchSize) || 10)));

  pauseRequested = false;
  state.runnerStatus = 'running';
  state.maxBatchesPerRun = cappedMaxBatches;
  if (params.action === 'start') {
    state.batchesCompletedInCurrentRun = 0;
  }
  state.activeErrorMessage = null;
  saveExpansionState(state);

  const ai = params.aiFactory();

  activeRunnerPromise = (async () => {
    try {
      for (let step = 0; step < cappedMaxBatches; step++) {
        if (pauseRequested) {
          const pausedState = loadExpansionState();
          pausedState.runnerStatus = 'paused';
          saveExpansionState(pausedState);
          return;
        }

        const currentSum = getQuestionBankSummary();
        if (currentSum.totalStored >= 1200 && currentSum.remainingApprovedNeeded === 0) {
          const doneState = loadExpansionState();
          doneState.runnerStatus = 'completed';
          saveExpansionState(doneState);
          return;
        }

        await runSingleControlledExpansionBatch({
          ai,
          triggeredByEmail: params.triggeredByEmail,
          triggeredByUid: params.triggeredByUid,
          bucketId: params.bucketId,
          difficulty: params.difficulty,
          count: safeBatchSize,
        });

        const stepState = loadExpansionState();
        stepState.batchesCompletedInCurrentRun += 1;
        saveExpansionState(stepState);
      }

      const finalState = loadExpansionState();
      finalState.runnerStatus = pauseRequested ? 'paused' : 'idle';
      saveExpansionState(finalState);
    } catch (err) {
      const errState = loadExpansionState();
      errState.runnerStatus = 'error';
      errState.activeErrorMessage =
        err instanceof Error ? err.message : 'Controlled batch runner stopped on error.';
      saveExpansionState(errState);
    } finally {
      activeRunnerPromise = null;
      pauseRequested = false;
    }
  })();

  return {
    message: `Started controlled resumable batch run (max ${cappedMaxBatches} batch(es) × ${safeBatchSize} draft questions).`,
    status: getExpansionDashboardStatus(),
  };
}

export interface StatelessExpansionBatchResult {
  batchRecord: ExpansionBatchRecord;
  drafts: Question[];
  nextSubtopicCursor: number;
}

/**
 * Phase 2H Stateless Gemini Draft Batch Generator:
 * Does NOT read or write data/question-bank-store.json or data/qbank-expansion-state.json.
 * Uses Firestore-derived context provided by the authenticated admin client and returns
 * validated "Pending Medical Verification" (published: false) Question drafts so the client
 * persists them directly to Cloud Firestore /questions and /qbankExpansionCheckpoints.
 */
export async function generateStatelessControlledExpansionBatch(params: {
  ai: GoogleGenAI;
  triggeredByEmail: string;
  triggeredByUid: string;
  bucketId: ExpansionBucketId;
  subtopic?: string;
  subtopicCursor?: number;
  difficulty?: QuestionDifficulty;
  count?: number;
  existingQuestionIds?: string[];
  existingBucketStems?: string[];
}): Promise<StatelessExpansionBatchResult> {
  const startedAtIso = new Date().toISOString();
  const bucket =
    EXPANSION_CURRICULUM_BUCKETS.find((b) => b.id === params.bucketId) ||
    EXPANSION_CURRICULUM_BUCKETS[0];

  const cursor = Math.max(0, Math.floor(Number(params.subtopicCursor) || 0));
  const chosenSubtopic =
    params.subtopic?.trim() || bucket.subtopics[cursor % bucket.subtopics.length];
  const nextSubtopicCursor = cursor + 1;

  const chosenTopic: ESENephTopic = bucket.mappedTopics[cursor % bucket.mappedTopics.length];
  const chosenDifficulty: QuestionDifficulty = params.difficulty || 'Advanced';
  const requestedCount = Math.min(20, Math.max(5, Math.floor(Number(params.count) || 10)));
  const batchId = `exp_fs_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  const existingIdSet = new Set(
    (params.existingQuestionIds || []).map((id) => String(id).trim()).filter(Boolean)
  );
  // Seed lightweight stem checks using the Firestore stems supplied by the admin client
  const stemReferencePool: Question[] = (params.existingBucketStems || [])
    .slice(0, 120)
    .map((stem, idx) => ({
      id: `fs_ref_${idx}`,
      topic: chosenTopic,
      subtopic: chosenSubtopic,
      difficulty: chosenDifficulty,
      stem: String(stem || ''),
      options: ['A', 'B', 'C', 'D', 'E'],
      correctIndex: 0,
      explanation: {
        correctRationale: '',
        optionBreakdowns: ['', '', '', '', ''],
        pathophysiology: '',
        clinicalReasoning: '',
        kdigoRecommendation: '',
        europeanAndAmericanGuidelines: '',
        supportingTrials: '',
        examPearls: [],
        takeHomeMessage: '',
        references: [],
      },
    }));

  const curatedEvidence = normalizeCuratedEvidence({
    guidelines: INITIAL_GUIDELINES,
    trials: INITIAL_TRIALS,
  });
  const evidencePacket = rankAndFilterEvidence(curatedEvidence, {
    topic: chosenTopic,
    subtopic: chosenSubtopic,
    evidenceSource: 'All verified sources',
    clinicalFocus: bucket.title,
    maxItems: 10,
  });
  const fallbackEvidence =
    evidencePacket.length > 0 ? evidencePacket : curatedEvidence.slice(0, 8);
  const packetById = new Map(fallbackEvidence.map((e) => [e.id, e]));

  const evidenceContextBlock = fallbackEvidence
    .map(
      (ev, idx) =>
        `[${idx + 1}] sourceId="${ev.id}" | type="${ev.sourceType}" | title="${ev.title}" | publisher="${ev.publisher}" (${ev.year}) | id="${ev.doiOrPmid}" | url="${ev.url}"\nSummary: ${ev.excerpt || ev.title}`
    )
    .join('\n\n');

  const chunkSizes: number[] =
    requestedCount <= 10 ? [requestedCount] : [10, requestedCount - 10];

  const generatedDrafts: Question[] = [];
  const generatedIds: string[] = [];
  let duplicateSkippedCount = 0;

  for (let cIdx = 0; cIdx < chunkSizes.length; cIdx++) {
    const subCount = chunkSizes[cIdx];
    const recentTopicStems = stemReferencePool
      .slice(-18)
      .map((q) => `- [${q.id}] ${q.stem.slice(0, 130)}`)
      .join('\n');

    const rotateSubtopicsNote = bucket.subtopics
      .map((s, idx) => `${idx + 1}. ${s}`)
      .join('\n');

    const { result: response } = await callGeminiWithRetry(
      () =>
        params.ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Generate ${subCount} original, distinct, postgraduate ESENeph-level Best-of-Five multiple-choice questions.
- Study-Bank Curriculum Domain: ${bucket.title}
- Primary ESENeph Topic Tag: ${chosenTopic}
- Primary Subtopic Focus: ${chosenSubtopic} (also vary across related subtopics below so every question tests a DIFFERENT clinical scenario and learning objective)
- Difficulty Level: ${chosenDifficulty}

SUBTOPICS TO COVER DISTINCTLY ACROSS THIS BATCH:
${rotateSubtopicsNote}

VERIFIED EVIDENCE PACKET (cite ONLY sources, PMIDs, DOIs, URLs, and trial results present below — NEVER invent PMIDs, DOIs, or guideline dates):
${evidenceContextBlock}

EXISTING STEMS IN THIS DOMAIN TO STRICTLY AVOID REPEATING:
${recentTopicStems || '(None)'}

MANDATORY QUALITY RULES:
1. Every question MUST present a unique realistic nephrology clinical scenario, diagnostic challenge, biopsy/electrolyte interpretation, or guideline/trial decision — zero minor wording variations.
2. Laboratory values in SI / European ESENeph units (µmol/L, mmol/L, g/L, mg/mmol or g/g) with referenceRange and Normal/High/Low/Critical flag.
3. Exactly 5 plausible options (options[0..4]) with ONE unequivocally best answer (correctIndex 0–4).
4. optionBreakdowns[0..4] must explain specifically why the keyed option is correct ("Option X is correct: ...") and why each of the other 4 options is incorrect ("Option Y is incorrect: ...").
5. Provide concise, rigorous correctRationale, pathophysiology, clinicalReasoning, kdigoRecommendation, europeanAndAmericanGuidelines, supportingTrials, examPearls[], takeHomeMessage, citedSourceIds[], and references[] matching the Verified Evidence Packet.`,
          config: {
            systemInstruction:
              'You are a Senior European Specialty Examination in Nephrology (ESENeph) Question Writer creating original candidate items for mandatory human specialist review. Never fabricate citations, PMIDs, DOIs, or trial hazard ratios.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      subtopic: { type: Type.STRING },
                      learningObjective: { type: Type.STRING },
                      stem: { type: Type.STRING },
                      labs: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            parameter: { type: Type.STRING },
                            value: { type: Type.STRING },
                            referenceRange: { type: Type.STRING },
                            flag: {
                              type: Type.STRING,
                              enum: ['Normal', 'High', 'Low', 'Critical'],
                            },
                          },
                          required: ['parameter', 'value', 'referenceRange', 'flag'],
                        },
                      },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      correctIndex: { type: Type.INTEGER },
                      correctRationale: { type: Type.STRING },
                      optionBreakdowns: { type: Type.ARRAY, items: { type: Type.STRING } },
                      pathophysiology: { type: Type.STRING },
                      clinicalReasoning: { type: Type.STRING },
                      kdigoRecommendation: { type: Type.STRING },
                      europeanAndAmericanGuidelines: { type: Type.STRING },
                      supportingTrials: { type: Type.STRING },
                      examPearls: { type: Type.ARRAY, items: { type: Type.STRING } },
                      takeHomeMessage: { type: Type.STRING },
                      guidelineReferences: { type: Type.ARRAY, items: { type: Type.STRING } },
                      clinicalTrialReferences: { type: Type.ARRAY, items: { type: Type.STRING } },
                      citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                      references: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            citation: { type: Type.STRING },
                            year: { type: Type.STRING },
                            doiOrPmid: { type: Type.STRING },
                            url: { type: Type.STRING },
                          },
                          required: ['citation', 'year', 'doiOrPmid', 'url'],
                        },
                      },
                    },
                    required: [
                      'subtopic',
                      'learningObjective',
                      'stem',
                      'labs',
                      'options',
                      'correctIndex',
                      'correctRationale',
                      'optionBreakdowns',
                      'pathophysiology',
                      'clinicalReasoning',
                      'kdigoRecommendation',
                      'europeanAndAmericanGuidelines',
                      'supportingTrials',
                      'examPearls',
                      'takeHomeMessage',
                      'guidelineReferences',
                      'clinicalTrialReferences',
                      'citedSourceIds',
                      'references',
                    ],
                  },
                },
              },
              required: ['questions'],
            },
          },
        }),
      { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 8000 }
    );

    const parsed = JSON.parse((response.text || '{}').trim()) as {
      questions?: Array<{
        subtopic?: string;
        learningObjective?: string;
        stem?: string;
        labs?: LabValue[];
        options?: string[];
        correctIndex?: number;
        correctRationale?: string;
        optionBreakdowns?: string[];
        pathophysiology?: string;
        clinicalReasoning?: string;
        kdigoRecommendation?: string;
        europeanAndAmericanGuidelines?: string;
        supportingTrials?: string;
        examPearls?: string[];
        takeHomeMessage?: string;
        guidelineReferences?: string[];
        clinicalTrialReferences?: string[];
        citedSourceIds?: string[];
        references?: { citation: string; year: string; doiOrPmid: string; url: string }[];
      }>;
    };

    const rawList = Array.isArray(parsed.questions) ? parsed.questions : [];
    const letters = ['A', 'B', 'C', 'D', 'E'] as const;
    const nowIso = new Date().toISOString();
    const today = nowIso.slice(0, 10);

    for (let i = 0; i < rawList.length; i++) {
      const raw = rawList[i];
      const opts = (raw.options || []).map((o) =>
        String(o || '')
          .replace(/^[A-E][.)]\s*/i, '')
          .trim()
      );
      const cIdx = Number(raw.correctIndex);
      if (
        opts.length !== 5 ||
        opts.some((o) => o.length < 2) ||
        !Number.isInteger(cIdx) ||
        cIdx < 0 ||
        cIdx > 4
      ) {
        continue;
      }

      const breakdownsRaw = Array.isArray(raw.optionBreakdowns) ? raw.optionBreakdowns : [];
      const safeBreakdowns = [0, 1, 2, 3, 4].map((idx) => {
        const text = String(breakdownsRaw[idx] || '').trim();
        if (text.length >= 15) return text;
        return idx === cIdx
          ? `Option ${letters[idx]} is correct: ${String(raw.correctRationale || '').slice(0, 180)}`
          : `Option ${letters[idx]} is incorrect: Not the best management/diagnostic choice in this scenario.`;
      }) as [string, string, string, string, string];

      const matchedSources = (raw.citedSourceIds || [])
        .map((sid) => packetById.get(sid))
        .filter((s): s is NonNullable<typeof s> => Boolean(s));
      const provenance = matchedSources.length > 0 ? matchedSources : fallbackEvidence.slice(0, 2);

      const verifiedRefs = provenance.map((src) => ({
        citation: `${src.title} (${src.publisher})`,
        year: src.year,
        doiOrPmid: src.doiOrPmid,
        url: src.url,
      }));

      const deterministicHash = crypto
        .createHash('sha1')
        .update(`${bucket.id}:${(raw.stem || '').trim().toLowerCase()}`)
        .digest('hex')
        .slice(0, 10);
      const qId = `q_ai_${bucket.id.slice(0, 8)}_${deterministicHash}`;

      if (existingIdSet.has(qId) || generatedIds.includes(qId)) {
        duplicateSkippedCount += 1;
        continue;
      }

      const candidate: Question = {
        id: qId,
        topic: chosenTopic,
        subtopic: String(raw.subtopic || chosenSubtopic).trim().slice(0, 140),
        difficulty: chosenDifficulty,
        stem: String(raw.stem || '').trim(),
        labs: Array.isArray(raw.labs) ? raw.labs.slice(0, 12) : [],
        options: opts as [string, string, string, string, string],
        correctIndex: cIdx as 0 | 1 | 2 | 3 | 4,
        explanation: {
          correctRationale: String(raw.correctRationale || '').trim(),
          optionBreakdowns: safeBreakdowns,
          pathophysiology: String(raw.pathophysiology || '').trim(),
          clinicalReasoning: String(raw.clinicalReasoning || '').trim(),
          kdigoRecommendation: String(raw.kdigoRecommendation || '').trim(),
          europeanAndAmericanGuidelines: String(raw.europeanAndAmericanGuidelines || '').trim(),
          supportingTrials: String(raw.supportingTrials || '').trim(),
          examPearls: (raw.examPearls || []).map((p) => String(p).trim()).filter(Boolean).slice(0, 5),
          takeHomeMessage: String(raw.takeHomeMessage || '').trim(),
          references: verifiedRefs,
        },
        guidelineReferences:
          (raw.guidelineReferences || []).length > 0
            ? (raw.guidelineReferences || []).slice(0, 6)
            : provenance.map((p) => `${p.title} (${p.year})`),
        clinicalTrialReferences: (raw.clinicalTrialReferences || []).slice(0, 6),
        lastReviewedDate: today,
        isCustom: true,
        isAiGenerated: true,
        verificationStatus: 'Pending Medical Verification',
        published: false,
        reviewedBy: '',
        reviewNotes:
          'DRAFT — PENDING MEDICAL VERIFICATION. Generated via controlled ESENeph expansion batch; requires human specialist verification before learner publication.',
        evidenceVersion: today,
        generationMetadata: {
          model: GEMINI_CASE_MODEL,
          generatedAtIso: nowIso,
          topic: chosenTopic,
          subtopic: String(raw.subtopic || chosenSubtopic).trim(),
          difficulty: chosenDifficulty,
          requestedCount,
          evidenceFilter: 'All verified sources',
          clinicalFocus: bucket.title,
          generatorRequestId: batchId,
          curriculumDomainId: bucket.id,
          questionType: 'Clinical vignette',
          learningObjective: String(raw.learningObjective || '').trim(),
        },
        evidenceProvenance: provenance,
      };

      const dup = detectQuestionDuplicates(candidate, stemReferencePool);
      if (dup.hasHighRisk) {
        duplicateSkippedCount += 1;
        continue;
      }

      const qc = runClinicalQualityChecks(candidate, {
        existingQuestions: stemReferencePool,
        verifiedEvidencePool: fallbackEvidence,
      });

      const governed = enforceAiDraftGovernance(
        {
          ...candidate,
          evidenceVersion: today,
          verificationStatus: 'Pending Medical Verification',
          published: false,
        },
        qc,
        {
          email: params.triggeredByEmail,
          uid: params.triggeredByUid,
        }
      );

      const strictDraft: Question = {
        ...governed,
        verificationStatus: 'Pending Medical Verification',
        published: false,
        reviewedBy: '',
      };

      existingIdSet.add(strictDraft.id);
      stemReferencePool.push(strictDraft);
      generatedDrafts.push(strictDraft);
      generatedIds.push(strictDraft.id);
    }
  }

  const completedAtIso = new Date().toISOString();
  const batchRecord: ExpansionBatchRecord = {
    batchId,
    bucketId: bucket.id,
    bucketTitle: bucket.title,
    topic: chosenTopic,
    subtopic: chosenSubtopic,
    difficulty: chosenDifficulty,
    requestedCount,
    savedDraftCount: generatedDrafts.length,
    duplicateSkippedCount,
    status: 'completed',
    startedAtIso,
    completedAtIso,
    triggeredBy: params.triggeredByEmail,
    questionIds: generatedIds,
  };

  return {
    batchRecord,
    drafts: generatedDrafts,
    nextSubtopicCursor,
  };
}

