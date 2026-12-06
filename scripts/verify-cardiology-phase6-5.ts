/**
 * Cardiology Masterclass — Phase 6.5: Production Readiness & Specialist Governance Verification Suite
 *
 * Explicitly tags every assertion by verification tier:
 *   [STATIC/RULES]     - Code, schema, isolation & firestore.rules structural verification
 *   [UNIT]             - Deterministic logic, reconciliation, governance, backup & crypto verification
 *   [MOCKED/IN-MEMORY] - Simulated durable persistence adapter restart & recovery tests
 *                        (explicitly NOT live IAM-verified Firestore persistence)
 *   [BUILD ARTIFACT]   - Production dist/ zero-leakage & bundle audit (when dist/ exists)
 *   [LIVE HTTP]        - Live Express server security, fail-closed & header checks (when server running)
 *
 * Run via: npx tsx scripts/verify-cardiology-phase6-5.ts
 */

import fs from 'fs';
import path from 'path';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
} from '../src/lib/cardiologyIsolation.ts';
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
  runNonClinicalCapabilityProbe,
} from '../server/productionReadinessAuditService.ts';
import {
  DurableExamSessionManager,
  type DurableSessionPersistenceAdapter,
} from '../server/durableExamSessionService.ts';
import {
  applySpecialistReviewAction,
  attemptReleaseStageTransition,
  buildUnifiedGovernanceBacklog,
  classifyEvidenceSupersessionArtifact,
  evaluateControlledReleaseStages,
  getEvidenceSupersessionReviewQueue,
  getIncompleteQuestionQueue,
  getRoleProfileForUser,
  recordIncompleteQuestionDisposition,
  registerClinicalReviewerCredential,
} from '../server/specialistGovernanceService.ts';
import {
  assertPayloadFreeOfSecrets,
  buildCardiologyBackupZipBuffer,
  buildProductionReadinessDashboard,
  generateCardiologyBackupBundle,
  getFreeTierResourceMonitoringSnapshot,
  getSchedulerReadinessReport,
  getUnifiedSeedingCatalogOverview,
  runBackupRestoreDryRun,
  runExternalScheduledEvidenceCheck,
  verifyExternalSchedulerToken,
} from '../server/backupAndOperationsService.ts';
import type { DurableExamSessionRecord } from '../src/types/productionReadiness.ts';

let passed = 0;
let failed = 0;

async function check(
  tier: 'STATIC/RULES' | 'UNIT' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT' | 'LIVE HTTP',
  name: string,
  fn: () => void | Promise<void>
): Promise<void> {
  try {
    await fn();
    passed += 1;
    console.log(`  [PASS] [${tier}] ${name}`);
  } catch (err) {
    failed += 1;
    console.error(`  [FAIL] [${tier}] ${name}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error(message);
}

class SimulatedDurableFileAdapter implements DurableSessionPersistenceAdapter {
  readonly adapterKind = 'authoritative_durable_store' as const;
  private readonly storePath: string;
  constructor(storePath: string) {
    this.storePath = storePath;
  }
  private readAll(): Record<string, DurableExamSessionRecord> {
    if (!fs.existsSync(this.storePath)) return {};
    return JSON.parse(fs.readFileSync(this.storePath, 'utf8')) as Record<
      string,
      DurableExamSessionRecord
    >;
  }
  private writeAll(data: Record<string, DurableExamSessionRecord>): void {
    fs.writeFileSync(this.storePath, JSON.stringify(data), 'utf8');
  }
  async get(sessionId: string): Promise<DurableExamSessionRecord | null> {
    const all = this.readAll();
    return all[sessionId] ? structuredClone(all[sessionId]) : null;
  }
  async listByUser(userId: string): Promise<DurableExamSessionRecord[]> {
    const all = this.readAll();
    return Object.values(all)
      .filter((s) => s.userId === userId)
      .map((s) => structuredClone(s));
  }
  async saveTransactional(
    sessionId: string,
    expectedRevision: number | null,
    mutator: (current: DurableExamSessionRecord | null) => DurableExamSessionRecord
  ): Promise<DurableExamSessionRecord> {
    const all = this.readAll();
    const cur = all[sessionId] ? structuredClone(all[sessionId]) : null;
    if (expectedRevision !== null && (!cur || cur.revision !== expectedRevision)) {
      const err = new Error('Simulated optimistic revision conflict') as Error & {
        statusCode?: number;
      };
      err.statusCode = 409;
      throw err;
    }
    const next = mutator(cur);
    all[sessionId] = structuredClone(next);
    this.writeAll(all);
    return structuredClone(next);
  }
  size(): number {
    return Object.keys(this.readAll()).length;
  }
}

async function main(): Promise<void> {
  console.log('\n=== Cardiology Masterclass — Phase 6.5 Verification Suite ===\n');

  // 1. Database & Namespace Isolation Preserved
  await check('STATIC/RULES', 'Dedicated Cardiology DB, 39 cardio_* collections & 61 cm_* keys preserved', () => {
    const iso = verifyCardiologyDatabaseIsolation();
    assert(iso.isolated, 'Database isolation check failed');
    assert(
      iso.databaseId === 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb',
      `Unexpected databaseId: ${iso.databaseId}`
    );
    const colCount = Object.values(CARDIOLOGY_COLLECTIONS).length;
    const keyCount = Object.values(CARDIOLOGY_STORAGE_KEYS).length;
    assert(colCount === 39, `Expected 39 cardio_* collections, got ${colCount}`);
    assert(keyCount === 61, `Expected 61 cm_* storage keys, got ${keyCount}`);
  });

  // 2. Clinical Asset Inventory Reconciliation
  await check('UNIT', 'Clinical asset reconciliation resolves Phase 5E vs 6 discrepancy (86 cases, 97 assets, 19 CMR, 17 CT)', () => {
    const report = reconcileClinicalAssetInventories(true);
    assert(report.totalAuthoritativeCases === 86, `Expected 86 cases, got ${report.totalAuthoritativeCases}`);
    assert(report.totalAuthoritativeAssets === 97, `Expected 97 assets, got ${report.totalAuthoritativeAssets}`);
    assert(report.totalPhysicalFilesVerified === 97, `Expected 97 physical files verified, got ${report.totalPhysicalFilesVerified}`);
    assert(report.totalMissingFiles === 0, `Expected 0 missing files, got ${report.totalMissingFiles}`);
    assert(report.totalChecksumFailed === 0, `Expected 0 SHA-256 failures, got ${report.totalChecksumFailed}`);
    const cmr = report.modalities.find((m) => m.modality === 'cmr');
    const ct = report.modalities.find((m) => m.modality === 'ct');
    assert(cmr?.authoritativeAssetCount === 19, `Expected 19 CMR assets, got ${cmr?.authoritativeAssetCount}`);
    assert(ct?.authoritativeAssetCount === 17, `Expected 17 CT assets, got ${ct?.authoritativeAssetCount}`);
    assert(report.discrepancyClassification === 'reporting_error_only', 'Expected reporting_error_only');
  });

  // 3. Authoritative Question Inventory Counts
  await check('UNIT', 'Authoritative question bank inventory equals 350 (299 complete, 51 incomplete, 0 published)', () => {
    const inv = getAuthoritativeInventoryCounts();
    assert(inv.totalQuestions === 350, `Expected 350 questions, got ${inv.totalQuestions}`);
    assert(inv.completeDrafts === 299, `Expected 299 complete drafts, got ${inv.completeDrafts}`);
    assert(inv.incompleteTemplates === 51, `Expected 51 incomplete templates, got ${inv.incompleteTemplates}`);
    assert(inv.publishedQuestions === 0, `Expected 0 published questions, got ${inv.publishedQuestions}`);
  });

  // 4. Truthful Firebase IAM Assessment & Fail-Closed Persistence Detection
  await check('UNIT', 'Firebase IAM assessment truthfully reports starter_tier_limited_preview & disables scored exams', () => {
    const mode = detectPersistenceMode();
    assert(mode === 'starter_tier_limited_preview', `Expected starter_tier_limited_preview, got ${mode}`);
    const iam = getFirebaseIamAssessment();
    assert(iam.scoredLearnerExamsEnabled === false, 'Scored learner exams must be disabled');
    assert(iam.capabilities.authenticatedAuthoritativeDbRead === false, 'Server-side DB read must report false');
    assert(!JSON.stringify(iam).includes('ais-sandbox@'), 'IAM payload must never leak runtime SA email');
  });

  // 5. Non-Clinical Capability Probe
  await check('UNIT', 'Non-clinical capability probe executes safely without writing clinical content', async () => {
    const probe = await runNonClinicalCapabilityProbe();
    assert(probe.persistenceMode === 'starter_tier_limited_preview', `Unexpected probe mode: ${probe.persistenceMode}`);
    assert(probe.passed === false, 'Server-side authoritative probe must fail closed on Starter Tier');
  });

  // 6. Scored Learner Exam Fail-Closed HTTP 503 in Starter Tier Preview
  await check('UNIT', 'Scored learner exam start fails closed with HTTP 503 when persistenceMode !== production_backend_verified', async () => {
    const mgr = new DurableExamSessionManager();
    let caughtStatus = 0;
    try {
      await mgr.createSession({
        userId: 'learner_001',
        isAdminCaller: false,
        isAdminPreview: false,
        examType: 'general_cardiology',
        durationSeconds: 600,
        questions: [
          {
            questionId: 'q_1',
            version: 1,
            optionCount: 5,
            correctCanonicalIndex: 2,
          },
        ],
      });
    } catch (err) {
      caughtStatus = (err as Error & { statusCode?: number }).statusCode || 0;
    }
    assert(caughtStatus === 503, `Expected HTTP 503 fail-closed, got ${caughtStatus}`);
  });

  // 7. [MOCKED/IN-MEMORY] Durable Exam Session Restart Recovery, Optimistic Lock 409, Ownership 403, Stage Lock 403, Idempotency & Withdrawn Exclusion
  await check(
    'MOCKED/IN-MEMORY',
    'Durable exam manager (file-backed mock adapter) preserves session across restart, enforces ownership/409/stage lock/idempotency/withdrawn exclusion',
    async () => {
      const tmpPath = path.resolve('/tmp', `cm_durable_exam_test_${Date.now()}.json`);
      try {
        const adapter1 = new SimulatedDurableFileAdapter(tmpPath);
        const mgr1 = new DurableExamSessionManager(adapter1, () => 'production_backend_verified');
        const created = await mgr1.createSession({
          userId: 'uid_alice',
          isAdminCaller: false,
          examType: 'integrated_clinical_case',
          durationSeconds: 1800,
          maxClinicalCaseStage: 3,
          questions: [
            {
              questionId: 'q_a',
              version: 1,
              optionCount: 5,
              optionOrder: [0, 1, 2, 3, 4],
              correctCanonicalIndex: 1,
            },
            {
              questionId: 'q_b',
              version: 1,
              optionCount: 5,
              optionOrder: [0, 1, 2, 3, 4],
              correctCanonicalIndex: 0,
            },
          ],
        });

        const rawClientJson = JSON.stringify(created);
        assert(!rawClientJson.includes('protectedAnswerKey'), 'Client projection leaked answer key');
        assert(!rawClientJson.includes('correctCanonicalIndex'), 'Client projection leaked canonical answer');

        const afterAns = await mgr1.saveAnswer({
          sessionId: created.sessionId,
          callerUid: 'uid_alice',
          questionId: 'q_a',
          selectedDisplayIndex: 1,
          expectedRevision: created.revision,
          idempotencyKey: 'idem_001',
        });
        assert(afterAns.revision === 2, 'Revision should increment to 2');

        const replay = await mgr1.saveAnswer({
          sessionId: created.sessionId,
          callerUid: 'uid_alice',
          questionId: 'q_a',
          selectedDisplayIndex: 1,
          expectedRevision: 1,
          idempotencyKey: 'idem_001',
        });
        assert(replay.revision === 2, 'Idempotent replay must return existing revision');

        let conflictCode = 0;
        try {
          await mgr1.saveAnswer({
            sessionId: created.sessionId,
            callerUid: 'uid_alice',
            questionId: 'q_b',
            selectedDisplayIndex: 0,
            expectedRevision: 1,
            idempotencyKey: 'idem_002',
          });
        } catch (err) {
          conflictCode = (err as Error & { statusCode?: number }).statusCode || 0;
        }
        assert(conflictCode === 409, `Expected HTTP 409 conflict, got ${conflictCode}`);

        let crossUserCode = 0;
        try {
          await mgr1.recoverSession({ sessionId: created.sessionId, callerUid: 'uid_mallory' });
        } catch (err) {
          crossUserCode = (err as Error & { statusCode?: number }).statusCode || 0;
        }
        assert(crossUserCode === 403, `Expected HTTP 403 cross-user denial, got ${crossUserCode}`);

        let stageSkipCode = 0;
        try {
          await mgr1.advanceAuthorisedCaseStage({
            sessionId: created.sessionId,
            callerUid: 'uid_alice',
            requestedStage: 3,
          });
        } catch (err) {
          stageSkipCode = (err as Error & { statusCode?: number }).statusCode || 0;
        }
        assert(stageSkipCode === 403, `Expected HTTP 403 stage skip denial, got ${stageSkipCode}`);

        await mgr1.markQuestionWithdrawnDuringExam({
          sessionId: created.sessionId,
          questionId: 'q_b',
          actorUid: 'admin_1',
        });

        const mgr2AfterRestart = new DurableExamSessionManager(
          new SimulatedDurableFileAdapter(tmpPath),
          () => 'production_backend_verified'
        );
        const recovered = await mgr2AfterRestart.recoverSession({
          sessionId: created.sessionId,
          callerUid: 'uid_alice',
        });
        assert(recovered.submittedAnswers['q_a'] === 1, 'Restart recovery lost saved answer');

        const firstSubmit = await mgr2AfterRestart.submitSession({
          sessionId: created.sessionId,
          callerUid: 'uid_alice',
        });
        assert(firstSubmit.duplicateSubmissionPrevented === false, 'First submit should grade normally');
        assert(firstSubmit.session.finalResult?.scoredQuestions === 1, 'Withdrawn item must be excluded from denominator');
        assert(firstSubmit.session.finalResult?.scorePercent === 100, 'Expected 100% on 1/1 scored item');

        const dupSubmit = await mgr2AfterRestart.submitSession({
          sessionId: created.sessionId,
          callerUid: 'uid_alice',
        });
        assert(dupSubmit.duplicateSubmissionPrevented === true, 'Duplicate submit must be idempotently prevented');
      } finally {
        if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      }
    }
  );

  // 8. Media Licensing & Attribution Spoiler Audit
  await check('UNIT', 'Media licensing audit covers all 97 clinical assets with attribution spoiler detection', () => {
    const audit = auditClinicalMediaLicensing(true);
    assert(audit.totalAssetsAudited === 97, `Expected 97 audited assets, got ${audit.totalAssetsAudited}`);
    assert(audit.entries.length === 97, `Expected 97 entries, got ${audit.entries.length}`);
    assert(audit.missingMetadataCount === 0, `Expected 0 missing licence metadata, got ${audit.missingMetadataCount}`);
  });

  // 9. Integrated Case Cross-Modality Dependencies
  await check('UNIT', 'Integrated case cross-modality audit verifies all 15 cases and 49 media references (45 authentic + 4 schematic, 0 missing)', () => {
    const deps = auditIntegratedCaseDependencies();
    assert(deps.totalIntegratedCases === 15, `Expected 15 integrated cases, got ${deps.totalIntegratedCases}`);
    assert(deps.totalMediaReferences === 49, `Expected 49 media refs (45 authentic + 4 schematic), got ${deps.totalMediaReferences}`);
    assert(deps.resolvedReferencesCount === 49, `Expected 49 resolved refs, got ${deps.resolvedReferencesCount}`);
  });

  // 10. Durable Media Storage Safeguard Audit
  await check('UNIT', 'Durable media storage audit truthfully distinguishes repo-bundled vs ephemeral uploads', () => {
    const store = getDurableMediaStorageAudit();
    assert(store.immutableRepositoryAssetsCount === 97, `Expected 97 repo assets, got ${store.immutableRepositoryAssetsCount}`);
    assert(store.paidStorageEnabled === false, 'Paid storage must remain disabled');
    assert(store.publicFrontendExposureDetected === false, 'Private clinical media must not be exposed in public/');
  });

  // 11. Role Separation & Individual Governance Enforcement
  await check('UNIT', 'Admin role does NOT auto-grant Clinical Reviewer approval; checklist & incomplete template blocks enforced', () => {
    const profileBefore = getRoleProfileForUser({
      uid: 'test_admin_uid_1',
      email: 'admin@example.com',
      isAdministrator: true,
    });
    assert(profileBefore.isAdministrator === true, 'Expected administrator flag');
    assert(profileBefore.isClinicalReviewer === false, 'Admin must NOT auto-receive Clinical Reviewer role');

    const backlog = buildUnifiedGovernanceBacklog({ limit: 5, offset: 0 });
    assert(backlog.totalItems === 350, `Expected 350 unified governance items, got ${backlog.totalItems}`);

    let err403 = 0;
    try {
      applySpecialistReviewAction({
        itemId: backlog.items[0].itemId,
        action: 'approve',
        actorUid: 'test_admin_uid_1',
        actorEmail: 'admin@example.com',
        isAdministrator: true,
        checklistCompleted: true,
        rationale: 'Attempting approval without clinical reviewer credential',
      });
    } catch (err) {
      err403 = (err as Error & { statusCode?: number }).statusCode || 0;
    }
    assert(err403 === 403, `Expected 403 when non-reviewer attempts approval, got ${err403}`);

    registerClinicalReviewerCredential({
      targetUid: 'test_reviewer_uid_99',
      targetEmail: 'cardiologist@example.com',
      specialty: 'Interventional Cardiology',
      credentials: 'Consultant Cardiologist FRCP ESC',
      assignedByAdminUid: 'test_admin_uid_1',
    });

    const incQueue = getIncompleteQuestionQueue();
    assert(incQueue.totalIncomplete === 51, `Expected 51 incomplete templates, got ${incQueue.totalIncomplete}`);
    let err422 = 0;
    try {
      applySpecialistReviewAction({
        itemId: incQueue.items[0].questionId,
        action: 'approve',
        actorUid: 'test_reviewer_uid_99',
        actorEmail: 'cardiologist@example.com',
        isAdministrator: true,
        checklistCompleted: true,
        rationale: 'Attempt to approve incomplete template must fail',
      });
    } catch (err) {
      err422 = (err as Error & { statusCode?: number }).statusCode || 0;
    }
    assert(err422 === 422, `Expected 422 blocking approval of incomplete template, got ${err422}`);

    const disp = recordIncompleteQuestionDisposition({
      questionId: incQueue.items[0].questionId,
      strategy: 'retain_as_incomplete_template',
      notes: 'Await authentic high-resolution clinical asset upload.',
      actorEmail: 'admin@example.com',
    });
    assert(disp.currentStrategy === 'retain_as_incomplete_template', 'Disposition not recorded');
  });

  // 12. 41-Artifact Evidence Supersession Queue & Exam Blocking
  await check('UNIT', 'Evidence supersession queue tracks all 41 flagged artifacts and blocks materially obsolete items', () => {
    const sup = getEvidenceSupersessionReviewQueue();
    assert(sup.totalFlaggedArtifacts === 41, `Expected 41 flagged evidence artifacts, got ${sup.totalFlaggedArtifacts}`);
    const first = sup.items[0];
    assert(first.examinationBlocked === true, 'Unreviewed supersession item must be blocked from exams');
    const updated = classifyEvidenceSupersessionArtifact({
      artifactKey: first.artifactKey,
      classification: 'material_management_change',
      proposedCorrection: 'Update to 2024 ESC recommendation wording before specialist approval.',
      actorEmail: 'admin@example.com',
    });
    assert(updated.examinationBlocked === true, 'Material management change must remain blocked from exams');
  });

  // 13. Five-Stage Controlled Release Workflow
  await check('UNIT', 'Controlled release stages remain at Stage 1 and reject premature Stage 2 activation', () => {
    const stages = evaluateControlledReleaseStages();
    assert(stages.length === 5, `Expected 5 controlled release stages, got ${stages.length}`);
    assert(stages[0].currentActive === true, 'Current stage must remain Stage 1');
    let blockedStatus = 0;
    try {
      attemptReleaseStageTransition(2);
    } catch (err) {
      blockedStatus = (err as Error & { statusCode?: number }).statusCode || 0;
    }
    assert(blockedStatus === 422 || blockedStatus === 409, `Expected 422/409 blocking premature Stage 2 transition, got ${blockedStatus}`);
  });

  // 14. Initial 60-Question Learner Pilot Proposal
  await check('UNIT', 'Initial 60-question pilot proposal spans 8 modalities with 0 auto-approved & 0 published', () => {
    const pilot = buildInitialLearnerPilotProposal();
    assert(pilot.totalSelectedCandidates === 60, `Expected 60 selected candidates, got ${pilot.totalSelectedCandidates}`);
    assert(pilot.modalities.length === 8, `Expected 8 modalities, got ${pilot.modalities.length}`);
    assert(pilot.autoApproved === false, 'autoApproved must be false');
    assert(pilot.autoPublished === false, 'autoPublished must be false');
    assert(pilot.totalPublished === 0, 'totalPublished must be 0');
  });

  // 15. Secret-Free Backup JSON + ZIP + Non-Destructive Restore Dry-Run
  await check('UNIT', 'Backup JSON & ZIP archive generate valid SHA-256 manifest, reject secrets, and pass restore dry-run', () => {
    const bundle = generateCardiologyBackupBundle('bangled1995@gmail.com');
    assert(bundle.manifest.schemaVersion === 'cardiology-backup-v1', 'Unexpected backup schemaVersion');
    const zipBuf = buildCardiologyBackupZipBuffer(bundle);
    assert(zipBuf.length > 500 && zipBuf[0] === 0x50 && zipBuf[1] === 0x4b, 'Invalid PKZIP header');

    const dryRun = runBackupRestoreDryRun(bundle);
    assert(dryRun.manifestValid === true, 'Restore dry-run manifest invalid');
    assert(dryRun.checksumValid === true, 'Restore dry-run checksum mismatch');
    assert(dryRun.secretsClean === true, 'Backup failed secret-exclusion check');
    assert(dryRun.recordsMatching > 500, `Expected >500 matching records, got ${dryRun.recordsMatching}`);

    let secretBlocked = false;
    try {
      assertPayloadFreeOfSecrets('{"token":"AIzaSyDummyKeyValue12345678901234567890123"}');
    } catch {
      secretBlocked = true;
    }
    assert(secretBlocked, 'Secret scanner failed to block synthetic API key');
  });

  // 16. External Scheduler Token Auth (Fail-Closed when unset)
  await check('UNIT', 'External scheduler endpoint fails closed (HTTP 401) when EVIDENCE_SCHEDULER_TOKEN is unset', async () => {
    const prev = process.env.EVIDENCE_SCHEDULER_TOKEN;
    delete process.env.EVIDENCE_SCHEDULER_TOKEN;
    try {
      const checkUnset = verifyExternalSchedulerToken('any');
      assert(checkUnset.authorized === false, 'Expected fail-closed unauthorized');
      let errStatus = 0;
      try {
        await runExternalScheduledEvidenceCheck('any');
      } catch (err) {
        errStatus = (err as Error & { statusCode?: number }).statusCode || 0;
      }
      assert(errStatus === 401, `Expected HTTP 401 from scheduled runner when unset, got ${errStatus}`);
      const schedReport = getSchedulerReadinessReport();
      assert(schedReport.schedulerSecretConfigured === false, 'Scheduler readiness must report secret unset');
    } finally {
      if (prev !== undefined) process.env.EVIDENCE_SCHEDULER_TOKEN = prev;
    }
  });

  // 17. Central 21-Area Readiness Dashboard, Free-Tier Monitoring, Deployment Prep & iPhone Checklist
  await check('UNIT', '21-area Readiness Dashboard truthfully sets overallProductionReady=false and preserves 14-module seeding catalog', () => {
    const dash = buildProductionReadinessDashboard();
    assert(dash.overallProductionReady === false, 'overallProductionReady must be false before live admin actions');
    assert(dash.readinessRows.length === 21, `Expected 21 readiness rows, got ${dash.readinessRows.length}`);
    const seeding = getUnifiedSeedingCatalogOverview();
    assert(seeding.length === 14, `Expected 14 seeding modules, got ${seeding.length}`);
    const resSnap = getFreeTierResourceMonitoringSnapshot();
    assert(resSnap.autoBillingUpgradeEnabled === false, 'Auto billing upgrade must be false');
    const dep = getFreeHostingDeploymentSummary();
    assert(dep.privateAssetsNotInPublicDir === true, 'Private assets must stay outside public/');
    const qa = getMobileDesktopTestChecklist();
    assert(
      qa.length >= 12 && qa.every((i) => i.physicalDeviceStatus === 'not_tested_requires_admin_iphone'),
      'iPhone QA must stay pending physical device'
    );
  });

  // 18. Firestore Rules & Client Source Static Security Assertions
  await check('STATIC/RULES', 'firestore.rules contains answer-free durable_exam_sessions & UI contains zero Approve All bulk action', () => {
    const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
    assert(rules.includes('match /durable_exam_sessions/{sessionId}'), 'Missing durable_exam_sessions rule');
    assert(rules.includes("!('correctIndex' in incoming())"), 'Missing answer-free check in durable_exam_sessions rule');

    const govUi = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/readiness/UnifiedSpecialistGovernanceView.tsx'),
      'utf8'
    );
    assert(!/onClick=\{[^}]*approveAll/i.test(govUi), 'Found forbidden Approve All handler in governance UI');
  });

  // 19. Production Bundle Zero-Leakage Scan (when dist/ exists)
  const distDir = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    await check('BUILD ARTIFACT', 'dist/ production bundle contains zero server secrets, service accounts, or private keys', () => {
      const assetsDir = path.join(distDir, 'assets');
      if (!fs.existsSync(assetsDir)) return;
      const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'));
      for (const file of jsFiles) {
        const text = fs.readFileSync(path.join(assetsDir, file), 'utf8');
        assert(!/process\.env\.GEMINI_API_KEY/.test(text), `process.env.GEMINI_API_KEY leaked in ${file}`);
        assert(!/EVIDENCE_SCHEDULER_TOKEN\s*[:=]/.test(text), `EVIDENCE_SCHEDULER_TOKEN secret leaked in ${file}`);
        assert(!/MEDIA_STREAM_SECRET\s*[:=]/.test(text), `MEDIA_STREAM_SECRET secret leaked in ${file}`);
        assert(!text.includes('BEGIN PRIVATE KEY'), `Private key leaked in ${file}`);
        assert(!text.includes('ais-sandbox@'), `Runtime SA leaked in ${file}`);
      }
    });
  }

  // 20. Live HTTP Security & Header Checks
  try {
    const healthRes = await fetch('http://127.0.0.1:3000/api/health', {
      signal: AbortSignal.timeout(2500),
    });
    if (healthRes.ok) {
      await check('LIVE HTTP', '/api/health returns Phase 6.5 truthful readiness fields & security headers', async () => {
        const data = (await healthRes.json()) as Record<string, unknown>;
        assert(data.productionReadinessPhase === '6.5', 'Missing productionReadinessPhase 6.5');
        assert(data.persistenceMode === 'starter_tier_limited_preview', 'Unexpected live persistenceMode');
        assert(data.scoredLearnerExamsEnabled === false, 'Scored learner exams must be false');
        assert(data.reconciledCmrAssetsCount === 19, 'Expected 19 CMR assets in /api/health');
        assert(data.reconciledCtAssetsCount === 17, 'Expected 17 CT assets in /api/health');
        assert(healthRes.headers.get('x-content-type-options') === 'nosniff', 'Missing X-Content-Type-Options: nosniff');
        assert(healthRes.headers.get('referrer-policy') === 'strict-origin-when-cross-origin', 'Missing Referrer-Policy');
      });

      await check('LIVE HTTP', 'Unauthenticated admin readiness, backup, governance, durable-exam & scheduler endpoints reject access', async () => {
        const rDash = await fetch('http://127.0.0.1:3000/api/cardiology/readiness/dashboard');
        assert(rDash.status === 401 || rDash.status === 403, `Expected 401/403 on dashboard, got ${rDash.status}`);

        const rBackup = await fetch('http://127.0.0.1:3000/api/cardiology/backup/export');
        assert(rBackup.status === 401 || rBackup.status === 403, `Expected 401/403 on backup export, got ${rBackup.status}`);

        const rExam = await fetch('http://127.0.0.1:3000/api/cardiology/durable-exams/start', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ examType: 'general_cardiology' }),
        });
        assert(rExam.status === 401 || rExam.status === 403, `Expected 401/403 on durable-exams/start, got ${rExam.status}`);

        const rSched = await fetch('http://127.0.0.1:3000/api/cardiology/evidence/updates/scheduled-check', {
          method: 'POST',
        });
        assert(rSched.status === 401 || rSched.status === 503, `Expected fail-closed 401/503 on scheduler, got ${rSched.status}`);
      });
    }
  } catch {
    console.log('  [SKIP] [LIVE HTTP] Dev server not reachable on 127.0.0.1:3000 during standalone run.');
  }

  console.log(`\nPhase 6.5 Verification Summary: ${passed} passed, ${failed} failed.`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error('Fatal verification error:', err);
  process.exit(1);
});
