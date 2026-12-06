import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { DocumentData, DocumentReference, Firestore, Query, Transaction } from 'firebase/firestore';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import { PATHOLOGY_QUESTIONS } from '../src/data/pathologyQuestions';
import {
  buildQuestionBankSummaryFromItems,
  classifyFirestoreReadError,
  fetchFirestoreQuestionsByIdsDirect,
  FirestoreQuestionBankError,
  hydrateFirestoreQuestionBankPaginated,
  invalidateFirestoreQuestionCache,
  parseFirestoreQuestionRecord,
  queryQuestionsInMemoryPaginated,
  readCachedFirestoreIndex,
  type FirestoreQuestionBankDeps,
} from '../src/utils/firestoreQuestionBank';
import {
  isFirestoreAuthoritativeMode,
  isSafeLearnerVisibilityUnderMode,
  resolveQBankSourceMode,
} from '../src/utils/qbankCutoverConfig';
import { enforceAiDraftGovernance } from '../src/utils/questionQualityControl';
import {
  isLearnerVisibleQuestionItem,
  mergeAndDeduplicateQuestionIndex,
  mergeAndDeduplicateQuestions,
} from '../src/utils/questionBankMerge';
import { isQuestionStructurallyValidForExam } from '../src/utils/examEngine';
import {
  loadExpansionCheckpointFromFirestore,
  saveExpansionCheckpointToFirestore,
  type MigrationFirestoreDeps,
} from '../src/utils/questionMigrationPersistence';
import type { ExpansionDashboardStatus, Question } from '../src/types/nephrology';

function installMockSessionStorage(): Map<string, string> {
  const storage = new Map<string, string>();
  const mockStorage = {
    get length() {
      return storage.size;
    },
    clear() {
      storage.clear();
    },
    getItem(key: string) {
      return storage.has(key) ? storage.get(key)! : null;
    },
    key(index: number) {
      return Array.from(storage.keys())[index] ?? null;
    },
    removeItem(key: string) {
      storage.delete(key);
    },
    setItem(key: string, value: string) {
      storage.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, 'window', {
    value: { sessionStorage: mockStorage },
    configurable: true,
    writable: true,
  });
  return storage;
}

function readCuratedJson(): Question[] {
  const curatedPath = path.resolve(process.cwd(), 'server/data/curated-eseneph-bank.json');
  const raw = JSON.parse(fs.readFileSync(curatedPath, 'utf8')) as Array<
    Question | { question: Question }
  >;
  return raw.map((item): Question =>
    'question' in item && item.question ? item.question : (item as Question)
  );
}

function makeMockDeps(
  docs: Array<{ id: string; data: Question }>,
  options?: { errorOnRead?: unknown }
): { deps: FirestoreQuestionBankDeps; getGetDocsCalls: () => number; getGetDocCalls: () => number } {
  let getDocsCalls = 0;
  let getDocCalls = 0;
  const byId = new Map(docs.map((d) => [d.id, d.data]));

  const deps: FirestoreQuestionBankDeps = {
    dbInstance: {} as Firestore,
    docFn: (_db, collPath, id) =>
      ({ path: `${collPath}/${id}`, id }) as unknown as DocumentReference<DocumentData>,
    getDocFn: async (ref) => {
      getDocCalls += 1;
      if (options?.errorOnRead) {
        throw options.errorOnRead;
      }
      const found = byId.get(ref.id);
      return {
        exists: () => Boolean(found),
        id: ref.id,
        data: () => (found ? ({ ...found } as unknown as DocumentData) : undefined),
      };
    },
    getDocsFn: async (qObj) => {
      getDocsCalls += 1;
      if (options?.errorOnRead) {
        throw options.errorOnRead;
      }
      const { pageSize, cursorIndex, publishedOnly } = qObj as unknown as {
        pageSize: number;
        cursorIndex: number;
        publishedOnly: boolean;
      };
      const eligible = docs.filter((d) => (!publishedOnly ? true : d.data.published !== false));
      const slice = eligible.slice(cursorIndex, cursorIndex + pageSize);
      return {
        empty: slice.length === 0,
        docs: slice.map((item, offset) => ({
          exists: () => true,
          id: item.id,
          data: () => ({ ...item.data }) as unknown as DocumentData,
          __cursorIndex: cursorIndex + offset + 1,
        })),
      };
    },
    buildLearnerPageQuery: (_db, pageSize, cursorDoc) =>
      ({
        pageSize,
        cursorIndex: (cursorDoc as { __cursorIndex?: number } | null)?.__cursorIndex ?? 0,
        publishedOnly: true,
      }) as unknown as Query<DocumentData>,
    buildBootstrappedAdminPageQuery: (_db, pageSize, cursorDoc) =>
      ({
        pageSize,
        cursorIndex: (cursorDoc as { __cursorIndex?: number } | null)?.__cursorIndex ?? 0,
        publishedOnly: false,
      }) as unknown as Query<DocumentData>,
  };

  return {
    deps,
    getGetDocsCalls: () => getDocsCalls,
    getGetDocCalls: () => getDocCalls,
  };
}

function makeMockMigrationDeps(): MigrationFirestoreDeps {
  const store = new Map<string, Record<string, unknown>>();
  return {
    dbInstance: {} as Firestore,
    docFn: (_db, collPath, id) =>
      ({ path: `${collPath}/${id}`, id }) as unknown as DocumentReference<DocumentData>,
    runTransactionFn: async (_db, fn) => {
      const staged: Array<{ path: string; data: Record<string, unknown> }> = [];
      const tx = {
        get: async (ref: DocumentReference<DocumentData>) => {
          const data = store.get(ref.path);
          return {
            exists: () => Boolean(data),
            id: ref.id,
            data: () => (data ? { ...data } : undefined),
          };
        },
        set: (ref: DocumentReference<DocumentData>, data: Record<string, unknown>) => {
          staged.push({ path: ref.path, data: { ...data } });
        },
        update: (ref: DocumentReference<DocumentData>, partial: Record<string, unknown>) => {
          const prev = store.get(ref.path) || {};
          staged.push({ path: ref.path, data: { ...prev, ...partial } });
        },
      } as unknown as Transaction;
      const out = await fn(tx);
      for (const s of staged) store.set(s.path, s.data);
      return out;
    },
    getDocFromServerFn: async (ref) => {
      const data = store.get(ref.path);
      return {
        exists: () => Boolean(data),
        id: ref.id,
        data: () => (data ? { ...data } : undefined),
      };
    },
    serverTimestampFn: () => Date.now(),
  };
}

async function run() {
  installMockSessionStorage();

  // 1. Baseline & Pathology integrity (no mutation)
  const curated = readCuratedJson();
  assert.equal(curated.length, 972, 'Curated archival JSON holds 972 ESENeph items.');
  assert.equal(INITIAL_QUESTIONS.length, 30, 'Baseline TS holds 30 ESENeph baseline items.');
  assert.equal(PATHOLOGY_QUESTIONS.length, 15, 'Separate Renal Pathology module holds 15 items.');

  const allSourceIds = new Set([...curated.map((q) => q.id), ...INITIAL_QUESTIONS.map((q) => q.id)]);
  assert.equal(allSourceIds.size, 1002, 'Total unique migrated ESENeph IDs must equal 1,002.');

  // 2. Reversible cutover config checks
  assert.equal(resolveQBankSourceMode(undefined), 'firestore');
  assert.equal(resolveQBankSourceMode('FIRESTORE'), 'firestore');
  assert.equal(resolveQBankSourceMode('unexpected_value'), 'firestore');
  assert.equal(resolveQBankSourceMode('legacy'), 'legacy');
  assert.equal(isFirestoreAuthoritativeMode('firestore'), true);
  assert.equal(isFirestoreAuthoritativeMode('legacy'), false);
  assert.equal(isSafeLearnerVisibilityUnderMode('firestore', { published: true, isRejected: false, verificationStatus: 'Verified & Approved' }), true);
  assert.equal(isSafeLearnerVisibilityUnderMode('legacy', { published: false, isRejected: false, verificationStatus: 'Pending Medical Verification' }), false);

  // 3. Authoritative Firestore precedence & anti-split-brain merge
  const sampleStatic = INITIAL_QUESTIONS[0];
  const editedFirestoreVersion: Question = {
    ...sampleStatic,
    stem: '[FIRESTORE EDITED] Updated clinical vignette from specialist review.',
    correctIndex: ((sampleStatic.correctIndex + 1) % 5) as 0 | 1 | 2 | 3 | 4,
    published: true,
    verificationStatus: 'Verified & Approved',
    reviewedBy: 'specialist@example.org',
  };
  const rejectedStaticOverride: Question = {
    ...curated[0],
    published: false,
    verificationStatus: 'Requires Guideline Review',
    reviewNotes: '[REJECTED] Withdrawn from learner bank pending KDIGO update.',
  };

  const mergedAuthoritative = mergeAndDeduplicateQuestions({
    initialQuestions: INITIAL_QUESTIONS,
    pathologyQuestions: PATHOLOGY_QUESTIONS,
    serverBankQuestions: { [curated[0].id]: curated[0] }, // stale server disk copy (published: true)
    customQuestions: {
      [editedFirestoreVersion.id]: editedFirestoreVersion,
      [rejectedStaticOverride.id]: rejectedStaticOverride,
    },
    firestoreAuthoritative: true,
    deletedQuestionIds: new Set(['deleted_q_id']),
  });

  // In authoritative mode, only Firestore + separate Pathology questions exist — stale static/server copies NEVER appear
  assert.equal(mergedAuthoritative.some((q) => q.id === INITIAL_QUESTIONS[1].id), false);
  const foundEdited = mergedAuthoritative.find((q) => q.id === editedFirestoreVersion.id);
  assert.equal(foundEdited?.stem, editedFirestoreVersion.stem);
  assert.equal(foundEdited?.correctIndex, editedFirestoreVersion.correctIndex);

  // Learner index under authoritative mode MUST hide rejected/unpublished Firestore doc even if server disk copy had published: true
  const mergedIndex = mergeAndDeduplicateQuestionIndex({
    summaryIndex: [
      {
        id: curated[0].id,
        topic: curated[0].topic,
        expansionBucket: 'glomerular_diseases',
        subtopic: curated[0].subtopic || '',
        difficulty: curated[0].difficulty,
        published: true,
        isAiGenerated: false,
        isRejected: false,
        hasUnresolvedEvidence: false,
        duplicateWarning: false,
        verificationStatus: 'Verified & Approved',
        createdAtIso: new Date().toISOString(),
        updatedAtIso: new Date().toISOString(),
      },
    ],
    serverBankQuestions: {},
    customQuestions: {
      [editedFirestoreVersion.id]: editedFirestoreVersion,
      [rejectedStaticOverride.id]: rejectedStaticOverride,
    },
    initialQuestions: INITIAL_QUESTIONS,
    pathologyQuestions: PATHOLOGY_QUESTIONS,
    firestoreAuthoritative: true,
  });
  const learnerIndex = mergedIndex.filter((item) => isLearnerVisibleQuestionItem(item));
  assert.equal(learnerIndex.some((i) => i.id === rejectedStaticOverride.id), false);
  assert.equal(learnerIndex.some((i) => i.id === editedFirestoreVersion.id), true);
  const pathIdSet = new Set(PATHOLOGY_QUESTIONS.map((p) => p.id));
  assert.equal(mergedAuthoritative.filter((q) => pathIdSet.has(q.id)).length, 15);
  assert.equal(mergedIndex.filter((i) => pathIdSet.has(i.id)).length, 15);

  // 4. Deletion + Cache Invalidation checks
  const afterDelete = mergeAndDeduplicateQuestions({
    initialQuestions: INITIAL_QUESTIONS,
    pathologyQuestions: PATHOLOGY_QUESTIONS,
    serverBankQuestions: {},
    customQuestions: { [editedFirestoreVersion.id]: editedFirestoreVersion },
    firestoreAuthoritative: true,
    deletedQuestionIds: new Set([editedFirestoreVersion.id]),
  });
  assert.equal(afterDelete.some((q) => q.id === editedFirestoreVersion.id), false);

  // 5. Bounded pagination + session cache + error handling (no silent fallback)
  const mockDocs = curated.slice(0, 510).map((q) => ({
    id: q.id,
    data: { ...q, published: true, verificationStatus: 'Verified & Approved' as const },
  }));
  const { deps, getGetDocsCalls } = makeMockDeps(mockDocs);

  const firstHydrate = await hydrateFirestoreQuestionBankPaginated(
    {
      uid: 'uid_tester_1',
      emailVerified: true,
      includeUnpublishedForBootstrappedAdmin: false,
      pageSize: 200,
    },
    deps
  );
  assert.equal(firstHydrate.fromSessionCache, false);
  assert.equal(firstHydrate.pagesFetched, 3); // 200 + 200 + 110
  assert.equal(Object.keys(firstHydrate.docsById).length, 510);
  assert.ok(readCachedFirestoreIndex('uid_tester_1', 'learner_published'));

  const secondHydrate = await hydrateFirestoreQuestionBankPaginated(
    {
      uid: 'uid_tester_1',
      emailVerified: true,
      includeUnpublishedForBootstrappedAdmin: false,
      pageSize: 200,
    },
    deps
  );
  assert.equal(secondHydrate.fromSessionCache, true);
  assert.equal(secondHydrate.pagesFetched, 0);
  assert.equal(getGetDocsCalls(), 3);

  invalidateFirestoreQuestionCache('uid_tester_1');
  assert.equal(readCachedFirestoreIndex('uid_tester_1', 'learner_published'), null);

  // Error classification + strict non-fallback throw checks
  for (const [code, expectedKind] of [
    ['permission-denied', 'permission_denied'],
    ['resource-exhausted', 'quota_exceeded'],
    ['unavailable', 'network'],
  ] as const) {
    const errDeps = makeMockDeps([], { errorOnRead: { code, message: `Simulated ${code}` } }).deps;
    await assert.rejects(
      () =>
        hydrateFirestoreQuestionBankPaginated(
          {
            uid: 'uid_err',
            emailVerified: true,
            includeUnpublishedForBootstrappedAdmin: false,
            forceRefresh: true,
          },
          errDeps
        ),
      (err: unknown) =>
        err instanceof FirestoreQuestionBankError &&
        err.kind === expectedKind &&
        err.message.length > 10
    );
    await assert.rejects(
      () =>
        fetchFirestoreQuestionsByIdsDirect(
          { ids: [curated[0].id], uid: 'uid_err', emailVerified: true, includeDrafts: false },
          errDeps
        ),
      (err: unknown) =>
        err instanceof FirestoreQuestionBankError && err.kind === expectedKind
    );
  }
  assert.equal(classifyFirestoreReadError({ code: 'resource-exhausted' }).kind, 'quota_exceeded');

  // Direct ID fetch hides unpublished drafts from learners, exposes them only for admins
  const draftItem: Question = {
    ...curated[10],
    id: 'ai_draft_hidden_1',
    published: false,
    isAiGenerated: true,
    verificationStatus: 'Pending Medical Verification',
  };
  const draftDeps = makeMockDeps([
    { id: curated[1].id, data: { ...curated[1], published: true } },
    { id: draftItem.id, data: draftItem },
  ]).deps;

  const learnerDirect = await fetchFirestoreQuestionsByIdsDirect(
    { ids: [curated[1].id, draftItem.id], uid: 'u1', emailVerified: true, includeDrafts: false },
    draftDeps
  );
  assert.ok(learnerDirect.questionsById[curated[1].id]);
  assert.equal(learnerDirect.questionsById[draftItem.id], undefined);
  assert.ok(learnerDirect.missingIds.includes(draftItem.id));

  const adminDirect = await fetchFirestoreQuestionsByIdsDirect(
    { ids: [curated[1].id, draftItem.id], uid: 'admin1', emailVerified: true, includeDrafts: true },
    draftDeps
  );
  assert.ok(adminDirect.questionsById[draftItem.id]);

  // 6. Structural Exam Validation & In-memory pagination
  assert.equal(isQuestionStructurallyValidForExam(curated[0]), true);
  assert.equal(isQuestionStructurallyValidForExam({ ...curated[0], published: false }), false);
  assert.equal(isQuestionStructurallyValidForExam({ ...curated[0], correctIndex: 9 as unknown as 0 }), false);

  const parsedDoc = parseFirestoreQuestionRecord(curated[0].id, curated[0] as unknown as Record<string, unknown>);
  assert.equal(parsedDoc.id, curated[0].id);

  const paginatedPending = queryQuestionsInMemoryPaginated({
    questions: [curated[0], draftItem],
    allowDraftsForAdmin: true,
    governanceFilter: 'PENDING_VERIFICATION',
    page: 1,
    pageSize: 15,
  });
  assert.equal(paginatedPending.totalMatched, 1);
  assert.equal(paginatedPending.questions[0].id, draftItem.id);

  // 7. Stateless AI draft governance & durable Firestore checkpoint round-trip
  const enforced = enforceAiDraftGovernance(
    { ...curated[2], published: true, verificationStatus: 'Verified & Approved', reviewedBy: 'AI' },
    {
      passed: true,
      passedCount: 6,
      totalChecks: 6,
      warnings: [],
      errors: [],
      duplicateScore: 0,
      verifiedCitations: [],
      checks: [],
    },
    { email: 'admin@example.org', uid: 'admin_1' }
  );
  assert.equal(enforced.published, false);
  assert.equal(enforced.isAiGenerated, true);
  assert.equal(enforced.reviewedBy, undefined);
  assert.equal(enforced.verificationStatus, 'AI-Generated Draft');

  const mockMigDeps = makeMockMigrationDeps();
  const sampleStatus: ExpansionDashboardStatus = {
    runnerStatus: 'paused',
    batchesCompletedInCurrentRun: 1,
    maxBatchesPerRun: 2,
    totalBatchesCompleted: 3,
    totalBatchesFailed: 0,
    lastCompletedBatch: null,
    lastCheckpointIso: null,
    activeErrorMessage: null,
    recentBatches: [],
    failedBatches: [],
    summary: buildQuestionBankSummaryFromItems([curated[0], draftItem]),
  };
  const cpSave = await saveExpansionCheckpointToFirestore(
    {
      status: sampleStatus,
      subtopicCursorByBucket: { ckd_staging_progression: 4 },
      reviewer: { uid: 'admin_1', email: 'admin@example.org', emailVerified: true, isAdminAuthorized: true },
    },
    mockMigDeps
  );
  assert.equal(cpSave.saved, true);
  const cpLoaded = await loadExpansionCheckpointFromFirestore(undefined, mockMigDeps);
  assert.equal(cpLoaded?.runnerStatus, 'paused');
  assert.equal((cpLoaded?.subtopicCursorByBucket as Record<string, number>)?.ckd_staging_progression, 4);

  console.log('PHASE 2H VERIFICATION PASSED (ALL 7 TEST SUITES)');
}

run().catch((err) => {
  console.error('PHASE 2H VERIFICATION FAILED:', err);
  process.exit(1);
});
