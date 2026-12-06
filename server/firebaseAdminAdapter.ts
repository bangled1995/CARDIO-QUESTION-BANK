/**
 * Cardiology Masterclass — Phase 6.6: Server-Only Firebase Admin SDK Adapter
 *
 * Non-negotiable security & architectural guarantees:
 * 1. SERVER-ONLY: Never imported by `src/` or bundled into `dist/`.
 * 2. ZERO COMMITTED CREDENTIALS: Loads credentials exclusively from server-side
 *    environment variables (`FIREBASE_SERVICE_ACCOUNT_JSON`,
 *    `FIREBASE_SERVICE_ACCOUNT_BASE64`, `GOOGLE_APPLICATION_CREDENTIALS`, or
 *    explicit `FIREBASE_ADMIN_USE_ADC=true` on user-owned GCP/Firebase hosts).
 * 3. NEVER BYPASSES STARTER TIER IAM: Installing `firebase-admin` does NOT
 *    resolve IAM on Google-hosted Starter Tier project `gen-lang-client-0364818958`.
 *    Without explicit valid backend credentials, the adapter stays fail-closed in
 *    `starter_tier_limited_preview` and refuses to attempt unauthorized writes.
 * 4. STRICT CARDIOLOGY ISOLATION: Every collection access validates `cardio_*`
 *    prefix and blocks any Nephrology database or collection reference.
 * 5. HONEST VERIFICATION GATE: `persistenceMode` transitions to
 *    `production_backend_verified` (and `scoredLearnerExamsEnabled = true`) ONLY
 *    after live authenticated non-clinical integration tests genuinely pass against
 *    an authorized Firestore database in `cardio_ops_integration_probes`.
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  cert,
  applicationDefault,
  getApp,
  getApps,
  initializeApp,
  type App as FirebaseAdminApp,
  type ServiceAccount,
} from 'firebase-admin/app';
import {
  getFirestore,
  type Firestore,
  type Transaction,
} from 'firebase-admin/firestore';
import firebaseConfig from '../firebase-applet-config.json' with { type: 'json' };
import {
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
} from '../src/lib/cardiologyIsolation.ts';
import type {
  DurableExamSessionRecord,
  PersistenceMode,
} from '../src/types/productionReadiness.ts';
import type {
  FirebaseAdminAdapterStatus,
  ProductionIntegrationCheckResult,
  ProductionIntegrationTestReport,
} from '../src/types/productionActivation.ts';
import {
  DurableExamHttpError,
  DurableExamSessionManager,
  type DurableSessionPersistenceAdapter,
  projectDurableSessionForClient,
} from './durableExamSessionService.ts';

const ROOT_DIR = process.cwd();
const CARDIOLOGY_ADMIN_APP_NAME = 'cardiology-masterclass-admin';
export const ISOLATED_INTEGRATION_TEST_COLLECTION = 'cardio_ops_integration_probes' as const;
export const DURABLE_EXAM_SESSIONS_COLLECTION = 'cardio_durable_exam_sessions' as const;

const FORBIDDEN_PATTERNS = [/nephrology/i, /eseneph/i, /^nm_/i];

export function assertCardiologyNamespaceCollection(collectionName: string): void {
  const trimmed = String(collectionName || '').trim();
  if (!trimmed.startsWith('cardio_')) {
    throw new Error(
      `Cardiology namespace guard blocked access to non-cardio_* collection "${trimmed}".`
    );
  }
  for (const rx of FORBIDDEN_PATTERNS) {
    if (rx.test(trimmed)) {
      throw new Error('Cardiology isolation guard blocked forbidden namespace access.');
    }
  }
}

export function assertSafeCardiologyTarget(projectId: string, databaseId: string): void {
  const combined = `${projectId} ${databaseId}`;
  for (const rx of FORBIDDEN_PATTERNS) {
    if (rx.test(combined)) {
      throw new Error(
        'Cardiology isolation guard blocked forbidden Nephrology project or database target.'
      );
    }
  }
}

export function sanitiseAdminErrorMessage(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || 'Unknown backend error');
  return raw
    .replace(/-----BEGIN [A-Z ]+-----[\s\S]*?-----END [A-Z ]+-----/g, '[REDACTED_PRIVATE_KEY]')
    .replace(/"private_key"\s*:\s*"[^"]*"/gi, '"private_key":"[REDACTED]"')
    .replace(/AIza[0-9A-Za-z\-_]{35}/g, '[REDACTED_API_KEY]')
    .replace(/Bearer\s+[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+/gi, 'Bearer [REDACTED]')
    .slice(0, 420);
}

interface DetectedCredentialConfig {
  configured: boolean;
  source: FirebaseAdminAdapterStatus['credentialSource'];
  serviceAccount: ServiceAccount | null;
  projectId: string;
  databaseId: string;
  isStarterTierProject: boolean;
}

export function detectServerCredentialConfig(): DetectedCredentialConfig {
  const starterProjectId = firebaseConfig.projectId;
  const configuredProjectId = (
    process.env.CARDIOLOGY_FIREBASE_PROJECT_ID ||
    process.env.FIREBASE_PROJECT_ID ||
    starterProjectId
  ).trim();
  const configuredDatabaseId = (
    process.env.CARDIOLOGY_FIRESTORE_DATABASE_ID ||
    CARDIOLOGY_FIRESTORE_DATABASE_ID ||
    '(default)'
  ).trim();

  assertSafeCardiologyTarget(configuredProjectId, configuredDatabaseId);

  const rawJson = (process.env.FIREBASE_SERVICE_ACCOUNT_JSON || '').trim();
  const rawB64 = (process.env.FIREBASE_SERVICE_ACCOUNT_BASE64 || '').trim();
  const gacPath = (process.env.GOOGLE_APPLICATION_CREDENTIALS || '').trim();
  const explicitAdc = process.env.FIREBASE_ADMIN_USE_ADC === 'true';

  if (rawJson) {
    try {
      const parsed = JSON.parse(rawJson) as ServiceAccount & { project_id?: string };
      const projectId = (process.env.CARDIOLOGY_FIREBASE_PROJECT_ID || parsed.projectId || parsed.project_id || configuredProjectId).trim();
      assertSafeCardiologyTarget(projectId, configuredDatabaseId);
      return {
        configured: Boolean(parsed.clientEmail || (parsed as Record<string, unknown>).client_email) &&
          Boolean(parsed.privateKey || (parsed as Record<string, unknown>).private_key),
        source: 'FIREBASE_SERVICE_ACCOUNT_JSON',
        serviceAccount: parsed,
        projectId,
        databaseId: configuredDatabaseId,
        isStarterTierProject: projectId === starterProjectId,
      };
    } catch {
      return {
        configured: false,
        source: 'none',
        serviceAccount: null,
        projectId: configuredProjectId,
        databaseId: configuredDatabaseId,
        isStarterTierProject: configuredProjectId === starterProjectId,
      };
    }
  }

  if (rawB64) {
    try {
      const decoded = Buffer.from(rawB64, 'base64').toString('utf8');
      const parsed = JSON.parse(decoded) as ServiceAccount & { project_id?: string };
      const projectId = (process.env.CARDIOLOGY_FIREBASE_PROJECT_ID || parsed.projectId || parsed.project_id || configuredProjectId).trim();
      assertSafeCardiologyTarget(projectId, configuredDatabaseId);
      return {
        configured: Boolean(parsed.clientEmail || (parsed as Record<string, unknown>).client_email) &&
          Boolean(parsed.privateKey || (parsed as Record<string, unknown>).private_key),
        source: 'FIREBASE_SERVICE_ACCOUNT_BASE64',
        serviceAccount: parsed,
        projectId,
        databaseId: configuredDatabaseId,
        isStarterTierProject: projectId === starterProjectId,
      };
    } catch {
      return {
        configured: false,
        source: 'none',
        serviceAccount: null,
        projectId: configuredProjectId,
        databaseId: configuredDatabaseId,
        isStarterTierProject: configuredProjectId === starterProjectId,
      };
    }
  }

  if (gacPath) {
    const resolved = path.resolve(gacPath);
    const exists = fs.existsSync(resolved) && fs.statSync(resolved).isFile();
    return {
      configured: exists,
      source: exists ? 'GOOGLE_APPLICATION_CREDENTIALS' : 'none',
      serviceAccount: null,
      projectId: configuredProjectId,
      databaseId: configuredDatabaseId,
      isStarterTierProject: configuredProjectId === starterProjectId,
    };
  }

  if (explicitAdc && configuredProjectId !== starterProjectId) {
    return {
      configured: true,
      source: 'explicit_adc',
      serviceAccount: null,
      projectId: configuredProjectId,
      databaseId: configuredDatabaseId,
      isStarterTierProject: false,
    };
  }

  return {
    configured: false,
    source: 'none',
    serviceAccount: null,
    projectId: configuredProjectId,
    databaseId: configuredDatabaseId,
    isStarterTierProject: configuredProjectId === starterProjectId,
  };
}

let cachedAdminApp: FirebaseAdminApp | null = null;
let cachedAdminDb: Firestore | null = null;
let lastIntegrationReport: ProductionIntegrationTestReport | null = null;

export function getLastIntegrationTestReport(): ProductionIntegrationTestReport | null {
  return lastIntegrationReport ? structuredClone(lastIntegrationReport) : null;
}

export function isLiveProductionBackendVerified(): boolean {
  const cfg = detectServerCredentialConfig();
  return Boolean(cfg.configured && lastIntegrationReport?.overallPassed && lastIntegrationReport.executedAgainstLiveFirestore);
}

export function computeAuthoritativePersistenceMode(): PersistenceMode {
  const sdkInstalled = fs.existsSync(path.resolve(ROOT_DIR, 'node_modules/firebase-admin'));
  const cfg = detectServerCredentialConfig();
  if (!sdkInstalled || !cfg.configured) {
    return 'starter_tier_limited_preview';
  }
  if (lastIntegrationReport?.overallPassed && lastIntegrationReport.executedAgainstLiveFirestore) {
    return 'production_backend_verified';
  }
  return 'production_backend_unverified';
}

export function getFirebaseAdminAdapterStatus(): FirebaseAdminAdapterStatus {
  const sdkInstalled = fs.existsSync(path.resolve(ROOT_DIR, 'node_modules/firebase-admin'));
  const cfg = detectServerCredentialConfig();
  const mode = computeAuthoritativePersistenceMode();
  const scoredEnabled = mode === 'production_backend_verified';

  let honestStatusMessage = '';
  if (!cfg.configured) {
    honestStatusMessage =
      'firebase-admin SDK is installed and adapter is ready, but NO server-side backend credentials are configured in this AI Studio Starter Tier runtime. Installing firebase-admin alone does NOT grant IAM access on gen-lang-client-0364818958. Scored learner exams remain fail-closed (HTTP 503).';
  } else if (!scoredEnabled) {
    honestStatusMessage =
      `Backend credentials detected via ${cfg.source} for project "${cfg.projectId}" (database "${cfg.databaseId}"), but isolated non-clinical production integration tests have NOT yet passed. Scored learner exams remain fail-closed until integration verification succeeds.`;
  } else {
    honestStatusMessage =
      `Authoritative Firebase Admin SDK verified against project "${cfg.projectId}" (database "${cfg.databaseId}") via live isolated non-clinical integration tests.`;
  }

  return {
    checkedAtIso: new Date().toISOString(),
    adminSdkPackageInstalled: sdkInstalled,
    credentialsConfigured: cfg.configured,
    credentialSource: cfg.source,
    configuredProjectId: cfg.projectId,
    configuredDatabaseId: cfg.databaseId,
    isStarterTierProject: cfg.isStarterTierProject,
    cardiologyNamespaceEnforced: true,
    nephrologyAccessBlocked: true,
    initialized: cachedAdminDb !== null,
    persistenceMode: mode,
    scoredLearnerExamsEnabled: scoredEnabled,
    lastIntegrationRunAtIso: lastIntegrationReport?.executedAtIso ?? null,
    lastIntegrationPassed: Boolean(lastIntegrationReport?.overallPassed),
    honestStatusMessage,
  };
}

/**
 * Lazily initializes Firebase Admin Firestore ONLY when legitimate server credentials
 * are configured. Explicitly refuses unauthorized Starter Tier IAM calls.
 */
export function getAuthoritativeCardiologyAdminFirestore(): {
  db: Firestore;
  projectId: string;
  databaseId: string;
} {
  const cfg = detectServerCredentialConfig();
  if (!cfg.configured) {
    throw new Error(
      'Authoritative server-side Firestore is unavailable: no server credentials configured (Starter Tier IAM blocks unauthorized server access).'
    );
  }
  assertSafeCardiologyTarget(cfg.projectId, cfg.databaseId);

  if (!cachedAdminApp) {
    const existing = getApps().find((a) => a.name === CARDIOLOGY_ADMIN_APP_NAME);
    if (existing) {
      cachedAdminApp = getApp(CARDIOLOGY_ADMIN_APP_NAME);
    } else if (cfg.serviceAccount) {
      cachedAdminApp = initializeApp(
        {
          credential: cert(cfg.serviceAccount),
          projectId: cfg.projectId,
        },
        CARDIOLOGY_ADMIN_APP_NAME
      );
    } else {
      cachedAdminApp = initializeApp(
        {
          credential: applicationDefault(),
          projectId: cfg.projectId,
        },
        CARDIOLOGY_ADMIN_APP_NAME
      );
    }
  }

  if (!cachedAdminDb) {
    const useNamedDb = Boolean(cfg.databaseId && cfg.databaseId !== '(default)');
    cachedAdminDb = useNamedDb
      ? getFirestore(cachedAdminApp, cfg.databaseId)
      : getFirestore(cachedAdminApp);
  }

  return {
    db: cachedAdminDb,
    projectId: cfg.projectId,
    databaseId: cfg.databaseId,
  };
}

export async function readCardiologyDocAuthoritative<T = Record<string, unknown>>(
  collectionName: string,
  docId: string
): Promise<T | null> {
  assertCardiologyNamespaceCollection(collectionName);
  const { db } = getAuthoritativeCardiologyAdminFirestore();
  const snap = await db.collection(collectionName).doc(docId).get();
  return snap.exists ? (snap.data() as T) : null;
}

export async function writeCardiologyDocWithReadback<T extends Record<string, unknown>>(
  collectionName: string,
  docId: string,
  payload: T
): Promise<T> {
  assertCardiologyNamespaceCollection(collectionName);
  const { db } = getAuthoritativeCardiologyAdminFirestore();
  const ref = db.collection(collectionName).doc(docId);
  await ref.set(payload);
  const verify = await ref.get();
  if (!verify.exists) {
    throw new Error(`Authoritative readback failed after write to ${collectionName}/${docId}.`);
  }
  return verify.data() as T;
}

export async function runCardiologyAdminTransaction<T>(
  collectionName: string,
  fn: (tx: Transaction, db: Firestore) => Promise<T>
): Promise<T> {
  assertCardiologyNamespaceCollection(collectionName);
  const { db } = getAuthoritativeCardiologyAdminFirestore();
  return db.runTransaction((tx) => fn(tx, db));
}

/**
 * Production Durable Exam Session Persistence Adapter backed by Firebase Admin Firestore.
 * Uses strict `cardio_*` collection isolation and Firestore transactions for optimistic
 * revision locking.
 */
export class FirestoreAdminDurableSessionAdapter implements DurableSessionPersistenceAdapter {
  readonly adapterKind = 'authoritative_durable_store' as const;
  private readonly collectionName: string;

  constructor(collectionName: string = DURABLE_EXAM_SESSIONS_COLLECTION) {
    assertCardiologyNamespaceCollection(collectionName);
    this.collectionName = collectionName;
  }

  async get(sessionId: string): Promise<DurableExamSessionRecord | null> {
    return readCardiologyDocAuthoritative<DurableExamSessionRecord>(
      this.collectionName,
      sessionId
    );
  }

  async listByUser(userId: string): Promise<DurableExamSessionRecord[]> {
    const { db } = getAuthoritativeCardiologyAdminFirestore();
    const snap = await db
      .collection(this.collectionName)
      .where('userId', '==', userId)
      .limit(100)
      .get();
    return snap.docs
      .map((d) => d.data() as DurableExamSessionRecord)
      .sort((a, b) => b.serverStartTimeMs - a.serverStartTimeMs);
  }

  async saveTransactional(
    sessionId: string,
    expectedRevision: number | null,
    mutate: (current: DurableExamSessionRecord | null) => DurableExamSessionRecord
  ): Promise<DurableExamSessionRecord> {
    return runCardiologyAdminTransaction(this.collectionName, async (tx, db) => {
      const ref = db.collection(this.collectionName).doc(sessionId);
      const snap = await tx.get(ref);
      const existing = snap.exists ? (snap.data() as DurableExamSessionRecord) : null;

      if (expectedRevision !== null) {
        if (!existing) {
          throw new DurableExamHttpError('Exam session not found.', 404, 'SESSION_NOT_FOUND');
        }
        if (existing.revision !== expectedRevision) {
          throw new DurableExamHttpError(
            `Conflicting concurrent session update detected (expected revision ${expectedRevision}, authoritative revision is ${existing.revision}).`,
            409,
            'REVISION_CONFLICT'
          );
        }
      }

      const next = mutate(existing ? structuredClone(existing) : null);
      tx.set(ref, next);
      return structuredClone(next);
    });
  }

  size(): number {
    return -1; // Authoritative remote store; not bounded by local RAM map
  }
}

/**
 * Executes the 13-check isolated non-clinical production integration suite against
 * `cardio_ops_integration_probes`.
 *
 * CRITICAL:
 * - NEVER fabricates a pass when backend credentials are absent.
 * - NEVER writes to clinical collections (`cardio_questions`, `cardio_*_cases`, etc.).
 * - Cleans up its synthetic non-clinical probe docs after execution.
 * - Transitions `persistenceMode` to `production_backend_verified` ONLY if ALL 13
 *   live Firestore checks pass.
 */
export async function runIsolatedProductionIntegrationTests(): Promise<ProductionIntegrationTestReport> {
  const runId = `int_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
  const executedAtIso = new Date().toISOString();
  const cfg = detectServerCredentialConfig();

  const checkNames: Array<[string, string, ProductionIntegrationCheckResult['category']]> = [
    ['firestore_write', 'Authoritative Firestore Write (Isolated Probe)', 'firestore_io'],
    ['firestore_read', 'Authoritative Firestore Read', 'firestore_io'],
    ['server_readback', 'Authoritative Server Readback Integrity', 'firestore_io'],
    ['transactional_update', 'Firestore Transactional Revision Increment', 'transactions'],
    ['session_creation', 'Durable Exam Session Creation', 'session_lifecycle'],
    ['answer_submission', 'Authenticated Answer Submission', 'session_lifecycle'],
    ['duplicate_submission', 'Duplicate Idempotency Key Replay Protection', 'session_lifecycle'],
    ['restart_recovery_fresh_instance', 'Fresh Manager Instance Recovery (Simulated Restart)', 'restart_recovery'],
    ['session_recovery_state', 'Recovered Session State & Deadline Integrity', 'restart_recovery'],
    ['authoritative_grading', 'Authoritative Server-Side Grading & Idempotent Final Submit', 'session_lifecycle'],
    ['cross_user_rejection', 'Cross-User Ownership Access Rejection (HTTP 403)', 'security_isolation'],
    ['stale_revision_rejection', 'Stale Revision Conflict Rejection (HTTP 409)', 'transactions'],
    ['answer_leakage_prevention', 'Answer-Free Client Projection Zero-Leakage Check', 'security_isolation'],
  ];

  if (!cfg.configured) {
    const report: ProductionIntegrationTestReport = {
      runId,
      executedAtIso,
      executedAgainstLiveFirestore: false,
      isolatedTestNamespace: ISOLATED_INTEGRATION_TEST_COLLECTION,
      clinicalCollectionsTouched: false,
      overallPassed: false,
      resultingPersistenceMode: 'starter_tier_limited_preview',
      scoredLearnerExamsEnabled: false,
      blockerReason:
        'Cannot execute live Firestore integration tests: no authorized server credentials are configured in this AI Studio Starter Tier environment. Configure a user-owned Firebase Spark project service account on an external free host (e.g., Render or Railway) and re-run this verification.',
      checks: checkNames.map(([id, name, category]) => ({
        id,
        name,
        category,
        passed: false,
        executedAgainstLiveFirestore: false,
        detail: 'Not executed — blocked by missing authorized backend credentials (fail-closed).',
      })),
    };
    lastIntegrationReport = report;
    return report;
  }

  const checks: ProductionIntegrationCheckResult[] = [];
  const probeDocId = `probe_${runId}`;
  const cleanupIds: string[] = [probeDocId];

  try {
    const { db } = getAuthoritativeCardiologyAdminFirestore();

    // 1–3. Write, Read, Readback
    const writePayload = {
      id: probeDocId,
      runId,
      nonClinicalProbe: true,
      counter: 1,
      createdAtIso: executedAtIso,
    };
    const readback = await writeCardiologyDocWithReadback(
      ISOLATED_INTEGRATION_TEST_COLLECTION,
      probeDocId,
      writePayload
    );
    const directRead = await readCardiologyDocAuthoritative<typeof writePayload>(
      ISOLATED_INTEGRATION_TEST_COLLECTION,
      probeDocId
    );
    checks.push({
      id: 'firestore_write',
      name: 'Authoritative Firestore Write (Isolated Probe)',
      category: 'firestore_io',
      passed: Boolean(readback && readback.runId === runId),
      executedAgainstLiveFirestore: true,
      detail: `Wrote isolated non-clinical probe ${ISOLATED_INTEGRATION_TEST_COLLECTION}/${probeDocId}.`,
    });
    checks.push({
      id: 'firestore_read',
      name: 'Authoritative Firestore Read',
      category: 'firestore_io',
      passed: Boolean(directRead && directRead.id === probeDocId),
      executedAgainstLiveFirestore: true,
      detail: 'Authoritative Firestore document read succeeded.',
    });
    checks.push({
      id: 'server_readback',
      name: 'Authoritative Server Readback Integrity',
      category: 'firestore_io',
      passed: directRead?.counter === 1 && readback.counter === 1,
      executedAgainstLiveFirestore: true,
      detail: 'Readback payload matched written probe deterministically.',
    });

    // 4. Transactional update
    const txResult = await runCardiologyAdminTransaction(
      ISOLATED_INTEGRATION_TEST_COLLECTION,
      async (tx, firestore) => {
        const ref = firestore.collection(ISOLATED_INTEGRATION_TEST_COLLECTION).doc(probeDocId);
        const snap = await tx.get(ref);
        const currentCounter = Number((snap.data() as { counter?: number } | undefined)?.counter || 0);
        tx.update(ref, { counter: currentCounter + 1 });
        return currentCounter + 1;
      }
    );
    checks.push({
      id: 'transactional_update',
      name: 'Firestore Transactional Revision Increment',
      category: 'transactions',
      passed: txResult === 2,
      executedAgainstLiveFirestore: true,
      detail: `Transactional increment verified (counter=${txResult}).`,
    });

    // 5–13. Durable Exam Lifecycle against live Firestore via isolated test collection
    const adapter1 = new FirestoreAdminDurableSessionAdapter(ISOLATED_INTEGRATION_TEST_COLLECTION);
    const manager1 = new DurableExamSessionManager(adapter1, () => 'production_backend_verified');
    const ownerUid = `probe_user_${runId}`;
    const otherUid = `probe_other_${runId}`;

    const started = await manager1.createSession({
      userId: ownerUid,
      examType: 'evidence_interpretation',
      isAdminCaller: false,
      isAdminPreview: false,
      durationSeconds: 600,
      questions: [
        { questionId: 'probe_q1', version: 1, optionCount: 5, correctCanonicalIndex: 2, optionOrder: [0, 1, 2, 3, 4] },
        { questionId: 'probe_q2', version: 1, optionCount: 5, correctCanonicalIndex: 4, optionOrder: [0, 1, 2, 3, 4] },
      ],
    });
    cleanupIds.push(started.sessionId);

    checks.push({
      id: 'session_creation',
      name: 'Durable Exam Session Creation',
      category: 'session_lifecycle',
      passed: Boolean(started.sessionId && started.revision === 1),
      executedAgainstLiveFirestore: true,
      detail: `Created durable session ${started.sessionId} at revision ${started.revision}.`,
    });

    // 6. Answer submission
    const afterAnswer = await manager1.saveAnswer({
      sessionId: started.sessionId,
      callerUid: ownerUid,
      questionId: 'probe_q1',
      selectedDisplayIndex: 2,
      expectedRevision: started.revision,
      idempotencyKey: `idem_ans_${runId}`,
    });
    checks.push({
      id: 'answer_submission',
      name: 'Authenticated Answer Submission',
      category: 'session_lifecycle',
      passed: afterAnswer.revision === 2 && afterAnswer.submittedAnswers.probe_q1 === 2,
      executedAgainstLiveFirestore: true,
      detail: `Answer recorded at revision ${afterAnswer.revision}.`,
    });

    // 7. Duplicate submission protection
    const duplicateReply = await manager1.saveAnswer({
      sessionId: started.sessionId,
      callerUid: ownerUid,
      questionId: 'probe_q1',
      selectedDisplayIndex: 2,
      expectedRevision: started.revision,
      idempotencyKey: `idem_ans_${runId}`,
    });
    checks.push({
      id: 'duplicate_submission',
      name: 'Duplicate Idempotency Key Replay Protection',
      category: 'session_lifecycle',
      passed: duplicateReply.revision === afterAnswer.revision,
      executedAgainstLiveFirestore: true,
      detail: 'Idempotent replay returned identical state without advancing revision.',
    });

    // 11. Cross-user access rejection
    let crossUserBlocked = false;
    try {
      await manager1.recoverSession({ sessionId: started.sessionId, callerUid: otherUid });
    } catch (e) {
      crossUserBlocked = e instanceof DurableExamHttpError && e.statusCode === 403;
    }
    checks.push({
      id: 'cross_user_rejection',
      name: 'Cross-User Ownership Access Rejection (HTTP 403)',
      category: 'security_isolation',
      passed: crossUserBlocked,
      executedAgainstLiveFirestore: true,
      detail: 'Cross-user read rejected with HTTP 403.',
    });

    // 12. Stale revision rejection
    let staleBlocked = false;
    try {
      await manager1.saveAnswer({
        sessionId: started.sessionId,
        callerUid: ownerUid,
        questionId: 'probe_q2',
        selectedDisplayIndex: 4,
        expectedRevision: 1, // stale
        idempotencyKey: `idem_stale_${runId}`,
      });
    } catch (e) {
      staleBlocked = e instanceof DurableExamHttpError && e.statusCode === 409;
    }
    checks.push({
      id: 'stale_revision_rejection',
      name: 'Stale Revision Conflict Rejection (HTTP 409)',
      category: 'transactions',
      passed: staleBlocked,
      executedAgainstLiveFirestore: true,
      detail: 'Stale expectedRevision rejected atomically with HTTP 409.',
    });

    // 8–9. Fresh manager instance recovery (simulating zero-RAM process restart against Firestore)
    const adapter2 = new FirestoreAdminDurableSessionAdapter(ISOLATED_INTEGRATION_TEST_COLLECTION);
    const manager2 = new DurableExamSessionManager(adapter2, () => 'production_backend_verified');
    const recovered = await manager2.recoverSession({
      sessionId: started.sessionId,
      callerUid: ownerUid,
    });
    checks.push({
      id: 'restart_recovery_fresh_instance',
      name: 'Fresh Manager Instance Recovery (Simulated Restart)',
      category: 'restart_recovery',
      passed: recovered.sessionId === started.sessionId && recovered.revision >= 2,
      executedAgainstLiveFirestore: true,
      detail: 'Fresh zero-memory manager recovered session from authoritative Firestore.',
    });
    checks.push({
      id: 'session_recovery_state',
      name: 'Recovered Session State & Deadline Integrity',
      category: 'restart_recovery',
      passed:
        recovered.submittedAnswers.probe_q1 === 2 &&
        recovered.authoritativeDeadlineMs === started.authoritativeDeadlineMs,
      executedAgainstLiveFirestore: true,
      detail: 'Recovered answers and server-authoritative deadline matched exactly.',
    });

    // 13. Answer leakage prevention on projected client record
    const rawRec = await adapter2.get(started.sessionId);
    const projected = rawRec ? projectDurableSessionForClient(rawRec) : null;
    const projectedJson = JSON.stringify(projected || {});
    const noLeak =
      Boolean(projected) &&
      !projectedJson.includes('protectedAnswerKeyByQuestionId') &&
      !projectedJson.includes('optionOrderByQuestionId');
    checks.push({
      id: 'answer_leakage_prevention',
      name: 'Answer-Free Client Projection Zero-Leakage Check',
      category: 'security_isolation',
      passed: noLeak,
      executedAgainstLiveFirestore: true,
      detail: 'Projected client payload contains zero protected answer keys or option permutations.',
    });

    // 10. Authoritative grading
    const submitRes = await manager2.submitSession({
      sessionId: started.sessionId,
      callerUid: ownerUid,
    });
    const finalized = submitRes.session;
    checks.push({
      id: 'authoritative_grading',
      name: 'Authoritative Server-Side Grading & Idempotent Final Submit',
      category: 'session_lifecycle',
      passed:
        finalized.submissionStatus === 'submitted' &&
        finalized.gradingStatus === 'graded' &&
        finalized.finalResult?.correctCount === 1 &&
        finalized.finalResult?.scoredQuestions === 2,
      executedAgainstLiveFirestore: true,
      detail: `Server graded session deterministically (${finalized.finalResult?.correctCount}/${finalized.finalResult?.scoredQuestions}).`,
    });

    // Best-effort cleanup of synthetic probe docs in isolated namespace
    for (const docId of cleanupIds) {
      await db.collection(ISOLATED_INTEGRATION_TEST_COLLECTION).doc(docId).delete().catch(() => undefined);
    }

    const allPassed = checks.every((c) => c.passed);
    const report: ProductionIntegrationTestReport = {
      runId,
      executedAtIso,
      executedAgainstLiveFirestore: true,
      isolatedTestNamespace: ISOLATED_INTEGRATION_TEST_COLLECTION,
      clinicalCollectionsTouched: false,
      overallPassed: allPassed,
      resultingPersistenceMode: allPassed
        ? 'production_backend_verified'
        : 'production_backend_unverified',
      scoredLearnerExamsEnabled: allPassed,
      checks,
      blockerReason: allPassed ? null : 'One or more live Firestore integration checks failed.',
    };
    lastIntegrationReport = report;
    return report;
  } catch (err) {
    const cleanErr = sanitiseAdminErrorMessage(err);
    const report: ProductionIntegrationTestReport = {
      runId,
      executedAtIso,
      executedAgainstLiveFirestore: false,
      isolatedTestNamespace: ISOLATED_INTEGRATION_TEST_COLLECTION,
      clinicalCollectionsTouched: false,
      overallPassed: false,
      resultingPersistenceMode: 'production_backend_unverified',
      scoredLearnerExamsEnabled: false,
      blockerReason: `Live Firestore integration check failed: ${cleanErr}`,
      checks:
        checks.length > 0
          ? checks
          : checkNames.map(([id, name, category]) => ({
              id,
              name,
              category,
              passed: false,
              executedAgainstLiveFirestore: false,
              detail: cleanErr,
            })),
    };
    lastIntegrationReport = report;
    return report;
  }
}
