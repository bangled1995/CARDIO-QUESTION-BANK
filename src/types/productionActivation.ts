/**
 * Cardiology Masterclass — Phase 6.6: Production Activation & Controlled Learner Pilot Contracts
 *
 * Strictly typed contracts for:
 * 1. Verified Zero-Billing Backend & Hosting Architecture Decision Matrix
 * 2. Exact Step-by-Step Administrator Configuration Runbook (Primary + Fallback)
 * 3. Server-Only Firebase Admin SDK Adapter & Isolated Non-Clinical Integration Tests
 * 4. Complete 25-Module Protected Seeding Inventory Audit
 * 5. Five-Domain Backup Coverage & Partial-vs-Complete Labeling
 * 6. Non-Destructive Database & Firebase Auth UID Migration Readiness
 * 7. General Curriculum Target Selection (Option A 2,100 vs Option B 2,000)
 * 8. 60-Question Learner Pilot Specialist Review Pack with Actual Licence Obligation & Spoiler Audit
 * 9. Physical iPhone & Desktop Manual QA Confirmation Tracker
 */

import type { ClinicalModalityKey, PersistenceMode } from './productionReadiness.ts';

export type HostingCostRequirement =
  | 'zero_billing_no_card_required'
  | 'free_tier_requires_card_or_billing_account'
  | 'requires_paid_upgrade';

export interface BackendArchitectureOption {
  optionCode: 'A' | 'B' | 'C';
  title: string;
  feasibility: 'blocked_by_starter_tier_iam' | 'viable_with_existing_db_if_upgraded' | 'recommended_zero_billing';
  freeUsageAllowance: string;
  billingAccountRequired: boolean;
  creditCardRequired: boolean;
  sparkPlanRestrictions: string;
  namedDatabaseRestrictions: string;
  iamRestrictions: string;
  serviceAccountProvisioning: string;
  freeHostingLimitations: string;
  recommendationStatus: 'recommended_primary' | 'recommended_fallback' | 'not_viable_without_billing';
  officialDocSources: Array<{ label: string; url: string }>;
}

export interface HostingProviderEvaluation {
  provider: string;
  costProfile: HostingCostRequirement;
  creditCardRequired: boolean;
  monthlyFreeAllowance: string;
  coldStartBehaviour: string;
  ephemeralFilesystemImpact: string;
  privateGitHubSupport: boolean;
  node22Compatible: boolean;
  verdict: 'recommended_primary' | 'recommended_fallback' | 'rejected_requires_billing_registration';
  rationale: string;
}

export interface AdminConfigStep {
  stepNumber: number;
  phase: 'firebase_setup' | 'iam_and_credentials' | 'hosting_deploy' | 'auth_domains' | 'verification';
  title: string;
  consoleUrl: string;
  menuPath: string;
  exactActions: string[];
  requiredEnvVars?: string[];
  stopForAdminConfirmation: boolean;
  securityNote: string;
}

export interface AdminArchitectureRunbook {
  id: 'primary_spark_render' | 'fallback_spark_railway';
  title: string;
  subtitle: string;
  zeroBillingVerified: boolean;
  creditCardRequired: boolean;
  targetFirebasePlan: string;
  targetFirestoreDatabaseId: string;
  targetHostingProvider: string;
  steps: AdminConfigStep[];
}

export interface FirebaseAdminAdapterStatus {
  checkedAtIso: string;
  adminSdkPackageInstalled: boolean;
  credentialsConfigured: boolean;
  credentialSource:
    | 'none'
    | 'FIREBASE_SERVICE_ACCOUNT_JSON'
    | 'FIREBASE_SERVICE_ACCOUNT_BASE64'
    | 'GOOGLE_APPLICATION_CREDENTIALS'
    | 'explicit_adc';
  configuredProjectId: string;
  configuredDatabaseId: string;
  isStarterTierProject: boolean;
  cardiologyNamespaceEnforced: boolean;
  nephrologyAccessBlocked: boolean;
  initialized: boolean;
  persistenceMode: PersistenceMode;
  scoredLearnerExamsEnabled: boolean;
  lastIntegrationRunAtIso: string | null;
  lastIntegrationPassed: boolean;
  honestStatusMessage: string;
}

export interface ProductionIntegrationCheckResult {
  id: string;
  name: string;
  category:
    | 'firestore_io'
    | 'transactions'
    | 'session_lifecycle'
    | 'security_isolation'
    | 'restart_recovery';
  passed: boolean;
  executedAgainstLiveFirestore: boolean;
  detail: string;
}

export interface ProductionIntegrationTestReport {
  runId: string;
  executedAtIso: string;
  executedAgainstLiveFirestore: boolean;
  isolatedTestNamespace: string;
  clinicalCollectionsTouched: false;
  overallPassed: boolean;
  resultingPersistenceMode: PersistenceMode;
  scoredLearnerExamsEnabled: boolean;
  checks: ProductionIntegrationCheckResult[];
  blockerReason: string | null;
}

export interface SeedingCompletenessAuditRow {
  moduleId: string;
  label: string;
  targetCollection: string;
  recordKind:
    | 'protected_question_store'
    | 'learner_safe_projection'
    | 'clinical_case_protected'
    | 'evidence_registry'
    | 'governance_history'
    | 'evidence_dependencies';
  containsProtectedAnswers: boolean;
  learnerReadable: boolean;
  sourceRecordCount: number;
  includedInPhase65FourteenModules: boolean;
  includedInPhase66SeedingEngine: boolean;
  firestoreRulesCompatible: boolean;
  notes: string;
}

export interface SeedingCompletenessAuditReport {
  generatedAtIso: string;
  phase65ModuleCount: number;
  phase66ModuleCount: number;
  protectedQuestionRecordsCovered: number;
  protectedQuestionRecordsTotal: number;
  generalCardiologyQuestionsAuthored: number;
  learnerSafeProjectionsNeverContainAnswers: true;
  omissionsIdentifiedInPhase65: string[];
  liveAdminSeedingExecuted: false;
  liveAdminSeedingStatusMessage: string;
  rows: SeedingCompletenessAuditRow[];
}

export type BackupDomainStatus =
  | 'included_from_repository'
  | 'included_from_live_firestore'
  | 'unavailable_live_firestore_not_connected'
  | 'referenced_by_manifest_only';

export interface BackupDomainCoverageItem {
  domain:
    | 'repository_source_backup'
    | 'live_firestore_backup'
    | 'clinical_media_backup'
    | 'learner_progress_backup'
    | 'governance_history_backup';
  label: string;
  sourceOrigin: 'bundled_repository_source' | 'authoritative_live_firestore' | 'unavailable';
  status: BackupDomainStatus;
  collectionsIncluded: string[];
  collectionsMissing: string[];
  documentCount: number;
  notes: string;
}

export interface CompleteBackupCoverageReport {
  generatedAtIso: string;
  backupCompleteness: 'partial_repository_only' | 'complete_with_live_firestore';
  isCompleteProductionDatabaseBackup: boolean;
  honestWarningBanner: string;
  totalCardiologyCollections: number;
  collectionsExportedFromLiveFirestore: number;
  collectionsExportedFromRepoSource: number;
  collectionsMissingFromBackup: string[];
  totalExportedRecords: number;
  assetManifestCount: number;
  assetFileCount: number;
  domains: BackupDomainCoverageItem[];
}

export interface MigrationDryRunSummary {
  generatedAtIso: string;
  migrationRequiredReason: string;
  originalDatabaseUntouched: true;
  sourceProjectId: string;
  sourceDatabaseId: string;
  destinationProjectId: string;
  destinationDatabaseId: string;
  requiresExplicitAdminApproval: true;
  adminApprovedForCutover: false;
  totalCollectionsPlanned: number;
  totalRecordsToMigrate: number;
  stableIdPreservationVerified: boolean;
  preservedFields: string[];
  authUidMigrationPlan: {
    retainsIdenticalUidsAutomatically: false;
    strategy: string;
    requiredMappingCollection: string;
    affectedUserSubcollections: string[];
    steps: string[];
  };
  rollbackPlan: string[];
  dryRunConflictsDetected: number;
  status: 'prepared_dry_run_only_awaiting_admin_approval';
}

export interface CurriculumTargetSelectionState {
  authoritativeTargetLocked: boolean;
  selectedOption: 'pending_admin_confirmation' | 'option_a_2100' | 'option_b_2000';
  recommendedOption: 'option_a_2100';
  optionA: {
    code: 'option_a_2100';
    generalCardiologyTarget: 2100;
    specialistTarget: 900;
    evidenceTarget: 50;
    grandTotal: 3050;
    rationale: string;
  };
  optionB: {
    code: 'option_b_2000';
    generalCardiologyTarget: 2000;
    specialistTarget: 900;
    evidenceTarget: 50;
    grandTotal: 2950;
    rationale: string;
  };
  confirmedByAdminEmail: string | null;
  confirmedAtIso: string | null;
}

export interface PilotMediaObligationCheck {
  assetId: string;
  caseId: string;
  modality: string;
  licence: string;
  commercialAndEducationalUsePermitted: boolean;
  attributionRequired: boolean;
  shareAlikeRequired: boolean;
  requiredAttributionText: string;
  attributionDisplayTiming: 'post_submission_only' | 'always_visible_safe' | 'requires_teaching_only_reclassification';
  attributionRevealsDiagnosis: boolean;
  recommendedAction: 'safe_for_scored_pilot_post_submit_attribution' | 'reclassify_teaching_only_or_redesign' | 'exclude_until_licence_verified';
}

export interface PilotSpecialistReviewItem {
  pilotIndex: number;
  questionId: string;
  modality: ClinicalModalityKey;
  modalityLabel: string;
  category: string;
  difficulty: string;
  title: string;
  clinicalVignette: string;
  options: string[];
  correctIndex: number;
  correctOptionText: string;
  correctAnswerExplanation: string;
  distractorExplanations: Record<string, string>;
  verifiedEvidenceSources: string[];
  guidelineYears: number[];
  evidenceSupersessionFlagged: boolean;
  mediaDependencies: PilotMediaObligationCheck[];
  licensingStatus: 'verified_safe_for_pilot' | 'attribution_spoiler_risk' | 'source_case_unpublished';
  clinicalReviewChecklist: Array<{ key: string; label: string; required: boolean }>;
  outstandingBlockers: string[];
  eligibleForInitialPilot: boolean;
  workflowStatus: string;
  published: boolean;
}

export interface PilotSpecialistReviewPack {
  generatedAtIso: string;
  totalProposedQuestions: number;
  excludedSupersessionItemsCount: number;
  supersessionItemsAffectingCandidates: Array<{
    artifactId: string;
    modality: string;
    reason: string;
    excludedFromPilot: boolean;
  }>;
  attributionSpoilerRisksDetected: number;
  specialistApprovedCount: number;
  publishedCount: number;
  autoApproved: false;
  autoPublished: false;
  items: PilotSpecialistReviewItem[];
}

export interface DeploymentReadinessChecklist {
  checkedAtIso: string;
  nodeEngineRequired: string;
  currentNodeVersion: string;
  npmCiIncludeDevReady: boolean;
  npmRunBuildReady: boolean;
  npmStartReady: boolean;
  usesProcessEnvPort: boolean;
  bindsZeroZeroZeroZero: boolean;
  spaFallbackVerified: boolean;
  protectedApiRoutingVerified: boolean;
  privateMediaBundledCount: number;
  privateMediaExcludedFromPublic: boolean;
  healthEndpointPath: '/api/health';
  privateGitHubCompatible: boolean;
  coldStartSummary: string;
  ephemeralFilesystemSummary: string;
  autoDeployed: false;
  requiredServerEnvVars: Array<{
    name: string;
    required: boolean;
    secret: boolean;
    purpose: string;
    configuredNow: boolean;
  }>;
}

export interface ManualDeviceQaRecord {
  id: string;
  area: string;
  instruction: string;
  desktopStatus: 'not_tested' | 'passed_by_admin' | 'failed_by_admin';
  iphoneStatus: 'not_tested' | 'passed_by_admin' | 'failed_by_admin';
  recordedByEmail: string | null;
  recordedAtIso: string | null;
  notes: string;
}

export interface Phase66ActivationOverview {
  generatedAtIso: string;
  phase: '6.6';
  overallProductionReady: boolean;
  adminSdkStatus: FirebaseAdminAdapterStatus;
  architectureOptions: BackendArchitectureOption[];
  hostingEvaluations: HostingProviderEvaluation[];
  runbooks: AdminArchitectureRunbook[];
  seedingAudit: SeedingCompletenessAuditReport;
  backupCoverage: CompleteBackupCoverageReport;
  migrationPlan: MigrationDryRunSummary;
  curriculumSelection: CurriculumTargetSelectionState;
  pilotPackSummary: {
    totalProposedQuestions: number;
    excludedSupersessionItemsCount: number;
    attributionSpoilerRisksDetected: number;
    specialistApprovedCount: number;
    publishedCount: number;
  };
  deploymentChecklist: DeploymentReadinessChecklist;
  manualQaRecords: ManualDeviceQaRecord[];
  lastIntegrationReport: ProductionIntegrationTestReport | null;
  remainingProductionBlockers: string[];
}
