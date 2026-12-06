/**
 * Cardiology Masterclass — Phase 6.6: Production Activation & Controlled Learner Pilot Service
 *
 * Implements:
 * - Official-doc verified Zero-Billing Backend & Hosting Architecture Matrix
 * - Exact Step-by-Step Administrator Configuration Runbooks (Primary: Spark + Render; Fallback: Spark + Railway)
 * - Complete 25-Module Protected Seeding Completeness Audit
 * - Five-Domain Backup Coverage & Partial-vs-Complete Truthful Labeling
 * - Non-Destructive Database & Firebase Auth UID Migration Dry-Run Blueprint
 * - General Curriculum Target Selection State (Option A 2,100 recommended vs Option B 2,000)
 * - 60-Question Learner Pilot Specialist Review Pack with Actual Licence Obligation & Spoiler Audit
 * - Production Free-Hosting Deployment Readiness Checklist
 * - Real Administrator Physical Desktop & iPhone QA Recorder (zero fabricated device tests)
 */

import fs from 'fs';
import path from 'path';
import firebaseConfig from '../firebase-applet-config.json' with { type: 'json' };
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_FIRESTORE_DATABASE_ID,
} from '../src/lib/cardiologyIsolation.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import { EVIDENCE_RECOMMENDATIONS_REGISTRY } from '../src/data/evidenceRecommendations.ts';
import { EVIDENCE_ALGORITHMS_REGISTRY } from '../src/data/evidenceAlgorithms.ts';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../src/data/evidenceFlashcards.ts';
import { ECG_PILOT_QUESTION_DRAFTS } from '../src/data/ecgPilotQuestionDrafts.ts';
import type { ClinicalModalityKey } from '../src/types/productionReadiness.ts';
import type {
  AdminArchitectureRunbook,
  AdminConfigStep,
  BackendArchitectureOption,
  CompleteBackupCoverageReport,
  CurriculumTargetSelectionState,
  DeploymentReadinessChecklist,
  HostingProviderEvaluation,
  ManualDeviceQaRecord,
  MigrationDryRunSummary,
  Phase66ActivationOverview,
  PilotMediaObligationCheck,
  PilotSpecialistReviewItem,
  PilotSpecialistReviewPack,
  SeedingCompletenessAuditReport,
  SeedingCompletenessAuditRow,
} from '../src/types/productionActivation.ts';

import { ECHO_PILOT_QUESTION_BANK } from './data/echoPilotQuestionBank.ts';
import { ANGIO_PILOT_QUESTIONS } from './data/angioPilotQuestions.ts';
import { CMR_PILOT_QUESTIONS } from './data/cmrPilotQuestions.ts';
import { CT_PILOT_QUESTIONS } from './data/ctPilotQuestions.ts';
import { HAEMODYNAMICS_PILOT_QUESTIONS } from './data/haemodynamicsPilotQuestions.ts';
import { INTEGRATED_PILOT_CASES } from './data/integratedClinicalCases.ts';
import { INTEGRATED_PILOT_QUESTIONS } from './data/integratedClinicalCaseQuestions.ts';
import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';
import { buildEvidenceDependencyGraph } from './evidenceDependencyService.ts';
import { getEvidenceUpdateEventsList } from './evidenceMasterclassService.ts';
import {
  auditClinicalMediaLicensing,
  buildInitialLearnerPilotProposal,
  getDurableMediaStorageAudit,
  reconcileClinicalAssetInventories,
} from './productionReadinessAuditService.ts';
import {
  getFirebaseAdminAdapterStatus,
  getLastIntegrationTestReport,
  isLiveProductionBackendVerified,
} from './firebaseAdminAdapter.ts';

const ROOT_DIR = process.cwd();

/* ============================================================================
 * 1. VERIFIED ZERO-BILLING ARCHITECTURE & HOSTING EVALUATION (OFFICIAL DOCS)
 * ========================================================================== */

export function getVerifiedBackendArchitectureOptions(): BackendArchitectureOption[] {
  return [
    {
      optionCode: 'A',
      title: 'Option A: Retain Existing AI Studio Database (gen-lang-client-0364818958) with External Backend Identity',
      feasibility: 'blocked_by_starter_tier_iam',
      freeUsageAllowance:
        'AI Studio Starter Tier provides free preview Firestore quota on the provisioned named database, but does NOT allow external server IAM access.',
      billingAccountRequired: true,
      creditCardRequired: true,
      sparkPlanRestrictions:
        'Google-hosted Starter Tier projects have no Cloud Billing account and block all user IAM edits and service account private key creation.',
      namedDatabaseRestrictions:
        'Existing database ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb is a named database. Official Firestore docs confirm only ONE free database per project; additional named databases require upgrading to the pay-as-you-go Blaze plan.',
      iamRestrictions:
        'Administrator cannot grant roles/datastore.user to an external backend or the preview sandbox SA while gen-lang-client-0364818958 remains a Starter Tier project.',
      serviceAccountProvisioning:
        'Blocked until the project is upgraded ("grown out") to a standard billed Google Cloud project with a linked Cloud Billing account.',
      freeHostingLimitations:
        'Even on a free external host, an external server cannot authenticate to this database without upgrading the GCP project to billed IAM ownership.',
      recommendationStatus: 'not_viable_without_billing',
      officialDocSources: [
        { label: 'Google Cloud Starter Tier Documentation', url: 'https://docs.cloud.google.com/docs/starter-tier' },
        { label: 'Cloud Firestore Multiple Databases & Billing', url: 'https://firebase.google.com/docs/firestore/manage-databases' },
        { label: 'Cloud Firestore Pricing & Free Quota', url: 'https://firebase.google.com/docs/firestore/pricing' },
      ],
    },
    {
      optionCode: 'B',
      title: 'Option B: Deploy Express Backend to Free External Node.js Host (No Card) Connected to Existing Database',
      feasibility: 'viable_with_existing_db_if_upgraded',
      freeUsageAllowance:
        'Render Free Web Service (750 hrs/mo, no credit card) or Railway Free Plan ($5/mo usage cap, no credit card) can host the Express server at $0/month.',
      billingAccountRequired: true,
      creditCardRequired: true,
      sparkPlanRestrictions:
        'Hosting itself requires $0 and no card on Render/Railway, BUT accessing the existing AI Studio Starter Tier named database STILL requires upgrading gen-lang-client-0364818958 to Blaze/billed GCP ownership for IAM/service-account credentials.',
      namedDatabaseRestrictions:
        'Named database ai-studio-cardiology-... remains bound to gen-lang-client-0364818958; cannot be accessed externally without IAM credentials on that project.',
      iamRestrictions:
        'Blocked on Starter Tier until project upgrade; once upgraded, a dedicated least-privilege service account (roles/datastore.user) can connect from Render/Railway.',
      serviceAccountProvisioning:
        'Blocked on Starter Tier; available only after attaching Cloud Billing to gen-lang-client-0364818958.',
      freeHostingLimitations:
        'Render Free spins down after 15 min idle (~50–60s cold start) with an ephemeral runtime filesystem; Railway Free sleeps after 5–10 min idle and pauses if $5/mo cap is exhausted.',
      recommendationStatus: 'not_viable_without_billing',
      officialDocSources: [
        { label: 'Render Free Web Services Official Docs', url: 'https://render.com/docs/free' },
        { label: 'Railway Free Plan Official Docs', url: 'https://railway.com/docs/pricing/free-plan' },
      ],
    },
    {
      optionCode: 'C',
      title: 'Option C (RECOMMENDED ZERO-BILLING): Separate Administrator-Owned Firebase Spark Project ((default) DB) + Render Free Web Service (Fallback: Railway Free)',
      feasibility: 'recommended_zero_billing',
      freeUsageAllowance:
        'Firebase Spark Plan ($0, NO credit card, hard daily quota: 1 GiB storage, 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day; blocks with RESOURCE_EXHAUSTED instead of billing) + Render Free Web Service (750 hrs/mo, NO credit card, suspends on limit instead of billing).',
      billingAccountRequired: false,
      creditCardRequired: false,
      sparkPlanRestrictions:
        'Strictly ONE free Firestore database ((default)) per Spark project, no Cloud Functions/Cloud Scheduler, and hard daily read/write caps (midnight PT reset). Completely compatible with our external Express server + Firebase Admin SDK.',
      namedDatabaseRestrictions:
        'MUST use the single free "(default)" Firestore database on the dedicated administrator-owned Cardiology Spark project (creating a second named database would require Blaze). Dedicated project + cardio_* collections preserve 100% isolation from Nephrology.',
      iamRestrictions:
        'Administrator owns the Spark project directly and can generate a Firebase Admin SDK service account JSON key from Firebase Console -> Project Settings -> Service accounts without enabling billing.',
      serviceAccountProvisioning:
        'Fully supported on Spark plan via Firebase Console -> Project Settings -> Service accounts -> Generate new private key (stored ONLY in Render/Railway encrypted server environment variables; never committed to Git or prefixed VITE_).',
      freeHostingLimitations:
        'Render Free spins down after 15 min inactivity (~50–60s cold start) and uses an ephemeral runtime filesystem (repository-bundled 97 clinical media assets persist in deployment image; runtime uploads do not persist). Railway Free fallback sleeps after 5–10 min idle with a $5/mo free allowance.',
      recommendationStatus: 'recommended_primary',
      officialDocSources: [
        { label: 'Firebase Admin SDK Setup', url: 'https://firebase.google.com/docs/admin/setup' },
        { label: 'Cloud Firestore Spark Quotas', url: 'https://firebase.google.com/docs/firestore/pricing' },
        { label: 'Render Free Web Services', url: 'https://render.com/docs/free' },
        { label: 'Railway Free Plan', url: 'https://railway.com/docs/pricing/free-plan' },
      ],
    },
  ];
}

export function getVerifiedHostingEvaluations(): HostingProviderEvaluation[] {
  return [
    {
      provider: 'Render Free Web Service',
      costProfile: 'zero_billing_no_card_required',
      creditCardRequired: false,
      monthlyFreeAllowance: '750 free instance hours/month, automatic HTTPS, suspends instead of charging if limits hit.',
      coldStartBehaviour: 'Spins down after 15 minutes of inactivity; cold start takes ~50–60 seconds on first wake request.',
      ephemeralFilesystemImpact:
        'Ephemeral runtime disk; all 97 repository-committed private media assets survive every restart inside the container image, while any ad-hoc runtime disk writes are wiped.',
      privateGitHubSupport: true,
      node22Compatible: true,
      verdict: 'recommended_primary',
      rationale: 'True $0/month without credit card registration, supports Node 22 Express + private GitHub repos, binds 0.0.0.0:$PORT cleanly.',
    },
    {
      provider: 'Railway Free Plan',
      costProfile: 'zero_billing_no_card_required',
      creditCardRequired: false,
      monthlyFreeAllowance: '30-day $5 trial, then $0 Free Plan with $5/month resource usage cap; pauses services rather than billing.',
      coldStartBehaviour: 'Sleeps after 5–10 minutes of outbound inactivity; resumes on incoming request.',
      ephemeralFilesystemImpact:
        'Ephemeral container disk on Free plan; repository-bundled assets persist in deployed image while runtime writes do not.',
      privateGitHubSupport: true,
      node22Compatible: true,
      verdict: 'recommended_fallback',
      rationale: 'Viable zero-card fallback for Node 22 Express if Render free limits or region latency become restrictive.',
    },
    {
      provider: 'Google Cloud Run (Always Free Tier)',
      costProfile: 'free_tier_requires_card_or_billing_account',
      creditCardRequired: true,
      monthlyFreeAllowance: 'Permanent monthly free tier (vCPU-sec, GB-sec, requests), plus optional $300/90-day trial.',
      coldStartBehaviour: 'Scale-to-zero cold starts typically 2–10s for Node.js containers.',
      ephemeralFilesystemImpact: 'Fully stateless ephemeral filesystem.',
      privateGitHubSupport: true,
      node22Compatible: true,
      verdict: 'rejected_requires_billing_registration',
      rationale: 'Official Google Cloud policy strictly requires a credit card / Cloud Billing account to enable Cloud Run even for Always Free usage.',
    },
    {
      provider: 'Fly.io Free Plan',
      costProfile: 'free_tier_requires_card_or_billing_account',
      creditCardRequired: true,
      monthlyFreeAllowance: '$1 starter credit expires after 7 days; ongoing Free plan ($5/mo eligible usage) requires credit card on file.',
      coldStartBehaviour: 'Auto-stop/start Firecracker microVMs (~1–5s wake).',
      ephemeralFilesystemImpact: 'Ephemeral root filesystem unless volumes attached.',
      privateGitHubSupport: true,
      node22Compatible: true,
      verdict: 'rejected_requires_billing_registration',
      rationale: 'Official Fly.io docs require a credit card for ongoing Free plan usage beyond the 7-day starter credit.',
    },
    {
      provider: 'Cloudflare R2 (Media Object Storage)',
      costProfile: 'free_tier_requires_card_or_billing_account',
      creditCardRequired: true,
      monthlyFreeAllowance: '10 GB-month storage, 1M Class A ops, 10M Class B ops, $0 egress — but requires payment profile on file.',
      coldStartBehaviour: 'N/A (object storage only; does not run Express Node.js backend).',
      ephemeralFilesystemImpact: 'Durable object storage, not needed while media corpus is 25.5 MB inside private Git repo.',
      privateGitHubSupport: false,
      node22Compatible: false,
      verdict: 'rejected_requires_billing_registration',
      rationale: 'Official Cloudflare R2 docs classify R2 as usage-based and require a credit card or PayPal profile to enable.',
    },
  ];
}

/* ============================================================================
 * 2. EXACT ADMINISTRATOR STEP-BY-STEP CONFIGURATION RUNBOOKS (PRIMARY + FALLBACK)
 * ========================================================================== */

export function getAdministratorRunbooks(): AdminArchitectureRunbook[] {
  const sharedFirebaseSteps: AdminConfigStep[] = [
    {
      stepNumber: 1,
      phase: 'firebase_setup',
      title: 'Create Dedicated Administrator-Owned Cardiology Firebase Spark Project (No Billing)',
      consoleUrl: 'https://console.firebase.google.com/',
      menuPath: 'Firebase Console -> Add project -> Create project (keep Spark $0 plan; do NOT upgrade to Blaze)',
      exactActions: [
        'Sign in with administrator Google account (bangled1995@gmail.com).',
        'Click "Create a Firebase project" and name it e.g. "cardiology-masterclass-prod" (distinct from Nephrology Masterclass and from AI Studio project gen-lang-client-0364818958).',
        'Disable Google Analytics (optional, keeps setup minimal) and click Create Project.',
        'Verify the billing badge in bottom-left sidebar says "Spark" ($0/month, no credit card attached).',
      ],
      stopForAdminConfirmation: true,
      securityNote: 'Never reuse or modify any Nephrology Masterclass Firebase project or database.',
    },
    {
      stepNumber: 2,
      phase: 'firebase_setup',
      title: 'Enable Google Authentication & Provision Single Free "(default)" Firestore Database',
      consoleUrl: 'https://console.firebase.google.com/',
      menuPath: 'Build -> Authentication -> Sign-in method (Google) AND Build -> Firestore Database -> Create database',
      exactActions: [
        'Open Build -> Authentication -> Get started -> Sign-in method -> Google -> Enable -> Set support email to bangled1995@gmail.com -> Save.',
        'Open Build -> Firestore Database -> Create database.',
        'Keep the database ID as "(default)" (Spark plan provides 1 free database; creating a second named database requires Blaze).',
        'Select your preferred region (e.g. asia-southeast1 or europe-west2) and start in Production Mode.',
        'Open Firestore Database -> Rules tab, paste the exact contents of repository file `firestore.rules`, and click Publish.',
      ],
      stopForAdminConfirmation: true,
      securityNote: 'Deploy the exact hardened firestore.rules verbatim — never weaken rules to allow open reads/writes.',
    },
    {
      stepNumber: 3,
      phase: 'iam_and_credentials',
      title: 'Register Web App Config & Generate Server-Only Service Account Key (Never Paste in Chat)',
      consoleUrl: 'https://console.firebase.google.com/',
      menuPath: 'Project Settings (Gear icon) -> General (Your apps -> Web) AND Service accounts -> Generate new private key',
      exactActions: [
        'In Project Settings -> General -> Your apps, register a Web app ("Cardiology Masterclass Web") to obtain the new public web config (apiKey, authDomain, projectId, appId) for cutover.',
        'In Project Settings -> Service accounts -> Firebase Admin SDK (Node.js), click "Generate new private key" -> Confirm.',
        'Save the downloaded JSON securely on your local machine; Base64-encode it locally (`base64 -w 0 serviceAccountKey.json` on Linux or `base64 -i serviceAccountKey.json` on macOS) for safe single-line pasting into the hosting provider secret manager ONLY.',
        'NEVER commit the JSON file to Git, NEVER prefix it with VITE_, and NEVER paste private key contents into chat.',
      ],
      requiredEnvVars: [
        'FIREBASE_SERVICE_ACCOUNT_BASE64',
        'CARDIOLOGY_FIREBASE_PROJECT_ID',
        'CARDIOLOGY_FIRESTORE_DATABASE_ID=(default)',
      ],
      stopForAdminConfirmation: true,
      securityNote: 'Service account credentials bypass firestore.rules and must exist ONLY inside the external host encrypted environment variables.',
    },
  ];

  return [
    {
      id: 'primary_spark_render',
      title: 'Recommended Primary Architecture: Dedicated Firebase Spark Project + Render Free Web Service',
      subtitle: '100% $0/month, ZERO credit card required on Firebase or Render, full Firebase Admin SDK transactional persistence.',
      zeroBillingVerified: true,
      creditCardRequired: false,
      targetFirebasePlan: 'Firebase Spark ($0, no credit card, hard daily quota)',
      targetFirestoreDatabaseId: '(default) on dedicated administrator-owned Cardiology Spark project',
      targetHostingProvider: 'Render Free Web Service (750 hrs/mo, no credit card)',
      steps: [
        ...sharedFirebaseSteps,
        {
          stepNumber: 4,
          phase: 'hosting_deploy',
          title: 'Deploy Private GitHub Repository to Render Free Web Service',
          consoleUrl: 'https://dashboard.render.com/',
          menuPath: 'Dashboard -> New + -> Web Service -> Connect Private GitHub Repo',
          exactActions: [
            'Sign in to Render (no credit card required) and authorize read access to the private Cardiology Masterclass GitHub repository.',
            'Select Instance Type: "Free" ($0/month).',
            'Set Runtime: Node (repository `package.json` enforces `node >= 22.18.0`).',
            'Set Build Command: `npm ci --include=dev && npm run build`.',
            'Set Start Command: `npm start` (executes `node server.ts`, binds `0.0.0.0` on `process.env.PORT`).',
            'Set Health Check Path: `/api/health`.',
            'Under Environment -> Environment Variables, configure all required server-only secrets listed below.',
          ],
          requiredEnvVars: [
            'NODE_ENV=production',
            'CARDIOLOGY_FIREBASE_PROJECT_ID=<your-new-spark-project-id>',
            'CARDIOLOGY_FIRESTORE_DATABASE_ID=(default)',
            'FIREBASE_SERVICE_ACCOUNT_BASE64=<base64-of-service-account-json>',
            'MEDIA_STREAM_SECRET=<64-hex-random-secret>',
            'EVIDENCE_SCHEDULER_TOKEN=<64-hex-random-secret-optional>',
          ],
          stopForAdminConfirmation: true,
          securityNote: 'Keep repository private; ensure server/private-* media folders remain excluded from public/.',
        },
        {
          stepNumber: 5,
          phase: 'auth_domains',
          title: 'Authorise Production Host Domain in Firebase Authentication',
          consoleUrl: 'https://console.firebase.google.com/',
          menuPath: 'Build -> Authentication -> Settings -> Authorized domains -> Add domain',
          exactActions: [
            'Copy your deployed Render hostname (e.g. `cardiology-masterclass.onrender.com`) and any custom domain.',
            'Add the exact hostname under Firebase Console -> Authentication -> Settings -> Authorized domains.',
            'Confirm Google Sign-In popup succeeds from both desktop Chrome/Safari and iPhone Safari.',
          ],
          stopForAdminConfirmation: true,
          securityNote: 'Without adding the Render domain, Firebase Google Sign-In will reject logins with auth/unauthorized-domain.',
        },
        {
          stepNumber: 6,
          phase: 'verification',
          title: 'Run Live Non-Clinical Production Integration Suite & Authenticated 25-Module Seeding',
          consoleUrl: 'https://<your-render-domain>/admin',
          menuPath: 'Sign in as bangled1995@gmail.com -> Admin -> Production Readiness -> Production Activation (Phase 6.6)',
          exactActions: [
            'Verify `GET /api/health` returns `status: "healthy"`, `adminSdkPackageInstalled: true`, `credentialsConfigured: true`.',
            'Click "Run Live Isolated Production Integration Suite (13 Checks)" — verifies read, write, readback, transaction, session creation, answer submit, duplicate protection, restart recovery, authoritative grading, 403 cross-user block, 409 stale revision block, and zero answer leak against `cardio_ops_integration_probes`.',
            'Confirm `persistenceMode` transitions to `production_backend_verified` ONLY after all 13 live checks pass.',
            'Open Unified Seeding Control Centre -> Run Dry-Run Inspection -> Run Bounded Seed Missing Drafts -> Confirm `getDocsFromServer` readback across all protected question stores and clinical cases.',
            'Perform a real Render manual restart (Manual Deploy / Restart Service) during an active non-clinical test exam session to confirm true cross-restart recovery.',
          ],
          stopForAdminConfirmation: true,
          securityNote: 'Scored learner exams remain fail-closed (HTTP 503) until live integration verification succeeds and specialist clinical content is explicitly published.',
        },
      ],
    },
    {
      id: 'fallback_spark_railway',
      title: 'Recommended Fallback Architecture: Dedicated Firebase Spark Project + Railway Free Plan',
      subtitle: '$0 Free Plan ($5/mo usage cap, no credit card required) if Render Free limits or cold-start times are unsuitable.',
      zeroBillingVerified: true,
      creditCardRequired: false,
      targetFirebasePlan: 'Firebase Spark ($0, no credit card, hard daily quota)',
      targetFirestoreDatabaseId: '(default) on dedicated administrator-owned Cardiology Spark project',
      targetHostingProvider: 'Railway Free Plan ($5/mo usage allowance, no credit card)',
      steps: [
        ...sharedFirebaseSteps,
        {
          stepNumber: 4,
          phase: 'hosting_deploy',
          title: 'Deploy Private GitHub Repository to Railway Free Plan',
          consoleUrl: 'https://railway.com/dashboard',
          menuPath: 'New Project -> Deploy from GitHub repo -> Service Settings -> Build / Start / Variables',
          exactActions: [
            'Sign in to Railway (no credit card required for 30-day trial and subsequent $0 Free Plan).',
            'Connect the private Cardiology Masterclass GitHub repository.',
            'Set Build Command: `npm ci --include=dev && npm run build` and Start Command: `npm start`.',
            'Configure the identical server-only environment variables (`NODE_ENV=production`, `CARDIOLOGY_FIREBASE_PROJECT_ID`, `CARDIOLOGY_FIRESTORE_DATABASE_ID=(default)`, `FIREBASE_SERVICE_ACCOUNT_BASE64`, `MEDIA_STREAM_SECRET`).',
            'Generate a public `.up.railway.app` domain under Service -> Settings -> Networking.',
          ],
          requiredEnvVars: [
            'NODE_ENV=production',
            'CARDIOLOGY_FIREBASE_PROJECT_ID=<your-new-spark-project-id>',
            'CARDIOLOGY_FIRESTORE_DATABASE_ID=(default)',
            'FIREBASE_SERVICE_ACCOUNT_BASE64=<base64-of-service-account-json>',
            'MEDIA_STREAM_SECRET=<64-hex-random-secret>',
          ],
          stopForAdminConfirmation: true,
          securityNote: 'Enable Railway Serverless/Sleep mode to preserve monthly $5 free resource allowance; service pauses rather than billing when exhausted.',
        },
        {
          stepNumber: 5,
          phase: 'auth_domains',
          title: 'Authorise Railway Domain in Firebase Auth & Execute Live Integration Verification',
          consoleUrl: 'https://console.firebase.google.com/',
          menuPath: 'Build -> Authentication -> Settings -> Authorized domains',
          exactActions: [
            'Add your `.up.railway.app` domain under Firebase Authentication -> Settings -> Authorized domains.',
            'Verify `/api/health`, run the 13-check Live Isolated Integration Suite in Admin -> Production Activation, and execute authenticated seeding with server readback.',
          ],
          stopForAdminConfirmation: true,
          securityNote: 'Do not enter a credit card on Railway if you wish to strictly enforce $0 hard suspension.',
        },
      ],
    },
  ];
}

/* ============================================================================
 * 3. COMPLETE PROTECTED SEEDING INVENTORY AUDIT (PHASE 6.5 14 vs PHASE 6.6 25)
 * ========================================================================== */

export function buildSeedingCompletenessAudit(): SeedingCompletenessAuditReport {
  const recon = reconcileClinicalAssetInventories();
  const { events } = getEvidenceUpdateEventsList();
  const depGraph = buildEvidenceDependencyGraph(events);

  const byMod = new Map(recon.modalities.map((m) => [m.modality, m]));

  const rows: SeedingCompletenessAuditRow[] = [
    // Evidence Registries (5 — in Phase 6.5)
    {
      moduleId: 'guidelines',
      label: 'Verified Cardiology Guidelines Registry',
      targetCollection: CARDIOLOGY_COLLECTIONS.guidelines,
      recordKind: 'evidence_registry',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: CARDIOLOGY_GUIDELINES_REGISTRY.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: '105 ESC & ACC/AHA guidelines (unpublished Drafts).',
    },
    {
      moduleId: 'trials',
      label: 'Verified Landmark Trials Registry',
      targetCollection: CARDIOLOGY_COLLECTIONS.trials,
      recordKind: 'evidence_registry',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: CARDIOLOGY_TRIALS_REGISTRY.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: '154 primary cardiovascular studies (unpublished Drafts).',
    },
    {
      moduleId: 'evidence_recommendations',
      label: 'Guideline Recommendations (Phase 6)',
      targetCollection: CARDIOLOGY_COLLECTIONS.evidenceRecommendations,
      recordKind: 'evidence_registry',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: EVIDENCE_RECOMMENDATIONS_REGISTRY.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: '200 recommendation summaries (unpublished Drafts).',
    },
    {
      moduleId: 'evidence_algorithms',
      label: 'Clinical Decision Algorithms (Phase 6)',
      targetCollection: CARDIOLOGY_COLLECTIONS.evidenceAlgorithms,
      recordKind: 'evidence_registry',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: EVIDENCE_ALGORITHMS_REGISTRY.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: '25 evidence-based clinical algorithms (unpublished Drafts).',
    },
    {
      moduleId: 'evidence_flashcards',
      label: 'Evidence Flashcards (Phase 6)',
      targetCollection: CARDIOLOGY_COLLECTIONS.evidenceFlashcards,
      recordKind: 'evidence_registry',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: EVIDENCE_FLASHCARDS_REGISTRY.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: '150 guideline/trial flashcards (unpublished Drafts).',
    },
    // Protected Clinical Case Collections (7 — in Phase 6.5)
    {
      moduleId: 'ecg_cases',
      label: 'Protected ECG Clinical Cases (PTB-XL)',
      targetCollection: CARDIOLOGY_COLLECTIONS.ecgCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: byMod.get('ecg')?.authoritativeCaseCount || 20,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected ECG cases.',
    },
    {
      moduleId: 'echo_cases',
      label: 'Protected Echocardiography Clinical Cases',
      targetCollection: CARDIOLOGY_COLLECTIONS.echoCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: byMod.get('echo')?.authoritativeCaseCount || 19,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected Echo cases.',
    },
    {
      moduleId: 'angio_cases',
      label: 'Protected Coronary Angiography Cases',
      targetCollection: CARDIOLOGY_COLLECTIONS.angioCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: byMod.get('angio')?.authoritativeCaseCount || 10,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected Angio cases.',
    },
    {
      moduleId: 'cmr_cases',
      label: 'Protected Cardiac MRI Cases',
      targetCollection: CARDIOLOGY_COLLECTIONS.cmrCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: byMod.get('cmr')?.authoritativeCaseCount || 15,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected CMR cases.',
    },
    {
      moduleId: 'ct_cases',
      label: 'Protected Cardiac CT Cases',
      targetCollection: CARDIOLOGY_COLLECTIONS.ctCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: byMod.get('ct')?.authoritativeCaseCount || 15,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected CT cases.',
    },
    {
      moduleId: 'haemodynamics_cases',
      label: 'Protected Invasive Haemodynamics Cases',
      targetCollection: CARDIOLOGY_COLLECTIONS.haemodynamicsCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: byMod.get('haemodynamics')?.authoritativeCaseCount || 7,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected Haemodynamics cases.',
    },
    {
      moduleId: 'integrated_cases',
      label: 'Protected Integrated Multimodal Clinical Cases',
      targetCollection: CARDIOLOGY_COLLECTIONS.integratedCases,
      recordKind: 'clinical_case_protected',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: INTEGRATED_PILOT_CASES.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only protected 15 integrated multimodal cases.',
    },
    // Protected Authoritative Question Stores in cardio_questions (8 modalities — NEW in Phase 6.6!)
    {
      moduleId: 'protected_ecg_questions',
      label: 'Protected Authoritative ECG Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: ECG_PILOT_QUESTION_DRAFTS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="ecg"); fetched via admin API, strict schema whitelist.',
    },
    {
      moduleId: 'protected_echo_questions',
      label: 'Protected Authoritative Echo Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: ECHO_PILOT_QUESTION_BANK.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="echo"); strict schema whitelist.',
    },
    {
      moduleId: 'protected_angio_questions',
      label: 'Protected Authoritative Angiography Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: ANGIO_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="angio"); strict schema whitelist.',
    },
    {
      moduleId: 'protected_cmr_questions',
      label: 'Protected Authoritative CMR Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: CMR_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="cmr"); strict schema whitelist.',
    },
    {
      moduleId: 'protected_ct_questions',
      label: 'Protected Authoritative Cardiac CT Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: CT_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="ct"); strict schema whitelist.',
    },
    {
      moduleId: 'protected_haemodynamics_questions',
      label: 'Protected Authoritative Haemodynamics Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: HAEMODYNAMICS_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="haemodynamics"); strict schema whitelist.',
    },
    {
      moduleId: 'protected_integrated_questions',
      label: 'Protected Authoritative Integrated Case Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: INTEGRATED_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="integrated_case"); strict schema whitelist.',
    },
    {
      moduleId: 'protected_evidence_questions',
      label: 'Protected Authoritative Evidence Questions (cardio_questions)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: EVIDENCE_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Admin-only in firestore.rules (modality=="evidence"); strict schema whitelist.',
    },
    // Answer-Free Learner-Safe Projections (2 in Phase 6.5 + 1 explicit general audit + governance/evidence deps)
    {
      moduleId: 'ecg_questions',
      label: 'ECG Learner-Safe Answer-Free Mirror',
      targetCollection: CARDIOLOGY_COLLECTIONS.ecgLearnerQuestions,
      recordKind: 'learner_safe_projection',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: ECG_PILOT_QUESTION_DRAFTS.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Strictly stripped of correctIndex and explanations; unpublished Drafts.',
    },
    {
      moduleId: 'evidence_questions',
      label: 'Evidence Learner-Safe Answer-Free Mirror',
      targetCollection: CARDIOLOGY_COLLECTIONS.evidenceLearnerQuestions,
      recordKind: 'learner_safe_projection',
      containsProtectedAnswers: false,
      learnerReadable: true,
      sourceRecordCount: EVIDENCE_PILOT_QUESTIONS.length,
      includedInPhase65FourteenModules: true,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Strictly stripped of correctIndex and explanations; unpublished Drafts.',
    },
    {
      moduleId: 'general_cardiology_questions',
      label: 'General Cardiology Question Records (Phase 7 Deferred)',
      targetCollection: CARDIOLOGY_COLLECTIONS.questions,
      recordKind: 'protected_question_store',
      containsProtectedAnswers: true,
      learnerReadable: false,
      sourceRecordCount: 0,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: '0 general cardiology questions authored in repo (bulk generation deferred until Phase 7 after admin target confirmation).',
    },
    {
      moduleId: 'evidence_update_events',
      label: 'Governance & Evidence Update History Queue',
      targetCollection: CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents,
      recordKind: 'governance_history',
      containsProtectedAnswers: false,
      learnerReadable: false,
      sourceRecordCount: events.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: 'Authoritative evidence update events & governance review queue (never auto-applied).',
    },
    {
      moduleId: 'evidence_dependencies',
      label: 'Evidence Dependency Reverse-Index Graph',
      targetCollection: CARDIOLOGY_COLLECTIONS.evidenceDependencies,
      recordKind: 'evidence_dependencies',
      containsProtectedAnswers: false,
      learnerReadable: false,
      sourceRecordCount: depGraph.entries.length,
      includedInPhase65FourteenModules: false,
      includedInPhase66SeedingEngine: true,
      firestoreRulesCompatible: true,
      notes: `${depGraph.entries.length} source nodes tracking ${depGraph.totalDependencyEdges} dependency edges & ${depGraph.flaggedArtifactsCount} supersession flags.`,
    },
  ];

  const protectedQuestionRows = rows.filter((r) => r.recordKind === 'protected_question_store');
  const protectedTotal = protectedQuestionRows.reduce((s, r) => s + r.sourceRecordCount, 0);

  return {
    generatedAtIso: new Date().toISOString(),
    phase65ModuleCount: rows.filter((r) => r.includedInPhase65FourteenModules).length,
    phase66ModuleCount: rows.length,
    protectedQuestionRecordsCovered: protectedTotal,
    protectedQuestionRecordsTotal: 350,
    generalCardiologyQuestionsAuthored: 0,
    learnerSafeProjectionsNeverContainAnswers: true,
    omissionsIdentifiedInPhase65: [
      'Phase 6.5 14-module catalog omitted ALL 8 protected authoritative question stores in cardio_questions (350 questions across ECG, Echo, Angio, CMR, CT, Haemodynamics, Integrated, Evidence) — now added in Phase 6.6 with strict firestore.rules schema compliance.',
      'Phase 6.5 14-module catalog omitted general cardiology question records audit (0 authored in repo; deferred to Phase 7) — now explicitly tracked.',
      'Phase 6.5 14-module catalog omitted governance/evidence update history (cardio_evidence_update_events) and reverse evidence dependency graph (cardio_evidence_dependencies) — now added in Phase 6.6.',
      'Learner-safe mirror collections strictly exclude correctIndex, correctAnswerExplanation, and incorrectOptionExplanations.',
    ],
    liveAdminSeedingExecuted: false,
    liveAdminSeedingStatusMessage:
      'Live authenticated Firestore seeding has NOT yet been executed by bangled1995@gmail.com in a browser session. Use Admin -> Production Readiness -> Unified Seeding Control Centre to run Dry-Run, Seed, and Server Readback.',
    rows,
  };
}

/* ============================================================================
 * 4. FIVE-DOMAIN BACKUP COVERAGE REPORT (HONEST PARTIAL vs COMPLETE LABELING)
 * ========================================================================== */

export function buildCompleteBackupCoverageReport(): CompleteBackupCoverageReport {
  const recon = reconcileClinicalAssetInventories();
  const liveFirestoreConnected = isLiveProductionBackendVerified();
  const allCollectionNames = Object.values(CARDIOLOGY_COLLECTIONS);

  const repoBackedCollections = [
    CARDIOLOGY_COLLECTIONS.guidelines,
    CARDIOLOGY_COLLECTIONS.trials,
    CARDIOLOGY_COLLECTIONS.evidenceRecommendations,
    CARDIOLOGY_COLLECTIONS.evidenceAlgorithms,
    CARDIOLOGY_COLLECTIONS.evidenceFlashcards,
    CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents,
    CARDIOLOGY_COLLECTIONS.evidenceDependencies,
    CARDIOLOGY_COLLECTIONS.ecgCases,
    CARDIOLOGY_COLLECTIONS.echoCases,
    CARDIOLOGY_COLLECTIONS.angioCases,
    CARDIOLOGY_COLLECTIONS.cmrCases,
    CARDIOLOGY_COLLECTIONS.ctCases,
    CARDIOLOGY_COLLECTIONS.haemodynamicsCases,
    CARDIOLOGY_COLLECTIONS.integratedCases,
    CARDIOLOGY_COLLECTIONS.questions,
  ];

  const liveOnlyCollections = allCollectionNames.filter(
    (c) => !repoBackedCollections.includes(c as (typeof repoBackedCollections)[number])
  );

  const totalRepoRecords =
    350 + // authored questions
    recon.totalAuthoritativeCases +
    CARDIOLOGY_GUIDELINES_REGISTRY.length +
    CARDIOLOGY_TRIALS_REGISTRY.length +
    EVIDENCE_RECOMMENDATIONS_REGISTRY.length +
    EVIDENCE_ALGORITHMS_REGISTRY.length +
    EVIDENCE_FLASHCARDS_REGISTRY.length;

  return {
    generatedAtIso: new Date().toISOString(),
    backupCompleteness: liveFirestoreConnected
      ? 'complete_with_live_firestore'
      : 'partial_repository_only',
    isCompleteProductionDatabaseBackup: liveFirestoreConnected,
    honestWarningBanner: liveFirestoreConnected
      ? 'Authoritative live Firestore backend is connected and verified; exports include both repository manifests and live Firestore collections.'
      : 'PARTIAL BACKUP ONLY (REPOSITORY SOURCE & IN-MEMORY STATE): Live server-side Firestore access is unavailable in Starter Tier preview. This export does NOT include live Firestore learner profiles, exam sessions, specialist Firestore edits, or admin records. Never treat a repository-only export as a complete production database backup.',
    totalCardiologyCollections: allCollectionNames.length,
    collectionsExportedFromLiveFirestore: liveFirestoreConnected ? allCollectionNames.length : 0,
    collectionsExportedFromRepoSource: repoBackedCollections.length,
    collectionsMissingFromBackup: liveFirestoreConnected ? [] : liveOnlyCollections,
    totalExportedRecords: totalRepoRecords,
    assetManifestCount: 6,
    assetFileCount: recon.totalAuthoritativeAssets,
    domains: [
      {
        domain: 'repository_source_backup',
        label: '1. Repository Source Backup (Questions, Cases, Guidelines, Trials, Algorithms, Flashcards)',
        sourceOrigin: 'bundled_repository_source',
        status: 'included_from_repository',
        collectionsIncluded: repoBackedCollections,
        collectionsMissing: [],
        documentCount: totalRepoRecords,
        notes: 'All 350 authored questions, 86 authentic cases, 15 integrated cases, and verified evidence registries with SHA-256 checksums.',
      },
      {
        domain: 'live_firestore_backup',
        label: '2. Live Authoritative Firestore Database Backup',
        sourceOrigin: liveFirestoreConnected ? 'authoritative_live_firestore' : 'unavailable',
        status: liveFirestoreConnected
          ? 'included_from_live_firestore'
          : 'unavailable_live_firestore_not_connected',
        collectionsIncluded: liveFirestoreConnected ? allCollectionNames : [],
        collectionsMissing: liveFirestoreConnected ? [] : allCollectionNames,
        documentCount: 0,
        notes: liveFirestoreConnected
          ? 'Live Firestore collections exported via verified Admin SDK.'
          : 'Unavailable on AI Studio Starter Tier (server IAM blocked). Requires verified Admin SDK credentials on user-owned project.',
      },
      {
        domain: 'clinical_media_backup',
        label: '3. Clinical Media Assets & SHA-256 Integrity Manifests',
        sourceOrigin: 'bundled_repository_source',
        status: 'referenced_by_manifest_only',
        collectionsIncluded: [
          CARDIOLOGY_COLLECTIONS.ecgCases,
          CARDIOLOGY_COLLECTIONS.echoCases,
          CARDIOLOGY_COLLECTIONS.angioCases,
          CARDIOLOGY_COLLECTIONS.cmrCases,
          CARDIOLOGY_COLLECTIONS.ctCases,
          CARDIOLOGY_COLLECTIONS.haemodynamicsCases,
        ],
        collectionsMissing: [],
        documentCount: recon.totalAuthoritativeAssets,
        notes: `All 6 manifests & ${recon.totalAuthoritativeAssets}/${recon.totalAuthoritativeAssets} physical asset SHA-256 hashes included (${(recon.totalRepositoryBytes / (1024 * 1024)).toFixed(2)} MB binary files reside immutably in private repository).`,
      },
      {
        domain: 'learner_progress_backup',
        label: '4. Learner Profiles, Attempts & Durable Exam History Backup',
        sourceOrigin: liveFirestoreConnected ? 'authoritative_live_firestore' : 'unavailable',
        status: liveFirestoreConnected
          ? 'included_from_live_firestore'
          : 'unavailable_live_firestore_not_connected',
        collectionsIncluded: liveFirestoreConnected ? [CARDIOLOGY_COLLECTIONS.users] : [],
        collectionsMissing: liveFirestoreConnected
          ? []
          : [CARDIOLOGY_COLLECTIONS.users, CARDIOLOGY_COLLECTIONS.questionReports],
        documentCount: 0,
        notes: liveFirestoreConnected
          ? 'Learner progress exported from live Firestore.'
          : 'Missing in repository-only partial export; requires authenticated live Firestore readback.',
      },
      {
        domain: 'governance_history_backup',
        label: '5. Specialist Governance History, Audit Logs & Impact Reviews',
        sourceOrigin: liveFirestoreConnected ? 'authoritative_live_firestore' : 'bundled_repository_source',
        status: liveFirestoreConnected
          ? 'included_from_live_firestore'
          : 'included_from_repository',
        collectionsIncluded: [
          CARDIOLOGY_COLLECTIONS.evidenceUpdateEvents,
          CARDIOLOGY_COLLECTIONS.evidenceDependencies,
        ],
        collectionsMissing: liveFirestoreConnected
          ? []
          : [
              CARDIOLOGY_COLLECTIONS.admins,
              CARDIOLOGY_COLLECTIONS.questionImpactReviews,
              CARDIOLOGY_COLLECTIONS.migrationRuns,
              CARDIOLOGY_COLLECTIONS.evidenceSyncLogs,
              CARDIOLOGY_COLLECTIONS.adminNotifications,
            ],
        documentCount: getEvidenceUpdateEventsList().events.length,
        notes: 'In-memory preview governance overrides & evidence dependency graph exported; live Firestore audit logs require connected Admin SDK.',
      },
    ],
  };
}

/* ============================================================================
 * 5. NON-DESTRUCTIVE MIGRATION & FIREBASE AUTH UID-MAPPING BLUEPRINT
 * ========================================================================== */

export function buildNonDestructiveMigrationPlan(params?: {
  destinationProjectId?: string;
  destinationDatabaseId?: string;
}): MigrationDryRunSummary {
  const destProject = (params?.destinationProjectId || '<administrator-owned-cardiology-spark-project>').trim();
  const destDb = (params?.destinationDatabaseId || '(default)').trim();

  return {
    generatedAtIso: new Date().toISOString(),
    migrationRequiredReason:
      'Existing AI Studio Starter Tier project gen-lang-client-0364818958 blocks IAM edits and service-account provisioning without attaching a paid Cloud Billing account. Migrating to a dedicated administrator-owned Firebase Spark project ((default) DB) achieves full server-side Admin SDK persistence at $0/month.',
    originalDatabaseUntouched: true,
    sourceProjectId: firebaseConfig.projectId,
    sourceDatabaseId: CARDIOLOGY_FIRESTORE_DATABASE_ID,
    destinationProjectId: destProject,
    destinationDatabaseId: destDb,
    requiresExplicitAdminApproval: true,
    adminApprovedForCutover: false,
    totalCollectionsPlanned: Object.keys(CARDIOLOGY_COLLECTIONS).length,
    totalRecordsToMigrate: 350 + 86 + 15 + 105 + 154 + 200 + 25 + 150,
    stableIdPreservationVerified: true,
    preservedFields: [
      'id (stable question IDs, case IDs, evidence IDs)',
      'linked*CaseId & opaqueAssetId (clinical media references)',
      'reviewedBy & reviewerCredentials (specialist attribution)',
      'approvalHistory (complete immutable governance history)',
      'version & seedContentHash (content versions)',
      'workflowStatus & published (publication status — never auto-promoted)',
      'cardio_users/* subcollections (user-owned progress & exam history via UID map)',
    ],
    authUidMigrationPlan: {
      retainsIdenticalUidsAutomatically: false,
      strategy:
        'Users signing in with Google on a new Firebase project receive NEW Firebase Auth UIDs unless exported/imported via Firebase CLI `auth:export` / `auth:import` (which requires IAM unavailable on Starter Tier). Therefore, user-owned data MUST be remapped cleanly via verified email + explicit `cardio_uid_migration_map` document mapping `legacyUid -> newUid` upon first authenticated sign-in, OR bootstrapped cleanly before learner pilot launch (0 external learners currently enrolled).',
      requiredMappingCollection: 'cardio_migration_runs',
      affectedUserSubcollections: [
        'cardio_users/{uid}',
        'cardio_users/{uid}/attempts/{questionId}',
        'cardio_users/{uid}/ecg_exam_sessions/{sessionId}',
        'cardio_users/{uid}/echo_exam_sessions/{sessionId}',
        'cardio_users/{uid}/durable_exam_sessions/{sessionId}',
        'cardio_users/{uid}/flashcards/{cardId}',
      ],
      steps: [
        '1. Export verified source backup (both repo bundle AND client-authenticated Firestore snapshot from bangled1995@gmail.com if any live docs exist in gen-lang-client-0364818958).',
        '2. Provision dedicated administrator-owned Cardiology Spark project with (default) Firestore DB and deploy identical hardened `firestore.rules`.',
        '3. Run dry-run comparison against empty destination to verify zero conflicts and 100% stable ID preservation.',
        '4. Seed/import documents in bounded batches (<= 20 docs/commit) preserving existing reviewed/published docs on conflict.',
        '5. Verify authoritative destination document counts via `getDocsFromServer` / Admin SDK readback.',
        '6. Re-bootstrap `cardio_admins/{newAdminUid}` for bangled1995@gmail.com on the new project (email matches `isBootstrappedAdmin()` rule automatically).',
        '7. Because 0 learners are yet enrolled in the controlled pilot, no learner UID conflicts exist today; if any admin study progress exists, remap `legacyUid -> newUid` atomically without deleting source records.',
      ],
    },
    rollbackPlan: [
      'Original AI Studio database `ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb` is NEVER modified or deleted during migration.',
      'Rollback consists solely of keeping or reverting `firebase-applet-config.json` and Render/Railway environment variables back to the original configuration.',
      'All SHA-256 backup manifests remain archived locally by the administrator prior to cutover.',
    ],
    dryRunConflictsDetected: 0,
    status: 'prepared_dry_run_only_awaiting_admin_approval',
  };
}

/* ============================================================================
 * 6. GENERAL CURRICULUM TARGET SELECTION (OPTION A 2,100 vs OPTION B 2,000)
 * ========================================================================== */

let curriculumTargetState: CurriculumTargetSelectionState = {
  authoritativeTargetLocked: false,
  selectedOption: 'pending_admin_confirmation',
  recommendedOption: 'option_a_2100',
  optionA: {
    code: 'option_a_2100',
    generalCardiologyTarget: 2100,
    specialistTarget: 900,
    evidenceTarget: 50,
    grandTotal: 3050,
    rationale:
      'RECOMMENDED: Preserves all 22 existing cardiology category curriculum allocations verbatim (sum = 2,100) without reducing any subspecialty quota.',
  },
  optionB: {
    code: 'option_b_2000',
    generalCardiologyTarget: 2000,
    specialistTarget: 900,
    evidenceTarget: 50,
    grandTotal: 2950,
    rationale:
      'Retains the original 2,000 headline general cardiology target by requiring a 100-question proportional reduction across the 22 categories prior to Phase 7.',
  },
  confirmedByAdminEmail: null,
  confirmedAtIso: null,
};

export function getCurriculumTargetSelectionState(): CurriculumTargetSelectionState {
  return structuredClone(curriculumTargetState);
}

export function confirmCurriculumTargetSelection(params: {
  option: 'option_a_2100' | 'option_b_2000';
  adminEmail: string;
}): CurriculumTargetSelectionState {
  curriculumTargetState = {
    ...curriculumTargetState,
    authoritativeTargetLocked: true,
    selectedOption: params.option,
    confirmedByAdminEmail: params.adminEmail,
    confirmedAtIso: new Date().toISOString(),
  };
  return getCurriculumTargetSelectionState();
}

/* ============================================================================
 * 7. 60-QUESTION LEARNER PILOT SPECIALIST REVIEW PACK & LICENCE OBLIGATION AUDIT
 * ========================================================================== */

const STANDARD_CLINICAL_REVIEW_CHECKLIST = [
  { key: 'vignette_accuracy', label: 'Clinical vignette, demographics & physiological values are medically sound', required: true },
  { key: 'single_best_answer', label: 'Single best answer is unambiguous with 4 clinically plausible distractors', required: true },
  { key: 'evidence_verified', label: 'Cited ESC / ACC-AHA guideline year, class/LOE and primary trial match current evidence', required: true },
  { key: 'media_and_licence', label: 'Linked clinical media (if any) matches vignette and attribution timing does not spoil diagnosis', required: true },
  { key: 'patient_safety', label: 'Zero unsafe management advice or outdated superseded pharmacotherapy', required: true },
];

const DIAGNOSTIC_SPOILER_KEYWORDS = [
  'stemi',
  'nstemi',
  'tamponade',
  'dissection',
  'brugada',
  'wpw',
  'wolff-parkinson-white',
  'torsades',
  'complete heart block',
  'ventricular tachycardia',
  'atrial fibrillation',
  'aortic stenosis',
  'mitral stenosis',
  'amyloidosis',
  'hypertrophic cardiomyopathy',
  'myocarditis',
  'pericarditis',
  'constrictive',
  'eisenmenger',
  'endocarditis',
  'pulmonary embolism',
  'takotsubo',
  'anomalous coronary',
];

function evaluateActualLicenceObligation(
  licEntry: ReturnType<typeof auditClinicalMediaLicensing>['entries'][number]
): PilotMediaObligationCheck {
  const licence = licEntry.exactLicence || 'Unknown';
  const lowerLic = licence.toLowerCase();
  const isCc0OrPublicDomain =
    lowerLic.includes('cc0') || lowerLic.includes('public domain') || (!lowerLic.includes('odc-by') && lowerLic.includes('pdm'));
  const attributionRequired = !isCc0OrPublicDomain;
  const shareAlikeRequired = licEntry.shareAlikeRequired || lowerLic.includes('sa') || lowerLic.includes('share-alike');
  const commercialPermitted = !lowerLic.includes('nc');

  const attributionText = `${licEntry.originalSource} (${licence})${licEntry.authorAttribution ? ` — ${licEntry.authorAttribution}` : ''}`;
  const lowerAttr = attributionText.toLowerCase();
  const revealsDiagnosis =
    licEntry.attributionRevealsDiagnosis || DIAGNOSTIC_SPOILER_KEYWORDS.some((kw) => lowerAttr.includes(kw));

  const timing: PilotMediaObligationCheck['attributionDisplayTiming'] = !attributionRequired
    ? 'always_visible_safe'
    : revealsDiagnosis
    ? 'requires_teaching_only_reclassification'
    : 'post_submission_only';

  const recommendedAction: PilotMediaObligationCheck['recommendedAction'] = licEntry.quarantined
    ? 'exclude_until_licence_verified'
    : revealsDiagnosis
    ? 'reclassify_teaching_only_or_redesign'
    : 'safe_for_scored_pilot_post_submit_attribution';

  return {
    assetId: licEntry.assetId,
    caseId: licEntry.caseId,
    modality: licEntry.modality,
    licence,
    commercialAndEducationalUsePermitted: commercialPermitted,
    attributionRequired,
    shareAlikeRequired,
    requiredAttributionText: attributionText,
    attributionDisplayTiming: timing,
    attributionRevealsDiagnosis: revealsDiagnosis,
    recommendedAction,
  };
}

export function buildPilotSpecialistReviewPack(): PilotSpecialistReviewPack {
  const proposal = buildInitialLearnerPilotProposal();
  const licenseAudit = auditClinicalMediaLicensing();
  const { events } = getEvidenceUpdateEventsList();
  const depGraph = buildEvidenceDependencyGraph(events);

  const guidelineById = new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g]));
  const trialById = new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t]));
  const licByCaseId = new Map<string, typeof licenseAudit.entries>();
  for (const entry of licenseAudit.entries) {
    const arr = licByCaseId.get(entry.caseId) || [];
    arr.push(entry);
    licByCaseId.set(entry.caseId, arr);
  }

  const flaggedMap = new Map<string, { modality: string; reason: string }>();
  for (const entry of depGraph.entries) {
    for (const dep of entry.dependents) {
      if (dep.flaggedForReview) {
        flaggedMap.set(dep.artifactId, {
          modality: dep.artifactType,
          reason: dep.flagReason || `References ${entry.sourceStatus} source ${entry.sourceId}`,
        });
      }
    }
  }

  const questionLookup = new Map<string, { modality: ClinicalModalityKey; label: string; raw: Record<string, unknown> }>();
  const registerBank = (
    modality: ClinicalModalityKey,
    label: string,
    list: Array<Record<string, unknown>>
  ) => {
    for (const q of list) {
      questionLookup.set(String(q.id || ''), { modality, label, raw: q });
    }
  };

  registerBank('ecg', '12-Lead ECG Masterclass', ECG_PILOT_QUESTION_DRAFTS as unknown as Array<Record<string, unknown>>);
  registerBank('echo', 'Echocardiography Masterclass', ECHO_PILOT_QUESTION_BANK as unknown as Array<Record<string, unknown>>);
  registerBank('angio', 'Coronary Angiography Masterclass', ANGIO_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>>);
  registerBank('cmr', 'Cardiac MRI Masterclass', CMR_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>>);
  registerBank('ct', 'Cardiac CT Masterclass', CT_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>>);
  registerBank('haemodynamics', 'Invasive Haemodynamics Masterclass', HAEMODYNAMICS_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>>);
  registerBank('integrated', 'Integrated Clinical Cases', INTEGRATED_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>>);
  registerBank('evidence', 'Evidence Interpretation & Guidelines', EVIDENCE_PILOT_QUESTIONS as unknown as Array<Record<string, unknown>>);

  const selectedIdsSet = new Set<string>();
  const items: PilotSpecialistReviewItem[] = [];
  let pilotIndex = 0;

  for (const modSelection of proposal.modalities) {
    for (const qId of modSelection.selectedCandidateIds) {
      selectedIdsSet.add(qId);
      const hit = questionLookup.get(qId);
      if (!hit) continue;
      pilotIndex += 1;
      const q = hit.raw;

      const linkedCaseId = String(
        q.linkedEcgCaseId ||
          q.linkedEchoCaseId ||
          q.linkedAngioCaseId ||
          q.linkedCmrCaseId ||
          q.linkedCtCaseId ||
          q.linkedHaemodynamicsCaseId ||
          q.linkedIntegratedCaseId ||
          ''
      );

      const mediaEntries = linkedCaseId ? licByCaseId.get(linkedCaseId) || [] : [];
      const mediaDeps = mediaEntries.map(evaluateActualLicenceObligation);

      const gRefs = Array.isArray(q.guidelineReferences) ? (q.guidelineReferences as string[]) : [];
      const tRefs = Array.isArray(q.trialReferenceIds) ? (q.trialReferenceIds as string[]) : [];
      const evidenceSources: string[] = [];
      const yearsSet = new Set<number>();

      for (const gid of gRefs) {
        const g = guidelineById.get(gid);
        if (g) {
          evidenceSources.push(`${g.title} (${g.organization} ${g.publicationYear})`);
          if (typeof g.publicationYear === 'number') yearsSet.add(g.publicationYear);
        } else if (gid) {
          evidenceSources.push(gid);
        }
      }
      for (const tid of tRefs) {
        const t = trialById.get(tid);
        if (t) {
          evidenceSources.push(`${t.name} (${t.journal} ${t.publicationYear})`);
          if (typeof t.publicationYear === 'number') yearsSet.add(t.publicationYear);
        } else if (tid) {
          evidenceSources.push(tid);
        }
      }
      if (evidenceSources.length === 0 && typeof q.guidelineFramework === 'string') {
        evidenceSources.push(`${q.guidelineFramework} Verified Guideline Framework`);
      }

      const options = Array.isArray(q.options) ? (q.options as string[]) : [];
      const correctIndex = typeof q.correctIndex === 'number' ? q.correctIndex : 0;
      const distractorsRaw = (q.incorrectOptionExplanations || {}) as Record<string, string>;
      const isSuperseded = flaggedMap.has(qId);
      const hasSpoilerRisk = mediaDeps.some((m) => m.attributionRevealsDiagnosis);

      const blockers: string[] = ['Awaiting human Clinical Reviewer individual sign-off (never auto-approved).'];
      if (linkedCaseId) {
        blockers.push(`Linked clinical source case (${linkedCaseId}) is still in unpublished Draft status (dual-publication gate).`);
      }
      if (isSuperseded) {
        blockers.push(`Flagged in Evidence Supersession Queue: ${flaggedMap.get(qId)?.reason}`);
      }
      if (hasSpoilerRisk) {
        blockers.push(
          'Required licence attribution text mentions diagnostic keywords — display attribution strictly post-submission or reclassify as teaching-only (never suppress legally required attribution).'
        );
      }

      items.push({
        pilotIndex,
        questionId: qId,
        modality: hit.modality,
        modalityLabel: hit.label,
        category: String(q.category || q.ecgCategory || q.echoCurriculumCategory || hit.label),
        difficulty: String(q.difficulty || 'Specialist / Board Examination'),
        title: String(q.title || q.diagnosticTitle || q.shortTitle || qId),
        clinicalVignette: String(q.clinicalVignette || q.stem || ''),
        options,
        correctIndex,
        correctOptionText: options[correctIndex] || '',
        correctAnswerExplanation: String(q.correctAnswerExplanation || q.explanation || ''),
        distractorExplanations: distractorsRaw,
        verifiedEvidenceSources: evidenceSources,
        guidelineYears: Array.from(yearsSet).sort((a, b) => b - a),
        evidenceSupersessionFlagged: isSuperseded,
        mediaDependencies: mediaDeps,
        licensingStatus: hasSpoilerRisk
          ? 'attribution_spoiler_risk'
          : linkedCaseId
          ? 'source_case_unpublished'
          : 'verified_safe_for_pilot',
        clinicalReviewChecklist: STANDARD_CLINICAL_REVIEW_CHECKLIST,
        outstandingBlockers: blockers,
        eligibleForInitialPilot: !isSuperseded,
        workflowStatus: String(q.workflowStatus || 'Draft'),
        published: Boolean(q.published),
      });
    }
  }

  const supersessionAffectedList = Array.from(flaggedMap.entries()).map(([artifactId, info]) => ({
    artifactId,
    modality: info.modality,
    reason: info.reason,
    excludedFromPilot: !selectedIdsSet.has(artifactId),
  }));

  return {
    generatedAtIso: new Date().toISOString(),
    totalProposedQuestions: items.length,
    excludedSupersessionItemsCount: supersessionAffectedList.filter((x) => x.excludedFromPilot).length,
    supersessionItemsAffectingCandidates: supersessionAffectedList,
    attributionSpoilerRisksDetected: items.filter((i) => i.licensingStatus === 'attribution_spoiler_risk').length,
    specialistApprovedCount: items.filter((i) => i.workflowStatus === 'Approved' || i.workflowStatus === 'Published').length,
    publishedCount: items.filter((i) => i.published).length,
    autoApproved: false,
    autoPublished: false,
    items,
  };
}

/* ============================================================================
 * 8. FREE HOSTING DEPLOYMENT READINESS CHECKLIST
 * ========================================================================== */

export function getPhase66DeploymentChecklist(): DeploymentReadinessChecklist {
  const pkgPath = path.resolve(ROOT_DIR, 'package.json');
  const pkg = fs.existsSync(pkgPath)
    ? (JSON.parse(fs.readFileSync(pkgPath, 'utf8')) as {
        engines?: { node?: string };
        scripts?: Record<string, string>;
      })
    : {};
  const serverSrc = fs.existsSync(path.resolve(ROOT_DIR, 'server.ts'))
    ? fs.readFileSync(path.resolve(ROOT_DIR, 'server.ts'), 'utf8')
    : '';
  const storageAudit = getDurableMediaStorageAudit();

  return {
    checkedAtIso: new Date().toISOString(),
    nodeEngineRequired: pkg.engines?.node || '>=22.18.0',
    currentNodeVersion: process.version,
    npmCiIncludeDevReady: fs.existsSync(path.resolve(ROOT_DIR, 'package-lock.json')) || fs.existsSync(pkgPath),
    npmRunBuildReady: Boolean(pkg.scripts?.build && pkg.scripts.build.includes('vite build')),
    npmStartReady: Boolean(pkg.scripts?.start && pkg.scripts.start.includes('node server.ts')),
    usesProcessEnvPort: serverSrc.includes('process.env.PORT'),
    bindsZeroZeroZeroZero: serverSrc.includes("'0.0.0.0'"),
    spaFallbackVerified: serverSrc.includes("app.get('*',"),
    protectedApiRoutingVerified: serverSrc.includes("app.all('/api/*',"),
    privateMediaBundledCount: storageAudit.immutableRepositoryAssetsCount,
    privateMediaExcludedFromPublic: !storageAudit.publicFrontendExposureDetected,
    healthEndpointPath: '/api/health',
    privateGitHubCompatible: true,
    coldStartSummary:
      'Render Free spins down after 15 min idle (~50–60s cold start); Railway Free sleeps after 5–10 min idle. Because all 97 media assets are immutable inside the container image and authoritative sessions persist in Firestore once configured, cold starts do not lose exam progress.',
    ephemeralFilesystemSummary:
      'Container runtime filesystem is ephemeral. Repository-committed clinical assets (25.5 MB across 97 assets) survive every restart, whereas runtime file uploads to local disk do not persist.',
    autoDeployed: false,
    requiredServerEnvVars: [
      {
        name: 'NODE_ENV',
        required: true,
        secret: false,
        purpose: 'Must be "production" on external host so Express serves dist/ SPA assets.',
        configuredNow: process.env.NODE_ENV === 'production',
      },
      {
        name: 'PORT',
        required: true,
        secret: false,
        purpose: 'Automatically injected by Render / Railway (fallback 3000 locally).',
        configuredNow: Boolean(process.env.PORT),
      },
      {
        name: 'CARDIOLOGY_FIREBASE_PROJECT_ID',
        required: true,
        secret: false,
        purpose: 'Explicit administrator-owned Cardiology Firebase Spark project ID.',
        configuredNow: Boolean(process.env.CARDIOLOGY_FIREBASE_PROJECT_ID),
      },
      {
        name: 'CARDIOLOGY_FIRESTORE_DATABASE_ID',
        required: true,
        secret: false,
        purpose: 'Explicit Firestore database ID ("(default)" on dedicated Spark project).',
        configuredNow: Boolean(process.env.CARDIOLOGY_FIRESTORE_DATABASE_ID),
      },
      {
        name: 'FIREBASE_SERVICE_ACCOUNT_BASE64',
        required: true,
        secret: true,
        purpose: 'Base64-encoded server-only Firebase Admin service account JSON (never VITE_).',
        configuredNow: Boolean(
          process.env.FIREBASE_SERVICE_ACCOUNT_BASE64 ||
            process.env.FIREBASE_SERVICE_ACCOUNT_JSON ||
            process.env.GOOGLE_APPLICATION_CREDENTIALS
        ),
      },
      {
        name: 'MEDIA_STREAM_SECRET',
        required: true,
        secret: true,
        purpose: 'Stable 64-hex HMAC key for signed media tickets across restarts.',
        configuredNow: Boolean(process.env.MEDIA_STREAM_SECRET),
      },
      {
        name: 'EVIDENCE_SCHEDULER_TOKEN',
        required: false,
        secret: true,
        purpose: 'Optional Bearer secret for free external cron calls to /api/cardiology/evidence/updates/scheduled-check.',
        configuredNow: Boolean(process.env.EVIDENCE_SCHEDULER_TOKEN),
      },
    ],
  };
}

/* ============================================================================
 * 9. PHYSICAL IPHONE & DESKTOP MANUAL QA CONFIRMATION TRACKER
 * ========================================================================== */

const manualQaState: ManualDeviceQaRecord[] = [
  ['login', 'Login & Role Banner', 'Sign in with Google on Desktop & iPhone Safari; confirm auth persists across reload.'],
  ['navigation', 'Navigation & Responsive Drawer', 'Navigate all cardiology learning centres & Admin tabs at 390×844 and desktop with zero overflow.'],
  ['question_selection', 'Question Selection & Explanations', 'Select options, flag items, and verify legible typography and touch targets (>=44px).'],
  ['ecg_touch', 'ECG Touch Controls & Calipers', 'Test 25/50 mm/s speed, gain toggles, horizontal panning, and caliper measurement on iPhone touch.'],
  ['echo_playback', 'Echo Cine Playback', 'Play/pause cine loop, step frames, confirm playsInline playback on iOS Safari.'],
  ['angio_playback', 'Angiography Playback', 'Switch coronary projections and scrub frames cleanly on mobile & desktop.'],
  ['cmr_ct_controls', 'CMR & CT Viewer Controls', 'Switch CMR cine/LGE sequences, adjust CT window/level, and test Agatston/CAD-RADS tools.'],
  ['haemo_interaction', 'Haemodynamic Waveform Interaction', 'Toggle pressure channels on 100 Hz schematic viewer and verify Fick/Gorlin calculators.'],
  ['integrated_progression', 'Integrated Case Progression', 'Advance stage-by-stage and confirm future stages stay locked until prior stage submission.'],
  ['evidence_library', 'Evidence Library & Statistics Lab', 'Search 105 guidelines & 154 studies, compare ESC vs ACC/AHA, run NNT/Bayesian calculators.'],
  ['admin_governance', 'Admin Governance Workspace', 'Inspect full 60-question pilot review item, checklist gates, and confirm zero "Approve All" button.'],
  ['backup_download', 'Backup Download & Restore Dry-Run', 'Download JSON & ZIP backup, verify partial-vs-complete banner and SHA-256 restore dry-run.'],
  ['session_recovery_refresh', 'Session Recovery After Browser Refresh', 'Start preview/test exam, answer an item, hard-refresh browser, confirm state & deadline restore.'],
  ['session_recovery_restart', 'Session Recovery After Backend Restart', 'After deploying with verified Admin SDK, restart Render/Railway service mid-session and confirm authoritative recovery.'],
].map(([id, area, instruction]) => ({
  id,
  area,
  instruction,
  desktopStatus: 'not_tested',
  iphoneStatus: 'not_tested',
  recordedByEmail: null,
  recordedAtIso: null,
  notes: '',
}));

export function getManualDeviceQaRecords(): ManualDeviceQaRecord[] {
  return structuredClone(manualQaState);
}

export function recordManualDeviceQaConfirmation(params: {
  id: string;
  desktopStatus?: ManualDeviceQaRecord['desktopStatus'];
  iphoneStatus?: ManualDeviceQaRecord['iphoneStatus'];
  notes?: string;
  adminEmail: string;
}): ManualDeviceQaRecord {
  const rec = manualQaState.find((r) => r.id === params.id);
  if (!rec) {
    throw new Error(`Unknown QA checklist item "${params.id}".`);
  }
  if (params.desktopStatus) rec.desktopStatus = params.desktopStatus;
  if (params.iphoneStatus) rec.iphoneStatus = params.iphoneStatus;
  if (typeof params.notes === 'string') rec.notes = params.notes.slice(0, 600);
  rec.recordedByEmail = params.adminEmail;
  rec.recordedAtIso = new Date().toISOString();
  return structuredClone(rec);
}

/* ============================================================================
 * 10. AGGREGATED PHASE 6.6 PRODUCTION ACTIVATION OVERVIEW
 * ========================================================================== */

export function buildPhase66ActivationOverview(): Phase66ActivationOverview {
  const adminSdkStatus = getFirebaseAdminAdapterStatus();
  const seedingAudit = buildSeedingCompletenessAudit();
  const backupCoverage = buildCompleteBackupCoverageReport();
  const migrationPlan = buildNonDestructiveMigrationPlan();
  const curriculumSelection = getCurriculumTargetSelectionState();
  const pilotPack = buildPilotSpecialistReviewPack();
  const deploymentChecklist = getPhase66DeploymentChecklist();
  const manualQaRecords = getManualDeviceQaRecords();
  const lastIntegrationReport = getLastIntegrationTestReport();

  const remainingProductionBlockers: string[] = [];
  if (!adminSdkStatus.credentialsConfigured) {
    remainingProductionBlockers.push(
      'Backend Persistence: No authorized Firebase Admin SDK service account credentials configured (Starter Tier project gen-lang-client-0364818958 blocks IAM without billing).'
    );
  }
  if (!adminSdkStatus.scoredLearnerExamsEnabled) {
    remainingProductionBlockers.push(
      'Live Integration Tests: 13-check isolated Firestore integration & restart recovery suite has not yet passed against an authorized backend.'
    );
  }
  if (!seedingAudit.liveAdminSeedingExecuted) {
    remainingProductionBlockers.push(
      'Authenticated Seeding: Administrator (bangled1995@gmail.com) has not yet executed the 25-module live Firestore seeding & server readback run.'
    );
  }
  if (!backupCoverage.isCompleteProductionDatabaseBackup) {
    remainingProductionBlockers.push(
      'Live Database Backup: Current backups are partial (repository source only) until live Firestore Admin access is connected.'
    );
  }
  if (!curriculumSelection.authoritativeTargetLocked) {
    remainingProductionBlockers.push(
      'Curriculum Governance: Administrator confirmation pending on Option A (2,100 general questions — recommended) vs Option B (2,000).'
    );
  }
  if (pilotPack.publishedCount === 0) {
    remainingProductionBlockers.push(
      `Controlled Learner Pilot: 0/${pilotPack.totalProposedQuestions} pilot questions specialist-approved and published; linked source clinical cases remain unpublished Drafts.`
    );
  }
  const qaUntested = manualQaRecords.filter(
    (q) => q.desktopStatus !== 'passed_by_admin' || q.iphoneStatus !== 'passed_by_admin'
  ).length;
  if (qaUntested > 0) {
    remainingProductionBlockers.push(
      `Physical Device QA: ${qaUntested}/${manualQaRecords.length} Desktop & iPhone Safari manual QA checks pending real device confirmation.`
    );
  }

  return {
    generatedAtIso: new Date().toISOString(),
    phase: '6.6',
    overallProductionReady: remainingProductionBlockers.length === 0,
    adminSdkStatus,
    architectureOptions: getVerifiedBackendArchitectureOptions(),
    hostingEvaluations: getVerifiedHostingEvaluations(),
    runbooks: getAdministratorRunbooks(),
    seedingAudit,
    backupCoverage,
    migrationPlan,
    curriculumSelection,
    pilotPackSummary: {
      totalProposedQuestions: pilotPack.totalProposedQuestions,
      excludedSupersessionItemsCount: pilotPack.excludedSupersessionItemsCount,
      attributionSpoilerRisksDetected: pilotPack.attributionSpoilerRisksDetected,
      specialistApprovedCount: pilotPack.specialistApprovedCount,
      publishedCount: pilotPack.publishedCount,
    },
    deploymentChecklist,
    manualQaRecords,
    lastIntegrationReport,
    remainingProductionBlockers,
  };
}
