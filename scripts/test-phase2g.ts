import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import type { DocumentData, DocumentReference, Firestore, Transaction } from 'firebase/firestore';
import { INITIAL_QUESTIONS } from '../src/data/questions';
import { PATHOLOGY_QUESTIONS } from '../src/data/pathologyQuestions';
import {
  isLearnerVisibleQuestionItem,
  mergeAndDeduplicateQuestionIndex,
  mergeAndDeduplicateQuestions,
} from '../src/utils/questionBankMerge';
import {
  ALLOWED_QUESTION_DOC_KEYS,
  commitSpecialistQuestionDecisionToFirestore,
  ConcurrentQuestionEditError,
  SpecialistApprovalRuleError,
  SpecialistDurabilityVerificationError,
  type AuthenticatedReviewerIdentity,
  type SpecialistPersistenceDeps,
} from '../src/utils/specialistApprovalPersistence';
import {
  buildMigrationDryRunReport,
  executeControlledMigrationBatch,
  reconcileMigrationRun,
  type MigrationFirestoreDeps,
  type SourceQuestionCandidate,
} from '../src/utils/questionMigrationPersistence';
import { isQuestionRejected, type Question } from '../src/types/nephrology';

function readCuratedJson(): Question[] {
  const curatedPath = path.resolve(process.cwd(), 'server/data/curated-eseneph-bank.json');
  const raw = JSON.parse(fs.readFileSync(curatedPath, 'utf8')) as Array<
    Question | { question: Question }
  >;
  return raw.map((item): Question =>
    'question' in item && item.question ? item.question : (item as Question)
  );
}

class InMemoryMockFirestore {
  readonly store = new Map<string, Record<string, unknown>>();
  failOnWriteDocId: string | null = null;
  tamperOnReadBackId: string | null = null;
  setCallCounts = new Map<string, number>();

  docRef(collectionPath: string, id: string): DocumentReference<DocumentData> {
    return { path: `${collectionPath}/${id}`, id } as unknown as DocumentReference<DocumentData>;
  }

  private resolveValue(v: unknown): unknown {
    if (v && typeof v === 'object' && '__serverTimestamp' in (v as Record<string, unknown>)) {
      return {
        toMillis: () => Date.now(),
      };
    }
    return v;
  }

  private normalizeDoc(data: Record<string, unknown>): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data)) {
      out[k] = this.resolveValue(v);
    }
    return out;
  }

  async runTransaction<T>(fn: (tx: Transaction) => Promise<T>): Promise<T> {
    const stagedWrites: Array<{ path: string; id: string; data: Record<string, unknown> }> = [];
    const mockTx = {
      get: async (ref: DocumentReference<DocumentData>) => {
        const snapData = this.store.get(ref.path);
        return {
          exists: () => Boolean(snapData),
          id: ref.id,
          data: () => (snapData ? { ...snapData } : undefined),
        };
      },
      set: (ref: DocumentReference<DocumentData>, data: Record<string, unknown>) => {
        if (this.failOnWriteDocId && ref.id === this.failOnWriteDocId) {
          throw new Error(`Simulated transient network error writing ${ref.id}`);
        }
        stagedWrites.push({ path: ref.path, id: ref.id, data: this.normalizeDoc(data) });
      },
      update: (ref: DocumentReference<DocumentData>, partial: Record<string, unknown>) => {
        const existing = this.store.get(ref.path) || {};
        stagedWrites.push({
          path: ref.path,
          id: ref.id,
          data: { ...existing, ...this.normalizeDoc(partial) },
        });
      },
    } as unknown as Transaction;

    const result = await fn(mockTx);
    for (const w of stagedWrites) {
      this.setCallCounts.set(w.path, (this.setCallCounts.get(w.path) || 0) + 1);
      this.store.set(w.path, w.data);
    }
    return result;
  }

  async getDocFromServer(ref: DocumentReference<DocumentData>) {
    const d = this.store.get(ref.path);
    if (this.tamperOnReadBackId && ref.id === this.tamperOnReadBackId && d) {
      return {
        exists: () => true,
        id: ref.id,
        data: () => ({ ...d, published: !d.published }),
      };
    }
    return {
      exists: () => Boolean(d),
      id: ref.id,
      data: () => (d ? { ...d } : undefined),
    };
  }

  makeSpecialistDeps(): SpecialistPersistenceDeps {
    return {
      dbInstance: {} as Firestore,
      docFn: (_fs, p, ...segs) => this.docRef(p, segs[0] || ''),
      runTransactionFn: (_fs, fn) => this.runTransaction(fn),
      getDocFromServerFn: (ref) => this.getDocFromServer(ref),
      serverTimestampFn: () => ({ __serverTimestamp: true }),
    };
  }

  makeMigrationDeps(): MigrationFirestoreDeps {
    return {
      dbInstance: {} as Firestore,
      docFn: (_fs, p, ...segs) => this.docRef(p, segs[0] || ''),
      runTransactionFn: (_fs, fn) => this.runTransaction(fn),
      getDocFromServerFn: (ref) => this.getDocFromServer(ref),
      serverTimestampFn: () => ({ __serverTimestamp: true }),
    };
  }
}

function validateFirestoreCustomQuestionRuleCompatibility(
  id: string,
  payload: Record<string, unknown>
): string[] {
  const errors: string[] = [];
  const docWithServerFields = {
    ...payload,
    createdAt: { toMillis: () => 1 },
    updatedAt: { toMillis: () => 1 },
  };
  const keys = Object.keys(docWithServerFields);

  for (const k of ['id', 'topic', 'difficulty', 'stem', 'options', 'correctIndex', 'explanation', 'published', 'createdBy', 'createdAt', 'updatedAt']) {
    if (!keys.includes(k)) errors.push(`Missing required key "${k}"`);
  }
  for (const k of keys) {
    if (!ALLOWED_QUESTION_DOC_KEYS.has(k)) {
      errors.push(`Unexpected key "${k}" not in firestore.rules hasOnly allowlist`);
    }
  }
  if (payload.id !== id || id.length > 128) errors.push('id == expectedId constraint failed');
  const stem = String(payload.stem || '');
  if (stem.length < 10 || stem.length > 4000) errors.push(`stem length invalid (${stem.length})`);
  const opts = payload.options as string[];
  if (!Array.isArray(opts) || opts.length !== 5 || opts.some((o) => !o || o.length > 600)) {
    errors.push('options constraint failed');
  }
  const cIdx = Number(payload.correctIndex);
  if (!Number.isFinite(cIdx) || cIdx < 0 || cIdx > 4) errors.push('correctIndex constraint failed');
  const exp = payload.explanation as Record<string, unknown>;
  if (!exp || typeof exp !== 'object' || Object.keys(exp).length > 20) {
    errors.push('explanation map constraint failed');
  }
  if (Array.isArray(payload.approvalHistory) && payload.approvalHistory.length > 25) {
    errors.push('approvalHistory > 25');
  }
  const pub = payload.published;
  if (typeof pub !== 'boolean') errors.push('published is not bool');
  if (pub === true) {
    const rev = String(payload.reviewedBy || '');
    if (payload.verificationStatus !== 'Verified & Approved' || rev.length < 3 || rev.length > 150) {
      errors.push('published == true without Verified & Approved + valid reviewedBy');
    }
  }
  const byteSize = Buffer.byteLength(JSON.stringify(payload), 'utf8');
  if (byteSize > 900_000) errors.push(`Payload exceeds 900KB limit (${byteSize} bytes)`);
  return errors;
}

async function runTests(): Promise<void> {
  const adminReviewer: AuthenticatedReviewerIdentity = {
    uid: 'uid_specialist_01',
    email: 'specialist@esneph.org',
    emailVerified: true,
    isAdminAuthorized: true,
  };

  console.log('1. Testing Mock Migration Dry Run & Rules Compatibility across all 1,017 source items...');
  const curatedQuestions = readCuratedJson();
  assert.equal(INITIAL_QUESTIONS.length, 30, 'Baseline questions must remain 30');
  assert.equal(curatedQuestions.length, 972, 'Curated JSON bank must remain 972');
  assert.equal(PATHOLOGY_QUESTIONS.length, 15, 'Pathology questions must remain 15');

  const allCandidates: SourceQuestionCandidate[] = [
    ...INITIAL_QUESTIONS.map((q) => ({ question: q, origin: 'baseline_ts' as const })),
    ...curatedQuestions.map((q) => ({ question: q, origin: 'curated_eseneph_json' as const })),
    ...PATHOLOGY_QUESTIONS.map((pq) => ({
      question: pq as unknown as Question,
      origin: 'pathology_ts' as const,
    })),
  ];

  const dryRunAll = buildMigrationDryRunReport({
    sourceScope: 'all_eligible',
    candidates: allCandidates,
    existingFirestoreById: {},
    migratorUid: adminReviewer.uid,
  });

  assert.equal(dryRunAll.totalScanned, 1017);
  assert.equal(dryRunAll.eligibleToWriteCount, 1002);
  assert.equal(dryRunAll.excludedIncompatibleCount, 15);
  assert.equal(dryRunAll.pendingNormalizedUnpublishedCount, 2);
  assert.equal(dryRunAll.validationErrorCount, 0);

  // Confirm all 15 pathology items were excluded without mutating source objects
  for (const ex of dryRunAll.excludedIncompatible) {
    assert.equal(ex.origin, 'pathology_ts');
    assert.ok(ex.unsupportedFields.length > 0);
  }
  assert.ok(
    Object.keys(PATHOLOGY_QUESTIONS[0]).includes('stainingTechnique') &&
      Object.keys(PATHOLOGY_QUESTIONS[0]).includes('pathologyDisease'),
    'Source pathology question extended fields preserved intact'
  );

  // Validate ALL 1,002 prepared Firestore writes against firestore.rules schema rules
  for (const prepared of dryRunAll.eligibleWrites) {
    const issues = validateFirestoreCustomQuestionRuleCompatibility(prepared.id, prepared.payload);
    assert.equal(
      issues.length,
      0,
      `Firestore rule compatibility failed for ${prepared.id}: ${issues.join('; ')}`
    );
  }
  console.log('   PASS: 1,002 compatible payloads valid for firestore.rules; 2 pending normalized unpublished; 15 pathology safely excluded.');

  console.log('2. Testing Duplicate-ID Conflict Preservation...');
  const conflictId = dryRunAll.eligibleWrites[0].id;
  const mockFsConflict = new InMemoryMockFirestore();
  mockFsConflict.store.set(`questions/${conflictId}`, {
    id: conflictId,
    stem: 'EXISTING SPECIALIST EDITED STEM IN FIRESTORE THAT MUST NEVER BE OVERWRITTEN',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'bangled1995@gmail.com',
  });

  // 2a. Dry run detects conflict
  const dryRunWithConflict = buildMigrationDryRunReport({
    sourceScope: 'curated_and_baseline',
    candidates: allCandidates.slice(0, 15),
    existingFirestoreById: {
      [conflictId]: {
        id: conflictId,
        verificationStatus: 'Verified & Approved',
        published: true,
        reviewedBy: 'bangled1995@gmail.com',
      },
    },
    migratorUid: adminReviewer.uid,
  });
  assert.equal(dryRunWithConflict.conflictSkippedCount, 1);
  assert.equal(dryRunWithConflict.expectedFirestoreWrites, 14);

  // 2b. Even if dry-run wasn't pre-filtered, create-if-absent transaction skips existing Firestore doc
  const subsetDryRun = buildMigrationDryRunReport({
    sourceScope: 'selected_batch',
    candidates: allCandidates.slice(0, 5),
    existingFirestoreById: {},
    migratorUid: adminReviewer.uid,
  });
  const conflictBatchRes = await executeControlledMigrationBatch(
    {
      dryRunReport: subsetDryRun,
      batchSize: 5,
      confirmedByAdmin: true,
      dryRunDigestConfirmation: subsetDryRun.dryRunDigest,
      reviewer: adminReviewer,
    },
    mockFsConflict.makeMigrationDeps()
  );
  assert.ok(conflictBatchRes.batchConflictIds.includes(conflictId));
  assert.equal(
    mockFsConflict.store.get(`questions/${conflictId}`)?.stem,
    'EXISTING SPECIALIST EDITED STEM IN FIRESTORE THAT MUST NEVER BE OVERWRITTEN'
  );
  assert.equal(conflictBatchRes.batchWrittenIds.length, 4);
  console.log('   PASS: Existing Firestore doc preserved intact and recorded in skippedConflictIds.');

  console.log('3. Testing Interrupted Batch Migration, Checkpoint Durability & Resume + Reconciliation...');
  const resumeSubsetDryRun = buildMigrationDryRunReport({
    sourceScope: 'selected_batch',
    candidates: allCandidates.slice(0, 25),
    existingFirestoreById: {},
    migratorUid: adminReviewer.uid,
  });
  const mockFsResume = new InMemoryMockFirestore();

  // Batch 1: 10 docs succeed
  const b1 = await executeControlledMigrationBatch(
    {
      dryRunReport: resumeSubsetDryRun,
      batchSize: 10,
      confirmedByAdmin: true,
      dryRunDigestConfirmation: resumeSubsetDryRun.dryRunDigest,
      reviewer: adminReviewer,
    },
    mockFsResume.makeMigrationDeps()
  );
  assert.equal(b1.batchWrittenIds.length, 10);
  assert.equal(b1.remainingCount, 15);
  assert.equal(b1.stoppedOnError, null);

  // Batch 2: fail on 13th doc (3rd doc in batch 2)
  const thirteenthId = resumeSubsetDryRun.eligibleWrites[12].id;
  mockFsResume.failOnWriteDocId = thirteenthId;
  const b2 = await executeControlledMigrationBatch(
    {
      dryRunReport: resumeSubsetDryRun,
      existingManifest: b1.manifest,
      batchSize: 10,
      confirmedByAdmin: true,
      dryRunDigestConfirmation: resumeSubsetDryRun.dryRunDigest,
      reviewer: adminReviewer,
    },
    mockFsResume.makeMigrationDeps()
  );
  assert.equal(b2.manifest.status, 'paused_on_error');
  assert.ok(b2.stoppedOnError?.includes(thirteenthId));
  assert.equal(b2.batchWrittenIds.length, 2);
  assert.equal(b2.manifest.writtenIds.length, 12);

  // Resume Batch 3 with failure cleared -> remaining 13 docs
  mockFsResume.failOnWriteDocId = null;
  const b3 = await executeControlledMigrationBatch(
    {
      dryRunReport: resumeSubsetDryRun,
      existingManifest: b2.manifest,
      batchSize: 20,
      confirmedByAdmin: true,
      dryRunDigestConfirmation: resumeSubsetDryRun.dryRunDigest,
      reviewer: adminReviewer,
    },
    mockFsResume.makeMigrationDeps()
  );
  assert.equal(b3.batchWrittenIds.length, 13);
  assert.equal(b3.remainingCount, 0);
  assert.equal(b3.manifest.writtenIds.length, 25);
  assert.equal(b3.manifest.status, 'completed');

  // Reconcile -> 25/25 verified on server with 0 duplicates
  const reconciled = await reconcileMigrationRun(
    {
      manifest: { ...b3.manifest, failedIds: [] },
      dryRunReport: resumeSubsetDryRun,
      reviewer: adminReviewer,
    },
    mockFsResume.makeMigrationDeps()
  );
  assert.equal(reconciled.status, 'reconciled');
  assert.equal(reconciled.reconciledSummary?.passed, true);
  assert.equal(reconciled.reconciledSummary?.verifiedPresentOnServerCount, 25);
  for (const w of resumeSubsetDryRun.eligibleWrites) {
    assert.equal(mockFsResume.setCallCounts.get(`questions/${w.id}`), 1, `Zero duplicate writes for ${w.id}`);
  }
  console.log('   PASS: Interrupted migration resumed cleanly without duplicates and reconciled 25/25.');

  console.log('4. Testing Transactional Specialist Approval, Auth Attribution & Concurrency Checks...');
  const mockFsReview = new InMemoryMockFirestore();
  const draftQ: Question = {
    ...INITIAL_QUESTIONS[0],
    id: 'q_ai_review_test_01',
    isAiGenerated: true,
    verificationStatus: 'Pending Medical Verification',
    published: false,
    reviewedBy: 'spoofed_fake_reviewer@evil.test',
    approvalHistory: [
      {
        action: 'Generated',
        actorEmail: 'generator@esneph.org',
        actorUid: 'uid_gen',
        timestampIso: '2026-11-22T01:00:00.000Z',
        evidenceVersion: '2026-11-22',
        notes: 'Initial AI draft created.',
      },
    ],
  };

  // 4a. Non-admin or unverified session rejected
  await assert.rejects(
    () =>
      commitSpecialistQuestionDecisionToFirestore(
        {
          question: draftQ,
          decision: 'approve',
          reviewer: { ...adminReviewer, isAdminAuthorized: false },
        },
        mockFsReview.makeSpecialistDeps()
      ),
    SpecialistApprovalRuleError
  );

  // 4b. save_edits MUST reject attempts to mark an item published:true without decision="approve"
  await assert.rejects(
    () =>
      commitSpecialistQuestionDecisionToFirestore(
        {
          question: { ...draftQ, published: true, verificationStatus: 'Verified & Approved' },
          decision: 'save_edits',
          notes: 'Illegal publish via save_edits',
          reviewer: adminReviewer,
        },
        mockFsReview.makeSpecialistDeps()
      ),
    SpecialistApprovalRuleError
  );

  // Valid save_edits keeps question unpublished
  const editedDraftRes = await commitSpecialistQuestionDecisionToFirestore(
    {
      question: { ...draftQ, published: false },
      decision: 'save_edits',
      notes: 'Minor grammar fix only',
      reviewer: adminReviewer,
    },
    mockFsReview.makeSpecialistDeps()
  );
  assert.equal(editedDraftRes.savedQuestion.published, false);
  assert.equal(editedDraftRes.savedQuestion.verificationStatus, 'Pending Medical Verification');

  // 4c. Approve & Publish stamps authenticated reviewer (ignores spoofed reviewedBy) & preserves history
  const approveRes = await commitSpecialistQuestionDecisionToFirestore(
    {
      question: editedDraftRes.savedQuestion,
      decision: 'approve',
      notes: 'Clinical accuracy confirmed against KDIGO 2024.',
      expectedApprovalHistoryLength: editedDraftRes.savedQuestion.approvalHistory?.length,
      reviewer: adminReviewer,
    },
    mockFsReview.makeSpecialistDeps()
  );
  assert.equal(approveRes.savedQuestion.published, true);
  assert.equal(approveRes.savedQuestion.verificationStatus, 'Verified & Approved');
  assert.equal(approveRes.savedQuestion.reviewedBy, 'specialist@esneph.org');
  assert.equal(approveRes.stampedReviewerEmail, 'specialist@esneph.org');
  assert.equal(approveRes.savedQuestion.approvalHistory?.length, 3);
  assert.equal(approveRes.savedQuestion.approvalHistory?.[0]?.action, 'Generated');

  // 4d. Stale tab concurrent edit check throws ConcurrentQuestionEditError
  await assert.rejects(
    () =>
      commitSpecialistQuestionDecisionToFirestore(
        {
          question: editedDraftRes.savedQuestion,
          decision: 'reject',
          expectedApprovalHistoryLength: 1, // stale editor had only 1 entry
          reviewer: adminReviewer,
        },
        mockFsReview.makeSpecialistDeps()
      ),
    ConcurrentQuestionEditError
  );

  // 4e. Server read-back mismatch triggers SpecialistDurabilityVerificationError
  mockFsReview.tamperOnReadBackId = 'q_ai_review_test_01';
  await assert.rejects(
    () =>
      commitSpecialistQuestionDecisionToFirestore(
        {
          question: approveRes.savedQuestion,
          decision: 'return_for_revision',
          expectedApprovalHistoryLength: approveRes.savedQuestion.approvalHistory?.length,
          reviewer: adminReviewer,
        },
        mockFsReview.makeSpecialistDeps()
      ),
    SpecialistDurabilityVerificationError
  );
  mockFsReview.tamperOnReadBackId = null;
  console.log('   PASS: Specialist approval transaction, attribution, history preservation, concurrency guard, and read-back verification all enforced.');

  console.log('5. Testing Unpublished Learner Visibility & Authoritative Firestore Override...');
  const curatedApproved = INITIAL_QUESTIONS.find((q) => q.verificationStatus === 'Verified & Approved')!;
  const curatedUnapprovedOverride: Question = {
    ...curatedApproved,
    published: false,
    verificationStatus: 'Needs Expert Review',
  };
  const mergedForLearner = mergeAndDeduplicateQuestions({
    initialQuestions: INITIAL_QUESTIONS,
    serverBankQuestions: { [curatedApproved.id]: curatedApproved },
    customQuestions: { [curatedApproved.id]: curatedUnapprovedOverride },
  });
  const learnerVisible = mergedForLearner.filter((q) =>
    isLearnerVisibleQuestionItem({
      published: q.published,
      isRejected: isQuestionRejected(q),
      isAiGenerated: q.isAiGenerated,
      verificationStatus: q.verificationStatus,
    })
  );
  assert.equal(
    learnerVisible.some((q) => q.id === curatedApproved.id),
    false,
    'Unpublished Firestore override must hide previously curated published question from learners'
  );

  // Also ensure baseline pending items q_mbd_01 & q_glom_02 are hidden from learners
  assert.equal(
    learnerVisible.some((q) => q.id === 'q_mbd_01' || q.id === 'q_glom_02'),
    false,
    'Unapproved baseline questions q_mbd_01 and q_glom_02 must never appear in learner Q-Bank'
  );
  console.log('   PASS: Unpublished & pending overrides remain strictly hidden from learners.');

  console.log('6. Testing Question & Index Deduplication Across Sources...');
  const dupIds = mergedForLearner.map((q) => q.id);
  assert.equal(new Set(dupIds).size, dupIds.length, 'Merged questions must contain zero duplicate IDs');
  const mergedIdx = mergeAndDeduplicateQuestionIndex({
    initialQuestions: INITIAL_QUESTIONS,
    serverBankQuestions: { [curatedApproved.id]: curatedApproved },
    customQuestions: { [curatedApproved.id]: curatedUnapprovedOverride },
  });
  assert.equal(
    new Set(mergedIdx.map((i) => i.id)).size,
    mergedIdx.length,
    'Merged question index must contain zero duplicate IDs'
  );
  assert.equal(
    mergedIdx.find((i) => i.id === curatedApproved.id)?.published,
    false,
    'Firestore override wins in index as well'
  );
  console.log('   PASS: Deduplication produces 1 authoritative record per ID with Firestore precedence.');

  console.log('7. Testing Auto-Resume Controls: Unexpected Conflict Stop, Mid-Batch Pause/Resume & Digest Preservation...');
  const autoSubset = allCandidates.slice(0, 6);
  const preExistingId = autoSubset[0].question.id;
  const mockFsAuto = new InMemoryMockFirestore();
  mockFsAuto.store.set(`questions/${preExistingId}`, {
    id: preExistingId,
    stem: 'PRE-EXISTING FIRESTORE RECORD THAT MUST STAY UNTOUCHED',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'bangled1995@gmail.com',
  });

  const initialDryRun = buildMigrationDryRunReport({
    sourceScope: 'selected_batch',
    candidates: autoSubset,
    existingFirestoreById: {
      [preExistingId]: {
        id: preExistingId,
        verificationStatus: 'Verified & Approved',
        published: true,
        reviewedBy: 'bangled1995@gmail.com',
      },
    },
    migratorUid: adminReviewer.uid,
  });
  assert.equal(initialDryRun.conflictSkippedCount, 1);
  assert.equal(initialDryRun.expectedFirestoreWrites, 5);

  // 7a. Pause mid-batch after 2 writes (must keep same run ID and checkpoint)
  let writesSeen = 0;
  const pausedRes = await executeControlledMigrationBatch(
    {
      dryRunReport: initialDryRun,
      batchSize: 5,
      confirmedByAdmin: true,
      dryRunDigestConfirmation: initialDryRun.dryRunDigest,
      reviewer: adminReviewer,
      stopOnUnexpectedConflict: true,
      shouldPause: () => writesSeen >= 2,
      onProgress: (m) => {
        writesSeen = m.writtenIds.length;
      },
    },
    mockFsAuto.makeMigrationDeps()
  );
  assert.equal(pausedRes.pausedByUser, true);
  assert.equal(pausedRes.stoppedOnError, null);
  assert.equal(pausedRes.manifest.writtenIds.length, 2);
  assert.equal(pausedRes.remainingCount, 3);
  const originalRunId = pausedRes.manifest.id;

  // 7b. Simulate browser refresh digest reconstruction excluding manifest.writtenIds
  const currentFsAfterPause: Record<string, { id: string; verificationStatus: string; published: boolean; reviewedBy: string }> = {
    [preExistingId]: {
      id: preExistingId,
      verificationStatus: 'Verified & Approved',
      published: true,
      reviewedBy: 'bangled1995@gmail.com',
    },
  };
  for (const wId of pausedRes.manifest.writtenIds) {
    currentFsAfterPause[wId] = {
      id: wId,
      verificationStatus: 'Verified & Approved',
      published: true,
      reviewedBy: 'bangled1995@gmail.com',
    };
  }
  const baselineMinusWritten: typeof currentFsAfterPause = {};
  const writtenSet = new Set(pausedRes.manifest.writtenIds);
  for (const [k, v] of Object.entries(currentFsAfterPause)) {
    if (!writtenSet.has(k)) baselineMinusWritten[k] = v;
  }
  const rebuiltAfterRefresh = buildMigrationDryRunReport({
    sourceScope: 'selected_batch',
    candidates: autoSubset,
    existingFirestoreById: baselineMinusWritten,
    migratorUid: adminReviewer.uid,
  });
  assert.equal(rebuiltAfterRefresh.dryRunDigest, initialDryRun.dryRunDigest);

  // 7c. Resume same run ID and inject an unexpected conflict on the 4th eligible item
  const unexpectedConflictId = initialDryRun.eligibleWrites[3].id;
  mockFsAuto.store.set(`questions/${unexpectedConflictId}`, {
    id: unexpectedConflictId,
    stem: 'EXTERNAL CONCURRENT WRITE THAT MUST NOT BE OVERWRITTEN',
    verificationStatus: 'Verified & Approved',
    published: true,
    reviewedBy: 'bangled1995@gmail.com',
  });
  const conflictStoppedRes = await executeControlledMigrationBatch(
    {
      dryRunReport: rebuiltAfterRefresh,
      existingManifest: pausedRes.manifest,
      batchSize: 5,
      confirmedByAdmin: true,
      dryRunDigestConfirmation: rebuiltAfterRefresh.dryRunDigest,
      reviewer: adminReviewer,
      stopOnUnexpectedConflict: true,
    },
    mockFsAuto.makeMigrationDeps()
  );
  assert.equal(conflictStoppedRes.manifest.id, originalRunId, 'Must resume existing run ID');
  assert.equal(conflictStoppedRes.manifest.status, 'paused_on_error');
  assert.ok(conflictStoppedRes.stoppedOnError?.includes(unexpectedConflictId));
  assert.equal(
    mockFsAuto.store.get(`questions/${unexpectedConflictId}`)?.stem,
    'EXTERNAL CONCURRENT WRITE THAT MUST NOT BE OVERWRITTEN'
  );
  assert.equal(conflictStoppedRes.manifest.writtenIds.length, 3);
  console.log('   PASS: Unexpected conflict auto-stop, mid-batch pause/resume, same run ID & digest preservation verified.');

  console.log('\nALL PHASE 2G AUTOMATED VALIDATION CHECKS PASSED.');
}

runTests().catch((err) => {
  console.error('Phase 2G test failed:', err);
  process.exit(1);
});
