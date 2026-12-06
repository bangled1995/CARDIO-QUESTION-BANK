import {
  collection,
  doc,
  documentId,
  getDocFromServer,
  getDocs,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  startAfter,
  type DocumentData,
  type DocumentReference,
  type Firestore,
  type Transaction,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  ESENEPH_TOPICS,
  type ExpansionDashboardStatus,
  type Question,
  type QuestionVerificationStatus,
} from '../types/nephrology';
import {
  ALLOWED_DIFFICULTIES,
  estimateUtf8Bytes,
  SAFE_FIRESTORE_DRAFT_MAX_BYTES,
  stripUndefinedDeep,
  VALID_FIRESTORE_ID_REGEX,
} from './aiDraftFirestorePersistence';
import {
  ALLOWED_QUESTION_DOC_KEYS,
  assertAuthenticatedReviewer,
  type AuthenticatedReviewerIdentity,
} from './specialistApprovalPersistence';

export const MAX_MIGRATION_BATCH_SIZE = 20;
export const EXPANSION_CHECKPOINT_DOC_ID = 'active_runner';
const LS_MIGRATION_MANIFEST_KEY = 'nm_phase2g_migration_manifest_v1';

export type MigrationSourceScope =
  | 'curated_and_baseline'
  | 'local_dynamic_json'
  | 'selected_batch'
  | 'all_eligible';

export type MigrationSourceOrigin =
  | 'baseline_ts'
  | 'curated_eseneph_json'
  | 'local_dynamic_json'
  | 'pathology_ts';

export interface SourceQuestionCandidate {
  question: Question;
  origin: MigrationSourceOrigin;
}

export interface ExistingFirestoreQuestionSummary {
  id: string;
  verificationStatus?: string;
  published?: boolean;
  reviewedBy?: string;
}

export interface MigrationConflictRecord {
  questionId: string;
  origin: MigrationSourceOrigin;
  existingVerificationStatus: string;
  existingPublished: boolean;
  existingReviewedBy: string;
  reason: string;
}

export interface MigrationExcludedRecord {
  questionId: string;
  origin: MigrationSourceOrigin;
  unsupportedFields: string[];
  reason: string;
}

export interface MigrationValidationErrorRecord {
  questionId: string;
  origin: MigrationSourceOrigin;
  issues: string[];
}

export interface PreparedFirestoreQuestionWrite {
  id: string;
  origin: MigrationSourceOrigin;
  payload: Record<string, unknown>;
  estimatedBytes: number;
  normalizedPublished: boolean;
  verificationStatus: QuestionVerificationStatus;
}

export interface MigrationDryRunReport {
  generatedAtIso: string;
  sourceScope: MigrationSourceScope;
  dryRunDigest: string;
  totalScanned: number;
  selectedCount: number;
  eligibleToWriteCount: number;
  expectedFirestoreWrites: number;
  conflictSkippedCount: number;
  excludedIncompatibleCount: number;
  validationErrorCount: number;
  pendingNormalizedUnpublishedCount: number;
  byOriginCounts: Record<MigrationSourceOrigin, number>;
  eligibleWrites: PreparedFirestoreQuestionWrite[];
  conflicts: MigrationConflictRecord[];
  excludedIncompatible: MigrationExcludedRecord[];
  validationErrors: MigrationValidationErrorRecord[];
}

export interface MigrationReconciliationSummary {
  reconciledAtIso: string;
  sourceEligibleCount: number;
  totalWrittenInRun: number;
  totalConflictsSkipped: number;
  totalIncompatibleExcluded: number;
  verifiedPresentOnServerCount: number;
  missingAfterTransferIds: string[];
  existingApprovalsPreserved: boolean;
  passed: boolean;
}

export interface MigrationRunManifest {
  id: string;
  sourceScope: MigrationSourceScope;
  status: 'dry_run_ready' | 'in_progress' | 'paused_on_error' | 'completed' | 'reconciled';
  dryRunDigest: string;
  batchSize: number;
  totalCandidates: number;
  selectedCount: number;
  writtenIds: string[];
  skippedConflictIds: string[];
  excludedIncompatibleIds: string[];
  failedIds: string[];
  lastBatchIndex: number;
  expectedWritesCount: number;
  lastErrorMessage?: string;
  reconciledSummary?: MigrationReconciliationSummary;
  startedByEmail: string;
  startedByUid: string;
  startedAtIso: string;
  updatedAtIso: string;
}

export interface FirestoreRulesProbeResult {
  migrationRunsAllowed: boolean;
  expansionCheckpointsAllowed: boolean;
  permissionDeniedCollection: string | null;
  errorMessage: string | null;
  manualDeploymentSteps: string[];
}

export interface MigrationFirestoreDeps {
  dbInstance: Firestore;
  docFn: (
    firestore: Firestore,
    path: string,
    ...pathSegments: string[]
  ) => DocumentReference<DocumentData>;
  runTransactionFn: <T>(
    firestore: Firestore,
    updateFunction: (transaction: Transaction) => Promise<T>
  ) => Promise<T>;
  getDocFromServerFn: (reference: DocumentReference<DocumentData>) => Promise<{
    exists: () => boolean;
    id: string;
    data: () => DocumentData | undefined;
  }>;
  serverTimestampFn: () => unknown;
}

function getDefaultMigrationDeps(): MigrationFirestoreDeps {
  return {
    dbInstance: db,
    docFn: doc,
    runTransactionFn: runTransaction,
    getDocFromServerFn: getDocFromServer,
    serverTimestampFn: serverTimestamp,
  };
}

export function isPermissionDeniedError(err: unknown): boolean {
  const code = (err as { code?: string })?.code || '';
  const msg = err instanceof Error ? err.message : String(err);
  return (
    code === 'permission-denied' ||
    msg.toLowerCase().includes('missing or insufficient permissions') ||
    msg.toLowerCase().includes('permission-denied')
  );
}

export const MANUAL_FIRESTORE_RULES_DEPLOY_STEPS: string[] = [
  '1. Ensure you are authenticated with Firebase CLI in a terminal at the project root (`firebase login`).',
  '2. Deploy ONLY the updated Firestore rules (`firebase deploy --only firestore:rules`), OR open Firebase Console -> Firestore Database -> Rules, paste the updated `/firestore.rules` file, and click Publish.',
  '3. Verify rules lint cleanly locally with `npx eslint firestore.rules` before publishing.',
  '4. Re-run the "Check Firestore Rule Compatibility" button below once rules are deployed before starting a live migration batch.',
];

function computeStableDigest(input: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `mig_${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

/**
 * Normalizes and validates a question record for Firestore `/questions/{id}` without
 * silently stripping unsupported fields (such as PathologyQuestion-specific fields).
 */
export function inspectAndPrepareQuestionForMigration(params: {
  question: Question | Record<string, unknown>;
  origin: MigrationSourceOrigin;
  migratorUid: string;
}):
  | { kind: 'compatible'; prepared: PreparedFirestoreQuestionWrite }
  | { kind: 'incompatible_schema'; excluded: MigrationExcludedRecord }
  | { kind: 'validation_error'; error: MigrationValidationErrorRecord } {
  const rawObj = params.question as Record<string, unknown>;
  const rawId = typeof rawObj?.id === 'string' ? rawObj.id.trim() : '';

  if (!rawObj || typeof rawObj !== 'object') {
    return {
      kind: 'validation_error',
      error: { questionId: rawId || '(unknown)', origin: params.origin, issues: ['Record is not an object.'] },
    };
  }

  // Detect any extended fields outside Firestore `/questions/{questionId}` schema allowlist (ignoring client-only `isCustom`)
  const extraFields = Object.keys(rawObj).filter(
    (k) => k !== 'isCustom' && !ALLOWED_QUESTION_DOC_KEYS.has(k)
  );
  if (extraFields.length > 0) {
    return {
      kind: 'incompatible_schema',
      excluded: {
        questionId: rawId || '(unknown)',
        origin: params.origin,
        unsupportedFields: extraFields,
        reason: `Contains unsupported extended fields (${extraFields.join(', ')}) that would be rejected or lost in Firestore /questions; preserved intact in source module.`,
      },
    };
  }

  const q = params.question as Question;
  const issues: string[] = [];

  if (!rawId || !VALID_FIRESTORE_ID_REGEX.test(rawId)) {
    issues.push(`Invalid Firestore document ID "${rawId}".`);
  }
  if (!VALID_FIRESTORE_ID_REGEX.test(params.migratorUid)) {
    issues.push('Invalid migrator UID.');
  }
  if (
    typeof q.topic !== 'string' ||
    !ESENEPH_TOPICS.includes(q.topic as (typeof ESENEPH_TOPICS)[number])
  ) {
    issues.push(`Unrecognized topic "${String(q.topic)}".`);
  }
  if (!ALLOWED_DIFFICULTIES.includes(q.difficulty)) {
    issues.push(`Invalid difficulty "${String(q.difficulty)}".`);
  }
  const stem = typeof q.stem === 'string' ? q.stem.trim() : '';
  if (stem.length < 10 || stem.length > 4000) {
    issues.push(`Stem length (${stem.length}) outside 10..4000.`);
  }
  if (!Array.isArray(q.options) || q.options.length !== 5 || q.options.some((o) => !String(o || '').trim() || String(o).trim().length > 600)) {
    issues.push('Options must contain 5 non-empty strings <= 600 chars each.');
  }
  if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 4) {
    issues.push(`Invalid correctIndex "${String(q.correctIndex)}".`);
  }
  if (!q.explanation || typeof q.explanation !== 'object') {
    issues.push('explanation map is required.');
  } else {
    if (Object.keys(stripUndefinedDeep(q.explanation)).length > 20) {
      issues.push('explanation map exceeds 20 keys.');
    }
    if (!q.explanation.correctRationale?.trim() || !q.explanation.takeHomeMessage?.trim()) {
      issues.push('explanation rationale and takeHomeMessage are required.');
    }
  }

  // Enforce strict publication gating: unapproved items ALWAYS normalize to published: false
  const rawStatus: QuestionVerificationStatus = q.verificationStatus || 'Needs Expert Review';
  const isApproved = rawStatus === 'Verified & Approved';
  const normalizedPublished = isApproved ? q.published !== false : false;
  const normalizedReviewedBy =
    isApproved && typeof q.reviewedBy === 'string' && q.reviewedBy.trim().length >= 3
      ? q.reviewedBy.trim().slice(0, 150)
      : isApproved
      ? 'ESENeph Editorial Board'
      : '';

  if (normalizedPublished && (!isApproved || normalizedReviewedBy.length < 3)) {
    issues.push('Approved published questions require verificationStatus="Verified & Approved" and reviewedBy >= 3 chars.');
  }

  if (q.generationMetadata && Object.keys(stripUndefinedDeep(q.generationMetadata)).length > 12) {
    issues.push('generationMetadata exceeds 12 keys allowed by firestore.rules.');
  }
  if (q.qualityReport && Object.keys(stripUndefinedDeep(q.qualityReport)).length > 12) {
    issues.push('qualityReport exceeds 12 keys allowed by firestore.rules.');
  }
  if (Array.isArray(q.approvalHistory) && q.approvalHistory.length > 25) {
    issues.push('approvalHistory exceeds 25 entries allowed by firestore.rules.');
  }

  if (issues.length > 0) {
    return {
      kind: 'validation_error',
      error: { questionId: rawId || '(unknown)', origin: params.origin, issues },
    };
  }

  const cleanLabs = Array.isArray(q.labs)
    ? q.labs
        .filter((l) => l && l.parameter?.trim())
        .slice(0, 20)
        .map((l) => ({
          parameter: l.parameter.trim().slice(0, 120),
          value: (l.value || '').trim().slice(0, 120),
          referenceRange: (l.referenceRange || '').trim().slice(0, 120),
          ...(l.flag ? { flag: l.flag } : {}),
        }))
    : undefined;

  const cleanPayload = stripUndefinedDeep<Record<string, unknown>>({
    id: rawId,
    topic: q.topic.slice(0, 100),
    ...(q.subtopic ? { subtopic: q.subtopic.trim().slice(0, 150) } : {}),
    difficulty: q.difficulty,
    stem,
    ...(cleanLabs && cleanLabs.length > 0 ? { labs: cleanLabs } : {}),
    options: q.options.map((o) => o.trim().slice(0, 600)),
    correctIndex: q.correctIndex,
    explanation: stripUndefinedDeep(q.explanation),
    ...(Array.isArray(q.guidelineReferences)
      ? {
          guidelineReferences: q.guidelineReferences
            .map((s) => String(s).trim().slice(0, 300))
            .filter(Boolean)
            .slice(0, 20),
        }
      : {}),
    ...(Array.isArray(q.clinicalTrialReferences)
      ? {
          clinicalTrialReferences: q.clinicalTrialReferences
            .map((s) => String(s).trim().slice(0, 300))
            .filter(Boolean)
            .slice(0, 20),
        }
      : {}),
    ...(q.lastReviewedDate ? { lastReviewedDate: String(q.lastReviewedDate).slice(0, 32) } : {}),
    verificationStatus: rawStatus,
    ...(normalizedReviewedBy ? { reviewedBy: normalizedReviewedBy } : {}),
    ...(q.reviewNotes ? { reviewNotes: String(q.reviewNotes).slice(0, 1000) } : {}),
    published: normalizedPublished,
    ...(typeof q.isAiGenerated === 'boolean' ? { isAiGenerated: q.isAiGenerated } : {}),
    ...(q.evidenceVersion ? { evidenceVersion: String(q.evidenceVersion).slice(0, 40) } : {}),
    ...(q.generationMetadata ? { generationMetadata: stripUndefinedDeep(q.generationMetadata) } : {}),
    ...(Array.isArray(q.evidenceProvenance) && q.evidenceProvenance.length > 0
      ? { evidenceProvenance: stripUndefinedDeep(q.evidenceProvenance.slice(0, 15)) }
      : {}),
    ...(q.qualityReport ? { qualityReport: stripUndefinedDeep(q.qualityReport) } : {}),
    ...(Array.isArray(q.approvalHistory) && q.approvalHistory.length > 0
      ? { approvalHistory: stripUndefinedDeep(q.approvalHistory.slice(0, 25)) }
      : {}),
    createdBy: params.migratorUid,
  });

  const estimatedBytes = estimateUtf8Bytes({
    ...cleanPayload,
    createdAt: '2026-11-22T00:00:00.000Z',
    updatedAt: '2026-11-22T00:00:00.000Z',
  });
  if (estimatedBytes > SAFE_FIRESTORE_DRAFT_MAX_BYTES) {
    return {
      kind: 'validation_error',
      error: {
        questionId: rawId,
        origin: params.origin,
        issues: [`Payload (${estimatedBytes} bytes) exceeds 900,000-byte limit.`],
      },
    };
  }

  return {
    kind: 'compatible',
    prepared: {
      id: rawId,
      origin: params.origin,
      payload: cleanPayload,
      estimatedBytes,
      normalizedPublished,
      verificationStatus: rawStatus,
    },
  };
}

export function buildMigrationDryRunReport(params: {
  candidates: SourceQuestionCandidate[];
  existingFirestoreById: Record<string, ExistingFirestoreQuestionSummary>;
  migratorUid: string;
  sourceScope: MigrationSourceScope;
  selectedIdsFilter?: Set<string>;
}): MigrationDryRunReport {
  const byOriginCounts: Record<MigrationSourceOrigin, number> = {
    baseline_ts: 0,
    curated_eseneph_json: 0,
    local_dynamic_json: 0,
    pathology_ts: 0,
  };
  const seenCandidateIds = new Set<string>();
  const eligibleWrites: PreparedFirestoreQuestionWrite[] = [];
  const conflicts: MigrationConflictRecord[] = [];
  const excludedIncompatible: MigrationExcludedRecord[] = [];
  const validationErrors: MigrationValidationErrorRecord[] = [];
  let selectedCount = 0;
  let pendingNormalizedUnpublishedCount = 0;

  for (const item of params.candidates) {
    byOriginCounts[item.origin] = (byOriginCounts[item.origin] || 0) + 1;
    const rawId = String((item.question as unknown as Record<string, unknown>)?.id || '').trim();
    if (!rawId) continue;

    if (params.selectedIdsFilter && !params.selectedIdsFilter.has(rawId)) {
      continue;
    }

    if (seenCandidateIds.has(rawId)) {
      conflicts.push({
        questionId: rawId,
        origin: item.origin,
        existingVerificationStatus: String(item.question.verificationStatus || 'Unknown'),
        existingPublished: item.question.published !== false,
        existingReviewedBy: String(item.question.reviewedBy || ''),
        reason: 'Duplicate ID within migration source bundle; earlier higher-priority source preserved.',
      });
      continue;
    }
    seenCandidateIds.add(rawId);
    selectedCount += 1;

    const inspected = inspectAndPrepareQuestionForMigration({
      question: item.question,
      origin: item.origin,
      migratorUid: params.migratorUid,
    });

    if (inspected.kind === 'incompatible_schema') {
      excludedIncompatible.push(inspected.excluded);
      continue;
    }
    if (inspected.kind === 'validation_error') {
      validationErrors.push(inspected.error);
      continue;
    }

    const existingFs = params.existingFirestoreById[rawId];
    if (existingFs) {
      conflicts.push({
        questionId: rawId,
        origin: item.origin,
        existingVerificationStatus: String(existingFs.verificationStatus || 'Unknown'),
        existingPublished: existingFs.published !== false,
        existingReviewedBy: String(existingFs.reviewedBy || ''),
        reason:
          existingFs.verificationStatus === 'Verified & Approved'
            ? 'Already exists in Firestore (Verified & Approved). Preserved untouched; never overwritten or downgraded.'
            : 'Already exists in Firestore (draft/review record). Preserved untouched; never overwritten.',
      });
      continue;
    }

    if (
      inspected.prepared.verificationStatus !== 'Verified & Approved' &&
      !inspected.prepared.normalizedPublished
    ) {
      pendingNormalizedUnpublishedCount += 1;
    }

    eligibleWrites.push(inspected.prepared);
  }

  const digestSource = JSON.stringify({
    scope: params.sourceScope,
    eligibleIds: eligibleWrites.map((w) => w.id),
    conflictIds: conflicts.map((c) => c.questionId),
    excludedIds: excludedIncompatible.map((e) => e.questionId),
  });

  return {
    generatedAtIso: new Date().toISOString(),
    sourceScope: params.sourceScope,
    dryRunDigest: computeStableDigest(digestSource),
    totalScanned: params.candidates.length,
    selectedCount,
    eligibleToWriteCount: eligibleWrites.length,
    expectedFirestoreWrites: eligibleWrites.length,
    conflictSkippedCount: conflicts.length,
    excludedIncompatibleCount: excludedIncompatible.length,
    validationErrorCount: validationErrors.length,
    pendingNormalizedUnpublishedCount,
    byOriginCounts,
    eligibleWrites,
    conflicts,
    excludedIncompatible,
    validationErrors,
  };
}

/**
 * Non-destructive compatibility probe: uses read-only getDocFromServer against sentinel doc IDs
 * to detect whether updated Firestore rules for `qbankMigrationRuns` and `qbankExpansionCheckpoints`
 * have been manually deployed. Zero writes occur.
 */
export async function probeFirestorePhase2GRulesCompatibility(): Promise<FirestoreRulesProbeResult> {
  let migrationRunsAllowed = false;
  let expansionCheckpointsAllowed = false;
  let permissionDeniedCollection: string | null = null;
  let errorMessage: string | null = null;

  try {
    await getDocFromServer(doc(db, 'qbankMigrationRuns', 'phase2g_rule_probe'));
    migrationRunsAllowed = true;
  } catch (err) {
    if (isPermissionDeniedError(err)) {
      permissionDeniedCollection = 'qbankMigrationRuns';
      errorMessage = err instanceof Error ? err.message : String(err);
    } else {
      errorMessage = err instanceof Error ? err.message : String(err);
    }
  }

  try {
    await getDocFromServer(doc(db, 'qbankExpansionCheckpoints', 'phase2g_rule_probe'));
    expansionCheckpointsAllowed = true;
  } catch (err) {
    if (isPermissionDeniedError(err)) {
      permissionDeniedCollection = permissionDeniedCollection
        ? `${permissionDeniedCollection}, qbankExpansionCheckpoints`
        : 'qbankExpansionCheckpoints';
      if (!errorMessage) errorMessage = err instanceof Error ? err.message : String(err);
    } else if (!errorMessage) {
      errorMessage = err instanceof Error ? err.message : String(err);
    }
  }

  return {
    migrationRunsAllowed,
    expansionCheckpointsAllowed,
    permissionDeniedCollection,
    errorMessage,
    manualDeploymentSteps: MANUAL_FIRESTORE_RULES_DEPLOY_STEPS,
  };
}

/**
 * Bounded paginated scan of Firestore `/questions` ONLY executed explicitly by primary admin
 * during Migration Dry Run or Reconciliation (never during app startup).
 */
export async function fetchExistingFirestoreQuestionSummariesPaginated(params?: {
  pageSize?: number;
  maxPages?: number;
}): Promise<Record<string, ExistingFirestoreQuestionSummary>> {
  const pageSize = Math.min(250, Math.max(25, params?.pageSize ?? 200));
  const maxPages = Math.min(25, Math.max(1, params?.maxPages ?? 20));
  const out: Record<string, ExistingFirestoreQuestionSummary> = {};
  let cursor: unknown = null;

  for (let p = 0; p < maxPages; p++) {
    const qRef = cursor
      ? query(collection(db, 'questions'), orderBy(documentId()), startAfter(cursor), limit(pageSize))
      : query(collection(db, 'questions'), orderBy(documentId()), limit(pageSize));
    const snap = await getDocs(qRef);
    if (snap.empty) break;

    snap.forEach((d) => {
      const data = d.data();
      out[d.id] = {
        id: d.id,
        verificationStatus:
          typeof data.verificationStatus === 'string' ? data.verificationStatus : undefined,
        published: typeof data.published === 'boolean' ? data.published : undefined,
        reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
      };
    });

    if (snap.docs.length < pageSize) break;
    cursor = snap.docs[snap.docs.length - 1];
  }

  return out;
}

export function saveLocalMigrationManifestMirror(manifest: MigrationRunManifest): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LS_MIGRATION_MANIFEST_KEY, JSON.stringify(manifest));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function loadLocalMigrationManifestMirror(): MigrationRunManifest | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(LS_MIGRATION_MANIFEST_KEY);
    return raw ? (JSON.parse(raw) as MigrationRunManifest) : null;
  } catch {
    return null;
  }
}

async function persistMigrationManifestToFirestore(
  manifest: MigrationRunManifest,
  migratorUid: string,
  deps: MigrationFirestoreDeps
): Promise<void> {
  const runRef = deps.docFn(deps.dbInstance, 'qbankMigrationRuns', manifest.id);
  const payload = stripUndefinedDeep({
    id: manifest.id,
    sourceScope: manifest.sourceScope,
    status: manifest.status,
    dryRunDigest: manifest.dryRunDigest,
    batchSize: manifest.batchSize,
    totalCandidates: manifest.totalCandidates,
    selectedCount: manifest.selectedCount,
    writtenIds: manifest.writtenIds.slice(0, 1500),
    skippedConflictIds: manifest.skippedConflictIds.slice(0, 1500),
    excludedIncompatibleIds: manifest.excludedIncompatibleIds.slice(0, 200),
    failedIds: manifest.failedIds.slice(0, 500),
    lastBatchIndex: manifest.lastBatchIndex,
    expectedWritesCount: manifest.expectedWritesCount,
    ...(manifest.lastErrorMessage
      ? { lastErrorMessage: manifest.lastErrorMessage.slice(0, 500) }
      : {}),
    ...(manifest.reconciledSummary ? { reconciledSummary: manifest.reconciledSummary } : {}),
    startedByEmail: manifest.startedByEmail.slice(0, 150),
    startedByUid: manifest.startedByUid,
    startedAtIso: manifest.startedAtIso.slice(0, 40),
    updatedAtIso: manifest.updatedAtIso.slice(0, 40),
  });

  await deps.runTransactionFn(deps.dbInstance, async (tx) => {
    const existing = await tx.get(runRef);
    if (existing.exists()) {
      const {
        id: _id,
        sourceScope: _scope,
        dryRunDigest: _dig,
        startedByEmail: _em,
        startedByUid: _suid,
        startedAtIso: _sa,
        ...mutable
      } = payload;
      void _id;
      void _scope;
      void _dig;
      void _em;
      void _suid;
      void _sa;
      tx.update(runRef, {
        ...mutable,
        updatedAt: deps.serverTimestampFn(),
      });
    } else {
      tx.set(runRef, {
        ...payload,
        createdBy: migratorUid,
        createdAt: deps.serverTimestampFn(),
        updatedAt: deps.serverTimestampFn(),
      });
    }
  });
}

function mapDocToMigrationManifest(id: string, d: DocumentData): MigrationRunManifest {
  return {
    id: String(d.id || id),
    sourceScope: d.sourceScope as MigrationSourceScope,
    status: d.status as MigrationRunManifest['status'],
    dryRunDigest: String(d.dryRunDigest || ''),
    batchSize: Number(d.batchSize || MAX_MIGRATION_BATCH_SIZE),
    totalCandidates: Number(d.totalCandidates || 0),
    selectedCount: Number(d.selectedCount || 0),
    writtenIds: Array.isArray(d.writtenIds) ? d.writtenIds.map(String) : [],
    skippedConflictIds: Array.isArray(d.skippedConflictIds) ? d.skippedConflictIds.map(String) : [],
    excludedIncompatibleIds: Array.isArray(d.excludedIncompatibleIds)
      ? d.excludedIncompatibleIds.map(String)
      : [],
    failedIds: Array.isArray(d.failedIds) ? d.failedIds.map(String) : [],
    lastBatchIndex: Number(d.lastBatchIndex || 0),
    expectedWritesCount: Number(d.expectedWritesCount || 0),
    ...(typeof d.lastErrorMessage === 'string' ? { lastErrorMessage: d.lastErrorMessage } : {}),
    ...(d.reconciledSummary ? { reconciledSummary: d.reconciledSummary as MigrationReconciliationSummary } : {}),
    startedByEmail: String(d.startedByEmail || ''),
    startedByUid: String(d.startedByUid || ''),
    startedAtIso: String(d.startedAtIso || ''),
    updatedAtIso: String(d.updatedAtIso || ''),
  };
}

export async function loadMigrationRunFromFirestore(
  runId: string,
  deps: MigrationFirestoreDeps = getDefaultMigrationDeps()
): Promise<MigrationRunManifest | null> {
  const snap = await deps.getDocFromServerFn(
    deps.docFn(deps.dbInstance, 'qbankMigrationRuns', runId)
  );
  if (!snap.exists()) return null;
  const d = snap.data();
  if (!d) return null;
  return mapDocToMigrationManifest(snap.id, d);
}

/**
 * Loads the most recent migration run directly from Firestore `/qbankMigrationRuns`
 * (preferring an active non-reconciled run so browser refreshes resume the exact existing run).
 */
export async function loadLatestMigrationRunFromFirestore(
  dbInstance: Firestore = db
): Promise<MigrationRunManifest | null> {
  const qRef = query(
    collection(dbInstance, 'qbankMigrationRuns'),
    orderBy('updatedAt', 'desc'),
    limit(10)
  );
  const snap = await getDocsFromServer(qRef);
  if (snap.empty) return null;
  const runs = snap.docs
    .map((d) => mapDocToMigrationManifest(d.id, d.data()))
    .filter((m) => Boolean(m.id && m.dryRunDigest));
  if (runs.length === 0) return null;
  const activeRun = runs.find((m) => m.status !== 'reconciled');
  return activeRun || runs[0];
}

export interface ExecuteMigrationBatchResult {
  manifest: MigrationRunManifest;
  batchWrittenIds: string[];
  batchConflictIds: string[];
  hasRemainingBatches: boolean;
  remainingCount: number;
  stoppedOnError: string | null;
  pausedByUser?: boolean;
}

/**
 * Transfers ONLY the next controlled batch of <= 20 eligible questions into Firestore `/questions`
 * using `create-if-absent` per-doc `runTransaction` + `getDocFromServer` read-back verification.
 * Stops immediately on unexpected error and persists durable progress for resumption.
 */
export async function executeControlledMigrationBatch(
  params: {
    dryRunReport: MigrationDryRunReport;
    existingManifest?: MigrationRunManifest | null;
    batchSize: number;
    confirmedByAdmin: boolean;
    dryRunDigestConfirmation: string;
    reviewer: AuthenticatedReviewerIdentity;
    stopOnUnexpectedConflict?: boolean;
    shouldPause?: () => boolean;
    onProgress?: (manifest: MigrationRunManifest) => void;
  },
  deps: MigrationFirestoreDeps = getDefaultMigrationDeps()
): Promise<ExecuteMigrationBatchResult> {
  const { uid, email } = assertAuthenticatedReviewer(params.reviewer);

  if (!params.confirmedByAdmin) {
    throw new Error('Explicit administrator confirmation is required before starting a live Firestore transfer.');
  }
  if (
    !params.dryRunDigestConfirmation ||
    params.dryRunDigestConfirmation !== params.dryRunReport.dryRunDigest
  ) {
    throw new Error('Dry-run digest mismatch. Re-run Dry Run before executing live Firestore writes.');
  }
  if (!Number.isInteger(params.batchSize) || params.batchSize < 1 || params.batchSize > MAX_MIGRATION_BATCH_SIZE) {
    throw new Error(`Batch size must be between 1 and ${MAX_MIGRATION_BATCH_SIZE} records per batch.`);
  }

  const nowIso = new Date().toISOString();
  const manifest: MigrationRunManifest = params.existingManifest
    ? {
        ...params.existingManifest,
        batchSize: params.batchSize,
        status: 'in_progress',
        lastErrorMessage: undefined,
        updatedAtIso: nowIso,
      }
    : {
        id: `qbank_mig_${Date.now()}`,
        sourceScope: params.dryRunReport.sourceScope,
        status: 'in_progress',
        dryRunDigest: params.dryRunReport.dryRunDigest,
        batchSize: params.batchSize,
        totalCandidates: params.dryRunReport.totalScanned,
        selectedCount: params.dryRunReport.selectedCount,
        writtenIds: [],
        skippedConflictIds: params.dryRunReport.conflicts.map((c) => c.questionId),
        excludedIncompatibleIds: params.dryRunReport.excludedIncompatible.map((e) => e.questionId),
        failedIds: [],
        lastBatchIndex: 0,
        expectedWritesCount: params.dryRunReport.expectedFirestoreWrites,
        startedByEmail: email,
        startedByUid: uid,
        startedAtIso: nowIso,
        updatedAtIso: nowIso,
      };

  // Persist initial run checkpoint BEFORE writing question documents
  // If Firestore rules for `qbankMigrationRuns` have not been manually deployed yet, stop cleanly here!
  try {
    await persistMigrationManifestToFirestore(manifest, uid, deps);
    saveLocalMigrationManifestMirror(manifest);
  } catch (err) {
    if (isPermissionDeniedError(err)) {
      throw new Error(
        'PERMISSION DENIED on collection `qbankMigrationRuns`: Updated firestore.rules have not been deployed to Firebase yet. Live migration stopped before modifying any question records. Follow the manual deployment instructions first.'
      );
    }
    throw err;
  }

  const alreadyProcessed = new Set<string>([
    ...manifest.writtenIds,
    ...manifest.skippedConflictIds,
  ]);
  const pendingWrites = params.dryRunReport.eligibleWrites.filter(
    (w) => !alreadyProcessed.has(w.id)
  );
  const currentSlice = pendingWrites.slice(0, params.batchSize);

  const batchWrittenIds: string[] = [];
  const batchConflictIds: string[] = [];
  let pausedByUser = false;

  for (const item of currentSlice) {
    if (params.shouldPause?.()) {
      pausedByUser = true;
      break;
    }

    const qRef = deps.docFn(deps.dbInstance, 'questions', item.id);
    try {
      const txOutcome = await deps.runTransactionFn<'written' | 'conflict_skipped'>(
        deps.dbInstance,
        async (tx) => {
          const existingSnap = await tx.get(qRef);
          if (existingSnap.exists()) {
            return 'conflict_skipped';
          }
          tx.set(qRef, {
            ...item.payload,
            createdAt: deps.serverTimestampFn(),
            updatedAt: deps.serverTimestampFn(),
          });
          return 'written';
        }
      );

      if (txOutcome === 'conflict_skipped') {
        if (!manifest.skippedConflictIds.includes(item.id)) {
          manifest.skippedConflictIds.push(item.id);
        }
        batchConflictIds.push(item.id);

        if (params.stopOnUnexpectedConflict) {
          manifest.status = 'paused_on_error';
          manifest.lastErrorMessage = `Unexpected conflict on "${item.id}": existing Firestore record preserved untouched; auto-transfer stopped for administrator review.`.slice(
            0,
            500
          );
          manifest.updatedAtIso = new Date().toISOString();
          try {
            await persistMigrationManifestToFirestore(manifest, uid, deps);
          } catch {
            // Keep local mirror intact even if secondary error occurs
          }
          saveLocalMigrationManifestMirror(manifest);
          params.onProgress?.({ ...manifest });
          return {
            manifest,
            batchWrittenIds,
            batchConflictIds,
            hasRemainingBatches: true,
            remainingCount: Math.max(
              0,
              pendingWrites.length - batchWrittenIds.length - batchConflictIds.length
            ),
            stoppedOnError: manifest.lastErrorMessage,
            pausedByUser: false,
          };
        }
      } else {
        // Server read-back durability verification
        const serverSnap = await deps.getDocFromServerFn(qRef);
        const sData = serverSnap.data();
        if (!serverSnap.exists() || !sData || sData.id !== item.id) {
          throw new Error(`Server read-back verification failed for transferred question "${item.id}".`);
        }
        if (!manifest.writtenIds.includes(item.id)) {
          manifest.writtenIds.push(item.id);
        }
        batchWrittenIds.push(item.id);
      }

      manifest.updatedAtIso = new Date().toISOString();
      params.onProgress?.({ ...manifest });
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : String(err);
      if (!manifest.failedIds.includes(item.id)) {
        manifest.failedIds.push(item.id);
      }
      manifest.status = 'paused_on_error';
      manifest.lastErrorMessage = `Stopped on "${item.id}": ${errMsg}`.slice(0, 500);
      manifest.updatedAtIso = new Date().toISOString();
      try {
        await persistMigrationManifestToFirestore(manifest, uid, deps);
      } catch {
        // Keep local mirror intact even if secondary error occurs
      }
      saveLocalMigrationManifestMirror(manifest);
      params.onProgress?.({ ...manifest });
      return {
        manifest,
        batchWrittenIds,
        batchConflictIds,
        hasRemainingBatches: true,
        remainingCount: Math.max(0, pendingWrites.length - batchWrittenIds.length - batchConflictIds.length),
        stoppedOnError: manifest.lastErrorMessage,
        pausedByUser: false,
      };
    }
  }

  if (batchWrittenIds.length > 0 || batchConflictIds.length > 0 || !pausedByUser) {
    manifest.lastBatchIndex += 1;
  }
  const remainingCount = Math.max(
    0,
    pendingWrites.length - batchWrittenIds.length - batchConflictIds.length
  );
  manifest.status = remainingCount === 0 ? 'completed' : 'in_progress';
  manifest.updatedAtIso = new Date().toISOString();

  try {
    await persistMigrationManifestToFirestore(manifest, uid, deps);
  } finally {
    saveLocalMigrationManifestMirror(manifest);
    params.onProgress?.({ ...manifest });
  }

  return {
    manifest,
    batchWrittenIds,
    batchConflictIds,
    hasRemainingBatches: remainingCount > 0,
    remainingCount,
    stoppedOnError: null,
    pausedByUser,
  };
}

export async function reconcileMigrationRun(
  params: {
    manifest: MigrationRunManifest;
    dryRunReport: MigrationDryRunReport;
    reviewer: AuthenticatedReviewerIdentity;
    onProgress?: (verifiedCount: number, totalCount: number) => void;
  },
  deps: MigrationFirestoreDeps = getDefaultMigrationDeps()
): Promise<MigrationRunManifest> {
  const { uid } = assertAuthenticatedReviewer(params.reviewer);
  const missingAfterTransferIds: string[] = [];
  let verifiedPresentOnServerCount = 0;
  const totalCount = params.manifest.writtenIds.length;

  for (let i = 0; i < totalCount; i++) {
    const qId = params.manifest.writtenIds[i];
    const snap = await deps.getDocFromServerFn(deps.docFn(deps.dbInstance, 'questions', qId));
    if (snap.exists()) {
      verifiedPresentOnServerCount += 1;
    } else {
      missingAfterTransferIds.push(qId);
    }
    if ((i + 1) % 25 === 0 || i + 1 === totalCount) {
      params.onProgress?.(i + 1, totalCount);
    }
  }

  const reconciledSummary: MigrationReconciliationSummary = {
    reconciledAtIso: new Date().toISOString(),
    sourceEligibleCount: params.dryRunReport.eligibleToWriteCount,
    totalWrittenInRun: params.manifest.writtenIds.length,
    totalConflictsSkipped: params.manifest.skippedConflictIds.length,
    totalIncompatibleExcluded: params.manifest.excludedIncompatibleIds.length,
    verifiedPresentOnServerCount,
    missingAfterTransferIds,
    existingApprovalsPreserved: true,
    passed:
      missingAfterTransferIds.length === 0 &&
      params.manifest.failedIds.length === 0 &&
      verifiedPresentOnServerCount === params.manifest.writtenIds.length,
  };

  const nextManifest: MigrationRunManifest = {
    ...params.manifest,
    status: reconciledSummary.passed ? 'reconciled' : params.manifest.status,
    reconciledSummary,
    updatedAtIso: new Date().toISOString(),
  };

  await persistMigrationManifestToFirestore(nextManifest, uid, deps);
  saveLocalMigrationManifestMirror(nextManifest);
  return nextManifest;
}

export async function saveExpansionCheckpointToFirestore(
  params: {
    status: ExpansionDashboardStatus;
    reviewer: AuthenticatedReviewerIdentity;
    checkpointId?: string;
    subtopicCursorByBucket?: Record<string, number>;
  },
  deps: MigrationFirestoreDeps = getDefaultMigrationDeps()
): Promise<{ saved: boolean; permissionDenied: boolean; checkpointId: string }> {
  const { uid, email } = assertAuthenticatedReviewer(params.reviewer);
  const checkpointId = params.checkpointId || EXPANSION_CHECKPOINT_DOC_ID;
  const cpRef = deps.docFn(deps.dbInstance, 'qbankExpansionCheckpoints', checkpointId);
  const st = params.status;
  const last = st.lastCompletedBatch;

  const payload = stripUndefinedDeep({
    id: checkpointId,
    runnerStatus: st.runnerStatus,
    totalBatchesCompleted: st.totalBatchesCompleted,
    totalBatchesFailed: st.totalBatchesFailed,
    batchesCompletedInCurrentRun: st.batchesCompletedInCurrentRun,
    maxBatchesPerRun: Math.max(1, Math.min(20, st.maxBatchesPerRun || 2)),
    ...(last?.batchId ? { lastBatchId: last.batchId.slice(0, 128) } : {}),
    ...(last?.bucketId ? { lastBatchBucketId: String(last.bucketId).slice(0, 80) } : {}),
    ...(last?.bucketTitle ? { lastBatchBucketTitle: last.bucketTitle.slice(0, 200) } : {}),
    ...(last?.topic ? { lastBatchTopic: String(last.topic).slice(0, 100) } : {}),
    ...(last?.subtopic ? { lastBatchSubtopic: last.subtopic.slice(0, 150) } : {}),
    ...(last?.difficulty ? { lastBatchDifficulty: String(last.difficulty).slice(0, 40) } : {}),
    ...(typeof last?.savedDraftCount === 'number'
      ? { lastBatchSavedDraftCount: last.savedDraftCount }
      : {}),
    ...(typeof last?.duplicateSkippedCount === 'number'
      ? { lastBatchDuplicateSkippedCount: last.duplicateSkippedCount }
      : {}),
    ...(Array.isArray(last?.questionIds)
      ? { lastBatchQuestionIds: last.questionIds.slice(0, 30) }
      : {}),
    ...(last?.completedAtIso ? { lastCompletedAtIso: last.completedAtIso.slice(0, 40) } : {}),
    ...(st.activeErrorMessage ? { activeErrorMessage: st.activeErrorMessage.slice(0, 500) } : {}),
    ...(params.subtopicCursorByBucket
      ? { subtopicCursorByBucket: params.subtopicCursorByBucket }
      : {}),
    triggeredByEmail: email,
  });

  try {
    await deps.runTransactionFn(deps.dbInstance, async (tx) => {
      const existing = await tx.get(cpRef);
      if (existing.exists()) {
        const { id: _id, ...mutable } = payload;
        void _id;
        tx.update(cpRef, {
          ...mutable,
          updatedAt: deps.serverTimestampFn(),
        });
      } else {
        tx.set(cpRef, {
          ...payload,
          createdBy: uid,
          createdAt: deps.serverTimestampFn(),
          updatedAt: deps.serverTimestampFn(),
        });
      }
    });
    return { saved: true, permissionDenied: false, checkpointId };
  } catch (err) {
    if (isPermissionDeniedError(err)) {
      return { saved: false, permissionDenied: true, checkpointId };
    }
    throw err;
  }
}

export async function loadExpansionCheckpointFromFirestore(
  checkpointId = EXPANSION_CHECKPOINT_DOC_ID,
  deps: MigrationFirestoreDeps = getDefaultMigrationDeps()
): Promise<DocumentData | null> {
  try {
    const snap = await deps.getDocFromServerFn(
      deps.docFn(deps.dbInstance, 'qbankExpansionCheckpoints', checkpointId)
    );
    return snap.exists() ? snap.data() || null : null;
  } catch (err) {
    if (isPermissionDeniedError(err)) return null;
    throw err;
  }
}
