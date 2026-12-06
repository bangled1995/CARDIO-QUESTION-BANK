/**
 * Cardiology Masterclass — Phase 6.5: Production Readiness & Specialist Governance Types
 *
 * Strictly preserves dedicated Cardiology Firestore database isolation
 * (`ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb`), all 39 `cardio_*`
 * collections, and all 61 `cm_*` browser storage keys.
 */

import type { CardiologyContentWorkflowStatus } from './cardiology.ts';

export type PersistenceMode =
  | 'starter_tier_limited_preview'
  | 'production_backend_unverified'
  | 'production_backend_verified';

export type ReadinessStatus =
  | 'Not implemented'
  | 'Implemented but unverified'
  | 'Verified in preview'
  | 'Verified in production'
  | 'Requires administrator action'
  | 'Blocked';

export type ClinicalModalityKey =
  | 'general'
  | 'ecg'
  | 'echo'
  | 'angio'
  | 'cmr'
  | 'ct'
  | 'haemodynamics'
  | 'integrated'
  | 'evidence';

/* ============================================================================
 * 1. CLINICAL ASSET RECONCILIATION & MEDIA LICENSING
 * ========================================================================== */

export interface ModalityAssetAuditRow {
  modality: Exclude<ClinicalModalityKey, 'general' | 'integrated' | 'evidence'>;
  label: string;
  manifestPath: string;
  authoritativeCaseCount: number;
  authoritativeAssetCount: number;
  physicalFilesFound: number;
  checksumVerifiedCount: number;
  checksumFailedCount: number;
  missingFileCount: number;
  totalStorageBytes: number;
  publishedCaseCount: number;
  schematicSupplementCount: number;
  storageTier: 'immutable_repository_backed';
}

export interface ClinicalAssetReconciliationReport {
  generatedAtIso: string;
  totalAuthoritativeCases: number;
  totalAuthoritativeAssets: number;
  totalPhysicalFilesVerified: number;
  totalChecksumMatched: number;
  totalChecksumFailed: number;
  totalMissingFiles: number;
  totalRepositoryBytes: number;
  schematicWaveformsCount: number;
  phase5eReported: { cmrAssets: number; ctAssets: number; totalAssets: number };
  phase6Reported: { cmrAssets: number; ctAssets: number; totalAssets: number };
  authoritativeReconciled: { cmrAssets: number; ctAssets: number; totalAssets: number };
  discrepancyClassification:
    | 'reporting_error_only'
    | 'incorrect_modality_assignment'
    | 'duplicate_counting'
    | 'missing_files'
    | 'actual_asset_change';
  reconciliationExplanation: string;
  modalities: ModalityAssetAuditRow[];
}

export type MediaAttributionRisk =
  | 'compliant_non_spoiler'
  | 'attribution_may_reveal_answer_redesign_or_teaching_only'
  | 'missing_required_licence_metadata'
  | 'quarantined_unresolved_rights';

export interface MediaLicenseAuditEntry {
  modality: Exclude<ClinicalModalityKey, 'general' | 'integrated' | 'evidence'>;
  caseId: string;
  caseCode: string;
  assetId: string;
  opaqueFilename: string;
  originalSource: string;
  authorAttribution: string;
  exactLicence: string;
  licenceUrl: string;
  modificationDisclosure: string;
  redistributionPermitted: boolean;
  shareAlikeRequired: boolean;
  deIdentificationStatus: string;
  attributionRevealsDiagnosis: boolean;
  quarantined: boolean;
  recommendedHandling: 'eligible_for_exam_with_neutral_attribution' | 'teaching_only_preserve_attribution' | 'quarantine_pending_rights_verification';
  attributionRisk: MediaAttributionRisk;
}

export interface MediaLicenseSummaryReport {
  generatedAtIso: string;
  totalAssetsAudited: number;
  compliantNonSpoilerCount: number;
  teachingOnlyOrRedesignCount: number;
  missingMetadataCount: number;
  quarantinedCount: number;
  shareAlikeAssetsCount: number;
  entries: MediaLicenseAuditEntry[];
}

/* ============================================================================
 * 2. FIREBASE IAM & RUNTIME CAPABILITY DETECTION
 * ========================================================================== */

export interface BackendOptionEvaluation {
  optionCode: 'A' | 'B' | 'C' | 'D';
  title: string;
  costProfile: 'free_tier' | 'requires_billing_upgrade';
  currentlyAvailable: boolean;
  requiresAdminApproval: boolean;
  summary: string;
  blockers: string[];
}

export interface RuntimeCapabilityChecks {
  firebaseIdTokenVerification: boolean;
  authenticatedAuthoritativeDbRead: boolean;
  authorisedBoundedDbWrite: boolean;
  authoritativeReadback: boolean;
  transactionSupport: boolean;
  sessionRecoveryAfterRestart: boolean;
  crossInstanceConsistency: boolean;
  serverSideQuestionRetrieval: boolean;
  serverSideGrading: boolean;
}

export interface FirebaseIamAssessment {
  checkedAtIso: string;
  projectId: string;
  firestoreDatabaseId: string;
  firebaseAdminSdkInstalled: boolean;
  adcEnvConfigured: boolean;
  persistenceMode: PersistenceMode;
  scoredLearnerExamsEnabled: boolean;
  nonClinicalProbeNamespace: string;
  lastProbeAtIso: string | null;
  lastProbeOutcome: string;
  layerDistinction: {
    firebaseAuthentication: string;
    firestoreClientSecurityRules: string;
    googleCloudIam: string;
    firebaseAdminSdkPrivileges: string;
  };
  rootCauseSummary: string;
  capabilities: RuntimeCapabilityChecks;
  noCostOptionsEvaluated: BackendOptionEvaluation[];
  requiredManualAdminSteps: string[];
}

/* ============================================================================
 * 3. DURABLE AUTHORITATIVE EXAMINATION SESSIONS
 * ========================================================================== */

export type DurableExamType =
  | 'general_cardiology'
  | 'ecg_masterclass'
  | 'echo_masterclass'
  | 'angio_masterclass'
  | 'cmr_masterclass'
  | 'ct_masterclass'
  | 'haemodynamics_masterclass'
  | 'integrated_clinical_case'
  | 'evidence_interpretation';

export type DurableExamSubmissionStatus = 'in_progress' | 'submitted' | 'expired' | 'cancelled';
export type DurableExamGradingStatus = 'pending' | 'graded' | 'blocked_preview_mode';

export interface DurableExamAuditEntry {
  timestampIso: string;
  event:
    | 'session_created'
    | 'answer_saved'
    | 'question_flagged'
    | 'stage_advanced'
    | 'session_recovered'
    | 'duplicate_submit_prevented'
    | 'deadline_expired'
    | 'withdrawn_item_excluded'
    | 'session_submitted_and_graded'
    | 'version_drift_isolated';
  actorUid: string;
  detail: string;
}

export interface DurableExamFinalResult {
  totalQuestions: number;
  scoredQuestions: number;
  excludedWithdrawnCount: number;
  correctCount: number;
  scorePercent: number;
  passed: boolean;
  passThresholdPct: number;
  gradedAtIso: string;
  itemResults: Array<{
    questionId: string;
    selectedDisplayIndex: number | null;
    selectedCanonicalIndex: number | null;
    correctCanonicalIndex: number;
    isCorrect: boolean;
    excludedForSafety: boolean;
    exclusionReason?: string;
    frozenVersion: number;
  }>;
}

/** Server-authoritative record (answer keys & permutations NEVER exposed while in_progress) */
export interface DurableExamSessionRecord {
  sessionId: string;
  userId: string;
  examType: DurableExamType;
  isAdminPreview: boolean;
  persistenceModeAtCreation: PersistenceMode;
  questionIds: string[];
  caseIds: string[];
  frozenContentVersions: Record<string, number>;
  contentHashes: Record<string, string>;
  questionOrder: string[];
  /** Displayed option index -> canonical option index map (server-only until graded) */
  optionOrderByQuestionId: Record<string, number[]>;
  /** Protected canonical correct indices frozen at session creation (strictly server-only) */
  protectedAnswerKeyByQuestionId: Record<string, number>;
  submittedAnswers: Record<string, number>;
  idempotencyKeysProcessed: string[];
  flaggedQuestionIds: string[];
  withdrawnQuestionIds: string[];
  authorisedClinicalCaseStage: number;
  maxClinicalCaseStage: number;
  serverStartTimeMs: number;
  authoritativeDeadlineMs: number;
  submissionStatus: DurableExamSubmissionStatus;
  gradingStatus: DurableExamGradingStatus;
  revision: number;
  finalResult: DurableExamFinalResult | null;
  auditHistory: DurableExamAuditEntry[];
  updatedAtMs: number;
}

/** Strictly answer-free client view — ZERO protectedAnswerKeyByQuestionId or option permutations while active */
export interface DurableExamSessionClientView {
  sessionId: string;
  userId: string;
  examType: DurableExamType;
  isAdminPreview: boolean;
  persistenceModeAtCreation: PersistenceMode;
  questionOrder: string[];
  caseIds: string[];
  frozenContentVersions: Record<string, number>;
  contentHashes: Record<string, string>;
  submittedAnswers: Record<string, number>;
  flaggedQuestionIds: string[];
  withdrawnQuestionIds: string[];
  authorisedClinicalCaseStage: number;
  maxClinicalCaseStage: number;
  serverStartTimeMs: number;
  authoritativeDeadlineMs: number;
  remainingSeconds: number;
  submissionStatus: DurableExamSubmissionStatus;
  gradingStatus: DurableExamGradingStatus;
  revision: number;
  finalResult: DurableExamFinalResult | null;
  auditHistory: DurableExamAuditEntry[];
  updatedAtMs: number;
}

/* ============================================================================
 * 4. UNIFIED FIRESTORE SEEDING CONTROL CENTRE
 * ========================================================================== */

export type UnifiedSeedingModuleId =
  | 'general_cardiology'
  | 'ecg'
  | 'echo'
  | 'angio'
  | 'cmr'
  | 'ct'
  | 'haemodynamics'
  | 'integrated_cases'
  | 'guidelines_and_trials'
  | 'evidence_recommendations'
  | 'evidence_algorithms'
  | 'evidence_flashcards'
  | 'evidence_questions'
  | 'evidence_dependencies';

export interface UnifiedSeedingCollectionRow {
  moduleId: UnifiedSeedingModuleId;
  moduleLabel: string;
  collectionName: string;
  expectedSourceCount: number;
  existingFirestoreCount: number | null;
  missingDocumentCount: number | null;
  matchingDocumentCount: number | null;
  conflictCount: number | null;
  reviewedDocumentCount: number | null;
  pendingWrites: number;
  verifiedWrites: number;
  failedIds: string[];
  lastSuccessfulReadbackIso: string | null;
  seedingStatus:
    | 'not_inspected'
    | 'dry_run_ready'
    | 'in_progress'
    | 'paused'
    | 'verified_readback_complete'
    | 'partial_conflicts_preserved'
    | 'error';
  sourceChecksumSha256: string;
}

/* ============================================================================
 * 5. UNIFIED SPECIALIST GOVERNANCE, INCOMPLETE QUEUE & EVIDENCE SUPERSESSION
 * ========================================================================== */

export type ClinicalReviewPriorityTier = 'P1' | 'P2' | 'P3' | 'P4';

export interface SpecialistRoleProfile {
  uid: string;
  email: string;
  isAdministrator: boolean;
  /** Separately granted; NEVER auto-derived from email address */
  isClinicalReviewer: boolean;
  reviewerSpecialty: string | null;
  reviewerCredentials: string | null;
  roleSeparationNote: string;
}

export type UnifiedGovernanceQueueKind =
  | 'question'
  | 'clinical_case'
  | 'clinical_media'
  | 'measurement_validation'
  | 'guideline_recommendation'
  | 'guideline_comparison'
  | 'clinical_algorithm'
  | 'landmark_trial'
  | 'flashcard'
  | 'evidence_update'
  | 'integrated_dependency';

export type SpecialistReviewActionType =
  | 'approve'
  | 'request_corrections'
  | 'reject'
  | 'flag_outdated_evidence'
  | 'flag_ambiguous_answer'
  | 'flag_unsafe_recommendation'
  | 'flag_incorrect_numerical'
  | 'flag_inappropriate_media'
  | 'classify_teaching_only'
  | 'withdraw_published';

export interface UnifiedGovernanceItem {
  itemId: string;
  queueKind: UnifiedGovernanceQueueKind;
  modality: ClinicalModalityKey;
  code: string;
  title: string;
  topic: string;
  difficulty: string;
  workflowStatus: CardiologyContentWorkflowStatus;
  published: boolean;
  examinationEligible: boolean;
  specialistReviewed: boolean;
  reviewedBy: string | null;
  priorityTier: ClinicalReviewPriorityTier;
  priorityReason: string;
  draftCompletenessStatus: 'complete_draft' | 'incomplete_template';
  incompleteCategory?: IncompleteQuestionCategory;
  incompleteReason?: string;
  evidenceDependencyFlagged: boolean;
  evidenceFlagReason?: string;
  teachingOnly: boolean;
  flags: string[];
  version: number;
  /** Full specialist inspection payload (admin/reviewer only) */
  vignette?: string;
  options?: string[];
  correctIndex?: number;
  correctAnswerExplanation?: string;
  incorrectOptionExplanations?: Record<string, string>;
  clinicalReasoning?: string;
  numericalVerificationKey?: string;
  guidelineReferenceIds?: string[];
  studyReferenceIds?: string[];
  linkedCaseId?: string;
  linkedAssetIds?: string[];
  limitationsNote?: string;
  reviewHistory: Array<{
    timestampIso: string;
    actorUid: string;
    actorEmail: string;
    actorRole: 'administrator' | 'clinical_reviewer';
    action: string;
    rationale: string;
    checklistCompleted: boolean;
  }>;
}

export type IncompleteQuestionCategory =
  | 'missing_specialist_measurement'
  | 'missing_visual_verification'
  | 'missing_authentic_media'
  | 'missing_calibration'
  | 'missing_clinical_reference'
  | 'incomplete_answer_explanation'
  | 'ambiguous_clinical_reasoning'
  | 'other_unresolved_issue';

export type IncompleteQuestionResolutionStrategy =
  | 'complete_with_verified_existing_data'
  | 'convert_to_qualitative_interpretation'
  | 'convert_to_constructed_numerical'
  | 'replace_with_new_original_question'
  | 'retain_as_incomplete_template';

export interface IncompleteQuestionQueueItem {
  questionId: string;
  modality: ClinicalModalityKey;
  code: string;
  title: string;
  topic: string;
  difficulty: string;
  category: IncompleteQuestionCategory;
  reason: string;
  linkedCaseId?: string;
  currentStrategy: IncompleteQuestionResolutionStrategy;
  resolutionNotes?: string;
  resolvedBy?: string;
  resolvedAtIso?: string;
  version: number;
}

export type EvidenceSupersessionClassification =
  | 'unreviewed'
  | 'no_material_change'
  | 'reference_update_only'
  | 'minor_clinical_wording_change'
  | 'material_management_change'
  | 'potentially_unsafe_or_obsolete'
  | 'further_verification_required';

export interface EvidenceSupersessionReviewItem {
  artifactKey: string;
  artifactType: string;
  artifactId: string;
  artifactLabel: string;
  existingEvidenceSourceId: string;
  existingEvidenceSourceTitle: string;
  currentSourceStatus: string;
  supersedingDocumentId?: string;
  supersedingDocumentTitle?: string;
  affectedRecommendationSummary: string;
  clinicalSignificance: 'High' | 'Moderate' | 'Low / Informational';
  classification: EvidenceSupersessionClassification;
  proposedCorrection: string;
  requiredReviewerAction: string;
  examinationBlocked: boolean;
  reviewedBy?: string;
  reviewedAtIso?: string;
}

/* ============================================================================
 * 6. INTEGRATED CASE DEPENDENCIES & DURABLE MEDIA STORAGE
 * ========================================================================== */

export interface IntegratedCaseDependencyRow {
  integratedCaseId: string;
  integratedCaseCode: string;
  integratedCaseTitle: string;
  authenticityType: 'Type A' | 'Type B' | 'Type C';
  stageNumber: number;
  linkedModality: string;
  linkedSourceCaseId: string;
  linkedAssetId: string;
  sourceCaseExists: boolean;
  sourceAssetExists: boolean;
  sourceClinicalReviewStatus: string;
  sourcePublicationStatus: 'published' | 'unpublished';
  licenceStatus: 'verified_open_licence' | 'requires_review' | 'quarantined';
  calibrationStatus: string;
  dependencyBlocker: string | null;
}

export interface IntegratedCaseDependencyReport {
  generatedAtIso: string;
  totalIntegratedCases: number;
  totalMediaReferences: number;
  uniqueReferencedAssets: number;
  resolvedReferencesCount: number;
  unresolvedBlockerCount: number;
  publishableIntegratedCasesCount: number;
  typeBDiscCount: number;
  typeCDiscCount: number;
  rows: IntegratedCaseDependencyRow[];
}

export interface DurableMediaStorageAudit {
  generatedAtIso: string;
  immutableRepositoryAssetsCount: number;
  immutableRepositoryTotalBytes: number;
  ephemeralRuntimeUploadsCount: number;
  durableExternalAssetsCount: number;
  temporaryProcessingFilesCount: number;
  publicFrontendExposureDetected: boolean;
  paidStorageEnabled: boolean;
  ephemeralUploadWarning: string;
  noCostStorageOptions: Array<{
    name: string;
    freeTierLimits: string;
    compatibility: string;
    suitability: string;
  }>;
}

/* ============================================================================
 * 7. BACKUP & RESTORE, RESOURCE MONITORING, SCHEDULER & RELEASE STAGES
 * ========================================================================== */

export interface BackupSectionSummary {
  sectionKey: string;
  label: string;
  recordCount: number;
  sha256: string;
  containsProtectedAnswers: boolean;
}

export interface CardiologyBackupManifest {
  schemaVersion: 'cardiology-backup-v1';
  exportedAtIso: string;
  exportedByEmail: string;
  databaseId: string;
  projectId: string;
  secretsExcludedVerified: true;
  containsProtectedContent: boolean;
  totalRecords: number;
  overallSha256: string;
  sections: BackupSectionSummary[];
}

export interface RestoreDryRunReport {
  verifiedAtIso: string;
  manifestValid: boolean;
  checksumValid: boolean;
  secretsClean: boolean;
  sectionsChecked: number;
  recordsToAdd: number;
  recordsMatching: number;
  conflictsDetected: Array<{
    sectionKey: string;
    recordId: string;
    reason: string;
  }>;
  destructiveRestoreExecuted: false;
  summary: string;
}

export interface ResourceMonitoringSnapshot {
  capturedAtIso: string;
  measured: {
    processHeapUsedBytes: number;
    processRssBytes: number;
    mediaRepositoryBytes: number;
    mediaRepositoryFileCount: number;
    serverApiRequestsSinceBoot: number;
    updateMonitorRequestsSinceBoot: number;
    activeSessionCacheCount: number;
    activeSessionCacheLimit: number;
    rateLimitBucketCount: number;
    authoritativeCatalogRecordsTotal: number;
  };
  estimates: {
    estimatedFirestoreDocumentsIfFullySeeded: number;
    estimatedFirestoreStorageMbIfFullySeeded: number;
    estimatedDailyReadsPreview: number;
    estimatedDailyWritesPreview: number;
    aiGenerationRequestsSinceBoot: number;
  };
  freeTierLimitsNote: string;
  autoBillingUpgradeEnabled: false;
  safeguardsActive: string[];
}

export interface SchedulerReadinessReport {
  checkedAtIso: string;
  manualCheckSupported: true;
  externalSchedulerEndpointPath: string;
  schedulerAuthHeader: string;
  schedulerSecretConfigured: boolean;
  schedulerConfigured: boolean;
  paidCloudSchedulerEnabled: false;
  lastAttemptedCheckIso: string | null;
  lastSuccessfulCheckIso: string | null;
  duplicatePreventionActive: true;
  boundedRequestLimits: string;
  freeSchedulingOptions: Array<{
    provider: string;
    freeTierNote: string;
    setupSummary: string;
    requiresAdminAccount: true;
  }>;
  statusLabel: string;
}

export type ControlledReleaseStageNumber = 1 | 2 | 3 | 4 | 5;

export interface ControlledReleaseStageStatus {
  stage: ControlledReleaseStageNumber;
  name: string;
  description: string;
  currentActive: boolean;
  criteriaMet: boolean;
  criteria: Array<{ label: string; met: boolean; detail: string }>;
  autoAdvanceEnabled: false;
}

export interface InitialPilotModalitySelection {
  modality: Exclude<ClinicalModalityKey, 'general'>;
  label: string;
  proposedTargetCount: number;
  eligibleCompleteCount: number;
  selectedCandidateIds: string[];
  specialistApprovedCount: number;
  publishedCount: number;
  notes: string;
}

export interface InitialLearnerPilotProposal {
  generatedAtIso: string;
  totalProposedTarget: number;
  totalSelectedCandidates: number;
  totalSpecialistApproved: number;
  totalPublished: number;
  autoApproved: false;
  autoPublished: false;
  modalities: InitialPilotModalitySelection[];
}

export interface ProductionReadinessRow {
  id: string;
  area: string;
  status: ReadinessStatus;
  evidenceSummary: string;
  blocker?: string;
}

export interface FreeHostingDeploymentSummary {
  nodeVersionRequired: string;
  nodeVersionCurrent: string;
  buildCommand: string;
  startCommand: string;
  devCommand: string;
  bindsZeroZeroZeroZero: boolean;
  usesProcessEnvPort: boolean;
  spaFallbackConfigured: boolean;
  api404GuardConfigured: boolean;
  healthEndpointPath: string;
  privateAssetsBundledInRepo: boolean;
  privateAssetsNotInPublicDir: boolean;
  ephemeralFilesystemWarning: string;
  coldStartNotes: string;
  requiredEnvVars: Array<{ name: string; required: boolean; purpose: string; isSecret: boolean }>;
  firebaseAuthDomainsNote: string;
  freeHostingOptions: Array<{ provider: string; notes: string }>;
}

export interface MobileDesktopTestChecklistItem {
  id: string;
  area: string;
  automatedViewportStatus: 'verified_static_responsive_classes' | 'verified_automated_browser' | 'not_run';
  physicalDeviceStatus: 'not_tested_requires_admin_iphone';
  iphoneManualStep: string;
}

export interface ProductionReadinessDashboardPayload {
  generatedAtIso: string;
  phase: '6.5';
  overallProductionReady: false;
  overallStatusBanner: string;
  persistenceMode: PersistenceMode;
  scoredLearnerExamsEnabled: boolean;
  actualPublishedLearningItems: number;
  actualPublishedExamQuestions: number;
  totalSpecialistAndEvidenceQuestions: number;
  completeDraftQuestions: number;
  incompleteTemplateQuestions: number;
  readinessRows: ProductionReadinessRow[];
  remainingBlockers: string[];
  iamAssessment: FirebaseIamAssessment;
  assetReconciliation: ClinicalAssetReconciliationReport;
  mediaLicenseSummary: Omit<MediaLicenseSummaryReport, 'entries'> & { sampleFlaggedEntries: MediaLicenseAuditEntry[] };
  integratedDependenciesSummary: Omit<IntegratedCaseDependencyReport, 'rows'>;
  durableMediaStorage: DurableMediaStorageAudit;
  releaseStages: ControlledReleaseStageStatus[];
  initialPilotProposal: InitialLearnerPilotProposal;
  schedulerReadiness: SchedulerReadinessReport;
  resourceMonitoring: ResourceMonitoringSnapshot;
  deploymentSummary: FreeHostingDeploymentSummary;
  mobileDesktopChecklist: MobileDesktopTestChecklistItem[];
}
