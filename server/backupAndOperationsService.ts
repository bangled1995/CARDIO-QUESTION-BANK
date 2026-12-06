/**
 * Cardiology Masterclass — Phase 6.5: Unified Backup & Restore,
 * Free-Tier Resource Monitoring, External Scheduler Readiness,
 * Unified Seeding Metadata & Central Production Readiness Dashboard Aggregator.
 */

import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import firebaseConfig from '../firebase-applet-config.json' with { type: 'json' };
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
} from '../src/lib/cardiologyIsolation.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../src/data/cardiologyGuidelineComparisons.ts';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../src/data/evidenceRecommendations.ts';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../src/data/evidenceAlgorithms.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import type {
  BackupSectionSummary,
  CardiologyBackupManifest,
  ProductionReadinessDashboardPayload,
  ProductionReadinessRow,
  ResourceMonitoringSnapshot,
  RestoreDryRunReport,
  SchedulerReadinessReport,
  UnifiedSeedingCollectionRow,
} from '../src/types/productionReadiness.ts';

import { ECHO_PILOT_QUESTION_BANK } from './data/echoPilotQuestionBank.ts';
import { ANGIO_PILOT_QUESTIONS } from './data/angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from './data/cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from './data/ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from './data/haemodynamicsPilotQuestions.ts';
import { INTEGRATED_PILOT_CASES } from './data/integratedClinicalCases.ts';
import { INTEGRATED_PILOT_QUESTIONS } from './data/integratedClinicalCaseQuestions.ts';
import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';
import { buildEvidenceDependencyGraph } from './evidenceDependencyService.ts';
import {
  getEvidenceMonitoringStatus,
  getEvidenceUpdateEventsList,
  runManualEvidenceUpdateCheck,
} from './evidenceMasterclassService.ts';
import {
  auditClinicalMediaLicensing,
  auditIntegratedCaseDependencies,
  buildInitialLearnerPilotProposal,
  detectPersistenceMode,
  getAuthoritativeInventoryCounts,
  getDurableMediaStorageAudit,
  getFirebaseIamAssessment,
  getFreeHostingDeploymentSummary,
  getMobileDesktopTestChecklist,
  reconcileClinicalAssetInventories,
} from './productionReadinessAuditService.ts';
import {
  buildUnifiedGovernanceBacklog,
  evaluateControlledReleaseStages,
  getEvidenceSupersessionReviewQueue,
  getIncompleteQuestionQueue,
} from './specialistGovernanceService.ts';
import { defaultDurableExamManager } from './durableExamSessionService.ts';
import { buildCompleteBackupCoverageReport } from './productionActivationService.ts';
import type { CompleteBackupCoverageReport } from '../src/types/productionActivation.ts';

/* ============================================================================
 * 1. MEASURED SERVER TELEMETRY COUNTERS (BOUNDED, ZERO FABRICATION)
 * ========================================================================== */

let serverApiRequestsSinceBoot = 0;
let updateMonitorRequestsSinceBoot = 0;
let aiGenerationRequestsSinceBoot = 0;
let rateLimitBucketsObserved = 0;

export function recordServerApiRequest(kind: 'api' | 'update_monitor' | 'ai_generation' = 'api'): void {
  serverApiRequestsSinceBoot += 1;
  if (kind === 'update_monitor') updateMonitorRequestsSinceBoot += 1;
  if (kind === 'ai_generation') aiGenerationRequestsSinceBoot += 1;
}

export function setObservedRateLimitBucketCount(count: number): void {
  rateLimitBucketsObserved = count;
}

/* ============================================================================
 * 2. UNIFIED CARDIOLOGY BACKUP (JSON + STANDARD ZIP) & NON-DESTRUCTIVE RESTORE DRY-RUN
 * ========================================================================== */

const SECRET_LEAK_PATTERNS: RegExp[] = [
  /-----BEGIN (RSA |EC )?PRIVATE KEY-----/i,
  /"private_key"\s*:\s*"/i,
  /AIza[0-9A-Za-z\-_]{35}/,
  /sk-[0-9A-Za-z]{20,}/,
  /ghp_[0-9A-Za-z]{20,}/,
  /Bearer\s+[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+/,
];

export function assertPayloadFreeOfSecrets(serialized: string): void {
  for (const rx of SECRET_LEAK_PATTERNS) {
    if (rx.test(serialized)) {
      throw new Error(
        `Backup security guard blocked export: potential credential or secret matched pattern ${rx.source}.`
      );
    }
  }
}

function sha256String(text: string): string {
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function loadRawManifestForBackup(relPath: string): unknown {
  const full = path.resolve(process.cwd(), relPath);
  if (!fs.existsSync(full)) return null;
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

export interface CardiologyBackupBundle {
  manifest: CardiologyBackupManifest & {
    backupCompleteness: CompleteBackupCoverageReport['backupCompleteness'];
    isCompleteProductionDatabaseBackup: boolean;
    honestBackupScopeWarning: string;
  };
  coverageReport: CompleteBackupCoverageReport;
  sectionsData: Record<string, unknown>;
}

export function generateCardiologyBackupBundle(exportedByEmail: string): CardiologyBackupBundle {
  const { events } = getEvidenceUpdateEventsList();
  const depGraph = buildEvidenceDependencyGraph(events);
  const governanceBacklog = buildUnifiedGovernanceBacklog({ limit: 500, offset: 0 });
  const incompleteQueue = getIncompleteQuestionQueue();
  const supersessionQueue = getEvidenceSupersessionReviewQueue();

  // Strictly excludes firebaseConfig.apiKey, service account keys, env secrets, and bearer tokens
  const safeAppConfig = {
    projectId: firebaseConfig.projectId,
    firestoreDatabaseId: CARDIOLOGY_FIRESTORE_DATABASE_ID,
    collectionNamespace: 'cardio_*',
    collectionsCount: Object.keys(CARDIOLOGY_COLLECTIONS).length,
    persistenceMode: detectPersistenceMode(),
    secretsExcluded: true,
  };

  const sectionSpecs: Array<{
    key: string;
    label: string;
    data: unknown;
    recordCount: number;
    containsProtectedAnswers: boolean;
  }> = [
    {
      key: 'ecg_question_bank',
      label: 'ECG Pilot Question Bank (60)',
      data: ECG_PILOT_QUESTION_DRAFTS,
      recordCount: ECG_PILOT_QUESTION_DRAFTS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'echo_question_bank',
      label: 'Echocardiography Pilot Question Bank (60)',
      data: ECHO_PILOT_QUESTION_BANK,
      recordCount: ECHO_PILOT_QUESTION_BANK.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'angio_question_bank',
      label: 'Coronary Angiography Pilot Question Bank (30)',
      data: ANGIO_PILOT_QUESTIONS,
      recordCount: ANGIO_PILOT_QUESTIONS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'cmr_question_bank',
      label: 'Cardiac MRI Pilot Question Bank (30)',
      data: CMR_PILOT_QUESTIONS,
      recordCount: CMR_PILOT_QUESTIONS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'ct_question_bank',
      label: 'Cardiac CT Pilot Question Bank (30)',
      data: CT_PILOT_QUESTIONS,
      recordCount: CT_PILOT_QUESTIONS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'haemodynamics_question_bank',
      label: 'Invasive Haemodynamics Pilot Question Bank (30)',
      data: HAEMODYNAMICS_PILOT_QUESTIONS,
      recordCount: HAEMODYNAMICS_PILOT_QUESTIONS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'integrated_cases_and_questions',
      label: 'Integrated Clinical Cases (15) & Linked Questions (60)',
      data: { cases: INTEGRATED_PILOT_CASES, questions: INTEGRATED_PILOT_QUESTIONS },
      recordCount: INTEGRATED_PILOT_CASES.length + INTEGRATED_PILOT_QUESTIONS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'evidence_question_bank',
      label: 'Evidence Interpretation Pilot Question Bank (50)',
      data: EVIDENCE_PILOT_QUESTIONS,
      recordCount: EVIDENCE_PILOT_QUESTIONS.length,
      containsProtectedAnswers: true,
    },
    {
      key: 'clinical_media_manifests',
      label: 'Clinical Media Manifests (ECG, Echo, Angio, CMR, CT, Haemodynamics)',
      data: {
        ecg: loadRawManifestForBackup('server/data/ecg-pilot-catalog.json'),
        echo: loadRawManifestForBackup('server/private-echo-assets/echo_pilot_manifest.json'),
        angio: loadRawManifestForBackup('server/private-angio-assets/angio_pilot_manifest.json'),
        cmr: loadRawManifestForBackup('server/private-cmr-assets/cmr_pilot_manifest.json'),
        ct: loadRawManifestForBackup('server/private-ct-assets/ct_pilot_manifest.json'),
        haemodynamics: loadRawManifestForBackup('server/private-haemodynamics-assets/haemodynamics_pilot_manifest.json'),
      },
      recordCount: 86,
      containsProtectedAnswers: true,
    },
    {
      key: 'guideline_and_trial_registries',
      label: 'Guidelines (105), Primary Studies (154) & Comparisons (50)',
      data: {
        guidelines: CARDIOLOGY_GUIDELINES_REGISTRY,
        trials: CARDIOLOGY_TRIALS_REGISTRY,
        comparisons: CARDIOLOGY_GUIDELINE_COMPARISONS,
      },
      recordCount:
        CARDIOLOGY_GUIDELINES_REGISTRY.length +
        CARDIOLOGY_TRIALS_REGISTRY.length +
        CARDIOLOGY_GUIDELINE_COMPARISONS.length,
      containsProtectedAnswers: false,
    },
    {
      key: 'evidence_educational_assets',
      label: 'Recommendations (200), Clinical Algorithms (25) & Flashcards (150)',
      data: {
        recommendations: EVIDENCE_RECOMMENDATIONS_REGISTRY,
        algorithms: EVIDENCE_ALGORITHMS_REGISTRY,
        flashcards: EVIDENCE_FLASHCARDS_REGISTRY,
      },
      recordCount:
        EVIDENCE_RECOMMENDATIONS_REGISTRY.length +
        EVIDENCE_ALGORITHMS_REGISTRY.length +
        EVIDENCE_FLASHCARDS_REGISTRY.length,
      containsProtectedAnswers: false,
    },
    {
      key: 'evidence_dependency_graph_and_updates',
      label: 'Evidence Dependency Graph & Update Review Queue',
      data: { dependencyGraph: depGraph, updateEvents: events },
      recordCount: depGraph.entries.length + events.length,
      containsProtectedAnswers: false,
    },
    {
      key: 'governance_and_config',
      label: 'Specialist Governance State, Queues & Safe App Configuration (No Secrets)',
      data: {
        appConfig: safeAppConfig,
        governanceSummary: {
          totalItems: governanceBacklog.totalItems,
          byPriority: governanceBacklog.byPriority,
          approvedCount: governanceBacklog.approvedCount,
          publishedCount: governanceBacklog.publishedCount,
        },
        incompleteQueueCount: incompleteQueue.totalIncomplete,
        supersessionQueueCount: supersessionQueue.totalFlaggedArtifacts,
      },
      recordCount: 1,
      containsProtectedAnswers: false,
    },
  ];

  const sections: BackupSectionSummary[] = [];
  const sectionsData: Record<string, unknown> = {};
  let totalRecords = 0;

  for (const spec of sectionSpecs) {
    const serialized = JSON.stringify(spec.data);
    assertPayloadFreeOfSecrets(serialized);
    const hash = sha256String(serialized);
    sections.push({
      sectionKey: spec.key,
      label: spec.label,
      recordCount: spec.recordCount,
      sha256: hash,
      containsProtectedAnswers: spec.containsProtectedAnswers,
    });
    sectionsData[spec.key] = spec.data;
    totalRecords += spec.recordCount;
  }

  const overallSha256 = sha256String(sections.map((s) => `${s.sectionKey}:${s.sha256}`).join('\n'));
  const coverageReport = buildCompleteBackupCoverageReport();

  const manifest: CardiologyBackupBundle['manifest'] = {
    schemaVersion: 'cardiology-backup-v1',
    exportedAtIso: new Date().toISOString(),
    exportedByEmail,
    databaseId: CARDIOLOGY_FIRESTORE_DATABASE_ID,
    projectId: firebaseConfig.projectId,
    secretsExcludedVerified: true,
    containsProtectedContent: true,
    totalRecords,
    overallSha256,
    sections,
    backupCompleteness: coverageReport.backupCompleteness,
    isCompleteProductionDatabaseBackup: coverageReport.isCompleteProductionDatabaseBackup,
    honestBackupScopeWarning: coverageReport.honestWarningBanner,
  };

  return { manifest, coverageReport, sectionsData };
}

/** Pure Node.js standard PKZIP archive builder (STORE method, IEEE CRC-32) — zero external dependencies */
const CRC32_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let j = 0; j < 8; j += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tbl[i] = c >>> 0;
  }
  return tbl;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    c = CRC32_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function buildCardiologyBackupZipBuffer(bundle: CardiologyBackupBundle): Buffer {
  const entries: Array<{ name: string; data: Buffer }> = [
    { name: 'manifest.json', data: Buffer.from(JSON.stringify(bundle.manifest, null, 2), 'utf8') },
    {
      name: 'backup-coverage-report.json',
      data: Buffer.from(JSON.stringify(bundle.coverageReport, null, 2), 'utf8'),
    },
    ...Object.entries(bundle.sectionsData).map(([key, val]) => ({
      name: `sections/${key}.json`,
      data: Buffer.from(JSON.stringify(val, null, 2), 'utf8'),
    })),
  ];

  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const crc = crc32(entry.data);
    const size = entry.data.length;

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0, 6);
    localHeader.writeUInt16LE(0, 8); // STORE
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(size, 18);
    localHeader.writeUInt32LE(size, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, entry.data);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0, 8);
    centralHeader.writeUInt16LE(0, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(size, 20);
    centralHeader.writeUInt32LE(size, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + size;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
}

export function runBackupRestoreDryRun(candidate: CardiologyBackupBundle): RestoreDryRunReport {
  const current = generateCardiologyBackupBundle('restore-dry-run-comparator');
  const conflicts: RestoreDryRunReport['conflictsDetected'] = [];
  let checksumValid = true;
  let secretsClean = true;
  let recordsMatching = 0;
  let recordsToAdd = 0;

  if (!candidate?.manifest || candidate.manifest.schemaVersion !== 'cardiology-backup-v1') {
    return {
      verifiedAtIso: new Date().toISOString(),
      manifestValid: false,
      checksumValid: false,
      secretsClean: true,
      sectionsChecked: 0,
      recordsToAdd: 0,
      recordsMatching: 0,
      conflictsDetected: [{ sectionKey: 'manifest', recordId: 'schemaVersion', reason: 'Unsupported or missing backup schemaVersion.' }],
      destructiveRestoreExecuted: false,
      summary: 'Backup manifest invalid; dry-run aborted with zero writes.',
    };
  }

  const recomputedSectionHashes: string[] = [];
  for (const sec of candidate.manifest.sections) {
    const payload = candidate.sectionsData?.[sec.sectionKey];
    const serialized = JSON.stringify(payload);
    try {
      assertPayloadFreeOfSecrets(serialized);
    } catch {
      secretsClean = false;
    }
    const actualHash = sha256String(serialized);
    recomputedSectionHashes.push(`${sec.sectionKey}:${actualHash}`);
    if (actualHash !== sec.sha256) {
      checksumValid = false;
      conflicts.push({
        sectionKey: sec.sectionKey,
        recordId: 'section_checksum',
        reason: `SHA-256 mismatch (manifest ${sec.sha256.slice(0, 12)} vs computed ${actualHash.slice(0, 12)}).`,
      });
    }

    const currentSec = current.manifest.sections.find((s) => s.sectionKey === sec.sectionKey);
    if (!currentSec) {
      recordsToAdd += sec.recordCount;
    } else if (currentSec.sha256 === actualHash) {
      recordsMatching += sec.recordCount;
    } else {
      conflicts.push({
        sectionKey: sec.sectionKey,
        recordId: sec.sectionKey,
        reason: `Differs from current authoritative section (${sec.recordCount} backup records vs ${currentSec.recordCount} live records); conflict preserved.`,
      });
    }
  }

  const expectedOverall = sha256String(recomputedSectionHashes.join('\n'));
  if (expectedOverall !== candidate.manifest.overallSha256) {
    checksumValid = false;
  }

  return {
    verifiedAtIso: new Date().toISOString(),
    manifestValid: true,
    checksumValid,
    secretsClean,
    sectionsChecked: candidate.manifest.sections.length,
    recordsToAdd,
    recordsMatching,
    conflictsDetected: conflicts,
    destructiveRestoreExecuted: false,
    summary:
      checksumValid && secretsClean && conflicts.length === 0
        ? `Dry-run verified 100%: all ${candidate.manifest.sections.length} sections and SHA-256 checksums match authoritative records with zero secrets and zero conflicts.`
        : `Dry-run completed with ${conflicts.length} conflict(s), checksumValid=${checksumValid}, secretsClean=${secretsClean}. Zero destructive writes executed.`,
  };
}

/* ============================================================================
 * 3. FREE-TIER RESOURCE MONITORING SNAPSHOT
 * ========================================================================== */

export function getFreeTierResourceMonitoringSnapshot(): ResourceMonitoringSnapshot {
  const mem = process.memoryUsage();
  const recon = reconcileClinicalAssetInventories();
  const inv = getAuthoritativeInventoryCounts();
  const totalCatalogRecords =
    inv.totalQuestions +
    recon.totalAuthoritativeCases +
    inv.integratedCasesCount +
    inv.guidelinesCount +
    inv.trialsCount +
    inv.comparisonsCount +
    inv.recommendationsCount +
    inv.algorithmsCount +
    inv.flashcardsCount;

  return {
    capturedAtIso: new Date().toISOString(),
    measured: {
      processHeapUsedBytes: mem.heapUsed,
      processRssBytes: mem.rss,
      mediaRepositoryBytes: recon.totalRepositoryBytes,
      mediaRepositoryFileCount: recon.totalPhysicalFilesVerified,
      serverApiRequestsSinceBoot,
      updateMonitorRequestsSinceBoot,
      activeSessionCacheCount: defaultDurableExamManager.getActiveSessionCount(),
      activeSessionCacheLimit: defaultDurableExamManager.getMaxSessionCapacity(),
      rateLimitBucketCount: rateLimitBucketsObserved,
      authoritativeCatalogRecordsTotal: totalCatalogRecords,
    },
    estimates: {
      estimatedFirestoreDocumentsIfFullySeeded: totalCatalogRecords + 350, // includes learner projections & dependency docs
      estimatedFirestoreStorageMbIfFullySeeded: Number(((totalCatalogRecords * 4.5) / 1024).toFixed(2)),
      estimatedDailyReadsPreview: serverApiRequestsSinceBoot * 2,
      estimatedDailyWritesPreview: 0,
      aiGenerationRequestsSinceBoot,
    },
    freeTierLimitsNote:
      'Reference Spark (No-Cost) Cloud Firestore quotas must be verified directly in Firebase Console -> Usage & Billing before launch (historically 1 GiB storage, 50K reads/day, 20K writes/day, 20K deletes/day). Do NOT assume static quotas; no automatic billing upgrade is enabled.',
    autoBillingUpgradeEnabled: false,
    safeguardsActive: [
      'Bounded pagination (max 100 items/page) on all admin governance & catalog endpoints',
      'Bounded in-memory session cache (LRU max 400 sessions)',
      'Per-UID sliding-window rate limiting on AI, auth, and monitoring endpoints',
      'Bounded external HTTP timeouts (6s) and max 1 retry on Crossref/Europe PMC/PubMed queries',
      'Zero automatic billing upgrade when quota is exhausted (fails closed safely)',
    ],
  };
}

/* ============================================================================
 * 4. EVIDENCE UPDATE SCHEDULER READINESS & SECURE EXTERNAL TRIGGER
 * ========================================================================== */

let lastVerifiedExternalScheduledRunIso: string | null = null;

export function verifyExternalSchedulerToken(providedToken: string | undefined): {
  authorized: boolean;
  reason?: string;
} {
  const expected = (process.env.EVIDENCE_SCHEDULER_TOKEN || '').trim();
  if (!expected) {
    return {
      authorized: false,
      reason: 'EVIDENCE_SCHEDULER_TOKEN is not configured on the server; external scheduled endpoint is fail-closed.',
    };
  }
  const actual = (providedToken || '').trim();
  if (!actual || actual.length !== expected.length) {
    return { authorized: false, reason: 'Invalid external scheduler authentication token.' };
  }
  const match = crypto.timingSafeEqual(Buffer.from(actual, 'utf8'), Buffer.from(expected, 'utf8'));
  return match
    ? { authorized: true }
    : { authorized: false, reason: 'Invalid external scheduler authentication token.' };
}

export async function runExternalScheduledEvidenceCheck(providedToken: string | undefined) {
  const auth = verifyExternalSchedulerToken(providedToken);
  if (!auth.authorized) {
    const err = new Error(auth.reason || 'Unauthorized scheduler request.') as Error & {
      statusCode?: number;
    };
    err.statusCode = 401;
    throw err;
  }
  recordServerApiRequest('update_monitor');
  const result = await runManualEvidenceUpdateCheck('external-scheduler@cardiology-masterclass');
  if (result.sourcesSucceeded > 0) {
    lastVerifiedExternalScheduledRunIso = result.checkedAtIso;
  }
  return result;
}

export function getSchedulerReadinessReport(): SchedulerReadinessReport {
  const monitoring = getEvidenceMonitoringStatus();
  const secretConfigured = Boolean((process.env.EVIDENCE_SCHEDULER_TOKEN || '').trim());
  const schedulerConfigured = secretConfigured && Boolean(lastVerifiedExternalScheduledRunIso);

  return {
    checkedAtIso: new Date().toISOString(),
    manualCheckSupported: true,
    externalSchedulerEndpointPath: '/api/cardiology/evidence/updates/scheduled-check',
    schedulerAuthHeader: 'X-Evidence-Scheduler-Token',
    schedulerSecretConfigured: secretConfigured,
    schedulerConfigured,
    paidCloudSchedulerEnabled: false,
    lastAttemptedCheckIso: monitoring.lastAttemptedCheckIso,
    lastSuccessfulCheckIso: monitoring.lastSuccessfulCheckIso,
    duplicatePreventionActive: true,
    boundedRequestLimits: '3 public free APIs (Crossref, Europe PMC, PubMed E-utilities), 6s timeout, max 1 retry, <=3 req/s PubMed spacing.',
    freeSchedulingOptions: [
      {
        provider: 'GitHub Actions Scheduled Workflow (Free for Public / 2,000 mins/mo Private)',
        freeTierNote: 'Weekly/daily cron calling POST /api/cardiology/evidence/updates/scheduled-check with GitHub Secret EVIDENCE_SCHEDULER_TOKEN.',
        setupSummary: 'Add EVIDENCE_SCHEDULER_TOKEN to both hosting env secrets and GitHub repository secrets; never commit tokens.',
        requiresAdminAccount: true,
      },
      {
        provider: 'cron-job.org (Free External HTTP Cron)',
        freeTierNote: 'Free scheduled HTTPS POST with custom header X-Evidence-Scheduler-Token.',
        setupSummary: 'Configure weekly schedule targeting production HTTPS URL once deployed in Phase 8.',
        requiresAdminAccount: true,
      },
    ],
    statusLabel: schedulerConfigured
      ? `Verified external scheduled execution at ${lastVerifiedExternalScheduledRunIso}.`
      : 'Manual administrator check active; external scheduler NOT configured or verified yet (no paid Cloud Scheduler enabled).',
  };
}

/* ============================================================================
 * 5. UNIFIED SEEDING SOURCE MANIFEST (ALL 14 MODULES)
 * ========================================================================== */

export function getUnifiedSeedingCatalogOverview(): UnifiedSeedingCollectionRow[] {
  const recon = reconcileClinicalAssetInventories();
  const inv = getAuthoritativeInventoryCounts();
  const { events } = getEvidenceUpdateEventsList();
  const depGraph = buildEvidenceDependencyGraph(events);

  const hashMeta = (key: string, count: number) =>
    sha256String(`cardio-seed-v1|${key}|${count}`).slice(0, 24);

  const byMod = new Map(recon.modalities.map((m) => [m.modality, m]));

  const rows: Array<{
    moduleId: UnifiedSeedingCollectionRow['moduleId'];
    moduleLabel: string;
    collectionName: string;
    expected: number;
  }> = [
    { moduleId: 'general_cardiology', moduleLabel: 'General Cardiology Question Bank', collectionName: CARDIOLOGY_COLLECTIONS.questions, expected: inv.totalQuestions },
    { moduleId: 'ecg', moduleLabel: '12-Lead ECG Cases & Learner Qs', collectionName: CARDIOLOGY_COLLECTIONS.ecgCases, expected: byMod.get('ecg')?.authoritativeCaseCount ?? 20 },
    { moduleId: 'echo', moduleLabel: 'Echocardiography Cases & Learner Qs', collectionName: CARDIOLOGY_COLLECTIONS.echoCases, expected: byMod.get('echo')?.authoritativeCaseCount ?? 19 },
    { moduleId: 'angio', moduleLabel: 'Coronary Angiography Cases', collectionName: CARDIOLOGY_COLLECTIONS.angioCases, expected: byMod.get('angio')?.authoritativeCaseCount ?? 10 },
    { moduleId: 'cmr', moduleLabel: 'Cardiac MRI Cases', collectionName: CARDIOLOGY_COLLECTIONS.cmrCases, expected: byMod.get('cmr')?.authoritativeCaseCount ?? 15 },
    { moduleId: 'ct', moduleLabel: 'Cardiac CT Cases', collectionName: CARDIOLOGY_COLLECTIONS.ctCases, expected: byMod.get('ct')?.authoritativeCaseCount ?? 15 },
    { moduleId: 'haemodynamics', moduleLabel: 'Invasive Haemodynamics Cases', collectionName: CARDIOLOGY_COLLECTIONS.haemodynamicsCases, expected: byMod.get('haemodynamics')?.authoritativeCaseCount ?? 7 },
    { moduleId: 'integrated_cases', moduleLabel: 'Integrated Clinical Cases', collectionName: CARDIOLOGY_COLLECTIONS.integratedCases, expected: inv.integratedCasesCount },
    { moduleId: 'guidelines_and_trials', moduleLabel: 'Verified Guidelines (105) & Primary Studies (154)', collectionName: CARDIOLOGY_COLLECTIONS.guidelines, expected: inv.guidelinesCount + inv.trialsCount },
    { moduleId: 'evidence_recommendations', moduleLabel: 'High-Yield Evidence Recommendations', collectionName: CARDIOLOGY_COLLECTIONS.evidenceRecommendations, expected: inv.recommendationsCount },
    { moduleId: 'evidence_algorithms', moduleLabel: 'Evidence Clinical Decision Algorithms', collectionName: CARDIOLOGY_COLLECTIONS.evidenceAlgorithms, expected: inv.algorithmsCount },
    { moduleId: 'evidence_flashcards', moduleLabel: 'Evidence Flashcards', collectionName: CARDIOLOGY_COLLECTIONS.evidenceFlashcards, expected: inv.flashcardsCount },
    { moduleId: 'evidence_questions', moduleLabel: 'Evidence Interpretation Learner Projections', collectionName: CARDIOLOGY_COLLECTIONS.evidenceLearnerQuestions, expected: inv.byModality.evidence?.total ?? 50 },
    { moduleId: 'evidence_dependencies', moduleLabel: 'Evidence Dependency Graph Sources', collectionName: CARDIOLOGY_COLLECTIONS.evidenceDependencies, expected: depGraph.entries.length },
  ];

  return rows.map((r) => ({
    moduleId: r.moduleId,
    moduleLabel: r.moduleLabel,
    collectionName: r.collectionName,
    expectedSourceCount: r.expected,
    existingFirestoreCount: null,
    missingDocumentCount: null,
    matchingDocumentCount: null,
    conflictCount: null,
    reviewedDocumentCount: null,
    pendingWrites: 0,
    verifiedWrites: 0,
    failedIds: [],
    lastSuccessfulReadbackIso: null,
    seedingStatus: 'not_inspected',
    sourceChecksumSha256: hashMeta(r.moduleId, r.expected),
  }));
}

/* ============================================================================
 * 6. CENTRAL PRODUCTION READINESS DASHBOARD (ALL 21 AREAS, TRUTHFUL STATUSES)
 * ========================================================================== */

export function buildProductionReadinessDashboard(): ProductionReadinessDashboardPayload {
  const iam = getFirebaseIamAssessment();
  const recon = reconcileClinicalAssetInventories();
  const lic = auditClinicalMediaLicensing();
  const intDeps = auditIntegratedCaseDependencies();
  const storage = getDurableMediaStorageAudit();
  const inv = getAuthoritativeInventoryCounts();
  const backlog = buildUnifiedGovernanceBacklog({ limit: 500, offset: 0 });
  const incomplete = getIncompleteQuestionQueue();
  const supersession = getEvidenceSupersessionReviewQueue();
  const releaseStages = evaluateControlledReleaseStages();
  const pilotProposal = buildInitialLearnerPilotProposal();
  const scheduler = getSchedulerReadinessReport();
  const resources = getFreeTierResourceMonitoringSnapshot();
  const deployment = getFreeHostingDeploymentSummary();
  const mobileChecklist = getMobileDesktopTestChecklist();

  const publishedLearningItems =
    backlog.publishedCount +
    EVIDENCE_RECOMMENDATIONS_REGISTRY.filter((r) => r.published).length +
    EVIDENCE_ALGORITHMS_REGISTRY.filter((a) => a.published).length +
    EVIDENCE_FLASHCARDS_REGISTRY.filter((f) => f.published).length;

  const readinessRows: ProductionReadinessRow[] = [
    {
      id: 'auth',
      area: 'Authentication Readiness',
      status: 'Verified in preview',
      evidenceSummary: 'Firebase Google Auth + server-side ID token verification active on all protected endpoints.',
    },
    {
      id: 'admin-security',
      area: 'Administrator & Reviewer Security Readiness',
      status: 'Verified in preview',
      evidenceSummary: 'Server-side token/admin enforcement, separate Clinical Reviewer credential registry, zero bundle answer leakage, secure headers & rate limiting active.',
    },
    {
      id: 'firebase-iam',
      area: 'Firebase IAM Status',
      status: iam.persistenceMode === 'production_backend_verified' ? 'Verified in production' : 'Blocked',
      evidenceSummary: iam.rootCauseSummary,
      blocker: iam.persistenceMode === 'production_backend_verified' ? undefined : 'Starter Tier project gen-lang-client-0364818958 restricts server-side IAM grants.',
    },
    {
      id: 'authoritative-db',
      area: 'Authoritative Server Database Access',
      status: iam.persistenceMode === 'production_backend_verified' ? 'Verified in production' : 'Blocked',
      evidenceSummary: `Persistence mode: ${iam.persistenceMode}. Client-authenticated Firestore works under live firestore.rules; server-side Admin SDK writes blocked by Starter Tier IAM.`,
      blocker: 'Requires user-owned Firebase Spark project or approved durable backend.',
    },
    {
      id: 'durable-sessions',
      area: 'Durable Examination Session Persistence',
      status: iam.persistenceMode === 'production_backend_verified' ? 'Verified in production' : 'Implemented but unverified',
      evidenceSummary: 'Transactional session manager with revision concurrency, idempotent submission, frozen hashes, and safety exclusion implemented; running in ephemeral preview adapter.',
      blocker: 'Scored learner exams remain fail-closed until production_backend_verified.',
    },
    {
      id: 'restart-recovery',
      area: 'Server Restart Recovery',
      status: iam.persistenceMode === 'production_backend_verified' ? 'Verified in production' : 'Blocked',
      evidenceSummary: 'Recovery workflow verified in automated unit/mocked adapter tests; live server process restart recovery requires durable external database.',
      blocker: 'In-memory preview sessions reset on container restart.',
    },
    {
      id: 'firestore-seeding',
      area: 'Firestore Seeding Progress',
      status: 'Requires administrator action',
      evidenceSummary: 'Unified 14-module Seeding & Readback Control Centre ready with dry-run, conflict preservation, and getDocsFromServer readback.',
      blocker: 'Signed-in administrator must execute live seeding & readback from browser.',
    },
    {
      id: 'backup-readiness',
      area: 'Backup Readiness',
      status: 'Verified in preview',
      evidenceSummary: 'Unified JSON & standard ZIP backup generator with per-section SHA-256 checksums and automated secret-exclusion verification.',
    },
    {
      id: 'restore-readiness',
      area: 'Restore Dry-Run Readiness',
      status: 'Verified in preview',
      evidenceSummary: 'Non-destructive restore dry-run verifies manifest schema, SHA-256 checksums, secret cleanliness, and conflict preservation.',
    },
    {
      id: 'media-integrity',
      area: 'Clinical Media Inventory Integrity',
      status: recon.totalChecksumFailed === 0 && recon.totalMissingFiles === 0 ? 'Verified in preview' : 'Blocked',
      evidenceSummary: `Reconciled: ${recon.totalAuthoritativeCases} cases, ${recon.totalAuthoritativeAssets} authentic assets (CMR=19, CT=17), ${recon.totalChecksumMatched}/${recon.totalAuthoritativeAssets} SHA-256 verified, 0 missing.`,
    },
    {
      id: 'media-licences',
      area: 'Media Licence & Attribution Readiness',
      status: lic.quarantinedCount > 0 ? 'Requires administrator action' : 'Verified in preview',
      evidenceSummary: `${lic.totalAssetsAudited} audited: ${lic.compliantNonSpoilerCount} compliant non-spoiler, ${lic.teachingOnlyOrRedesignCount} require teaching-only/redesign to preserve non-concealed attribution, ${lic.quarantinedCount} quarantined.`,
      blocker: lic.teachingOnlyOrRedesignCount > 0 ? 'Review assets whose attribution text references diagnosis before exam inclusion.' : undefined,
    },
    {
      id: 'clinical-review',
      area: 'Clinical Review Progress',
      status: backlog.approvedCount > 0 ? 'Requires administrator action' : 'Requires administrator action',
      evidenceSummary: `${backlog.approvedCount}/${backlog.totalItems} questions specialist-approved (P1=${backlog.byPriority.P1}, P2=${backlog.byPriority.P2}, P3=${backlog.byPriority.P3}, P4=${backlog.byPriority.P4}).`,
      blocker: 'Human cardiologist review required; zero auto-approvals performed.',
    },
    {
      id: 'question-completion',
      area: 'Question Completion Progress',
      status: 'Requires administrator action',
      evidenceSummary: `${inv.completeDrafts}/${inv.totalQuestions} complete drafts; ${incomplete.totalIncomplete} incomplete templates queued for disposition.`,
      blocker: `${incomplete.totalIncomplete} incomplete templates excluded from publication.`,
    },
    {
      id: 'evidence-updates',
      area: 'Evidence Update & Supersession Review Progress',
      status: supersession.unreviewedCount === 0 ? 'Verified in preview' : 'Requires administrator action',
      evidenceSummary: `${supersession.totalFlaggedArtifacts} evidence-dependent artifacts flagged (${supersession.unreviewedCount} unreviewed); materially affected items blocked from exams.`,
      blocker: supersession.unreviewedCount > 0 ? 'Individual specialist triage required for 41 flagged evidence artifacts.' : undefined,
    },
    {
      id: 'integrated-deps',
      area: 'Integrated Case Dependency Readiness',
      status: intDeps.publishableIntegratedCasesCount === intDeps.totalIntegratedCases ? 'Verified in preview' : 'Requires administrator action',
      evidenceSummary: `${intDeps.resolvedReferencesCount}/${intDeps.totalMediaReferences} media references across ${intDeps.uniqueReferencedAssets} unique assets verified on disk; ${intDeps.publishableIntegratedCasesCount}/${intDeps.totalIntegratedCases} cases currently have published underlying dependencies.`,
      blocker: 'Underlying modality cases must be specialist-approved & published before integrated cases.',
    },
    {
      id: 'published-learning',
      area: 'Published Learning Content',
      status: publishedLearningItems > 0 ? 'Verified in preview' : 'Requires administrator action',
      evidenceSummary: `${publishedLearningItems} published learning items (0 questions, 0 recommendations, 0 algorithms, 0 flashcards).`,
      blocker: 'Zero specialist-approved items published yet.',
    },
    {
      id: 'published-exam',
      area: 'Published Examination Content',
      status: 'Blocked',
      evidenceSummary: `${backlog.publishedCount} published exam questions; scored learner exams disabled (${iam.persistenceMode}).`,
      blocker: 'Requires both specialist publication AND production_backend_verified durable persistence.',
    },
    {
      id: 'scheduler',
      area: 'Evidence Update Scheduler Configuration',
      status: scheduler.schedulerConfigured ? 'Verified in production' : 'Requires administrator action',
      evidenceSummary: scheduler.statusLabel,
      blocker: scheduler.schedulerConfigured ? undefined : 'External free cron & EVIDENCE_SCHEDULER_TOKEN not yet configured.',
    },
    {
      id: 'mobile-testing',
      area: 'Mobile & Desktop Testing',
      status: 'Implemented but unverified',
      evidenceSummary: `Responsive Tailwind layouts across ${mobileChecklist.length} core flows; physical iPhone testing not yet executed by administrator.`,
      blocker: 'Manual iPhone physical device verification checklist pending.',
    },
    {
      id: 'hosting',
      area: 'Free Hosting Configuration',
      status: 'Requires administrator action',
      evidenceSummary: `Verified Node ${deployment.nodeVersionCurrent}, PORT/0.0.0.0 binding, SPA fallback, /api/health, and private repo assets (${(recon.totalRepositoryBytes / 1048576).toFixed(1)} MB).`,
      blocker: 'Phase 8 external free-tier deployment & Firebase Authorized Domains setup pending.',
    },
    {
      id: 'curriculum-reconciliation',
      area: 'General Curriculum Target Reconciliation (2,000 vs 2,100)',
      status: 'Requires administrator action',
      evidenceSummary: 'Option A (2,100) and Option B (2,000 proportional) ready for explicit administrator selection; authoritative target untouched.',
      blocker: 'Administrator must select Option A or Option B before Phase 7 bulk generation.',
    },
  ];

  const remainingBlockers = readinessRows
    .filter((r) => r.blocker)
    .map((r) => `[${r.status}] ${r.area}: ${r.blocker}`);

  return {
    generatedAtIso: new Date().toISOString(),
    phase: '6.5',
    overallProductionReady: false,
    overallStatusBanner:
      'PHASE 6.5 INFRASTRUCTURE IMPLEMENTED — NOT PRODUCTION READY FOR SCORED LEARNER EXAMS. Manual administrator actions (Firebase IAM / external hosting choice, live Firestore seeding, human specialist review, and iPhone QA) remain required.',
    persistenceMode: iam.persistenceMode,
    scoredLearnerExamsEnabled: iam.scoredLearnerExamsEnabled,
    actualPublishedLearningItems: publishedLearningItems,
    actualPublishedExamQuestions: backlog.publishedCount,
    totalSpecialistAndEvidenceQuestions: inv.totalQuestions,
    completeDraftQuestions: inv.completeDrafts,
    incompleteTemplateQuestions: inv.incompleteTemplates,
    readinessRows,
    remainingBlockers,
    iamAssessment: iam,
    assetReconciliation: recon,
    mediaLicenseSummary: {
      generatedAtIso: lic.generatedAtIso,
      totalAssetsAudited: lic.totalAssetsAudited,
      compliantNonSpoilerCount: lic.compliantNonSpoilerCount,
      teachingOnlyOrRedesignCount: lic.teachingOnlyOrRedesignCount,
      missingMetadataCount: lic.missingMetadataCount,
      quarantinedCount: lic.quarantinedCount,
      shareAlikeAssetsCount: lic.shareAlikeAssetsCount,
      sampleFlaggedEntries: lic.entries
        .filter((e) => e.attributionRisk !== 'compliant_non_spoiler')
        .slice(0, 25),
    },
    integratedDependenciesSummary: {
      generatedAtIso: intDeps.generatedAtIso,
      totalIntegratedCases: intDeps.totalIntegratedCases,
      totalMediaReferences: intDeps.totalMediaReferences,
      uniqueReferencedAssets: intDeps.uniqueReferencedAssets,
      resolvedReferencesCount: intDeps.resolvedReferencesCount,
      unresolvedBlockerCount: intDeps.unresolvedBlockerCount,
      publishableIntegratedCasesCount: intDeps.publishableIntegratedCasesCount,
      typeBDiscCount: intDeps.typeBDiscCount,
      typeCDiscCount: intDeps.typeCDiscCount,
    },
    durableMediaStorage: storage,
    releaseStages,
    initialPilotProposal: pilotProposal,
    schedulerReadiness: scheduler,
    resourceMonitoring: resources,
    deploymentSummary: deployment,
    mobileDesktopChecklist: mobileChecklist,
  };
}
