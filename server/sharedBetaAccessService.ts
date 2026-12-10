/**
 * Cardiology Masterclass — Phase 7H: Shared Learning Beta, Multi-User RBAC,
 * Cryptographic Invitations, Beta Content Eligibility & Practice Engine
 *
 * Strictly server-side protected module. NEVER import in src/ or bundle to dist/.
 *
 * Security & Governance Guarantees:
 * - Primary Administrator (bangled1995@gmail.com) is immutable and cannot be demoted or suspended.
 * - Administrator privileges are strictly separate from Clinical Reviewer authority.
 * - betaAccessEligible is strictly independent of published (0) and examinationEligible (0).
 * - scoredLearnerExamsEnabled remains false; overallProductionReady remains false.
 * - All 51 incomplete templates are deterministically excluded from betaAccessEligible.
 * - Invitation tokens are cryptographically random (32 bytes) and stored ONLY as SHA-256 hashes.
 * - Invitations NEVER grant administrator privileges (LEARNER role only).
 * - Pre-submission payloads NEVER expose correctIndex, diagnosticTitle, explanations, pearls, or traps.
 * - Cross-user session access is strictly rejected with HTTP 403.
 * - Admin preview attempts are strictly excluded from aggregate learner analytics.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { CardiologyQuestionDifficulty } from '../src/types/cardiology.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../src/data/cardiologyTrialsRegistry.ts';
import type {
  PracticeCompletionReason,
  PracticeSessionPoolPreview,
  UnifiedBankKey,
  UnifiedDomainBreakdownRow,
  UnifiedExamCompletionReport,
  UnifiedExamMode,
  UnifiedExamPreset,
  UnifiedExamSessionPayload,
  UnifiedQuestionGradingFeedback,
  UnifiedSanitizedQuestion,
} from '../src/types/unifiedExam.ts';
import {
  EDUCATIONAL_BETA_NOTICE,
  SHARED_APP_HOSTING_URL,
  type BetaAccessStatus,
  type BetaAggregateAnalyticsPayload,
  type BetaAuthMeResponse,
  type BetaBankEligibilitySummary,
  type BetaExclusionReason,
  type BetaInventoryEligibilityAudit,
  type BetaInvitationSummary,
  type BetaPracticeSessionCreateInput,
  type BetaRegistrationMode,
  type BetaSystemSettings,
  type BetaUserAccountRecord,
  type BetaUserRole,
  type ClinicalValidationTier,
  type CommunityQuestionReportRecord,
  type CommunityReportCategory,
  type CommunityReportStatus,
  type DelegatedAdminPermission,
  type PublicGuestStatusResponse,
  type PublicGuestTokenResponse,
  type ReadOnlyAuditBankManifest,
  type ReadOnlyAuditGuidelineReference,
  type ReadOnlyAuditQuestionRecord,
  type ReadOnlyAuditRevisionEntry,
  type ReadOnlyAuditTrialReference,
  type ReadOnlyNineBankAuditExportPayload,
} from '../src/types/sharedBeta.ts';
import { getAllGeneralCardiologyQuestions } from './generalCardiologyBankService.ts';
import { ECG_MASTERCLASS_FULL_BANK } from './data/ecgExpansion/index.ts';
import { ECHO_MASTERCLASS_FULL_BANK } from './data/echoExpansion/index.ts';
import {
  ANGIO_FULL_BANK,
  CMR_FULL_BANK,
  CT_FULL_BANK,
  HAEMO_FULL_BANK,
} from './data/imagingHaemodynamicsExpansion/index.ts';
import { INTEGRATED_CASES_FULL_BANK } from './data/integratedCasesExpansion/index.ts';
import { EVIDENCE_PILOT_QUESTIONS } from './data/evidencePilotQuestions.ts';
import { getIncompleteQuestionQueue } from './specialistGovernanceService.ts';
import {
  auditClinicalMediaLicensing,
  reconcileClinicalAssetInventories,
} from './productionReadinessAuditService.ts';
import {
  getIsoWeekKey,
  getUtcDateKey,
  UNIFIED_EXAM_PRESETS,
} from './unifiedExamRevisionService.ts';

export const PRIMARY_ADMIN_EMAIL = 'bangled1995@gmail.com';
export const MAX_BETA_SESSIONS = 250;
export const MIN_SAMPLE_SIZE_SAFEGUARD = 3;

const ALL_DELEGATED_PERMISSIONS: readonly DelegatedAdminPermission[] = [
  'manage_invitations',
  'approve_learners',
  'suspend_learners',
  'view_aggregate_analytics',
  'triage_question_reports',
] as const;

const VALID_REPORT_CATEGORIES = new Set<CommunityReportCategory>([
  'incorrect_answer',
  'ambiguous_question',
  'outdated_guideline',
  'incorrect_calculation',
  'missing_reference',
  'media_problem',
  'technical_issue',
  'typographical_error',
]);

const VALID_REPORT_STATUSES = new Set<CommunityReportStatus>([
  'open',
  'under_review',
  'resolved',
  'dismissed',
]);

const PLACEHOLDER_REGEX = /\b(TODO|TBD|PLACEHOLDER|LOREM IPSUM|FIXME)\b|\[INSERT\b/i;

export class SharedBetaHttpError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

/* ============================================================================
 * INTERNAL PERSISTENCE STRUCTURES (ATOMIC 0600 FILE ON PROTECTED SERVER DISK)
 * ========================================================================== */

interface StoredInvitationRecord {
  id: string;
  tokenHash: string; // SHA-256 hex digest only — raw token is NEVER persisted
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
  redemptions: Array<{
    uid: string;
    email: string;
    displayName: string;
    redeemedAtIso: string;
  }>;
}

interface StoredQuestionAttemptTelemetry {
  questionId: string;
  bankKey: UnifiedBankKey;
  category: string;
  attempts: number;
  incorrect: number;
  uniqueLearnerHashes: string[]; // Hashed UIDs only — zero PII
}

interface StoredTopicTelemetry {
  topic: string;
  attempts: number;
  uniqueLearnerHashes: string[];
}

interface StoredBetaRegistry {
  version: number;
  settings: BetaSystemSettings;
  users: Record<string, BetaUserAccountRecord>;
  invitations: StoredInvitationRecord[];
  reports: CommunityQuestionReportRecord[];
  safetyFlaggedQuestionIds: Record<string, { reason: string; flaggedByEmail: string; flaggedAtIso: string }>;
  telemetry: {
    learnerSessionStarted: number;
    learnerSessionCompleted: number;
    learnerRevisionSessions: number;
    learnerAttemptsTotal: number;
    byBankAttempts: Record<UnifiedBankKey, number>;
    byQuestion: Record<string, StoredQuestionAttemptTelemetry>;
    byTopic: Record<string, StoredTopicTelemetry>;
  };
  auditLog: Array<{
    id: string;
    timestampIso: string;
    actorEmail: string;
    action: string;
    target: string;
    detail: string;
  }>;
}

let customStorageFilePath: string | null = null;
let registryCache: StoredBetaRegistry | null = null;

function getStorageFilePath(): string {
  if (customStorageFilePath) return customStorageFilePath;
  return path.resolve(process.cwd(), 'server', 'data', 'betaAccess', 'beta_registry.json');
}

function createEmptyBankAttempts(): Record<UnifiedBankKey, number> {
  return {
    general: 0,
    ecg: 0,
    echo: 0,
    angio: 0,
    cmr: 0,
    ct: 0,
    haemodynamics: 0,
    integratedCases: 0,
    evidence: 0,
  };
}

function createDefaultRegistry(): StoredBetaRegistry {
  const nowIso = new Date().toISOString();
  return {
    version: 1,
    settings: {
      registrationMode: 'invitation_only',
      betaDraftAccessEnabled: false, // Primary Admin must explicitly enable for authenticated beta
      publicGuestAccessEnabled: true, // Explicitly activated by Primary Admin (bangled1995@gmail.com) for Educational Beta Guest Access; separate from clinical approval/publication (published=0)
      publicGuestDraftAccessActivatedAtIso: nowIso,
      publicGuestDraftAccessActivatedBy: PRIMARY_ADMIN_EMAIL,
      maxBetaLearners: 100,
      maxActiveInvitations: 250,
      sharedAppUrl: SHARED_APP_HOSTING_URL,
      updatedAtIso: nowIso,
      updatedByEmail: PRIMARY_ADMIN_EMAIL,
    },
    users: {},
    invitations: [],
    reports: [],
    safetyFlaggedQuestionIds: {},
    telemetry: {
      learnerSessionStarted: 0,
      learnerSessionCompleted: 0,
      learnerRevisionSessions: 0,
      learnerAttemptsTotal: 0,
      byBankAttempts: createEmptyBankAttempts(),
      byQuestion: {},
      byTopic: {},
    },
    auditLog: [],
  };
}

function loadRegistry(): StoredBetaRegistry {
  if (registryCache) return registryCache;
  const filePath = getStorageFilePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoredBetaRegistry>;
      const base = createDefaultRegistry();
      registryCache = {
        version: 1,
        settings: {
          ...base.settings,
          ...(parsed.settings || {}),
          sharedAppUrl: parsed.settings?.sharedAppUrl || SHARED_APP_HOSTING_URL,
        },
        users: parsed.users && typeof parsed.users === 'object' ? parsed.users : {},
        invitations: Array.isArray(parsed.invitations) ? parsed.invitations : [],
        reports: Array.isArray(parsed.reports) ? parsed.reports : [],
        safetyFlaggedQuestionIds:
          parsed.safetyFlaggedQuestionIds && typeof parsed.safetyFlaggedQuestionIds === 'object'
            ? parsed.safetyFlaggedQuestionIds
            : {},
        telemetry: {
          ...base.telemetry,
          ...(parsed.telemetry || {}),
          byBankAttempts: {
            ...createEmptyBankAttempts(),
            ...(parsed.telemetry?.byBankAttempts || {}),
          },
          byQuestion: parsed.telemetry?.byQuestion || {},
          byTopic: parsed.telemetry?.byTopic || {},
        },
        auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog.slice(-300) : [],
      };
      return registryCache;
    }
  } catch {
    // Fallback cleanly to default if file is missing or unreadable
  }
  registryCache = createDefaultRegistry();
  return registryCache;
}

function saveRegistry(registry: StoredBetaRegistry): void {
  registryCache = registry;
  const filePath = getStorageFilePath();
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  }
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(registry, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
}

function appendAudit(
  registry: StoredBetaRegistry,
  actorEmail: string,
  action: string,
  target: string,
  detail: string
): void {
  registry.auditLog.push({
    id: `AUD-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    timestampIso: new Date().toISOString(),
    actorEmail,
    action,
    target,
    detail: detail.slice(0, 300),
  });
  if (registry.auditLog.length > 300) {
    registry.auditLog = registry.auditLog.slice(-300);
  }
}

export function setBetaStoragePathForTests(filePath: string | null): void {
  customStorageFilePath = filePath;
  registryCache = null;
  betaSessions.clear();
  publicGuestTokens.clear();
  publicGuestSessions.clear();
  guestExtractionBuckets.clear();
  rateLimitBuckets.clear();
  inviteAttemptBuckets.clear();
}

export function resetSharedBetaStateForTests(customPath?: string): void {
  if (customPath !== undefined) {
    customStorageFilePath = customPath;
  }
  registryCache = createDefaultRegistry();
  betaSessions.clear();
  publicGuestTokens.clear();
  publicGuestSessions.clear();
  guestExtractionBuckets.clear();
  rateLimitBuckets.clear();
  inviteAttemptBuckets.clear();
  if (customStorageFilePath && fs.existsSync(customStorageFilePath)) {
    try {
      fs.unlinkSync(customStorageFilePath);
    } catch {
      // ignore
    }
  }
}

/* ============================================================================
 * RATE LIMITING & ABUSE PROTECTION (BOUNDED IN-MEMORY SLIDING WINDOWS)
 * ========================================================================== */

const rateLimitBuckets = new Map<string, number[]>();
const inviteAttemptBuckets = new Map<string, number[]>();

export function enforceBetaRateLimit(
  bucketKey: string,
  maxRequests = 90,
  windowMs = 60_000
): void {
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = (rateLimitBuckets.get(bucketKey) || []).filter((ts) => ts > cutoff);
  if (existing.length >= maxRequests) {
    throw new SharedBetaHttpError(
      'Rate limit exceeded. Please wait briefly before making additional requests.',
      429
    );
  }
  existing.push(now);
  rateLimitBuckets.set(bucketKey, existing);
  if (rateLimitBuckets.size > 2000) {
    const oldestKey = rateLimitBuckets.keys().next().value;
    if (oldestKey) rateLimitBuckets.delete(oldestKey);
  }
}

function enforceInviteRedemptionRateLimit(uid: string): void {
  const now = Date.now();
  const windowMs = 15 * 60_000;
  const cutoff = now - windowMs;
  const attempts = (inviteAttemptBuckets.get(uid) || []).filter((ts) => ts > cutoff);
  if (attempts.length >= 10) {
    throw new SharedBetaHttpError(
      'Too many invitation redemption attempts. Please wait 15 minutes before retrying.',
      429
    );
  }
  attempts.push(now);
  inviteAttemptBuckets.set(uid, attempts);
}

/* ============================================================================
 * CRYPTOGRAPHIC HELPERS & HASHING
 * ========================================================================== */

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

function hashUidForTelemetry(uid: string): string {
  return sha256Hex(`cardio-beta-telemetry:${uid}`).slice(0, 16);
}

function normalizeEmail(email: string): string {
  return String(email || '').trim().toLowerCase();
}

export function isPrimaryAdminEmail(email: string): boolean {
  return normalizeEmail(email) === PRIMARY_ADMIN_EMAIL;
}

/* ============================================================================
 * 3,050-QUESTION BETA CONTENT ELIGIBILITY INDEX & AUDITOR
 * ========================================================================== */

interface BetaProtectedQuestionRecord {
  id: string;
  version: number;
  bankKey: UnifiedBankKey;
  bankLabel: string;
  learnerSafeCode: string;
  category: string;
  subcategory: string;
  difficulty: CardiologyQuestionDifficulty;
  guidelineFramework: string;
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  trialReferenceIds: string[];
  estimatedTimeSec: number;
  workflowStatus: string;
  published: boolean;
  examinationEligible: boolean;
  isCompleteDraft: boolean;
  hasLinkedMedia: boolean;
  linkedAssetIds: string[];
  scenarioDisclosure: string;
  specialistReviewed: boolean;
  reviewNotes?: string;
  revisionHistory: ReadOnlyAuditRevisionEntry[];
}

const BANK_META: Record<
  UnifiedBankKey,
  { label: string; shortLabel: string; targetCount: number }
> = {
  general: { label: 'General Cardiology', shortLabel: 'General', targetCount: 2100 },
  ecg: { label: 'ECG Masterclass', shortLabel: 'ECG', targetCount: 300 },
  echo: { label: 'Echocardiography Masterclass', shortLabel: 'Echo', targetCount: 200 },
  angio: { label: 'Coronary Angiography & PCI', shortLabel: 'Angio/PCI', targetCount: 100 },
  cmr: { label: 'Cardiac MRI', shortLabel: 'CMR', targetCount: 75 },
  ct: { label: 'Cardiac CT', shortLabel: 'Cardiac CT', targetCount: 75 },
  haemodynamics: { label: 'Invasive Haemodynamics', shortLabel: 'Haemodynamics', targetCount: 50 },
  integratedCases: {
    label: 'Integrated Multimodal Clinical Cases',
    shortLabel: 'Integrated Cases',
    targetCount: 100,
  },
  evidence: { label: 'Guidelines & Landmark Trials', shortLabel: 'Evidence/Trials', targetCount: 50 },
};

const BANK_ORDER: UnifiedBankKey[] = [
  'general',
  'ecg',
  'echo',
  'angio',
  'cmr',
  'ct',
  'haemodynamics',
  'integratedCases',
  'evidence',
];

let cachedQuestions: BetaProtectedQuestionRecord[] | null = null;
let cachedById: Map<string, BetaProtectedQuestionRecord> | null = null;
let cachedIncompleteIds: Set<string> | null = null;
let cachedValidGuidelineIds: Set<string> | null = null;
let cachedQuarantinedAssets: Set<string> | null = null;

function normalizeExplanations(raw: unknown): Record<'0' | '1' | '2' | '3' | '4', string> {
  const rec = (raw && typeof raw === 'object' ? raw : {}) as Record<string, string>;
  return {
    '0': String(rec['0'] || 'Review full clinical explanation.'),
    '1': String(rec['1'] || 'Review full clinical explanation.'),
    '2': String(rec['2'] || 'Review full clinical explanation.'),
    '3': String(rec['3'] || 'Review full clinical explanation.'),
    '4': String(rec['4'] || 'Review full clinical explanation.'),
  };
}

function normalizeOptions(raw: unknown): [string, string, string, string, string] {
  const arr = Array.isArray(raw) ? raw.map((x) => String(x || '').trim()) : [];
  while (arr.length < 5) arr.push('');
  return [arr[0], arr[1], arr[2], arr[3], arr[4]];
}

function normalizeDifficulty(raw: unknown): CardiologyQuestionDifficulty {
  if (raw === 'Foundation' || raw === 'Advanced' || raw === 'Specialist / Board Examination') {
    return raw;
  }
  return 'Advanced';
}

function extractGuidelineIds(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((entry) => {
      if (typeof entry === 'string') return entry;
      if (entry && typeof entry === 'object') {
        if ('id' in entry && typeof (entry as { id?: unknown }).id === 'string') {
          return String((entry as { id?: unknown }).id || '');
        }
        if ('guidelineId' in entry) {
          return String((entry as { guidelineId?: unknown }).guidelineId || '');
        }
      }
      return '';
    })
    .filter(Boolean);
}

function sanitizeLinkedMediaIds(rawIds: unknown[]): string[] {
  return Array.from(
    new Set(
      rawIds
        .filter((v): v is string => typeof v === 'string')
        .map((v) => v.trim())
        .filter(
          (v) =>
            v.length > 0 &&
            !/^https?:\/\//i.test(v) &&
            !v.startsWith('/') &&
            !v.includes('://') &&
            !v.includes('token=') &&
            !v.includes('signature=')
        )
    )
  );
}

function sanitizeRevisionHistory(raw: unknown): ReadOnlyAuditRevisionEntry[] {
  if (!Array.isArray(raw)) return [];
  const entries: ReadOnlyAuditRevisionEntry[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const rawNotes = typeof rec.notes === 'string' ? rec.notes : undefined;
    // Strip any incidental email addresses from free-text notes
    const cleanNotes = rawNotes
      ? rawNotes.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted]')
      : undefined;
    entries.push({
      action: String(rec.action || 'edited'),
      fromStatus: String(rec.fromStatus || 'Draft'),
      toStatus: String(rec.toStatus || 'Draft'),
      timestampIso: String(rec.timestampIso || ''),
      ...(cleanNotes ? { notes: cleanNotes } : {}),
    });
  }
  return entries;
}

function getIncompleteIdSet(): Set<string> {
  if (cachedIncompleteIds) return cachedIncompleteIds;
  const queue = getIncompleteQuestionQueue();
  cachedIncompleteIds = new Set(queue.items.map((item) => item.questionId));
  return cachedIncompleteIds;
}

function getValidGuidelineIdSet(): Set<string> {
  if (cachedValidGuidelineIds) return cachedValidGuidelineIds;
  cachedValidGuidelineIds = new Set(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => g.id));
  return cachedValidGuidelineIds;
}

function getQuarantinedMediaAssetSet(): Set<string> {
  if (cachedQuarantinedAssets) return cachedQuarantinedAssets;
  const licenceAudit = auditClinicalMediaLicensing();
  cachedQuarantinedAssets = new Set(
    licenceAudit.entries
      .filter((e) => e.quarantined || e.attributionRisk === 'quarantined_unresolved_rights')
      .map((e) => e.assetId)
  );
  return cachedQuarantinedAssets;
}

function buildBetaQuestionIndex(): BetaProtectedQuestionRecord[] {
  if (cachedQuestions) return cachedQuestions;

  const incompleteIds = getIncompleteIdSet();
  const records: BetaProtectedQuestionRecord[] = [];

  // 1. General Cardiology (2,100)
  for (const q of getAllGeneralCardiologyQuestions()) {
    const isComplete = !incompleteIds.has(q.id);
    const linkedIds = sanitizeLinkedMediaIds(
      Array.isArray(q.mediaItems) ? q.mediaItems.map((m) => m.mediaId) : []
    );
    records.push({
      id: q.id,
      version: typeof q.version === 'number' && q.version >= 1 ? q.version : 1,
      bankKey: 'general',
      bankLabel: BANK_META.general.label,
      learnerSafeCode: q.id.toUpperCase().replace(/^CARDIO_GEN_/, 'GEN-'),
      category: q.category || 'General Cardiology',
      subcategory: q.subcategory || q.category || 'Core Cardiology',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.title || q.subcategory || q.category,
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: q.pathophysiology || '',
      clinicalReasoning: q.clinicalReasoning || '',
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 90,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: linkedIds.length > 0,
      linkedAssetIds: linkedIds,
      scenarioDisclosure:
        'Educational practice vignette. Clinical verification is pending.',
      specialistReviewed: false,
      ...(q.reviewNotes ? { reviewNotes: q.reviewNotes } : {}),
      revisionHistory: sanitizeRevisionHistory(q.approvalHistory),
    });
  }

  // 2. ECG Masterclass (300)
  for (const q of ECG_MASTERCLASS_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) &&
      (q as { draftCompletenessStatus?: string }).draftCompletenessStatus !== 'incomplete_template';
    const linkedAssets = sanitizeLinkedMediaIds([q.opaqueWaveformAssetId, q.linkedEcgCaseId]);
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'ecg',
      bankLabel: BANK_META.ecg.label,
      learnerSafeCode: q.ecgCaseCode || q.id.toUpperCase(),
      category: q.ecgCategory || q.category || 'ECG Masterclass',
      subcategory: q.subcategory || q.ecgCategory || 'ECG Interpretation',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.title || 'ECG Interpretation',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 90,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: linkedAssets.length > 0,
      linkedAssetIds: linkedAssets,
      scenarioDisclosure:
        'ECG Masterclass Educational Practice linked to de-identified waveform teaching dataset.',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 3. Echocardiography Masterclass (200)
  for (const q of ECHO_MASTERCLASS_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    const linkedEchoAssets = sanitizeLinkedMediaIds([
      (q as { linkedEchoCaseId?: unknown }).linkedEchoCaseId,
      (q as { opaqueMediaAssetId?: unknown }).opaqueMediaAssetId,
    ]);
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'echo',
      bankLabel: BANK_META.echo.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.echoCurriculumCategory || q.category || 'Echocardiography',
      subcategory: q.subcategory || q.echoCurriculumCategory || 'Echocardiography',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.title || 'Echocardiography Assessment',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 95,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: Boolean(q.mediaBasedQuestion || linkedEchoAssets.length > 0),
      linkedAssetIds: linkedEchoAssets,
      scenarioDisclosure:
        'Echocardiography Masterclass Educational Practice (awaiting specialist clinical validation).',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 4. Coronary Angiography & PCI (100)
  for (const q of ANGIO_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    const linkedAngioAssets = sanitizeLinkedMediaIds([
      (q as { linkedCaseId?: unknown }).linkedCaseId,
      (q as { linkedAngioCaseId?: unknown }).linkedAngioCaseId,
    ]);
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'angio',
      bankLabel: BANK_META.angio.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.angioCurriculumCategory || q.category || 'Coronary Angiography & PCI',
      subcategory: q.subcategory || q.angioCurriculumCategory || 'Interventional Cardiology',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Angiography & PCI',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferences),
      trialReferenceIds: Array.isArray(q.trialReferenceIds) ? q.trialReferenceIds : [],
      estimatedTimeSec: 95,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: Boolean(q.mediaBasedQuestion || linkedAngioAssets.length > 0),
      linkedAssetIds: linkedAngioAssets,
      scenarioDisclosure:
        q.scenarioDisclosure || 'Coronary Angiography & PCI Educational Practice.',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 5. Cardiac MRI (75)
  for (const q of CMR_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    const linkedCmrAssets = sanitizeLinkedMediaIds([
      (q as { linkedCaseId?: unknown }).linkedCaseId,
      (q as { linkedCmrCaseId?: unknown }).linkedCmrCaseId,
    ]);
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'cmr',
      bankLabel: BANK_META.cmr.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.cmrCurriculumCategory || q.category || 'Cardiac MRI',
      subcategory: q.subcategory || q.cmrCurriculumCategory || 'Cardiac MRI',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Cardiac MRI Assessment',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.clinicalPearl || '',
      examinationPearl: q.clinicalPearl || '',
      commonExaminationTrap: q.examinationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 100,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: Boolean(q.mediaBasedQuestion || linkedCmrAssets.length > 0),
      linkedAssetIds: linkedCmrAssets,
      scenarioDisclosure: q.scenarioDisclosure || 'Cardiac MRI Educational Practice.',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 6. Cardiac CT (75)
  for (const q of CT_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    const linkedCtAssets = sanitizeLinkedMediaIds([
      (q as { linkedCaseId?: unknown }).linkedCaseId,
      (q as { linkedCtCaseId?: unknown }).linkedCtCaseId,
    ]);
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'ct',
      bankLabel: BANK_META.ct.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.ctCurriculumCategory || q.category || 'Cardiac CT',
      subcategory: q.subcategory || q.ctCurriculumCategory || 'Cardiac CT',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Cardiac CT Assessment',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.clinicalPearl || '',
      examinationPearl: q.clinicalPearl || '',
      commonExaminationTrap: q.examinationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 100,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: Boolean(q.mediaBasedQuestion || linkedCtAssets.length > 0),
      linkedAssetIds: linkedCtAssets,
      scenarioDisclosure: q.scenarioDisclosure || 'Cardiac CT Educational Practice.',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 7. Invasive Haemodynamics (50)
  for (const q of HAEMO_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    const linkedHaemoAssets = sanitizeLinkedMediaIds([
      q.schematicScenarioId,
      (q as { linkedCaseId?: unknown }).linkedCaseId,
    ]);
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'haemodynamics',
      bankLabel: BANK_META.haemodynamics.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.haemodynamicsCurriculumCategory || q.category || 'Invasive Haemodynamics',
      subcategory: q.subcategory || q.haemodynamicsCurriculumCategory || 'Haemodynamics',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.clinicalVignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Invasive Haemodynamics',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.managementImplications || '',
      examinationPearl: q.clinicalPearl || '',
      commonExaminationTrap: q.examinationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 105,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: Boolean(q.mediaBasedQuestion || linkedHaemoAssets.length > 0),
      linkedAssetIds: linkedHaemoAssets,
      scenarioDisclosure:
        q.scenarioDisclosure || 'Invasive Haemodynamics Educational Practice.',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 8. Integrated Multimodal Clinical Cases (100)
  for (const q of INTEGRATED_CASES_FULL_BANK) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    const linkedIntegratedAssets = sanitizeLinkedMediaIds(
      Array.isArray(q.linkedMediaRefIds) ? q.linkedMediaRefIds : []
    );
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'integratedCases',
      bankLabel: BANK_META.integratedCases.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.curriculumCategory || 'Integrated Multimodal Clinical Cases',
      subcategory: q.cardiologyTopic || q.curriculumCategory,
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: q.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
      stem: q.stem,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Integrated Multimodal Clinical Case',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.clinicalManagementImplications || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: q.estimatedTimeSec || 120,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: linkedIntegratedAssets.length > 0,
      linkedAssetIds: linkedIntegratedAssets,
      scenarioDisclosure:
        'Integrated Multimodal Clinical Case Educational Practice (awaiting specialist clinical validation).',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  // 9. Guidelines & Landmark Trials (50)
  for (const q of EVIDENCE_PILOT_QUESTIONS) {
    const isComplete =
      !incompleteIds.has(q.id) && q.draftCompletenessStatus !== 'incomplete_template';
    records.push({
      id: q.id,
      version: typeof (q as { version?: unknown }).version === 'number' ? Number((q as { version?: unknown }).version) : 1,
      bankKey: 'evidence',
      bankLabel: BANK_META.evidence.label,
      learnerSafeCode: q.learnerSafeCode || q.id.toUpperCase(),
      category: q.evidenceDomain || q.category || 'Guidelines & Landmark Trials',
      subcategory: q.category || q.evidenceDomain || 'Evidence-Based Cardiology',
      difficulty: normalizeDifficulty(q.difficulty),
      guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
      stem: q.vignette,
      options: normalizeOptions(q.options),
      correctIndex: (q.correctIndex ?? 0) as 0 | 1 | 2 | 3 | 4,
      diagnosticTitle: q.diagnosticTitle || 'Evidence & Guideline Interpretation',
      correctAnswerExplanation: q.correctAnswerExplanation || '',
      incorrectOptionExplanations: normalizeExplanations(q.incorrectOptionExplanations),
      pathophysiology: String((q as { pathophysiology?: unknown }).pathophysiology || ''),
      clinicalReasoning: String((q as { clinicalReasoning?: unknown }).clinicalReasoning || ''),
      clinicalManagementImplications: q.evidenceInterpretation || '',
      examinationPearl: q.examinationPearl || '',
      commonExaminationTrap: q.commonExaminationTrap || '',
      guidelineReferenceIds: extractGuidelineIds(q.guidelineReferenceIds),
      trialReferenceIds: Array.isArray(q.studyReferenceIds) ? q.studyReferenceIds : [],
      estimatedTimeSec: 100,
      workflowStatus: q.workflowStatus || 'Draft',
      published: false,
      examinationEligible: false,
      isCompleteDraft: isComplete,
      hasLinkedMedia: false,
      linkedAssetIds: [],
      scenarioDisclosure:
        'Evidence & Landmark Trials Educational Practice (awaiting specialist clinical validation).',
      specialistReviewed: false,
      revisionHistory: sanitizeRevisionHistory((q as { approvalHistory?: unknown }).approvalHistory),
    });
  }

  cachedQuestions = records;
  cachedById = new Map(records.map((r) => [r.id, r]));
  return records;
}

export interface BetaQuestionEligibilityEvaluation {
  betaAccessEligible: boolean;
  validationTier: ClinicalValidationTier;
  exclusionReason: BetaExclusionReason | null;
}

export function evaluateQuestionBetaEligibility(
  q: BetaProtectedQuestionRecord,
  registry: StoredBetaRegistry
): BetaQuestionEligibilityEvaluation {
  // 1. Incomplete template -> strictly excluded
  if (!q.isCompleteDraft) {
    return {
      betaAccessEligible: false,
      validationTier: 'unreviewed_draft',
      exclusionReason: 'incomplete_template',
    };
  }

  // 2. Withdrawn or Rejected -> strictly excluded
  const statusLower = String(q.workflowStatus || '').toLowerCase();
  if (statusLower === 'withdrawn' || statusLower === 'rejected') {
    return {
      betaAccessEligible: false,
      validationTier: 'unreviewed_draft',
      exclusionReason: 'withdrawn_or_rejected',
    };
  }

  // Complete questions awaiting specialist review can be used for educational
  // practice. A question returned for revision still requires changes.
  if (statusLower === 'returned for revision') {
    return {
      betaAccessEligible: false,
      validationTier: 'unreviewed_draft',
      exclusionReason: 'pending_specialist_review',
    };
  }

  // 3. Clinical safety concern flag -> strictly excluded
  if (registry.safetyFlaggedQuestionIds[q.id]) {
    return {
      betaAccessEligible: false,
      validationTier: 'unreviewed_draft',
      exclusionReason: 'clinical_safety_concern',
    };
  }

  // 4. Unresolved media licence check
  const quarantinedAssets = getQuarantinedMediaAssetSet();
  if (q.linkedAssetIds.some((assetId) => quarantinedAssets.has(assetId))) {
    return {
      betaAccessEligible: false,
      validationTier: 'unreviewed_draft',
      exclusionReason: 'unresolved_media_licence',
    };
  }

  // 5. Structural integrity & placeholder check
  const distinctOptions = new Set(q.options.map((o) => o.trim().toLowerCase()).filter(Boolean));
  const hasValidCorrectIndex =
    Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 4;
  const hasPlaceholder =
    PLACEHOLDER_REGEX.test(q.stem) ||
    PLACEHOLDER_REGEX.test(q.correctAnswerExplanation) ||
    q.options.some((o) => PLACEHOLDER_REGEX.test(o));

  if (
    q.stem.trim().length < 20 ||
    distinctOptions.size < 5 ||
    !hasValidCorrectIndex ||
    q.correctAnswerExplanation.trim().length < 15 ||
    hasPlaceholder
  ) {
    return {
      betaAccessEligible: false,
      validationTier: 'unreviewed_draft',
      exclusionReason: 'structural_integrity_issue',
    };
  }

  // 6. Evidence verification tier classification
  const validGuidelines = getValidGuidelineIdSet();
  const hasVerifiedEvidence =
    q.guidelineReferenceIds.some((gid) => validGuidelines.has(gid)) ||
    q.trialReferenceIds.length > 0;

  let validationTier: ClinicalValidationTier = hasVerifiedEvidence
    ? 'evidence_verified'
    : 'structurally_validated';

  if (q.published) {
    validationTier = 'published';
  } else if (q.specialistReviewed) {
    validationTier = 'specialist_reviewed';
  }

  return {
    betaAccessEligible: true,
    validationTier,
    exclusionReason: null,
  };
}

export function getBetaInventoryEligibilityAudit(): BetaInventoryEligibilityAudit {
  const registry = loadRegistry();
  const allQuestions = buildBetaQuestionIndex();
  const mediaInventory = reconcileClinicalAssetInventories();
  const mediaLicence = auditClinicalMediaLicensing();

  const validationTierTotals: Record<ClinicalValidationTier, number> = {
    unreviewed_draft: 0,
    structurally_validated: 0,
    evidence_verified: 0,
    specialist_reviewed: 0,
    published: 0,
  };

  const exclusionTotals: Record<BetaExclusionReason, number> = {
    incomplete_template: 0,
    pending_specialist_review: 0,
    clinical_safety_concern: 0,
    evidence_integrity_issue: 0,
    withdrawn_or_rejected: 0,
    unresolved_media_licence: 0,
    structural_integrity_issue: 0,
  };

  const bankStats = new Map<UnifiedBankKey, BetaBankEligibilitySummary>();
  for (const key of BANK_ORDER) {
    bankStats.set(key, {
      bankKey: key,
      bankLabel: BANK_META[key].label,
      targetCount: BANK_META[key].targetCount,
      authoredCount: 0,
      completeDraftsCount: 0,
      incompleteTemplatesCount: 0,
      betaAccessEligibleCount: 0,
      excludedCount: 0,
      publishedCount: 0,
      examinationEligibleCount: 0,
      validationTierCounts: {
        unreviewed_draft: 0,
        structurally_validated: 0,
        evidence_verified: 0,
        specialist_reviewed: 0,
        published: 0,
      },
      exclusionReasons: {},
    });
  }

  const seenIds = new Set<string>();
  const seenStems = new Set<string>();
  let exactStemDuplicates = 0;
  let placeholderHits = 0;

  for (const q of allQuestions) {
    seenIds.add(q.id);
    const normalizedStem = q.stem.trim().toLowerCase().replace(/\s+/g, ' ');
    if (seenStems.has(normalizedStem)) {
      exactStemDuplicates += 1;
    } else {
      seenStems.add(normalizedStem);
    }
    if (PLACEHOLDER_REGEX.test(q.stem) || PLACEHOLDER_REGEX.test(q.correctAnswerExplanation)) {
      placeholderHits += 1;
    }

    const row = bankStats.get(q.bankKey)!;
    const evalResult = evaluateQuestionBetaEligibility(q, registry);

    row.authoredCount += 1;
    if (q.isCompleteDraft) row.completeDraftsCount += 1;
    else row.incompleteTemplatesCount += 1;

    if (q.published) row.publishedCount += 1;
    if (q.examinationEligible) row.examinationEligibleCount += 1;

    row.validationTierCounts[evalResult.validationTier] += 1;
    validationTierTotals[evalResult.validationTier] += 1;

    if (evalResult.betaAccessEligible) {
      row.betaAccessEligibleCount += 1;
    } else {
      row.excludedCount += 1;
      if (evalResult.exclusionReason) {
        exclusionTotals[evalResult.exclusionReason] += 1;
        row.exclusionReasons[evalResult.exclusionReason] =
          (row.exclusionReasons[evalResult.exclusionReason] || 0) + 1;
      }
    }
  }

  const banks = BANK_ORDER.map((k) => bankStats.get(k)!);
  const totalCompleteDrafts = banks.reduce((acc, b) => acc + b.completeDraftsCount, 0);
  const totalIncompleteTemplates = banks.reduce((acc, b) => acc + b.incompleteTemplatesCount, 0);
  const totalBetaAccessEligible = banks.reduce((acc, b) => acc + b.betaAccessEligibleCount, 0);
  const totalExcluded = banks.reduce((acc, b) => acc + b.excludedCount, 0);

  return {
    generatedAtIso: new Date().toISOString(),
    totalTarget: 3050,
    totalAuthored: allQuestions.length,
    totalCompleteDrafts,
    totalIncompleteTemplates,
    totalHeldForSpecialistReview: exclusionTotals.pending_specialist_review,
    totalBetaAccessEligible,
    totalExcluded,
    totalPublished: 0,
    totalExaminationEligible: 0,
    scoredLearnerExamsEnabled: false,
    overallProductionReady: false,
    persistenceMode: 'starter_tier_limited_preview',
    betaDraftAccessEnabled: registry.settings.betaDraftAccessEnabled,
    validationTierTotals,
    exclusionTotals,
    banks,
    duplicateCheck: {
      uniqueIds: seenIds.size,
      exactStemDuplicates,
      placeholderHits,
    },
    mediaLicenceCheck: {
      totalAuthenticCases: mediaInventory.totalAuthoritativeCases,
      totalAuthenticAssets: mediaInventory.totalAuthoritativeAssets,
      unresolvedLicenceAssets: mediaLicence.quarantinedCount,
    },
  };
}

/* ============================================================================
 * RBAC RESOLUTION, PERMISSIONS & USER ACCOUNT MANAGEMENT
 * ========================================================================== */

export function computePermissions(
  account: BetaUserAccountRecord,
  settings: BetaSystemSettings
): BetaAuthMeResponse['permissions'] {
  const isPrimaryAdmin =
    account.role === 'PRIMARY_ADMINISTRATOR' || isPrimaryAdminEmail(account.email);
  const isDelegatedAdmin =
    account.role === 'DELEGATED_ADMINISTRATOR' && account.accessStatus === 'active';
  const isAdmin = isPrimaryAdmin || isDelegatedAdmin;
  // Role Separation: Clinical Reviewer status is NEVER inferred from Admin role
  const isClinicalReviewer =
    account.accessStatus === 'active' &&
    (account.clinicalReviewerAppointed === true || account.role === 'CLINICAL_REVIEWER');

  const hasPerm = (perm: DelegatedAdminPermission): boolean =>
    isPrimaryAdmin || (isDelegatedAdmin && account.delegatedPermissions.includes(perm));

  const isActiveUser = account.accessStatus === 'active';
  const canAccessBetaLearning =
    isPrimaryAdmin ||
    isDelegatedAdmin ||
    (isActiveUser &&
      (account.role === 'LEARNER' || account.role === 'CLINICAL_REVIEWER') &&
      settings.betaDraftAccessEnabled);

  return {
    isPrimaryAdmin,
    isAdmin,
    isClinicalReviewer,
    canAccessBetaLearning,
    canManageUsers: isPrimaryAdmin || hasPerm('approve_learners') || hasPerm('suspend_learners'),
    canManageInvitations: isPrimaryAdmin || hasPerm('manage_invitations'),
    canViewAnalytics: isPrimaryAdmin || hasPerm('view_aggregate_analytics'),
    canTriageReports: isPrimaryAdmin || isClinicalReviewer || hasPerm('triage_question_reports'),
    canManageSecuritySettings: isPrimaryAdmin,
    canAccessBackups: isPrimaryAdmin,
  };
}

function getResourceWarnings(registry: StoredBetaRegistry): string[] {
  const warnings: string[] = [];
  const totalUsers = Object.keys(registry.users).length;
  const activeLearners = Object.values(registry.users).filter(
    (u) => u.accessStatus === 'active' && u.role === 'LEARNER'
  ).length;
  const pct = registry.settings.maxBetaLearners > 0
    ? activeLearners / registry.settings.maxBetaLearners
    : 0;

  if (pct >= 0.85) {
    warnings.push(
      `Active beta learners (${activeLearners}/${registry.settings.maxBetaLearners}) are approaching the configured cap.`
    );
  }
  if (betaSessions.size >= Math.floor(MAX_BETA_SESSIONS * 0.8)) {
    warnings.push(
      `Concurrent beta practice sessions (${betaSessions.size}/${MAX_BETA_SESSIONS}) are high.`
    );
  }
  if (totalUsers >= 50) {
    warnings.push(
      'AI Studio Starter Tier free quota reminder: monitor Firestore daily reads/writes (50k reads/day, 20k writes/day) and consider external Firebase Spark + Render migration before scaling beyond beta.'
    );
  }
  return warnings;
}

export function resolveOrRegisterUser(params: {
  uid: string;
  email: string;
  displayName?: string | null;
  photoUrl?: string | null;
}): BetaAuthMeResponse {
  const registry = loadRegistry();
  const nowIso = new Date().toISOString();
  const normEmail = normalizeEmail(params.email);
  const existing = registry.users[params.uid];

  let account: BetaUserAccountRecord;
  let dirty = false;

  if (existing) {
    account = {
      ...existing,
      email: normEmail || existing.email,
      displayName: (params.displayName || '').trim() || existing.displayName || normEmail.split('@')[0],
      photoUrl: params.photoUrl !== undefined ? params.photoUrl : existing.photoUrl,
      lastLoginAtIso: nowIso,
      lastActiveAtIso: nowIso,
    };
    // Immutable Primary Admin guarantee
    if (isPrimaryAdminEmail(account.email)) {
      account.role = 'PRIMARY_ADMINISTRATOR';
      account.accessStatus = 'active';
      account.delegatedPermissions = [...ALL_DELEGATED_PERMISSIONS];
    }
    registry.users[params.uid] = account;
    dirty = true;
  } else {
    const isPrimary = isPrimaryAdminEmail(normEmail);
    const activeLearnerCount = Object.values(registry.users).filter(
      (u) => u.accessStatus === 'active' && u.role === 'LEARNER'
    ).length;

    let initialRole: BetaUserRole = 'PENDING_USER';
    let initialStatus: BetaAccessStatus = 'pending';

    if (isPrimary) {
      initialRole = 'PRIMARY_ADMINISTRATOR';
      initialStatus = 'active';
    } else if (
      registry.settings.registrationMode === 'open_registration' &&
      activeLearnerCount < registry.settings.maxBetaLearners
    ) {
      initialRole = 'LEARNER';
      initialStatus = 'active';
    } else {
      initialRole = 'PENDING_USER';
      initialStatus = 'pending';
    }

    account = {
      uid: params.uid,
      email: normEmail,
      displayName:
        (params.displayName || '').trim() || normEmail.split('@')[0] || 'Cardiology Learner',
      photoUrl: params.photoUrl || null,
      role: initialRole,
      accessStatus: initialStatus,
      delegatedPermissions: isPrimary ? [...ALL_DELEGATED_PERMISSIONS] : [],
      // Clinical Reviewer is NEVER auto-assigned from email or admin status
      clinicalReviewerAppointed: false,
      createdAtIso: nowIso,
      lastLoginAtIso: nowIso,
      lastActiveAtIso: nowIso,
      invitedByEmail: null,
      invitationId: null,
      accessRequestNote: null,
      suspendedReason: null,
      suspendedAtIso: null,
      totalBetaAttempts: 0,
      totalBetaCorrect: 0,
      totalPracticeSessionsCompleted: 0,
    };
    registry.users[params.uid] = account;
    appendAudit(
      registry,
      normEmail,
      'USER_REGISTERED',
      params.uid,
      `Registered as ${initialRole} (${initialStatus}) under mode ${registry.settings.registrationMode}`
    );
    dirty = true;
  }

  if (dirty) {
    saveRegistry(registry);
  }

  const permissions = computePermissions(account, registry.settings);
  const audit = getBetaInventoryEligibilityAudit();
  const byBank = createEmptyBankAttempts();

  if (permissions.canAccessBetaLearning) {
    for (const b of audit.banks) {
      byBank[b.bankKey] = b.betaAccessEligibleCount;
    }
  }

  return {
    authenticated: true,
    account,
    permissions,
    systemSettings: {
      registrationMode: registry.settings.registrationMode,
      betaDraftAccessEnabled: registry.settings.betaDraftAccessEnabled,
      publicGuestAccessEnabled: registry.settings.publicGuestAccessEnabled,
      scoredLearnerExamsEnabled: false,
      overallProductionReady: false,
      persistenceMode: 'starter_tier_limited_preview',
      sharedAppUrl: registry.settings.sharedAppUrl,
    },
    betaNotice: EDUCATIONAL_BETA_NOTICE,
    accessibleCounts: {
      totalBetaEligible: permissions.canAccessBetaLearning ? audit.totalBetaAccessEligible : 0,
      totalPublished: 0,
      byBank,
    },
    resourceWarnings: permissions.isAdmin ? getResourceWarnings(registry) : [],
  };
}

export function getPublicBetaStatus() {
  const registry = loadRegistry();
  const audit = getBetaInventoryEligibilityAudit();
  return {
    registrationMode: registry.settings.registrationMode,
    betaDraftAccessEnabled: registry.settings.betaDraftAccessEnabled,
    publicGuestAccessEnabled: registry.settings.publicGuestAccessEnabled,
    sharedAppUrl: registry.settings.sharedAppUrl,
    scoredLearnerExamsEnabled: false as const,
    overallProductionReady: false as const,
    persistenceMode: 'starter_tier_limited_preview' as const,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
    catalogOverview: {
      totalBanks: 9,
      totalAuthoredQuestions: audit.totalAuthored,
      totalBetaEligibleDrafts: audit.totalBetaAccessEligible,
      totalAuthenticCases: audit.mediaLicenceCheck.totalAuthenticCases,
      totalAuthenticMediaAssets: audit.mediaLicenceCheck.totalAuthenticAssets,
      totalGuidelines: CARDIOLOGY_GUIDELINES_REGISTRY.length,
      banks: audit.banks.map((b) => ({
        bankKey: b.bankKey,
        bankLabel: b.bankLabel,
        targetCount: b.targetCount,
        eligibleBetaCount: b.betaAccessEligibleCount,
      })),
    },
  };
}

export function updateOwnUserProfile(
  uid: string,
  updates: {
    displayName?: string;
    institution?: string;
    trainingLevel?: string;
    examinationTarget?: string;
  }
): BetaUserAccountRecord {
  const registry = loadRegistry();
  const user = registry.users[uid];
  if (!user) {
    throw new SharedBetaHttpError('Authenticated user profile not found.', 404);
  }
  // Strictly allow ONLY safe learner profile fields (NEVER role, accessStatus, delegatedPermissions)
  if (typeof updates.displayName === 'string' && updates.displayName.trim().length >= 2) {
    user.displayName = updates.displayName.trim().slice(0, 80);
  }
  if (typeof updates.institution === 'string') {
    user.institution = updates.institution.trim().slice(0, 120);
  }
  if (typeof updates.trainingLevel === 'string') {
    user.trainingLevel = updates.trainingLevel.trim().slice(0, 80);
  }
  if (typeof updates.examinationTarget === 'string') {
    user.examinationTarget = updates.examinationTarget.trim().slice(0, 80);
  }
  user.lastActiveAtIso = new Date().toISOString();
  registry.users[uid] = user;
  saveRegistry(registry);
  return user;
}

export function submitAccessRequestNote(
  uid: string,
  payload: { note?: string; institution?: string; trainingLevel?: string; examinationTarget?: string }
): BetaUserAccountRecord {
  const registry = loadRegistry();
  const user = registry.users[uid];
  if (!user) {
    throw new SharedBetaHttpError('Authenticated user profile not found.', 404);
  }
  if (user.accessStatus === 'suspended') {
    throw new SharedBetaHttpError('Suspended accounts cannot submit new access requests.', 403);
  }
  if (typeof payload.note === 'string') {
    user.accessRequestNote = payload.note.trim().slice(0, 500);
  }
  if (typeof payload.institution === 'string') {
    user.institution = payload.institution.trim().slice(0, 120);
  }
  if (typeof payload.trainingLevel === 'string') {
    user.trainingLevel = payload.trainingLevel.trim().slice(0, 80);
  }
  if (typeof payload.examinationTarget === 'string') {
    user.examinationTarget = payload.examinationTarget.trim().slice(0, 80);
  }
  if (user.accessStatus === 'rejected') {
    user.accessStatus = 'pending';
    user.role = 'PENDING_USER';
  }
  user.lastActiveAtIso = new Date().toISOString();
  registry.users[uid] = user;
  appendAudit(registry, user.email, 'ACCESS_REQUEST_SUBMITTED', uid, user.accessRequestNote || 'Requested access');
  saveRegistry(registry);
  return user;
}

/* ============================================================================
 * CRYPTOGRAPHIC INVITATION MANAGER (NEVER GRANTS ADMIN PRIVILEGES)
 * ========================================================================== */

function computeInvitationStatus(inv: StoredInvitationRecord): BetaInvitationSummary['status'] {
  if (inv.revoked) return 'revoked';
  if (Date.now() > Date.parse(inv.expiresAtIso)) return 'expired';
  if (inv.usedCount >= inv.maxUses) return 'exhausted';
  return 'active';
}

function toInvitationSummary(
  inv: StoredInvitationRecord,
  oneTimeToken?: string,
  sharedAppUrl?: string
): BetaInvitationSummary {
  const summary: BetaInvitationSummary = {
    id: inv.id,
    label: inv.label,
    restrictedEmail: inv.restrictedEmail,
    createdByEmail: inv.createdByEmail,
    createdAtIso: inv.createdAtIso,
    expiresAtIso: inv.expiresAtIso,
    maxUses: inv.maxUses,
    usedCount: inv.usedCount,
    revoked: inv.revoked,
    revokedAtIso: inv.revokedAtIso,
    revokedByEmail: inv.revokedByEmail,
    status: computeInvitationStatus(inv),
    redemptions: inv.redemptions,
  };
  if (oneTimeToken && sharedAppUrl) {
    summary.rawToken = oneTimeToken;
    summary.shareUrl = `${sharedAppUrl.replace(/\/$/, '')}/?invite=${encodeURIComponent(oneTimeToken)}`;
  }
  return summary;
}

export function createBetaInvitation(
  actorUid: string,
  input: {
    label?: string;
    restrictedEmail?: string | null;
    expiresInHours?: number;
    maxUses?: number;
  }
): BetaInvitationSummary {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canManageInvitations) {
    throw new SharedBetaHttpError('Invitation management requires authorised administrator permission.', 403);
  }

  const activeInvites = registry.invitations.filter((i) => computeInvitationStatus(i) === 'active');
  if (activeInvites.length >= registry.settings.maxActiveInvitations) {
    throw new SharedBetaHttpError(
      `Maximum active invitations limit (${registry.settings.maxActiveInvitations}) reached.`,
      429
    );
  }

  const rawToken = crypto.randomBytes(32).toString('base64url');
  const tokenHash = sha256Hex(rawToken);
  const now = Date.now();
  const hours = Math.min(24 * 90, Math.max(1, Number(input.expiresInHours) || 168));
  const restrictedEmail = input.restrictedEmail ? normalizeEmail(input.restrictedEmail) : null;
  if (restrictedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(restrictedEmail)) {
    throw new SharedBetaHttpError('Restricted email address is invalid.', 400);
  }
  const maxUses = restrictedEmail ? 1 : Math.min(200, Math.max(1, Number(input.maxUses) || 5));

  const record: StoredInvitationRecord = {
    id: `INV-${crypto.randomBytes(5).toString('hex').toUpperCase()}`,
    tokenHash,
    label: (input.label || (restrictedEmail ? `Direct invite for ${restrictedEmail}` : 'Beta Cohort Link'))
      .trim()
      .slice(0, 100),
    restrictedEmail,
    createdByEmail: actor.email,
    createdAtIso: new Date(now).toISOString(),
    expiresAtIso: new Date(now + hours * 3_600_000).toISOString(),
    maxUses,
    usedCount: 0,
    revoked: false,
    revokedAtIso: null,
    revokedByEmail: null,
    redemptions: [],
  };

  registry.invitations.unshift(record);
  appendAudit(
    registry,
    actor.email,
    'INVITATION_CREATED',
    record.id,
    `${record.label} (maxUses=${record.maxUses}, restrictedEmail=${record.restrictedEmail || 'any'})`
  );
  saveRegistry(registry);

  return toInvitationSummary(record, rawToken, registry.settings.sharedAppUrl);
}

export function listBetaInvitations(actorUid: string): BetaInvitationSummary[] {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canManageInvitations && !perms.isAdmin) {
    throw new SharedBetaHttpError('Administrator permission required to view invitations.', 403);
  }
  return registry.invitations.map((inv) => toInvitationSummary(inv));
}

export function revokeBetaInvitation(actorUid: string, invitationId: string): BetaInvitationSummary {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canManageInvitations) {
    throw new SharedBetaHttpError('Invitation revocation requires administrator permission.', 403);
  }
  const inv = registry.invitations.find((i) => i.id === invitationId);
  if (!inv) {
    throw new SharedBetaHttpError('Invitation not found.', 404);
  }
  inv.revoked = true;
  inv.revokedAtIso = new Date().toISOString();
  inv.revokedByEmail = actor.email;
  appendAudit(registry, actor.email, 'INVITATION_REVOKED', inv.id, inv.label);
  saveRegistry(registry);
  return toInvitationSummary(inv);
}

export function redeemBetaInvitation(uid: string, rawToken: string): BetaAuthMeResponse {
  enforceInviteRedemptionRateLimit(uid);
  const cleanToken = String(rawToken || '').trim();
  if (cleanToken.length < 16 || cleanToken.length > 128) {
    throw new SharedBetaHttpError('Invalid invitation token format.', 400);
  }

  const registry = loadRegistry();
  const user = registry.users[uid];
  if (!user) {
    throw new SharedBetaHttpError('Please sign in with Google before redeeming an invitation.', 401);
  }
  if (user.accessStatus === 'suspended') {
    throw new SharedBetaHttpError('This account has been suspended and cannot redeem invitations.', 403);
  }

  const tokenHash = sha256Hex(cleanToken);
  const inv = registry.invitations.find((candidate) => {
    const a = Buffer.from(candidate.tokenHash, 'hex');
    const b = Buffer.from(tokenHash, 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });

  if (!inv) {
    throw new SharedBetaHttpError('Invitation token is invalid or unrecognized.', 404);
  }
  const status = computeInvitationStatus(inv);
  if (status === 'revoked') {
    throw new SharedBetaHttpError('This invitation link has been revoked by an administrator.', 410);
  }
  if (status === 'expired') {
    throw new SharedBetaHttpError('This invitation link has expired.', 410);
  }
  if (status === 'exhausted') {
    throw new SharedBetaHttpError('This invitation link has reached its maximum usage limit.', 410);
  }
  if (inv.restrictedEmail && normalizeEmail(inv.restrictedEmail) !== normalizeEmail(user.email)) {
    throw new SharedBetaHttpError(
      'This invitation is restricted to a different invited email address.',
      403
    );
  }

  const alreadyRedeemedByUser = inv.redemptions.some((r) => r.uid === uid);
  if (!alreadyRedeemedByUser) {
    const activeLearners = Object.values(registry.users).filter(
      (u) => u.accessStatus === 'active' && u.role === 'LEARNER'
    ).length;
    if (user.role !== 'LEARNER' && !isPrimaryAdminEmail(user.email) && activeLearners >= registry.settings.maxBetaLearners) {
      throw new SharedBetaHttpError(
        'The signed-in learner capacity limit has been reached. Please contact the administrator.',
        429
      );
    }

    const nowIso = new Date().toISOString();
    inv.usedCount += 1;
    inv.redemptions.push({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      redeemedAtIso: nowIso,
    });

    // Invitations NEVER grant administrator or clinical reviewer privileges
    if (!isPrimaryAdminEmail(user.email) && user.role !== 'DELEGATED_ADMINISTRATOR' && user.role !== 'CLINICAL_REVIEWER') {
      user.role = 'LEARNER';
    }
    user.accessStatus = 'active';
    user.invitedByEmail = inv.createdByEmail;
    user.invitationId = inv.id;
    user.lastActiveAtIso = nowIso;
    registry.users[uid] = user;

    appendAudit(
      registry,
      user.email,
      'INVITATION_REDEEMED',
      inv.id,
      `Activated LEARNER access via ${inv.id}`
    );
    saveRegistry(registry);
  }

  return resolveOrRegisterUser({
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoUrl: user.photoUrl,
  });
}

/* ============================================================================
 * ADMIN USER MANAGEMENT & SETTINGS CONTROLS
 * ========================================================================== */

export function listBetaUsersForAdmin(
  actorUid: string,
  filters?: { query?: string; role?: string; status?: string }
): BetaUserAccountRecord[] {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canManageUsers && !perms.isAdmin) {
    throw new SharedBetaHttpError('Administrator permission required to view user directory.', 403);
  }

  let users = Object.values(registry.users);
  if (filters?.role && filters.role !== 'ALL') {
    users = users.filter((u) => u.role === filters.role);
  }
  if (filters?.status && filters.status !== 'ALL') {
    users = users.filter((u) => u.accessStatus === filters.status);
  }
  if (filters?.query && filters.query.trim()) {
    const q = filters.query.trim().toLowerCase();
    users = users.filter(
      (u) =>
        u.email.toLowerCase().includes(q) ||
        u.displayName.toLowerCase().includes(q) ||
        (u.institution || '').toLowerCase().includes(q)
    );
  }

  return users.sort((a, b) => b.lastLoginAtIso.localeCompare(a.lastLoginAtIso));
}

export type AdminUserActionPayload =
  | { action: 'approve' }
  | { action: 'reject'; reason?: string }
  | { action: 'suspend'; reason?: string }
  | { action: 'restore' }
  | {
      action: 'set_role';
      role: Exclude<BetaUserRole, 'PRIMARY_ADMINISTRATOR'>;
      delegatedPermissions?: DelegatedAdminPermission[];
    }
  | { action: 'set_clinical_reviewer'; appointed: boolean }
  | { action: 'revoke_delegated_admin' };

export function performAdminUserAction(
  actorUid: string,
  targetUid: string,
  payload: AdminUserActionPayload
): BetaUserAccountRecord {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  const target = registry.users[targetUid];
  if (!target) throw new SharedBetaHttpError('Target user not found.', 404);

  // Immutable Primary Administrator protection
  if (isPrimaryAdminEmail(target.email) && payload.action !== 'set_clinical_reviewer') {
    throw new SharedBetaHttpError(
      'Primary Administrator account (bangled1995@gmail.com) cannot be demoted, rejected, or suspended.',
      403
    );
  }

  const nowIso = new Date().toISOString();

  switch (payload.action) {
    case 'approve': {
      if (!perms.isPrimaryAdmin && !actor.delegatedPermissions.includes('approve_learners')) {
        throw new SharedBetaHttpError('Permission approve_learners required.', 403);
      }
      if (target.role === 'PENDING_USER' || target.role === 'SUSPENDED_USER') {
        target.role = 'LEARNER';
      }
      target.accessStatus = 'active';
      target.suspendedReason = null;
      target.suspendedAtIso = null;
      appendAudit(registry, actor.email, 'USER_APPROVED', target.email, 'Approved for beta learning');
      break;
    }
    case 'reject': {
      if (!perms.isPrimaryAdmin && !actor.delegatedPermissions.includes('approve_learners')) {
        throw new SharedBetaHttpError('Permission approve_learners required.', 403);
      }
      target.role = 'PENDING_USER';
      target.accessStatus = 'rejected';
      target.suspendedReason = (payload.reason || 'Access request declined').slice(0, 240);
      appendAudit(registry, actor.email, 'USER_REJECTED', target.email, target.suspendedReason);
      break;
    }
    case 'suspend': {
      if (!perms.isPrimaryAdmin && !actor.delegatedPermissions.includes('suspend_learners')) {
        throw new SharedBetaHttpError('Permission suspend_learners required.', 403);
      }
      if (target.role === 'DELEGATED_ADMINISTRATOR' && !perms.isPrimaryAdmin) {
        throw new SharedBetaHttpError('Only the Primary Administrator can suspend a Delegated Administrator.', 403);
      }
      // Preserves all historical progress counters & user profile
      target.role = 'SUSPENDED_USER';
      target.accessStatus = 'suspended';
      target.delegatedPermissions = [];
      target.suspendedReason = (payload.reason || 'Account access suspended by administrator').slice(0, 240);
      target.suspendedAtIso = nowIso;
      appendAudit(registry, actor.email, 'USER_SUSPENDED', target.email, target.suspendedReason);
      break;
    }
    case 'restore': {
      if (!perms.isPrimaryAdmin && !actor.delegatedPermissions.includes('suspend_learners')) {
        throw new SharedBetaHttpError('Permission suspend_learners required.', 403);
      }
      target.role = target.clinicalReviewerAppointed ? 'CLINICAL_REVIEWER' : 'LEARNER';
      target.accessStatus = 'active';
      target.suspendedReason = null;
      target.suspendedAtIso = null;
      appendAudit(registry, actor.email, 'USER_RESTORED', target.email, 'Access restored with learning history preserved');
      break;
    }
    case 'set_role': {
      if (!perms.isPrimaryAdmin) {
        throw new SharedBetaHttpError('Only the Primary Administrator can change user roles or delegate admin permissions.', 403);
      }
      if ((payload.role as string) === 'PRIMARY_ADMINISTRATOR') {
        throw new SharedBetaHttpError('Primary Administrator role cannot be assigned to another account.', 403);
      }
      target.role = payload.role;
      if (payload.role === 'DELEGATED_ADMINISTRATOR') {
        const defaultPerms: DelegatedAdminPermission[] = [
          'manage_invitations',
          'approve_learners',
          'triage_question_reports',
        ];
        const requested: DelegatedAdminPermission[] = Array.isArray(payload.delegatedPermissions)
          ? payload.delegatedPermissions.filter((p): p is DelegatedAdminPermission =>
              ALL_DELEGATED_PERMISSIONS.includes(p)
            )
          : defaultPerms;
        target.delegatedPermissions = requested.length > 0 ? requested : ['manage_invitations'];
        target.accessStatus = 'active';
      } else if (payload.role === 'CLINICAL_REVIEWER') {
        target.delegatedPermissions = [];
        target.clinicalReviewerAppointed = true;
        target.accessStatus = 'active';
      } else if (payload.role === 'LEARNER') {
        target.delegatedPermissions = [];
        target.accessStatus = 'active';
      } else if (payload.role === 'PENDING_USER') {
        target.delegatedPermissions = [];
        target.accessStatus = 'pending';
      } else if (payload.role === 'SUSPENDED_USER') {
        target.delegatedPermissions = [];
        target.accessStatus = 'suspended';
        target.suspendedAtIso = nowIso;
      }
      appendAudit(
        registry,
        actor.email,
        'USER_ROLE_UPDATED',
        target.email,
        `Role set to ${target.role} (perms=${target.delegatedPermissions.join(',') || 'none'})`
      );
      break;
    }
    case 'set_clinical_reviewer': {
      if (!perms.isPrimaryAdmin) {
        throw new SharedBetaHttpError('Only the Primary Administrator can appoint or revoke Clinical Reviewer authority.', 403);
      }
      target.clinicalReviewerAppointed = Boolean(payload.appointed);
      if (target.clinicalReviewerAppointed && target.role === 'LEARNER') {
        target.role = 'CLINICAL_REVIEWER';
      } else if (!target.clinicalReviewerAppointed && target.role === 'CLINICAL_REVIEWER') {
        target.role = 'LEARNER';
      }
      appendAudit(
        registry,
        actor.email,
        'CLINICAL_REVIEWER_UPDATED',
        target.email,
        `clinicalReviewerAppointed=${target.clinicalReviewerAppointed}`
      );
      break;
    }
    case 'revoke_delegated_admin': {
      if (!perms.isPrimaryAdmin) {
        throw new SharedBetaHttpError('Only the Primary Administrator can revoke delegated administrator privileges.', 403);
      }
      target.delegatedPermissions = [];
      if (target.role === 'DELEGATED_ADMINISTRATOR') {
        target.role = target.clinicalReviewerAppointed ? 'CLINICAL_REVIEWER' : 'LEARNER';
      }
      appendAudit(registry, actor.email, 'DELEGATED_ADMIN_REVOKED', target.email, 'Delegated admin privileges revoked');
      break;
    }
  }

  registry.users[targetUid] = target;
  saveRegistry(registry);
  return { ...target, delegatedPermissions: [...target.delegatedPermissions] };
}

export function getBetaSystemSettingsForAdmin(actorUid: string): BetaSystemSettings {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.isAdmin) {
    throw new SharedBetaHttpError('Administrator access required.', 403);
  }
  return registry.settings;
}

export function updateBetaSystemSettings(
  actorUid: string,
  updates: Partial<{
    registrationMode: BetaRegistrationMode;
    betaDraftAccessEnabled: boolean;
    publicGuestAccessEnabled: boolean;
    maxBetaLearners: number;
    maxActiveInvitations: number;
  }>
): BetaSystemSettings {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.isPrimaryAdmin) {
    throw new SharedBetaHttpError(
      'Only the Primary Administrator can modify registration mode, beta draft release, or capacity limits.',
      403
    );
  }

  if (
    updates.registrationMode === 'invitation_only' ||
    updates.registrationMode === 'admin_approval' ||
    updates.registrationMode === 'open_registration'
  ) {
    registry.settings.registrationMode = updates.registrationMode;
  }

  if (typeof updates.betaDraftAccessEnabled === 'boolean') {
    registry.settings.betaDraftAccessEnabled = updates.betaDraftAccessEnabled;
  }

  if (typeof updates.publicGuestAccessEnabled === 'boolean') {
    registry.settings.publicGuestAccessEnabled = updates.publicGuestAccessEnabled;
    if (updates.publicGuestAccessEnabled) {
      registry.settings.publicGuestDraftAccessActivatedAtIso = new Date().toISOString();
      registry.settings.publicGuestDraftAccessActivatedBy = actor.email;
    }
  }

  if (typeof updates.maxBetaLearners === 'number' && Number.isFinite(updates.maxBetaLearners)) {
    registry.settings.maxBetaLearners = Math.min(1000, Math.max(5, Math.round(updates.maxBetaLearners)));
  }

  if (
    typeof updates.maxActiveInvitations === 'number' &&
    Number.isFinite(updates.maxActiveInvitations)
  ) {
    registry.settings.maxActiveInvitations = Math.min(
      1000,
      Math.max(10, Math.round(updates.maxActiveInvitations))
    );
  }

  registry.settings.updatedAtIso = new Date().toISOString();
  registry.settings.updatedByEmail = actor.email;

  appendAudit(
    registry,
    actor.email,
    'BETA_SETTINGS_UPDATED',
    'system',
    `mode=${registry.settings.registrationMode}, betaDraftAccessEnabled=${registry.settings.betaDraftAccessEnabled}, publicGuestAccessEnabled=${registry.settings.publicGuestAccessEnabled}, maxLearners=${registry.settings.maxBetaLearners}`
  );
  saveRegistry(registry);
  return { ...registry.settings };
}

export function setQuestionClinicalSafetyFlag(
  actorUid: string,
  questionId: string,
  flagged: boolean,
  reason: string
): { questionId: string; flagged: boolean; reason: string } {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.isPrimaryAdmin && !perms.isClinicalReviewer) {
    throw new SharedBetaHttpError(
      'Only Primary Administrators or appointed Clinical Reviewers can set clinical safety flags.',
      403
    );
  }

  buildBetaQuestionIndex();
  if (!cachedById?.has(questionId)) {
    throw new SharedBetaHttpError('Question ID not found.', 404);
  }

  const cleanReason = String(reason || 'Flagged for clinical safety review').trim().slice(0, 240);
  if (flagged) {
    registry.safetyFlaggedQuestionIds[questionId] = {
      reason: cleanReason,
      flaggedByEmail: actor.email,
      flaggedAtIso: new Date().toISOString(),
    };
  } else {
    delete registry.safetyFlaggedQuestionIds[questionId];
  }
  appendAudit(
    registry,
    actor.email,
    flagged ? 'QUESTION_SAFETY_FLAGGED' : 'QUESTION_SAFETY_CLEARED',
    questionId,
    cleanReason
  );
  saveRegistry(registry);
  return { questionId, flagged, reason: cleanReason };
}

/* ============================================================================
 * AUTHORISED BETA PRACTICE SESSION ENGINE (SEPARATE FROM PRODUCTION EXAM API)
 * ========================================================================== */

interface BetaActiveSession {
  sessionId: string;
  ownerUid: string;
  ownerEmail: string;
  isAdminPreview: boolean;
  preset: UnifiedExamPreset;
  title: string;
  mode: UnifiedExamMode;
  questionIds: string[];
  selectedBanks: UnifiedBankKey[];
  difficultyFilter: string;
  guidelineFilter: string;
  challengeKey: string | null;
  isRevisionMode: boolean;
  startedAtIso: string;
  deadlineIso: string | null;
  completed: boolean;
  completedAtIso: string | null;
  flaggedIds: Set<string>;
  answers: Record<
    string,
    {
      selectedIndex: number;
      isCorrect: boolean;
      confidence?: 'low' | 'moderate' | 'high';
      answeredAtIso: string;
    }
  >;
}

const betaSessions = new Map<string, BetaActiveSession>();

function hashSeed(seed: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seedNum: number): () => number {
  let a = seedNum >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], seed: string): T[] {
  const arr = [...items];
  const rand = mulberry32(hashSeed(seed));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const QUESTION_CLINICAL_MEDIA: Record<string, NonNullable<UnifiedSanitizedQuestion['clinicalMedia']>> = {
  cardio_ecg_q_019_b: [{ kind: 'image', src: '/clinical-examples/ptbxl-00138-v5.png', label: 'Lead V5 · 0.50–1.70 s · PTB-XL 00138, Wagner et al. · CC BY 4.0' }],
  cardio_echo_q_003: [
    { kind: 'video', src: '/clinical-examples/echo-a4c-3d.mp4', label: 'Resting apical plane · Pratali et al. · CC BY 2.0' },
  ],
  cardio_echo_q_013: [
    { kind: 'video', src: '/clinical-examples/echo-septal-hypertrophy.mp4', label: 'Parasternal long axis · Hanneman et al. · CC BY 3.0' },
  ],
  cardio_echo_q_017: [
    { kind: 'video', src: '/clinical-examples/echo-sam.mp4', label: 'Parasternal long axis · Ksheka · CC BY-SA 3.0' },
  ],
  cardio_echo_q_019: [
    { kind: 'video', src: '/clinical-examples/echo-stress-apical.mp4', label: 'Exercise apical Doppler recording · Cotrim et al. · CC BY 2.0' },
    { kind: 'image', src: '/clinical-examples/echo-stress-cw.png', label: 'Companion CW tracing, Figure 3 · Cotrim et al. · CC BY 2.0' },
  ],
  cardio_echo_q_027: [
    { kind: 'video', src: '/clinical-examples/echo-aortic-bioprosthesis.mp4', label: 'Parasternal long axis · Minardi et al. · CC BY 2.0' },
  ],
  cardio_echo_q_037: [
    { kind: 'video', src: '/clinical-examples/echo-hernia-plax.mp4', label: 'Parasternal long axis · Dencker and Missios · CC BY 2.0' },
    { kind: 'video', src: '/clinical-examples/echo-hernia-a4c.mp4', label: 'Apical four chamber · Dencker and Missios · CC BY 2.0' },
  ],
  cardio_cmr_q_007: [{ kind: 'image', src: '/clinical-examples/cmr-amyloid-lge.png', label: 'LGE at upper left · Treibel et al. · CC BY 4.0' }],
  cardio_cmr_q_008: [{ kind: 'video', src: '/clinical-examples/cmr-pericardial-cine.mp4', label: 'Free-breathing short-axis cine · Bogaert and Francone · CC BY 2.0' }],
  ct_pilot_q_009: [{ kind: 'image', src: '/clinical-examples/ct-pericardial-calcification.png', label: 'Preoperative axial CT at left · Ünal et al., Figure 11 · CC BY 4.0' }],
  ct_pilot_q_010: [{ kind: 'image', src: '/clinical-examples/ct-laa-occluder.jpg', label: 'Axial and coronal CT · Hellerhoff · CC BY-SA 4.0' }],
  cardio_echo_q_029: [
    { kind: 'video', src: '/clinical-examples/echo-15.mp4', label: 'Parasternal long-axis cine · Nikolic et al.' },
  ],
  cardio_ecg_q_011_b: [
    { kind: 'image', src: '/clinical-examples/ptbxl-00959-lead-ii.png', label: 'Lead II, 10 seconds · PTB-XL 00959, Wagner et al. · CC BY 4.0' },
  ],
  cardio_echo_q_011: [
    { kind: 'video', src: '/clinical-examples/echo-kim-mr.mp4', label: 'Apical colour Doppler · Kim, Lee and Seo · Supplementary video 1 · CC BY 3.0' },
  ],
  cardio_echo_q_023: [
    { kind: 'video', src: '/clinical-examples/echo-jaarsma-cmr.mp4', label: 'Short-axis echo and CMR · Jaarsma et al. · Additional file 1 · CC BY 2.0' },
  ],
  cardio_ecg_q_006_b: [
    { kind: 'image', src: '/clinical-examples/ptbxl-01033-lead-ii.png', label: 'Lead II, 10 seconds · PTB-XL 01033, Wagner et al. · CC BY 4.0' },
  ],
  cardio_echo_q_007: [
    { kind: 'video', src: '/clinical-examples/echo-04.mp4', label: 'Control RV strain cine · Schattke et al.' },
  ],
  cardio_ecg_q_010_b: [
    { kind: 'image', src: '/clinical-examples/ptbxl-00102-lead-ii.png', label: 'Lead II, 10 seconds · PTB-XL 00102, Wagner et al. · CC BY 4.0' },
  ],
  cardio_echo_q_035: [
    { kind: 'video', src: '/clinical-examples/echo-04.mp4', label: 'Control RV strain cine · Schattke et al.' },
    { kind: 'video', src: '/clinical-examples/echo-18.mp4', label: 'Systemic sclerosis RV strain cine · Schattke et al.' },
  ],
  cardio_ecg_q_005_b: [
    { kind: 'image', src: '/clinical-examples/ptbxl-00020-lead-ii.png', label: 'Lead II, 10 seconds · PTB-XL 00020, Wagner et al. · CC BY 4.0' },
  ],
  cardio_echo_q_005: [
    { kind: 'video', src: '/clinical-examples/echo-03.mp4', label: 'Septal colour tissue Doppler cine · Knebel et al.' },
  ],
  cardio_ecg_q_007_b: [
    { kind: 'image', src: '/clinical-examples/ptbxl-01919-lead-ii.png', label: 'Lead II, 10 seconds · PTB-XL 01919, Wagner et al. · CC BY 4.0' },
  ],
  cardio_echo_q_015: [
    { kind: 'video', src: '/clinical-examples/echo-08.mp4', label: 'Apical echocardiography cine · Efthimiadis et al.' },
  ],
  cardio_ecg_q_003_b: [
    { kind: 'image', src: '/clinical-examples/ptbxl-04117-lead-ii.png', label: 'Lead II, 10 seconds · PTB-XL 04117, Wagner et al. · CC BY 4.0' },
  ],
  cardio_echo_q_025: [
    { kind: 'video', src: '/clinical-examples/echo-13.mp4', label: 'Apical four-chamber colour Doppler · Aggeli et al.' },
  ],
  cardio_echo_q_021: [
    { kind: 'video', src: '/clinical-examples/echo-11.mp4', label: 'Follow-up apical four-chamber cine · Rosendahl et al.' },
  ],
  cardio_echo_q_031: [
    { kind: 'video', src: '/clinical-examples/echo-16.mp4', label: 'Apical four-chamber cine · Seif et al.' },
  ],
  cardio_echo_q_009: [
    { kind: 'video', src: '/clinical-examples/echo-05.mp4', label: 'Admission echocardiogram · Mine et al.' },
  ],
  cardio_echo_q_033: [
    { kind: 'video', src: '/clinical-examples/echo-01.mp4', label: 'Resting short-axis cine · Cotrim et al.' },
    { kind: 'video', src: '/clinical-examples/echo-17.mp4', label: 'Peak-exercise short-axis cine · Cotrim et al.' },
  ],
  cardio_echo_q_001: [
    { kind: 'video', src: '/clinical-examples/echo-01.mp4', label: 'Resting short-axis cine · Cotrim et al.' },
  ],
  cardio_angio_q_009: [
    { kind: 'video', src: '/clinical-examples/angio-09.mp4', label: 'Selective coronary cine · Separham and Aliakbarzadeh' },
  ],
  cardio_angio_q_010: [
    { kind: 'video', src: '/clinical-examples/angio-05a.mp4', label: 'First coronary projection · Kuno et al.' },
    { kind: 'video', src: '/clinical-examples/angio-05b.mp4', label: 'Second coronary projection · Kuno et al.' },
  ],
  'ECG-EXP-048': [
    { kind: 'image', src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Fibrillation-coarse-flutter-waves-1024x497.jpg', label: '12-lead ECG A · Life in the Fast Lane' },
    { kind: 'image', src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Flutter-with-2-1-Block-1--1024x522.jpg', label: '12-lead ECG B · Life in the Fast Lane' },
  ],
  'ECG-EXP-049': [{
    kind: 'image', src: 'https://litfl.com/wp-content/uploads/2018/08/ECG-Atrial-Flutter-with-2-1-Block-1--1024x522.jpg', label: '12-lead ECG · Life in the Fast Lane',
  }],
  cardio_echo_q_010: [{
    kind: 'video', src: '/clinical-examples/echo-05.mp4', label: 'Admission echocardiogram',
  }],
  cardio_echo_q_032: [{
    kind: 'video', src: '/clinical-examples/echo-16.mp4', label: 'Illustrative apical four-chamber echocardiogram',
  }],
  cardio_echo_q_034: [
    { kind: 'video', src: '/clinical-examples/echo-01.mp4', label: 'Resting short-axis view' },
    { kind: 'video', src: '/clinical-examples/echo-17.mp4', label: 'Peak-exercise short-axis view' },
  ],
  cardio_echo_exp_002: [{
    kind: 'video', src: '/clinical-examples/echo-02.mp4', label: 'Apical four-chamber comparison loop',
  }],
  cardio_echo_exp_020: [{
    kind: 'video', src: '/clinical-examples/echo-11.mp4', label: 'Apical four-chamber comparison loop',
  }],
  cardio_echo_q_002: [{
    kind: 'video', src: '/clinical-examples/echo-01.mp4', label: 'Resting short-axis view',
  }],
  cardio_echo_exp_003: [{
    kind: 'video', src: '/clinical-examples/echo-01.mp4', label: 'Short-axis comparison loop',
  }],
  cardio_angio_q_006: [{
    kind: 'video', src: '/clinical-examples/angio-01.mp4', label: 'Single-vessel diagnostic cine',
  }],
  cardio_angio_q_007: [{
    kind: 'video', src: '/clinical-examples/angio-04.mp4', label: 'Left coronary diagnostic cine',
  }],
};

function sanitizeBetaQuestion(q: BetaProtectedQuestionRecord): UnifiedSanitizedQuestion {
  const clinicalMedia = QUESTION_CLINICAL_MEDIA[q.id];
  const requiresUnavailableMedia = !clinicalMedia &&
    /\b(?:review|inspect|view|examine|watch|refer to|look at)\b[^.!?]{0,100}\b(?:linked|attached|shown|provided|accompanying|loop|cine|image|clip|angiogram|recording|tracing|waveform)\b/i.test(q.stem);
  return {
    id: q.id,
    bankKey: q.bankKey,
    bankLabel: q.bankLabel,
    learnerSafeCode: q.learnerSafeCode,
    category: q.category,
    subcategory: q.subcategory,
    difficulty: q.difficulty,
    guidelineFramework: q.guidelineFramework,
    stem: q.stem,
    options: q.options,
    estimatedTimeSec: q.estimatedTimeSec,
    workflowStatus: q.workflowStatus,
    published: false,
    isDraftPreview: true,
    hasLinkedMedia: Boolean(clinicalMedia?.length) || q.hasLinkedMedia,
    ...(clinicalMedia ? { clinicalMedia } : {}),
    ...(requiresUnavailableMedia ? { requiresUnavailableMedia: true } : {}),
    scenarioDisclosure: q.scenarioDisclosure,
  };
}

function buildBetaFeedback(
  q: BetaProtectedQuestionRecord,
  selectedIndex: number
): UnifiedQuestionGradingFeedback {
  const isCorrect = selectedIndex === q.correctIndex;
  const adaptiveHint: 'step_up' | 'maintain' | 'reinforce' = isCorrect
    ? q.difficulty === 'Specialist / Board Examination'
      ? 'maintain'
      : 'step_up'
    : 'reinforce';
  return {
    questionId: q.id,
    bankKey: q.bankKey,
    learnerSafeCode: q.learnerSafeCode,
    selectedIndex,
    correctIndex: q.correctIndex,
    isCorrect,
    diagnosticTitle: q.diagnosticTitle,
    correctAnswerExplanation: q.correctAnswerExplanation,
    incorrectOptionExplanations: q.incorrectOptionExplanations,
    clinicalManagementImplications: q.clinicalManagementImplications,
    examinationPearl: q.examinationPearl,
    commonExaminationTrap: q.commonExaminationTrap,
    guidelineReferenceIds: q.guidelineReferenceIds,
    trialReferenceIds: q.trialReferenceIds,
    adaptiveHint,
  };
}

function assertAuthorizedBetaLearner(uid: string): {
  registry: StoredBetaRegistry;
  user: BetaUserAccountRecord;
  permissions: BetaAuthMeResponse['permissions'];
} {
  const registry = loadRegistry();
  const user = registry.users[uid];
  if (!user) {
    throw new SharedBetaHttpError('Authentication required.', 401);
  }
  if (user.accessStatus === 'suspended') {
    throw new SharedBetaHttpError('Your account access is currently suspended.', 403);
  }
  if (user.accessStatus === 'pending' || user.accessStatus === 'rejected') {
    throw new SharedBetaHttpError(
      'Your account is awaiting beta invitation redemption or administrator approval.',
      403
    );
  }
  const permissions = computePermissions(user, registry.settings);
  if (!permissions.canAccessBetaLearning) {
    throw new SharedBetaHttpError(
      'Signed-in practice access is currently paused by the administrator.',
      403
    );
  }
  return { registry, user, permissions };
}

export function listSanitizedBetaQuestions(
  uid: string,
  options: {
    bankKey?: UnifiedBankKey;
    category?: string;
    difficulty?: string;
    page?: number;
    limit?: number;
  }
): {
  items: UnifiedSanitizedQuestion[];
  total: number;
  page: number;
  limit: number;
  betaNotice: string;
} {
  const { registry } = assertAuthorizedBetaLearner(uid);
  const all = buildBetaQuestionIndex();
  let eligible = all.filter((q) => evaluateQuestionBetaEligibility(q, registry).betaAccessEligible);

  if (options.bankKey) {
    eligible = eligible.filter((q) => q.bankKey === options.bankKey);
  }
  if (options.category && options.category !== 'ALL') {
    const catLower = options.category.toLowerCase();
    eligible = eligible.filter(
      (q) =>
        q.category.toLowerCase().includes(catLower) ||
        q.subcategory.toLowerCase().includes(catLower)
    );
  }
  if (options.difficulty && options.difficulty !== 'ALL') {
    eligible = eligible.filter((q) => q.difficulty === options.difficulty);
  }

  // Strictly bounded pagination to prevent bulk harvesting
  const limit = Math.min(25, Math.max(1, Number(options.limit) || 15));
  const page = Math.max(1, Number(options.page) || 1);
  const start = (page - 1) * limit;

  return {
    items: eligible.slice(start, start + limit).map(sanitizeBetaQuestion),
    total: eligible.length,
    page,
    limit,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
  };
}

interface ResolvedPracticePoolResult {
  isPreset: boolean;
  preset: UnifiedExamPreset;
  presetMeta: (typeof UNIFIED_EXAM_PRESETS)[number];
  selectedBanks: UnifiedBankKey[];
  pool: BetaProtectedQuestionRecord[];
  requestedCount: number;
  effectiveCount: number;
  mode: UnifiedExamMode;
  durationMinutes: number | null;
  diffFilter: string;
  glFilter: string;
  deckFilter: 'all' | 'incorrect' | 'unanswered' | 'bookmarked';
  preview: PracticeSessionPoolPreview;
}

function resolvePracticePoolAndSettings(
  eligibleAll: BetaProtectedQuestionRecord[],
  input: BetaPracticeSessionCreateInput
): ResolvedPracticePoolResult {
  const preset: UnifiedExamPreset = input.preset || 'custom';
  const isPreset = preset !== 'custom';
  const presetMeta =
    UNIFIED_EXAM_PRESETS.find((p) => p.id === preset) || UNIFIED_EXAM_PRESETS[3];

  // Presets ALWAYS use their own defined bank pool, mode, question count, and timer —
  // never inheriting custom deck/topic/difficulty/bank filters from the custom builder.
  const selectedBanks: UnifiedBankKey[] = isPreset
    ? [...presetMeta.recommendedBanks]
    : Array.isArray(input.banks) && input.banks.length > 0
      ? input.banks.filter((b): b is UnifiedBankKey => BANK_ORDER.includes(b))
      : [...BANK_ORDER];

  if (selectedBanks.length === 0) {
    throw new SharedBetaHttpError('At least one valid question bank must be selected.', 400);
  }

  let pool = eligibleAll.filter((q) => selectedBanks.includes(q.bankKey));
  let diffFilter = 'ALL';
  let glFilter = 'ALL';
  let deckFilter: 'all' | 'incorrect' | 'unanswered' | 'bookmarked' = 'all';
  const activeCustomFilterNotes: string[] = [];

  if (!isPreset) {
    if (Array.isArray(input.topics) && input.topics.length > 0) {
      const topicNeedles = input.topics
        .slice(0, 20)
        .map((t) => String(t).trim().slice(0, 80).toLowerCase())
        .filter(Boolean);
      if (topicNeedles.length > 0) {
        pool = pool.filter((q) =>
          topicNeedles.some(
            (needle) =>
              q.category.toLowerCase().includes(needle) ||
              q.subcategory.toLowerCase().includes(needle)
          )
        );
        activeCustomFilterNotes.push(`Topic: ${input.topics[0]}`);
      }
    }

    diffFilter = input.difficulty || 'ALL';
    if (diffFilter !== 'ALL') {
      pool = pool.filter((q) => q.difficulty === diffFilter);
      activeCustomFilterNotes.push(`Difficulty: ${diffFilter}`);
    }

    glFilter = input.guidelineFramework || 'ALL';
    if (glFilter !== 'ALL') {
      pool = pool.filter((q) =>
        q.guidelineFramework.toLowerCase().includes(String(glFilter).toLowerCase())
      );
      activeCustomFilterNotes.push(`Guideline: ${glFilter}`);
    }

    deckFilter = input.deckFilter || 'all';
    if (deckFilter === 'incorrect') {
      const incSet = new Set(
        Array.isArray(input.priorIncorrectIds)
          ? input.priorIncorrectIds.slice(0, 3500).map(String)
          : []
      );
      pool = pool.filter((q) => incSet.has(q.id));
      activeCustomFilterNotes.push('Deck: Previously Incorrect');
    } else if (deckFilter === 'bookmarked') {
      const bmSet = new Set(
        Array.isArray(input.bookmarkedIds)
          ? input.bookmarkedIds.slice(0, 3500).map(String)
          : []
      );
      pool = pool.filter((q) => bmSet.has(q.id));
      activeCustomFilterNotes.push('Deck: Bookmarked');
    } else if (deckFilter === 'unanswered') {
      const attSet = new Set(
        Array.isArray(input.priorAttemptedIds)
          ? input.priorAttemptedIds.slice(0, 3500).map(String)
          : []
      );
      pool = pool.filter((q) => !attSet.has(q.id));
      activeCustomFilterNotes.push('Deck: Unanswered Only');
    }
  }

  const mode: UnifiedExamMode = isPreset
    ? presetMeta.defaultMode
    : input.mode === 'timed_exam'
      ? 'timed_exam'
      : 'tutor';

  const requestedCount = isPreset
    ? presetMeta.defaultQuestionCount
    : Math.min(120, Math.max(1, Math.floor(Number(input.questionCount) || 20)));

  const effectiveCount = Math.min(requestedCount, pool.length);
  const shortfall = pool.length < requestedCount;

  const durationMinutes =
    mode === 'timed_exam'
      ? isPreset
        ? presetMeta.defaultDurationMinutes
        : Math.min(
            240,
            Math.max(1, Math.floor(Number(input.durationMinutes) || Math.ceil(Math.max(1, effectiveCount) * 1.5)))
          )
      : null;

  const feedbackPolicy =
    mode === 'timed_exam'
      ? 'Timed Practice: Answers and rationales are withheld until end-of-block review.'
      : 'Tutor Mode: Immediate answer feedback and full rationale shown after each submitted answer.';

  const bankSummaryLabel =
    selectedBanks.length === BANK_ORDER.length
      ? 'All 9 Cardiology Banks'
      : `${selectedBanks.length} selected bank${selectedBanks.length === 1 ? '' : 's'}`;

  const poolScopeDescription = isPreset
    ? `Preset defined pool (${bankSummaryLabel}; custom filters ignored)`
    : activeCustomFilterNotes.length > 0
      ? `Custom filters (${bankSummaryLabel} · ${activeCustomFilterNotes.join(' · ')})`
      : `Custom selection (${bankSummaryLabel})`;

  let shortfallMessage: string | null = null;
  if (pool.length === 0) {
    shortfallMessage =
      '0 eligible questions match your active custom filters. Broaden or reset your filters before launching.';
  } else if (shortfall) {
    shortfallMessage = `Only ${pool.length} eligible question${pool.length === 1 ? '' : 's'} match your current filters (fewer than your requested ${requestedCount}-question block). You can launch a smaller ${pool.length}-question block or adjust your filters.`;
  }

  const preview: PracticeSessionPoolPreview = {
    preset,
    title: isPreset
      ? presetMeta.name
      : `Custom Practice (${effectiveCount} Question${effectiveCount === 1 ? '' : 's'})`,
    poolSource: isPreset ? 'preset_defined' : 'custom_filtered',
    poolScopeDescription,
    selectedBanks,
    matchingCount: pool.length,
    requestedCount,
    effectiveCount,
    shortfall,
    shortfallMessage,
    mode,
    durationMinutes,
    feedbackPolicy,
  };

  return {
    isPreset,
    preset,
    presetMeta,
    selectedBanks,
    pool,
    requestedCount,
    effectiveCount,
    mode,
    durationMinutes,
    diffFilter,
    glFilter,
    deckFilter,
    preview,
  };
}

export function previewBetaPracticeSessionPool(
  uid: string,
  input: BetaPracticeSessionCreateInput
): PracticeSessionPoolPreview {
  const { registry } = assertAuthorizedBetaLearner(uid);
  const all = buildBetaQuestionIndex();
  const eligibleAll = all.filter(
    (q) => evaluateQuestionBetaEligibility(q, registry).betaAccessEligible
  );
  return resolvePracticePoolAndSettings(eligibleAll, input).preview;
}

export function createBetaPracticeSession(
  uid: string,
  input: BetaPracticeSessionCreateInput
): UnifiedExamSessionPayload & { betaNotice: string; resultLabel: string } {
  const { registry, user, permissions } = assertAuthorizedBetaLearner(uid);
  const all = buildBetaQuestionIndex();
  const eligibleAll = all.filter(
    (q) => evaluateQuestionBetaEligibility(q, registry).betaAccessEligible
  );

  const resolved = resolvePracticePoolAndSettings(eligibleAll, input);
  const {
    isPreset,
    presetMeta,
    selectedBanks,
    pool,
    effectiveCount,
    mode,
    durationMinutes,
    diffFilter,
    glFilter,
    deckFilter,
  } = resolved;

  if (pool.length === 0) {
    throw new SharedBetaHttpError(
      resolved.preview.shortfallMessage || 'No beta-eligible questions match the selected filters.',
      404
    );
  }

  let challengeKey: string | null = null;
  let seed = `${uid}:${Date.now()}:${crypto.randomBytes(4).toString('hex')}`;
  if (resolved.preset === 'daily_challenge') {
    challengeKey = `BETA-DAILY-${getUtcDateKey()}`;
    seed = challengeKey;
  } else if (resolved.preset === 'weekly_grand_rounds') {
    challengeKey = `BETA-WEEKLY-${getIsoWeekKey()}`;
    seed = challengeKey;
  }

  let selected: BetaProtectedQuestionRecord[];
  if (resolved.preset === 'adaptive_mastery') {
    const f = deterministicShuffle(pool.filter((q) => q.difficulty === 'Foundation'), `${seed}:f`);
    const a = deterministicShuffle(pool.filter((q) => q.difficulty === 'Advanced'), `${seed}:a`);
    const s = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Specialist / Board Examination'),
      `${seed}:s`
    );
    const third = Math.max(1, Math.floor(effectiveCount / 3));
    selected = [...f.slice(0, third), ...a.slice(0, third), ...s.slice(0, effectiveCount - third * 2)];
    if (selected.length < effectiveCount) {
      const pickedIds = new Set(selected.map((q) => q.id));
      for (const q of deterministicShuffle(pool, `${seed}:fill`)) {
        if (selected.length >= effectiveCount) break;
        if (!pickedIds.has(q.id)) selected.push(q);
      }
    }
  } else {
    selected = deterministicShuffle(pool, seed).slice(0, effectiveCount);
  }

  // Evict oldest session if bounded pool is full
  if (betaSessions.size >= MAX_BETA_SESSIONS) {
    const oldestKey = betaSessions.keys().next().value;
    if (oldestKey) betaSessions.delete(oldestKey);
  }

  const now = Date.now();
  const sessionId = `BETA-SESS-${crypto.randomBytes(6).toString('hex').toUpperCase()}`;
  const isAdminPreview = permissions.isAdmin;
  const isRevisionMode = !isPreset && (deckFilter === 'incorrect' || deckFilter === 'bookmarked');

  const session: BetaActiveSession = {
    sessionId,
    ownerUid: uid,
    ownerEmail: user.email,
    isAdminPreview,
    preset: resolved.preset,
    title: !isPreset
      ? `Beta Practice · ${selected.length} Question${selected.length === 1 ? '' : 's'}`
      : `${presetMeta.name} (Beta Practice)`,
    mode,
    questionIds: selected.map((q) => q.id),
    selectedBanks,
    difficultyFilter: diffFilter,
    guidelineFilter: glFilter,
    challengeKey,
    isRevisionMode,
    startedAtIso: new Date(now).toISOString(),
    deadlineIso:
      mode === 'timed_exam' && durationMinutes
        ? new Date(now + durationMinutes * 60_000).toISOString()
        : null,
    completed: false,
    completedAtIso: null,
    flaggedIds: new Set<string>(),
    answers: {},
  };

  betaSessions.set(sessionId, session);

  // Record anonymized learner telemetry (strictly excluding admin previews)
  if (!isAdminPreview) {
    registry.telemetry.learnerSessionStarted += 1;
    if (isRevisionMode) registry.telemetry.learnerRevisionSessions += 1;
    user.lastActiveAtIso = session.startedAtIso;
    saveRegistry(registry);
  }

  return serializeBetaSession(session);
}

function serializeBetaSession(
  session: BetaActiveSession
): UnifiedExamSessionPayload & { betaNotice: string; resultLabel: string } {
  buildBetaQuestionIndex();
  const questions: UnifiedSanitizedQuestion[] = [];
  const recordedAnswers: UnifiedExamSessionPayload['recordedAnswers'] = {};

  for (const qid of session.questionIds) {
    const record = cachedById?.get(qid);
    if (!record) continue;
    questions.push(sanitizeBetaQuestion(record));
    const ans = session.answers[qid];
    if (ans) {
      recordedAnswers[qid] = {
        selectedIndex: ans.selectedIndex,
        confidence: ans.confidence,
        // Timed practice withholds grading feedback until session completion
        feedback:
          session.mode === 'tutor' || session.completed
            ? buildBetaFeedback(record, ans.selectedIndex)
            : undefined,
      };
    }
  }

  return {
    session: {
      sessionId: session.sessionId,
      preset: session.preset,
      title: session.title,
      mode: session.mode,
      isAdminPreview: session.isAdminPreview,
      scoredLearnerExamsEnabled: false,
      excludedFromOfficialBoardScore: true,
      totalQuestions: questions.length,
      answeredCount: Object.keys(session.answers).length,
      flaggedIds: Array.from(session.flaggedIds),
      startedAtIso: session.startedAtIso,
      deadlineIso: session.deadlineIso,
      completed: session.completed,
      completedAtIso: session.completedAtIso,
      selectedBanks: session.selectedBanks,
      difficultyFilter: session.difficultyFilter,
      guidelineFilter: session.guidelineFilter,
      challengeKey: session.challengeKey,
    },
    questions,
    recordedAnswers,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
    resultLabel: 'Educational Practice Result',
  };
}

function getOwnedBetaSession(uid: string, sessionId: string): BetaActiveSession {
  const session = betaSessions.get(sessionId);
  if (!session) {
    throw new SharedBetaHttpError('Beta practice session not found or expired.', 404);
  }
  if (session.ownerUid !== uid) {
    throw new SharedBetaHttpError('Cross-user session access is strictly prohibited.', 403);
  }
  return session;
}

export function submitBetaSessionAnswer(
  uid: string,
  sessionId: string,
  payload: { questionId: string; selectedIndex: number; confidence?: 'low' | 'moderate' | 'high' }
): {
  recorded: boolean;
  answeredCount: number;
  feedback: UnifiedQuestionGradingFeedback | null;
  resultLabel: string;
} {
  const { registry, user } = assertAuthorizedBetaLearner(uid);
  const session = getOwnedBetaSession(uid, sessionId);

  if (session.completed) {
    throw new SharedBetaHttpError('This practice session has already been completed.', 409);
  }
  if (!session.questionIds.includes(payload.questionId)) {
    throw new SharedBetaHttpError('Question does not belong to this practice session.', 400);
  }
  if (
    !Number.isInteger(payload.selectedIndex) ||
    payload.selectedIndex < 0 ||
    payload.selectedIndex > 4
  ) {
    throw new SharedBetaHttpError('Selected option index must be between 0 and 4.', 400);
  }

  buildBetaQuestionIndex();
  const record = cachedById?.get(payload.questionId);
  if (!record) {
    throw new SharedBetaHttpError('Question record unavailable.', 404);
  }

  const isFirstAnswer = !session.answers[payload.questionId];
  const isCorrect = payload.selectedIndex === record.correctIndex;
  const nowIso = new Date().toISOString();

  session.answers[payload.questionId] = {
    selectedIndex: payload.selectedIndex,
    isCorrect,
    confidence: payload.confidence,
    answeredAtIso: nowIso,
  };

  // Update learner counters and anonymized aggregate telemetry (strictly excluding admin previews)
  if (isFirstAnswer && !session.isAdminPreview) {
    user.totalBetaAttempts += 1;
    if (isCorrect) user.totalBetaCorrect += 1;
    user.lastActiveAtIso = nowIso;

    const uidHash = hashUidForTelemetry(uid);
    registry.telemetry.learnerAttemptsTotal += 1;
    registry.telemetry.byBankAttempts[record.bankKey] =
      (registry.telemetry.byBankAttempts[record.bankKey] || 0) + 1;

    const qTel = registry.telemetry.byQuestion[record.id] || {
      questionId: record.id,
      bankKey: record.bankKey,
      category: record.category,
      attempts: 0,
      incorrect: 0,
      uniqueLearnerHashes: [],
    };
    qTel.attempts += 1;
    if (!isCorrect) qTel.incorrect += 1;
    if (!qTel.uniqueLearnerHashes.includes(uidHash)) qTel.uniqueLearnerHashes.push(uidHash);
    registry.telemetry.byQuestion[record.id] = qTel;

    const topicTel = registry.telemetry.byTopic[record.category] || {
      topic: record.category,
      attempts: 0,
      uniqueLearnerHashes: [],
    };
    topicTel.attempts += 1;
    if (!topicTel.uniqueLearnerHashes.includes(uidHash)) topicTel.uniqueLearnerHashes.push(uidHash);
    registry.telemetry.byTopic[record.category] = topicTel;

    saveRegistry(registry);
  }

  const feedback = session.mode === 'tutor' ? buildBetaFeedback(record, payload.selectedIndex) : null;
  return {
    recorded: true,
    answeredCount: Object.keys(session.answers).length,
    feedback,
    resultLabel: 'Educational Practice Result',
  };
}

export function toggleBetaSessionFlag(
  uid: string,
  sessionId: string,
  questionId: string
): { flaggedIds: string[] } {
  assertAuthorizedBetaLearner(uid);
  const session = getOwnedBetaSession(uid, sessionId);
  if (!session.questionIds.includes(questionId)) {
    throw new SharedBetaHttpError('Question not in session.', 400);
  }
  if (session.flaggedIds.has(questionId)) {
    session.flaggedIds.delete(questionId);
  } else {
    session.flaggedIds.add(questionId);
  }
  return { flaggedIds: Array.from(session.flaggedIds) };
}

export function completeBetaPracticeSession(
  uid: string,
  sessionId: string,
  reason?: PracticeCompletionReason
): UnifiedExamCompletionReport & { betaNotice: string; resultLabel: string } {
  const { registry, user } = assertAuthorizedBetaLearner(uid);
  const session = getOwnedBetaSession(uid, sessionId);

  const wasAlreadyCompleted = session.completed;
  if (!session.completed) {
    session.completed = true;
    session.completedAtIso = new Date().toISOString();
  }

  if (!wasAlreadyCompleted && !session.isAdminPreview) {
    user.totalPracticeSessionsCompleted += 1;
    user.lastActiveAtIso = session.completedAtIso!;
    registry.telemetry.learnerSessionCompleted += 1;
    saveRegistry(registry);
  }

  buildBetaQuestionIndex();
  const byBankMap = new Map<string, UnifiedDomainBreakdownRow>();
  const byDiffMap = new Map<string, UnifiedDomainBreakdownRow>();
  const byCatMap = new Map<string, UnifiedDomainBreakdownRow>();
  const items: UnifiedExamCompletionReport['items'] = [];

  let answeredCount = 0;
  let correctCount = 0;

  const bump = (
    map: Map<string, UnifiedDomainBreakdownRow>,
    key: string,
    label: string,
    answered: boolean,
    correct: boolean
  ) => {
    const row = map.get(key) || {
      key,
      label,
      total: 0,
      answered: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      accuracyPct: 0,
      attemptedAccuracyPct: null,
    };
    row.total += 1;
    if (answered) {
      row.answered += 1;
      if (correct) row.correct += 1;
      else row.incorrect = (row.incorrect || 0) + 1;
    } else {
      row.unanswered = (row.unanswered || 0) + 1;
    }
    row.attemptedAccuracyPct =
      row.answered > 0 ? Math.round((row.correct / row.answered) * 100) : null;
    row.accuracyPct = row.attemptedAccuracyPct ?? 0;
    map.set(key, row);
  };

  for (const qid of session.questionIds) {
    const q = cachedById?.get(qid);
    if (!q) continue;
    const ans = session.answers[qid];
    const answered = Boolean(ans);
    const isCorrect = Boolean(ans?.isCorrect);
    if (answered) answeredCount += 1;
    if (isCorrect) correctCount += 1;

    bump(byBankMap, q.bankKey, q.bankLabel, answered, isCorrect);
    bump(byDiffMap, q.difficulty, q.difficulty, answered, isCorrect);
    bump(byCatMap, q.category, q.category, answered, isCorrect);

    items.push({
      questionId: q.id,
      bankKey: q.bankKey,
      bankLabel: q.bankLabel,
      learnerSafeCode: q.learnerSafeCode,
      category: q.category,
      difficulty: q.difficulty,
      stem: q.stem,
      options: q.options,
      selectedIndex: ans ? ans.selectedIndex : null,
      correctIndex: q.correctIndex,
      isCorrect,
      status: !answered ? 'unanswered' : isCorrect ? 'correct' : 'incorrect',
      flagged: session.flaggedIds.has(q.id),
      diagnosticTitle: q.diagnosticTitle,
      correctAnswerExplanation: q.correctAnswerExplanation,
      incorrectOptionExplanations: q.incorrectOptionExplanations,
      clinicalManagementImplications: q.clinicalManagementImplications,
      examinationPearl: q.examinationPearl,
      commonExaminationTrap: q.commonExaminationTrap,
      guidelineReferenceIds: q.guidelineReferenceIds,
      trialReferenceIds: q.trialReferenceIds,
    });
  }

  const elapsedSeconds = Math.max(
    1,
    Math.round(
      (Date.parse(session.completedAtIso || new Date().toISOString()) -
        Date.parse(session.startedAtIso)) /
        1000
    )
  );

  const totalQuestions = items.length;
  const incorrectCount = Math.max(0, answeredCount - correctCount);
  const unansweredCount = Math.max(0, totalQuestions - answeredCount);
  const wholeBlockScorePct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const attemptedAccuracyPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const completedReason: PracticeCompletionReason =
    reason || (answeredCount >= totalQuestions ? 'all_answered' : 'manual_finish');

  return {
    sessionId: session.sessionId,
    preset: session.preset,
    title: session.title,
    mode: session.mode,
    isAdminPreview: session.isAdminPreview,
    scoredLearnerExamsEnabled: false,
    totalQuestions,
    answeredCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    scorePct: wholeBlockScorePct,
    wholeBlockScorePct,
    attemptedAccuracyPct,
    completedReason,
    elapsedSeconds,
    byBank: Array.from(byBankMap.values()),
    byDifficulty: Array.from(byDiffMap.values()),
    byCategory: Array.from(byCatMap.values()),
    items,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
    resultLabel: 'Educational Practice Result',
  };
}

/* ============================================================================
 * COMMUNITY QUESTION REPORTING (ALL 8 CATEGORIES, STRICT ISOLATION)
 * ========================================================================== */

export function submitCommunityQuestionReport(
  uid: string,
  input: {
    questionId: string;
    bankKey?: string;
    questionCode?: string;
    category: CommunityReportCategory;
    comment?: string;
  }
): CommunityQuestionReportRecord {
  const { registry, user } = assertAuthorizedBetaLearner(uid);
  const questionId = String(input.questionId || '').trim();
  if (!questionId) {
    throw new SharedBetaHttpError('questionId is required.', 400);
  }
  if (!VALID_REPORT_CATEGORIES.has(input.category)) {
    throw new SharedBetaHttpError('Invalid community report category.', 400);
  }

  buildBetaQuestionIndex();
  const question = cachedById?.get(questionId);
  const nowIso = new Date().toISOString();
  const report: CommunityQuestionReportRecord = {
    id: `RPT-${crypto.randomBytes(5).toString('hex').toUpperCase()}`,
    questionId,
    bankKey: question?.bankKey || String(input.bankKey || 'general'),
    questionCode: question?.learnerSafeCode || String(input.questionCode || questionId).slice(0, 48),
    category: input.category,
    comment: String(input.comment || '').trim().slice(0, 1000),
    reportedByUid: user.uid,
    reportedByDisplayName: user.displayName,
    reportedByEmail: user.email,
    status: 'open',
    resolutionNote: null,
    resolvedByEmail: null,
    createdAtIso: nowIso,
    updatedAtIso: nowIso,
  };

  registry.reports.unshift(report);
  if (registry.reports.length > 2000) {
    registry.reports = registry.reports.slice(0, 2000);
  }
  saveRegistry(registry);

  // Strip email from learner-returned object
  const { reportedByEmail: _omit, ...learnerSafe } = report;
  return learnerSafe;
}

export function listMyCommunityReports(uid: string): CommunityQuestionReportRecord[] {
  const registry = loadRegistry();
  const user = registry.users[uid];
  if (!user) throw new SharedBetaHttpError('Authentication required.', 401);
  return registry.reports
    .filter((r) => r.reportedByUid === uid)
    .map(({ reportedByEmail: _omit, ...safe }) => safe);
}

export function listCommunityReportsForTriage(
  actorUid: string,
  statusFilter?: string
): CommunityQuestionReportRecord[] {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canTriageReports) {
    throw new SharedBetaHttpError('Report triage requires administrator or Clinical Reviewer authority.', 403);
  }
  let items = registry.reports;
  if (statusFilter && statusFilter !== 'ALL') {
    items = items.filter((r) => r.status === statusFilter);
  }
  return items;
}

export function triageCommunityReport(
  actorUid: string,
  reportId: string,
  updates: { status: CommunityReportStatus; resolutionNote?: string }
): CommunityQuestionReportRecord {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canTriageReports) {
    throw new SharedBetaHttpError('Report triage requires administrator or Clinical Reviewer authority.', 403);
  }
  if (!VALID_REPORT_STATUSES.has(updates.status)) {
    throw new SharedBetaHttpError('Invalid report status.', 400);
  }
  const report = registry.reports.find((r) => r.id === reportId);
  if (!report) throw new SharedBetaHttpError('Report not found.', 404);

  report.status = updates.status;
  report.resolutionNote = String(updates.resolutionNote || '').trim().slice(0, 600) || null;
  report.resolvedByEmail = actor.email;
  report.updatedAtIso = new Date().toISOString();
  appendAudit(registry, actor.email, 'REPORT_TRIAGED', report.id, `Status -> ${updates.status}`);
  saveRegistry(registry);
  return report;
}

/* ============================================================================
 * AGGREGATE LEARNER ANALYTICS (EXCLUDES ADMIN PREVIEWS + SAMPLE SIZE GUARD)
 * ========================================================================== */

export function getBetaAggregateAnalytics(actorUid: string): BetaAggregateAnalyticsPayload {
  const registry = loadRegistry();
  const actor = registry.users[actorUid];
  if (!actor) throw new SharedBetaHttpError('Actor profile not found.', 403);
  const perms = computePermissions(actor, registry.settings);
  if (!perms.canViewAnalytics) {
    throw new SharedBetaHttpError('Analytics access requires administrator permission.', 403);
  }

  const audit = getBetaInventoryEligibilityAudit();
  const allUsers = Object.values(registry.users);
  const nonAdminLearners = allUsers.filter(
    (u) => u.role === 'LEARNER' || u.role === 'CLINICAL_REVIEWER'
  );

  const now = Date.now();
  const dayAgo = now - 24 * 3_600_000;
  const weekAgo = now - 7 * 24 * 3_600_000;

  const activeLearners = nonAdminLearners.filter((u) => u.accessStatus === 'active').length;
  const dailyActiveLearners = nonAdminLearners.filter(
    (u) => u.accessStatus === 'active' && Date.parse(u.lastActiveAtIso) >= dayAgo
  ).length;
  const weeklyActiveLearners = nonAdminLearners.filter(
    (u) => u.accessStatus === 'active' && Date.parse(u.lastActiveAtIso) >= weekAgo
  ).length;

  const activeInvitations = registry.invitations.filter(
    (i) => computeInvitationStatus(i) === 'active'
  ).length;
  const expiredOrRevokedInvitations = registry.invitations.length - activeInvitations;

  const popularTopics = Object.values(registry.telemetry.byTopic)
    .map((t) => ({
      topic: t.topic,
      attempts: t.attempts,
      uniqueLearners: t.uniqueLearnerHashes.length,
    }))
    .sort((a, b) => b.attempts - a.attempts)
    .slice(0, 10);

  const mostMissedQuestions = Object.values(registry.telemetry.byQuestion)
    .filter((q) => q.attempts >= MIN_SAMPLE_SIZE_SAFEGUARD)
    .map((q) => ({
      questionId: q.questionId,
      bankKey: q.bankKey,
      category: q.category,
      attempts: q.attempts,
      missRatePct: Math.round((q.incorrect / q.attempts) * 100),
    }))
    .sort((a, b) => b.missRatePct - a.missRatePct || b.attempts - a.attempts)
    .slice(0, 15);

  // Most reported ambiguous/flagged questions
  const reportsByQ = new Map<string, { bankKey: string; count: number; categories: Set<string> }>();
  for (const r of registry.reports) {
    const entry = reportsByQ.get(r.questionId) || {
      bankKey: String(r.bankKey),
      count: 0,
      categories: new Set<string>(),
    };
    entry.count += 1;
    entry.categories.add(r.category);
    reportsByQ.set(r.questionId, entry);
  }
  const mostReportedAmbiguous = Array.from(reportsByQ.entries())
    .map(([questionId, info]) => ({
      questionId,
      bankKey: info.bankKey,
      reportCount: info.count,
      categories: Array.from(info.categories),
    }))
    .sort((a, b) => b.reportCount - a.reportCount)
    .slice(0, 15);

  const bankUtilisation = audit.banks.map((b) => ({
    bankKey: b.bankKey,
    bankLabel: b.bankLabel,
    eligibleCount: b.betaAccessEligibleCount,
    attempts: registry.telemetry.byBankAttempts[b.bankKey] || 0,
  }));

  const started = registry.telemetry.learnerSessionStarted;
  const completed = registry.telemetry.learnerSessionCompleted;

  return {
    generatedAtIso: new Date().toISOString(),
    minSampleSizeSafeguard: MIN_SAMPLE_SIZE_SAFEGUARD,
    adminPreviewExcluded: true,
    summary: {
      totalRegisteredUsers: allUsers.length,
      activeLearners,
      pendingRequests: allUsers.filter((u) => u.accessStatus === 'pending').length,
      suspendedAccounts: allUsers.filter((u) => u.accessStatus === 'suspended').length,
      activeInvitations,
      expiredOrRevokedInvitations,
      dailyActiveLearners,
      weeklyActiveLearners,
      totalLearnerAttempts: registry.telemetry.learnerAttemptsTotal,
      totalPracticeSessions: started,
      practiceCompletionRatePct: started > 0 ? Math.round((completed / started) * 100) : null,
      revisionEngagementPct:
        started > 0 ? Math.round((registry.telemetry.learnerRevisionSessions / started) * 100) : null,
    },
    popularTopics,
    mostMissedQuestions,
    mostReportedAmbiguous,
    bankUtilisation,
    resourceHealth: {
      registeredUsersCount: allUsers.length,
      maxBetaLearners: registry.settings.maxBetaLearners,
      activeBetaSessions: betaSessions.size,
      maxBetaSessions: MAX_BETA_SESSIONS,
      warnings: getResourceWarnings(registry),
    },
  };
}

/* ============================================================================
 * DEDICATED PUBLIC GUEST EDUCATIONAL PRACTICE ENGINE
 *
 * Strictly isolated from:
 * - Formal production examination endpoints (/api/cardiology/unified-exam/*)
 * - Authenticated admin/reviewer endpoints (/api/cardiology/beta/admin/*)
 * - Authoritative Firestore question collections
 *
 * Security Guarantees:
 * - Gated by Primary Administrator's explicit `publicGuestAccessEnabled` setting.
 * - Cryptographic temporary guest session tokens (256-bit, SHA-256 hashed on server).
 * - Strict session ownership enforcement (HTTP 403 on cross-guest access).
 * - Answer-free payloads pre-submission; explanations returned only post-submission.
 * - Bounded pagination (max 20/page), sliding-window rate limiting, and hourly bulk
 *   extraction protection caps.
 * - Strictly serves only `betaAccessEligible` items (excludes all 51 incomplete
 *   templates, withdrawn/rejected items, safety flags, and unresolved evidence/licences).
 * ========================================================================== */

interface StoredPublicGuestToken {
  guestId: string;
  tokenHash: string;
  issuedAtMs: number;
  expiresAtMs: number;
  ipHash: string;
}

const MAX_PUBLIC_GUEST_TOKENS = 2000;
const MAX_PUBLIC_GUEST_SESSIONS = 500;
const PUBLIC_GUEST_TOKEN_TTL_MS = 24 * 3_600_000; // 24 hours
const PUBLIC_GUEST_MAX_ITEMS_PER_HOUR_PER_IP = 360;
const PUBLIC_GUEST_MAX_ITEMS_PER_HOUR_PER_GUEST = 240;

const publicGuestTokens = new Map<string, StoredPublicGuestToken>();
const publicGuestSessions = new Map<string, BetaActiveSession>();
const guestExtractionBuckets = new Map<string, Array<{ ts: number; count: number }>>();

function normalizeClientIp(ip: string): string {
  return String(ip || 'unknown').trim().slice(0, 80) || 'unknown';
}

function enforceGuestBulkExtractionBudget(
  clientIp: string,
  guestId: string,
  requestedItemCount: number
): void {
  const now = Date.now();
  const windowMs = 3_600_000; // 1 hour sliding window
  const cutoff = now - windowMs;

  const checkBucket = (key: string, maxItems: number) => {
    const entries = (guestExtractionBuckets.get(key) || []).filter((e) => e.ts > cutoff);
    const consumed = entries.reduce((sum, e) => sum + e.count, 0);
    if (consumed + requestedItemCount > maxItems) {
      throw new SharedBetaHttpError(
        'Hourly educational practice item budget reached. Please pause briefly or continue with your active session.',
        429
      );
    }
    entries.push({ ts: now, count: requestedItemCount });
    guestExtractionBuckets.set(key, entries);
    if (guestExtractionBuckets.size > 4000) {
      const oldest = guestExtractionBuckets.keys().next().value;
      if (oldest) guestExtractionBuckets.delete(oldest);
    }
  };

  checkBucket(`ip:${sha256Hex(normalizeClientIp(clientIp)).slice(0, 16)}`, PUBLIC_GUEST_MAX_ITEMS_PER_HOUR_PER_IP);
  checkBucket(`guest:${guestId}`, PUBLIC_GUEST_MAX_ITEMS_PER_HOUR_PER_GUEST);
}

export function getPublicGuestStatus(): PublicGuestStatusResponse {
  const registry = loadRegistry();
  const audit = getBetaInventoryEligibilityAudit();
  return {
    publicGuestAccessEnabled: registry.settings.publicGuestAccessEnabled,
    publicGuestDraftAccessActivatedAtIso: registry.settings.publicGuestDraftAccessActivatedAtIso,
    sharedAppUrl:
      process.env.APP_URL?.trim() ||
      process.env.RENDER_EXTERNAL_URL?.trim() ||
      registry.settings.sharedAppUrl,
    scoredLearnerExamsEnabled: false,
    overallProductionReady: false,
    persistenceMode: 'starter_tier_limited_preview',
    betaNotice: EDUCATIONAL_BETA_NOTICE,
    catalogOverview: {
      totalBanks: 9,
      totalAuthoredQuestions: audit.totalAuthored,
      totalCompleteDrafts: audit.totalCompleteDrafts,
      totalIncompleteExcluded: audit.totalIncompleteTemplates,
      totalHeldForSpecialistReview: audit.totalHeldForSpecialistReview,
      totalBetaEligibleDrafts: audit.totalBetaAccessEligible,
      totalPublished: 0,
      totalAuthenticCases: audit.mediaLicenceCheck.totalAuthenticCases,
      totalAuthenticMediaAssets: audit.mediaLicenceCheck.totalAuthenticAssets,
      totalGuidelines: CARDIOLOGY_GUIDELINES_REGISTRY.length,
      banks: audit.banks.map((b) => ({
        bankKey: b.bankKey,
        bankLabel: b.bankLabel,
        targetCount: b.targetCount,
        authoredCount: b.authoredCount,
        eligibleBetaCount: b.betaAccessEligibleCount,
      })),
    },
  };
}

export function issuePublicGuestToken(clientIp: string): PublicGuestTokenResponse {
  const registry = loadRegistry();
  const ipHash = sha256Hex(normalizeClientIp(clientIp)).slice(0, 16);
  enforceBetaRateLimit(`guest-token-mint:${ipHash}`, 30, 3_600_000);

  if (publicGuestTokens.size >= MAX_PUBLIC_GUEST_TOKENS) {
    const oldestKey = publicGuestTokens.keys().next().value;
    if (oldestKey) publicGuestTokens.delete(oldestKey);
  }

  const rawToken = `gst_${crypto.randomBytes(32).toString('hex')}`;
  const tokenHash = sha256Hex(rawToken);
  const guestId = `guest_${crypto.randomBytes(8).toString('hex')}`;
  const nowMs = Date.now();
  const expiresAtMs = nowMs + PUBLIC_GUEST_TOKEN_TTL_MS;

  publicGuestTokens.set(tokenHash, {
    guestId,
    tokenHash,
    issuedAtMs: nowMs,
    expiresAtMs,
    ipHash,
  });

  return {
    guestToken: rawToken,
    guestId,
    expiresAtIso: new Date(expiresAtMs).toISOString(),
    publicGuestAccessEnabled: registry.settings.publicGuestAccessEnabled,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
  };
}

export function verifyPublicGuestToken(rawToken: string): StoredPublicGuestToken {
  const trimmed = String(rawToken || '').trim();
  if (!trimmed || !trimmed.startsWith('gst_') || trimmed.length < 32 || trimmed.length > 128) {
    throw new SharedBetaHttpError('Valid guest session token required.', 401);
  }
  const tokenHash = sha256Hex(trimmed);
  const record = publicGuestTokens.get(tokenHash);
  if (!record) {
    throw new SharedBetaHttpError('Guest session token not recognized or expired. Please refresh.', 401);
  }
  if (Date.now() > record.expiresAtMs) {
    publicGuestTokens.delete(tokenHash);
    throw new SharedBetaHttpError('Guest session token expired. Please start a new guest session.', 401);
  }
  return record;
}

function assertPublicGuestAccessAllowed(rawToken: string): {
  registry: StoredBetaRegistry;
  guest: StoredPublicGuestToken;
} {
  const registry = loadRegistry();
  if (!registry.settings.publicGuestAccessEnabled) {
    throw new SharedBetaHttpError(
      'Public guest access to educational beta drafts is currently paused by the Primary Administrator.',
      403
    );
  }
  const guest = verifyPublicGuestToken(rawToken);
  return { registry, guest };
}

export function listPublicGuestQuestions(
  rawToken: string,
  clientIp: string,
  options: {
    bankKey?: UnifiedBankKey;
    category?: string;
    difficulty?: string;
    page?: number;
    limit?: number;
  }
): {
  items: UnifiedSanitizedQuestion[];
  total: number;
  page: number;
  limit: number;
  betaNotice: string;
} {
  const { registry, guest } = assertPublicGuestAccessAllowed(rawToken);
  enforceBetaRateLimit(`guest-browse:${guest.guestId}`, 30, 60_000);

  const all = buildBetaQuestionIndex();
  let eligible = all.filter((q) => evaluateQuestionBetaEligibility(q, registry).betaAccessEligible);

  if (options.bankKey) {
    if (!BANK_ORDER.includes(options.bankKey)) {
      throw new SharedBetaHttpError('Invalid question bank key.', 400);
    }
    eligible = eligible.filter((q) => q.bankKey === options.bankKey);
  }
  if (options.category && options.category !== 'ALL') {
    const catLower = String(options.category).trim().slice(0, 80).toLowerCase();
    eligible = eligible.filter(
      (q) =>
        q.category.toLowerCase().includes(catLower) ||
        q.subcategory.toLowerCase().includes(catLower)
    );
  }
  if (options.difficulty && options.difficulty !== 'ALL') {
    eligible = eligible.filter((q) => q.difficulty === options.difficulty);
  }

  // Strictly bounded pagination & bulk-extraction protection
  const limit = Math.min(20, Math.max(1, Math.floor(Number(options.limit) || 10)));
  const page = Math.min(200, Math.max(1, Math.floor(Number(options.page) || 1)));
  const start = (page - 1) * limit;
  const slice = eligible.slice(start, start + limit);

  if (slice.length > 0) {
    enforceGuestBulkExtractionBudget(clientIp, guest.guestId, slice.length);
  }

  return {
    items: slice.map(sanitizeBetaQuestion),
    total: eligible.length,
    page,
    limit,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
  };
}

export function previewPublicGuestSessionPool(
  rawToken: string,
  input: BetaPracticeSessionCreateInput
): PracticeSessionPoolPreview {
  const { registry } = assertPublicGuestAccessAllowed(rawToken);
  const all = buildBetaQuestionIndex();
  const eligibleAll = all.filter(
    (q) => evaluateQuestionBetaEligibility(q, registry).betaAccessEligible
  );
  return resolvePracticePoolAndSettings(eligibleAll, input).preview;
}

export function createPublicGuestSession(
  rawToken: string,
  clientIp: string,
  input: BetaPracticeSessionCreateInput
): UnifiedExamSessionPayload & { betaNotice: string; resultLabel: string; isGuestSession: true } {
  const { registry, guest } = assertPublicGuestAccessAllowed(rawToken);
  enforceBetaRateLimit(`guest-sess-create:${guest.guestId}`, 30, 3_600_000);
  enforceBetaRateLimit(
    `guest-sess-ip:${sha256Hex(normalizeClientIp(clientIp)).slice(0, 16)}`,
    50,
    3_600_000
  );

  const all = buildBetaQuestionIndex();
  const eligibleAll = all.filter(
    (q) => evaluateQuestionBetaEligibility(q, registry).betaAccessEligible
  );

  const resolved = resolvePracticePoolAndSettings(eligibleAll, input);
  const {
    isPreset,
    presetMeta,
    selectedBanks,
    pool,
    effectiveCount,
    mode,
    durationMinutes,
    diffFilter,
    glFilter,
    deckFilter,
  } = resolved;

  if (pool.length === 0) {
    throw new SharedBetaHttpError(
      resolved.preview.shortfallMessage || 'No guest-eligible questions match the selected filters.',
      404
    );
  }

  // Enforce hourly bulk-extraction protection before delivering questions
  enforceGuestBulkExtractionBudget(clientIp, guest.guestId, effectiveCount);

  let challengeKey: string | null = null;
  let seed = `${guest.guestId}:${Date.now()}:${crypto.randomBytes(4).toString('hex')}`;
  if (resolved.preset === 'daily_challenge') {
    challengeKey = `GUEST-DAILY-${getUtcDateKey()}`;
    seed = challengeKey;
  } else if (resolved.preset === 'weekly_grand_rounds') {
    challengeKey = `GUEST-WEEKLY-${getIsoWeekKey()}`;
    seed = challengeKey;
  }

  let selected: BetaProtectedQuestionRecord[];
  if (resolved.preset === 'adaptive_mastery') {
    const f = deterministicShuffle(pool.filter((q) => q.difficulty === 'Foundation'), `${seed}:f`);
    const a = deterministicShuffle(pool.filter((q) => q.difficulty === 'Advanced'), `${seed}:a`);
    const s = deterministicShuffle(
      pool.filter((q) => q.difficulty === 'Specialist / Board Examination'),
      `${seed}:s`
    );
    const third = Math.max(1, Math.floor(effectiveCount / 3));
    selected = [...f.slice(0, third), ...a.slice(0, third), ...s.slice(0, effectiveCount - third * 2)];
    if (selected.length < effectiveCount) {
      const pickedIds = new Set(selected.map((q) => q.id));
      for (const q of deterministicShuffle(pool, `${seed}:fill`)) {
        if (selected.length >= effectiveCount) break;
        if (!pickedIds.has(q.id)) selected.push(q);
      }
    }
  } else {
    selected = deterministicShuffle(pool, seed).slice(0, effectiveCount);
  }

  if (publicGuestSessions.size >= MAX_PUBLIC_GUEST_SESSIONS) {
    const oldestKey = publicGuestSessions.keys().next().value;
    if (oldestKey) publicGuestSessions.delete(oldestKey);
  }

  const now = Date.now();
  const sessionId = `GUEST-SESS-${crypto.randomBytes(8).toString('hex').toUpperCase()}`;

  const session: BetaActiveSession = {
    sessionId,
    ownerUid: guest.guestId,
    ownerEmail: 'guest@local-browser',
    isAdminPreview: false,
    preset: resolved.preset,
    title: !isPreset
      ? `Guest Practice · ${selected.length} Question${selected.length === 1 ? '' : 's'}`
      : `${presetMeta.name} (Guest Beta Practice)`,
    mode,
    questionIds: selected.map((q) => q.id),
    selectedBanks,
    difficultyFilter: diffFilter,
    guidelineFilter: glFilter,
    challengeKey,
    isRevisionMode: !isPreset && (deckFilter === 'incorrect' || deckFilter === 'bookmarked'),
    startedAtIso: new Date(now).toISOString(),
    deadlineIso:
      mode === 'timed_exam' && durationMinutes
        ? new Date(now + durationMinutes * 60_000).toISOString()
        : null,
    completed: false,
    completedAtIso: null,
    flaggedIds: new Set<string>(),
    answers: {},
  };

  publicGuestSessions.set(sessionId, session);

  return {
    ...serializeBetaSession(session),
    isGuestSession: true,
  };
}

function getOwnedPublicGuestSession(guestId: string, sessionId: string): BetaActiveSession {
  const session = publicGuestSessions.get(sessionId);
  if (!session) {
    throw new SharedBetaHttpError('Guest practice session not found or expired.', 404);
  }
  if (session.ownerUid !== guestId) {
    throw new SharedBetaHttpError('Cross-session access is strictly prohibited.', 403);
  }
  return session;
}

export function submitPublicGuestSessionAnswer(
  rawToken: string,
  sessionId: string,
  payload: { questionId: string; selectedIndex: number; confidence?: 'low' | 'moderate' | 'high' }
): {
  recorded: boolean;
  answeredCount: number;
  feedback: UnifiedQuestionGradingFeedback | null;
  resultLabel: string;
} {
  const { guest } = assertPublicGuestAccessAllowed(rawToken);
  enforceBetaRateLimit(`guest-ans:${guest.guestId}`, 120, 60_000);
  const session = getOwnedPublicGuestSession(guest.guestId, sessionId);

  if (session.completed) {
    throw new SharedBetaHttpError('This guest practice session has already been completed.', 409);
  }
  if (!session.questionIds.includes(payload.questionId)) {
    throw new SharedBetaHttpError('Question does not belong to this practice session.', 400);
  }
  if (
    !Number.isInteger(payload.selectedIndex) ||
    payload.selectedIndex < 0 ||
    payload.selectedIndex > 4
  ) {
    throw new SharedBetaHttpError('Selected option index must be between 0 and 4.', 400);
  }

  buildBetaQuestionIndex();
  const record = cachedById?.get(payload.questionId);
  if (!record) {
    throw new SharedBetaHttpError('Question record unavailable.', 404);
  }

  const isCorrect = payload.selectedIndex === record.correctIndex;
  session.answers[payload.questionId] = {
    selectedIndex: payload.selectedIndex,
    isCorrect,
    confidence: payload.confidence,
    answeredAtIso: new Date().toISOString(),
  };

  const feedback = session.mode === 'tutor' ? buildBetaFeedback(record, payload.selectedIndex) : null;
  return {
    recorded: true,
    answeredCount: Object.keys(session.answers).length,
    feedback,
    resultLabel: 'Educational Practice Result',
  };
}

export function togglePublicGuestSessionFlag(
  rawToken: string,
  sessionId: string,
  questionId: string
): { flaggedIds: string[] } {
  const { guest } = assertPublicGuestAccessAllowed(rawToken);
  const session = getOwnedPublicGuestSession(guest.guestId, sessionId);
  if (!session.questionIds.includes(questionId)) {
    throw new SharedBetaHttpError('Question not in session.', 400);
  }
  if (session.flaggedIds.has(questionId)) {
    session.flaggedIds.delete(questionId);
  } else {
    session.flaggedIds.add(questionId);
  }
  return { flaggedIds: Array.from(session.flaggedIds) };
}

export function completePublicGuestSession(
  rawToken: string,
  sessionId: string,
  reason?: PracticeCompletionReason
): UnifiedExamCompletionReport & {
  betaNotice: string;
  resultLabel: string;
  isGuestSession: true;
  excludedFromOfficialBoardScore: true;
  completedAtIso: string;
} {
  const { guest } = assertPublicGuestAccessAllowed(rawToken);
  const session = getOwnedPublicGuestSession(guest.guestId, sessionId);

  if (!session.completed) {
    session.completed = true;
    session.completedAtIso = new Date().toISOString();
  }

  buildBetaQuestionIndex();
  const byBankMap = new Map<string, UnifiedDomainBreakdownRow>();
  const byDiffMap = new Map<string, UnifiedDomainBreakdownRow>();
  const byCatMap = new Map<string, UnifiedDomainBreakdownRow>();
  const items: UnifiedExamCompletionReport['items'] = [];

  let answeredCount = 0;
  let correctCount = 0;

  const bump = (
    map: Map<string, UnifiedDomainBreakdownRow>,
    key: string,
    label: string,
    answered: boolean,
    correct: boolean
  ) => {
    const row = map.get(key) || {
      key,
      label,
      total: 0,
      answered: 0,
      correct: 0,
      incorrect: 0,
      unanswered: 0,
      accuracyPct: 0,
      attemptedAccuracyPct: null,
    };
    row.total += 1;
    if (answered) {
      row.answered += 1;
      if (correct) row.correct += 1;
      else row.incorrect = (row.incorrect || 0) + 1;
    } else {
      row.unanswered = (row.unanswered || 0) + 1;
    }
    row.attemptedAccuracyPct =
      row.answered > 0 ? Math.round((row.correct / row.answered) * 100) : null;
    row.accuracyPct = row.attemptedAccuracyPct ?? 0;
    map.set(key, row);
  };

  for (const qid of session.questionIds) {
    const q = cachedById?.get(qid);
    if (!q) continue;
    const ans = session.answers[qid];
    const answered = Boolean(ans);
    const isCorrect = Boolean(ans?.isCorrect);
    if (answered) answeredCount += 1;
    if (isCorrect) correctCount += 1;

    bump(byBankMap, q.bankKey, q.bankLabel, answered, isCorrect);
    bump(byDiffMap, q.difficulty, q.difficulty, answered, isCorrect);
    bump(byCatMap, q.category, q.category, answered, isCorrect);

    items.push({
      questionId: q.id,
      bankKey: q.bankKey,
      bankLabel: q.bankLabel,
      learnerSafeCode: q.learnerSafeCode,
      category: q.category,
      difficulty: q.difficulty,
      stem: q.stem,
      options: q.options,
      selectedIndex: ans ? ans.selectedIndex : null,
      correctIndex: q.correctIndex,
      isCorrect,
      status: !answered ? 'unanswered' : isCorrect ? 'correct' : 'incorrect',
      flagged: session.flaggedIds.has(q.id),
      diagnosticTitle: q.diagnosticTitle,
      correctAnswerExplanation: q.correctAnswerExplanation,
      incorrectOptionExplanations: q.incorrectOptionExplanations,
      clinicalManagementImplications: q.clinicalManagementImplications,
      examinationPearl: q.examinationPearl,
      commonExaminationTrap: q.commonExaminationTrap,
      guidelineReferenceIds: q.guidelineReferenceIds,
      trialReferenceIds: q.trialReferenceIds,
    });
  }

  const elapsedSeconds = Math.max(
    1,
    Math.round(
      (Date.parse(session.completedAtIso || new Date().toISOString()) -
        Date.parse(session.startedAtIso)) /
        1000
    )
  );

  const totalQuestions = session.questionIds.length;
  const incorrectCount = Math.max(0, answeredCount - correctCount);
  const unansweredCount = Math.max(0, totalQuestions - answeredCount);
  const wholeBlockScorePct =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const attemptedAccuracyPct =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : null;
  const completedReason: PracticeCompletionReason =
    reason || (answeredCount >= totalQuestions ? 'all_answered' : 'manual_finish');

  return {
    sessionId: session.sessionId,
    preset: session.preset,
    title: session.title,
    mode: session.mode,
    isAdminPreview: false,
    scoredLearnerExamsEnabled: false,
    excludedFromOfficialBoardScore: true,
    totalQuestions,
    answeredCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    scorePct: wholeBlockScorePct,
    wholeBlockScorePct,
    attemptedAccuracyPct,
    completedReason,
    elapsedSeconds,
    completedAtIso: session.completedAtIso || new Date().toISOString(),
    byBank: Array.from(byBankMap.values()),
    byDifficulty: Array.from(byDiffMap.values()),
    byCategory: Array.from(byCatMap.values()),
    items,
    betaNotice: EDUCATIONAL_BETA_NOTICE,
    resultLabel: 'Educational Practice Result',
    isGuestSession: true,
  };
}

/* ============================================================================
 * SERVER-AUTHORITATIVE ADMIN ROLE VERIFICATION & READ-ONLY 9-BANK AUDIT EXPORT
 * ========================================================================== */

export function getServerAdminAuthorizationState(uid: string, email: string): {
  isAuthorizedAdmin: boolean;
  isPrimaryAdmin: boolean;
  role: BetaUserRole;
  accessStatus: BetaAccessStatus;
} {
  const registry = loadRegistry();
  const normalized = normalizeEmail(email);
  if (normalized === PRIMARY_ADMIN_EMAIL) {
    return {
      isAuthorizedAdmin: true,
      isPrimaryAdmin: true,
      role: 'PRIMARY_ADMINISTRATOR',
      accessStatus: 'active',
    };
  }
  const existing = registry.users[uid];
  if (!existing) {
    return {
      isAuthorizedAdmin: false,
      isPrimaryAdmin: false,
      role: 'LEARNER',
      accessStatus: 'active',
    };
  }
  const isDelegated =
    existing.role === 'DELEGATED_ADMINISTRATOR' && existing.accessStatus === 'active';
  return {
    isAuthorizedAdmin: isDelegated,
    isPrimaryAdmin: false,
    role: existing.role,
    accessStatus: existing.accessStatus,
  };
}

const GUIDELINE_LOOKUP = new Map(CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => [g.id, g]));
const TRIAL_LOOKUP = new Map(CARDIOLOGY_TRIALS_REGISTRY.map((t) => [t.id, t]));

export function exportReadOnlyNineBankAuditPayload(): ReadOnlyNineBankAuditExportPayload {
  // Always rebuild index cleanly if needed so latest in-memory draft states are reflected
  const registry = loadRegistry();
  const allQuestions = buildBetaQuestionIndex();
  const audit = getBetaInventoryEligibilityAudit();
  const exportedAtIso = new Date().toISOString();

  const countsByStatus: Record<string, number> = {};
  const bankManifestMap = new Map<UnifiedBankKey, ReadOnlyAuditBankManifest>();
  for (const b of audit.banks) {
    bankManifestMap.set(b.bankKey, {
      bankKey: b.bankKey,
      bankLabel: b.bankLabel,
      targetCount: b.targetCount,
      authoredCount: b.authoredCount,
      completeDraftsCount: b.completeDraftsCount,
      incompleteTemplateCount: b.incompleteTemplatesCount,
      heldForSpecialistReviewCount: b.exclusionReasons.pending_specialist_review || 0,
      guestEligibleCount: b.betaAccessEligibleCount,
      excludedCount: b.excludedCount,
      publishedCount: 0,
      countsByStatus: {},
    });
  }

  const questions: ReadOnlyAuditQuestionRecord[] = allQuestions.map((q) => {
    const evalResult = evaluateQuestionBetaEligibility(q, registry);
    const effectiveStatus = q.isCompleteDraft ? q.workflowStatus || 'Draft' : 'Incomplete Template';

    countsByStatus[effectiveStatus] = (countsByStatus[effectiveStatus] || 0) + 1;
    const bm = bankManifestMap.get(q.bankKey)!;
    bm.countsByStatus[effectiveStatus] = (bm.countsByStatus[effectiveStatus] || 0) + 1;

    const guidelines: ReadOnlyAuditGuidelineReference[] = q.guidelineReferenceIds
      .map((gid): ReadOnlyAuditGuidelineReference | null => {
        const rec = GUIDELINE_LOOKUP.get(gid);
        if (!rec) {
          return {
            id: gid,
            title: gid,
            organization: 'Registry Reference',
            year: '',
          };
        }
        return {
          id: rec.id,
          title: rec.title,
          organization: rec.organization,
          year: String(rec.publicationYear),
          ...(rec.doi ? { doi: rec.doi } : {}),
          ...(rec.recommendationClass ? { recommendationClass: rec.recommendationClass } : {}),
          ...(rec.levelOfEvidence ? { levelOfEvidence: rec.levelOfEvidence } : {}),
        };
      })
      .filter((g): g is ReadOnlyAuditGuidelineReference => g !== null);

    const trials: ReadOnlyAuditTrialReference[] = q.trialReferenceIds
      .map((tid): ReadOnlyAuditTrialReference | null => {
        const rec = TRIAL_LOOKUP.get(tid);
        if (!rec) {
          return {
            id: tid,
            acronym: tid,
            title: tid,
            year: 0,
          };
        }
        return {
          id: rec.id,
          acronym: rec.name,
          title: rec.fullTitle,
          year: rec.publicationYear,
          ...(rec.journal ? { journal: rec.journal } : {}),
          ...(rec.doi ? { doi: rec.doi } : {}),
        };
      })
      .filter((t): t is ReadOnlyAuditTrialReference => t !== null);

    const cleanReviewNotes = q.reviewNotes
      ? q.reviewNotes.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[redacted]')
      : undefined;

    return {
      id: q.id,
      version: q.version,
      bankKey: q.bankKey,
      bankLabel: q.bankLabel,
      workflowStatus: effectiveStatus,
      published: false,
      guestEligible: evalResult.betaAccessEligible,
      guestExclusionReason: evalResult.exclusionReason,
      category: q.category,
      subcategory: q.subcategory,
      difficulty: q.difficulty,
      guidelineFramework: q.guidelineFramework,
      stem: q.stem,
      options: q.options,
      correctIndex: q.correctIndex,
      rationales: {
        correctAnswerExplanation: q.correctAnswerExplanation,
        incorrectOptionExplanations: q.incorrectOptionExplanations,
        pathophysiology: q.pathophysiology,
        clinicalReasoning: q.clinicalReasoning,
        clinicalManagementImplications: q.clinicalManagementImplications,
        examinationPearl: q.examinationPearl,
        commonExaminationTrap: q.commonExaminationTrap,
      },
      references: {
        guidelines,
        trials,
      },
      linkedMediaIds: sanitizeLinkedMediaIds(q.linkedAssetIds),
      ...(cleanReviewNotes ? { reviewNotes: cleanReviewNotes } : {}),
      revisionHistory: q.revisionHistory,
    };
  });

  const heldCount = audit.totalHeldForSpecialistReview;
  const manifest: ReadOnlyNineBankAuditExportPayload['manifest'] = {
    totalBanks: 9,
    totalTarget: 3050,
    totalAuthored: audit.totalAuthored,
    totalCompleteDrafts: audit.totalCompleteDrafts,
    totalIncompleteTemplates: audit.totalIncompleteTemplates,
    totalHeldForSpecialistReview: heldCount,
    totalGuestEligible: audit.totalBetaAccessEligible,
    totalExcluded: audit.totalExcluded,
    totalPublished: 0,
    scoredLearnerExamsEnabled: false,
    countsByStatus,
    countsByExclusionReason: audit.exclusionTotals,
    countsByBank: BANK_ORDER.map((k) => bankManifestMap.get(k)!),
    baselineReconciliation: {
      auditBaselineAuthored: 3050,
      auditBaselineBetaEligible: 2999,
      auditBaselineIncompleteTemplates: 51,
      currentAuthored: audit.totalAuthored,
      currentGuestEligible: audit.totalBetaAccessEligible,
      currentIncompleteTemplates: audit.totalIncompleteTemplates,
      currentHeldForSpecialistReview: heldCount,
      explanation:
        heldCount > 0
          ? `Inventory reconciles exactly to the 3,050-item audit baseline: 51 incomplete templates remain excluded from guest practice, ${heldCount} audited draft items have been revised in Specialist Review and held out of guest practice pending independent specialist clinical sign-off, leaving ${audit.totalBetaAccessEligible} guest-eligible unpublished drafts (2,999 baseline minus ${heldCount} held for specialist review) and 0 published items.`
          : `Inventory matches the 3,050-item audit baseline exactly: 2,999 guest-eligible complete drafts, 51 excluded incomplete templates, and 0 published items.`,
    },
    excludedSensitiveCategories: [
      'personalIdentifiers',
      'credentials',
      'learnerProgress',
      'approvalActorDetails',
      'privateMediaUrls',
    ] as const,
  };

  const questionsSha256 = sha256Hex(JSON.stringify(questions));
  const manifestSha256 = sha256Hex(JSON.stringify(manifest));

  return {
    exportType: 'cardiology_masterclass_9bank_readonly_audit_export',
    schemaVersion: '2.0',
    readOnly: true,
    exportedAtIso,
    checksumAlgorithm: 'SHA-256',
    questionsSha256,
    manifestSha256,
    manifest,
    questions,
  };
}
