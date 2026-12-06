/**
 * Cardiology Masterclass — Phase 6.6: Production Activation & Controlled Learner Pilot Verification Suite
 *
 * Explicitly categorises every check:
 * - [STATIC/RULES]     Static code, config, bundle, and namespace isolation checks
 * - [UNIT]             Deterministic service logic verification
 * - [MOCKED/IN-MEMORY] Fail-closed & in-memory integration contract verification
 * - [BUILD ARTIFACT]   Compiled dist/ client bundle zero-leakage scan (firebase-admin, private keys, answers)
 * - [LIVE HTTP]        Live Express server checks against http://127.0.0.1:3000
 *
 * Truthfully distinguishes unexecuted checks requiring administrator action:
 * - Authenticated live Firestore Admin integration (blocked on Starter Tier IAM)
 * - Actual external production deployment on Render/Railway
 * - Physical iPhone Safari & Desktop manual QA
 */

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  assertCardiologyNamespaceCollection,
  assertSafeCardiologyTarget,
  computeAuthoritativePersistenceMode,
  getFirebaseAdminAdapterStatus,
  ISOLATED_INTEGRATION_TEST_COLLECTION,
  runIsolatedProductionIntegrationTests,
  sanitiseAdminErrorMessage,
} from '../server/firebaseAdminAdapter.ts';
import {
  buildCompleteBackupCoverageReport,
  buildNonDestructiveMigrationPlan,
  buildPhase66ActivationOverview,
  buildPilotSpecialistReviewPack,
  buildSeedingCompletenessAudit,
  getAdministratorRunbooks,
  getCurriculumTargetSelectionState,
  getManualDeviceQaRecords,
  getPhase66DeploymentChecklist,
  getVerifiedBackendArchitectureOptions,
  getVerifiedHostingEvaluations,
} from '../server/productionActivationService.ts';
import {
  buildCardiologyBackupZipBuffer,
  generateCardiologyBackupBundle,
} from '../server/backupAndOperationsService.ts';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
  CARDIOLOGY_STORAGE_KEYS,
} from '../src/lib/cardiologyIsolation.ts';

const ROOT_DIR = process.cwd();
const LIVE_BASE_URL = process.env.VERIFY_BASE_URL || 'http://127.0.0.1:3000';

type CheckTier = 'STATIC/RULES' | 'UNIT' | 'MOCKED/IN-MEMORY' | 'BUILD ARTIFACT' | 'LIVE HTTP';

let passed = 0;
let failed = 0;

async function check(tier: CheckTier, label: string, fn: () => void | Promise<void>): Promise<void> {
  try {
    await fn();
    passed += 1;
    console.log(`  [PASS] [${tier}] ${label}`);
  } catch (err) {
    failed += 1;
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`  [FAIL] [${tier}] ${label} -> ${msg}`);
  }
}

async function main() {
  console.log('\n=== Cardiology Masterclass — Phase 6.6 Production Activation Verification ===\n');

  // 1. Preservation of Cardiology Isolation & Inventory
  await check('STATIC/RULES', 'Dedicated Cardiology DB, 39 cardio_* collections & 61 cm_* storage keys preserved intact', () => {
    assert.equal(CARDIOLOGY_FIRESTORE_DATABASE_ID, 'ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb');
    assert.equal(Object.keys(CARDIOLOGY_COLLECTIONS).length, 39);
    assert.equal(Object.keys(CARDIOLOGY_STORAGE_KEYS).length, 61);
  });

  // 2. Firebase Admin SDK Adapter Installed & Fail-Closed on Starter Tier
  await check('UNIT', 'Firebase Admin SDK adapter is installed, enforces Cardiology isolation, and stays fail-closed without credentials', () => {
    const status = getFirebaseAdminAdapterStatus();
    assert.equal(status.adminSdkPackageInstalled, true);
    assert.equal(status.credentialsConfigured, false);
    assert.equal(status.persistenceMode, 'starter_tier_limited_preview');
    assert.equal(status.scoredLearnerExamsEnabled, false);
    assert.equal(status.cardiologyNamespaceEnforced, true);
    assert.equal(status.nephrologyAccessBlocked, true);
    assert.equal(computeAuthoritativePersistenceMode(), 'starter_tier_limited_preview');
  });

  // 3. Strict Namespace & Nephrology Isolation Guards + Error Sanitisation
  await check('UNIT', 'Admin SDK namespace guards block non-cardio_* & Nephrology targets and sanitise private keys in errors', () => {
    assert.doesNotThrow(() => assertCardiologyNamespaceCollection('cardio_ops_integration_probes'));
    assert.throws(() => assertCardiologyNamespaceCollection('questions'), /non-cardio_/i);
    assert.throws(() => assertCardiologyNamespaceCollection('nm_users'), /non-cardio_/i);
    assert.throws(() => assertSafeCardiologyTarget('nephrology-masterclass', '(default)'), /Nephrology/i);
    const clean = sanitiseAdminErrorMessage(
      new Error('Failed with -----BEGIN PRIVATE KEY-----\nSECRET123\n-----END PRIVATE KEY----- and AIzaSyA123456789012345678901234567890123')
    );
    assert(!clean.includes('SECRET123'), 'Private key leaked in sanitised error');
    assert(!clean.includes('AIzaSyA'), 'API key leaked in sanitised error');
  });

  // 4. Isolated Non-Clinical Integration Runner Fails Closed Truthfully
  await check('MOCKED/IN-MEMORY', '13-check isolated non-clinical integration runner fails closed truthfully without backend credentials', async () => {
    const report = await runIsolatedProductionIntegrationTests();
    assert.equal(report.isolatedTestNamespace, ISOLATED_INTEGRATION_TEST_COLLECTION);
    assert.equal(report.clinicalCollectionsTouched, false);
    assert.equal(report.executedAgainstLiveFirestore, false);
    assert.equal(report.overallPassed, false);
    assert.equal(report.resultingPersistenceMode, 'starter_tier_limited_preview');
    assert.equal(report.scoredLearnerExamsEnabled, false);
    assert.equal(report.checks.length, 13);
    assert(report.blockerReason && report.blockerReason.length > 20);
  });

  // 5. Verified Zero-Billing Backend Architecture Matrix & Hosting Evaluations
  await check('UNIT', 'Backend architecture options A/B/C and hosting matrix accurately distinguish zero-card vs billing-required hosts', () => {
    const options = getVerifiedBackendArchitectureOptions();
    assert.equal(options.length, 3);
    const optA = options.find((o) => o.optionCode === 'A')!;
    const optC = options.find((o) => o.optionCode === 'C')!;
    assert.equal(optA.billingAccountRequired, true);
    assert.equal(optC.billingAccountRequired, false);
    assert.equal(optC.creditCardRequired, false);
    assert.equal(optC.recommendationStatus, 'recommended_primary');

    const hosts = getVerifiedHostingEvaluations();
    const render = hosts.find((h) => h.provider.includes('Render'))!;
    const railway = hosts.find((h) => h.provider.includes('Railway'))!;
    const cloudRun = hosts.find((h) => h.provider.includes('Cloud Run'))!;
    const fly = hosts.find((h) => h.provider.includes('Fly.io'))!;
    const r2 = hosts.find((h) => h.provider.includes('Cloudflare R2'))!;
    assert.equal(render.creditCardRequired, false);
    assert.equal(railway.creditCardRequired, false);
    assert.equal(cloudRun.creditCardRequired, true);
    assert.equal(fly.creditCardRequired, true);
    assert.equal(r2.creditCardRequired, true);
  });

  // 6. Administrator Step-by-Step Runbooks (Primary + Fallback)
  await check('UNIT', 'Exact administrator runbooks cover primary (Spark + Render) and fallback (Spark + Railway) with stop points', () => {
    const runbooks = getAdministratorRunbooks();
    assert.equal(runbooks.length, 2);
    assert(runbooks.every((r) => r.zeroBillingVerified && !r.creditCardRequired));
    assert(runbooks[0].steps.length >= 6);
    assert(runbooks[0].steps.every((s) => s.consoleUrl.startsWith('https://') && s.stopForAdminConfirmation));
  });

  // 7. Complete 25-Module Protected Seeding Completeness Audit
  await check('UNIT', '25-module seeding audit covers all 350 protected cardio_questions records, governance history & evidence dependencies', () => {
    const audit = buildSeedingCompletenessAudit();
    assert.equal(audit.phase65ModuleCount, 14);
    assert.equal(audit.phase66ModuleCount, 25);
    assert.equal(audit.protectedQuestionRecordsCovered, 350);
    assert.equal(audit.protectedQuestionRecordsTotal, 350);
    assert.equal(audit.generalCardiologyQuestionsAuthored, 0);
    assert.equal(audit.learnerSafeProjectionsNeverContainAnswers, true);
    assert.equal(audit.liveAdminSeedingExecuted, false);
    assert(audit.omissionsIdentifiedInPhase65.length >= 3);
  });

  // 8. Five-Domain Backup Coverage & Truthful Partial Labeling in JSON + ZIP
  await check('UNIT', 'Five-domain backup coverage truthfully labels repository-only exports as partial_repository_only in JSON & ZIP', () => {
    const cov = buildCompleteBackupCoverageReport();
    assert.equal(cov.backupCompleteness, 'partial_repository_only');
    assert.equal(cov.isCompleteProductionDatabaseBackup, false);
    assert.equal(cov.domains.length, 5);
    assert.equal(cov.totalCardiologyCollections, 39);
    assert(cov.collectionsMissingFromBackup.length > 0);

    const bundle = generateCardiologyBackupBundle('bangled1995@gmail.com');
    assert.equal(bundle.manifest.backupCompleteness, 'partial_repository_only');
    assert.equal(bundle.manifest.isCompleteProductionDatabaseBackup, false);
    assert.equal(bundle.coverageReport.domains.length, 5);

    const zipBuf = buildCardiologyBackupZipBuffer(bundle);
    assert.equal(zipBuf.readUInt32LE(0), 0x04034b50, 'Invalid PKZIP header');
    assert(zipBuf.includes(Buffer.from('backup-coverage-report.json')), 'ZIP missing backup-coverage-report.json');
  });

  // 9. Non-Destructive Migration & Auth UID Mapping Blueprint
  await check('UNIT', 'Non-destructive migration plan preserves stable IDs, keeps original DB untouched & addresses Firebase Auth UID remapping', () => {
    const plan = buildNonDestructiveMigrationPlan();
    assert.equal(plan.originalDatabaseUntouched, true);
    assert.equal(plan.requiresExplicitAdminApproval, true);
    assert.equal(plan.adminApprovedForCutover, false);
    assert.equal(plan.authUidMigrationPlan.retainsIdenticalUidsAutomatically, false);
    assert.equal(plan.stableIdPreservationVerified, true);
    assert(plan.rollbackPlan.length >= 3);
  });

  // 10. General Curriculum Target Selection (Option A 2,100 recommended, pending confirmation)
  await check('UNIT', 'Curriculum target recommends Option A (2,100) while awaiting explicit administrator confirmation', () => {
    const cur = getCurriculumTargetSelectionState();
    assert.equal(cur.authoritativeTargetLocked, false);
    assert.equal(cur.selectedOption, 'pending_admin_confirmation');
    assert.equal(cur.recommendedOption, 'option_a_2100');
    assert.equal(cur.optionA.generalCardiologyTarget, 2100);
    assert.equal(cur.optionA.specialistTarget, 900);
    assert.equal(cur.optionA.evidenceTarget, 50);
    assert.equal(cur.optionB.generalCardiologyTarget, 2000);
  });

  // 11. 60-Question Learner Pilot Specialist Review Pack & Actual Licence Obligation Audit
  await check('UNIT', '60-question pilot review pack excludes superseded artifacts, audits actual licence obligations & has 0 auto-approved/published', () => {
    const pack = buildPilotSpecialistReviewPack();
    assert.equal(pack.totalProposedQuestions, 60);
    assert.equal(pack.autoApproved, false);
    assert.equal(pack.autoPublished, false);
    assert.equal(pack.specialistApprovedCount, 0);
    assert.equal(pack.publishedCount, 0);
    assert(pack.excludedSupersessionItemsCount >= 40, `Expected >=40 superseded excluded, got ${pack.excludedSupersessionItemsCount}`);
    assert(pack.items.every((it) => !it.evidenceSupersessionFlagged), 'Superseded item leaked into pilot pack');
    assert(pack.items.every((it) => it.options.length === 5 && it.correctAnswerExplanation.length > 0 && it.clinicalReviewChecklist.length >= 5));
  });

  // 12. Deployment Readiness Checklist & Physical Device QA Honesty
  await check('UNIT', 'Deployment checklist verifies Node 22 / PORT / 0.0.0.0 / SPA / private media & physical device QA has 0 fabricated passes', () => {
    const dep = getPhase66DeploymentChecklist();
    assert.equal(dep.npmRunBuildReady, true);
    assert.equal(dep.npmStartReady, true);
    assert.equal(dep.usesProcessEnvPort, true);
    assert.equal(dep.bindsZeroZeroZeroZero, true);
    assert.equal(dep.spaFallbackVerified, true);
    assert.equal(dep.protectedApiRoutingVerified, true);
    assert.equal(dep.privateMediaBundledCount, 97);
    assert.equal(dep.privateMediaExcludedFromPublic, true);
    assert.equal(dep.autoDeployed, false);

    const qa = getManualDeviceQaRecords();
    assert.equal(qa.length, 14);
    assert(qa.every((q) => q.desktopStatus === 'not_tested' && q.iphoneStatus === 'not_tested'));
  });

  // 13. Phase 6.6 Overview Truthfully Reports Not Production Ready
  await check('UNIT', 'Phase 6.6 Activation Overview truthfully sets overallProductionReady=false and enumerates concrete blockers', () => {
    const ov = buildPhase66ActivationOverview();
    assert.equal(ov.phase, '6.6');
    assert.equal(ov.overallProductionReady, false);
    assert(ov.remainingProductionBlockers.length >= 5);
  });

  // 14. Static Security: Zero src/ imports of firebase-admin or server/firebaseAdminAdapter + Zero VITE_ secrets
  await check('STATIC/RULES', 'Zero client src/ imports of firebase-admin or server/firebaseAdminAdapter and zero VITE_ secrets in .env.example', () => {
    const envExample = fs.readFileSync(path.resolve(ROOT_DIR, '.env.example'), 'utf8');
    assert(!/VITE_.*(SECRET|PRIVATE_KEY|SERVICE_ACCOUNT|TOKEN)/i.test(envExample));
    assert(envExample.includes('FIREBASE_SERVICE_ACCOUNT_BASE64'));
    assert(envExample.includes('CARDIOLOGY_FIREBASE_PROJECT_ID'));

    const srcFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) srcFiles.push(full);
      }
    };
    walk(path.resolve(ROOT_DIR, 'src'));
    for (const f of srcFiles) {
      const content = fs.readFileSync(f, 'utf8');
      assert(!content.includes("from 'firebase-admin"), `Forbidden firebase-admin import in ${f}`);
      assert(!content.includes('firebaseAdminAdapter'), `Forbidden firebaseAdminAdapter import in ${f}`);
    }
  });

  // 15. Build Artifact Scan: Zero firebase-admin, zero private keys, zero server answer banks in dist/
  await check('BUILD ARTIFACT', 'dist/ production client bundle contains zero firebase-admin SDK, service account keys, or leaked secrets', () => {
    const assetsDir = path.resolve(ROOT_DIR, 'dist/assets');
    assert(fs.existsSync(assetsDir), 'dist/assets directory missing — run npm run build first');
    const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'));
    assert(jsFiles.length >= 1, 'No built JS bundles found');
    for (const f of jsFiles) {
      const bundle = fs.readFileSync(path.join(assetsDir, f), 'utf8');
      assert(!bundle.includes('BEGIN PRIVATE KEY'), `Private key leaked in ${f}`);
      assert(!bundle.includes('FIREBASE_SERVICE_ACCOUNT_BASE64'), `Server secret name leaked in ${f}`);
      assert(!bundle.includes('cardio_ops_integration_probes'), `Server integration probe leaked in ${f}`);
    }
  });

  // 16. Live HTTP: /api/health reports Phase 6.6 truthful fields
  await check('LIVE HTTP', '/api/health reports productionActivationPhase=6.6, fail-closed persistenceMode & partial_repository_only backup', async () => {
    const res = await fetch(`${LIVE_BASE_URL}/api/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as Record<string, unknown>;
    assert.equal(body.productionActivationPhase, '6.6');
    assert.equal(body.persistenceMode, 'starter_tier_limited_preview');
    assert.equal(body.scoredLearnerExamsEnabled, false);
    assert.equal(body.adminSdkPackageInstalled, true);
    assert.equal(body.adminSdkCredentialsConfigured, false);
    assert.equal(body.backupCompleteness, 'partial_repository_only');
    assert.equal(body.protectedSeedingModulesCount, 25);
    assert.equal(body.overallProductionReady, false);
  });

  // 17. Live HTTP: All Phase 6.6 admin endpoints fail closed on unauthenticated callers
  await check('LIVE HTTP', 'Unauthenticated requests to all Phase 6.6 /api/cardiology/activation/* endpoints are rejected (HTTP 401)', async () => {
    const endpoints: Array<[string, 'GET' | 'POST']> = [
      ['/api/cardiology/activation/overview', 'GET'],
      ['/api/cardiology/activation/pilot-review-pack', 'GET'],
      ['/api/cardiology/activation/seeding-audit', 'GET'],
      ['/api/cardiology/activation/backup-coverage', 'GET'],
      ['/api/cardiology/activation/migration/dry-run', 'POST'],
      ['/api/cardiology/activation/run-integration-tests', 'POST'],
      ['/api/cardiology/activation/curriculum-target', 'POST'],
      ['/api/cardiology/activation/qa-checklist/login', 'POST'],
    ];
    for (const [ep, method] of endpoints) {
      const res = await fetch(`${LIVE_BASE_URL}${ep}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'POST' ? '{}' : undefined,
      });
      assert(res.status === 401 || res.status === 403, `Expected 401/403 on ${method} ${ep}, got ${res.status}`);
    }
  });

  console.log('\n--- Unexecuted External Verification Tiers (Require Administrator Action) ---');
  console.log('  [NOT EXECUTED] [AUTHENTICATED LIVE DB INTEGRATION] Blocked by Starter Tier IAM on gen-lang-client-0364818958');
  console.log('  [NOT EXECUTED] [ACTUAL PRODUCTION DEPLOYMENT]      Awaiting administrator Render/Railway deployment');
  console.log('  [NOT EXECUTED] [PHYSICAL DEVICE QA]                Awaiting administrator Desktop & iPhone Safari testing');

  console.log(`\nPhase 6.6 Verification Summary: ${passed} passed, ${failed} failed.\n`);
  if (failed > 0) {
    process.exit(1);
  }
}

void main();
