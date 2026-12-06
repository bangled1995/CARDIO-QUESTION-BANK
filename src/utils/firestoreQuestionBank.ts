import {
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type DocumentData,
  type DocumentReference,
  type Firestore,
  type Query,
} from 'firebase/firestore';
import { db } from '../lib/firebase.ts';
import {
  EXPANSION_CURRICULUM_BUCKETS,
  hasUnresolvedEvidenceFlag,
  isQuestionExamEligible,
  isQuestionRejected,
  resolveExpansionBucketForTopic,
  type ApprovalHistoryEntry,
  type ESENephTopic,
  type EvidenceSourceRecord,
  type ExpansionBucketProgress,
  type LabValue,
  type LightweightQuestionIndexItem,
  type PaginatedQuestionsResponse,
  type QualityCheckResult,
  type Question,
  type QuestionBankSummaryResponse,
  type QuestionGenerationMetadata,
  type QuestionVerificationStatus,
} from '../types/nephrology.ts';
import {
  defaultQuestionToIndexItem,
  isLearnerVisibleQuestionItem,
} from './questionBankMerge.ts';

export type FirestoreQuestionBankErrorKind =
  | 'auth_required'
  | 'permission_denied'
  | 'quota_exceeded'
  | 'network'
  | 'unknown';

export class FirestoreQuestionBankError extends Error {
  readonly kind: FirestoreQuestionBankErrorKind;
  readonly retryable: boolean;

  constructor(kind: FirestoreQuestionBankErrorKind, message: string, retryable = true) {
    super(message);
    this.name = 'FirestoreQuestionBankError';
    this.kind = kind;
    this.retryable = retryable;
  }
}

export function classifyFirestoreReadError(err: unknown): FirestoreQuestionBankError {
  if (err instanceof FirestoreQuestionBankError) return err;

  const code = String((err as { code?: string })?.code || '').toLowerCase();
  const rawMessage = err instanceof Error ? err.message : String(err || '');
  const lower = rawMessage.toLowerCase();

  if (
    code === 'resource-exhausted' ||
    lower.includes('resource-exhausted') ||
    lower.includes('quota exceeded') ||
    lower.includes('daily limit')
  ) {
    return new FirestoreQuestionBankError(
      'quota_exceeded',
      'Firestore read quota temporarily reached on the Starter free tier. Cached session data remains active; please retry shortly without falling back to stale offline files.',
      true
    );
  }

  if (
    code === 'permission-denied' ||
    lower.includes('permission-denied') ||
    lower.includes('missing or insufficient permissions')
  ) {
    return new FirestoreQuestionBankError(
      'permission_denied',
      'Signed-in verified account access is required to read the ESENeph Cloud Firestore question bank.',
      false
    );
  }

  if (
    code === 'unavailable' ||
    code === 'deadline-exceeded' ||
    lower.includes('unavailable') ||
    lower.includes('offline') ||
    lower.includes('network') ||
    lower.includes('failed to fetch') ||
    lower.includes('timeout')
  ) {
    return new FirestoreQuestionBankError(
      'network',
      'Unable to reach Cloud Firestore right now. Check your connection and click Retry to reload the live question bank.',
      true
    );
  }

  return new FirestoreQuestionBankError(
    'unknown',
    rawMessage || 'Unable to load questions from Cloud Firestore.',
    true
  );
}

export function sanitizeFirestoreQuestionId(rawId: string): string {
  return rawId.trim().replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

export function parseFirestoreQuestionRecord(
  id: string,
  data: Record<string, unknown>
): Question {
  const exp = (data.explanation || {}) as Partial<Question['explanation']>;
  const labs = Array.isArray(data.labs) ? (data.labs as LabValue[]) : undefined;
  return {
    id,
    topic: data.topic as ESENephTopic,
    subtopic: typeof data.subtopic === 'string' ? data.subtopic : undefined,
    difficulty: data.difficulty as Question['difficulty'],
    stem: String(data.stem || ''),
    ...(labs && labs.length > 0 ? { labs } : {}),
    options: (data.options as [string, string, string, string, string]) || ['', '', '', '', ''],
    correctIndex: Number(data.correctIndex || 0) as 0 | 1 | 2 | 3 | 4,
    guidelineReferences: Array.isArray(data.guidelineReferences)
      ? data.guidelineReferences.map(String)
      : undefined,
    clinicalTrialReferences: Array.isArray(data.clinicalTrialReferences)
      ? data.clinicalTrialReferences.map(String)
      : undefined,
    lastReviewedDate: typeof data.lastReviewedDate === 'string' ? data.lastReviewedDate : undefined,
    verificationStatus:
      typeof data.verificationStatus === 'string'
        ? (data.verificationStatus as QuestionVerificationStatus)
        : 'Needs Expert Review',
    published: typeof data.published === 'boolean' ? data.published : true,
    reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
    reviewNotes: typeof data.reviewNotes === 'string' ? data.reviewNotes : undefined,
    isAiGenerated: typeof data.isAiGenerated === 'boolean' ? data.isAiGenerated : undefined,
    evidenceVersion: typeof data.evidenceVersion === 'string' ? data.evidenceVersion : undefined,
    generationMetadata:
      data.generationMetadata && typeof data.generationMetadata === 'object'
        ? (data.generationMetadata as QuestionGenerationMetadata)
        : undefined,
    evidenceProvenance: Array.isArray(data.evidenceProvenance)
      ? (data.evidenceProvenance as EvidenceSourceRecord[])
      : undefined,
    qualityReport:
      data.qualityReport && typeof data.qualityReport === 'object'
        ? (data.qualityReport as QualityCheckResult)
        : undefined,
    approvalHistory: Array.isArray(data.approvalHistory)
      ? (data.approvalHistory as ApprovalHistoryEntry[])
      : undefined,
    isCustom: true,
    explanation: {
      correctRationale: String(exp.correctRationale || ''),
      optionBreakdowns: (exp.optionBreakdowns as [string, string, string, string, string]) || [
        '',
        '',
        '',
        '',
        '',
      ],
      pathophysiology: String(exp.pathophysiology || ''),
      clinicalReasoning: String(exp.clinicalReasoning || ''),
      kdigoRecommendation: String(exp.kdigoRecommendation || ''),
      europeanAndAmericanGuidelines: String(exp.europeanAndAmericanGuidelines || ''),
      supportingTrials: String(exp.supportingTrials || ''),
      examPearls: Array.isArray(exp.examPearls) ? exp.examPearls : [],
      takeHomeMessage: String(exp.takeHomeMessage || ''),
      references: Array.isArray(exp.references) ? exp.references : [],
    },
  };
}

function isFullQuestionObject(
  item: Question | LightweightQuestionIndexItem
): item is Question {
  return 'stem' in item && typeof (item as Question).stem === 'string';
}

export function buildQuestionBankSummaryFromItems(
  items: readonly (Question | LightweightQuestionIndexItem)[]
): QuestionBankSummaryResponse {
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

  const bucketMap = new Map<
    string,
    { stored: number; approved: number; draft: number; rejected: number }
  >();
  for (const b of EXPANSION_CURRICULUM_BUCKETS) {
    bucketMap.set(b.id, { stored: 0, approved: 0, draft: 0, rejected: 0 });
  }

  const index: LightweightQuestionIndexItem[] = [];
  const seenIds = new Set<string>();

  for (const raw of items) {
    if (!raw?.id || seenIds.has(raw.id)) continue;
    seenIds.add(raw.id);

    const idxItem = isFullQuestionObject(raw) ? defaultQuestionToIndexItem(raw) : raw;
    index.push(idxItem);

    const bId = idxItem.expansionBucket || resolveExpansionBucketForTopic(idxItem.topic);
    const bucketRow = bucketMap.get(bId);

    if (bucketRow) bucketRow.stored += 1;

    const rejectedFlag = Boolean(idxItem.isRejected);
    const approvedFlag = !rejectedFlag && isLearnerVisibleQuestionItem(idxItem);

    if (rejectedFlag) {
      rejected += 1;
      if (bucketRow) bucketRow.rejected += 1;
    } else if (approvedFlag) {
      approvedPublished += 1;
      if (bucketRow) bucketRow.approved += 1;
    } else {
      draftPendingVerification += 1;
      awaitingReview += 1;
      if (bucketRow) bucketRow.draft += 1;
    }

    if (idxItem.hasUnresolvedEvidence) unresolvedEvidence += 1;
    if (idxItem.duplicateWarning) duplicateWarningsCount += 1;

    if (isFullQuestionObject(raw)) {
      if (
        (raw.guidelineReferences || []).length === 0 &&
        (raw.explanation?.references || []).length === 0
      ) {
        missingGuidelineRefsCount += 1;
      }
    }

    if (idxItem.difficulty in difficultyBreakdown) {
      difficultyBreakdown[idxItem.difficulty] += 1;
    }
  }

  const bucketProgress: ExpansionBucketProgress[] = EXPANSION_CURRICULUM_BUCKETS.map((b) => {
    const st = bucketMap.get(b.id) || { stored: 0, approved: 0, draft: 0, rejected: 0 };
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
  });

  return {
    targetTotal: 1000,
    totalStored: index.length,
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
    bucketProgress,
    index,
    generatedAtIso: new Date().toISOString(),
  };
}

// ----------------- Session-level Index Cache (Free-Tier Read Optimizer) -----------------

const SESSION_INDEX_CACHE_PREFIX = 'nm_fs_qbank_index_v1';
export const DEFAULT_SESSION_INDEX_TTL_MS = 10 * 60 * 1000; // 10 minutes

export type FirestoreIndexCacheScope = 'admin_all' | 'learner_published';

interface CachedFirestoreIndexPayload {
  cachedAtMs: number;
  uid: string;
  scope: FirestoreIndexCacheScope;
  summary: QuestionBankSummaryResponse;
}

const memoryIndexCache = new Map<string, CachedFirestoreIndexPayload>();

function buildSessionCacheKey(uid: string, scope: FirestoreIndexCacheScope): string {
  return `${SESSION_INDEX_CACHE_PREFIX}:${uid}:${scope}`;
}

export function readCachedFirestoreIndex(
  uid: string,
  scope: FirestoreIndexCacheScope,
  ttlMs = DEFAULT_SESSION_INDEX_TTL_MS,
  nowMs = Date.now()
): QuestionBankSummaryResponse | null {
  const key = buildSessionCacheKey(uid, scope);
  const mem = memoryIndexCache.get(key);
  if (mem && nowMs - mem.cachedAtMs <= ttlMs && Array.isArray(mem.summary?.index)) {
    return mem.summary;
  }

  try {
    if (typeof sessionStorage !== 'undefined') {
      const raw = sessionStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CachedFirestoreIndexPayload;
      if (
        parsed &&
        parsed.uid === uid &&
        parsed.scope === scope &&
        nowMs - Number(parsed.cachedAtMs || 0) <= ttlMs &&
        Array.isArray(parsed.summary?.index)
      ) {
        memoryIndexCache.set(key, parsed);
        return parsed.summary;
      }
      sessionStorage.removeItem(key);
    }
  } catch {
    // ignore storage errors
  }

  return null;
}

export function writeCachedFirestoreIndex(
  uid: string,
  scope: FirestoreIndexCacheScope,
  summary: QuestionBankSummaryResponse,
  nowMs = Date.now()
): void {
  const key = buildSessionCacheKey(uid, scope);
  const payload: CachedFirestoreIndexPayload = {
    cachedAtMs: nowMs,
    uid,
    scope,
    summary,
  };
  memoryIndexCache.set(key, payload);
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(key, JSON.stringify(payload));
    }
  } catch {
    // ignore quota errors
  }
}

export function invalidateFirestoreQuestionCache(uid?: string): void {
  if (uid) {
    memoryIndexCache.delete(buildSessionCacheKey(uid, 'admin_all'));
    memoryIndexCache.delete(buildSessionCacheKey(uid, 'learner_published'));
  } else {
    memoryIndexCache.clear();
  }

  try {
    if (typeof sessionStorage !== 'undefined') {
      if (uid) {
        sessionStorage.removeItem(buildSessionCacheKey(uid, 'admin_all'));
        sessionStorage.removeItem(buildSessionCacheKey(uid, 'learner_published'));
      } else {
        const toRemove: string[] = [];
        for (let i = 0; i < sessionStorage.length; i++) {
          const k = sessionStorage.key(i);
          if (k && k.startsWith(`${SESSION_INDEX_CACHE_PREFIX}:`)) {
            toRemove.push(k);
          }
        }
        for (const k of toRemove) sessionStorage.removeItem(k);
      }
    }
  } catch {
    // ignore
  }
}

// ----------------- Dependency-Injectable Firestore Query Adapter -----------------

export interface FirestoreDocLike {
  id: string;
  exists: () => boolean;
  data: () => DocumentData | undefined;
}

export interface FirestoreQuerySnapLike {
  empty: boolean;
  docs: FirestoreDocLike[];
}

export interface FirestoreQuestionBankDeps {
  dbInstance: Firestore;
  getDocFn: (ref: DocumentReference<DocumentData>) => Promise<FirestoreDocLike>;
  docFn: (
    firestore: Firestore,
    path: string,
    ...segments: string[]
  ) => DocumentReference<DocumentData>;
  getDocsFn: (q: Query<DocumentData>) => Promise<FirestoreQuerySnapLike>;
  buildLearnerPageQuery: (
    dbInstance: Firestore,
    pageSize: number,
    cursor: unknown
  ) => Query<DocumentData>;
  buildBootstrappedAdminPageQuery: (
    dbInstance: Firestore,
    pageSize: number,
    cursor: unknown
  ) => Query<DocumentData>;
}

export function getDefaultFirestoreQuestionBankDeps(): FirestoreQuestionBankDeps {
  return {
    dbInstance: db,
    getDocFn: (ref) => getDoc(ref),
    docFn: (firestore, pathStr, ...segments) => doc(firestore, pathStr, ...segments),
    getDocsFn: (q) => getDocs(q),
    // Adheres strictly to firestore.rules:
    // allow list: if isVerified() && (existing().published == true || isBootstrappedAdmin());
    // Uses single-field index on `published` + cursor snapshot without extra composite index.
    buildLearnerPageQuery: (dbInstance, pageSize, cursor) => {
      const colRef = collection(dbInstance, 'questions');
      return cursor
        ? query(colRef, where('published', '==', true), startAfter(cursor), limit(pageSize))
        : query(colRef, where('published', '==', true), limit(pageSize));
    },
    buildBootstrappedAdminPageQuery: (dbInstance, pageSize, cursor) => {
      const colRef = collection(dbInstance, 'questions');
      return cursor
        ? query(colRef, orderBy(documentId()), startAfter(cursor), limit(pageSize))
        : query(colRef, orderBy(documentId()), limit(pageSize));
    },
  };
}

export interface HydrateFirestoreQuestionBankResult {
  summary: QuestionBankSummaryResponse;
  docsById: Record<string, Question>;
  pagesFetched: number;
  fromSessionCache: boolean;
  scope: FirestoreIndexCacheScope;
}

export async function hydrateFirestoreQuestionBankPaginated(
  params: {
    uid: string;
    emailVerified: boolean;
    includeUnpublishedForBootstrappedAdmin: boolean;
    pageSize?: number;
    maxPages?: number;
    forceRefresh?: boolean;
    requireFullDocs?: boolean;
    ttlMs?: number;
  },
  deps: FirestoreQuestionBankDeps = getDefaultFirestoreQuestionBankDeps()
): Promise<HydrateFirestoreQuestionBankResult> {
  if (!params.uid || !params.emailVerified) {
    throw new FirestoreQuestionBankError(
      'auth_required',
      'Sign in with a verified account to access the Cloud Firestore question bank.',
      false
    );
  }

  const scope: FirestoreIndexCacheScope = params.includeUnpublishedForBootstrappedAdmin
    ? 'admin_all'
    : 'learner_published';

  if (!params.forceRefresh && !params.requireFullDocs) {
    const cachedSummary = readCachedFirestoreIndex(params.uid, scope, params.ttlMs);
    if (cachedSummary) {
      return {
        summary: cachedSummary,
        docsById: {},
        pagesFetched: 0,
        fromSessionCache: true,
        scope,
      };
    }
  }

  const pageSize = Math.min(250, Math.max(25, params.pageSize ?? 250));
  const maxPages = Math.min(25, Math.max(1, params.maxPages ?? 12));
  const docsById: Record<string, Question> = {};
  let cursor: unknown = null;
  let pagesFetched = 0;

  try {
    for (let page = 0; page < maxPages; page++) {
      const q = params.includeUnpublishedForBootstrappedAdmin
        ? deps.buildBootstrappedAdminPageQuery(deps.dbInstance, pageSize, cursor)
        : deps.buildLearnerPageQuery(deps.dbInstance, pageSize, cursor);
      const snap = await deps.getDocsFn(q);
      pagesFetched += 1;
      if (snap.empty || snap.docs.length === 0) break;

      for (const d of snap.docs) {
        const data = d.data() || {};
        docsById[d.id] = parseFirestoreQuestionRecord(d.id, data as Record<string, unknown>);
      }

      if (snap.docs.length < pageSize) break;
      cursor = snap.docs[snap.docs.length - 1];
    }
  } catch (err) {
    throw classifyFirestoreReadError(err);
  }

  const summary = buildQuestionBankSummaryFromItems(Object.values(docsById));
  writeCachedFirestoreIndex(params.uid, scope, summary);

  return {
    summary,
    docsById,
    pagesFetched,
    fromSessionCache: false,
    scope,
  };
}

export async function fetchFirestoreQuestionsByIdsDirect(
  params: {
    ids: string[];
    uid?: string | null;
    emailVerified?: boolean;
    includeDrafts: boolean;
    chunkSize?: number;
  },
  deps: FirestoreQuestionBankDeps = getDefaultFirestoreQuestionBankDeps()
): Promise<{
  questionsById: Record<string, Question>;
  missingIds: string[];
}> {
  if (!params.uid || !params.emailVerified) {
    throw new FirestoreQuestionBankError(
      'auth_required',
      'Sign in with a verified account to read questions from Cloud Firestore.',
      false
    );
  }

  const canonicalIds = Array.from(
    new Set(params.ids.map((raw) => sanitizeFirestoreQuestionId(raw.replace(/__rep\d+$/, ''))).filter(Boolean))
  );
  if (canonicalIds.length === 0) {
    return { questionsById: {}, missingIds: [] };
  }

  const chunkSize = Math.min(25, Math.max(1, params.chunkSize ?? 15));
  const questionsById: Record<string, Question> = {};
  const missingIds: string[] = [];

  try {
    for (let i = 0; i < canonicalIds.length; i += chunkSize) {
      const slice = canonicalIds.slice(i, i + chunkSize);
      const snaps = await Promise.all(
        slice.map(async (id) => {
          const snap = await deps.getDocFn(deps.docFn(deps.dbInstance, 'questions', id));
          return { id, snap };
        })
      );

      for (const { id, snap } of snaps) {
        if (!snap.exists()) {
          missingIds.push(id);
          continue;
        }
        const data = snap.data();
        if (!data) {
          missingIds.push(id);
          continue;
        }
        const parsed = parseFirestoreQuestionRecord(snap.id || id, data as Record<string, unknown>);
        if (
          !params.includeDrafts &&
          !isLearnerVisibleQuestionItem({
            published: parsed.published,
            isRejected: isQuestionRejected(parsed),
            isAiGenerated: parsed.isAiGenerated,
            verificationStatus: parsed.verificationStatus,
          })
        ) {
          missingIds.push(id);
          continue;
        }
        questionsById[parsed.id] = parsed;
      }
    }
  } catch (err) {
    throw classifyFirestoreReadError(err);
  }

  return { questionsById, missingIds };
}

function hashSeedString(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Pure filtering & cursor/offset pagination over hydrated Firestore Question records.
 * Used when QBank source mode is 'firestore' so QuestionBankView & QuestionExpansionDashboard
 * never touch /api/qbank/questions or local disk JSON.
 */
export function queryQuestionsInMemoryPaginated(params: {
  questions: readonly Question[];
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
  allowDraftsForAdmin?: boolean;
  governanceFilter?:
    | 'ALL'
    | 'PENDING_VERIFICATION'
    | 'APPROVED'
    | 'UNRESOLVED_EVIDENCE'
    | 'REJECTED';
}): PaginatedQuestionsResponse {
  const pageSize = Math.min(100, Math.max(1, Math.floor(Number(params.pageSize) || 20)));
  const page = Math.max(1, Math.floor(Number(params.page) || 1));
  const idSet = params.ids && params.ids.length > 0 ? new Set(params.ids) : null;
  const excludeSet =
    params.excludeIds && params.excludeIds.length > 0 ? new Set(params.excludeIds) : null;
  const needle = params.search?.trim().toLowerCase() || '';

  let filtered = params.questions.filter((q) => {
    const rejected = isQuestionRejected(q);
    const eligible = !rejected && isQuestionExamEligible(q);

    if (!params.allowDraftsForAdmin) {
      if (!eligible) return false;
    } else if (params.governanceFilter && params.governanceFilter !== 'ALL') {
      if (params.governanceFilter === 'APPROVED' && !eligible) return false;
      if (params.governanceFilter === 'PENDING_VERIFICATION' && (rejected || eligible)) return false;
      if (params.governanceFilter === 'UNRESOLVED_EVIDENCE' && !hasUnresolvedEvidenceFlag(q)) {
        return false;
      }
      if (params.governanceFilter === 'REJECTED' && !rejected) return false;
    }

    if (idSet && !idSet.has(q.id)) return false;
    if (excludeSet && excludeSet.has(q.id)) return false;

    if (params.topic && params.topic !== 'ALL') {
      if (params.topic === 'DIALYSIS_GROUP') {
        if (q.topic !== 'Haemodialysis' && q.topic !== 'Peritoneal dialysis') return false;
      } else if (q.topic !== params.topic) {
        return false;
      }
    }

    if (params.expansionBucket && params.expansionBucket !== 'ALL') {
      if (resolveExpansionBucketForTopic(q.topic) !== params.expansionBucket) return false;
    }

    if (params.subtopic && params.subtopic !== 'ALL' && q.subtopic !== params.subtopic) {
      return false;
    }

    if (params.difficulty && params.difficulty !== 'ALL' && q.difficulty !== params.difficulty) {
      return false;
    }

    if (needle) {
      const hay = [
        q.id,
        q.topic,
        q.subtopic || '',
        q.stem,
        ...q.options,
        q.explanation?.correctRationale || '',
        q.explanation?.kdigoRecommendation || '',
        q.explanation?.takeHomeMessage || '',
        ...(q.guidelineReferences || []),
        ...(q.clinicalTrialReferences || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(needle)) return false;
    }

    return true;
  });

  if (params.randomOrder) {
    const baseSeed = hashSeedString(params.randomSeed || 'seed');
    filtered = [...filtered].sort((a, b) => {
      const ha = hashSeedString(`${baseSeed}:${a.id}`);
      const hb = hashSeedString(`${baseSeed}:${b.id}`);
      return ha - hb;
    });
  } else {
    filtered = [...filtered].sort((a, b) => {
      const ta = a.generationMetadata?.generatedAtIso || a.lastReviewedDate || '';
      const tb = b.generationMetadata?.generatedAtIso || b.lastReviewedDate || '';
      if (ta !== tb) return tb.localeCompare(ta);
      return a.id.localeCompare(b.id);
    });
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;

  const slice = filtered.slice(start, start + pageSize);
  const availableSubtopics = Array.from(
    new Set(filtered.map((q) => q.subtopic).filter((s): s is string => Boolean(s && s.trim())))
  ).sort();

  return {
    questions: slice,
    totalMatched: total,
    page: safePage,
    pageSize,
    totalPages,
    availableSubtopics,
  };
}
