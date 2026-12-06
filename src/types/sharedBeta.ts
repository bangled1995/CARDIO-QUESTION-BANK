/**
 * Cardiology Masterclass — Phase 7H: Shared Learning Beta, RBAC & Multi-User Access Types
 *
 * Strictly shared type contracts (zero protected clinical content or answer keys).
 */

import type { UnifiedBankKey, UnifiedDeckFilter, UnifiedExamMode, UnifiedExamPreset } from './unifiedExam.ts';
import type { CardiologyQuestionDifficulty, CardiologyTopic } from './cardiology.ts';

export const EDUCATIONAL_BETA_NOTICE =
  'Cardiology Masterclass is an educational question bank intended for postgraduate cardiology learning and examination preparation. Beta content may not have undergone independent specialist clinical validation and should not replace clinical judgement or current clinical guidelines.' as const;

export const SHARED_APP_HOSTING_URL =
  'https://ais-pre-ksfieqyvkphwkyakjm3zuv-816194844474.asia-east1.run.app' as const;

export type BetaUserRole =
  | 'PRIMARY_ADMINISTRATOR'
  | 'DELEGATED_ADMINISTRATOR'
  | 'CLINICAL_REVIEWER'
  | 'LEARNER'
  | 'PENDING_USER'
  | 'SUSPENDED_USER';

export type BetaAccessStatus = 'active' | 'pending' | 'suspended' | 'rejected';

export type BetaRegistrationMode =
  | 'invitation_only'
  | 'admin_approval'
  | 'open_registration';

export type DelegatedAdminPermission =
  | 'manage_invitations'
  | 'approve_learners'
  | 'suspend_learners'
  | 'view_aggregate_analytics'
  | 'triage_question_reports';

export type ClinicalValidationTier =
  | 'unreviewed_draft'
  | 'structurally_validated'
  | 'evidence_verified'
  | 'specialist_reviewed'
  | 'published';

export type BetaExclusionReason =
  | 'incomplete_template'
  | 'pending_specialist_review'
  | 'clinical_safety_concern'
  | 'evidence_integrity_issue'
  | 'withdrawn_or_rejected'
  | 'unresolved_media_licence'
  | 'structural_integrity_issue';

export interface BetaUserAccountRecord {
  uid: string;
  email: string;
  displayName: string;
  photoUrl: string | null;
  role: BetaUserRole;
  accessStatus: BetaAccessStatus;
  delegatedPermissions: DelegatedAdminPermission[];
  clinicalReviewerAppointed: boolean;
  institution?: string;
  trainingLevel?: string;
  examinationTarget?: string;
  createdAtIso: string;
  lastLoginAtIso: string;
  lastActiveAtIso: string;
  invitedByEmail?: string | null;
  invitationId?: string | null;
  accessRequestNote?: string | null;
  suspendedReason?: string | null;
  suspendedAtIso?: string | null;
  /** Aggregate activity counters preserved across suspension */
  totalBetaAttempts: number;
  totalBetaCorrect: number;
  totalPracticeSessionsCompleted: number;
}

export interface BetaInvitationRedemption {
  uid: string;
  email: string;
  displayName: string;
  redeemedAtIso: string;
}

export interface BetaInvitationSummary {
  id: string;
  label: string;
  restrictedEmail: string | null;
  createdByEmail: string;
  createdAtIso: string;
  expiresAtIso: string;
  maxUses: number;
  usedCount: number;
  revoked: boolean;
  revokedAtIso: string | null;
  revokedByEmail: string | null;
  status: 'active' | 'expired' | 'exhausted' | 'revoked';
  redemptions: BetaInvitationRedemption[];
  /** Only returned once at creation time; server stores only SHA-256 hash */
  shareUrl?: string;
  rawToken?: string;
}

export interface BetaSystemSettings {
  registrationMode: BetaRegistrationMode;
  betaDraftAccessEnabled: boolean;
  publicGuestAccessEnabled: boolean;
  publicGuestDraftAccessActivatedAtIso: string | null;
  publicGuestDraftAccessActivatedBy: string | null;
  maxBetaLearners: number;
  maxActiveInvitations: number;
  sharedAppUrl: string;
  updatedAtIso: string;
  updatedByEmail: string;
}

export interface BetaBankEligibilitySummary {
  bankKey: UnifiedBankKey;
  bankLabel: string;
  targetCount: number;
  authoredCount: number;
  completeDraftsCount: number;
  incompleteTemplatesCount: number;
  betaAccessEligibleCount: number;
  excludedCount: number;
  publishedCount: number;
  examinationEligibleCount: number;
  validationTierCounts: Record<ClinicalValidationTier, number>;
  exclusionReasons: Partial<Record<BetaExclusionReason, number>>;
}

export interface BetaInventoryEligibilityAudit {
  generatedAtIso: string;
  totalTarget: number;
  totalAuthored: number;
  totalCompleteDrafts: number;
  totalIncompleteTemplates: number;
  totalHeldForSpecialistReview: number;
  totalBetaAccessEligible: number;
  totalExcluded: number;
  totalPublished: number;
  totalExaminationEligible: number;
  scoredLearnerExamsEnabled: false;
  overallProductionReady: false;
  persistenceMode: 'starter_tier_limited_preview';
  betaDraftAccessEnabled: boolean;
  validationTierTotals: Record<ClinicalValidationTier, number>;
  exclusionTotals: Record<BetaExclusionReason, number>;
  banks: BetaBankEligibilitySummary[];
  duplicateCheck: {
    uniqueIds: number;
    exactStemDuplicates: number;
    placeholderHits: number;
  };
  mediaLicenceCheck: {
    totalAuthenticCases: number;
    totalAuthenticAssets: number;
    unresolvedLicenceAssets: number;
  };
}

export interface BetaAuthMeResponse {
  authenticated: boolean;
  account: BetaUserAccountRecord;
  permissions: {
    isPrimaryAdmin: boolean;
    isAdmin: boolean;
    isClinicalReviewer: boolean;
    canAccessBetaLearning: boolean;
    canManageUsers: boolean;
    canManageInvitations: boolean;
    canViewAnalytics: boolean;
    canTriageReports: boolean;
    canManageSecuritySettings: boolean;
    canAccessBackups: boolean;
  };
  systemSettings: {
    registrationMode: BetaRegistrationMode;
    betaDraftAccessEnabled: boolean;
    publicGuestAccessEnabled: boolean;
    scoredLearnerExamsEnabled: false;
    overallProductionReady: false;
    persistenceMode: 'starter_tier_limited_preview';
    sharedAppUrl: string;
  };
  betaNotice: string;
  accessibleCounts: {
    totalBetaEligible: number;
    totalPublished: number;
    byBank: Record<UnifiedBankKey, number>;
  };
  resourceWarnings: string[];
}

export type CommunityReportCategory =
  | 'incorrect_answer'
  | 'ambiguous_question'
  | 'outdated_guideline'
  | 'incorrect_calculation'
  | 'missing_reference'
  | 'media_problem'
  | 'technical_issue'
  | 'typographical_error';

export const COMMUNITY_REPORT_CATEGORY_LABELS: Record<CommunityReportCategory, string> = {
  incorrect_answer: 'Incorrect answer',
  ambiguous_question: 'Ambiguous question',
  outdated_guideline: 'Outdated guideline',
  incorrect_calculation: 'Incorrect clinical calculation',
  missing_reference: 'Missing reference',
  media_problem: 'Media or display problem',
  technical_issue: 'Technical issue',
  typographical_error: 'Typographical error',
};

export type CommunityReportStatus =
  | 'open'
  | 'under_review'
  | 'resolved'
  | 'dismissed';

export interface CommunityQuestionReportRecord {
  id: string;
  questionId: string;
  bankKey: UnifiedBankKey | string;
  questionCode: string;
  category: CommunityReportCategory;
  comment: string;
  reportedByUid: string;
  reportedByDisplayName: string;
  reportedByEmail?: string; // Strictly omitted from non-admin views
  status: CommunityReportStatus;
  resolutionNote?: string | null;
  resolvedByEmail?: string | null;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface BetaAggregateAnalyticsPayload {
  generatedAtIso: string;
  minSampleSizeSafeguard: number;
  adminPreviewExcluded: true;
  summary: {
    totalRegisteredUsers: number;
    activeLearners: number;
    pendingRequests: number;
    suspendedAccounts: number;
    activeInvitations: number;
    expiredOrRevokedInvitations: number;
    dailyActiveLearners: number;
    weeklyActiveLearners: number;
    totalLearnerAttempts: number;
    totalPracticeSessions: number;
    practiceCompletionRatePct: number | null;
    revisionEngagementPct: number | null;
  };
  popularTopics: Array<{ topic: string; attempts: number; uniqueLearners: number }>;
  mostMissedQuestions: Array<{
    questionId: string;
    bankKey: string;
    category: string;
    attempts: number;
    missRatePct: number;
  }>;
  mostReportedAmbiguous: Array<{
    questionId: string;
    bankKey: string;
    reportCount: number;
    categories: string[];
  }>;
  bankUtilisation: Array<{
    bankKey: UnifiedBankKey;
    bankLabel: string;
    eligibleCount: number;
    attempts: number;
  }>;
  resourceHealth: {
    registeredUsersCount: number;
    maxBetaLearners: number;
    activeBetaSessions: number;
    maxBetaSessions: number;
    warnings: string[];
  };
}

export interface BetaStudyPlannerConfig {
  targetExamName: string;
  targetExamDate: string; // YYYY-MM-DD
  dailyAvailabilityMinutes: number;
  preferredStudyDays: number[]; // 0=Sun..6=Sat
  questionsPerDay: number;
  preferredTopics: CardiologyTopic[];
  revisionFrequency: 'daily' | 'alternate_days' | 'twice_weekly';
  weaknessAllocationPct: number; // 20..70
}

export interface BetaStudyPlanDay {
  dateKey: string;
  dayLabel: string;
  isStudyDay: boolean;
  plannedQuestions: number;
  weaknessFocusQuestions: number;
  revisionCardTarget: number;
  focusTopics: string[];
  estimatedMinutes: number;
}

export interface BetaStudyPlanSummary {
  daysRemaining: number | null;
  remainingEligibleQuestions: number;
  weeklyQuestionTarget: number;
  requiredDailyPace: number | null;
  onTrack: boolean;
  next7Days: BetaStudyPlanDay[];
  recommendedNextSession: {
    title: string;
    reason: string;
    preset: UnifiedExamPreset;
    banks: UnifiedBankKey[];
    questionCount: number;
    mode: UnifiedExamMode;
    deckFilter: UnifiedDeckFilter;
  };
}

export interface BetaPracticeSessionCreateInput {
  preset: UnifiedExamPreset;
  mode: UnifiedExamMode;
  banks?: UnifiedBankKey[];
  topics?: string[];
  difficulty?: 'ALL' | CardiologyQuestionDifficulty;
  guidelineFramework?: 'ALL' | 'ESC' | 'ACC/AHA' | 'Comparative';
  deckFilter?: UnifiedDeckFilter;
  questionCount?: number;
  durationMinutes?: number;
  priorIncorrectIds?: string[];
  priorAttemptedIds?: string[];
  bookmarkedIds?: string[];
}

export interface PublicGuestStatusResponse {
  publicGuestAccessEnabled: boolean;
  publicGuestDraftAccessActivatedAtIso: string | null;
  publicGuestDraftAccessActivatedBy: string | null;
  sharedAppUrl: string;
  scoredLearnerExamsEnabled: false;
  overallProductionReady: false;
  persistenceMode: 'starter_tier_limited_preview';
  betaNotice: string;
  catalogOverview: {
    totalBanks: number;
    totalAuthoredQuestions: number;
    totalCompleteDrafts: number;
    totalIncompleteExcluded: number;
    totalHeldForSpecialistReview: number;
    totalBetaEligibleDrafts: number;
    totalPublished: number;
    totalAuthenticCases: number;
    totalAuthenticMediaAssets: number;
    totalGuidelines: number;
    banks: Array<{
      bankKey: UnifiedBankKey;
      bankLabel: string;
      targetCount: number;
      authoredCount: number;
      eligibleBetaCount: number;
    }>;
  };
}

export interface PublicGuestTokenResponse {
  guestToken: string;
  guestId: string;
  expiresAtIso: string;
  publicGuestAccessEnabled: boolean;
  betaNotice: string;
}

export interface ReadOnlyAuditRevisionEntry {
  action: string;
  fromStatus: string;
  toStatus: string;
  timestampIso: string;
  notes?: string;
}

export interface ReadOnlyAuditGuidelineReference {
  id: string;
  title: string;
  organization: string;
  year: string;
  doi?: string;
  recommendationClass?: string;
  levelOfEvidence?: string;
}

export interface ReadOnlyAuditTrialReference {
  id: string;
  acronym: string;
  title: string;
  year: number;
  journal?: string;
  doi?: string;
}

export interface ReadOnlyAuditQuestionRecord {
  id: string;
  version: number;
  bankKey: UnifiedBankKey;
  bankLabel: string;
  workflowStatus: string;
  published: false;
  guestEligible: boolean;
  guestExclusionReason: BetaExclusionReason | null;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: string;
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  rationales: {
    correctAnswerExplanation: string;
    incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
    pathophysiology: string;
    clinicalReasoning: string;
    clinicalManagementImplications: string;
    examinationPearl: string;
    commonExaminationTrap: string;
  };
  references: {
    guidelines: ReadOnlyAuditGuidelineReference[];
    trials: ReadOnlyAuditTrialReference[];
  };
  linkedMediaIds: string[];
  reviewNotes?: string;
  revisionHistory: ReadOnlyAuditRevisionEntry[];
}

export interface ReadOnlyAuditBankManifest {
  bankKey: UnifiedBankKey;
  bankLabel: string;
  targetCount: number;
  authoredCount: number;
  completeDraftsCount: number;
  incompleteTemplateCount: number;
  heldForSpecialistReviewCount: number;
  guestEligibleCount: number;
  excludedCount: number;
  publishedCount: number;
  countsByStatus: Record<string, number>;
}

export interface ReadOnlyNineBankAuditExportPayload {
  exportType: 'cardiology_masterclass_9bank_readonly_audit_export';
  schemaVersion: '2.0';
  readOnly: true;
  exportedAtIso: string;
  checksumAlgorithm: 'SHA-256';
  questionsSha256: string;
  manifestSha256: string;
  manifest: {
    totalBanks: 9;
    totalTarget: number;
    totalAuthored: number;
    totalCompleteDrafts: number;
    totalIncompleteTemplates: number;
    totalHeldForSpecialistReview: number;
    totalGuestEligible: number;
    totalExcluded: number;
    totalPublished: 0;
    scoredLearnerExamsEnabled: false;
    countsByStatus: Record<string, number>;
    countsByExclusionReason: Record<BetaExclusionReason, number>;
    countsByBank: ReadOnlyAuditBankManifest[];
    baselineReconciliation: {
      auditBaselineAuthored: 3050;
      auditBaselineBetaEligible: 2999;
      auditBaselineIncompleteTemplates: 51;
      currentAuthored: number;
      currentGuestEligible: number;
      currentIncompleteTemplates: number;
      currentHeldForSpecialistReview: number;
      explanation: string;
    };
    excludedSensitiveCategories: readonly [
      'personalIdentifiers',
      'credentials',
      'learnerProgress',
      'approvalActorDetails',
      'privateMediaUrls',
    ];
  };
  questions: ReadOnlyAuditQuestionRecord[];
}
