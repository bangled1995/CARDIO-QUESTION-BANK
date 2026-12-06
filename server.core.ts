import 'dotenv/config';
import crypto from 'crypto';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { GoogleGenAI, Type } from '@google/genai';
import {
  normalizeCuratedEvidence,
  rankAndFilterEvidence,
  searchSmartEvidencePassages,
  type EvidenceSourceFilter,
} from './src/utils/evidenceRetriever.ts';
import {
  enforceAiDraftGovernance,
  runClinicalQualityChecks,
} from './src/utils/questionQualityControl.ts';
import {
  ESENEPH_TOPICS,
  type CaseEvidenceCitation,
  type CaseExaminerEvaluation,
  type CaseRubricBreakdown,
  type ClinicalTrial,
  type ESENephTopic,
  type EvidenceSourceRecord,
  type GuidelineItem,
  type LabValue,
  type PathologyExaminerAssessment,
  type PathologyExaminerScoreBreakdown,
  QUESTION_TYPE_OPTIONS,
  type Question,
  type QuestionDifficulty,
  type QuestionType,
  type SmartEvidenceRagResponse,
  type TutorCitedEvidence,
  type TutorDemonstratedUnderstanding,
  type TutorDifficulty,
  type TutorTeachingMode,
  type UploadedEvidenceDoc,
} from './src/types/nephrology.ts';
import {
  AI_EXAMINER_DISCLAIMER,
  CANONICAL_CASE_STAGES,
  computeWeightedRubricScore,
  EMPTY_RUBRIC,
  sanitizeClinicalInputForAi,
} from './src/utils/caseExaminer.ts';
import { INITIAL_GUIDELINES } from './src/data/guidelines.ts';
import { INITIAL_TRIALS } from './src/data/trials.ts';
import {
  callGeminiWithRetry,
  formatGeminiUserError,
  GEMINI_CASE_MODEL,
} from './src/utils/geminiRetry.ts';
import {
  loadSurveillanceState,
  runEvidenceSurveillanceCycle,
  sanitizeExternalEvidenceText,
  saveSurveillanceState,
  type UpdateFrequencyHours,
} from './server/evidenceSurveillance.ts';
import {
  controlResumableBatchRunner,
  generateStatelessControlledExpansionBatch,
  getExpansionDashboardStatus,
  getMigrationSourceExport,
  getQuestionBankSummary,
  getQuestionsByIds,
  queryPaginatedQuestions,
  reviewQuestionsInServerStore,
  runSingleControlledExpansionBatch,
  upsertQuestionInServerStore,
} from './server/questionBankStore.ts';
import type { ExpansionBucketId } from './src/types/nephrology.ts';
import {
  CARDIOLOGY_PILOT_BATCH_PLAN,
  explainCardiologyQuestionWithTutor,
  generateCardiologyQuestionBatch,
} from './server/cardiologyQuestionGenerator.ts';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
  CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
} from './src/data/cardiologyCurriculum.ts';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from './src/data/cardiologyGuidelinesRegistry.ts';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from './src/data/cardiologyGuidelineComparisons.ts';
import { CARDIOLOGY_TRIALS_REGISTRY } from './src/data/cardiologyTrialsRegistry.ts';
import type { CardiologyBatchGenerationRequest } from './src/types/cardiology.ts';
import {
  getAdminEcgCatalogPayload,
  getEcgDatasetRegistryPayload,
  getLearnerEcgCaseLibrary,
  getOpaqueEcgWaveformAsset,
  importAdminUploadedEcg,
  importPtbxlRemoteBatch,
  updateAdminEcgCaseRecord,
  type AdminEcgWorkflowAction,
  type AdminUploadEcgRequest,
} from './server/ecgAssetService.ts';
import {
  generateOptionalVivaAiFeedback,
  getAdminEcgDraftsCatalogPayload,
  getPublicEcgExamBankSummary,
  getServerDailyEcgChallenge,
  revealTutorQuestionInServerSession,
  startServerEcgExamSession,
  submitServerEcgExamSession,
  updateServerEcgExamProgress,
} from './server/ecgExamService.ts';
import type {
  EcgExamConfiguration,
  StructuredEcgInterpretation,
} from './src/types/ecg.ts';
import {
  ECG_PILOT_QUESTION_BY_ID,
  ECG_PILOT_QUESTION_DRAFTS,
  getEcgPilotCatalogSummary,
} from './src/data/ecgPilotQuestionDrafts.ts';
import { sanitizeEcgQuestionForPreSubmission } from './src/utils/ecgQuestionGovernance.ts';
import { evaluateEcgMeasurementSubmission } from './src/utils/ecgMeasurementChallenge.ts';
import { generateCardiologyEcgQuestionBatch } from './server/ecgQuestionGenerator.ts';
import type { CardiologyQuestionDifficulty } from './src/types/cardiology.ts';
import type { EcgQuestionDomain } from './src/types/ecg.ts';
import {
  completeUnifiedExamSession,
  createUnifiedExamSession,
  getUnifiedExamCatalog,
  submitUnifiedExamAnswer,
  toggleUnifiedExamFlag,
  UnifiedExamHttpError,
  type CreateUnifiedExamSessionInput,
} from './server/unifiedExamRevisionService.ts';
import {
  completeBetaPracticeSession,
  completePublicGuestSession,
  createBetaInvitation,
  createBetaPracticeSession,
  createPublicGuestSession,
  enforceBetaRateLimit,
  getBetaAggregateAnalytics,
  getBetaInventoryEligibilityAudit,
  getBetaSystemSettingsForAdmin,
  getPublicBetaStatus,
  getPublicGuestStatus,
  issuePublicGuestToken,
  listBetaInvitations,
  listBetaUsersForAdmin,
  listCommunityReportsForTriage,
  listMyCommunityReports,
  listPublicGuestQuestions,
  listSanitizedBetaQuestions,
  performAdminUserAction,
  previewBetaPracticeSessionPool,
  previewPublicGuestSessionPool,
  exportReadOnlyNineBankAuditPayload,
  getServerAdminAuthorizationState,
  redeemBetaInvitation,
  resolveOrRegisterUser,
  revokeBetaInvitation,
  setQuestionClinicalSafetyFlag,
  SharedBetaHttpError,
  submitAccessRequestNote,
  submitBetaSessionAnswer,
  submitCommunityQuestionReport,
  submitPublicGuestSessionAnswer,
  toggleBetaSessionFlag,
  togglePublicGuestSessionFlag,
  triageCommunityReport,
  updateBetaSystemSettings,
  updateOwnUserProfile,
  type AdminUserActionPayload,
} from './server/sharedBetaAccessService.ts';
import type {
  BetaPracticeSessionCreateInput,
  CommunityReportCategory,
  CommunityReportStatus,
} from './src/types/sharedBeta.ts';
import type { UnifiedBankKey } from './src/types/unifiedExam.ts';
import {
  createAdminEchoCase,
  ECHO_MAX_UPLOAD_BYTES,
  getAdminEchoCasesCatalog,
  getEchoDatasetRegistryPayload,
  getLearnerEchoCaseLibrary,
  getPublicEchoModuleSummary,
  importAdminEchoCsvMetadata,
  importAdminEchoSegmentationContours,
  issueEchoStreamTicket,
  parseHttpByteRange,
  resolveEchoAssetForStreaming,
  storeAdminUploadedEchoMedia,
  updateAdminEchoCase,
  verifyEchoStreamTicket,
  type AdminEchoWorkflowAction,
  type CreateAdminEchoCasePayload,
} from './server/echoMediaService.ts';
import type { EchoSegmentationContour } from './src/types/echo.ts';
import {
  createAdminEchoQuestionDraft,
  getAdminEchoQuestionsPayload,
  getLearnerEchoQuestionsPayload,
  getPublicEchoQuestionBankSummary,
  gradeEchoQuestionSubmission,
  updateAdminEchoQuestionRuntime,
  type CreateManualEchoQuestionPayload,
  type ServerEchoQuestionWorkflowAction,
} from './server/echoQuestionService.ts';
import {
  generateCardiologyEchoQuestionBatch,
  type GenerateEchoQuestionBatchInput,
} from './server/echoQuestionGenerator.ts';
import {
  assertNoActiveExamBypassForEchoQuestion,
  getEchoAdminExamReadinessPayload,
  getServerDailyEchoChallenge,
  getServerEchoExamResults,
  getServerEchoExamSession,
  revealTutorEchoExamQuestion,
  startServerEchoExamSession,
  submitServerEchoExamSession,
  updateServerEchoExamProgress,
} from './server/echoExamService.ts';
import { ECHO_EXAM_MODES } from './src/utils/echoExamEngine.ts';
import type { EchoExamConfiguration } from './src/types/echoExamination.ts';
import {
  ANGIO_MAX_UPLOAD_BYTES,
  getAdminAngioCasesPayload,
  getLearnerAngioCasesPayload,
  getPublicAngioMediaSummary,
  issueAngioStreamTicket,
  parseAngioByteRange,
  resolveAngioAssetForStreaming,
  storeAdminUploadedAngioCase,
  updateAdminAngioCaseRecord,
  verifyAngioStreamTicket,
  type AdminAngioCasePatch,
} from './server/angioMediaService.ts';
import {
  getAdminAngioQuestionsPayload,
  getAngioReadinessMetrics,
  getLearnerAngioQuestionsPayload,
  gradeAngioQuestionSubmission,
  updateAdminAngioQuestionRecord,
  type AdminAngioQuestionPatch,
} from './server/angioQuestionService.ts';
import type { AngioProjectionCode } from './src/types/angiography.ts';
import {
  CMR_MAX_UPLOAD_BYTES,
  getAdminCmrCasesPayload,
  getLearnerCmrCasesPayload,
  getPublicCmrMediaSummary,
  issueCmrStreamTicket,
  parseCmrByteRange,
  resolveCmrAssetForStreaming,
  storeAdminUploadedCmrCase,
  updateAdminCmrCaseRecord,
  verifyCmrStreamTicket,
  type AdminCmrCasePatch,
} from './server/cmrMediaService.ts';
import {
  getAdminCmrQuestionsPayload,
  getCmrReadinessMetrics,
  getLearnerCmrQuestionsPayload,
  gradeCmrQuestionSubmission,
  updateAdminCmrQuestionRecord,
  type AdminCmrQuestionPatch,
} from './server/cmrQuestionService.ts';
import type {
  CmrDiagnosticCategory,
  CmrFieldStrengthTesla,
  CmrImagingPlaneCode,
  CmrSequenceCode,
} from './src/types/cmr.ts';
import {
  CT_MAX_UPLOAD_BYTES,
  getAdminCtCasesPayload,
  getLearnerCtCasesPayload,
  getPublicCtMediaSummary,
  issueCtStreamTicket,
  parseCtByteRange,
  resolveCtAssetForStreaming,
  storeAdminUploadedCtCase,
  updateAdminCtCaseRecord,
  verifyCtStreamTicket,
  type AdminCtCasePatch,
} from './server/ctMediaService.ts';
import {
  getAdminCtQuestionsPayload,
  getCtReadinessMetrics,
  getLearnerCtQuestionsPayload,
  gradeCtQuestionSubmission,
  updateAdminCtQuestionRecord,
  type AdminCtQuestionPatch,
} from './server/ctQuestionService.ts';
import type {
  CtAcquisitionModeCode,
  CtDiagnosticCategory,
  CtReconstructionViewCode,
} from './src/types/ct.ts';
import {
  HAEMO_MAX_UPLOAD_BYTES,
  getAdminHaemoCasesPayload,
  getLearnerHaemoCasesPayload,
  getPublicHaemoMediaSummary,
  issueHaemoStreamTicket,
  parseHaemoByteRange,
  resolveHaemoAssetForStreaming,
  storeAdminUploadedHaemoCase,
  updateAdminHaemoCaseRecord,
  verifyHaemoStreamTicket,
  type AdminHaemoCasePatch,
} from './server/haemodynamicsMediaService.ts';
import {
  getAdminHaemoQuestionsPayload,
  getHaemoReadinessMetrics,
  getLearnerHaemoQuestionsPayload,
  gradeHaemoQuestionSubmission,
  updateAdminHaemoQuestionRecord,
  type AdminHaemoQuestionPatch,
} from './server/haemodynamicsQuestionService.ts';
import type {
  HaemodynamicCaseCategory,
  HaemodynamicPressureChannel,
} from './src/types/haemodynamics.ts';
import {
  advanceStageInSession,
  createAdminIntegratedCase,
  createIntegratedSession,
  getAdminIntegratedCasesPayload,
  getAdminIntegratedQuestionsPayload,
  getAuthorisedSessionView,
  getIntegratedReadinessMetrics,
  getLearnerIntegratedCaseLibrary,
  getUserIntegratedAnalytics,
  orderInvestigationInSession,
  submitDifferentialInSession,
  submitQuestionAnswerInSession,
  updateAdminIntegratedCase,
  updateAdminIntegratedQuestion,
  type AdminIntegratedCasePatch,
  type AdminIntegratedQuestionPatch,
  type CreateAdminIntegratedCaseInput,
} from './server/integratedCaseService.ts';
import type {
  DifferentialAssessmentSubmission,
  IntegratedCaseMode,
} from './src/types/integratedClinicalCases.ts';
import {
  getAdminEvidenceGovernancePayload,
  getAlgorithmsPayload,
  getEvidenceDependencyGraphForAdmin,
  getEvidenceQuestionsPayload,
  getEvidenceReadinessMetrics,
  getEvidenceUpdateEventsList,
  getFlashcardsPayload,
  getGuidelinesListPayload,
  getRecommendationsPayload,
  getTrialsListPayload,
  gradeEvidenceQuestionSubmission,
  runManualEvidenceUpdateCheck,
  transitionEvidenceArtifactWorkflow,
  transitionEvidenceUpdateEventStatus,
  verifyDoiMetadataLive,
} from './server/evidenceMasterclassService.ts';
import type { CardiologyContentWorkflowStatus } from './src/types/cardiology.ts';
import type { EvidenceUpdateWorkflowStatus } from './src/types/evidenceMasterclass.ts';
import type {
  ClinicalModalityKey,
  ClinicalReviewPriorityTier,
  ControlledReleaseStageNumber,
  DurableExamType,
  EvidenceSupersessionClassification,
  IncompleteQuestionResolutionStrategy,
  SpecialistReviewActionType,
} from './src/types/productionReadiness.ts';
import {
  auditClinicalMediaLicensing,
  auditIntegratedCaseDependencies,
  detectPersistenceMode,
  reconcileClinicalAssetInventories,
  runNonClinicalCapabilityProbe,
} from './server/productionReadinessAuditService.ts';
import {
  defaultDurableExamManager,
  type DurableSessionQuestionSeed,
} from './server/durableExamSessionService.ts';
import {
  applySpecialistReviewAction,
  attemptReleaseStageTransition,
  buildUnifiedGovernanceBacklog,
  classifyEvidenceSupersessionArtifact,
  getEvidenceSupersessionReviewQueue,
  getIncompleteQuestionQueue,
  getRoleProfileForUser,
  recordIncompleteQuestionDisposition,
  registerClinicalReviewerCredential,
} from './server/specialistGovernanceService.ts';
import {
  buildCardiologyBackupZipBuffer,
  buildProductionReadinessDashboard,
  generateCardiologyBackupBundle,
  getFreeTierResourceMonitoringSnapshot,
  getSchedulerReadinessReport,
  getUnifiedSeedingCatalogOverview,
  recordServerApiRequest,
  runBackupRestoreDryRun,
  runExternalScheduledEvidenceCheck,
  setObservedRateLimitBucketCount,
  type CardiologyBackupBundle,
} from './server/backupAndOperationsService.ts';
import {
  buildGeneralCardiologyAuthoringManifest,
  gradeGeneralCardiologyQuestion,
  queryAdminFullGeneralQuestions,
  queryGeneralCardiologyQuestions,
  updateGeneralCardiologyDraft,
  type AdminDraftUpdatePatch,
} from './server/generalCardiologyBankService.ts';
import {
  getFirebaseAdminAdapterStatus,
  runIsolatedProductionIntegrationTests,
} from './server/firebaseAdminAdapter.ts';
import {
  buildCompleteBackupCoverageReport,
  buildNonDestructiveMigrationPlan,
  buildPhase66ActivationOverview,
  buildPilotSpecialistReviewPack,
  buildSeedingCompletenessAudit,
  confirmCurriculumTargetSelection,
  recordManualDeviceQaConfirmation,
} from './server/productionActivationService.ts';

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '4mb' }));

// Phase 6.5: Global security headers (iframe-compatible; omits X-Frame-Options)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Phase 6.5: Bounded sliding-window general API rate limiter & request observer
const generalApiRateBuckets = new Map<string, number[]>();
const GENERAL_API_MAX_PER_MIN = 240;
app.use('/api', (req, res, next) => {
  recordServerApiRequest('api');
  const key = req.ip || 'unknown';
  const now = Date.now();
  const windowStart = now - 60_000;
  const recent = (generalApiRateBuckets.get(key) || []).filter((ts) => ts > windowStart);
  if (recent.length >= GENERAL_API_MAX_PER_MIN) {
    res.status(429).json({
      error: 'Too many API requests. Please wait briefly before retrying.',
      retryAfterSec: 15,
    });
    return;
  }
  recent.push(now);
  generalApiRateBuckets.set(key, recent);
  if (generalApiRateBuckets.size > 1500) {
    for (const [k, list] of generalApiRateBuckets.entries()) {
      if (list.length === 0 || list[list.length - 1] <= windowStart) {
        generalApiRateBuckets.delete(k);
      }
    }
  }
  setObservedRateLimitBucketCount(generalApiRateBuckets.size);
  next();
});

const BOOTSTRAPPED_ADMIN_EMAIL = 'bangled1995@gmail.com';
const MAX_INITIAL_GENERATE_COUNT = 5;

interface FirebaseClientConfig {
  projectId: string;
  apiKey: string;
  firestoreDatabaseId: string;
}

function loadFirebaseConfig(): FirebaseClientConfig {
  const raw = fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf8');
  return JSON.parse(raw) as FirebaseClientConfig;
}

const firebaseConfig = loadFirebaseConfig();

// Ensure uploads directory exists for admin guideline PDFs and research documents
const uploadsDir = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 80);
    cb(null, `${Date.now()}_${base || 'document'}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.pdf', '.txt', '.md', '.csv', '.json'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, TXT, MD, CSV, and JSON evidence documents are permitted.'));
    }
  },
});

function isGeminiApiKeyConfigured(): boolean {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  return Boolean(
    apiKey &&
      apiKey !== 'MY_GEMINI_API_KEY' &&
      !apiKey.startsWith('YOUR_')
  );
}

function getGeminiClient(): GoogleGenAI {
  if (!isGeminiApiKeyConfigured()) {
    throw new Error('GEMINI_API_KEY is not configured in server environment secrets.');
  }
  const apiKey = process.env.GEMINI_API_KEY!.trim();
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface AuthenticatedUser {
  uid: string;
  email: string;
  idToken: string;
  displayName?: string | null;
  photoUrl?: string | null;
}

function createHttpError(
  message: string,
  statusCode: number,
  extra?: { retryAfterSec?: number; retryable?: boolean }
): Error & { statusCode: number; retryAfterSec?: number; retryable?: boolean } {
  const err = new Error(message) as Error & {
    statusCode: number;
    retryAfterSec?: number;
    retryable?: boolean;
  };
  err.statusCode = statusCode;
  if (extra?.retryAfterSec !== undefined) err.retryAfterSec = extra.retryAfterSec;
  if (extra?.retryable !== undefined) err.retryable = extra.retryable;
  return err;
}

function handleAuthOrRateLimitResponse(error: unknown, res: Response): boolean {
  const errObj = error as Error & {
    statusCode?: number;
    retryAfterSec?: number;
    retryable?: boolean;
  };
  if (errObj?.statusCode === 401 || errObj?.statusCode === 403 || errObj?.statusCode === 429) {
    if (errObj.retryAfterSec) {
      res.setHeader('Retry-After', String(errObj.retryAfterSec));
    }
    res.status(errObj.statusCode).json({
      error: error instanceof Error ? error.message : 'Request not authorized.',
      retryable: Boolean(errObj.retryable),
      ...(errObj.retryAfterSec ? { retryAfterSec: errObj.retryAfterSec } : {}),
    });
    return true;
  }
  return false;
}

async function verifyAuthenticatedUser(req: Request): Promise<AuthenticatedUser> {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const idToken = match?.[1]?.trim();
  if (!idToken) {
    throw createHttpError(
      'Authentication required. Please sign in with your Google account.',
      401
    );
  }

  const lookupRes = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
      signal: AbortSignal.timeout(7000),
    }
  );

  if (!lookupRes.ok) {
    throw createHttpError(
      'Invalid or expired Firebase authentication token. Please sign in again.',
      401
    );
  }

  const lookupJson = (await lookupRes.json()) as {
    users?: {
      localId?: string;
      email?: string;
      emailVerified?: boolean;
      disabled?: boolean;
      displayName?: string;
      photoUrl?: string;
    }[];
  };
  const fbUser = lookupJson.users?.[0];
  if (fbUser?.disabled) {
    throw createHttpError('This user account has been disabled.', 403);
  }
  if (!fbUser?.localId || !fbUser.email || !fbUser.emailVerified) {
    throw createHttpError('Verified Google email account required.', 403);
  }

  return {
    uid: fbUser.localId,
    email: fbUser.email,
    idToken,
    displayName: fbUser.displayName || null,
    photoUrl: fbUser.photoUrl || null,
  };
}

async function verifyAuthorizedAdmin(
  req: Request
): Promise<{ uid: string; email: string }> {
  const { uid, email, idToken } = await verifyAuthenticatedUser(req);

  const serverRole = getServerAdminAuthorizationState(uid, email);
  if (serverRole.accessStatus === 'suspended') {
    throw createHttpError(
      'Forbidden: This account is suspended and cannot access administrator resources.',
      403
    );
  }
  if (serverRole.isAuthorizedAdmin) {
    return { uid, email };
  }

  // Fallback check against isolated Firestore /cardio_admins/{uid} using caller's own Firebase ID token
  const adminDocRes = await fetch(
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      firebaseConfig.projectId
    )}/databases/${encodeURIComponent(firebaseConfig.firestoreDatabaseId)}/documents/cardio_admins/${encodeURIComponent(
      uid
    )}`,
    {
      headers: { Authorization: `Bearer ${idToken}` },
      signal: AbortSignal.timeout(7000),
    }
  );

  if (!adminDocRes.ok) {
    throw createHttpError(
      'Forbidden: Only authorized administrators may access this view or action.',
      403
    );
  }

  return { uid, email };
}

interface GeminiRateLimitRule {
  maxPerMinute: number;
  maxPerHour: number;
  maxConcurrentPerUser?: number;
}

const GEMINI_ENDPOINT_LIMITS = {
  casesDiscuss: { maxPerMinute: 20, maxPerHour: 120, maxConcurrentPerUser: 1 },
  tutorChat: { maxPerMinute: 20, maxPerHour: 120, maxConcurrentPerUser: 1 },
  flashcardsGenerate: { maxPerMinute: 12, maxPerHour: 60, maxConcurrentPerUser: 1 },
  evidenceRagSearch: { maxPerMinute: 15, maxPerHour: 90, maxConcurrentPerUser: 1 },
  questionsGenerate: { maxPerMinute: 10, maxPerHour: 50, maxConcurrentPerUser: 1 },
  casesGenerate: { maxPerMinute: 6, maxPerHour: 30, maxConcurrentPerUser: 1 },
  proposeQuestionUpdate: { maxPerMinute: 15, maxPerHour: 80, maxConcurrentPerUser: 1 },
  expansionRunBatch: { maxPerMinute: 6, maxPerHour: 30, maxConcurrentPerUser: 1 },
  expansionControl: { maxPerMinute: 10, maxPerHour: 40 },
} as const satisfies Record<string, GeminiRateLimitRule>;

const GLOBAL_GEMINI_LIMIT_PER_UID: GeminiRateLimitRule = {
  maxPerMinute: 35,
  maxPerHour: 240,
};

const geminiRateBuckets = new Map<string, number[]>();
const activeGeminiRequestsByKey = new Map<string, number>();

function checkSlidingWindowQuota(
  bucketKey: string,
  rule: GeminiRateLimitRule,
  label: string,
  now: number
): number[] {
  const oneHourAgo = now - 3600_000;
  const oneMinAgo = now - 60_000;
  const existing = (geminiRateBuckets.get(bucketKey) || []).filter((ts) => ts > oneHourAgo);

  const recentMinute = existing.filter((ts) => ts > oneMinAgo);
  if (recentMinute.length >= rule.maxPerMinute) {
    const retryAfterSec = Math.max(1, Math.ceil((recentMinute[0] + 60_000 - now) / 1000));
    throw createHttpError(
      `Rate limit exceeded for ${label} (max ${rule.maxPerMinute} requests/minute). Please wait ${retryAfterSec}s before retrying.`,
      429,
      { retryAfterSec, retryable: true }
    );
  }

  if (existing.length >= rule.maxPerHour) {
    const retryAfterSec = Math.max(1, Math.ceil((existing[0] + 3600_000 - now) / 1000));
    throw createHttpError(
      `Hourly request limit reached for ${label} (max ${rule.maxPerHour} requests/hour). Please try again later.`,
      429,
      { retryAfterSec, retryable: true }
    );
  }

  return existing;
}

function acquireGeminiRateLimit(
  uid: string,
  endpointKey: keyof typeof GEMINI_ENDPOINT_LIMITS,
  label: string
): () => void {
  const rule: GeminiRateLimitRule = GEMINI_ENDPOINT_LIMITS[endpointKey];
  const concKey = `${endpointKey}:${uid}`;
  const currentConc = activeGeminiRequestsByKey.get(concKey) || 0;
  if (rule.maxConcurrentPerUser && currentConc >= rule.maxConcurrentPerUser) {
    throw createHttpError(
      `An AI ${label} request is already running for your account. Please wait for it to finish.`,
      429,
      { retryAfterSec: 3, retryable: true }
    );
  }

  const now = Date.now();
  const epKey = `ep:${endpointKey}:${uid}`;
  const globalKey = `global:${uid}`;
  const epTimestamps = checkSlidingWindowQuota(epKey, rule, label, now);
  const globalTimestamps = checkSlidingWindowQuota(
    globalKey,
    GLOBAL_GEMINI_LIMIT_PER_UID,
    'Gemini AI features',
    now
  );

  epTimestamps.push(now);
  globalTimestamps.push(now);
  geminiRateBuckets.set(epKey, epTimestamps);
  geminiRateBuckets.set(globalKey, globalTimestamps);

  if (geminiRateBuckets.size > 2000) {
    const oneHourAgo = now - 3600_000;
    for (const [k, timestamps] of geminiRateBuckets.entries()) {
      if (timestamps.length === 0 || timestamps[timestamps.length - 1] <= oneHourAgo) {
        geminiRateBuckets.delete(k);
      }
    }
  }

  activeGeminiRequestsByKey.set(concKey, currentConc + 1);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    const next = (activeGeminiRequestsByKey.get(concKey) || 1) - 1;
    if (next <= 0) {
      activeGeminiRequestsByKey.delete(concKey);
    } else {
      activeGeminiRequestsByKey.set(concKey, next);
    }
  };
}

function enrichUploadedDocumentExcerpts(docs: UploadedEvidenceDoc[]): UploadedEvidenceDoc[] {
  return docs.map((d) => {
    const storedName = d.fileUrl.startsWith('/uploads/') ? d.fileUrl.replace('/uploads/', '') : '';
    if (!storedName) return d;
    const safePath = path.resolve(uploadsDir, path.basename(storedName));
    if (!safePath.startsWith(uploadsDir) || !fs.existsSync(safePath)) return d;
    const ext = path.extname(safePath).toLowerCase();
    if (!['.txt', '.md', '.csv', '.json'].includes(ext)) return d;
    try {
      const content = fs.readFileSync(safePath, 'utf8').replace(/\s+/g, ' ').slice(0, 2200);
      return {
        ...d,
        notes: [d.notes, content ? `Document excerpt: ${content}` : ''].filter(Boolean).join(' '),
      };
    } catch {
      return d;
    }
  });
}

async function searchLivePubMedAndCrossref(params: {
  topic: string;
  subtopic?: string;
  evidenceSource: EvidenceSourceFilter;
  clinicalFocus?: string;
}): Promise<{ records: EvidenceSourceRecord[]; notes: string[] }> {
  const notes: string[] = [];
  if (params.evidenceSource === 'Uploaded documents') {
    return { records: [], notes };
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const sourceQualifier =
    params.evidenceSource === 'KDIGO'
      ? 'KDIGO guideline'
      : params.evidenceSource === 'European guidelines'
      ? '(ERA OR ERBP OR EULAR OR UKKA OR European) guideline'
      : params.evidenceSource === 'American guidelines'
      ? '(KDOQI OR ASN OR ACR OR ACC OR AHA) guideline'
      : params.evidenceSource === 'Clinical trials'
      ? '(randomized controlled trial OR clinical trial)'
      : '(guideline OR randomized controlled trial OR consensus)';

  const searchTerms = [params.topic, params.subtopic, params.clinicalFocus, sourceQualifier]
    .filter((s) => Boolean(s && s.trim()))
    .join(' ')
    .slice(0, 220);

  const records: EvidenceSourceRecord[] = [];

  // 1. PubMed E-utilities (esearch + esummary)
  try {
    const esearchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=4&sort=relevance&term=${encodeURIComponent(
      searchTerms
    )}`;
    const esearchRes = await fetch(esearchUrl, { signal: AbortSignal.timeout(6000) });
    if (esearchRes.ok) {
      const esearchData = (await esearchRes.json()) as {
        esearchresult?: { idlist?: string[] };
      };
      const pmids = (esearchData.esearchresult?.idlist || []).slice(0, 4);
      if (pmids.length > 0) {
        const esumUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${pmids.join(
          ','
        )}`;
        const esumRes = await fetch(esumUrl, { signal: AbortSignal.timeout(6000) });
        if (esumRes.ok) {
          const esumData = (await esumRes.json()) as {
            result?: Record<
              string,
              {
                uid?: string;
                title?: string;
                fulljournalname?: string;
                source?: string;
                pubdate?: string;
                articleids?: { idtype?: string; value?: string }[];
              }
            >;
          };
          for (const pmid of pmids) {
            const item = esumData.result?.[pmid];
            if (!item?.title) continue;
            const yearMatch = (item.pubdate || '').match(/\d{4}/);
            const doiEntry = item.articleids?.find((a) => a.idtype === 'doi')?.value;
            records.push({
              id: `pubmed_${pmid}`,
              title: item.title.replace(/\s+/g, ' ').trim(),
              sourceType: 'PubMed Record',
              publicationStatus: 'Peer-Reviewed Published',
              year: yearMatch?.[0] || 'Published',
              publisher: item.fulljournalname || item.source || 'PubMed Indexed Journal',
              url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
              doiOrPmid: doiEntry ? `PMID: ${pmid} · DOI: ${doiEntry}` : `PMID: ${pmid}`,
              lastReviewedDate: todayIso,
              excerpt: `Verified PubMed record retrieved for ${params.topic}: ${item.title}`,
            });
          }
        }
      } else {
        notes.push('Live PubMed query returned 0 matching records for this filter.');
      }
    } else {
      notes.push(`PubMed API returned HTTP ${esearchRes.status}.`);
    }
  } catch (err) {
    notes.push(
      `Live PubMed search unavailable (${err instanceof Error ? err.message : 'timeout'}); relying on curated verified library & uploaded documents.`
    );
  }

  // 2. Crossref Works API
  try {
    const crUrl = `https://api.crossref.org/works?rows=3&select=DOI,title,publisher,published,URL&query=${encodeURIComponent(
      searchTerms
    )}`;
    const crRes = await fetch(crUrl, {
      headers: { 'User-Agent': 'NephrologyMasterclass/1.0 (mailto:admin@nephrologymasterclass.local)' },
      signal: AbortSignal.timeout(6000),
    });
    if (crRes.ok) {
      const crData = (await crRes.json()) as {
        message?: {
          items?: {
            DOI?: string;
            title?: string[];
            publisher?: string;
            published?: { 'date-parts'?: number[][] };
            URL?: string;
          }[];
        };
      };
      for (const item of crData.message?.items || []) {
        const title = item.title?.[0]?.replace(/\s+/g, ' ').trim();
        const doi = item.DOI?.trim();
        if (!title || !doi) continue;
        // Skip duplicate DOI already pulled via PubMed
        if (records.some((r) => r.doiOrPmid.toLowerCase().includes(doi.toLowerCase()))) continue;
        const yr = item.published?.['date-parts']?.[0]?.[0];
        records.push({
          id: `crossref_${doi.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60)}`,
          title,
          sourceType: 'Crossref Record',
          publicationStatus: 'Peer-Reviewed Published',
          year: yr ? String(yr) : 'Published',
          publisher: item.publisher || 'Crossref Indexed Publisher',
          url: item.URL || `https://doi.org/${doi}`,
          doiOrPmid: `DOI: ${doi}`,
          lastReviewedDate: todayIso,
          excerpt: `Verified Crossref bibliographic record retrieved for ${params.topic}: ${title}`,
        });
      }
    }
  } catch (err) {
    notes.push(
      `Live Crossref lookup unavailable (${err instanceof Error ? err.message : 'timeout'}).`
    );
  }

  return { records, notes };
}

// Per-admin duplicate-request & rate-limit guards
const activeGenerationUids = new Set<string>();
const lastGenerationAtByUid = new Map<string, number>();
const processedRequestKeys = new Map<string, number>();

// Serve uploaded guideline PDFs and research documents
app.use('/uploads', express.static(uploadsDir));

// Upload endpoint for admin evidence management (verified admin required BEFORE multer handles files)
app.post('/api/documents/upload', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(401).json({
      error: err instanceof Error ? err.message : 'Administrator authorization required.',
    });
    return;
  }

  upload.single('file')(req, res, (err: unknown) => {
    if (err) {
      const message = err instanceof Error ? err.message : 'File upload failed.';
      res.status(400).json({ error: message });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: 'No document file received.' });
      return;
    }
    res.json({
      fileName: req.file.originalname,
      storedName: req.file.filename,
      fileUrl: `/uploads/${req.file.filename}`,
      fileSizeBytes: req.file.size,
    });
  });
});

app.get('/api/health', (_req: Request, res: Response) => {
  const ecgSummary = getEcgPilotCatalogSummary();
  const echoSummary = getPublicEchoModuleSummary();
  const echoQSummary = getPublicEchoQuestionBankSummary(isGeminiApiKeyConfigured());
  const angioSummary = getPublicAngioMediaSummary();
  const angioReadiness = getAngioReadinessMetrics();
  const cmrSummary = getPublicCmrMediaSummary();
  const cmrReadiness = getCmrReadinessMetrics();
  const ctSummary = getPublicCtMediaSummary();
  const ctReadiness = getCtReadinessMetrics();
  const haemoSummary = getPublicHaemoMediaSummary();
  const haemoReadiness = getHaemoReadinessMetrics();
  const integratedReadiness = getIntegratedReadinessMetrics();
  const evidenceReadiness = getEvidenceReadinessMetrics();
  res.json({
    ok: true,
    status: 'healthy',
    app: 'Cardiology Masterclass',
    phase: 2,
    ecgPhase: '3D',
    echoPhase: echoSummary.echoPhase,
    echoCalculationLabPhase: '4C',
    echoQuestionBankPhase: '4D',
    echoExaminationPhase: '4E',
    angioPhase: angioSummary.angioPhase,
    angioAuthenticCasesCount: angioSummary.totalCases,
    angioAuthenticMediaAssetsCount: angioSummary.totalAssets,
    angioVideoAssetsCount: angioSummary.videoAssetsCount,
    angioImageAssetsCount: angioSummary.imageAssetsCount,
    angioPilotStorageBytes: angioSummary.totalStorageBytes,
    angioPublishedCasesCount: angioSummary.publishedCasesCount,
    angioPilotQuestionsCount: angioReadiness.draftQuestionsAuthored,
    angioPilotCompleteDraftsCount: angioReadiness.completeDraftQuestionsCount,
    angioPilotIncompleteTemplatesCount: angioReadiness.incompleteQuestionTemplatesCount,
    angioPublishedQuestionsCount: angioReadiness.publishedQuestionsCount,
    angioBlueprintTargetQuestions: angioReadiness.blueprintTargetQuestions,
    cmrPhase: cmrSummary.cmrPhase,
    cmrAuthenticCasesCount: cmrSummary.totalCases,
    cmrAuthenticMediaAssetsCount: cmrSummary.totalAssets,
    cmrCineLoopsCount: cmrSummary.cineLoopsCount,
    cmrStaticImagesCount: cmrSummary.staticImagesCount,
    cmrPilotStorageBytes: cmrSummary.totalStorageBytes,
    cmrSamePatientMultiSequenceCount: cmrSummary.samePatientMultiSequenceCasesCount,
    cmrPublishedCasesCount: cmrSummary.publishedCasesCount,
    cmrPilotQuestionsCount: cmrReadiness.authoredQuestionsCount,
    cmrPilotCompleteDraftsCount: cmrReadiness.completeDraftQuestionsCount,
    cmrPilotIncompleteTemplatesCount: cmrReadiness.incompleteQuestionTemplatesCount,
    cmrPublishedQuestionsCount: cmrReadiness.publishedQuestionsCount,
    cmrBlueprintTargetQuestions: cmrReadiness.blueprintTargetQuestions,
    ctPhase: ctSummary.ctPhase,
    ctAuthenticCasesCount: ctSummary.totalCases,
    ctAuthenticMediaAssetsCount: ctSummary.totalAssets,
    ctCineLoopsCount: ctSummary.cineLoopsCount,
    ctStaticImagesCount: ctSummary.staticImagesCount,
    ctPilotStorageBytes: ctSummary.totalStorageBytes,
    ctSamePatientMultiViewCount: ctSummary.samePatientMultiViewCasesCount,
    ctPublishedCasesCount: ctSummary.publishedCasesCount,
    ctPilotQuestionsCount: ctReadiness.authoredQuestionsCount,
    ctPilotCompleteDraftsCount: ctReadiness.completeDraftQuestionsCount,
    ctPilotIncompleteTemplatesCount: ctReadiness.incompleteQuestionTemplatesCount,
    ctPublishedQuestionsCount: ctReadiness.publishedQuestionsCount,
    ctBlueprintTargetQuestions: ctReadiness.blueprintTargetQuestions,
    haemodynamicsPhase: haemoSummary.haemodynamicsPhase,
    haemodynamicsAuthenticCasesCount: haemoSummary.totalCases,
    haemodynamicsAuthenticMediaAssetsCount: haemoSummary.totalAssets,
    haemodynamicsStaticImagesCount: haemoSummary.staticImagesCount,
    haemodynamicsSchematicWaveformsCount: haemoReadiness.educationalSchematicRecordingsCount,
    haemodynamicsPilotStorageBytes: haemoSummary.totalStorageBytes,
    haemodynamicsPublishedCasesCount: haemoSummary.publishedCasesCount,
    haemodynamicsPilotQuestionsCount: haemoReadiness.authoredQuestionsCount,
    haemodynamicsPilotCompleteDraftsCount: haemoReadiness.completeDraftQuestionsCount,
    haemodynamicsPilotIncompleteTemplatesCount: haemoReadiness.incompleteQuestionTemplatesCount,
    haemodynamicsPublishedQuestionsCount: haemoReadiness.publishedQuestionsCount,
    haemodynamicsBlueprintTargetQuestions: haemoReadiness.blueprintTargetQuestions,
    integratedCasesPhase: '5E',
    integratedCasesTotalCount: integratedReadiness.totalIntegratedCases,
    integratedCasesTypeACount: integratedReadiness.authenticSamePatientLongitudinalCases,
    integratedCasesTypeBCount: integratedReadiness.constructedMultimodalityCases,
    integratedCasesTypeCCount: integratedReadiness.fullyConstructedCases,
    integratedCasesPublishedCount: integratedReadiness.publishedCases,
    integratedQuestionsAuthoredCount: integratedReadiness.authoredQuestions,
    integratedQuestionsCompleteDraftsCount: integratedReadiness.completeDrafts,
    integratedQuestionsIncompleteTemplatesCount: integratedReadiness.incompleteTemplates,
    integratedQuestionsPublishedCount: integratedReadiness.publishedQuestions,
    integratedBlueprintTargetQuestions: integratedReadiness.blueprintTargetQuestions,
    echoExamModesCount: ECHO_EXAM_MODES.length,
    echoStarterTierPersistenceMode: 'starter_tier_limited_preview',
    databaseId: firebaseConfig.firestoreDatabaseId,
    collectionNamespace: 'cardio_*',
    liveDbWritesEnabled: true,
    curriculumCategories: CARDIOLOGY_CURRICULUM_DOMAINS.length,
    headlineTargetQuestions: CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
    categoryTargetSum: CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
    verifiedGuidelinesCount: CARDIOLOGY_GUIDELINES_REGISTRY.length,
    verifiedTrialsCount: CARDIOLOGY_TRIALS_REGISTRY.length,
    verifiedComparisonsCount: CARDIOLOGY_GUIDELINE_COMPARISONS.length,
    evidencePhase: '6',
    evidenceRecommendationsCount: evidenceReadiness.verifiedRecommendationSummaries,
    evidenceAlgorithmsCount: evidenceReadiness.clinicalAlgorithms,
    evidenceFlashcardsCount: evidenceReadiness.evidenceFlashcards,
    evidencePilotQuestionsCount: evidenceReadiness.evidenceQuestions,
    evidencePilotCompleteDraftsCount: evidenceReadiness.completeDrafts,
    evidencePilotIncompleteTemplatesCount: evidenceReadiness.incompleteTemplates,
    evidencePublishedItemsCount: evidenceReadiness.publishedItems,
    evidenceSchedulerStatus: evidenceReadiness.schedulerConfigurationStatus,
    productionReadinessPhase: '6.5',
    productionActivationPhase: '6.6',
    persistenceMode: detectPersistenceMode(),
    scoredLearnerExamsEnabled: detectPersistenceMode() === 'production_backend_verified',
    adminSdkPackageInstalled: getFirebaseAdminAdapterStatus().adminSdkPackageInstalled,
    adminSdkCredentialsConfigured: getFirebaseAdminAdapterStatus().credentialsConfigured,
    backupCompleteness: buildCompleteBackupCoverageReport().backupCompleteness,
    protectedSeedingModulesCount: buildSeedingCompletenessAudit().phase66ModuleCount,
    reconciledAuthenticCasesCount: reconcileClinicalAssetInventories().totalAuthoritativeCases,
    reconciledAuthenticAssetsCount: reconcileClinicalAssetInventories().totalAuthoritativeAssets,
    reconciledCmrAssetsCount: cmrSummary.totalAssets,
    reconciledCtAssetsCount: ctSummary.totalAssets,
    overallProductionReady: false,
    ecgPilotDraftsCount: ecgSummary.totalQuestions,
    ecgPilotCompleteDraftsCount: ecgSummary.completeDraftCount,
    ecgPilotIncompleteTemplatesCount: ecgSummary.incompleteTemplateCount,
    ecgPilotPublishedCount: ecgSummary.publishedCount,
    echoAuthenticRecordingsCount: echoSummary.authenticRecordingsCount,
    echoAuthenticCasesCount: echoSummary.authenticCasesCount,
    echoCineLoopCount: echoSummary.cineLoopCount,
    echoStaticImageCount: echoSummary.staticImageCount,
    echoPilotStorageBytes: echoSummary.pilotStorageBytes,
    echoPublishedCasesCount: echoSummary.publishedCasesCount,
    echoTargetQuestions: echoSummary.targetEchoQuestions,
    echoPilotQuestionsCount: echoQSummary.totalAuthoredQuestions,
    echoPilotCompleteDraftsCount: echoQSummary.completeDraftCount,
    echoPilotIncompleteTemplatesCount: echoQSummary.incompleteTemplateCount,
    echoPilotPublishedQuestionsCount: echoQSummary.publishedCount,
    geminiConfigured: isGeminiApiKeyConfigured(),
    caseModel: GEMINI_CASE_MODEL,
    qbankSourceMode: process.env.VITE_QBANK_SOURCE_MODE === 'legacy' ? 'legacy' : 'firestore',
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Cardiology Phase 2: Read-only verified guideline, comparison, trial & pilot plan registry metadata
app.get('/api/cardiology/registries', (_req: Request, res: Response) => {
  res.json({
    curriculumCategories: CARDIOLOGY_CURRICULUM_DOMAINS.length,
    headlineTargetQuestions: CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
    categoryTargetSum: CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
    verifiedGuidelinesCount: CARDIOLOGY_GUIDELINES_REGISTRY.length,
    activeGuidelinesCount: CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded).length,
    supersededGuidelinesCount: CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => g.superseded).length,
    verifiedComparisonsCount: CARDIOLOGY_GUIDELINE_COMPARISONS.length,
    verifiedTrialsCount: CARDIOLOGY_TRIALS_REGISTRY.length,
    pilotBatchPlan: CARDIOLOGY_PILOT_BATCH_PLAN,
    pilotTotalTarget: CARDIOLOGY_PILOT_BATCH_PLAN.reduce((s, p) => s + p.target, 0),
    geminiConfigured: isGeminiApiKeyConfigured(),
    model: GEMINI_CASE_MODEL,
  });
});

// Cardiology Phase 2: Admin-only AI Question Generator (strictly unpublished Draft output)
app.post('/api/cardiology/generate-questions', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);
    releaseRateLimit = acquireGeminiRateLimit(
      admin.uid,
      'questionsGenerate',
      'Cardiology question generation'
    );

    const body = (req.body || {}) as {
      request?: CardiologyBatchGenerationRequest;
      existingStems?: { id: string; clinicalVignette: string; title: string }[];
    };

    const genReq = body.request;
    if (!genReq || !genReq.category) {
      res.status(400).json({ error: 'A valid Cardiology generation request with category is required.' });
      return;
    }

    const requestedCount = Number(genReq.count ?? 5);
    if (!Number.isInteger(requestedCount) || requestedCount < 1 || requestedCount > 10) {
      res.status(400).json({
        error: 'Batch size must be an integer between 1 and 10 (default 5) to maintain free-tier reliability and specialist review discipline.',
      });
      return;
    }

    if (!isGeminiApiKeyConfigured()) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in server environment secrets. Add a valid Gemini API key to generate specialist-level Cardiology draft batches.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    const ai = getGeminiClient();
    const result = await generateCardiologyQuestionBatch({
      ai,
      request: {
        ...genReq,
        count: requestedCount,
      },
      actorUid: admin.uid,
      actorEmail: admin.email,
      existingStems: Array.isArray(body.existingStems) ? body.existingStems.slice(0, 150) : [],
    });

    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const formatted = formatGeminiUserError(err, 'generate-questions');
    const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
    res.status(status).json({
      error: (err as Error & { statusCode?: number }).statusCode
        ? (err as Error).message
        : formatted.userMessage,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// Cardiology Phase 2: Authenticated Learner AI Tutor Explanation Endpoint
app.post('/api/cardiology/tutor-explain', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const learner = await verifyAuthenticatedUser(req);
    releaseRateLimit = acquireGeminiRateLimit(learner.uid, 'tutorChat', 'Cardiology AI Tutor');

    const body = (req.body || {}) as {
      question?: {
        category: string;
        clinicalVignette: string;
        options: string[];
        correctIndex: number;
        selectedIndex: number;
        correctAnswerExplanation: string;
      };
      learnerQuestion?: string;
    };

    if (!body.question?.clinicalVignette || !Array.isArray(body.question.options)) {
      res.status(400).json({ error: 'Valid question context is required for AI Tutor explanation.' });
      return;
    }

    if (!isGeminiApiKeyConfigured()) {
      res.status(503).json({
        error:
          'AI Tutor is awaiting server GEMINI_API_KEY configuration. Full structured explanations, ESC vs ACC/AHA comparisons, and landmark trial summaries remain available below.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    const ai = getGeminiClient();
    const result = await explainCardiologyQuestionWithTutor({
      ai,
      question: body.question,
      learnerQuestion:
        typeof body.learnerQuestion === 'string' ? body.learnerQuestion.slice(0, 600) : undefined,
    });

    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const formatted = formatGeminiUserError(err, 'tutor');
    const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
    res.status(status).json({
      error: (err as Error & { statusCode?: number }).statusCode
        ? (err as Error).message
        : formatted.userMessage,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// =========================================================================
// CARDIOLOGY PHASE 3B: AUTHENTIC CLINICAL ECG DATASET & OPAQUE ASSET ROUTES
// =========================================================================

// Public/Learner-safe verified ECG dataset registry & non-sensitive pilot counters
app.get('/api/cardiology/ecg-datasets', (_req: Request, res: Response) => {
  try {
    res.json(getEcgDatasetRegistryPayload());
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load ECG dataset registry.',
    });
  }
});

// Learner-safe ECG Case Library (ONLY published cases unless verified Admin requests preview)
app.get('/api/cardiology/ecg-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished clinical ECG recordings.',
        });
        return;
      }
    }

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerEcgCaseLibrary({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Cardiology ECG Case Library.',
    });
  }
});

// Opaque ECG Waveform Asset Delivery (403 for unpublished recordings unless verified Admin Bearer token)
app.get('/api/cardiology/ecg-assets/:assetId', async (req: Request, res: Response) => {
  try {
    const assetId = String(req.params.assetId || '').trim();
    let isAdminCaller = false;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }

    const payload = getOpaqueEcgWaveformAsset(assetId, { isAdmin: isAdminCaller });
    res.setHeader('Cache-Control', isAdminCaller ? 'private, no-store' : 'private, max-age=3600');
    res.json(payload);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to retrieve ECG waveform asset.',
    });
  }
});

// Admin-only full protected ECG catalog (includes originalRecordId, SCP codes, QC reports, import history)
app.get('/api/cardiology/admin/ecg-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminEcgCatalogPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load admin ECG catalog.',
    });
  }
});

// Admin-only ECG Importer (supports WFDB .hea+.dat upload, JSON upload, or controlled PhysioNet PTB-XL batch)
app.post(
  '/api/cardiology/admin/ecg-import',
  express.json({ limit: '8mb' }),
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const body = (req.body || {}) as {
        mode?: 'upload' | 'physionet_ptbxl_batch';
        upload?: AdminUploadEcgRequest;
        recordPaths?: string[];
        category?: string;
        difficulty?: string;
      };

      if (body.mode === 'physionet_ptbxl_batch') {
        const result = await importPtbxlRemoteBatch({
          recordPaths: Array.isArray(body.recordPaths) ? body.recordPaths : [],
          category: body.category as AdminUploadEcgRequest['category'],
          difficulty: body.difficulty as AdminUploadEcgRequest['difficulty'],
          actorEmail: admin.email,
          actorUid: admin.uid,
        });
        res.status(result.imported.length > 0 ? 201 : 422).json(result);
        return;
      }

      if (body.mode === 'upload' && body.upload) {
        const result = await importAdminUploadedEcg({
          request: body.upload,
          actorEmail: admin.email,
          actorUid: admin.uid,
        });
        res.status(201).json(result);
        return;
      }

      res.status(400).json({
        error: 'Specify import mode "upload" (with upload payload) or "physionet_ptbxl_batch" (with recordPaths).',
      });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'ECG import failed.',
      });
    }
  }
);

// Admin-only Specialist Review Workflow & Metadata Update for ECG cases
app.patch('/api/cardiology/admin/ecg-cases/:caseId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const caseId = String(req.params.caseId || '').trim();
    const body = (req.body || {}) as {
      action?: AdminEcgWorkflowAction;
      patch?: {
        category?: AdminUploadEcgRequest['category'];
        pilotCategory?: AdminUploadEcgRequest['pilotCategory'];
        rhythmTag?: string;
        difficulty?: AdminUploadEcgRequest['difficulty'];
        linkedQuestionId?: string;
        reviewNotes?: string;
      };
    };

    if (!body.action) {
      res.status(400).json({ error: 'A valid specialist workflow action is required.' });
      return;
    }

    const updated = updateAdminEcgCaseRecord({
      caseId,
      action: body.action,
      actorEmail: admin.email,
      actorUid: admin.uid,
      patch: body.patch,
    });
    res.json({ record: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update ECG case workflow.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 3C: CLINICAL ECG QUESTION BANK PRE-SUBMIT, GRADING & AI
// =========================================================================

// Strictly sanitized pre-submission ECG questions (ZERO answer keys, spoilers, or unpublished items for learners)
app.get('/api/cardiology/ecg-questions/pre-submit', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = req.query.includeDrafts === 'true';
    let isAdminCaller = false;
    if (wantsDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished ECG question drafts.',
        });
        return;
      }
    }

    const summary = getEcgPilotCatalogSummary();
    const eligible = isAdminCaller && wantsDrafts
      ? ECG_PILOT_QUESTION_DRAFTS
      : ECG_PILOT_QUESTION_DRAFTS.filter((q) => q.published === true && q.workflowStatus === 'Published');

    const sanitized = eligible.map((q) => sanitizeEcgQuestionForPreSubmission(q, []));
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      questions: sanitized,
      publishedCount: summary.publishedCount,
      draftCatalogCount: summary.totalQuestions,
      completeDraftCount: summary.completeDraftCount,
      incompleteTemplateCount: summary.incompleteTemplateCount,
      isAdminPreview: isAdminCaller && wantsDrafts,
    });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load ECG pre-submission questions.',
    });
  }
});

// Post-submission ECG grading & specialist explanation reveal (blocks unpublished items unless verified admin)
app.post('/api/cardiology/ecg-questions/:id/grade', async (req: Request, res: Response) => {
  try {
    const qId = String(req.params.id || '').trim();
    const record = ECG_PILOT_QUESTION_BY_ID[qId];
    if (!record) {
      res.status(404).json({ error: `ECG question "${qId}" not found in pilot catalog.` });
      return;
    }

    const isPublished = record.published === true && record.workflowStatus === 'Published';
    if (!isPublished) {
      try {
        await verifyAuthorizedAdmin(req);
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Access denied: unpublished ECG questions cannot be graded or revealed to learners.',
        });
        return;
      }
    }

    const body = (req.body || {}) as {
      selectedIndex?: number;
      measurementValue?: number;
    };

    const hasValidOption =
      typeof body.selectedIndex === 'number' &&
      Number.isInteger(body.selectedIndex) &&
      body.selectedIndex >= 0 &&
      body.selectedIndex <= 4;

    const measurementEvaluation =
      record.measurementChallenge && typeof body.measurementValue === 'number'
        ? evaluateEcgMeasurementSubmission({
            spec: record.measurementChallenge,
            learnerValue: body.measurementValue,
          })
        : null;

    if (!hasValidOption && !measurementEvaluation) {
      res.status(400).json({
        error: 'Provide a valid selectedIndex (0-4) or numerical measurementValue to submit.',
      });
      return;
    }

    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      questionId: record.id,
      isCorrect: hasValidOption ? body.selectedIndex === record.correctIndex : measurementEvaluation?.passed ?? null,
      correctIndex: record.correctIndex,
      title: record.title,
      ecgCategory: record.ecgCategory,
      category: record.category,
      subcategory: record.subcategory,
      correctAnswerExplanation: record.correctAnswerExplanation,
      incorrectOptionExplanations: record.incorrectOptionExplanations,
      pathophysiology: record.pathophysiology,
      clinicalManagementImplications: record.clinicalManagementImplications,
      examinationPearl: record.examinationPearl,
      commonExaminationTrap: record.commonExaminationTrap,
      structuredEcgInterpretation: record.structuredEcgInterpretation,
      guidelineReferences: record.guidelineReferences,
      guidelineComparisonId: record.guidelineComparisonId,
      trialReferenceIds: record.trialReferenceIds,
      measurementEvaluation,
    });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to grade ECG question submission.',
    });
  }
});

// Optional Admin-Only Server-Side AI-Assisted ECG Question Draft Generator (never required for Phase 3C)
app.post('/api/cardiology/generate-ecg-questions', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);
    releaseRateLimit = acquireGeminiRateLimit(
      admin.uid,
      'questionsGenerate',
      'Cardiology ECG draft generation'
    );

    const body = (req.body || {}) as {
      caseId?: string;
      domain?: EcgQuestionDomain;
      difficulty?: CardiologyQuestionDifficulty;
      count?: number;
      specialistWaveformNotes?: string;
      clinicalFocus?: string;
    };

    const requestedCount = Number(body.count ?? 5);
    if (!Number.isInteger(requestedCount) || requestedCount < 1 || requestedCount > 10) {
      res.status(400).json({
        error: 'Batch size must be an integer between 1 and 10 (default 5).',
      });
      return;
    }

    const catalog = getAdminEcgCatalogPayload();
    const linkedCase = catalog.cases.find((c) => c.caseId === body.caseId);
    if (!linkedCase) {
      res.status(404).json({
        error: 'Specify a valid imported authentic ECG caseId from the Admin ECG Catalog.',
      });
      return;
    }

    if (!isGeminiApiKeyConfigured()) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured in server environment secrets. Phase 3C manual authoring and the 60-item specialist draft catalog operate fully without Gemini API access.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    const validDomain: EcgQuestionDomain =
      body.domain === 'diagnosis' || body.domain === 'measurement' || body.domain === 'management'
        ? body.domain
        : 'diagnosis';

    const ai = getGeminiClient();
    const result = await generateCardiologyEcgQuestionBatch({
      ai,
      request: {
        linkedCase,
        domain: validDomain,
        difficulty: body.difficulty || 'Advanced',
        count: requestedCount,
        specialistWaveformNotes:
          typeof body.specialistWaveformNotes === 'string'
            ? body.specialistWaveformNotes.slice(0, 1500)
            : undefined,
        clinicalFocus:
          typeof body.clinicalFocus === 'string' ? body.clinicalFocus.slice(0, 400) : undefined,
      },
      actorUid: admin.uid,
      actorEmail: admin.email,
      existingQuestions: ECG_PILOT_QUESTION_DRAFTS,
    });

    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const formatted = formatGeminiUserError(err, 'generate-questions');
    const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
    res.status(status).json({
      error: (err as Error & { statusCode?: number }).statusCode
        ? (err as Error).message
        : formatted.userMessage,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// =========================================================================
// CARDIOLOGY PHASE 3D: ECG EXAMINATIONS, SECURITY GATE, DAILY & VIVA ROUTES
// =========================================================================

// Public non-sensitive ECG bank summary counters (ZERO answer keys, titles, or draft payloads)
app.get('/api/cardiology/ecg-bank-summary', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getPublicEcgExamBankSummary());
});

// Admin-only full 60-draft catalog endpoint (keeps answer keys completely out of learner JS bundles)
app.get('/api/cardiology/admin/ecg-drafts', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminEcgDraftsCatalogPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load admin ECG draft catalog.',
    });
  }
});

// Start authenticated server-tracked ECG Examination session (persisted deadline + server-side option permutation)
app.post('/api/cardiology/ecg-exams/start', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const body = (req.body || {}) as {
      config?: EcgExamConfiguration;
      allowAdminPreview?: boolean;
      priorityQuestionIds?: string[];
      weakCategories?: string[];
    };

    if (!body.config || !body.config.modeId) {
      res.status(400).json({ error: 'A valid ECG examination configuration is required.' });
      return;
    }

    let isAdminCaller = false;
    if (body.allowAdminPreview) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished ECG drafts in examination mode.',
        });
        return;
      }
    }

    const started = startServerEcgExamSession({
      userId: caller.uid,
      isAdminCaller,
      allowAdminPreview: Boolean(body.allowAdminPreview && isAdminCaller),
      config: body.config,
      priorityQuestionIds: Array.isArray(body.priorityQuestionIds)
        ? body.priorityQuestionIds.slice(0, 60)
        : [],
      weakCategories: Array.isArray(body.weakCategories) ? body.weakCategories.slice(0, 20) : [],
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(started);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to start ECG examination session.',
    });
  }
});

// Persist active ECG examination progress (never discloses answers or explanations)
app.patch('/api/cardiology/ecg-exams/:sessionId/progress', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as {
      currentIndex?: number;
      selectedDisplayAnswers?: Record<string, number>;
      measurementInputs?: Record<string, number>;
      confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
      flaggedIds?: string[];
      timeSpentByQuestionSec?: Record<string, number>;
    };

    const progress = updateServerEcgExamProgress({
      sessionId,
      userId: caller.uid,
      isAdminCaller,
      ...body,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(progress);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to persist ECG examination progress.',
    });
  }
});

// Tutor Mode per-question reveal ONLY (strictly HTTP 403 in Examination Mode prior to final submission)
app.post('/api/cardiology/ecg-exams/:sessionId/reveal', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as {
      questionId?: string;
      selectedDisplayIndex?: number;
      measurementValue?: number;
    };

    if (!body.questionId || typeof body.selectedDisplayIndex !== 'number') {
      res.status(400).json({ error: 'questionId and selectedDisplayIndex (0-4) are required.' });
      return;
    }

    const revealed = revealTutorQuestionInServerSession({
      sessionId,
      questionId: body.questionId,
      userId: caller.uid,
      isAdminCaller,
      selectedDisplayIndex: body.selectedDisplayIndex,
      measurementValue: body.measurementValue,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(revealed);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to reveal question explanation.',
    });
  }
});

// Submit and grade ECG examination session terminally (reveals scores & explanations ONLY after submit)
app.post('/api/cardiology/ecg-exams/:sessionId/submit', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as {
      selectedDisplayAnswers?: Record<string, number>;
      measurementInputs?: Record<string, number>;
      confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
      flaggedIds?: string[];
      timeSpentByQuestionSec?: Record<string, number>;
      autoExpired?: boolean;
    };

    const graded = submitServerEcgExamSession({
      sessionId,
      userId: caller.uid,
      isAdminCaller,
      ...body,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(graded);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to submit ECG examination session.',
    });
  }
});

// Deterministic Daily ECG Challenge (zero scheduled jobs, zero AI, strictly sanitized pre-submit)
app.get('/api/cardiology/ecg-daily', async (req: Request, res: Response) => {
  try {
    const wantsPreview = req.query.adminPreview === 'true';
    let isAdminCaller = false;
    if (wantsPreview) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished Daily ECG Challenge drafts.',
        });
        return;
      }
    }

    const dateKey = typeof req.query.dateKey === 'string' ? req.query.dateKey : undefined;
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getServerDailyEcgChallenge({
        dateKey,
        isAdminCaller,
        allowAdminPreview: wantsPreview && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Daily ECG Challenge.',
    });
  }
});

// Optional AI Educational Viva Feedback (strictly optional — returns 503 honestly when GEMINI_API_KEY absent)
app.post('/api/cardiology/ecg-viva/feedback', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const learner = await verifyAuthenticatedUser(req);
    if (!isGeminiApiKeyConfigured()) {
      res.status(503).json({
        error:
          'Optional AI Viva feedback requires server GEMINI_API_KEY configuration. Full deterministic rubric scoring and side-by-side specialist comparison remain available without AI.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(learner.uid, 'tutorChat', 'Structured ECG Viva feedback');

    const body = (req.body || {}) as {
      ecgCaseCode?: string;
      learnerInterpretation?: StructuredEcgInterpretation;
      specialistInterpretation?: StructuredEcgInterpretation;
    };

    if (!body.ecgCaseCode || !body.learnerInterpretation || !body.specialistInterpretation) {
      res.status(400).json({
        error: 'ecgCaseCode, learnerInterpretation, and specialistInterpretation are required.',
      });
      return;
    }

    const ai = getGeminiClient();
    const feedback = await generateOptionalVivaAiFeedback({
      ai,
      model: GEMINI_CASE_MODEL,
      ecgCaseCode: body.ecgCaseCode.slice(0, 64),
      learnerInterpretation: body.learnerInterpretation,
      specialistInterpretation: body.specialistInterpretation,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      feedback,
      disclaimer:
        'Educational feedback only — verify all clinical ECG interpretations against ESC and ACC/AHA guidelines.',
    });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const formatted = formatGeminiUserError(err, 'tutor');
    const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
    res.status(status).json({
      error: (err as Error & { statusCode?: number }).statusCode
        ? (err as Error).message
        : formatted.userMessage,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// =========================================================================
// CARDIOLOGY PHASE 4A/4B: ECHOCARDIOGRAPHY DATASET, MEDIA & GOVERNANCE API
// =========================================================================

const echoMemoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: ECHO_MAX_UPLOAD_BYTES },
});

// Public honest Echocardiography module summary
app.get('/api/cardiology/echo-summary', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getPublicEchoModuleSummary());
});

// Public/Learner-safe Verified Echo Dataset Registry & pilot storage counters
app.get('/api/cardiology/echo-datasets', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getEchoDatasetRegistryPayload());
});

// Learner-safe Echo Case Library (strictly published & answer-free unless verified Admin requests preview)
app.get('/api/cardiology/echo-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorisation is required to preview unpublished echocardiography cases.',
        });
        return;
      }
    }

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerEchoCaseLibrary({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Echo Case Library.',
    });
  }
});

// Issue short-lived (120s), single-asset HMAC-SHA256 streaming ticket for native <video> HTTP Range playback
// Never places Firebase ID tokens in media URLs; enforces 403 for unpublished assets unless verified Admin Bearer
app.post('/api/cardiology/echo-assets/:assetId/stream-ticket', async (req: Request, res: Response) => {
  try {
    const assetId = String(req.params.assetId || '').trim();
    let isAdminCaller = false;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }

    const issued = issueEchoStreamTicket({
      assetId,
      isAdmin: isAdminCaller,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(issued);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unable to issue echocardiography media streaming ticket.',
    });
  }
});

// Opaque Echo Media Streaming with HTTP Range (206 Partial Content), short-lived HMAC ticket & 403 unpublished guard
app.get('/api/cardiology/echo-assets/:assetId', async (req: Request, res: Response) => {
  try {
    const assetId = String(req.params.assetId || '').trim();
    let isAdminCaller = false;

    const ticketParam = typeof req.query.ticket === 'string' ? req.query.ticket.trim() : '';
    if (ticketParam) {
      const ticketResult = verifyEchoStreamTicket(ticketParam, assetId);
      if (!ticketResult.valid) {
        res.status(403).json({
          error: ticketResult.reason || 'Invalid or expired echocardiography streaming ticket.',
        });
        return;
      }
      isAdminCaller = ticketResult.isAdmin;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }

    const asset = resolveEchoAssetForStreaming(assetId, { isAdmin: isAdminCaller });
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader(
      'Cache-Control',
      asset.isPublished ? 'private, max-age=3600' : 'private, no-store'
    );

    const parsedRange = parseHttpByteRange(req.headers.range, asset.fileSizeBytes);
    if (parsedRange === 'invalid') {
      res.setHeader('Content-Range', `bytes */${asset.fileSizeBytes}`);
      res.status(416).json({ error: 'Requested byte range is not satisfiable.' });
      return;
    }

    if (parsedRange) {
      res.status(206);
      res.setHeader('Content-Type', asset.mimeType);
      res.setHeader(
        'Content-Range',
        `bytes ${parsedRange.start}-${parsedRange.end}/${asset.fileSizeBytes}`
      );
      res.setHeader('Content-Length', String(parsedRange.chunkSize));
      fs.createReadStream(asset.filePath, {
        start: parsedRange.start,
        end: parsedRange.end,
      }).pipe(res);
      return;
    }

    res.status(200);
    res.setHeader('Content-Type', asset.mimeType);
    res.setHeader('Content-Length', String(asset.fileSizeBytes));
    fs.createReadStream(asset.filePath).pipe(res);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to stream echocardiography media asset.',
    });
  }
});

// Admin-only full Echo Cases Catalog (includes private pilot cases, dataset registry & import history)
app.get('/api/cardiology/admin/echo-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminEchoCasesCatalog());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load admin echo catalog.',
    });
  }
});

// Admin-only Echo Media Upload (verified admin BEFORE multer; supports MP4/WebM/PNG/JPEG + FFmpeg AVI/OGV → H.264 MP4; rejects .mhd/.nii/.dcm safely)
app.post('/api/cardiology/admin/echo-upload', async (req: Request, res: Response) => {
  let admin: { uid: string; email: string };
  try {
    admin = await verifyAuthorizedAdmin(req);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(401).json({
      error: err instanceof Error ? err.message : 'Administrator authorisation required.',
    });
    return;
  }

  echoMemoryUpload.single('file')(req, res, async (err: unknown) => {
    if (err) {
      const msg = err instanceof Error ? err.message : 'Echocardiography media upload failed.';
      res.status(400).json({ error: msg });
      return;
    }
    if (!req.file || !req.file.buffer) {
      res.status(400).json({ error: 'No echocardiography media file received.' });
      return;
    }
    try {
      const datasetId =
        typeof req.body?.datasetId === 'string' && req.body.datasetId.trim()
          ? req.body.datasetId.trim()
          : undefined;
      const stored = await storeAdminUploadedEchoMedia({
        buffer: req.file.buffer,
        declaredMime: req.file.mimetype || '',
        originalFilename: req.file.originalname || '',
        actorEmail: admin.email,
        actorUid: admin.uid,
        datasetId,
      });
      res.status(201).json(stored);
    } catch (storeErr) {
      const status = (storeErr as Error & { statusCode?: number }).statusCode || 400;
      res.status(status).json({
        error:
          storeErr instanceof Error ? storeErr.message : 'Failed to validate uploaded media file.',
      });
    }
  });
});

// Admin-only Echo Case Creation (never auto-publishes; enforces dataset licence eligibility & technical QC)
app.post('/api/cardiology/admin/echo-cases', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const created = createAdminEchoCase({
      payload: (req.body || {}) as CreateAdminEchoCasePayload,
      actorEmail: admin.email,
      actorUid: admin.uid,
    });
    res.status(201).json({ record: created });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to create echocardiography case.',
    });
  }
});

// Admin-only Dataset Metadata CSV Import (EchoNet FileList.csv, EchoNet-LVH MeasurementsList.csv, or standard Echo CSV)
app.post('/api/cardiology/admin/echo-import-csv', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      caseId?: string;
      csvText?: string;
      sourceDatasetName?: string;
    };
    if (!body.caseId || !body.csvText) {
      res.status(400).json({ error: 'caseId and csvText are required.' });
      return;
    }
    const result = importAdminEchoCsvMetadata({
      caseId: body.caseId,
      csvText: body.csvText,
      sourceDatasetName: body.sourceDatasetName || 'Verified Dataset CSV',
      actorEmail: admin.email,
      actorUid: admin.uid,
    });
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to import echo metadata CSV.',
    });
  }
});

// Admin-only Segmentation Contour Import (strictly validated for assetId, view, pixel dimensions, and frame bounds)
app.post('/api/cardiology/admin/echo-import-contours', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      caseId?: string;
      contours?: EchoSegmentationContour[];
    };
    if (!body.caseId || !Array.isArray(body.contours) || body.contours.length === 0) {
      res.status(400).json({ error: 'caseId and a non-empty contours array are required.' });
      return;
    }
    const result = importAdminEchoSegmentationContours({
      caseId: body.caseId,
      contours: body.contours,
      actorEmail: admin.email,
      actorUid: admin.uid,
    });
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to import echo segmentation contours.',
    });
  }
});

// Admin-only Echo Case Specialist Workflow & Metadata Update
app.patch('/api/cardiology/admin/echo-cases/:caseId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const caseId = String(req.params.caseId || '').trim();
    const body = (req.body || {}) as {
      action?: AdminEchoWorkflowAction;
      reviewNotes?: string;
      patch?: Parameters<typeof updateAdminEchoCase>[0]['patch'];
    };

    if (!body.action) {
      res.status(400).json({ error: 'A valid specialist workflow action is required.' });
      return;
    }

    const updated = updateAdminEchoCase({
      caseId,
      action: body.action,
      actorEmail: admin.email,
      actorUid: admin.uid,
      reviewNotes: body.reviewNotes,
      patch: body.patch,
    });
    res.json({ record: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update echocardiography case.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 4D: ECHOCARDIOGRAPHY QUESTION BANK & GRADING API
// =========================================================================

// Public non-sensitive Echo Question Bank summary counters (zero answer keys or diagnostic titles)
app.get('/api/cardiology/echo-questions/summary', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getPublicEchoQuestionBankSummary(isGeminiApiKeyConfigured()));
});

// Sanitized pre-submission learner Echo Questions (0 items while published == 0; ?includeUnpublished=true requires Admin)
app.get('/api/cardiology/echo-questions', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error:
            'Administrator authorisation is required to preview unpublished echocardiography question drafts.',
        });
        return;
      }
    }

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerEchoQuestionsPayload({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load echocardiography questions.',
    });
  }
});

// Authenticated server-side Echo Question grading & post-submission educational reveal
app.post('/api/cardiology/echo-questions/:questionId/grade', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const questionId = String(req.params.questionId || '').trim();
    const body = (req.body || {}) as {
      selectedIndex?: number;
      examModeActive?: boolean;
    };

    // Phase 4E Section 11 Anti-Bypass Guard: check authoritative server session state
    // (does NOT rely on client-supplied examModeActive boolean)
    assertNoActiveExamBypassForEchoQuestion(authUser.uid, questionId);

    const graded = gradeEchoQuestionSubmission({
      questionId,
      selectedIndex: Number(body.selectedIndex),
      isAdmin: isAdminCaller,
      examModeActive: Boolean(body.examModeActive),
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(graded);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to grade echocardiography question.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 4E: ECHOCARDIOGRAPHY EXAMINATION CENTRE & GRADING API
// =========================================================================

// POST /api/cardiology/echo-exams/start
app.post('/api/cardiology/echo-exams/start', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const body = (req.body || {}) as {
      config?: EchoExamConfiguration;
      allowAdminPreview?: boolean;
      priorityQuestionIds?: string[];
      weakCategories?: EchoExamConfiguration['selectedCategories'];
    };

    if (!body.config || typeof body.config !== 'object') {
      res.status(400).json({ error: 'Examination configuration is required.' });
      return;
    }

    const started = startServerEchoExamSession({
      userId: authUser.uid,
      isAdminCaller,
      allowAdminPreview: Boolean(body.allowAdminPreview),
      config: body.config,
      priorityQuestionIds: Array.isArray(body.priorityQuestionIds) ? body.priorityQuestionIds : [],
      weakCategories: Array.isArray(body.weakCategories) ? body.weakCategories : [],
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(started);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to start echocardiography examination.',
    });
  }
});

// POST /api/cardiology/echo-exams/progress
app.post('/api/cardiology/echo-exams/progress', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const body = (req.body || {}) as {
      sessionId?: string;
      currentIndex?: number;
      selectedDisplayAnswers?: Record<string, number>;
      numericalInputs?: Record<string, number>;
      confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
      flaggedIds?: string[];
      timeSpentByQuestionSec?: Record<string, number>;
      markAbandoned?: boolean;
    };

    const result = updateServerEchoExamProgress({
      sessionId: String(body.sessionId || '').trim(),
      userId: authUser.uid,
      isAdminCaller,
      currentIndex: body.currentIndex,
      selectedDisplayAnswers: body.selectedDisplayAnswers,
      numericalInputs: body.numericalInputs,
      confidenceByQuestion: body.confidenceByQuestion,
      flaggedIds: body.flaggedIds,
      timeSpentByQuestionSec: body.timeSpentByQuestionSec,
      markAbandoned: Boolean(body.markAbandoned),
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to save examination progress.',
    });
  }
});

// GET /api/cardiology/echo-exams/daily (placed BEFORE /:sessionId wildcard)
app.get('/api/cardiology/echo-exams/daily', async (req: Request, res: Response) => {
  try {
    const wantsPreview = req.query.adminPreview === 'true';
    let isAdminCaller = false;
    if (wantsPreview) {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    }
    const dateKey = typeof req.query.dateKey === 'string' ? req.query.dateKey.trim() : undefined;
    const payload = getServerDailyEchoChallenge({
      dateKey,
      isAdminCaller,
      allowAdminPreview: wantsPreview && isAdminCaller,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(payload);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load Daily Echo Challenge.',
    });
  }
});

// POST /api/cardiology/echo-exams/reveal (Tutor Mode ONLY; 403 in Exam Mode)
app.post('/api/cardiology/echo-exams/reveal', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const body = (req.body || {}) as {
      sessionId?: string;
      questionId?: string;
      selectedDisplayIndex?: number;
      numericalValue?: number;
    };

    const revealed = revealTutorEchoExamQuestion({
      sessionId: String(body.sessionId || '').trim(),
      questionId: String(body.questionId || '').trim(),
      userId: authUser.uid,
      isAdminCaller,
      selectedDisplayIndex: Number(body.selectedDisplayIndex),
      numericalValue:
        typeof body.numericalValue === 'number' ? body.numericalValue : undefined,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(revealed);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to reveal Tutor Mode answer.',
    });
  }
});

// POST /api/cardiology/echo-exams/submit (Idempotent final grading)
app.post('/api/cardiology/echo-exams/submit', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const body = (req.body || {}) as {
      sessionId?: string;
      selectedDisplayAnswers?: Record<string, number>;
      numericalInputs?: Record<string, number>;
      confidenceByQuestion?: Record<string, 'low' | 'medium' | 'high'>;
      flaggedIds?: string[];
      timeSpentByQuestionSec?: Record<string, number>;
      autoExpired?: boolean;
    };

    const graded = submitServerEchoExamSession({
      sessionId: String(body.sessionId || '').trim(),
      userId: authUser.uid,
      isAdminCaller,
      selectedDisplayAnswers: body.selectedDisplayAnswers,
      numericalInputs: body.numericalInputs,
      confidenceByQuestion: body.confidenceByQuestion,
      flaggedIds: body.flaggedIds,
      timeSpentByQuestionSec: body.timeSpentByQuestionSec,
      autoExpired: Boolean(body.autoExpired),
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(graded);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to submit echocardiography examination.',
    });
  }
});

// GET /api/cardiology/echo-exams/:sessionId/results
app.get('/api/cardiology/echo-exams/:sessionId/results', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const sessionId = String(req.params.sessionId || '').trim();
    const results = getServerEchoExamResults({
      sessionId,
      userId: authUser.uid,
      isAdminCaller,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(results);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load examination results.',
    });
  }
});

// GET /api/cardiology/echo-exams/:sessionId
app.get('/api/cardiology/echo-exams/:sessionId', async (req: Request, res: Response) => {
  try {
    const authUser = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const sessionId = String(req.params.sessionId || '').trim();
    const payload = getServerEchoExamSession({
      sessionId,
      userId: authUser.uid,
      isAdminCaller,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(payload);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to resume echocardiography examination.',
    });
  }
});

// GET /api/cardiology/admin/echo-exams/readiness
app.get('/api/cardiology/admin/echo-exams/readiness', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getEchoAdminExamReadinessPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load Echo examination readiness.',
    });
  }
});

// Admin-only full Echo Question Bank Studio catalog (60 pilot drafts + readiness dashboard + QC)
app.get('/api/cardiology/admin/echo-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminEchoQuestionsPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load admin echo question catalog.',
    });
  }
});

// Admin-only manual Echo Question draft authoring (never auto-publishes)
app.post('/api/cardiology/admin/echo-questions', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const created = createAdminEchoQuestionDraft({
      payload: (req.body || {}) as CreateManualEchoQuestionPayload,
      actorEmail: admin.email,
      actorUid: admin.uid,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json({ record: created });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to create echo question draft.',
    });
  }
});

// Admin-only runtime Echo Question specialist workflow & metadata update
app.patch('/api/cardiology/admin/echo-questions/:questionId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const questionId = String(req.params.questionId || '').trim();
    const body = (req.body || {}) as {
      action?: ServerEchoQuestionWorkflowAction;
      reviewNotes?: string;
      patch?: Parameters<typeof updateAdminEchoQuestionRuntime>[0]['patch'];
    };
    if (!body.action) {
      res.status(400).json({ error: 'A valid specialist workflow action is required.' });
      return;
    }
    const updated = updateAdminEchoQuestionRuntime({
      questionId,
      action: body.action,
      actorEmail: admin.email,
      actorUid: admin.uid,
      reviewNotes: body.reviewNotes,
      patch: body.patch,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update echo question.',
    });
  }
});

// Optional Admin-only AI Echo Question Draft Generator (media-free only; default batch 5, max 10; Draft-only)
app.post('/api/cardiology/generate-echo-questions', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);
    if (!isGeminiApiKeyConfigured()) {
      res.status(503).json({
        error:
          'Optional AI echocardiography draft generation is disabled because GEMINI_API_KEY is not configured on the server. All 60 Phase 4D pilot questions and manual authoring operate fully without Gemini API access.',
        code: 'MISSING_API_KEY',
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(
      admin.uid,
      'questionsGenerate',
      'Echo AI draft generation'
    );

    const body = (req.body || {}) as Partial<GenerateEchoQuestionBatchInput>;
    const echoDomain =
      body.echoDomain === 'constructed_haemodynamic_calculation'
        ? 'constructed_haemodynamic_calculation'
        : 'guideline_clinical_reasoning';
    const echoCurriculumCategory = body.echoCurriculumCategory || 'Valvular heart disease';
    const difficulty = body.difficulty || 'Advanced';
    const guidelineFramework = body.guidelineFramework || 'Comparative (ESC vs ACC/AHA)';
    const count = Math.min(10, Math.max(1, Number(body.count) || 5));

    const ai = getGeminiClient();
    const { questions: existingQuestions } = getAdminEchoQuestionsPayload();
    const result = await generateCardiologyEchoQuestionBatch({
      ai,
      model: GEMINI_CASE_MODEL,
      input: {
        echoDomain,
        echoCurriculumCategory,
        difficulty,
        guidelineFramework,
        count,
        clinicalFocus: typeof body.clinicalFocus === 'string' ? body.clinicalFocus.slice(0, 300) : undefined,
      },
      actorUid: admin.uid,
      actorEmail: admin.email,
      existingQuestions,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const formatted = formatGeminiUserError(err, 'generate-questions');
    const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
    res.status(status).json({
      error: (err as Error & { statusCode?: number }).statusCode
        ? (err as Error).message
        : formatted.userMessage,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// =========================================================================
// CARDIOLOGY PHASE 5A: CORONARY ANGIOGRAPHY & INTERVENTIONAL MASTERCLASS
// =========================================================================

const angioMemoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: ANGIO_MAX_UPLOAD_BYTES },
});

// Public / Learner-safe Readiness Dashboard Metrics (17 live metrics — zero spoilers)
app.get('/api/cardiology/angio/readiness', (_req: Request, res: Response) => {
  try {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAngioReadinessMetrics());
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Angiography readiness metrics.',
    });
  }
});

// Learner-safe Angiography Case Library (Published only unless verified Admin requests preview)
app.get('/api/cardiology/angio-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished angiography cases.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerAngioCasesPayload({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Angiography Case Library.',
    });
  }
});

// Issue short-lived HMAC streaming ticket for an angiography asset (403 for unpublished unless Admin)
app.post('/api/cardiology/angio-cases/:caseId/stream-ticket', async (req: Request, res: Response) => {
  try {
    const assetId = String((req.body as { assetId?: string })?.assetId || '').trim();
    if (!assetId) {
      res.status(400).json({ error: 'assetId is required to issue a streaming ticket.' });
      return;
    }
    let isAdminCaller = false;
    let uid: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        const admin = await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
        uid = admin.uid;
      } catch {
        isAdminCaller = false;
      }
    }
    const ticket = issueAngioStreamTicket({ assetId, isAdmin: isAdminCaller, uid });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(ticket);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to issue angiography streaming ticket.',
    });
  }
});

// Protected Angiography Media Streaming with HTTP 206 Byte-Range Support
app.get('/api/cardiology/angio-assets/:assetId/stream', async (req: Request, res: Response) => {
  try {
    const assetId = String(req.params.assetId || '').trim();
    const ticketParam = typeof req.query.ticket === 'string' ? req.query.ticket : '';
    let isAdminCaller = false;

    if (ticketParam) {
      const verified = verifyAngioStreamTicket(ticketParam, assetId);
      if (!verified.valid) {
        res.status(403).json({ error: verified.reason || 'Invalid or expired streaming ticket.' });
        return;
      }
      isAdminCaller = verified.isAdmin;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }

    const { filePath, mimeType, fileSizeBytes } = resolveAngioAssetForStreaming({
      assetId,
      isAdmin: isAdminCaller,
    });

    const parsedRange = parseAngioByteRange(req.headers.range, fileSizeBytes);
    if (!parsedRange) {
      res.status(416).setHeader('Content-Range', `bytes */${fileSizeBytes}`).end();
      return;
    }

    const { start, end, partial } = parsedRange;
    const chunkLength = end - start + 1;

    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Length', String(chunkLength));
    res.setHeader('Cache-Control', isAdminCaller ? 'private, no-store' : 'private, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (partial) {
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSizeBytes}`);
    } else {
      res.status(200);
    }

    fs.createReadStream(filePath, { start, end }).pipe(res);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to stream angiography media asset.',
    });
  }
});

// Admin-only full Angiography cases catalog
app.get('/api/cardiology/admin/angio-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminAngioCasesPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin angiography cases.',
    });
  }
});

// Admin-only Angiography media upload (ephemeral preview disk, strict MIME & de-ID checks)
app.post('/api/cardiology/admin/angio-cases/upload', async (req: Request, res: Response) => {
  let admin: { uid: string; email: string };
  try {
    admin = await verifyAuthorizedAdmin(req);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(401).json({ error: 'Administrator authorization required.' });
    return;
  }

  angioMemoryUpload.single('file')(req, res, (uploadErr: unknown) => {
    if (uploadErr) {
      res.status(400).json({
        error: uploadErr instanceof Error ? uploadErr.message : 'Angiography media upload failed.',
      });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: 'No clinical angiography media file received.' });
      return;
    }
    try {
      const b = (req.body || {}) as Record<string, string>;
      const record = storeAdminUploadedAngioCase({
        buffer: req.file.buffer,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        diagnosticTitle: b.diagnosticTitle || 'Uploaded Coronary Angiography Case',
        learnerSafeTitle: b.learnerSafeTitle,
        category: b.category || 'Coronary Angiography',
        difficulty: (b.difficulty as 'Foundation' | 'Advanced' | 'Specialist / Board Examination') || 'Advanced',
        projectionCode: (b.projectionCode as AngioProjectionCode) || 'RAO_CRANIAL',
        vesselFocus: b.vesselFocus || 'Coronary Tree',
        clinicalVignette:
          b.clinicalVignette ||
          'Clinical coronary angiography acquisition uploaded for specialist review.',
        datasetName: b.datasetName || 'Admin Clinical Upload',
        sourceUrl: b.sourceUrl || '',
        licence: b.licence || 'Institutional Educational Licence',
        attributionText: b.attributionText || 'Uploaded by authorised cardiology specialist.',
        attributionRevealsDiagnosis: b.attributionRevealsDiagnosis === 'true',
        deIdentificationVerified: b.deIdentificationVerified === 'true',
        actorUid: admin.uid,
        actorEmail: admin.email,
      });
      res.status(201).json({ record });
    } catch (err) {
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to save uploaded angiography case.',
      });
    }
  });
});

// Admin-only Angiography case workflow/metadata/annotations/interpretation update
app.patch('/api/cardiology/admin/angio-cases/:caseId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const caseId = String(req.params.caseId || '').trim();
    const patch = (req.body || {}) as AdminAngioCasePatch;
    const record = updateAdminAngioCaseRecord({
      caseId,
      patch,
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update angiography case.',
    });
  }
});

// Learner-safe Angiography Question Bank (0 items when published === 0; sanitized Admin preview when authorized)
app.get('/api/cardiology/angio-questions', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = req.query.includeDrafts === 'true';
    let isAdminCaller = false;
    if (wantsDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished angiography question drafts.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerAngioQuestionsPayload({
        isAdmin: isAdminCaller,
        includeDrafts: wantsDrafts && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Angiography Question Bank.',
    });
  }
});

// Authoritative Server-Side Grading for Angiography Questions (403 for unpublished non-admin callers)
app.post('/api/cardiology/angio-questions/:questionId/grade', async (req: Request, res: Response) => {
  try {
    const questionId = String(req.params.questionId || '').trim();
    const selectedIndex = Number((req.body as { selectedIndex?: number })?.selectedIndex);
    let isAdminCaller = false;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }
    const result = gradeAngioQuestionSubmission({
      questionId,
      selectedIndex,
      isAdmin: isAdminCaller,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to grade angiography question submission.',
    });
  }
});

// Admin-only full 30-item Angiography pilot question catalog
app.get('/api/cardiology/admin/angio-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminAngioQuestionsPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin angiography questions.',
    });
  }
});

// Admin-only Angiography question governance update
app.patch('/api/cardiology/admin/angio-questions/:questionId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const questionId = String(req.params.questionId || '').trim();
    const patch = (req.body || {}) as AdminAngioQuestionPatch;
    const record = updateAdminAngioQuestionRecord({
      questionId,
      patch,
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update angiography question.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 5B: CARDIAC MAGNETIC RESONANCE (CMR) MASTERCLASS
// =========================================================================

const cmrMemoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: CMR_MAX_UPLOAD_BYTES },
});

// Public / Learner-safe CMR Readiness Dashboard Metrics (22 live metrics — zero spoilers)
app.get('/api/cardiology/cmr/readiness', (_req: Request, res: Response) => {
  try {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getCmrReadinessMetrics());
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load CMR readiness metrics.',
    });
  }
});

// Learner-safe CMR Case Library (Published only unless verified Admin requests preview)
app.get('/api/cardiology/cmr-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished CMR cases.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerCmrCasesPayload({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load CMR Case Library.',
    });
  }
});

// Issue short-lived HMAC streaming ticket for a CMR asset (403 for unpublished unless Admin)
app.post('/api/cardiology/cmr-cases/:caseId/stream-ticket', async (req: Request, res: Response) => {
  try {
    const assetId = String((req.body as { assetId?: string })?.assetId || '').trim();
    if (!assetId) {
      res.status(400).json({ error: 'assetId is required to issue a CMR streaming ticket.' });
      return;
    }
    let isAdminCaller = false;
    let uid: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        const admin = await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
        uid = admin.uid;
      } catch {
        isAdminCaller = false;
      }
    }
    const ticket = issueCmrStreamTicket({ assetId, isAdmin: isAdminCaller, uid });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(ticket);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to issue CMR streaming ticket.',
    });
  }
});

// Protected CMR Media Streaming with HTTP 206 Byte-Range Support
app.get('/api/cardiology/cmr-assets/:assetId/stream', async (req: Request, res: Response) => {
  try {
    const assetId = String(req.params.assetId || '').trim();
    const ticketParam = typeof req.query.ticket === 'string' ? req.query.ticket : '';
    let isAdminCaller = false;

    if (ticketParam) {
      const verified = verifyCmrStreamTicket(ticketParam, assetId);
      if (!verified.valid) {
        res.status(403).json({ error: verified.reason || 'Invalid or expired CMR streaming ticket.' });
        return;
      }
      isAdminCaller = verified.isAdmin;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }

    const { filePath, mimeType, fileSizeBytes } = resolveCmrAssetForStreaming({
      assetId,
      isAdmin: isAdminCaller,
    });

    const parsedRange = parseCmrByteRange(req.headers.range, fileSizeBytes);
    if (!parsedRange) {
      res.status(416).setHeader('Content-Range', `bytes */${fileSizeBytes}`).end();
      return;
    }

    const { start, end, partial } = parsedRange;
    const chunkLength = end - start + 1;

    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Length', String(chunkLength));
    res.setHeader('Cache-Control', isAdminCaller ? 'private, no-store' : 'private, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (partial) {
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSizeBytes}`);
    } else {
      res.status(200);
    }

    fs.createReadStream(filePath, { start, end }).pipe(res);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to stream CMR media asset.',
    });
  }
});

// Admin-only full CMR cases catalog
app.get('/api/cardiology/admin/cmr-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminCmrCasesPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin CMR cases.',
    });
  }
});

// Admin-only CMR media upload (ephemeral preview disk, strict MIME & de-ID checks)
app.post('/api/cardiology/admin/cmr-cases/upload', async (req: Request, res: Response) => {
  let admin: { uid: string; email: string };
  try {
    admin = await verifyAuthorizedAdmin(req);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(401).json({ error: 'Administrator authorization required.' });
    return;
  }

  cmrMemoryUpload.single('file')(req, res, (uploadErr: unknown) => {
    if (uploadErr) {
      res.status(400).json({
        error: uploadErr instanceof Error ? uploadErr.message : 'CMR media upload failed.',
      });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: 'No clinical CMR media file received.' });
      return;
    }
    try {
      const b = (req.body || {}) as Record<string, string>;
      const fsRaw = Number(b.fieldStrengthTesla);
      const fieldStrengthTesla: CmrFieldStrengthTesla =
        fsRaw === 1.5 ? 1.5 : fsRaw === 3.0 ? 3.0 : null;
      const record = storeAdminUploadedCmrCase({
        buffer: req.file.buffer,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        diagnosticTitle: b.diagnosticTitle || 'Uploaded Cardiac MRI Case',
        learnerSafeTitle: b.learnerSafeTitle,
        category:
          (b.category as CmrDiagnosticCategory) ||
          'Normal cardiac anatomy and ventricular function',
        difficulty:
          (b.difficulty as 'Foundation' | 'Advanced' | 'Specialist / Board Examination') ||
          'Advanced',
        sequenceCode: (b.sequenceCode as CmrSequenceCode) || 'bSSFP_CINE',
        imagingPlane: (b.imagingPlane as CmrImagingPlaneCode) || '4CH_LAX',
        anatomicalSlicePosition: b.anatomicalSlicePosition || 'Four-chamber plane',
        fieldStrengthTesla,
        clinicalContext:
          b.clinicalContext || 'Clinical cardiac MRI acquisition uploaded for specialist review.',
        datasetName: b.datasetName || 'Admin Clinical CMR Upload',
        sourceUrl: b.sourceUrl || '',
        licence: b.licence || 'Institutional Educational Licence',
        attributionText: b.attributionText || 'Uploaded by authorised cardiology specialist.',
        attributionRevealsDiagnosis: b.attributionRevealsDiagnosis === 'true',
        deIdentificationVerified: b.deIdentificationVerified === 'true',
        actorUid: admin.uid,
        actorEmail: admin.email,
      });
      res.status(201).json({ record });
    } catch (err) {
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to save uploaded CMR case.',
      });
    }
  });
});

// Admin-only CMR case workflow/metadata/annotations/interpretation update
app.patch('/api/cardiology/admin/cmr-cases/:caseId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const caseId = String(req.params.caseId || '').trim();
    const patch = (req.body || {}) as AdminCmrCasePatch;
    const record = updateAdminCmrCaseRecord({
      caseId,
      patch,
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update CMR case.',
    });
  }
});

// Learner-safe CMR Question Bank (0 items when published === 0; sanitized Admin preview when authorized)
app.get('/api/cardiology/cmr-questions', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = req.query.includeDrafts === 'true';
    let isAdminCaller = false;
    if (wantsDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished CMR question drafts.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerCmrQuestionsPayload({
        isAdmin: isAdminCaller,
        includeDrafts: wantsDrafts && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load CMR Question Bank.',
    });
  }
});

// Authoritative Server-Side Grading for CMR Questions (403 for unpublished non-admin callers)
app.post('/api/cardiology/cmr-questions/:questionId/grade', async (req: Request, res: Response) => {
  try {
    const questionId = String(req.params.questionId || '').trim();
    const selectedIndex = Number((req.body as { selectedIndex?: number })?.selectedIndex);
    let isAdminCaller = false;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }
    const result = gradeCmrQuestionSubmission({
      questionId,
      selectedIndex,
      isAdmin: isAdminCaller,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to grade CMR question submission.',
    });
  }
});

// Admin-only full 30-item CMR pilot question catalog
app.get('/api/cardiology/admin/cmr-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminCmrQuestionsPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin CMR questions.',
    });
  }
});

// Admin-only CMR question governance update
app.patch('/api/cardiology/admin/cmr-questions/:questionId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const questionId = String(req.params.questionId || '').trim();
    const patch = (req.body || {}) as AdminCmrQuestionPatch;
    const record = updateAdminCmrQuestionRecord({
      questionId,
      patch,
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update CMR question.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 5C: CARDIAC CT MASTERCLASS (MEDIA, CAD-RADS, 30-Q PILOT)
// =========================================================================

const ctMemoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: CT_MAX_UPLOAD_BYTES },
});

// Public / Learner-safe Cardiac CT Readiness Dashboard Metrics (24 live metrics — zero spoilers)
app.get('/api/cardiology/ct/readiness', (_req: Request, res: Response) => {
  try {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getCtReadinessMetrics());
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Cardiac CT readiness metrics.',
    });
  }
});

// Learner-safe Cardiac CT Case Library (Published only unless verified Admin requests preview)
app.get('/api/cardiology/ct-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error: 'Administrator authorization is required to preview unpublished Cardiac CT cases.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerCtCasesPayload({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Cardiac CT Case Library.',
    });
  }
});

// Issue short-lived HMAC streaming ticket for a Cardiac CT asset (403 for unpublished unless Admin)
app.post('/api/cardiology/ct-cases/:caseId/stream-ticket', async (req: Request, res: Response) => {
  try {
    const assetId = String((req.body as { assetId?: string })?.assetId || '').trim();
    if (!assetId) {
      res.status(400).json({ error: 'assetId is required to issue a Cardiac CT streaming ticket.' });
      return;
    }
    let isAdminCaller = false;
    let uid: string | undefined;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        const admin = await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
        uid = admin.uid;
      } catch {
        isAdminCaller = false;
      }
    }
    const ticket = issueCtStreamTicket({ assetId, isAdmin: isAdminCaller, uid });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(ticket);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to issue Cardiac CT streaming ticket.',
    });
  }
});

// Protected Cardiac CT Media Streaming with HTTP 206 Byte-Range Support
app.get('/api/cardiology/ct-assets/:assetId/stream', async (req: Request, res: Response) => {
  try {
    const assetId = String(req.params.assetId || '').trim();
    const ticketParam = typeof req.query.ticket === 'string' ? req.query.ticket : '';
    let isAdminCaller = false;

    if (ticketParam) {
      const verified = verifyCtStreamTicket(ticketParam, assetId);
      if (!verified.valid) {
        res
          .status(403)
          .json({ error: verified.reason || 'Invalid or expired Cardiac CT streaming ticket.' });
        return;
      }
      isAdminCaller = verified.isAdmin;
    } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }

    const { filePath, mimeType, fileSizeBytes } = resolveCtAssetForStreaming({
      assetId,
      isAdmin: isAdminCaller,
    });

    const parsedRange = parseCtByteRange(req.headers.range, fileSizeBytes);
    if (!parsedRange) {
      res.status(416).setHeader('Content-Range', `bytes */${fileSizeBytes}`).end();
      return;
    }

    const { start, end, partial } = parsedRange;
    const chunkLength = end - start + 1;

    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Length', String(chunkLength));
    res.setHeader('Cache-Control', isAdminCaller ? 'private, no-store' : 'private, max-age=300');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (partial) {
      res.status(206);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSizeBytes}`);
    } else {
      res.status(200);
    }

    fs.createReadStream(filePath, { start, end }).pipe(res);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to stream Cardiac CT media asset.',
    });
  }
});

// Admin-only full Cardiac CT cases catalog
app.get('/api/cardiology/admin/ct-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminCtCasesPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin Cardiac CT cases.',
    });
  }
});

// Admin-only Cardiac CT media upload (ephemeral preview disk, strict MIME & de-ID checks)
app.post('/api/cardiology/admin/ct-cases/upload', async (req: Request, res: Response) => {
  let admin: { uid: string; email: string };
  try {
    admin = await verifyAuthorizedAdmin(req);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(401).json({ error: 'Administrator authorization required.' });
    return;
  }

  ctMemoryUpload.single('file')(req, res, (uploadErr: unknown) => {
    if (uploadErr) {
      res.status(400).json({
        error: uploadErr instanceof Error ? uploadErr.message : 'Cardiac CT media upload failed.',
      });
      return;
    }
    if (!req.file) {
      res.status(400).json({ error: 'No clinical Cardiac CT media file received.' });
      return;
    }
    try {
      const b = (req.body || {}) as Record<string, string>;
      const record = storeAdminUploadedCtCase({
        buffer: req.file.buffer,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        diagnosticTitle: b.diagnosticTitle || 'Uploaded Cardiac CT Case',
        learnerSafeTitle: b.learnerSafeTitle,
        category: (b.category as CtDiagnosticCategory) || 'Normal coronary CT anatomy',
        difficulty:
          (b.difficulty as 'Foundation' | 'Advanced' | 'Specialist / Board Examination') ||
          'Advanced',
        acquisitionMode: (b.acquisitionMode as CtAcquisitionModeCode) || 'PROSPECTIVE_ECG_AXIAL',
        reconstructionView: (b.reconstructionView as CtReconstructionViewCode) || 'AXIAL_THIN',
        anatomicalRegion: b.anatomicalRegion || 'Coronary & structural cardiac CT',
        clinicalContext:
          b.clinicalContext || 'Clinical cardiac CT acquisition uploaded for specialist review.',
        datasetName: b.datasetName || 'Admin Clinical Cardiac CT Upload',
        sourceUrl: b.sourceUrl || '',
        licence: b.licence || 'Institutional Educational Licence',
        attributionText: b.attributionText || 'Uploaded by authorised cardiology specialist.',
        attributionRevealsDiagnosis: b.attributionRevealsDiagnosis === 'true',
        deIdentificationVerified: b.deIdentificationVerified === 'true',
        actorUid: admin.uid,
        actorEmail: admin.email,
      });
      res.status(201).json({ record });
    } catch (err) {
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to save uploaded Cardiac CT case.',
      });
    }
  });
});

// Admin-only Cardiac CT case workflow/metadata/annotations/interpretation update
app.patch('/api/cardiology/admin/ct-cases/:caseId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const caseId = String(req.params.caseId || '').trim();
    const patch = (req.body || {}) as AdminCtCasePatch;
    const record = updateAdminCtCaseRecord({
      caseId,
      patch,
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update Cardiac CT case.',
    });
  }
});

// Learner-safe Cardiac CT Question Bank (0 items when published === 0; sanitized Admin preview when authorized)
app.get('/api/cardiology/ct-questions', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = req.query.includeDrafts === 'true';
    let isAdminCaller = false;
    if (wantsDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error:
            'Administrator authorization is required to preview unpublished Cardiac CT question drafts.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerCtQuestionsPayload({
        isAdmin: isAdminCaller,
        includeDrafts: wantsDrafts && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Cardiac CT Question Bank.',
    });
  }
});

// Authoritative Server-Side Grading for Cardiac CT Questions (403 for unpublished non-admin callers)
app.post('/api/cardiology/ct-questions/:questionId/grade', async (req: Request, res: Response) => {
  try {
    const questionId = String(req.params.questionId || '').trim();
    const selectedIndex = Number((req.body as { selectedIndex?: number })?.selectedIndex);
    let isAdminCaller = false;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch {
        isAdminCaller = false;
      }
    }
    const result = gradeCtQuestionSubmission({
      questionId,
      selectedIndex,
      isAdmin: isAdminCaller,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to grade Cardiac CT question submission.',
    });
  }
});

// Admin-only full 30-item Cardiac CT pilot question catalog
app.get('/api/cardiology/admin/ct-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminCtQuestionsPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin Cardiac CT questions.',
    });
  }
});

// Admin-only Cardiac CT question governance update
app.patch('/api/cardiology/admin/ct-questions/:questionId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const questionId = String(req.params.questionId || '').trim();
    const patch = (req.body || {}) as AdminCtQuestionPatch;
    const record = updateAdminCtQuestionRecord({
      questionId,
      patch,
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update Cardiac CT question.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 5D: INVASIVE HAEMODYNAMICS MASTERCLASS PROTECTED ROUTES
// =========================================================================

const haemoMemoryUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: HAEMO_MAX_UPLOAD_BYTES },
});

// Public / Learner-safe Invasive Haemodynamics Readiness Dashboard metrics (zero answer leakage)
app.get('/api/cardiology/haemodynamics/readiness', (_req: Request, res: Response) => {
  try {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getHaemoReadinessMetrics());
  } catch (err) {
    res.status(500).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unable to load Invasive Haemodynamics readiness metrics.',
    });
  }
});

// Learner-safe Invasive Haemodynamics Case Library (Published only unless verified Admin preview)
app.get('/api/cardiology/haemodynamics-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error:
            'Administrator authorization is required to preview unpublished Invasive Haemodynamics cases.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerHaemoCasesPayload({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unable to load Invasive Haemodynamics Case Library.',
    });
  }
});

// Issue short-lived HMAC streaming ticket for a Haemodynamics asset (403 for unpublished unless Admin)
app.post(
  '/api/cardiology/haemodynamics-cases/:caseId/stream-ticket',
  async (req: Request, res: Response) => {
    try {
      const assetId = String((req.body as { assetId?: string })?.assetId || '').trim();
      if (!assetId) {
        res
          .status(400)
          .json({ error: 'assetId is required to issue a haemodynamics streaming ticket.' });
        return;
      }
      let isAdminCaller = false;
      let uid: string | undefined;
      if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        try {
          const admin = await verifyAuthorizedAdmin(req);
          isAdminCaller = true;
          uid = admin.uid;
        } catch {
          isAdminCaller = false;
        }
      }
      const ticket = issueHaemoStreamTicket({ assetId, isAdmin: isAdminCaller, uid });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(ticket);
    } catch (err) {
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unable to issue Invasive Haemodynamics streaming ticket.',
      });
    }
  }
);

// Protected Invasive Haemodynamics Media Streaming with HTTP 206 Byte-Range Support
app.get(
  '/api/cardiology/haemodynamics-assets/:assetId/stream',
  async (req: Request, res: Response) => {
    try {
      const assetId = String(req.params.assetId || '').trim();
      const ticketParam = typeof req.query.ticket === 'string' ? req.query.ticket : '';
      let isAdminCaller = false;

      if (ticketParam) {
        const verified = verifyHaemoStreamTicket(ticketParam, assetId);
        if (!verified.valid) {
          res.status(403).json({
            error: verified.reason || 'Invalid or expired haemodynamics streaming ticket.',
          });
          return;
        }
        isAdminCaller = verified.isAdmin;
      } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        try {
          await verifyAuthorizedAdmin(req);
          isAdminCaller = true;
        } catch {
          isAdminCaller = false;
        }
      }

      const { filePath, mimeType, fileSizeBytes } = resolveHaemoAssetForStreaming({
        assetId,
        isAdmin: isAdminCaller,
      });

      const parsedRange = parseHaemoByteRange(req.headers.range, fileSizeBytes);
      if (!parsedRange) {
        res.status(416).setHeader('Content-Range', `bytes */${fileSizeBytes}`).end();
        return;
      }

      const { start, end, partial } = parsedRange;
      const chunkLength = end - start + 1;

      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Type', mimeType);
      res.setHeader('Content-Length', String(chunkLength));
      res.setHeader('Cache-Control', isAdminCaller ? 'private, no-store' : 'private, max-age=300');
      res.setHeader('X-Content-Type-Options', 'nosniff');

      if (partial) {
        res.status(206);
        res.setHeader('Content-Range', `bytes ${start}-${end}/${fileSizeBytes}`);
      } else {
        res.status(200);
      }

      fs.createReadStream(filePath, { start, end }).pipe(res);
    } catch (err) {
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unable to stream Invasive Haemodynamics media asset.',
      });
    }
  }
);

// Admin-only full Invasive Haemodynamics cases catalog
app.get('/api/cardiology/admin/haemodynamics-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminHaemoCasesPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unable to load admin Invasive Haemodynamics cases.',
    });
  }
});

// Admin-only Invasive Haemodynamics media upload (ephemeral preview disk, strict MIME & de-ID checks)
app.post(
  '/api/cardiology/admin/haemodynamics-cases/upload',
  async (req: Request, res: Response) => {
    let admin: { uid: string; email: string };
    try {
      admin = await verifyAuthorizedAdmin(req);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      res.status(401).json({ error: 'Administrator authorization required.' });
      return;
    }

    haemoMemoryUpload.single('file')(req, res, (uploadErr: unknown) => {
      if (uploadErr) {
        res.status(400).json({
          error:
            uploadErr instanceof Error
              ? uploadErr.message
              : 'Invasive Haemodynamics media upload failed.',
        });
        return;
      }
      if (!req.file) {
        res.status(400).json({ error: 'No clinical haemodynamic waveform file received.' });
        return;
      }
      try {
        const b = (req.body || {}) as Record<string, string>;
        const channelsRaw = (b.pressureChannels || 'PA')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean) as HaemodynamicPressureChannel[];
        const record = storeAdminUploadedHaemoCase({
          buffer: req.file.buffer,
          originalName: req.file.originalname,
          mimeType: req.file.mimetype,
          diagnosticTitle: b.diagnosticTitle || 'Uploaded Haemodynamics Case',
          learnerSafeTitle: b.learnerSafeTitle,
          category:
            (b.category as HaemodynamicCaseCategory) || 'Normal or reference catheterisation',
          difficulty:
            (b.difficulty as 'Foundation' | 'Advanced' | 'Specialist / Board Examination') ||
            'Advanced',
          pressureChannels: channelsRaw,
          clinicalContext:
            b.clinicalContext ||
            'Clinical invasive haemodynamic waveform uploaded for specialist review.',
          originalSource: b.originalSource || 'Admin Haemodynamics Upload',
          sourceUrl: b.sourceUrl || '',
          exactLicence: b.exactLicence || 'Institutional Educational Licence',
          authorAttribution: b.authorAttribution || 'Uploaded by authorised cardiology specialist.',
          attributionRevealsDiagnosis: b.attributionRevealsDiagnosis === 'true',
          deIdentificationVerified: b.deIdentificationVerified === 'true',
          actorUid: admin.uid,
          actorEmail: admin.email,
        });
        res.status(201).json({ record });
      } catch (err) {
        const status = (err as Error & { statusCode?: number }).statusCode || 500;
        res.status(status).json({
          error:
            err instanceof Error
              ? err.message
              : 'Unable to save uploaded Invasive Haemodynamics case.',
        });
      }
    });
  }
);

// Admin-only Invasive Haemodynamics case governance/annotation update
app.patch(
  '/api/cardiology/admin/haemodynamics-cases/:caseId',
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const caseId = String(req.params.caseId || '').trim();
      const patch = (req.body || {}) as AdminHaemoCasePatch;
      const record = updateAdminHaemoCaseRecord({
        caseId,
        patch,
        actorEmail: admin.email,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({ record });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unable to update Invasive Haemodynamics case.',
      });
    }
  }
);

// Learner-safe Invasive Haemodynamics Question Bank (0 items when published === 0)
app.get('/api/cardiology/haemodynamics-questions', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = req.query.includeDrafts === 'true';
    let isAdminCaller = false;
    if (wantsDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error:
            'Administrator authorization is required to preview unpublished Invasive Haemodynamics question drafts.',
        });
        return;
      }
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerHaemoQuestionsPayload({
        isAdmin: isAdminCaller,
        includeDrafts: wantsDrafts && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unable to load Invasive Haemodynamics Question Bank.',
    });
  }
});

// Authoritative Server-Side Grading for Invasive Haemodynamics Questions (403 for unpublished non-admin)
app.post(
  '/api/cardiology/haemodynamics-questions/:questionId/grade',
  async (req: Request, res: Response) => {
    try {
      const questionId = String(req.params.questionId || '').trim();
      const selectedIndex = Number((req.body as { selectedIndex?: number })?.selectedIndex);
      let isAdminCaller = false;
      if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
        try {
          await verifyAuthorizedAdmin(req);
          isAdminCaller = true;
        } catch {
          isAdminCaller = false;
        }
      }
      const result = gradeHaemoQuestionSubmission({
        questionId,
        selectedIndex,
        isAdmin: isAdminCaller,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(result);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unable to grade Invasive Haemodynamics question submission.',
      });
    }
  }
);

// Admin-only full 30-item Invasive Haemodynamics pilot question catalog
app.get('/api/cardiology/admin/haemodynamics-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminHaemoQuestionsPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unable to load admin Invasive Haemodynamics questions.',
    });
  }
});

// Admin-only Invasive Haemodynamics question governance update
app.patch(
  '/api/cardiology/admin/haemodynamics-questions/:questionId',
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const questionId = String(req.params.questionId || '').trim();
      const patch = (req.body || {}) as AdminHaemoQuestionPatch;
      const record = updateAdminHaemoQuestionRecord({
        questionId,
        patch,
        actorEmail: admin.email,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({ record });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error:
          err instanceof Error
            ? err.message
            : 'Unable to update Invasive Haemodynamics question.',
      });
    }
  }
);

// =========================================================================
// CARDIOLOGY PHASE 5E: INTEGRATED MULTIMODAL CLINICAL CASES & SESSIONS API
// =========================================================================

// Public non-sensitive Phase 5E readiness counters (ZERO answer keys, ZERO unpublished content)
app.get('/api/cardiology/integrated/readiness', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getIntegratedReadinessMetrics());
});

// Learner-safe Integrated Case Library (strictly published cases unless verified Admin requests preview)
app.get('/api/cardiology/integrated-cases', async (req: Request, res: Response) => {
  try {
    const wantsUnpublished = req.query.includeUnpublished === 'true';
    let isAdminCaller = false;
    if (wantsUnpublished) {
      try {
        await verifyAuthorizedAdmin(req);
        isAdminCaller = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(403).json({
          error:
            'Administrator authorisation is required to preview unpublished integrated clinical cases.',
        });
        return;
      }
    }

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getLearnerIntegratedCaseLibrary({
        isAdmin: isAdminCaller,
        includeUnpublished: wantsUnpublished && isAdminCaller,
      })
    );
  } catch (err) {
    res.status(500).json({
      error:
        err instanceof Error ? err.message : 'Unable to load Integrated Clinical Case Library.',
    });
  }
});

// Start a server-owned progressive Integrated Clinical Case session
app.post('/api/cardiology/integrated-sessions', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const body = (req.body || {}) as {
      caseId?: string;
      mode?: IntegratedCaseMode;
      durationSec?: number;
    };
    const validModes: IntegratedCaseMode[] = [
      'guided_learning',
      'examination',
      'clinical_reasoning',
      'admin_preview',
    ];
    if (!body.caseId || !body.mode || !validModes.includes(body.mode)) {
      res.status(400).json({ error: 'Valid caseId and mode are required.' });
      return;
    }

    const result = createIntegratedSession({
      ownerUid: caller.uid,
      ownerEmail: caller.email,
      isAdmin: isAdminCaller,
      caseId: String(body.caseId).trim(),
      mode: body.mode,
      durationSec: body.durationSec,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error:
        err instanceof Error ? err.message : 'Unable to start integrated clinical case session.',
    });
  }
});

// Retrieve owner-checked stage-authorised session view (ZERO future stages or answers)
app.get('/api/cardiology/integrated-sessions/:sessionId', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const view = getAuthorisedSessionView({ sessionId, callerUid: caller.uid });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ view });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load integrated session view.',
    });
  }
});

// Order investigation within current authorised stage
app.post(
  '/api/cardiology/integrated-sessions/:sessionId/investigations',
  async (req: Request, res: Response) => {
    try {
      const caller = await verifyAuthenticatedUser(req);
      const sessionId = String(req.params.sessionId || '').trim();
      const body = (req.body || {}) as { investigationId?: string };
      if (!body.investigationId) {
        res.status(400).json({ error: 'investigationId is required.' });
        return;
      }
      const result = orderInvestigationInSession({
        sessionId,
        callerUid: caller.uid,
        investigationId: String(body.investigationId).trim(),
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(result);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to order investigation.',
      });
    }
  }
);

// Submit differential diagnosis ranking within current stage
app.post(
  '/api/cardiology/integrated-sessions/:sessionId/differential',
  async (req: Request, res: Response) => {
    try {
      const caller = await verifyAuthenticatedUser(req);
      const sessionId = String(req.params.sessionId || '').trim();
      const submission = (req.body || {}) as DifferentialAssessmentSubmission;
      const result = submitDifferentialInSession({
        sessionId,
        callerUid: caller.uid,
        submission,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(result);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to evaluate differential diagnosis.',
      });
    }
  }
);

// Submit answer for a linked Best-of-Five question unlocked at <= current stage
app.post(
  '/api/cardiology/integrated-sessions/:sessionId/answers',
  async (req: Request, res: Response) => {
    try {
      const caller = await verifyAuthenticatedUser(req);
      const sessionId = String(req.params.sessionId || '').trim();
      const body = (req.body || {}) as {
        questionId?: string;
        selectedIndex?: number;
        confidenceLevel?: 'low' | 'moderate' | 'high';
      };
      if (!body.questionId || typeof body.selectedIndex !== 'number') {
        res.status(400).json({ error: 'questionId and numeric selectedIndex (0–4) are required.' });
        return;
      }
      const result = submitQuestionAnswerInSession({
        sessionId,
        callerUid: caller.uid,
        questionId: String(body.questionId).trim(),
        selectedIndex: body.selectedIndex,
        confidenceLevel: body.confidenceLevel,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(result);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to record question answer.',
      });
    }
  }
);

// Advance strictly to next sequential stage (or complete session on final stage)
app.post(
  '/api/cardiology/integrated-sessions/:sessionId/advance',
  async (req: Request, res: Response) => {
    try {
      const caller = await verifyAuthenticatedUser(req);
      const sessionId = String(req.params.sessionId || '').trim();
      const body = (req.body || {}) as {
        requestedStage?: number;
        clinicalNote?: string;
      };
      const result = advanceStageInSession({
        sessionId,
        callerUid: caller.uid,
        requestedStage: body.requestedStage,
        clinicalNote: body.clinicalNote,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json(result);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to advance clinical stage.',
      });
    }
  }
);

// Authenticated learner clinical reasoning analytics (excludes admin_preview & unsubmitted sessions)
app.get('/api/cardiology/integrated/analytics', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getUserIntegratedAnalytics({ callerUid: caller.uid }));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load clinical reasoning analytics.',
    });
  }
});

// Admin-only full Integrated Clinical Cases catalog with dependency checks & publication eligibility
app.get('/api/cardiology/admin/integrated-cases', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminIntegratedCasesPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin integrated clinical cases.',
    });
  }
});

// Admin-only create new Draft integrated clinical case
app.post('/api/cardiology/admin/integrated-cases', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const input = (req.body || {}) as CreateAdminIntegratedCaseInput;
    if (!input.diagnosticTitle || !input.learnerSafeTitle || !input.clinicalPresentation) {
      res.status(400).json({
        error: 'diagnosticTitle, learnerSafeTitle, and clinicalPresentation are required.',
      });
      return;
    }
    const record = createAdminIntegratedCase({
      input,
      actorEmail: admin.email,
      actorUid: admin.uid,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json({ record });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to create integrated clinical case.',
    });
  }
});

// Admin-only update integrated case governance, checklist, or metadata
app.patch(
  '/api/cardiology/admin/integrated-cases/:caseId',
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const caseId = String(req.params.caseId || '').trim();
      const patch = (req.body || {}) as AdminIntegratedCasePatch;
      const record = updateAdminIntegratedCase({
        caseId,
        patch,
        actorEmail: admin.email,
        actorUid: admin.uid,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({ record });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to update integrated clinical case.',
      });
    }
  }
);

// Admin-only full 60-question integrated bank with dual-publication eligibility
app.get('/api/cardiology/admin/integrated-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminIntegratedQuestionsPayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error:
        err instanceof Error ? err.message : 'Unable to load admin integrated case questions.',
    });
  }
});

// Admin-only update integrated case question governance or completeness
app.patch(
  '/api/cardiology/admin/integrated-questions/:questionId',
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const questionId = String(req.params.questionId || '').trim();
      const patch = (req.body || {}) as AdminIntegratedQuestionPatch;
      const record = updateAdminIntegratedQuestion({
        questionId,
        patch,
        actorEmail: admin.email,
        actorUid: admin.uid,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({ record });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error:
          err instanceof Error ? err.message : 'Unable to update integrated case question.',
      });
    }
  }
);

// =========================================================================
// CARDIOLOGY PHASE 6: GUIDELINES & LANDMARK TRIALS MASTERCLASS API
// =========================================================================

// Public truthful 27-metric readiness summary (zero answer keys or unpublished prose)
app.get('/api/cardiology/evidence/readiness', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getEvidenceReadinessMetrics());
});

// Public searchable official guidelines registry (105 verified guidelines)
app.get('/api/cardiology/evidence/guidelines', (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(
    getGuidelinesListPayload({
      region: typeof req.query.region === 'string' ? req.query.region : undefined,
      versionStatus:
        typeof req.query.versionStatus === 'string' ? req.query.versionStatus : undefined,
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
    })
  );
});

// Public searchable primary studies library (154 verified studies with explicit studyDesign)
app.get('/api/cardiology/evidence/trials', (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(
    getTrialsListPayload({
      studyDesign: typeof req.query.studyDesign === 'string' ? req.query.studyDesign : undefined,
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
    })
  );
});

// Recommendations (published-only for learners; ?preview=1 strictly admin-gated)
app.get('/api/cardiology/evidence/recommendations', async (req: Request, res: Response) => {
  try {
    const wantsPreview = req.query.preview === '1' || req.query.preview === 'true';
    let isAdmin = false;
    if (wantsPreview) {
      await verifyAuthorizedAdmin(req);
      isAdmin = true;
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getRecommendationsPayload(isAdmin && wantsPreview));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(403).json({
      error: 'Administrator authorization is required to preview unpublished recommendations.',
    });
  }
});

// Clinical Decision Algorithms (published-only for learners; ?preview=1 strictly admin-gated)
app.get('/api/cardiology/evidence/algorithms', async (req: Request, res: Response) => {
  try {
    const wantsPreview = req.query.preview === '1' || req.query.preview === 'true';
    let isAdmin = false;
    if (wantsPreview) {
      await verifyAuthorizedAdmin(req);
      isAdmin = true;
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAlgorithmsPayload(isAdmin && wantsPreview));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(403).json({
      error: 'Administrator authorization is required to preview unpublished clinical algorithms.',
    });
  }
});

// Evidence Flashcards (published-only for learners; ?preview=1 strictly admin-gated)
app.get('/api/cardiology/evidence/flashcards', async (req: Request, res: Response) => {
  try {
    const wantsPreview = req.query.preview === '1' || req.query.preview === 'true';
    let isAdmin = false;
    if (wantsPreview) {
      await verifyAuthorizedAdmin(req);
      isAdmin = true;
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getFlashcardsPayload(isAdmin && wantsPreview));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(403).json({
      error: 'Administrator authorization is required to preview unpublished evidence flashcards.',
    });
  }
});

// Evidence Pilot Questions (published-only learner-safe projection; ?preview=1 strictly admin-gated, ZERO answer keys)
app.get('/api/cardiology/evidence/questions', async (req: Request, res: Response) => {
  try {
    const wantsPreview = req.query.preview === '1' || req.query.preview === 'true';
    let isAdmin = false;
    if (wantsPreview) {
      await verifyAuthorizedAdmin(req);
      isAdmin = true;
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getEvidenceQuestionsPayload(isAdmin && wantsPreview));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(403).json({
      error:
        'Administrator authorization is required to preview unpublished evidence pilot questions.',
    });
  }
});

// Server-side grading for the 50-question evidence pilot (blocks unpublished items for non-admins)
app.post('/api/cardiology/evidence/questions/:id/grade', async (req: Request, res: Response) => {
  try {
    const questionId = String(req.params.id || '').trim();
    const body = (req.body || {}) as { selectedIndex?: number };
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }

    const result = gradeEvidenceQuestionSubmission({
      questionId,
      selectedIndex: Number(body.selectedIndex),
      isAdminCaller,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to grade evidence question submission.',
    });
  }
});

// Evidence update monitoring status & change review queue
app.get('/api/cardiology/evidence/updates', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json(getEvidenceUpdateEventsList());
});

// Admin-only manual check against official free public APIs (Crossref, Europe PMC, PubMed)
app.post('/api/cardiology/evidence/updates/check', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const result = await runManualEvidenceUpdateCheck(admin.email);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Evidence update check failed.',
    });
  }
});

// Admin-only update event 6-stage Change Review Workflow transition
app.post(
  '/api/cardiology/evidence/updates/:eventId/transition',
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const eventId = String(req.params.eventId || '').trim();
      const body = (req.body || {}) as {
        toStatus?: EvidenceUpdateWorkflowStatus;
        notes?: string;
      };
      if (!body.toStatus) {
        res.status(400).json({ error: 'Target workflow status (toStatus) is required.' });
        return;
      }
      const updated = transitionEvidenceUpdateEventStatus({
        eventId,
        toStatus: body.toStatus,
        actorEmail: admin.email,
        notes: body.notes,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({ event: updated });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to transition update event.',
      });
    }
  }
);

// Admin-only full Evidence Governance Studio payload
app.get('/api/cardiology/evidence/admin/governance', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getAdminEvidenceGovernancePayload());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load evidence governance payload.',
    });
  }
});

// Admin-only full Reverse Evidence Dependency Graph
app.get('/api/cardiology/evidence/admin/dependencies', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getEvidenceDependencyGraphForAdmin());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load reverse dependency graph.',
    });
  }
});

// Admin-only controlled workflow transition for recommendations, algorithms, flashcards, or evidence questions
app.post('/api/cardiology/evidence/admin/workflow', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      artifactType?: 'recommendation' | 'algorithm' | 'flashcard' | 'evidence_question';
      artifactId?: string;
      toStatus?: CardiologyContentWorkflowStatus;
      markSpecialistReviewed?: boolean;
      reviewNotes?: string;
    };
    if (!body.artifactType || !body.artifactId || !body.toStatus) {
      res.status(400).json({
        error: 'artifactType, artifactId, and toStatus are required.',
      });
      return;
    }
    const updated = transitionEvidenceArtifactWorkflow({
      artifactType: body.artifactType,
      artifactId: body.artifactId,
      toStatus: body.toStatus,
      actorEmail: admin.email,
      markSpecialistReviewed: body.markSpecialistReviewed,
      reviewNotes: body.reviewNotes,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ record: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update evidence workflow status.',
    });
  }
});

// Admin-only live Crossref DOI metadata verification
app.post('/api/cardiology/evidence/admin/verify-doi', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const doi = String((req.body as { doi?: string })?.doi || '').trim();
    if (!doi) {
      res.status(400).json({ error: 'A DOI string is required.' });
      return;
    }
    const result = await verifyDoiMetadataLive(doi);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to verify DOI metadata.',
    });
  }
});

// =========================================================================
// CARDIOLOGY PHASE 6.5: PRODUCTION READINESS & SPECIALIST GOVERNANCE
// =========================================================================

// Admin-only central 21-area Production Readiness Dashboard
app.get('/api/cardiology/readiness/dashboard', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(buildProductionReadinessDashboard());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to build production readiness dashboard.',
    });
  }
});

// Admin-only non-clinical runtime capability probe (never writes clinical content)
app.post('/api/cardiology/readiness/capability-probe', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const probe = await runNonClinicalCapabilityProbe();
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(probe);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Capability probe failed.',
    });
  }
});

// Admin-only clinical asset inventory reconciliation (Phase 5E vs 6 resolved from on-disk manifests)
app.get('/api/cardiology/readiness/asset-reconciliation', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const force = req.query.refresh === 'true';
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(reconcileClinicalAssetInventories(force));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to reconcile clinical assets.',
    });
  }
});

// Admin-only 97-asset clinical media licensing & attribution risk audit
app.get('/api/cardiology/readiness/media-licensing', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const force = req.query.refresh === 'true';
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(auditClinicalMediaLicensing(force));
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to audit media licensing.',
    });
  }
});

// Admin-only integrated case cross-modality dependency audit (15 cases, 45 refs)
app.get('/api/cardiology/readiness/integrated-dependencies', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(auditIntegratedCaseDependencies());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to audit integrated case dependencies.',
    });
  }
});

// Admin-only 14-module unified Firestore seeding source catalog
app.get('/api/cardiology/readiness/seeding-catalog', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ modules: getUnifiedSeedingCatalogOverview() });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load seeding catalog.',
    });
  }
});

// Authenticated user role profile (separates Administrator vs Clinical Reviewer)
app.get('/api/cardiology/readiness/role-profile', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    let isAdministrator = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdministrator = true;
    } catch {
      isAdministrator = false;
    }
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      getRoleProfileForUser({
        uid: caller.uid,
        email: caller.email,
        isAdministrator,
      })
    );
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(401).json({ error: 'Authentication required.' });
  }
});

// Admin-only explicit Clinical Reviewer registration (never auto-granted from email)
app.post('/api/cardiology/readiness/reviewers/register', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      targetUid?: string;
      targetEmail?: string;
      specialty?: string;
      credentialNote?: string;
      active?: boolean;
    };
    const targetUid = String(body.targetUid || admin.uid).trim();
    const targetEmail = String(body.targetEmail || admin.email).trim();
    const specialty = String(body.specialty || 'Cardiology').trim();
    const credentialNote = String(body.credentialNote || '').trim();
    if (!credentialNote || credentialNote.length < 8) {
      res.status(400).json({
        error: 'A verifiable clinical credential note (minimum 8 characters) is required.',
      });
      return;
    }
    const profile = registerClinicalReviewerCredential({
      targetUid,
      targetEmail,
      specialty,
      credentials: credentialNote,
      assignedByAdminUid: admin.uid,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ profile });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to register clinical reviewer.',
    });
  }
});

// Admin-only unified specialist governance backlog (350 items across 8 modalities, P1-P4 prioritised)
app.get('/api/cardiology/governance/backlog', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const modality = (req.query.modality as ClinicalModalityKey | 'all' | undefined) || 'all';
    const priorityTier =
      (req.query.priority as ClinicalReviewPriorityTier | 'all' | undefined) || 'all';
    const status =
      (req.query.status as CardiologyContentWorkflowStatus | 'all' | undefined) || 'all';
    const search = typeof req.query.search === 'string' ? req.query.search : '';
    const limit = Math.min(200, Math.max(1, Number(req.query.limit) || 25));
    const offset = Math.max(0, Number(req.query.offset) || 0);

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(
      buildUnifiedGovernanceBacklog({
        modality: modality === 'all' ? undefined : modality,
        priorityTier: priorityTier === 'all' ? undefined : priorityTier,
        status: status === 'all' ? undefined : status,
        search,
        limit,
        offset,
      })
    );
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load unified governance backlog.',
    });
  }
});

// Admin-only individual specialist review action (10 actions; ZERO "Approve All")
app.post('/api/cardiology/governance/review', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      itemId?: string;
      action?: SpecialistReviewActionType;
      checklistCompleted?: boolean;
      rationale?: string;
    };
    if (!body.itemId || !body.action) {
      res.status(400).json({ error: 'itemId and action are required.' });
      return;
    }
    const updated = applySpecialistReviewAction({
      itemId: String(body.itemId).trim(),
      action: body.action,
      actorUid: admin.uid,
      actorEmail: admin.email,
      isAdministrator: true,
      checklistCompleted: Boolean(body.checklistCompleted),
      rationale: String(body.rationale || ''),
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ item: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to apply review action.',
    });
  }
});

// Admin-only 51-item Incomplete Question Resolution Queue
app.get('/api/cardiology/governance/incomplete-queue', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getIncompleteQuestionQueue());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load incomplete question queue.',
    });
  }
});

// Admin-only record disposition for an incomplete question template
app.post(
  '/api/cardiology/governance/incomplete-queue/:questionId/disposition',
  async (req: Request, res: Response) => {
    try {
      const admin = await verifyAuthorizedAdmin(req);
      const questionId = String(req.params.questionId || '').trim();
      const body = (req.body || {}) as {
        strategy?: IncompleteQuestionResolutionStrategy;
        notes?: string;
      };
      if (!body.strategy) {
        res.status(400).json({ error: 'Resolution strategy is required.' });
        return;
      }
      const updated = recordIncompleteQuestionDisposition({
        questionId,
        strategy: body.strategy,
        notes: String(body.notes || ''),
        actorEmail: admin.email,
      });
      res.setHeader('Cache-Control', 'private, no-store');
      res.json({ item: updated });
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const status = (err as Error & { statusCode?: number }).statusCode || 500;
      res.status(status).json({
        error: err instanceof Error ? err.message : 'Unable to record incomplete question disposition.',
      });
    }
  }
);

// Admin-only 41-artifact Evidence Supersession Review Queue
app.get('/api/cardiology/governance/supersession-queue', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getEvidenceSupersessionReviewQueue());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load evidence supersession queue.',
    });
  }
});

// Admin-only classify an evidence supersession artifact
app.post('/api/cardiology/governance/supersession-queue/classify', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      artifactKey?: string;
      classification?: EvidenceSupersessionClassification;
      proposedCorrection?: string;
    };
    if (!body.artifactKey || !body.classification) {
      res.status(400).json({ error: 'artifactKey and classification are required.' });
      return;
    }
    const updated = classifyEvidenceSupersessionArtifact({
      artifactKey: String(body.artifactKey).trim(),
      classification: body.classification,
      proposedCorrection: String(body.proposedCorrection || ''),
      actorEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ item: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to classify supersession artifact.',
    });
  }
});

// Admin-only manual gated controlled release stage transition (no auto-advance)
app.post('/api/cardiology/readiness/release-stage', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const targetStage = Number((req.body as { targetStage?: number })?.targetStage) as ControlledReleaseStageNumber;
    if (![1, 2, 3, 4, 5].includes(targetStage)) {
      res.status(400).json({ error: 'targetStage must be an integer between 1 and 5.' });
      return;
    }
    const stages = attemptReleaseStageTransition(targetStage);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ stages });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Release stage transition blocked.',
    });
  }
});

// Admin-only read-only Cardiology Backup export (JSON or ZIP with SHA-256 manifest, secret-free)
app.get('/api/cardiology/backup/export', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const format = String(req.query.format || 'json').toLowerCase();
    const bundle = generateCardiologyBackupBundle(admin.email);
    const dateStamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Cache-Control', 'private, no-store');
    if (format === 'zip') {
      const zipBuf = buildCardiologyBackupZipBuffer(bundle);
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="cardiology-backup-${dateStamp}.zip"`
      );
      res.setHeader('Content-Length', String(zipBuf.length));
      res.send(zipBuf);
      return;
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="cardiology-backup-${dateStamp}.json"`
    );
    res.json(bundle);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to export Cardiology backup.',
    });
  }
});

// Admin-only non-destructive Restore Dry-Run verification
app.post('/api/cardiology/backup/restore-dry-run', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = req.body as { bundle?: CardiologyBackupBundle; useFreshSnapshot?: boolean };
    const candidate =
      body?.useFreshSnapshot || !body?.bundle
        ? generateCardiologyBackupBundle(admin.email)
        : body.bundle;
    const report = runBackupRestoreDryRun(candidate);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(report);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Restore dry-run failed.',
    });
  }
});

// Admin-only Free-Tier Resource Monitoring Snapshot (separates measured vs estimated)
app.get('/api/cardiology/operations/resources', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getFreeTierResourceMonitoringSnapshot());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load resource monitoring snapshot.',
    });
  }
});

// Admin-only External Free-Tier Scheduler Readiness Report
app.get('/api/cardiology/operations/scheduler', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getSchedulerReadinessReport());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load scheduler readiness report.',
    });
  }
});

// Token-authenticated external free-tier scheduler endpoint (fail-closed HTTP 401 when token unset/invalid)
app.post('/api/cardiology/evidence/updates/scheduled-check', async (req: Request, res: Response) => {
  try {
    const providedToken =
      typeof req.headers['x-evidence-scheduler-token'] === 'string'
        ? req.headers['x-evidence-scheduler-token']
        : undefined;
    const result = await runExternalScheduledEvidenceCheck(providedToken);
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(200).json(result);
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Scheduled evidence check failed.',
    });
  }
});

// Durable Examination Session Endpoints (Phase 6.5 — fail-closed HTTP 503 for scored learner exams unless production_backend_verified)
app.post('/api/cardiology/durable-exams/start', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    let isAdminCaller = false;
    try {
      await verifyAuthorizedAdmin(req);
      isAdminCaller = true;
    } catch {
      isAdminCaller = false;
    }
    const body = (req.body || {}) as {
      examType?: DurableExamType;
      isAdminPreview?: boolean;
      durationSeconds?: number;
      questions?: DurableSessionQuestionSeed[];
      caseIds?: string[];
      maxClinicalCaseStage?: number;
    };
    const session = await defaultDurableExamManager.createSession({
      userId: caller.uid,
      isAdminCaller,
      isAdminPreview: Boolean(body.isAdminPreview && isAdminCaller),
      examType: body.examType || 'general_cardiology',
      questions: Array.isArray(body.questions) ? body.questions : [],
      caseIds: Array.isArray(body.caseIds) ? body.caseIds : [],
      durationSeconds: Number(body.durationSeconds) || 1800,
      maxClinicalCaseStage: Number(body.maxClinicalCaseStage) || 1,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json({ session });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    const code = (err as Error & { code?: string }).code;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to start examination session.',
      code,
    });
  }
});

app.get('/api/cardiology/durable-exams/my-sessions', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const sessions = await defaultDurableExamManager.listUserSessions(caller.uid);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      persistenceMode: detectPersistenceMode(),
      scoredLearnerExamsEnabled: detectPersistenceMode() === 'production_backend_verified',
      sessions,
    });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to list examination sessions.',
    });
  }
});

app.get('/api/cardiology/durable-exams/:sessionId', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const session = await defaultDurableExamManager.recoverSession({
      sessionId: String(req.params.sessionId || '').trim(),
      callerUid: caller.uid,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ session });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to recover examination session.',
    });
  }
});

app.post('/api/cardiology/durable-exams/:sessionId/answer', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const body = (req.body || {}) as {
      questionId?: string;
      selectedDisplayIndex?: number;
      expectedRevision?: number;
      idempotencyKey?: string;
    };
    const session = await defaultDurableExamManager.saveAnswer({
      sessionId: String(req.params.sessionId || '').trim(),
      callerUid: caller.uid,
      questionId: String(body.questionId || '').trim(),
      selectedDisplayIndex: Number(body.selectedDisplayIndex),
      expectedRevision:
        typeof body.expectedRevision === 'number' ? body.expectedRevision : undefined,
      idempotencyKey: typeof body.idempotencyKey === 'string' ? body.idempotencyKey : undefined,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ session });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to save examination answer.',
    });
  }
});

app.post('/api/cardiology/durable-exams/:sessionId/flag', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const body = (req.body || {}) as {
      questionId?: string;
      flagged?: boolean;
      expectedRevision?: number;
    };
    const session = await defaultDurableExamManager.toggleFlag({
      sessionId: String(req.params.sessionId || '').trim(),
      callerUid: caller.uid,
      questionId: String(body.questionId || '').trim(),
      flagged: Boolean(body.flagged),
      expectedRevision:
        typeof body.expectedRevision === 'number' ? body.expectedRevision : undefined,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ session });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update flagged question state.',
    });
  }
});

app.post('/api/cardiology/durable-exams/:sessionId/stage', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const body = (req.body || {}) as {
      requestedStage?: number;
      expectedRevision?: number;
    };
    const session = await defaultDurableExamManager.advanceAuthorisedCaseStage({
      sessionId: String(req.params.sessionId || '').trim(),
      callerUid: caller.uid,
      requestedStage: Number(body.requestedStage),
      expectedRevision:
        typeof body.expectedRevision === 'number' ? body.expectedRevision : undefined,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ session });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to advance clinical case stage.',
    });
  }
});

app.post('/api/cardiology/durable-exams/:sessionId/submit', async (req: Request, res: Response) => {
  try {
    const caller = await verifyAuthenticatedUser(req);
    const result = await defaultDurableExamManager.submitSession({
      sessionId: String(req.params.sessionId || '').trim(),
      callerUid: caller.uid,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to submit examination session.',
    });
  }
});

/* ============================================================================
 * PHASE 6.6: PRODUCTION ACTIVATION & CONTROLLED LEARNER PILOT ROUTES (ADMIN ONLY)
 * ========================================================================== */

app.get('/api/cardiology/activation/overview', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(buildPhase66ActivationOverview());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Phase 6.6 activation overview.',
    });
  }
});

app.get('/api/cardiology/activation/pilot-review-pack', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(buildPilotSpecialistReviewPack());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load 60-question pilot review pack.',
    });
  }
});

app.get('/api/cardiology/activation/seeding-audit', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(buildSeedingCompletenessAudit());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load seeding completeness audit.',
    });
  }
});

app.get('/api/cardiology/activation/backup-coverage', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(buildCompleteBackupCoverageReport());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load backup coverage report.',
    });
  }
});

app.post('/api/cardiology/activation/migration/dry-run', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      destinationProjectId?: string;
      destinationDatabaseId?: string;
    };
    const plan = buildNonDestructiveMigrationPlan({
      destinationProjectId: body.destinationProjectId,
      destinationDatabaseId: body.destinationDatabaseId,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(plan);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Unable to run migration dry-run.',
    });
  }
});

app.post('/api/cardiology/activation/run-integration-tests', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const report = await runIsolatedProductionIntegrationTests();
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(report);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to run production integration tests.',
    });
  }
});

app.post('/api/cardiology/activation/curriculum-target', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as { option?: 'option_a_2100' | 'option_b_2000'; confirmed?: boolean };
    if (!body.confirmed || (body.option !== 'option_a_2100' && body.option !== 'option_b_2000')) {
      res.status(400).json({
        error: 'Explicit administrator confirmation (`confirmed: true`) and option (`option_a_2100` or `option_b_2000`) are required.',
      });
      return;
    }
    const updated = confirmCurriculumTargetSelection({
      option: body.option,
      adminEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(updated);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to confirm curriculum target.',
    });
  }
});

app.post('/api/cardiology/activation/qa-checklist/:itemId', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const body = (req.body || {}) as {
      desktopStatus?: 'not_tested' | 'passed_by_admin' | 'failed_by_admin';
      iphoneStatus?: 'not_tested' | 'passed_by_admin' | 'failed_by_admin';
      notes?: string;
    };
    const updated = recordManualDeviceQaConfirmation({
      id: String(req.params.itemId || '').trim(),
      desktopStatus: body.desktopStatus,
      iphoneStatus: body.iphoneStatus,
      notes: body.notes,
      adminEmail: admin.email,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ item: updated });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(400).json({
      error: err instanceof Error ? err.message : 'Unable to record manual device QA result.',
    });
  }
});

// ============================================================================
// PHASE 7A: GENERAL CARDIOLOGY QUESTION BANK (PROTECTED SERVER-SIDE STORAGE)
// ============================================================================

// Bounded paginated learner-safe General Cardiology Question Bank query.
// Non-admins receive ONLY published questions (0 unpublished drafts).
// Verified admins may pass ?includeDrafts=true for sanitised pre-answer preview.
app.get('/api/cardiology/general-questions', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = String(req.query.includeDrafts || '').toLowerCase() === 'true';
    let isVerifiedAdmin = false;
    if (wantsDrafts) {
      await verifyAuthorizedAdmin(req);
      isVerifiedAdmin = true;
    }

    const rawCategories = String(req.query.categories || '').trim();
    const categories = rawCategories
      ? rawCategories
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean)
      : [];

    const payload = queryGeneralCardiologyQuestions({
      categories,
      subcategory: String(req.query.subcategory || ''),
      difficulty: String(req.query.difficulty || ''),
      guidelineFramework: String(req.query.guidelineFramework || ''),
      questionType: String(req.query.questionType || ''),
      workflowStatus: String(req.query.workflowStatus || ''),
      batchId: String(req.query.batchId || ''),
      trialOnly: String(req.query.trialOnly || '').toLowerCase() === 'true',
      search: String(req.query.search || ''),
      page: Number(req.query.page) || 1,
      pageSize: Number(req.query.pageSize) || 20,
      shuffleSeed: String(req.query.shuffleSeed || ''),
      includeDrafts: wantsDrafts,
      isVerifiedAdmin,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(payload);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to query general cardiology questions.',
    });
  }
});

// Server-side grading for General Cardiology Question Bank.
// Unpublished drafts fail closed (HTTP 403) unless caller is a verified admin.
app.post('/api/cardiology/general-questions/:id/grade', async (req: Request, res: Response) => {
  try {
    let isVerifiedAdmin = false;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      try {
        await verifyAuthorizedAdmin(req);
        isVerifiedAdmin = true;
      } catch {
        isVerifiedAdmin = false;
      }
    }

    const questionId = String(req.params.id || '').trim();
    const body = (req.body || {}) as { selectedIndex?: unknown };
    const selectedIndex = Number(body.selectedIndex);

    const outcome = gradeGeneralCardiologyQuestion({
      questionId,
      selectedIndex,
      isVerifiedAdmin,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    if (!outcome.ok) {
      res.status(outcome.status).json({ error: outcome.error });
      return;
    }
    res.json(outcome.result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to grade general cardiology question.',
    });
  }
});

// Admin-only Phase 7A Authoring Progress & Quality Manifest
app.get('/api/cardiology/admin/general-questions/manifest', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const manifest = buildGeneralCardiologyAuthoringManifest();
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ manifest });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load Phase 7A authoring manifest.',
    });
  }
});

// Admin-only paginated full draft inspection (with per-question extended QC report)
app.get('/api/cardiology/admin/general-questions', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const rawCategories = String(req.query.categories || '').trim();
    const categories = rawCategories
      ? rawCategories
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean)
      : [];

    const payload = queryAdminFullGeneralQuestions({
      categories,
      subcategory: String(req.query.subcategory || ''),
      difficulty: String(req.query.difficulty || ''),
      guidelineFramework: String(req.query.guidelineFramework || ''),
      workflowStatus: String(req.query.workflowStatus || ''),
      batchId: String(req.query.batchId || ''),
      trialOnly: String(req.query.trialOnly || '').toLowerCase() === 'true',
      search: String(req.query.search || ''),
      page: Number(req.query.page) || 1,
      pageSize: Number(req.query.pageSize) || 20,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(payload);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load admin general questions.',
    });
  }
});

// Admin-only controlled draft update and human specialist workflow transition
app.patch('/api/cardiology/admin/general-questions/:id', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const questionId = String(req.params.id || '').trim();
    const patch = (req.body || {}) as AdminDraftUpdatePatch;

    const outcome = updateGeneralCardiologyDraft({
      questionId,
      actorEmail: admin.email,
      actorUid: admin.uid,
      patch,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    if (!outcome.ok) {
      res.status(outcome.status).json({ error: outcome.error });
      return;
    }
    res.json({ question: outcome.question, qcReport: outcome.qcReport });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to update general cardiology draft.',
    });
  }
});

// Server-enforced administrator session verification (401 unauthenticated, 403 non-admin, 200 authorized admin)
app.get('/api/cardiology/admin/verify-session', async (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'private, no-store');
  try {
    const user = await verifyAuthenticatedUser(req);
    const me = resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    try {
      await verifyAuthorizedAdmin(req);
    } catch {
      res.status(403).json({
        authorized: false,
        role: me.account.role,
        accessStatus: me.account.accessStatus,
        error: `Access denied: Your account role (${me.account.role}) does not have administrator privileges.`,
      });
      return;
    }
    res.json({
      authorized: true,
      role: me.account.role,
      isPrimaryAdmin: me.account.role === 'PRIMARY_ADMINISTRATOR',
      isAdmin: true,
    });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      authorized: false,
      error: err instanceof Error ? err.message : 'Unable to verify administrator session.',
    });
  }
});

// Admin-only Read-Only 9-Bank Audit Export (extends general-bank export to cover all 9 banks / 3,050 items)
const handleAdminNineBankAuditExport = async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const payload = exportReadOnlyNineBankAuditPayload();
    res.setHeader('Cache-Control', 'private, no-store');
    if (String(req.query.download || '') === '1') {
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="cardiology-masterclass-9bank-audit-export.json"'
      );
    }
    res.json(payload);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to generate 9-bank read-only audit export.',
    });
  }
};

app.get('/api/cardiology/admin/general-questions/export', handleAdminNineBankAuditExport);
app.get('/api/cardiology/admin/audit-export', handleAdminNineBankAuditExport);

/* ============================================================================
 * PHASE 7F: UNIFIED EXAMINATION & INTELLIGENT REVISION SYSTEM (ALL 9 BANKS / 3,050 Qs)
 * ========================================================================== */

app.get('/api/cardiology/unified-exam/catalog', async (req: Request, res: Response) => {
  try {
    const wantsDrafts = String(req.query.includeDrafts || '').toLowerCase() === 'true';
    let isVerifiedAdmin = false;
    if (wantsDrafts) {
      await verifyAuthorizedAdmin(req);
      isVerifiedAdmin = true;
    }
    const catalog = getUnifiedExamCatalog({
      isVerifiedAdmin,
      includeDrafts: wantsDrafts,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(catalog);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    if (err instanceof UnifiedExamHttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load unified exam catalog.',
    });
  }
});

app.post('/api/cardiology/unified-exam/sessions', async (req: Request, res: Response) => {
  try {
    const body = (req.body || {}) as Partial<CreateUnifiedExamSessionInput>;
    const wantsDrafts = Boolean(body.includeDrafts);
    let callerUid: string;
    let callerEmail: string;
    let isVerifiedAdmin = false;

    if (wantsDrafts) {
      const admin = await verifyAuthorizedAdmin(req);
      callerUid = admin.uid;
      callerEmail = admin.email;
      isVerifiedAdmin = true;
    } else {
      const user = await verifyAuthenticatedUser(req);
      callerUid = user.uid;
      callerEmail = user.email;
      try {
        await verifyAuthorizedAdmin(req);
        isVerifiedAdmin = true;
      } catch {
        isVerifiedAdmin = false;
      }
    }

    const payload = createUnifiedExamSession({
      ownerUid: callerUid,
      ownerEmail: callerEmail,
      isVerifiedAdmin,
      includeDrafts: wantsDrafts,
      preset: body.preset || 'quick_20',
      mode: body.mode,
      banks: body.banks,
      categories: body.categories,
      difficulty: body.difficulty,
      guidelineFramework: body.guidelineFramework,
      questionCount: body.questionCount,
      durationMinutes: body.durationMinutes,
      deckFilter: body.deckFilter,
      incorrectQuestionIds: body.incorrectQuestionIds,
      attemptedQuestionIds: body.attemptedQuestionIds,
      bookmarkedQuestionIds: body.bookmarkedQuestionIds,
      seed: body.seed,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(payload);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    if (err instanceof UnifiedExamHttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to start unified examination session.',
    });
  }
});

app.post('/api/cardiology/unified-exam/sessions/:sessionId/answer', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as {
      questionId?: string;
      selectedIndex?: number;
      confidence?: 'low' | 'moderate' | 'high';
    };

    const result = submitUnifiedExamAnswer({
      sessionId,
      callerUid: user.uid,
      questionId: String(body.questionId || '').trim(),
      selectedIndex: Number(body.selectedIndex),
      confidence: body.confidence,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    if (err instanceof UnifiedExamHttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to record unified exam answer.',
    });
  }
});

app.post('/api/cardiology/unified-exam/sessions/:sessionId/flag', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as { questionId?: string; flagged?: boolean };

    const result = toggleUnifiedExamFlag({
      sessionId,
      callerUid: user.uid,
      questionId: String(body.questionId || '').trim(),
      flagged: Boolean(body.flagged),
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    if (err instanceof UnifiedExamHttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to update question flag.',
    });
  }
});

app.post('/api/cardiology/unified-exam/sessions/:sessionId/complete', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const report = completeUnifiedExamSession({
      sessionId,
      callerUid: user.uid,
    });

    res.setHeader('Cache-Control', 'private, no-store');
    res.json(report);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    if (err instanceof UnifiedExamHttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to complete unified examination session.',
    });
  }
});

/* ============================================================================
 * PHASE 7H: SHARED LEARNING BETA, MULTI-USER RBAC, INVITATIONS & PRACTICE API
 * Separate from production examination endpoints (zero weakening of production gates)
 * ========================================================================== */

function handleBetaApiError(err: unknown, res: Response, fallbackMessage: string): void {
  if (handleAuthOrRateLimitResponse(err, res)) return;
  if (err instanceof SharedBetaHttpError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }
  res.status(500).json({
    error: err instanceof Error ? err.message : fallbackMessage,
  });
}

// 1. Public non-sensitive overview for Landing Page (ZERO protected content)
app.get('/api/cardiology/beta/public-status', (_req: Request, res: Response) => {
  try {
    res.setHeader('Cache-Control', 'public, max-age=30');
    res.json(getPublicBetaStatus());
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load public beta status.');
  }
});

// 2. Authenticated user profile, RBAC permissions & beta eligibility counts
app.get('/api/cardiology/beta/me', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-me:${user.uid}`, 90, 60_000);
    const payload = resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(payload);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to verify beta access profile.');
  }
});

// 3. Update own safe learner profile fields (strictly ignores role/status fields)
app.patch('/api/cardiology/beta/profile', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-profile:${user.uid}`, 30, 60_000);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as {
      displayName?: string;
      institution?: string;
      trainingLevel?: string;
      examinationTarget?: string;
    };
    const updated = updateOwnUserProfile(user.uid, body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ account: updated });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to update user profile.');
  }
});

// 4. Submit access request note (Mode B: Admin Approval)
app.post('/api/cardiology/beta/request-access', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-req:${user.uid}`, 15, 60_000);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as {
      note?: string;
      institution?: string;
      trainingLevel?: string;
      examinationTarget?: string;
    };
    const updated = submitAccessRequestNote(user.uid, body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ account: updated });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to submit access request.');
  }
});

// 5. Redeem cryptographic beta invitation token (activates LEARNER role only)
app.post('/api/cardiology/beta/invitations/redeem', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as { token?: string };
    const authMe = redeemBetaInvitation(user.uid, String(body.token || ''));
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(authMe);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to redeem invitation.');
  }
});

// 6. Beta content eligibility audit (actual counts across all 9 banks, zero answer keys)
app.get('/api/cardiology/beta/eligibility', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-elig:${user.uid}`, 60, 60_000);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getBetaInventoryEligibilityAudit());
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load beta eligibility audit.');
  }
});

// 7. Bounded paginated sanitized beta question browse (max 25/page, zero answer keys)
app.get('/api/cardiology/beta/questions', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-qlist:${user.uid}`, 60, 60_000);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const bankKey = req.query.bankKey ? (String(req.query.bankKey) as UnifiedBankKey) : undefined;
    const category = req.query.category ? String(req.query.category) : undefined;
    const difficulty = req.query.difficulty ? String(req.query.difficulty) : undefined;
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 15);
    const result = listSanitizedBetaQuestions(user.uid, {
      bankKey,
      category,
      difficulty,
      page,
      limit,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to browse beta questions.');
  }
});

// 8a. Preview Beta Practice Pool (effective count, timer, feedback mode, shortfall)
app.post('/api/cardiology/beta/sessions/preview', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as BetaPracticeSessionCreateInput;
    const preview = previewBetaPracticeSessionPool(user.uid, body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(preview);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to preview beta practice pool.');
  }
});

// 8. Authorised Beta Practice Sessions (separate from /api/cardiology/unified-exam/*)
app.post('/api/cardiology/beta/sessions', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-sess-create:${user.uid}`, 30, 3_600_000);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as BetaPracticeSessionCreateInput;
    const payload = createBetaPracticeSession(user.uid, body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(payload);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to start beta practice session.');
  }
});

app.post('/api/cardiology/beta/sessions/:sessionId/answer', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-sess-ans:${user.uid}`, 120, 60_000);
    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as {
      questionId?: string;
      selectedIndex?: number;
      confidence?: 'low' | 'moderate' | 'high';
    };
    const result = submitBetaSessionAnswer(user.uid, sessionId, {
      questionId: String(body.questionId || '').trim(),
      selectedIndex: Number(body.selectedIndex),
      confidence: body.confidence,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to grade beta practice answer.');
  }
});

app.post('/api/cardiology/beta/sessions/:sessionId/flag', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as { questionId?: string };
    const result = toggleBetaSessionFlag(user.uid, sessionId, String(body.questionId || '').trim());
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to update beta session flag.');
  }
});

app.post('/api/cardiology/beta/sessions/:sessionId/complete', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const rawReason = String((req.body as { reason?: string } | undefined)?.reason || '');
    const reason =
      rawReason === 'timer_expired' || rawReason === 'manual_finish' || rawReason === 'all_answered'
        ? rawReason
        : undefined;
    const report = completeBetaPracticeSession(user.uid, sessionId, reason);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(report);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to complete beta practice session.');
  }
});

// 9. Community Question Reporting (learners submit & see only their own reports)
app.post('/api/cardiology/beta/reports', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    enforceBetaRateLimit(`beta-report:${user.uid}`, 20, 60_000);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as {
      questionId?: string;
      bankKey?: string;
      questionCode?: string;
      category?: CommunityReportCategory;
      comment?: string;
    };
    const report = submitCommunityQuestionReport(user.uid, {
      questionId: String(body.questionId || '').trim(),
      bankKey: body.bankKey,
      questionCode: body.questionCode,
      category: body.category as CommunityReportCategory,
      comment: body.comment,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json({ report });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to submit community question report.');
  }
});

app.get('/api/cardiology/beta/reports/mine', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ reports: listMyCommunityReports(user.uid) });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load your submitted reports.');
  }
});

// 10. Administrator & Clinical Reviewer Beta Access Management Endpoints
app.get('/api/cardiology/beta/admin/users', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const users = listBetaUsersForAdmin(user.uid, {
      query: req.query.q ? String(req.query.q) : undefined,
      role: req.query.role ? String(req.query.role) : undefined,
      status: req.query.status ? String(req.query.status) : undefined,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ users });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to list beta users.');
  }
});

app.post('/api/cardiology/beta/admin/users/:uid/action', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const targetUid = String(req.params.uid || '').trim();
    const updated = performAdminUserAction(
      user.uid,
      targetUid,
      (req.body || {}) as AdminUserActionPayload
    );
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ user: updated });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to apply user access action.');
  }
});

app.get('/api/cardiology/beta/admin/invitations', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ invitations: listBetaInvitations(user.uid) });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to list beta invitations.');
  }
});

app.post('/api/cardiology/beta/admin/invitations', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as {
      label?: string;
      restrictedEmail?: string | null;
      expiresInHours?: number;
      maxUses?: number;
    };
    const invitation = createBetaInvitation(user.uid, body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json({ invitation });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to create invitation.');
  }
});

app.post('/api/cardiology/beta/admin/invitations/:id/revoke', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const invitation = revokeBetaInvitation(user.uid, String(req.params.id || '').trim());
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ invitation });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to revoke invitation.');
  }
});

app.get('/api/cardiology/beta/admin/settings', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ settings: getBetaSystemSettingsForAdmin(user.uid) });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load beta settings.');
  }
});

app.patch('/api/cardiology/beta/admin/settings', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const settings = updateBetaSystemSettings(user.uid, req.body || {});
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ settings });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to update beta settings.');
  }
});

app.get('/api/cardiology/beta/admin/analytics', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getBetaAggregateAnalytics(user.uid));
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load aggregate beta analytics.');
  }
});

app.get('/api/cardiology/beta/admin/reports', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const status = req.query.status ? String(req.query.status) : undefined;
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ reports: listCommunityReportsForTriage(user.uid, status) });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load community question reports.');
  }
});

app.patch('/api/cardiology/beta/admin/reports/:id', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as { status?: CommunityReportStatus; resolutionNote?: string };
    const report = triageCommunityReport(user.uid, String(req.params.id || '').trim(), {
      status: body.status as CommunityReportStatus,
      resolutionNote: body.resolutionNote,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({ report });
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to triage report.');
  }
});

app.post('/api/cardiology/beta/admin/safety-flag', async (req: Request, res: Response) => {
  try {
    const user = await verifyAuthenticatedUser(req);
    resolveOrRegisterUser({
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoUrl: user.photoUrl,
    });
    const body = (req.body || {}) as { questionId?: string; flagged?: boolean; reason?: string };
    const result = setQuestionClinicalSafetyFlag(
      user.uid,
      String(body.questionId || '').trim(),
      Boolean(body.flagged),
      String(body.reason || '')
    );
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to update clinical safety flag.');
  }
});

// ============================================================================
// DEDICATED PUBLIC GUEST EDUCATIONAL PRACTICE ROUTES (NO REGISTRATION REQUIRED)
// Strictly isolated from authenticated admin/reviewer & formal exam endpoints.
// ============================================================================

function extractGuestToken(req: Request): string {
  const headerToken = req.headers['x-cardiology-guest-token'];
  if (typeof headerToken === 'string' && headerToken.trim()) {
    return headerToken.trim();
  }
  const authHeader = String(req.headers.authorization || '').trim();
  if (authHeader.startsWith('Guest ')) {
    return authHeader.slice(6).trim();
  }
  return '';
}

function extractClientIp(req: Request): string {
  return String(req.ip || req.socket?.remoteAddress || 'unknown');
}

// 1. Public non-sensitive Guest Beta status & 9-bank overview (ZERO stems or answer keys)
app.get('/api/cardiology/public-guest/status', (_req: Request, res: Response) => {
  try {
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(getPublicGuestStatus());
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load public guest beta status.');
  }
});

// 2. Mint temporary cryptographic guest session token (held in JS memory only)
app.post('/api/cardiology/public-guest/session-token', (req: Request, res: Response) => {
  try {
    const tokenPayload = issuePublicGuestToken(extractClientIp(req));
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(tokenPayload);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to initialize guest learning session.');
  }
});

// 3. Bounded paginated sanitized guest question browse (max 20/page, bulk-extraction capped, zero answer keys)
app.get('/api/cardiology/public-guest/questions', (req: Request, res: Response) => {
  try {
    const token = extractGuestToken(req);
    const bankKey = req.query.bankKey ? (String(req.query.bankKey) as UnifiedBankKey) : undefined;
    const category = req.query.category ? String(req.query.category) : undefined;
    const difficulty = req.query.difficulty ? String(req.query.difficulty) : undefined;
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const result = listPublicGuestQuestions(token, extractClientIp(req), {
      bankKey,
      category,
      difficulty,
      page,
      limit,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to load guest-eligible questions.');
  }
});

// 3b. Preview guest practice session pool (effective count, timer, feedback mode, shortfall)
app.post('/api/cardiology/public-guest/sessions/preview', (req: Request, res: Response) => {
  try {
    const token = extractGuestToken(req);
    const body = (req.body || {}) as BetaPracticeSessionCreateInput;
    const preview = previewPublicGuestSessionPool(token, body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(preview);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to preview guest practice pool.');
  }
});

// 4. Create isolated guest practice session (answer-free payload pre-submission)
app.post('/api/cardiology/public-guest/sessions', (req: Request, res: Response) => {
  try {
    const token = extractGuestToken(req);
    const body = (req.body || {}) as BetaPracticeSessionCreateInput;
    const payload = createPublicGuestSession(token, extractClientIp(req), body);
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(201).json(payload);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to start guest practice session.');
  }
});

// 5. Submit guest answer & receive authoritative explanation post-submission (enforces session ownership)
app.post('/api/cardiology/public-guest/sessions/:sessionId/answer', (req: Request, res: Response) => {
  try {
    const token = extractGuestToken(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as {
      questionId?: string;
      selectedIndex?: number;
      confidence?: 'low' | 'moderate' | 'high';
    };
    const result = submitPublicGuestSessionAnswer(token, sessionId, {
      questionId: String(body.questionId || '').trim(),
      selectedIndex: Number(body.selectedIndex),
      confidence: body.confidence,
    });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to grade guest practice answer.');
  }
});

// 6. Toggle flag within owned guest session
app.post('/api/cardiology/public-guest/sessions/:sessionId/flag', (req: Request, res: Response) => {
  try {
    const token = extractGuestToken(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const body = (req.body || {}) as { questionId?: string };
    const result = togglePublicGuestSessionFlag(token, sessionId, String(body.questionId || '').trim());
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(result);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to update guest session flag.');
  }
});

// 7. Complete owned guest session & reveal full explanation breakdown
app.post('/api/cardiology/public-guest/sessions/:sessionId/complete', (req: Request, res: Response) => {
  try {
    const token = extractGuestToken(req);
    const sessionId = String(req.params.sessionId || '').trim();
    const rawReason = String((req.body as { reason?: string } | undefined)?.reason || '');
    const reason =
      rawReason === 'timer_expired' || rawReason === 'manual_finish' || rawReason === 'all_answered'
        ? rawReason
        : undefined;
    const report = completePublicGuestSession(token, sessionId, reason);
    res.setHeader('Cache-Control', 'private, no-store');
    res.json(report);
  } catch (err) {
    handleBetaApiError(err, res, 'Unable to complete guest practice session.');
  }
});

// Lightweight Question Bank Index & Honest Real-Time Counters (never downloads 1,000 full questions at once)
app.get('/api/qbank/summary', (_req: Request, res: Response) => {
  try {
    res.json(getQuestionBankSummary());
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to load question bank summary.',
    });
  }
});

// Paginated Question Bank Query (Learner-facing strictly gated to Verified & Approved + Published)
app.get('/api/qbank/questions', async (req: Request, res: Response) => {
  try {
    const governanceRaw = String(req.query.governanceFilter || 'ALL');
    const requestingAdminDrafts =
      req.query.includeDrafts === 'true' ||
      (governanceRaw !== 'ALL' && governanceRaw !== 'APPROVED');

    let allowDraftsForAdmin = false;
    if (requestingAdminDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        allowDraftsForAdmin = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(401).json({
          error:
            err instanceof Error
              ? err.message
              : 'Administrator authorization required to access draft questions.',
        });
        return;
      }
    }

    const idsParam = typeof req.query.ids === 'string' && req.query.ids.trim()
      ? req.query.ids.split(',').map((s) => s.trim()).filter(Boolean)
      : undefined;
    const excludeParam = typeof req.query.excludeIds === 'string' && req.query.excludeIds.trim()
      ? req.query.excludeIds.split(',').map((s) => s.trim()).filter(Boolean)
      : undefined;

    const governanceFilter = (
      [
        'ALL',
        'PENDING_VERIFICATION',
        'APPROVED',
        'UNRESOLVED_EVIDENCE',
        'REJECTED',
      ] as const
    ).includes(governanceRaw as 'ALL')
      ? (governanceRaw as
          | 'ALL'
          | 'PENDING_VERIFICATION'
          | 'APPROVED'
          | 'UNRESOLVED_EVIDENCE'
          | 'REJECTED')
      : 'ALL';

    const result = queryPaginatedQuestions({
      page: Number(req.query.page) || 1,
      pageSize: Number(req.query.pageSize) || 20,
      topic: typeof req.query.topic === 'string' ? req.query.topic : undefined,
      expansionBucket:
        typeof req.query.expansionBucket === 'string' ? req.query.expansionBucket : undefined,
      subtopic: typeof req.query.subtopic === 'string' ? req.query.subtopic : undefined,
      difficulty: typeof req.query.difficulty === 'string' ? req.query.difficulty : undefined,
      search: typeof req.query.search === 'string' ? req.query.search : undefined,
      ids: idsParam,
      excludeIds: excludeParam,
      randomOrder: req.query.randomOrder === 'true',
      randomSeed: typeof req.query.randomSeed === 'string' ? req.query.randomSeed : undefined,
      allowDraftsForAdmin,
      governanceFilter,
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to query paginated question bank.',
    });
  }
});

// Fetch Full Question Objects by ID Slice (for Mock Exam Sittings & Active Practice Blocks)
app.post('/api/qbank/questions/by-ids', async (req: Request, res: Response) => {
  try {
    const { ids = [], includeDrafts = false } = (req.body || {}) as {
      ids?: string[];
      includeDrafts?: boolean;
    };
    let allowDraftsForAdmin = false;
    if (includeDrafts) {
      try {
        await verifyAuthorizedAdmin(req);
        allowDraftsForAdmin = true;
      } catch (err) {
        if (handleAuthOrRateLimitResponse(err, res)) return;
        res.status(401).json({
          error:
            err instanceof Error
              ? err.message
              : 'Administrator authorization required to access draft questions.',
        });
        return;
      }
    }
    const questions = getQuestionsByIds({
      ids: Array.isArray(ids) ? ids : [],
      allowDraftsForAdmin,
    });
    res.json({ questions });
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unable to fetch questions by IDs.',
    });
  }
});

// Admin-Only Question Bank Expansion Dashboard Status
app.get('/api/admin/qbank-expansion/status', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.json(getExpansionDashboardStatus());
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load expansion status.',
    });
  }
});

// Admin-Only Read-Only Migration Source Export (Phase 2G dry-run & controlled batch transfer)
app.get('/api/admin/qbank-migration/sources', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    res.json(getMigrationSourceExport());
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to export local migration sources.',
    });
  }
});

// Admin-Only Single Controlled Batch Generation (10–20 Draft Questions)
app.post('/api/admin/qbank-expansion/run-batch', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);
    releaseRateLimit = acquireGeminiRateLimit(
      admin.uid,
      'expansionRunBatch',
      'question expansion batch'
    );
    const ai = getGeminiClient();
    const { bucketId, subtopic, difficulty, count = 10 } = (req.body || {}) as {
      bucketId?: ExpansionBucketId;
      subtopic?: string;
      difficulty?: QuestionDifficulty;
      count?: number;
    };

    const batch = await runSingleControlledExpansionBatch({
      ai,
      triggeredByEmail: admin.email,
      triggeredByUid: admin.uid,
      bucketId,
      subtopic,
      difficulty,
      count: Math.min(20, Math.max(5, Number(count) || 10)),
    });

    res.json({
      batch,
      status: getExpansionDashboardStatus(),
    });
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const formatted = formatGeminiUserError(err, 'generate-questions');
    const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
    res.status(status).json({
      error: (err as Error & { statusCode?: number }).statusCode
        ? (err as Error).message
        : formatted.userMessage,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// Phase 2H: Stateless Gemini Expansion Draft Generator (no local JSON disk writes; client persists drafts & checkpoint to Firestore)
app.post(
  '/api/admin/qbank-expansion/generate-stateless-batch',
  async (req: Request, res: Response) => {
    let releaseRateLimit: (() => void) | null = null;
    try {
      const admin = await verifyAuthorizedAdmin(req);
      releaseRateLimit = acquireGeminiRateLimit(
        admin.uid,
        'expansionRunBatch',
        'stateless question expansion batch'
      );
      const ai = getGeminiClient();
      const {
        bucketId,
        subtopic,
        subtopicCursor = 0,
        difficulty,
        count = 10,
        existingQuestionIds = [],
        existingBucketStems = [],
      } = (req.body || {}) as {
        bucketId?: ExpansionBucketId;
        subtopic?: string;
        subtopicCursor?: number;
        difficulty?: QuestionDifficulty;
        count?: number;
        existingQuestionIds?: string[];
        existingBucketStems?: string[];
      };

      if (!bucketId) {
        res.status(400).json({ error: 'Valid expansion bucketId is required.' });
        return;
      }

      const result = await generateStatelessControlledExpansionBatch({
        ai,
        triggeredByEmail: admin.email,
        triggeredByUid: admin.uid,
        bucketId,
        subtopic,
        subtopicCursor,
        difficulty,
        count: Math.min(20, Math.max(5, Number(count) || 10)),
        existingQuestionIds: Array.isArray(existingQuestionIds)
          ? existingQuestionIds.slice(0, 2500)
          : [],
        existingBucketStems: Array.isArray(existingBucketStems)
          ? existingBucketStems.slice(0, 120)
          : [],
      });

      res.json(result);
    } catch (err) {
      if (handleAuthOrRateLimitResponse(err, res)) return;
      const formatted = formatGeminiUserError(err, 'generate-questions');
      const status = (err as Error & { statusCode?: number }).statusCode || formatted.httpStatus;
      res.status(status).json({
        error: (err as Error & { statusCode?: number }).statusCode
          ? (err as Error).message
          : formatted.userMessage,
      });
    } finally {
      releaseRateLimit?.();
    }
  }
);

// Admin-Only Start / Pause / Resume Controlled Multi-Batch Runner
app.post('/api/admin/qbank-expansion/control', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const { action, bucketId, difficulty, batchSize = 10, maxBatches = 2 } = (req.body || {}) as {
      action?: 'start' | 'pause' | 'resume';
      bucketId?: ExpansionBucketId;
      difficulty?: QuestionDifficulty;
      batchSize?: number;
      maxBatches?: number;
    };
    if (!action || !['start', 'pause', 'resume'].includes(action)) {
      res.status(400).json({ error: 'Valid action (start, pause, resume) is required.' });
      return;
    }

    if (action !== 'pause') {
      const release = acquireGeminiRateLimit(
        admin.uid,
        'expansionControl',
        'batch expansion runner'
      );
      release();
    }

    const outcome = controlResumableBatchRunner({
      action,
      aiFactory: () => getGeminiClient(),
      triggeredByEmail: admin.email,
      triggeredByUid: admin.uid,
      bucketId,
      difficulty,
      batchSize,
      maxBatches,
    });
    res.json(outcome);
  } catch (err) {
    if (handleAuthOrRateLimitResponse(err, res)) return;
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to control batch runner.',
    });
  }
});

// Admin-Only Specialist Medical Review & Approval / Rejection Endpoint
app.post('/api/admin/qbank-expansion/review', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const { questionIds = [], decision, notes } = req.body as {
      questionIds?: string[];
      decision?: 'approve' | 'reject' | 'flag_guideline';
      notes?: string;
    };
    if (!Array.isArray(questionIds) || questionIds.length === 0) {
      res.status(400).json({ error: 'Provide at least one questionId to review.' });
      return;
    }
    if (!decision || !['approve', 'reject', 'flag_guideline'].includes(decision)) {
      res.status(400).json({ error: 'Valid review decision (approve, reject, flag_guideline) required.' });
      return;
    }

    const updatedQuestions = reviewQuestionsInServerStore({
      questionIds,
      decision,
      reviewerEmail: admin.email,
      reviewerUid: admin.uid,
      notes,
    });

    res.json({
      updatedQuestions,
      message: `Human review applied to ${updatedQuestions.length} question(s) by ${admin.email}.`,
      status: getExpansionDashboardStatus(),
    });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to process specialist review.',
    });
  }
});

// Admin-Only Upsert Edited Question in Server Store
app.post('/api/admin/qbank-expansion/upsert', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const { question } = req.body as { question?: Question };
    if (!question?.id || !question.stem || !Array.isArray(question.options) || question.options.length !== 5) {
      res.status(400).json({ error: 'Valid 5-option Question record is required.' });
      return;
    }
    const saved = upsertQuestionInServerStore(question);
    res.json({ question: saved, summary: getQuestionBankSummary() });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to save question to server store.',
    });
  }
});

// Admin-only Evidence Preview for AI Question Generator
app.post('/api/questions/evidence-preview', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);

    const {
      topic = ESENEPH_TOPICS[0],
      subtopic = '',
      evidenceSource = 'All verified sources',
      clinicalFocus = '',
      useLiveSearch = true,
      uploadedDocs = [],
      customGuidelines = [],
      customTrials = [],
    } = req.body as {
      topic?: string;
      subtopic?: string;
      evidenceSource?: EvidenceSourceFilter;
      clinicalFocus?: string;
      useLiveSearch?: boolean;
      uploadedDocs?: UploadedEvidenceDoc[];
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
    };

    const enrichedDocs = enrichUploadedDocumentExcerpts(
      Array.isArray(uploadedDocs) ? uploadedDocs : []
    );
    const curatedRecords = normalizeCuratedEvidence({
      uploadedDocs: enrichedDocs,
      guidelines:
        Array.isArray(customGuidelines) && customGuidelines.length > 0
          ? customGuidelines
          : undefined,
      trials: Array.isArray(customTrials) && customTrials.length > 0 ? customTrials : undefined,
    });

    const live = useLiveSearch
      ? await searchLivePubMedAndCrossref({ topic, subtopic, evidenceSource, clinicalFocus })
      : { records: [], notes: ['Live PubMed/Crossref search toggled off — using local verified library only.'] };

    const ranked = rankAndFilterEvidence([...curatedRecords, ...live.records], {
      topic,
      subtopic,
      evidenceSource,
      clinicalFocus,
      maxItems: 10,
    });

    res.json({
      evidence: ranked,
      retrievalNotes: live.notes,
      evidenceVersion: new Date().toISOString().slice(0, 10),
    });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to retrieve evidence preview.',
    });
  }
});

// Admin-only AI-Assisted ESENeph Best-of-Five Question Generator
app.post('/api/questions/generate', async (req: Request, res: Response) => {
  let lockUid: string | null = null;
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);

    const {
      topic,
      subtopic = '',
      curriculumDomainId = '',
      curriculumDomainTitle = '',
      questionType = 'Clinical vignette',
      difficulty = 'Advanced',
      count = 5,
      evidenceSource = 'All verified sources',
      clinicalFocus = '',
      useLiveSearch = true,
      requestKey = '',
      uploadedDocs = [],
      customGuidelines = [],
      customTrials = [],
      existingQuestions = [],
    } = (req.body || {}) as {
      topic?: ESENephTopic;
      subtopic?: string;
      curriculumDomainId?: string;
      curriculumDomainTitle?: string;
      questionType?: QuestionType;
      difficulty?: QuestionDifficulty;
      count?: number;
      evidenceSource?: EvidenceSourceFilter;
      clinicalFocus?: string;
      useLiveSearch?: boolean;
      requestKey?: string;
      uploadedDocs?: UploadedEvidenceDoc[];
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
      existingQuestions?: Partial<Question>[];
    };

    if (!topic || !ESENEPH_TOPICS.includes(topic)) {
      res.status(400).json({ error: 'Select a valid ESENeph nephrology topic.' });
      return;
    }

    const safeQuestionType: QuestionType = QUESTION_TYPE_OPTIONS.includes(questionType)
      ? questionType
      : 'Clinical vignette';

    const parsedCount = Number(count);
    if (!Number.isInteger(parsedCount) || parsedCount < 1) {
      res.status(400).json({ error: 'Question count must be a positive integer.' });
      return;
    }
    if (parsedCount > MAX_INITIAL_GENERATE_COUNT) {
      res.status(400).json({
        error: `Initial rollout enforces a conservative maximum of ${MAX_INITIAL_GENERATE_COUNT} questions per generation request (requested ${parsedCount}) for cost control and mandatory clinical review.`,
      });
      return;
    }

    // Duplicate-request & rate-limit enforcement
    if (activeGenerationUids.has(admin.uid)) {
      res.status(429).json({
        error: 'A generation request is already running for your account. Wait for it to finish before submitting again.',
      });
      return;
    }
    const lastTs = lastGenerationAtByUid.get(admin.uid) ?? 0;
    if (Date.now() - lastTs < 4000) {
      res.status(429).json({
        error: 'Rate limit active: please wait a few seconds between question generation requests.',
      });
      return;
    }
    if (requestKey && processedRequestKeys.has(requestKey)) {
      res.status(409).json({
        error: 'Duplicate generation request key detected; this batch was already submitted.',
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(
      admin.uid,
      'questionsGenerate',
      'question generation'
    );

    activeGenerationUids.add(admin.uid);
    lockUid = admin.uid;
    lastGenerationAtByUid.set(admin.uid, Date.now());
    if (requestKey) {
      processedRequestKeys.set(requestKey, Date.now());
      if (processedRequestKeys.size > 200) {
        const oldestKey = processedRequestKeys.keys().next().value;
        if (oldestKey) processedRequestKeys.delete(oldestKey);
      }
    }

    // Check Gemini configuration BEFORE spending retrieval latency or misleading the user
    const ai = getGeminiClient();

    const enrichedDocs = enrichUploadedDocumentExcerpts(
      Array.isArray(uploadedDocs) ? uploadedDocs : []
    );
    const curatedRecords = normalizeCuratedEvidence({
      uploadedDocs: enrichedDocs,
      guidelines:
        Array.isArray(customGuidelines) && customGuidelines.length > 0
          ? customGuidelines
          : undefined,
      trials: Array.isArray(customTrials) && customTrials.length > 0 ? customTrials : undefined,
    });

    const live = useLiveSearch
      ? await searchLivePubMedAndCrossref({ topic, subtopic, evidenceSource, clinicalFocus })
      : { records: [], notes: ['Live PubMed/Crossref search toggled off — using local verified library only.'] };

    const evidencePacket = rankAndFilterEvidence([...curatedRecords, ...live.records], {
      topic,
      subtopic,
      evidenceSource,
      clinicalFocus,
      maxItems: 10,
    });

    if (evidencePacket.length === 0) {
      res.status(422).json({
        error:
          'No verified published evidence sources matched this topic and evidence filter. Upload a verified guideline/research document, broaden the evidence source filter, or enable live PubMed/Crossref search before generating.',
        retrievalNotes: live.notes,
      });
      return;
    }

    const existingForDuplicateCheck = (Array.isArray(existingQuestions) ? existingQuestions : []).map(
      (q) =>
        ({
          id: String(q.id || ''),
          topic: (q.topic || topic) as ESENephTopic,
          subtopic: q.subtopic || '',
          stem: String(q.stem || ''),
          options: Array.isArray(q.options) ? q.options : undefined,
          explanation: q.explanation,
          generationMetadata: q.generationMetadata,
          published: q.published,
        }) as Question
    );
    const existingIds = new Set(existingForDuplicateCheck.map((q) => q.id));

    const existingStemSnippets = existingForDuplicateCheck
      .slice(0, 20)
      .map((q) => `- [${q.id}] ${q.stem.slice(0, 140)}`)
      .join('\n');

    const evidenceContextBlock = evidencePacket
      .map(
        (ev, idx) =>
          `[${idx + 1}] sourceId="${ev.id}" | type="${ev.sourceType}" | maturity="${ev.publicationStatus}" | title="${ev.title}" | publisher="${ev.publisher}" (${ev.year}) | id="${ev.doiOrPmid}" | url="${ev.url}" | reviewed="${ev.lastReviewedDate}"\nSummary/Findings: ${ev.excerpt || ev.title}`
      )
      .join('\n\n');

    const evidenceVersion = new Date().toISOString().slice(0, 10);

    const { result: response } = await callGeminiWithRetry(
      () =>
        ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Generate ${parsedCount} original, postgraduate ESENeph-level Best-of-Five multiple-choice questions on:
- Curriculum Domain: ${curriculumDomainTitle.trim() || topic}
- Nephrology Topic Tag: ${topic}
- Subtopic Focus: ${subtopic.trim() || topic}
- Question Type: ${safeQuestionType}
- Difficulty Level: ${difficulty}
- Evidence Filter Applied: ${evidenceSource}
${clinicalFocus.trim() ? `- Clinical Focus / Learning Objective: ${clinicalFocus.trim()}` : ''}

STRICT EVIDENCE GROUNDING PACKET (cite ONLY sources, identifiers, PMIDs, DOIs, URLs, and numerical results present below — NEVER invent PMIDs, DOIs, or trial hazard ratios not listed here):
${evidenceContextBlock}

EXISTING BANK STEMS TO AVOID DUPLICATING (vary patient demographics, clinical setting, learning objective, and answer distractors):
${existingStemSnippets || '(None provided)'}

MANDATORY AUTHORING REQUIREMENTS FOR EVERY QUESTION:
1. Tailor vignette style to "${safeQuestionType}" requiring postgraduate specialist synthesis (diagnosis, biopsy/investigation interpretation, guideline application, or trial interpretation — avoid trivial recall).
2. State a clear, specific 1-sentence "learningObjective" testing a distinct clinical competency.
3. Laboratory values in standard SI / European ESENeph units (serum creatinine in µmol/L, haemoglobin in g/L, potassium in mmol/L, uACR in mg/mmol or g/g) with reference ranges and Normal/High/Low/Critical flags.
4. Exactly 5 plausible, mutually exclusive options (A–E) with ONE unequivocally best answer (correctIndex 0–4).
5. Complete breakdown: detailed correct rationale, specific explanation of why each of the 5 options is correct or incorrect (optionBreakdowns[0..4]), pathophysiology, clinical reasoning, KDIGO recommendation, European vs American guideline comparison, supporting trials, high-yield exam pearls, take-home message, and references[] using ONLY matching doiOrPmid/url/title from the Verified Evidence Packet above.
6. In citedSourceIds[], list the exact sourceId values from the Verified Evidence Packet used to support the question.`,
          config: {
            systemInstruction:
              'You are an ESENeph Examination Board Nephrologist drafting candidate Best-of-Five questions for mandatory specialist peer review. Never invent citations, PMIDs, DOIs, URLs, or trial effect sizes not present in the provided Verified Evidence Packet.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      subtopic: { type: Type.STRING },
                      learningObjective: { type: Type.STRING },
                      stem: { type: Type.STRING },
                      labs: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            parameter: { type: Type.STRING },
                            value: { type: Type.STRING },
                            referenceRange: { type: Type.STRING },
                            flag: {
                              type: Type.STRING,
                              enum: ['Normal', 'High', 'Low', 'Critical'],
                            },
                          },
                          required: ['parameter', 'value', 'referenceRange', 'flag'],
                        },
                      },
                      options: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      correctIndex: { type: Type.INTEGER },
                      correctRationale: { type: Type.STRING },
                      optionBreakdowns: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      pathophysiology: { type: Type.STRING },
                      clinicalReasoning: { type: Type.STRING },
                      kdigoRecommendation: { type: Type.STRING },
                      europeanAndAmericanGuidelines: { type: Type.STRING },
                      supportingTrials: { type: Type.STRING },
                      examPearls: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      takeHomeMessage: { type: Type.STRING },
                      guidelineReferences: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      clinicalTrialReferences: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      citedSourceIds: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                      references: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            citation: { type: Type.STRING },
                            year: { type: Type.STRING },
                            doiOrPmid: { type: Type.STRING },
                            url: { type: Type.STRING },
                          },
                          required: ['citation', 'year', 'doiOrPmid', 'url'],
                        },
                      },
                    },
                    required: [
                      'subtopic',
                      'learningObjective',
                      'stem',
                      'labs',
                      'options',
                      'correctIndex',
                      'correctRationale',
                      'optionBreakdowns',
                      'pathophysiology',
                      'clinicalReasoning',
                      'kdigoRecommendation',
                      'europeanAndAmericanGuidelines',
                      'supportingTrials',
                      'examPearls',
                      'takeHomeMessage',
                      'guidelineReferences',
                      'clinicalTrialReferences',
                      'citedSourceIds',
                      'references',
                    ],
                  },
                },
              },
              required: ['questions'],
            },
          },
        }),
      { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 8000 }
    );

    const rawText = (response.text ?? '').trim();
    type RawGeneratedItem = {
      subtopic?: string;
      learningObjective?: string;
      stem?: string;
      labs?: LabValue[];
      options?: string[];
      correctIndex?: number;
      correctRationale?: string;
      optionBreakdowns?: string[];
      pathophysiology?: string;
      clinicalReasoning?: string;
      kdigoRecommendation?: string;
      europeanAndAmericanGuidelines?: string;
      supportingTrials?: string;
      examPearls?: string[];
      takeHomeMessage?: string;
      guidelineReferences?: string[];
      clinicalTrialReferences?: string[];
      citedSourceIds?: string[];
      references?: { citation: string; year: string; doiOrPmid: string; url: string }[];
    };

    let parsedJson: { questions?: RawGeneratedItem[] };
    try {
      parsedJson = JSON.parse(rawText) as { questions?: RawGeneratedItem[] };
    } catch {
      res.status(502).json({
        error:
          'AI response returned malformed JSON and could not be parsed cleanly. No incomplete drafts were saved—please retry generation.',
      });
      return;
    }

    const rawItems = Array.isArray(parsedJson?.questions) ? parsedJson.questions : [];
    if (rawItems.length === 0) {
      res.status(502).json({
        error:
          'Gemini returned 0 structured questions. Try adjusting the subtopic or retrying generation.',
      });
      return;
    }

    const packetById = new Map(evidencePacket.map((e) => [e.id, e]));
    const batchRequestId = `gen_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const governedQuestions: Question[] = [];
    const seenBatchPool: Question[] = [...existingForDuplicateCheck];
    const invalidReasons: string[] = [];

    for (let idx = 0; idx < rawItems.length; idx++) {
      const item = rawItems[idx];
      const stemText = String(item?.stem || '').trim().slice(0, 4000);
      const learningObj = String(item?.learningObjective || '').trim().slice(0, 300);
      const optsClean = Array.isArray(item?.options)
        ? item.options.slice(0, 5).map((o) => String(o || '').trim().slice(0, 600))
        : [];
      const uniqueOptSet = new Set(optsClean.map((o) => o.replace(/^[A-E]\.\s*/i, '').toLowerCase()));
      const breakdownsClean = Array.isArray(item?.optionBreakdowns)
        ? item.optionBreakdowns.slice(0, 5).map((b) => String(b || '').trim())
        : [];
      const rationaleClean = String(item?.correctRationale || '').trim();
      const takeHomeClean = String(item?.takeHomeMessage || '').trim();
      const validCorrectIdx =
        typeof item?.correctIndex === 'number' &&
        Number.isInteger(item.correctIndex) &&
        item.correctIndex >= 0 &&
        item.correctIndex <= 4;

      if (
        stemText.length < 20 ||
        learningObj.length < 8 ||
        optsClean.length !== 5 ||
        optsClean.some((o) => o.length < 2) ||
        uniqueOptSet.size !== 5 ||
        !validCorrectIdx ||
        rationaleClean.length < 20 ||
        breakdownsClean.length !== 5 ||
        breakdownsClean.some((b) => b.length < 10) ||
        takeHomeClean.length < 10
      ) {
        invalidReasons.push(
          `Candidate #${idx + 1} rejected: incomplete stem, objective, 5 distinct options, correctIndex, or rationale.`
        );
        continue;
      }

      let uniqueId = `ai_q_${Date.now()}_${idx + 1}_${Math.random().toString(36).slice(2, 6)}`;
      while (existingIds.has(uniqueId)) {
        uniqueId = `ai_q_${Date.now()}_${idx + 1}_${Math.random().toString(36).slice(2, 7)}`;
      }
      existingIds.add(uniqueId);

      const matchedProvenance = (item.citedSourceIds || [])
        .map((id) => packetById.get(id))
        .filter((e): e is EvidenceSourceRecord => Boolean(e));
      const finalProvenance =
        matchedProvenance.length > 0 ? matchedProvenance : evidencePacket.slice(0, 3);

      const candidate: Question = {
        id: uniqueId,
        topic,
        subtopic: (item.subtopic || subtopic || topic).trim().slice(0, 150),
        difficulty: difficulty as QuestionDifficulty,
        stem: stemText,
        labs: Array.isArray(item.labs) ? item.labs.slice(0, 20) : [],
        options: optsClean as [string, string, string, string, string],
        correctIndex: item.correctIndex as 0 | 1 | 2 | 3 | 4,
        explanation: {
          correctRationale: rationaleClean,
          optionBreakdowns: breakdownsClean as [string, string, string, string, string],
          pathophysiology: String(item.pathophysiology || '').trim(),
          clinicalReasoning: String(item.clinicalReasoning || '').trim(),
          kdigoRecommendation: String(item.kdigoRecommendation || '').trim(),
          europeanAndAmericanGuidelines: String(item.europeanAndAmericanGuidelines || '').trim(),
          supportingTrials: String(item.supportingTrials || '').trim(),
          examPearls: Array.isArray(item.examPearls)
            ? item.examPearls.map((p) => String(p).trim()).filter(Boolean)
            : [],
          takeHomeMessage: takeHomeClean,
          references: Array.isArray(item.references)
            ? item.references.slice(0, 10).map((r) => ({
                citation: String(r.citation || '').trim(),
                year: String(r.year || '').trim(),
                doiOrPmid: String(r.doiOrPmid || '').trim(),
                url: String(r.url || '').trim(),
              }))
            : [],
        },
        guidelineReferences: Array.isArray(item.guidelineReferences)
          ? item.guidelineReferences.map(String).filter(Boolean).slice(0, 20)
          : [],
        clinicalTrialReferences: Array.isArray(item.clinicalTrialReferences)
          ? item.clinicalTrialReferences.map(String).filter(Boolean).slice(0, 20)
          : [],
        lastReviewedDate: evidenceVersion,
        isAiGenerated: true,
        isCustom: true,
        published: false,
        verificationStatus: 'AI-Generated Draft',
        evidenceVersion,
        evidenceProvenance: finalProvenance,
        generationMetadata: {
          model: GEMINI_CASE_MODEL,
          generatedAtIso: new Date().toISOString(),
          topic,
          subtopic: (subtopic || topic).trim(),
          difficulty: difficulty as QuestionDifficulty,
          requestedCount: parsedCount,
          evidenceFilter: evidenceSource,
          clinicalFocus: clinicalFocus.trim(),
          generatorRequestId: batchRequestId,
          ...(curriculumDomainId.trim() ? { curriculumDomainId: curriculumDomainId.trim() } : {}),
          questionType: safeQuestionType,
          learningObjective: learningObj,
        },
      };

      const qcReport = runClinicalQualityChecks(candidate, {
        existingQuestions: seenBatchPool,
        verifiedEvidencePool: evidencePacket,
      });
      const governed = enforceAiDraftGovernance(candidate, qcReport, {
        email: admin.email,
        uid: admin.uid,
      });
      governedQuestions.push(governed);
      seenBatchPool.push(governed);
    }

    if (governedQuestions.length === 0) {
      res.status(502).json({
        error: `Generated candidate items failed mandatory structural validation (${invalidReasons[0] || 'incomplete fields'}). No broken drafts were saved—please retry.`,
      });
      return;
    }

    res.json({
      questions: governedQuestions,
      rejectedCount: invalidReasons.length,
      evidenceUsed: evidencePacket,
      retrievalNotes: live.notes,
      evidenceVersion,
      requestId: batchRequestId,
    });
  } catch (error) {
    console.error('AI Question Generator error:', error);
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const status = (error as Error & { statusCode?: number }).statusCode;
    if (status) {
      res.status(status).json({
        error: error instanceof Error ? error.message : 'Authorization failed.',
      });
      return;
    }
    const formatted = formatGeminiUserError(error, 'generate-questions');
    res.status(formatted.httpStatus).json({ error: formatted.userMessage });
  } finally {
    releaseRateLimit?.();
    if (lockUid) {
      activeGenerationUids.delete(lockUid);
    }
  }
});

// Duplicate / concurrent request guards for AI Clinical Case endpoints
const activeCaseDiscussLocks = new Set<string>();
const activeCaseGenerateLocks = new Set<string>();
const recentCaseRequestKeys = new Map<string, number>();

function recordRecentRequestKey(key: string): boolean {
  if (!key) return false;
  const now = Date.now();
  for (const [k, ts] of recentCaseRequestKeys.entries()) {
    if (now - ts > 60_000) recentCaseRequestKeys.delete(k);
  }
  if (recentCaseRequestKeys.has(key)) return true;
  recentCaseRequestKeys.set(key, now);
  return false;
}

// AI Clinical Case Discussion — Interactive Consultant-Level Examiner with Rubric & Evidence Grounding
app.post('/api/cases/discuss', async (req: Request, res: Response) => {
  let discussLockKey: string | null = null;
  let discussReqKey = '';
  let releaseRateLimit: (() => void) | null = null;
  try {
    const authUser = await verifyAuthenticatedUser(req);

    const {
      caseId,
      caseTitle,
      topic,
      stageNumber,
      stageTitle,
      stagePrompt,
      clinicalContext,
      traineeResponse,
      priorTurns,
      expectedConcepts,
      guidelineReference,
      customGuidelines,
      customTrials,
      uploadedDocs,
      requestKey,
      examinerMode,
      stagePhase,
      verifiedReference,
    } = (req.body || {}) as {
      caseId?: string;
      caseTitle?: string;
      topic?: string;
      stageNumber?: number;
      stageTitle?: string;
      stagePrompt?: string;
      clinicalContext?: string;
      traineeResponse?: string;
      priorTurns?: { turnNumber: number; learnerResponse: string; examinerFollowUpPrompt?: string }[];
      expectedConcepts?: string[];
      guidelineReference?: string;
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
      uploadedDocs?: UploadedEvidenceDoc[];
      requestKey?: string;
      examinerMode?: 'clinical_case' | 'renal_pathology_10pt';
      stagePhase?: 'initial' | 'follow_up';
      verifiedReference?: {
        summary?: string;
        takeaways?: string[];
        guidelineAnchor?: string;
      };
    };

    const sanitizedResponse = sanitizeClinicalInputForAi(traineeResponse || '');
    if (sanitizedResponse.length < 5) {
      res.status(400).json({
        error: 'Please enter at least a brief clinical interpretation before requesting AI Examiner review.',
        retryable: false,
      });
      return;
    }

    discussReqKey = typeof requestKey === 'string' ? requestKey.trim() : '';
    const clientScope = `${authUser.uid}|${caseId || caseTitle || 'case'}|${stageNumber ?? 1}`;
    if (activeCaseDiscussLocks.has(clientScope) || (discussReqKey && activeCaseDiscussLocks.has(discussReqKey))) {
      res.status(409).json({
        error: 'An AI Examiner evaluation is already running for this stage. Please wait for it to finish.',
        retryable: false,
        duplicateBlocked: true,
      });
      return;
    }
    if (discussReqKey && recordRecentRequestKey(discussReqKey)) {
      res.status(409).json({
        error: 'Duplicate submission prevented for this evaluation request.',
        retryable: false,
        duplicateBlocked: true,
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(
      authUser.uid,
      'casesDiscuss',
      'AI Examiner review'
    );

    discussLockKey = clientScope;
    activeCaseDiscussLocks.add(clientScope);
    if (discussReqKey) activeCaseDiscussLocks.add(discussReqKey);

    const surveillanceSnapshot = loadSurveillanceState();
    const verifiedSurveillanceGuidelines = surveillanceSnapshot.detectedGuidelines.filter(
      (g) => g.medicalVerificationStatus === 'Verified & Approved' && g.status === 'Final Published'
    );
    const verifiedSurveillanceTrials = surveillanceSnapshot.detectedTrials.filter(
      (t) =>
        t.medicalVerificationStatus === 'Verified & Approved' &&
        t.evidenceStatus === 'Peer-Reviewed Published'
    );

    const allDocs = enrichUploadedDocumentExcerpts(Array.isArray(uploadedDocs) ? uploadedDocs : []);
    const allEvidence = normalizeCuratedEvidence({
      guidelines: [
        ...INITIAL_GUIDELINES,
        ...verifiedSurveillanceGuidelines,
        ...(Array.isArray(customGuidelines) ? customGuidelines : []),
      ],
      trials: [
        ...INITIAL_TRIALS,
        ...verifiedSurveillanceTrials,
        ...(Array.isArray(customTrials) ? customTrials : []),
      ],
      uploadedDocs: allDocs,
    });
    const evidencePacket = rankAndFilterEvidence(allEvidence, {
      topic: topic || caseTitle || 'Glomerular diseases',
      subtopic: stageTitle,
      evidenceSource: 'All verified sources',
      clinicalFocus: [guidelineReference, stagePrompt].filter(Boolean).join(' '),
      maxItems: 8,
    });

    const packetById = new Map(evidencePacket.map((e) => [e.id, e]));
    const evidenceContextBlock =
      evidencePacket.length > 0
        ? evidencePacket
            .map(
              (ev, idx) =>
                `[${idx + 1}] sourceId="${ev.id}" | type="${ev.sourceType}" | status="${ev.publicationStatus}" | verification="${ev.medicalVerificationStatus || 'Verified & Approved'}" | version="${ev.version || ev.year}" | title="${ev.title}" | publisher="${ev.publisher}" (${ev.year}) | section="${ev.sectionRef || 'General'}" | ref="${ev.doiOrPmid}" | url="${ev.url}"\nKey Findings: ${ev.excerpt || ev.title}`
            )
            .join('\n\n')
        : '(No direct match in curated library — explicitly flag unverified/unavailable evidence rather than inventing citations.)';

    const cleanContext = sanitizeClinicalInputForAi(clinicalContext || '');
    const cleanPrompt = sanitizeClinicalInputForAi(stagePrompt || '');
    const cleanPriorTurns = Array.isArray(priorTurns)
      ? priorTurns.slice(-4).map((t) => ({
          turnNumber: t.turnNumber,
          examinerFollowUpPrompt: t.examinerFollowUpPrompt
            ? sanitizeClinicalInputForAi(t.examinerFollowUpPrompt)
            : undefined,
          learnerResponse: sanitizeClinicalInputForAi(t.learnerResponse),
        }))
      : [];

    const turnNumber = cleanPriorTurns.length + 1;
    const priorDialogueBlock =
      cleanPriorTurns.length > 0
        ? cleanPriorTurns
            .map(
              (t) =>
                `Turn ${t.turnNumber}:${t.examinerFollowUpPrompt ? `\n  Examiner Asked: "${t.examinerFollowUpPrompt}"` : ''}\n  Learner Answered: "${t.learnerResponse}"`
            )
            .join('\n')
        : '(First submission for this stage)';

    const ai = getGeminiClient();

    if (examinerMode === 'renal_pathology_10pt') {
      const phase: 'initial' | 'follow_up' = stagePhase === 'follow_up' ? 'follow_up' : 'initial';
      const refSummary = sanitizeClinicalInputForAi(verifiedReference?.summary || '');
      const refTakeaways = Array.isArray(verifiedReference?.takeaways)
        ? verifiedReference.takeaways.map((t) => `- ${sanitizeClinicalInputForAi(String(t))}`).join('\n')
        : '';
      const refAnchor = sanitizeClinicalInputForAi(
        verifiedReference?.guidelineAnchor || guidelineReference || 'KDIGO / IKMG / ESENeph Standards'
      );

      const { result: rawPath, attempts } = await callGeminiWithRetry(
        async () => {
          const response = await ai.models.generateContent({
            model: GEMINI_CASE_MODEL,
            contents: `Assess this nephrology trainee's renal biopsy interpretation as an ESENeph AI Renal Pathology Examiner.

CASE TOPIC: ${topic ?? 'Membranous nephropathy'}
CASE TITLE: ${caseTitle ?? 'CASE 1: MEMBRANOUS NEPHROPATHY'}
STAGE ${stageNumber ?? 1} of 5: ${stageTitle ?? 'Pathology Stage'}
ASSESSMENT PHASE: ${phase === 'initial' ? 'INITIAL STAGE INTERPRETATION (Turn 1)' : 'SINGLE FOLLOW-UP RESPONSE (Turn 2 — FINAL TURN FOR THIS STAGE)'}
STAGE QUESTION: ${cleanPrompt}

CASE & PATHOLOGY DATA REVEALED SO FAR (DE-IDENTIFIED):
${cleanContext}

VERIFIED CASE-SPECIFIC REFERENCE STANDARD FOR CALIBRATION (GRADE AGAINST THIS TRUTH; DO NOT PARROT BLINDLY OR REWARD FLUENT GUESSING):
Reference Summary: ${refSummary || '(Use verified concepts below)'}
Key Concepts Checklist:
${Array.isArray(expectedConcepts) ? expectedConcepts.map((c) => `- ${c}`).join('\n') : '- Verified renal pathology criteria'}
Verified Consultant Takeaways:
${refTakeaways || '- Verified KDIGO and renal pathology correlation'}
Reference Anchor: ${refAnchor}

PRIOR DIALOGUE IN THIS STAGE:
${priorDialogueBlock}

LATEST LEARNER SUBMISSION:
"${sanitizedResponse}"

VERIFIED EVIDENCE PACKET (Cite ONLY matching sourceId values below; NEVER invent citations, guideline years, or trial results):
${evidenceContextBlock}

STRICT ASSESSMENT & SCORING RULES:
1. Accuracy over style: Evaluate strictly against the verified case-specific reference standard and KDIGO/IKMG/Ehrenreich-Churg criteria. Do NOT award marks merely for confident, verbose, or polished wording if essential findings or reasoning are absent or erroneous.
2. Provide ALL 7 structured sections cleanly:
   - correctObservations[]: specific findings, diagnoses, or reasoning the learner stated accurately.
   - missingFindings[]: important clinical, microscopic, IF, EM, or management elements omitted by the learner.
   - incorrectInterpretations[]: factually wrong, misclassified, or unsafe claims (empty array [] if none).
   - differentialDiagnoses[]: key differential diagnoses relevant to this stage and why they are favoured or excluded.
   - clinicalPathologicalReasoning: concise, rigorous consultant-level explanation correlating pathology with clinical presentation/management (if phase is 'follow_up', directly evaluate the learner's follow-up response).
   - followUpQuestion: ${
     phase === 'initial'
       ? 'EXACTLY ONE targeted, probing follow-up question tailored to a gap or deeper mechanism in the learner submission.'
       : 'MUST BE null (do not ask another follow-up question — avoid endless questioning loops).'
   }
   - educationalExplanation: structured teaching note grounded ONLY in the Verified Reference Standard and Verified Evidence Packet; state uncertainty explicitly if an item lacks verified evidence coverage.
3. Formative 10-Point Scoring Rubric (${phase === 'initial' ? 'REQUIRED integers within exact bounds' : 'Record 0 placeholders as Turn 1 already locked stage marks'}):
   - findingsIdentified: integer 0 to 4 (Identification of relevant findings)
   - interpretationAndDifferential: integer 0 to 3 (Interpretation and differential diagnosis)
   - clinicalCorrelation: integer 0 to 2 (Clinical correlation)
   - clarityAndPrioritisation: integer 0 to 1 (Clarity and prioritisation)
   - scoringRationale: concise breakdown explaining how the sub-scores reflect demonstrated reasoning.
4. Evidence Discipline: Cite ONLY sourceId values present in the Verified Evidence Packet. Never fabricate DOIs, PMIDs, years, or trials. List any aspect lacking verified library evidence in unverifiedOrUnavailableEvidence[].`,
            config: {
              systemInstruction:
                'You are an interactive AI Renal Pathology Examiner for ESENeph educational preparation (clearly an AI simulation providing formative feedback, not validated ESENeph examination marks). Grade rigorously against the verified reference standard without rewarding confident fluff. Never invent citations, guideline years, or trial results, and clearly state uncertainty when evidence is absent.',
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  correctObservations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  missingFindings: { type: Type.ARRAY, items: { type: Type.STRING } },
                  incorrectInterpretations: { type: Type.ARRAY, items: { type: Type.STRING } },
                  differentialDiagnoses: { type: Type.ARRAY, items: { type: Type.STRING } },
                  clinicalPathologicalReasoning: { type: Type.STRING },
                  followUpQuestion: { type: Type.STRING, nullable: true },
                  educationalExplanation: { type: Type.STRING },
                  scoring: {
                    type: Type.OBJECT,
                    properties: {
                      findingsIdentified: { type: Type.INTEGER },
                      interpretationAndDifferential: { type: Type.INTEGER },
                      clinicalCorrelation: { type: Type.INTEGER },
                      clarityAndPrioritisation: { type: Type.INTEGER },
                      scoringRationale: { type: Type.STRING },
                    },
                    required: [
                      'findingsIdentified',
                      'interpretationAndDifferential',
                      'clinicalCorrelation',
                      'clarityAndPrioritisation',
                      'scoringRationale',
                    ],
                  },
                  guidelineAlignment: { type: Type.STRING },
                  citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                  unverifiedOrUnavailableEvidence: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  takeHomePearl: { type: Type.STRING },
                },
                required: [
                  'correctObservations',
                  'missingFindings',
                  'incorrectInterpretations',
                  'differentialDiagnoses',
                  'clinicalPathologicalReasoning',
                  'followUpQuestion',
                  'educationalExplanation',
                  'scoring',
                  'guidelineAlignment',
                  'citedSourceIds',
                  'unverifiedOrUnavailableEvidence',
                  'takeHomePearl',
                ],
              },
            },
          });

          const cleanedText = (response.text ?? '')
            .trim()
            .replace(/^```(?:json)?\s*/i, '')
            .replace(/\s*```$/i, '')
            .trim();

          let parsedJson: {
            correctObservations?: unknown[];
            missingFindings?: unknown[];
            incorrectInterpretations?: unknown[];
            differentialDiagnoses?: unknown[];
            clinicalPathologicalReasoning?: unknown;
            followUpQuestion?: unknown;
            educationalExplanation?: unknown;
            scoring?: {
              findingsIdentified?: unknown;
              interpretationAndDifferential?: unknown;
              clinicalCorrelation?: unknown;
              clarityAndPrioritisation?: unknown;
              scoringRationale?: unknown;
            };
            guidelineAlignment?: unknown;
            citedSourceIds?: unknown[];
            unverifiedOrUnavailableEvidence?: unknown[];
            takeHomePearl?: unknown;
          };

          try {
            parsedJson = JSON.parse(cleanedText || '{}');
          } catch {
            const err = new Error('Transient malformed JSON from Gemini pathology examiner') as Error & {
              status?: number;
            };
            err.status = 503;
            throw err;
          }

          if (
            typeof parsedJson.clinicalPathologicalReasoning !== 'string' ||
            parsedJson.clinicalPathologicalReasoning.trim().length < 20 ||
            typeof parsedJson.educationalExplanation !== 'string' ||
            parsedJson.educationalExplanation.trim().length < 20 ||
            !Array.isArray(parsedJson.correctObservations) ||
            !Array.isArray(parsedJson.missingFindings) ||
            !Array.isArray(parsedJson.incorrectInterpretations) ||
            !Array.isArray(parsedJson.differentialDiagnoses)
          ) {
            const err = new Error(
              'Transient incomplete structured feedback from Gemini pathology examiner'
            ) as Error & { status?: number };
            err.status = 503;
            throw err;
          }

          return parsedJson;
        },
        {
          maxAttempts: 3,
          baseDelayMs: 900,
          maxDelayMs: 12000,
          onRetry: ({ attempt, maxAttempts, delayMs, status }) => {
            console.warn(
              `Gemini /api/cases/discuss (renal_pathology_10pt) retry ${attempt}/${maxAttempts} after HTTP ${status} (waiting ${delayMs}ms)`
            );
          },
        }
      );

      const isIntInRange = (val: unknown, min: number, max: number): val is number =>
        typeof val === 'number' && Number.isInteger(val) && val >= min && val <= max;

      let scoringAvailable = false;
      let scoreBreakdown: PathologyExaminerScoreBreakdown | null = null;
      let scoringUnavailableReason: string | undefined;

      if (phase === 'initial') {
        const sc = rawPath.scoring;
        if (
          sc &&
          isIntInRange(sc.findingsIdentified, 0, 4) &&
          isIntInRange(sc.interpretationAndDifferential, 0, 3) &&
          isIntInRange(sc.clinicalCorrelation, 0, 2) &&
          isIntInRange(sc.clarityAndPrioritisation, 0, 1)
        ) {
          const totalScoreOutOf10 =
            sc.findingsIdentified +
            sc.interpretationAndDifferential +
            sc.clinicalCorrelation +
            sc.clarityAndPrioritisation;
          if (totalScoreOutOf10 >= 0 && totalScoreOutOf10 <= 10) {
            scoringAvailable = true;
            scoreBreakdown = {
              findingsIdentified: sc.findingsIdentified,
              interpretationAndDifferential: sc.interpretationAndDifferential,
              clinicalCorrelation: sc.clinicalCorrelation,
              clarityAndPrioritisation: sc.clarityAndPrioritisation,
              totalScoreOutOf10,
              scoringRationale:
                typeof sc.scoringRationale === 'string' && sc.scoringRationale.trim().length > 0
                  ? sc.scoringRationale.trim()
                  : 'Assessed against verified stage rubric.',
            };
          } else {
            scoringUnavailableReason =
              'AI stage total fell outside 0–10 rubric range; scoring unavailable.';
          }
        } else {
          scoringUnavailableReason =
            'AI scoring sub-domains were missing or outside rubric bounds (0–4, 0–3, 0–2, 0–1); scoring unavailable.';
        }
      }

      const matchedCitations: CaseEvidenceCitation[] = (
        Array.isArray(rawPath.citedSourceIds) ? rawPath.citedSourceIds.map(String) : []
      )
        .map((id) => packetById.get(id))
        .filter((ev): ev is EvidenceSourceRecord => Boolean(ev))
        .map((ev) => ({
          sourceId: ev.id,
          title: ev.title,
          sourceType: ev.sourceType,
          publicationStatus: ev.publicationStatus,
          year: ev.year,
          publisher: ev.publisher,
          doiOrPmid: ev.doiOrPmid,
          url: ev.url,
        }));

      const unverifiedNotes = Array.isArray(rawPath.unverifiedOrUnavailableEvidence)
        ? rawPath.unverifiedOrUnavailableEvidence.map(String).filter(Boolean)
        : [];
      if (matchedCitations.length === 0 && evidencePacket.length === 0) {
        unverifiedNotes.push(
          'No directly matching curated guideline/trial record was retrieved from the evidence library for this stage; verify against official KDIGO/IKMG documents.'
        );
      }

      const cleanArr = (arr: unknown[] | undefined): string[] =>
        Array.isArray(arr) ? arr.map((v) => String(v || '').trim()).filter(Boolean) : [];

      const cleanFollowUp =
        phase === 'initial' &&
        typeof rawPath.followUpQuestion === 'string' &&
        rawPath.followUpQuestion.trim().length > 5
          ? rawPath.followUpQuestion.trim()
          : null;

      const rubric =
        scoringAvailable && scoreBreakdown
          ? computeWeightedRubricScore({
              diagnosticReasoning: Math.round((scoreBreakdown.findingsIdentified / 4) * 100),
              investigationSelection: Math.round(
                (scoreBreakdown.interpretationAndDifferential / 3) * 100
              ),
              managementDecisions: Math.round((scoreBreakdown.clinicalCorrelation / 2) * 100),
              guidelineKnowledge: Math.round((scoreBreakdown.totalScoreOutOf10 / 10) * 100),
              patientSafetyMonitoring: Math.round(
                (scoreBreakdown.clarityAndPrioritisation / 1) * 100
              ),
            })
          : { ...EMPTY_RUBRIC };

      const formativeLabel =
        'Formative educational feedback only — not validated ESENeph examination marks.';

      const pathologyExaminer: PathologyExaminerAssessment = {
        mode: phase,
        correctObservations: cleanArr(rawPath.correctObservations),
        missingFindings: cleanArr(rawPath.missingFindings),
        incorrectInterpretations: cleanArr(rawPath.incorrectInterpretations),
        differentialDiagnoses: cleanArr(rawPath.differentialDiagnoses),
        clinicalPathologicalReasoning: String(rawPath.clinicalPathologicalReasoning || '').trim(),
        followUpQuestion: cleanFollowUp,
        educationalExplanation: String(rawPath.educationalExplanation || '').trim(),
        scoringAvailable,
        scoreBreakdown,
        ...(scoringUnavailableReason ? { scoringUnavailableReason } : {}),
        formativeLabel,
      };

      const evaluation: CaseExaminerEvaluation = {
        clinicalAssessment: pathologyExaminer.clinicalPathologicalReasoning,
        strengths: pathologyExaminer.correctObservations,
        incorrectPoints: pathologyExaminer.incorrectInterpretations,
        missingConsiderations: pathologyExaminer.missingFindings,
        acceptedAlternatives: pathologyExaminer.differentialDiagnoses,
        suggestedImprovements: [pathologyExaminer.educationalExplanation].filter(Boolean),
        followUpQuestion: pathologyExaminer.followUpQuestion,
        followUpRationale: scoreBreakdown?.scoringRationale || '',
        stageMastered: phase === 'follow_up' || !pathologyExaminer.followUpQuestion,
        rubric,
        guidelineAlignment: String(rawPath.guidelineAlignment || refAnchor).trim(),
        verifiedCitations: matchedCitations,
        unverifiedOrUnavailableEvidence: unverifiedNotes,
        takeHomePearl: String(rawPath.takeHomePearl || '').trim(),
        aiDisclaimer: `${AI_EXAMINER_DISCLAIMER} ${formativeLabel}`,
        pathologyExaminer,
      };

      res.json({ ...evaluation, _attempts: attempts, _model: GEMINI_CASE_MODEL });
      return;
    }

    const { result: raw, attempts } = await callGeminiWithRetry(
      async () => {
        const response = await ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Evaluate this nephrology trainee's reasoning as an interactive ESENeph oral/case examiner.

CASE TOPIC: ${topic ?? 'Clinical Nephrology'}
CASE TITLE: ${caseTitle ?? 'Clinical Nephrology Case'}
STAGE ${stageNumber ?? 1} of 6: ${stageTitle ?? 'Clinical Assessment'}
CURRENT PROMPT: ${cleanPrompt}
CLINICAL DATA REVEALED SO FAR (DE-IDENTIFIED):
${cleanContext}

CURATED CONCEPTS FOR EXAMINER CALIBRATION (DO NOT DUMP OR REVEAL VERBATIM TO LEARNER):
${Array.isArray(expectedConcepts) ? expectedConcepts.map((c) => `- ${c}`).join('\n') : '- Consultant-level nephrology reasoning'}

GUIDELINE ANCHOR: ${guidelineReference ?? 'KDIGO / European / American guidelines'}

PRIOR EXCHANGES IN THIS STAGE:
${priorDialogueBlock}

LATEST LEARNER SUBMISSION (Turn ${turnNumber}):
"${sanitizedResponse}"

VERIFIED EVIDENCE PACKET (Cite ONLY matching sourceId values below; never invent titles, DOIs, PMIDs, or trial numbers):
${evidenceContextBlock}

STRICT EXAMINER RULES:
1. Evaluate accurately: state what is clinically correct (strengths[]), any factually incorrect or unsafe statements (incorrectPoints[]), and missing differentials, investigations, or management steps (missingConsiderations[]).
2. Fair clinical marking: recognize medically defensible alternative strategies in acceptedAlternatives[] WITHOUT penalising them merely because they differ from a single model answer.
3. Socratic restraint: DO NOT reveal the complete final model answer prematurely! Provide constructive coaching (suggestedImprovements[]) and ask ONE challenging, targeted follow-up question (followUpQuestion) that adapts to the learner's submission and gaps. If this is Turn >= 2 and the learner has demonstrated thorough consultant-level reasoning across the stage, set stageMastered=true and followUpQuestion=null (or omit follow-up).
4. Score every domain objectively (0-100) for the ESENeph rubric:
   - diagnosticReasoning (weight 25%)
   - investigationSelection (weight 20%)
   - managementDecisions (weight 25%)
   - guidelineKnowledge (weight 20%)
   - patientSafetyMonitoring (weight 10%)
5. Smart Evidence Integration: Ground guidelineAlignment strictly in the Verified Evidence Packet, explicitly stating the guideline version and publication year (e.g. "KDIGO 2024 CKD v2.0 (2024)"). Prefer current Final Published guidance, highlight any divergence between KDIGO, European (ERA/ERBP/UKKA/ESH/ESC), and American (KDOQI/ACC-AHA) recommendations, NEVER claim a guideline is current unless its verification="Verified & Approved" and status="Final Published", and list any clinical aspect lacking verified coverage under unverifiedOrUnavailableEvidence[].`,
          config: {
            systemInstruction:
              'You are an interactive AI ESENeph Nephrology Examiner (explicitly an AI educational simulation, never claiming to be a human consultant). Grade fairly using the 5-part weighted rubric, never penalise defensible alternatives, never reveal the full model reasoning prematurely, ask one focused adaptive follow-up question at a time, always specify guideline version and year, and never claim unverified guidance is current.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                clinicalAssessment: { type: Type.STRING },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                incorrectPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                missingConsiderations: { type: Type.ARRAY, items: { type: Type.STRING } },
                acceptedAlternatives: { type: Type.ARRAY, items: { type: Type.STRING } },
                suggestedImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
                followUpQuestion: { type: Type.STRING, nullable: true },
                followUpRationale: { type: Type.STRING },
                stageMastered: { type: Type.BOOLEAN },
                rubricScores: {
                  type: Type.OBJECT,
                  properties: {
                    diagnosticReasoning: { type: Type.INTEGER },
                    investigationSelection: { type: Type.INTEGER },
                    managementDecisions: { type: Type.INTEGER },
                    guidelineKnowledge: { type: Type.INTEGER },
                    patientSafetyMonitoring: { type: Type.INTEGER },
                  },
                  required: [
                    'diagnosticReasoning',
                    'investigationSelection',
                    'managementDecisions',
                    'guidelineKnowledge',
                    'patientSafetyMonitoring',
                  ],
                },
                guidelineAlignment: { type: Type.STRING },
                citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                unverifiedOrUnavailableEvidence: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                takeHomePearl: { type: Type.STRING },
              },
              required: [
                'clinicalAssessment',
                'strengths',
                'incorrectPoints',
                'missingConsiderations',
                'acceptedAlternatives',
                'suggestedImprovements',
                'followUpQuestion',
                'followUpRationale',
                'stageMastered',
                'rubricScores',
                'guidelineAlignment',
                'citedSourceIds',
                'unverifiedOrUnavailableEvidence',
                'takeHomePearl',
              ],
            },
          },
        });
        const cleanedText = (response.text ?? '')
          .trim()
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        let parsedJson: {
          clinicalAssessment?: string;
          strengths?: string[];
          incorrectPoints?: string[];
          missingConsiderations?: string[];
          acceptedAlternatives?: string[];
          suggestedImprovements?: string[];
          followUpQuestion?: string | null;
          followUpRationale?: string;
          stageMastered?: boolean;
          rubricScores?: Partial<Omit<CaseRubricBreakdown, 'weightedTotal'>>;
          guidelineAlignment?: string;
          citedSourceIds?: string[];
          unverifiedOrUnavailableEvidence?: string[];
          takeHomePearl?: string;
        };
        try {
          parsedJson = JSON.parse(cleanedText || '{}');
        } catch {
          const err = new Error('Transient malformed JSON from Gemini examiner') as Error & { status?: number };
          err.status = 503;
          throw err;
        }
        if (typeof parsedJson.clinicalAssessment !== 'string' || parsedJson.clinicalAssessment.trim().length < 20) {
          const err = new Error('Transient empty clinicalAssessment from Gemini examiner') as Error & { status?: number };
          err.status = 503;
          throw err;
        }
        return parsedJson;
      },
      {
        maxAttempts: 3,
        baseDelayMs: 900,
        maxDelayMs: 12000,
        onRetry: ({ attempt, maxAttempts, delayMs, status }) => {
          console.warn(
            `Gemini /api/cases/discuss retry ${attempt}/${maxAttempts} after HTTP ${status} (waiting ${delayMs}ms)`
          );
        },
      }
    );

    const rubric = computeWeightedRubricScore(raw.rubricScores || {});
    const matchedCitations: CaseEvidenceCitation[] = (raw.citedSourceIds || [])
      .map((id) => packetById.get(id))
      .filter((ev): ev is EvidenceSourceRecord => Boolean(ev))
      .map((ev) => ({
        sourceId: ev.id,
        title: ev.title,
        sourceType: ev.sourceType,
        publicationStatus: ev.publicationStatus,
        year: ev.year,
        publisher: ev.publisher,
        doiOrPmid: ev.doiOrPmid,
        url: ev.url,
      }));

    const unverifiedNotes = Array.isArray(raw.unverifiedOrUnavailableEvidence)
      ? raw.unverifiedOrUnavailableEvidence.map(String).filter(Boolean)
      : [];
    if (matchedCitations.length === 0 && evidencePacket.length === 0) {
      unverifiedNotes.push(
        'No directly matching curated guideline/trial record was retrieved from the evidence library for this sub-domain; verify against current institutional guidelines.'
      );
    }

    const evaluation: CaseExaminerEvaluation = {
      clinicalAssessment: String(raw.clinicalAssessment || '').trim(),
      strengths: Array.isArray(raw.strengths) ? raw.strengths.map(String).filter(Boolean) : [],
      incorrectPoints: Array.isArray(raw.incorrectPoints)
        ? raw.incorrectPoints.map(String).filter(Boolean)
        : [],
      missingConsiderations: Array.isArray(raw.missingConsiderations)
        ? raw.missingConsiderations.map(String).filter(Boolean)
        : [],
      acceptedAlternatives: Array.isArray(raw.acceptedAlternatives)
        ? raw.acceptedAlternatives.map(String).filter(Boolean)
        : [],
      suggestedImprovements: Array.isArray(raw.suggestedImprovements)
        ? raw.suggestedImprovements.map(String).filter(Boolean)
        : [],
      followUpQuestion:
        raw.followUpQuestion && String(raw.followUpQuestion).trim().length > 3
          ? String(raw.followUpQuestion).trim()
          : null,
      followUpRationale: String(raw.followUpRationale || '').trim(),
      stageMastered: Boolean(raw.stageMastered),
      rubric,
      guidelineAlignment: String(raw.guidelineAlignment || '').trim(),
      verifiedCitations: matchedCitations,
      unverifiedOrUnavailableEvidence: unverifiedNotes,
      takeHomePearl: String(raw.takeHomePearl || '').trim(),
      aiDisclaimer: AI_EXAMINER_DISCLAIMER,
    };

    res.json({ ...evaluation, _attempts: attempts, _model: GEMINI_CASE_MODEL });
  } catch (error) {
    console.error('Gemini /api/cases/discuss error:', error);
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const formatted = formatGeminiUserError(error, 'discuss');
    if (formatted.retryAfterSec) {
      res.setHeader('Retry-After', String(formatted.retryAfterSec));
    }
    res.status(formatted.httpStatus).json({
      error: formatted.userMessage,
      code: formatted.rawCode,
      retryable: formatted.retryable,
      retryAfterSec: formatted.retryAfterSec,
      model: formatted.model,
    });
  } finally {
    releaseRateLimit?.();
    if (discussLockKey) activeCaseDiscussLocks.delete(discussLockKey);
    if (discussReqKey) activeCaseDiscussLocks.delete(discussReqKey);
  }
});

// AI Clinical Case Generator — Admin-Only 6-Stage Draft Case Authoring
app.post('/api/cases/generate', async (req: Request, res: Response) => {
  let genLockKey: string | null = null;
  let genReqKey = '';
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);

    const {
      topic,
      difficulty,
      clinicalFocus,
      customGuidelines,
      customTrials,
      uploadedDocs,
      requestKey,
    } = (req.body || {}) as {
      topic?: string;
      difficulty?: string;
      clinicalFocus?: string;
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
      uploadedDocs?: UploadedEvidenceDoc[];
      requestKey?: string;
    };
    if (!topic) {
      res.status(400).json({
        error: 'Please select a nephrology topic for case generation.',
        retryable: false,
      });
      return;
    }

    genReqKey = typeof requestKey === 'string' ? requestKey.trim() : '';
    const clientScope = `${admin.uid}|case-gen`;
    if (activeCaseGenerateLocks.has(clientScope) || (genReqKey && activeCaseGenerateLocks.has(genReqKey))) {
      res.status(409).json({
        error: 'A clinical case generation request is already in progress. Please wait for it to finish.',
        retryable: false,
        duplicateBlocked: true,
      });
      return;
    }
    if (genReqKey && recordRecentRequestKey(genReqKey)) {
      res.status(409).json({
        error: 'Duplicate case generation request blocked.',
        retryable: false,
        duplicateBlocked: true,
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(admin.uid, 'casesGenerate', 'case generation');

    genLockKey = clientScope;
    activeCaseGenerateLocks.add(clientScope);
    if (genReqKey) activeCaseGenerateLocks.add(genReqKey);

    const allDocs = enrichUploadedDocumentExcerpts(Array.isArray(uploadedDocs) ? uploadedDocs : []);
    const allEvidence = normalizeCuratedEvidence({
      guidelines: [...INITIAL_GUIDELINES, ...(Array.isArray(customGuidelines) ? customGuidelines : [])],
      trials: [...INITIAL_TRIALS, ...(Array.isArray(customTrials) ? customTrials : [])],
      uploadedDocs: allDocs,
    });
    const evidencePacket = rankAndFilterEvidence(allEvidence, {
      topic,
      clinicalFocus: clinicalFocus || '',
      evidenceSource: 'All verified sources',
      maxItems: 8,
    });
    const packetById = new Map(evidencePacket.map((e) => [e.id, e]));
    const evidenceContextBlock =
      evidencePacket.length > 0
        ? evidencePacket
            .map(
              (ev, idx) =>
                `[${idx + 1}] sourceId="${ev.id}" | type="${ev.sourceType}" | status="${ev.publicationStatus}" | title="${ev.title}" | publisher="${ev.publisher}" (${ev.year}) | ref="${ev.doiOrPmid}" | url="${ev.url}"\nFindings: ${ev.excerpt || ev.title}`
            )
            .join('\n\n')
        : '(No curated source directly matched — flag missing evidence under unverifiedEvidenceNotes[] instead of inventing citations.)';

    const cleanFocus = sanitizeClinicalInputForAi(clinicalFocus || '');
    const stagePlan = CANONICAL_CASE_STAGES.map((s, idx) => `${idx + 1}. Stage ${idx + 1}: ${s}`).join('\n');

    const ai = getGeminiClient();
    const { result: response } = await callGeminiWithRetry(
      () =>
        ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Create an original, postgraduate ESENeph-level 6-stage progressive nephrology clinical case DRAFT for medical reviewer approval.
- Topic: "${topic}"
- Difficulty: "${difficulty ?? 'Advanced'}"
${cleanFocus ? `- Clinical Focus / Learning Objective: "${cleanFocus}"` : ''}

Follow these EXACT 6 progressive stages:
${stagePlan}

VERIFIED EVIDENCE PACKET (Cite ONLY exact sourceId values below; never fabricate trial numbers, DOIs, PMIDs, or guideline statements):
${evidenceContextBlock}

Requirements:
- Fictional, completely de-identified patient vignette (no real names, dates of birth, or identifiers).
- Use standard SI / European ESENeph laboratory units (creatinine µmol/L, eGFR mL/min/1.73m², albumin g/L, uPCR mg/mmol or g/g) and include key structured labs[] arrays where clinically informative.
- Include 3–5 concrete ESENeph learningObjectives[].
- In citedSourceIds[], list ONLY sourceId values from the Verified Evidence Packet above. Note any aspect lacking curated library coverage in unverifiedEvidenceNotes[].`,
          config: {
            systemInstruction:
              'You are an ESENeph Examination Author generating an AI draft progressive clinical case for mandatory consultant medical review before publication. Never invent studies, DOIs, PMIDs, or unverified statistics.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                topic: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                patientSummary: { type: Type.STRING },
                guidelineAnchor: { type: Type.STRING },
                learningObjectives: { type: Type.ARRAY, items: { type: Type.STRING } },
                citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                unverifiedEvidenceNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
                stages: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      stageNumber: { type: Type.INTEGER },
                      title: { type: Type.STRING },
                      revealedData: { type: Type.STRING },
                      labs: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            parameter: { type: Type.STRING },
                            value: { type: Type.STRING },
                            referenceRange: { type: Type.STRING },
                            flag: { type: Type.STRING, enum: ['Normal', 'High', 'Low', 'Critical'] },
                          },
                          required: ['parameter', 'value', 'referenceRange', 'flag'],
                        },
                      },
                      prompt: { type: Type.STRING },
                      expectedConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                      modelReasoning: { type: Type.STRING },
                    },
                    required: [
                      'stageNumber',
                      'title',
                      'revealedData',
                      'prompt',
                      'expectedConcepts',
                      'modelReasoning',
                    ],
                  },
                },
              },
              required: [
                'title',
                'topic',
                'difficulty',
                'patientSummary',
                'guidelineAnchor',
                'learningObjectives',
                'citedSourceIds',
                'unverifiedEvidenceNotes',
                'stages',
              ],
            },
          },
        }),
      {
        maxAttempts: 3,
        baseDelayMs: 900,
        maxDelayMs: 12000,
        onRetry: ({ attempt, maxAttempts, delayMs, status }) => {
          console.warn(
            `Gemini /api/cases/generate retry ${attempt}/${maxAttempts} after HTTP ${status} (waiting ${delayMs}ms)`
          );
        },
      }
    );

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      title?: string;
      topic?: string;
      difficulty?: string;
      patientSummary?: string;
      guidelineAnchor?: string;
      learningObjectives?: string[];
      citedSourceIds?: string[];
      unverifiedEvidenceNotes?: string[];
      stages?: {
        stageNumber: number;
        title: string;
        revealedData: string;
        labs?: LabValue[];
        prompt: string;
        expectedConcepts: string[];
        modelReasoning: string;
      }[];
    };

    const citations: CaseEvidenceCitation[] = (parsed.citedSourceIds || [])
      .map((id) => packetById.get(id))
      .filter((ev): ev is EvidenceSourceRecord => Boolean(ev))
      .map((ev) => ({
        sourceId: ev.id,
        title: ev.title,
        sourceType: ev.sourceType,
        publicationStatus: ev.publicationStatus,
        year: ev.year,
        publisher: ev.publisher,
        doiOrPmid: ev.doiOrPmid,
        url: ev.url,
      }));

    res.json({
      id: `ai_case_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: parsed.title || `${topic} Progressive Case Draft`,
      topic,
      difficulty: difficulty ?? 'Advanced',
      patientSummary: parsed.patientSummary || '',
      guidelineAnchor: parsed.guidelineAnchor || 'KDIGO / European / American Evidence',
      learningObjectives: Array.isArray(parsed.learningObjectives) ? parsed.learningObjectives : [],
      stages: Array.isArray(parsed.stages) ? parsed.stages.slice(0, 6) : [],
      evidenceCitations: citations,
      unverifiedEvidenceNotes: Array.isArray(parsed.unverifiedEvidenceNotes)
        ? parsed.unverifiedEvidenceNotes.map(String).filter(Boolean)
        : [],
      isAiGenerated: true,
      isCustom: true,
      verificationStatus: 'AI-Generated Draft',
      published: false,
      reviewNotes: `AI draft generated on ${new Date().toISOString().slice(0, 10)} by ${admin.email}. Requires medical review before publishing.`,
      createdAtMs: Date.now(),
    });
  } catch (error) {
    console.error('Gemini /api/cases/generate error:', error);
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const formatted = formatGeminiUserError(error, 'generate-case');
    if (formatted.retryAfterSec) {
      res.setHeader('Retry-After', String(formatted.retryAfterSec));
    }
    res.status(formatted.httpStatus).json({
      error: formatted.userMessage,
      code: formatted.rawCode,
      retryable: formatted.retryable,
      retryAfterSec: formatted.retryAfterSec,
      model: formatted.model,
    });
  } finally {
    releaseRateLimit?.();
    if (genLockKey) activeCaseGenerateLocks.delete(genLockKey);
    if (genReqKey) activeCaseGenerateLocks.delete(genReqKey);
  }
});

// ============================================================================
// SMART NEPHROLOGY EVIDENCE CENTRE & AUTOMATIC 24H UPDATE ENGINE ROUTES
// ============================================================================

let activeEvidenceCheckInProgress = false;
let backgroundEvidenceTimer: ReturnType<typeof setInterval> | null = null;

function rescheduleBackgroundEvidenceMonitor(hours: UpdateFrequencyHours) {
  if (backgroundEvidenceTimer) {
    clearInterval(backgroundEvidenceTimer);
    backgroundEvidenceTimer = null;
  }
  // On sleeping free-tier containers, admins can rely on POST /api/evidence/cron/run and optionally disable the in-process timer.
  if (process.env.DISABLE_IN_PROCESS_EVIDENCE_TIMER === 'true') {
    return;
  }
  const intervalMs = hours * 3600_000;
  backgroundEvidenceTimer = setInterval(() => {
    if (activeEvidenceCheckInProgress) return;
    activeEvidenceCheckInProgress = true;
    runEvidenceSurveillanceCycle({
      trigger: 'background_timer',
      triggeredBy: 'server_interval_scheduler',
    })
      .catch((err) => console.error('Background evidence surveillance error:', err))
      .finally(() => {
        activeEvidenceCheckInProgress = false;
      });
  }, intervalMs);
  if (typeof backgroundEvidenceTimer.unref === 'function') {
    backgroundEvidenceTimer.unref();
  }
}

function verifyCronSecretConstantTime(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || a.length === 0) return false;
  return crypto.timingSafeEqual(a, b);
}

// Public read-only summary of detected evidence so Guideline & Trial libraries display newly
// discovered "Pending Medical Verification" items with transparent provenance badges
app.get('/api/evidence/public-discoveries', (_req: Request, res: Response) => {
  const state = loadSurveillanceState();
  res.json({
    lastSuccessfulCheckAtIso: state.lastSuccessfulCheckAtIso,
    detectedGuidelines: state.detectedGuidelines,
    detectedTrials: state.detectedTrials,
  });
});

// Admin-only full Automatic Evidence Update Dashboard status (Part 9)
app.get('/api/evidence/status', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const state = loadSurveillanceState();
    res.json({
      ...state,
      checkInProgress: activeEvidenceCheckInProgress,
      cronSecretConfigured: Boolean(process.env.CRON_SECRET && process.env.CRON_SECRET.trim().length >= 12),
      alertWebhookConfigured: Boolean(
        process.env.ADMIN_ALERT_WEBHOOK_URL && process.env.ADMIN_ALERT_WEBHOOK_URL.startsWith('https://')
      ),
      serverTimeIso: new Date().toISOString(),
    });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to load evidence surveillance status.',
    });
  }
});

// Admin-only manual "Check for Updates Now", "Retry Failed Source", or Controlled Sample Test
app.post('/api/evidence/check-now', async (req: Request, res: Response) => {
  if (activeEvidenceCheckInProgress) {
    res.status(409).json({
      error: 'An evidence update check is already running. Please wait for it to finish.',
    });
    return;
  }
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const {
      onlySourceId,
      forceRefresh = true,
      controlledSampleUpdate = false,
      extraQuestions = [],
      extraGuidelines = [],
      extraTrials = [],
    } = (req.body || {}) as {
      onlySourceId?: string;
      forceRefresh?: boolean;
      controlledSampleUpdate?: boolean;
      extraQuestions?: Question[];
      extraGuidelines?: GuidelineItem[];
      extraTrials?: ClinicalTrial[];
    };

    activeEvidenceCheckInProgress = true;
    const result = await runEvidenceSurveillanceCycle({
      trigger: controlledSampleUpdate
        ? 'controlled_sample'
        : onlySourceId
        ? 'retry_source'
        : 'manual',
      triggeredBy: admin.email,
      onlySourceId: typeof onlySourceId === 'string' && onlySourceId.trim() ? onlySourceId.trim() : undefined,
      forceRefresh: Boolean(forceRefresh),
      controlledSampleUpdate: Boolean(controlledSampleUpdate),
      extraQuestions: Array.isArray(extraQuestions) ? extraQuestions : [],
      extraGuidelines: Array.isArray(extraGuidelines) ? extraGuidelines : [],
      extraTrials: Array.isArray(extraTrials) ? extraTrials : [],
    });

    res.json({
      log: result.log,
      newGuidelines: result.newGuidelines,
      updatedGuidelines: result.updatedGuidelines,
      newTrials: result.newTrials,
      newImpactReviews: result.newImpactReviews,
      newNotifications: result.newNotifications,
      state: result.state,
    });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Evidence surveillance check failed.',
    });
  } finally {
    activeEvidenceCheckInProgress = false;
  }
});

// Protected Scheduled Cron Endpoint for Google Cloud Scheduler -> Cloud Run (24h automated check)
app.post('/api/evidence/cron/run', async (req: Request, res: Response) => {
  if (activeEvidenceCheckInProgress) {
    res.status(409).json({ error: 'Scheduled evidence check already running.' });
    return;
  }
  try {
    const configuredSecret = (process.env.CRON_SECRET || '').trim();
    const bearerMatch = (req.headers.authorization || '').match(/^Bearer\s+(.+)$/i);
    const headerSecret =
      (typeof req.headers['x-cron-secret'] === 'string' ? req.headers['x-cron-secret'] : '') ||
      bearerMatch?.[1] ||
      '';

    let actorLabel = 'cloud_scheduler';
    if (configuredSecret.length >= 12 && verifyCronSecretConstantTime(headerSecret.trim(), configuredSecret)) {
      actorLabel = req.headers['x-cloudscheduler'] ? 'google_cloud_scheduler' : 'cron_secret_client';
    } else {
      // Fallback: require verified Firebase Administrator token so endpoint is never publicly callable
      const admin = await verifyAuthorizedAdmin(req);
      actorLabel = `admin_cron:${admin.email}`;
    }

    activeEvidenceCheckInProgress = true;
    const result = await runEvidenceSurveillanceCycle({
      trigger: 'scheduled_cron',
      triggeredBy: actorLabel,
      forceRefresh: true,
    });

    res.json({
      ok: true,
      log: result.log,
      newGuidelinesCount: result.newGuidelines.length,
      updatedGuidelinesCount: result.updatedGuidelines.length,
      newTrialsCount: result.newTrials.length,
      questionsFlaggedCount: result.newImpactReviews.length,
    });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 401;
    res.status(status).json({
      error:
        err instanceof Error
          ? err.message
          : 'Unauthorized cron trigger. Provide CRON_SECRET Bearer header or Admin ID token.',
    });
  } finally {
    activeEvidenceCheckInProgress = false;
  }
});

// Admin-only Configure Update Frequency (6h / 12h / 24h / 48h)
app.post('/api/evidence/configure', async (req: Request, res: Response) => {
  try {
    await verifyAuthorizedAdmin(req);
    const { frequencyHours } = (req.body || {}) as { frequencyHours?: number };
    const parsed = Number(frequencyHours);
    if (![6, 12, 24, 48].includes(parsed)) {
      res.status(400).json({ error: 'Frequency must be 6, 12, 24, or 48 hours.' });
      return;
    }
    const validHours = parsed as UpdateFrequencyHours;
    const state = loadSurveillanceState();
    state.frequencyHours = validHours;
    const baseMs = state.lastCheckAtIso ? new Date(state.lastCheckAtIso).getTime() : Date.now();
    state.nextScheduledCheckAtIso = new Date(baseMs + validHours * 3600_000).toISOString();
    saveSurveillanceState(state);
    rescheduleBackgroundEvidenceMonitor(validHours);

    res.json({
      frequencyHours: state.frequencyHours,
      nextScheduledCheckAtIso: state.nextScheduledCheckAtIso,
    });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to update schedule configuration.',
    });
  }
});

// Admin-only Governance Actions on Detected Evidence, Impact Reviews & Notifications
app.post('/api/evidence/review-action', async (req: Request, res: Response) => {
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const {
      action,
      targetId,
      notes,
      proposedExplanation,
    } = (req.body || {}) as {
      action?:
        | 'approve_guideline'
        | 'hold_guideline'
        | 'approve_trial'
        | 'hold_trial'
        | 'approve_impact_review'
        | 'dismiss_impact_review'
        | 'mark_notification_read'
        | 'mark_all_notifications_read';
      targetId?: string;
      notes?: string;
      proposedExplanation?: {
        correctRationale: string;
        kdigoRecommendation: string;
        europeanAndAmericanGuidelines: string;
        takeHomeMessage: string;
      };
    };

    const state = loadSurveillanceState();
    const nowIso = new Date().toISOString();

    if (action === 'approve_guideline' && targetId) {
      const g = state.detectedGuidelines.find((item) => item.id === targetId);
      if (g) {
        g.medicalVerificationStatus = 'Verified & Approved';
        g.reviewedBy = admin.email;
        g.evidenceLastReviewed = nowIso.slice(0, 10);
        g.versionHistory = [
          ...(g.versionHistory || []),
          {
            version: g.version || g.publicationYear,
            status: g.status,
            publicationYear: g.publicationYear,
            exactPublicationDate: g.exactPublicationDate,
            summaryOfChanges: notes?.trim() || `Verified and approved by ${admin.email}.`,
            recordedAtIso: nowIso,
            approvedBy: admin.email,
          },
        ];
      }
    } else if (action === 'hold_guideline' && targetId) {
      const g = state.detectedGuidelines.find((item) => item.id === targetId);
      if (g) {
        g.medicalVerificationStatus = 'Needs Expert Review';
        g.reviewedBy = admin.email;
      }
    } else if (action === 'approve_trial' && targetId) {
      const t = state.detectedTrials.find((item) => item.id === targetId);
      if (t) {
        t.medicalVerificationStatus = 'Verified & Approved';
        t.reviewedBy = admin.email;
      }
    } else if (action === 'hold_trial' && targetId) {
      const t = state.detectedTrials.find((item) => item.id === targetId);
      if (t) {
        t.medicalVerificationStatus = 'Needs Expert Review';
        t.reviewedBy = admin.email;
      }
    } else if (action === 'approve_impact_review' && targetId) {
      const rev = state.impactReviews.find((item) => item.id === targetId);
      if (rev) {
        if (proposedExplanation) {
          rev.proposedExplanation = proposedExplanation;
        }
        rev.status = 'approved';
        rev.reviewedBy = admin.email;
        rev.reviewedAtIso = nowIso;
        rev.reviewNotes = notes?.trim() || `Approved explanation alignment by ${admin.email} (correctIndex locked at ${rev.lockedCorrectIndex}).`;
      }
    } else if (action === 'dismiss_impact_review' && targetId) {
      const rev = state.impactReviews.find((item) => item.id === targetId);
      if (rev) {
        rev.status = 'dismissed';
        rev.reviewedBy = admin.email;
        rev.reviewedAtIso = nowIso;
        rev.reviewNotes = notes?.trim() || `Reviewed and dismissed by ${admin.email}.`;
      }
    } else if (action === 'mark_notification_read' && targetId) {
      const n = state.notifications.find((item) => item.id === targetId);
      if (n) n.read = true;
    } else if (action === 'mark_all_notifications_read') {
      for (const n of state.notifications) n.read = true;
    } else {
      res.status(400).json({ error: 'Invalid review action or missing targetId.' });
      return;
    }

    saveSurveillanceState(state);
    res.json({ ok: true, state });
  } catch (err) {
    const status = (err as Error & { statusCode?: number }).statusCode || 500;
    res.status(status).json({
      error: err instanceof Error ? err.message : 'Unable to save review action.',
    });
  }
});

// Admin-only AI-Assisted Proposed Question Explanation Update (Part 6 — NEVER changes correctIndex!)
app.post('/api/evidence/propose-question-update', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const admin = await verifyAuthorizedAdmin(req);
    const { question, guideline } = (req.body || {}) as {
      question?: Question;
      guideline?: GuidelineItem;
    };
    if (!question || !guideline) {
      res.status(400).json({ error: 'Provide both question and updated guideline.' });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(
      admin.uid,
      'proposeQuestionUpdate',
      'question alignment drafting'
    );
    const ai = getGeminiClient();
    const safeRecs = guideline.keyRecommendations
      .map((r) => `[Grade ${r.grade}] ${sanitizeExternalEvidenceText(r.recommendation, 600)}`)
      .join('\n');
    const lockedOptionText = question.options[question.correctIndex] || '';

    const { result: response } = await callGeminiWithRetry(
      () =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Draft a proposed updated clinical explanation for an ESENeph Question Bank item following a nephrology guideline update.

CRITICAL GOVERNANCE RULE:
- The question's correct answer option is LOCKED at Option ${String.fromCharCode(65 + question.correctIndex)}: "${lockedOptionText}".
- DO NOT change or contradict the locked correct answer; if the new guideline introduces nuance or a conflict with the stem/answer, explicitly highlight that nuance in the explanation for human specialist review!

QUESTION STEM:
${sanitizeExternalEvidenceText(question.stem, 1500)}

CURRENT EXPLANATION:
- Correct Rationale: ${sanitizeExternalEvidenceText(question.explanation.correctRationale, 1000)}
- KDIGO Recommendation: ${sanitizeExternalEvidenceText(question.explanation.kdigoRecommendation, 900)}
- European & American Guidelines: ${sanitizeExternalEvidenceText(question.explanation.europeanAndAmericanGuidelines, 900)}
- Take-Home Message: ${sanitizeExternalEvidenceText(question.explanation.takeHomeMessage, 500)}

UPDATED GUIDELINE (${sanitizeExternalEvidenceText(guideline.title, 250)} · Version: ${guideline.version || guideline.publicationYear}):
${safeRecs}
Changes from previous: ${(guideline.changesFromPrevious || []).map((c) => sanitizeExternalEvidenceText(c, 350)).join(' ')}`,
          config: {
            systemInstruction:
              'You are a Medical Guideline Alignment Editor for ESENeph. Update only explanation fields using strictly the provided guideline recommendations without fabricating citations or changing the locked correct option.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                correctRationale: { type: Type.STRING },
                kdigoRecommendation: { type: Type.STRING },
                europeanAndAmericanGuidelines: { type: Type.STRING },
                takeHomeMessage: { type: Type.STRING },
                materialDisputeNote: { type: Type.STRING },
              },
              required: [
                'correctRationale',
                'kdigoRecommendation',
                'europeanAndAmericanGuidelines',
                'takeHomeMessage',
                'materialDisputeNote',
              ],
            },
          },
        }),
      { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 10000 }
    );

    const parsed = JSON.parse((response.text ?? '{}').trim()) as {
      correctRationale?: string;
      kdigoRecommendation?: string;
      europeanAndAmericanGuidelines?: string;
      takeHomeMessage?: string;
      materialDisputeNote?: string;
    };

    res.json({
      lockedCorrectIndex: question.correctIndex,
      proposedExplanation: {
        correctRationale: String(parsed.correctRationale || question.explanation.correctRationale).trim(),
        kdigoRecommendation: String(parsed.kdigoRecommendation || question.explanation.kdigoRecommendation).trim(),
        europeanAndAmericanGuidelines: String(
          parsed.europeanAndAmericanGuidelines || question.explanation.europeanAndAmericanGuidelines
        ).trim(),
        takeHomeMessage: String(parsed.takeHomeMessage || question.explanation.takeHomeMessage).trim(),
      },
      materialDisputeNote: String(parsed.materialDisputeNote || '').trim(),
    });
  } catch (error) {
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const formatted = formatGeminiUserError(error, 'discuss');
    res.status(formatted.httpStatus).json({
      error: formatted.userMessage,
      retryable: formatted.retryable,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// Unified Smart Evidence RAG Search across Guidelines, Clinical Trials & Uploaded Documents (Part 8)
app.post('/api/evidence/rag-search', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const authUser = await verifyAuthenticatedUser(req);

    const {
      queryText = '',
      query = '',
      organizationFilter = 'ALL',
      yearFilter = 'ALL',
      gradeFilter = 'ALL',
      kindFilter = 'ALL',
      includeSuperseded = false,
      customGuidelines = [],
      customTrials = [],
      uploadedDocs = [],
    } = (req.body || {}) as {
      queryText?: string;
      query?: string;
      organizationFilter?: string;
      yearFilter?: string;
      gradeFilter?: string;
      kindFilter?: 'ALL' | 'Guideline' | 'Clinical Trial' | 'Uploaded Document';
      includeSuperseded?: boolean;
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
      uploadedDocs?: UploadedEvidenceDoc[];
    };

    const cleanQuery = sanitizeClinicalInputForAi(queryText || query).slice(0, 500);
    if (cleanQuery.length < 3) {
      res.status(400).json({ error: 'Enter at least 3 characters for Smart Evidence Search.' });
      return;
    }

    const state = loadSurveillanceState();
    const mergedGuidelinesMap = new Map<string, GuidelineItem>();
    for (const g of INITIAL_GUIDELINES) mergedGuidelinesMap.set(g.id, g);
    for (const g of state.detectedGuidelines) mergedGuidelinesMap.set(g.id, g);
    for (const g of Array.isArray(customGuidelines) ? customGuidelines : []) {
      mergedGuidelinesMap.set(g.id, g);
    }

    const mergedTrialsMap = new Map<string, ClinicalTrial>();
    for (const t of INITIAL_TRIALS) mergedTrialsMap.set(t.id, t);
    for (const t of state.detectedTrials) mergedTrialsMap.set(t.id, t);
    for (const t of Array.isArray(customTrials) ? customTrials : []) {
      mergedTrialsMap.set(t.id, t);
    }

    const enrichedDocs = enrichUploadedDocumentExcerpts(
      Array.isArray(uploadedDocs) ? uploadedDocs : []
    );

    const hits = searchSmartEvidencePassages({
      guidelines: Array.from(mergedGuidelinesMap.values()),
      trials: Array.from(mergedTrialsMap.values()),
      uploadedDocs: enrichedDocs,
      queryText: cleanQuery,
      organizationFilter,
      yearFilter,
      gradeFilter,
      kindFilter,
      includeSuperseded: Boolean(includeSuperseded),
      includeUnverified: true,
      maxResults: 12,
    });

    if (hits.length === 0) {
      const emptyResponse: SmartEvidenceRagResponse = {
        clinicalAnswer:
          'No matching verified passages were found in the indexed Smart Guideline Library, Clinical Trial Database, or Uploaded Documents for this query and filter combination.',
        keyRecommendations: [],
        sourceConflicts: [],
        unverifiedOrUnavailableWarnings: [
          'Evidence unavailable in current indexed collection for the exact search filters applied.',
        ],
        citedPassages: [],
        generatedAtIso: new Date().toISOString(),
        model: GEMINI_CASE_MODEL,
      };
      res.json(emptyResponse);
      return;
    }

    const contextBlock = hits
      .slice(0, 8)
      .map(
        (h, i) =>
          `[${i + 1}] id="${h.id}" | kind="${h.kind}" | title="${sanitizeExternalEvidenceText(h.title, 220)}" | org="${sanitizeExternalEvidenceText(h.organizationOrJournal, 120)}" | year="${h.year}" | version="${h.version || h.year}" | status="${h.lifecycleStatus}" | verification="${h.medicalVerificationStatus}" | grade="${h.grade || 'N/A'}" | ref="${h.sectionOrPageRef || 'N/A'}"\nPassage: ${sanitizeExternalEvidenceText(h.passage, 900)}`
      )
      .join('\n\n');

    releaseRateLimit = acquireGeminiRateLimit(
      authUser.uid,
      'evidenceRagSearch',
      'Smart Evidence RAG synthesis'
    );
    const ai = getGeminiClient();
    const { result: parsed } = await callGeminiWithRetry(
      async () => {
        const response = await ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Synthesize an evidence-grounded nephrology answer strictly from the retrieved passages below.

CLINICAL SEARCH QUERY:
"${cleanQuery}"

RETRIEVED EVIDENCE PASSAGES:
${contextBlock}

MANDATORY GROUNDING RULES:
1. Answer ONLY using facts, thresholds, drug regimens, grades, and trial statistics present in the Retrieved Evidence Passages above.
2. Prefer Final Published and "Verified & Approved" guidelines over Draft, Superseded, or "Pending Medical Verification" entries. NEVER claim a guideline is current unless its verification="Verified & Approved" and status="Final Published".
3. Explicitly note any conflicts or differences between KDIGO, European (ERA/ERBP/UKKA/ESH/ESC/ISPD), and American (KDOQI/ACC-AHA) sources in sourceConflicts[].
4. Note any unverified entries or unanswered aspects of the query in unverifiedOrUnavailableWarnings[].`,
          config: {
            systemInstruction:
              'You are the Smart Nephrology Evidence Centre RAG Synthesizer. Cite exact source titles, versions, years, grades, and section/page references from the provided passages only. Never invent citations or statistics.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                clinicalAnswer: { type: Type.STRING },
                keyRecommendations: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      statement: { type: Type.STRING },
                      sourceTitle: { type: Type.STRING },
                      versionAndYear: { type: Type.STRING },
                      grade: { type: Type.STRING },
                      sectionOrPageRef: { type: Type.STRING },
                      verificationStatus: { type: Type.STRING },
                    },
                    required: [
                      'statement',
                      'sourceTitle',
                      'versionAndYear',
                      'grade',
                      'sectionOrPageRef',
                      'verificationStatus',
                    ],
                  },
                },
                sourceConflicts: { type: Type.ARRAY, items: { type: Type.STRING } },
                unverifiedOrUnavailableWarnings: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: [
                'clinicalAnswer',
                'keyRecommendations',
                'sourceConflicts',
                'unverifiedOrUnavailableWarnings',
              ],
            },
          },
        });
        const cleaned = (response.text ?? '')
          .trim()
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        let obj: {
          clinicalAnswer?: string;
          keyRecommendations?: SmartEvidenceRagResponse['keyRecommendations'];
          sourceConflicts?: string[];
          unverifiedOrUnavailableWarnings?: string[];
        };
        try {
          obj = JSON.parse(cleaned || '{}');
        } catch {
          const err = new Error('Transient malformed JSON from Gemini RAG search') as Error & { status?: number };
          err.status = 503;
          throw err;
        }
        if (typeof obj.clinicalAnswer !== 'string' || obj.clinicalAnswer.trim().length < 15) {
          const err = new Error('Transient empty clinicalAnswer from Gemini RAG search') as Error & { status?: number };
          err.status = 503;
          throw err;
        }
        return obj;
      },
      { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 10000 }
    );

    const ragResult: SmartEvidenceRagResponse = {
      clinicalAnswer: String(parsed.clinicalAnswer || '').trim(),
      keyRecommendations: Array.isArray(parsed.keyRecommendations) ? parsed.keyRecommendations : [],
      sourceConflicts: Array.isArray(parsed.sourceConflicts)
        ? parsed.sourceConflicts.map(String).filter(Boolean)
        : [],
      unverifiedOrUnavailableWarnings: Array.isArray(parsed.unverifiedOrUnavailableWarnings)
        ? parsed.unverifiedOrUnavailableWarnings.map(String).filter(Boolean)
        : [],
      citedPassages: hits,
      generatedAtIso: new Date().toISOString(),
      model: GEMINI_CASE_MODEL,
    };

    res.json(ragResult);
  } catch (error) {
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const formatted = formatGeminiUserError(error, 'discuss');
    res.status(formatted.httpStatus).json({
      error: formatted.userMessage,
      retryable: formatted.retryable,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// Smart Flashcard AI Draft Synthesis (from AI Clinical Case feedback or verified guideline/topic points)
app.post('/api/flashcards/generate', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const authUser = await verifyAuthenticatedUser(req);

    const {
      topic,
      subtopic,
      difficulty,
      sourceType,
      sourceTitle,
      clinicalFeedback,
      guidelineAnchor,
      customGuidelines,
      customTrials,
      uploadedDocs,
      maxCards,
    } = (req.body || {}) as {
      topic?: ESENephTopic;
      subtopic?: string;
      difficulty?: QuestionDifficulty;
      sourceType?: 'case_discussion' | 'guideline' | 'qbank' | 'mock_exam';
      sourceTitle?: string;
      clinicalFeedback?: string;
      guidelineAnchor?: string;
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
      uploadedDocs?: UploadedEvidenceDoc[];
      maxCards?: number;
    };

    const resolvedTopic: ESENephTopic =
      topic && ESENEPH_TOPICS.includes(topic) ? topic : 'Glomerular diseases';
    const cleanFeedback = sanitizeClinicalInputForAi(clinicalFeedback || '').slice(0, 3000);
    if (cleanFeedback.length < 15) {
      res.status(400).json({
        error: 'Provide sufficient clinical feedback or learning content to generate flashcards.',
        retryable: false,
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(
      authUser.uid,
      'flashcardsGenerate',
      'AI flashcard generation'
    );
    const desiredCount = Math.max(1, Math.min(3, Number(maxCards) || 2));

    const surveillanceSnapshot = loadSurveillanceState();
    const allEvidence = normalizeCuratedEvidence({
      guidelines: [
        ...INITIAL_GUIDELINES,
        ...surveillanceSnapshot.detectedGuidelines.filter(
          (g) => g.medicalVerificationStatus === 'Verified & Approved' && g.status === 'Final Published'
        ),
        ...(Array.isArray(customGuidelines) ? customGuidelines : []),
      ],
      trials: [
        ...INITIAL_TRIALS,
        ...surveillanceSnapshot.detectedTrials.filter(
          (t) => t.medicalVerificationStatus === 'Verified & Approved' && t.evidenceStatus === 'Peer-Reviewed Published'
        ),
        ...(Array.isArray(customTrials) ? customTrials : []),
      ],
      uploadedDocs: Array.isArray(uploadedDocs) ? uploadedDocs : [],
    });

    const evidencePacket = rankAndFilterEvidence(allEvidence, {
      topic: resolvedTopic,
      subtopic: subtopic || resolvedTopic,
      evidenceSource: 'All verified sources',
      clinicalFocus: [guidelineAnchor, cleanFeedback.slice(0, 220)].filter(Boolean).join(' '),
      maxItems: 5,
    });

    const evidenceBlock =
      evidencePacket.length > 0
        ? evidencePacket
            .map(
              (ev, i) =>
                `[${i + 1}] id="${ev.id}" | title="${ev.title}" (${ev.year}, ${ev.publisher}) | ref="${ev.doiOrPmid}"\nExcerpt: ${ev.excerpt || ev.title}`
            )
            .join('\n\n')
        : 'No direct match in curated library — do not invent guideline names, DOIs, or PMIDs.';

    const ai = getGeminiClient();
    const { result: parsed } = await callGeminiWithRetry(
      async () => {
        const response = await ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Create ${desiredCount} high-yield ESENeph active-recall spaced-repetition flashcards from the clinical feedback below.

TOPIC: ${resolvedTopic}
SUBTOPIC: ${subtopic || resolvedTopic}
DIFFICULTY: ${difficulty || 'Advanced'}
SOURCE CONTEXT: ${sourceTitle || sourceType || 'Clinical Case Discussion'}
GUIDELINE ANCHOR: ${guidelineAnchor || 'KDIGO / European / American Nephrology Guidelines'}

CLINICAL FEEDBACK & LEARNING POINTS:
${cleanFeedback}

VERIFIED EVIDENCE PACKET (cite ONLY from these sources; never fabricate citations):
${evidenceBlock}

CARD DESIGN RULES:
1. Front: Clear, focused single clinical question or concept prompt (max 350 chars).
2. ConciseAnswer: High-yield direct answer (max 450 chars) suitable for fast active recall.
3. DetailedExplanation: Consultant-level rationale explaining pathophysiology, guideline thresholds, and clinical pitfalls (max 1400 chars).
4. GuidelineAnchor: Exact guideline or trial reference from the verified packet or provided anchor.
5. CitedSourceIds: Matching id values from the Verified Evidence Packet.`,
          config: {
            systemInstruction:
              'You are an ESENeph Nephrology Flashcard Author. Produce atomic, unambiguous spaced-repetition cards strictly grounded in verified nephrology guidance. Never fabricate trials, DOIs, or guidelines. Drafts are labeled AI-Generated Draft until human review.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                cards: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      subtopic: { type: Type.STRING },
                      front: { type: Type.STRING },
                      conciseAnswer: { type: Type.STRING },
                      detailedExplanation: { type: Type.STRING },
                      guidelineAnchor: { type: Type.STRING },
                      citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: [
                      'subtopic',
                      'front',
                      'conciseAnswer',
                      'detailedExplanation',
                      'guidelineAnchor',
                      'citedSourceIds',
                    ],
                  },
                },
              },
              required: ['cards'],
            },
          },
        });

        const cleaned = (response.text ?? '')
          .trim()
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        let json: {
          cards?: {
            subtopic?: string;
            front?: string;
            conciseAnswer?: string;
            detailedExplanation?: string;
            guidelineAnchor?: string;
            citedSourceIds?: string[];
          }[];
        };
        try {
          json = JSON.parse(cleaned || '{}');
        } catch {
          const err = new Error('Transient malformed JSON from Gemini flashcard generator') as Error & {
            status?: number;
          };
          err.status = 503;
          throw err;
        }
        if (!Array.isArray(json.cards) || json.cards.length === 0) {
          const err = new Error('Transient empty flashcards array from Gemini') as Error & {
            status?: number;
          };
          err.status = 503;
          throw err;
        }
        return json;
      },
      { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 10000 }
    );

    const packetById = new Map(evidencePacket.map((e) => [e.id, e]));
    const cards = (parsed.cards || []).slice(0, desiredCount).map((c) => {
      const matched = (c.citedSourceIds || [])
        .map((id) => packetById.get(id))
        .filter((ev): ev is EvidenceSourceRecord => Boolean(ev));
      const firstEv = matched[0] || evidencePacket[0];
      return {
        topic: resolvedTopic,
        subtopic: String(c.subtopic || subtopic || resolvedTopic).trim().slice(0, 140),
        difficulty: difficulty || 'Advanced',
        front: String(c.front || '').trim().slice(0, 600),
        conciseAnswer: String(c.conciseAnswer || '').trim().slice(0, 900),
        detailedExplanation: String(c.detailedExplanation || '').trim().slice(0, 3500),
        guidelineAnchor: String(
          c.guidelineAnchor || firstEv?.title || guidelineAnchor || `${resolvedTopic} — AI Draft`
        )
          .trim()
          .slice(0, 300),
        guidelineId: firstEv?.sourceType === 'KDIGO Guideline' || firstEv?.sourceType === 'European Guideline' || firstEv?.sourceType === 'American Guideline'
          ? firstEv.id
          : undefined,
        evidenceVersion: firstEv?.version || firstEv?.year,
        evidenceCitations: matched
          .map((ev) => `${ev.title} (${ev.year}${ev.doiOrPmid ? ` · ${ev.doiOrPmid}` : ''})`)
          .slice(0, 6),
        verificationStatus: 'AI-Generated Draft' as const,
        isAiGenerated: true,
        model: GEMINI_CASE_MODEL,
      };
    });

    res.json({
      cards: cards.filter((c) => c.front.length >= 8 && c.conciseAnswer.length >= 4),
      model: GEMINI_CASE_MODEL,
      generatedAtIso: new Date().toISOString(),
    });
  } catch (error) {
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const formatted = formatGeminiUserError(error, 'discuss');
    res.status(formatted.httpStatus).json({
      error: formatted.userMessage,
      retryable: formatted.retryable,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// AI Personal Nephrology Tutor Endpoint (Phases 2–10: Modes, Adaptive Difficulty, Verified Evidence, Formative Feedback)
app.post('/api/tutor/chat', async (req: Request, res: Response) => {
  let releaseRateLimit: (() => void) | null = null;
  try {
    const authUser = await verifyAuthenticatedUser(req);

    const {
      topic,
      mode = 'explain',
      difficulty = 'Advanced',
      learnerMessage = '',
      conversationHistory = [],
      learnerPerformanceSummary = '',
      hasSufficientLearnerData = false,
      customGuidelines = [],
      customTrials = [],
      uploadedDocs = [],
    } = (req.body || {}) as {
      topic?: ESENephTopic;
      mode?: TutorTeachingMode;
      difficulty?: TutorDifficulty;
      learnerMessage?: string;
      conversationHistory?: {
        role: 'learner' | 'tutor';
        content: string;
        modeAtTurn?: TutorTeachingMode;
        socraticOrFollowUpQuestion?: string | null;
      }[];
      learnerPerformanceSummary?: string;
      hasSufficientLearnerData?: boolean;
      customGuidelines?: GuidelineItem[];
      customTrials?: ClinicalTrial[];
      uploadedDocs?: UploadedEvidenceDoc[];
    };

    const resolvedTopic: ESENephTopic =
      topic && ESENEPH_TOPICS.includes(topic) ? topic : 'Glomerular diseases';

    const validModes: TutorTeachingMode[] = [
      'explain',
      'socratic',
      'exam_prep',
      'weakness_revision',
    ];
    const resolvedMode: TutorTeachingMode = validModes.includes(mode) ? mode : 'explain';

    const validDifficulties: TutorDifficulty[] = ['Intermediate', 'Advanced', 'Expert'];
    const resolvedDifficulty: TutorDifficulty = validDifficulties.includes(difficulty)
      ? difficulty
      : 'Advanced';

    const cleanLearnerMessage = sanitizeClinicalInputForAi(learnerMessage).slice(0, 3000);
    if (cleanLearnerMessage.length < 2) {
      res.status(400).json({
        error: 'Please enter a clinical question or response before submitting.',
        retryable: false,
      });
      return;
    }

    releaseRateLimit = acquireGeminiRateLimit(authUser.uid, 'tutorChat', 'AI Personal Tutor');

    // Retrieve verified evidence from the existing Evidence Library (KDIGO, ERA/ERBP, UKKA, KDOQI, ISPD, Clinical Trials, Uploaded Docs)
    const surveillanceSnapshot = loadSurveillanceState();
    const enrichedDocs = enrichUploadedDocumentExcerpts(
      Array.isArray(uploadedDocs) ? uploadedDocs : []
    );

    const mergedGuidelinesMap = new Map<string, GuidelineItem>();
    for (const g of INITIAL_GUIDELINES) mergedGuidelinesMap.set(g.id, g);
    for (const g of surveillanceSnapshot.detectedGuidelines) {
      if (
        g.medicalVerificationStatus === 'Verified & Approved' &&
        g.status === 'Final Published'
      ) {
        mergedGuidelinesMap.set(g.id, g);
      }
    }
    for (const g of Array.isArray(customGuidelines) ? customGuidelines : []) {
      if (g && g.id) mergedGuidelinesMap.set(g.id, g);
    }

    const mergedTrialsMap = new Map<string, ClinicalTrial>();
    for (const t of INITIAL_TRIALS) mergedTrialsMap.set(t.id, t);
    for (const t of surveillanceSnapshot.detectedTrials) {
      if (
        t.medicalVerificationStatus === 'Verified & Approved' &&
        t.evidenceStatus === 'Peer-Reviewed Published'
      ) {
        mergedTrialsMap.set(t.id, t);
      }
    }
    for (const t of Array.isArray(customTrials) ? customTrials : []) {
      if (t && t.id) mergedTrialsMap.set(t.id, t);
    }

    const curatedEvidence = normalizeCuratedEvidence({
      guidelines: Array.from(mergedGuidelinesMap.values()),
      trials: Array.from(mergedTrialsMap.values()),
      uploadedDocs: enrichedDocs,
      includeSupersededOrUnverified: false,
    });

    const rankedEvidence = rankAndFilterEvidence(curatedEvidence, {
      topic: resolvedTopic,
      subtopic: resolvedTopic,
      evidenceSource: 'All verified sources',
      clinicalFocus: cleanLearnerMessage.slice(0, 260),
      maxItems: 7,
    });

    // Also run passage-level RAG search to surface exact recommendation grades & trial outcomes
    const passageHits = searchSmartEvidencePassages({
      guidelines: Array.from(mergedGuidelinesMap.values()),
      trials: Array.from(mergedTrialsMap.values()),
      uploadedDocs: enrichedDocs,
      queryText: `${resolvedTopic} ${cleanLearnerMessage.slice(0, 180)}`,
      includeSuperseded: false,
      includeUnverified: false,
      maxResults: 6,
    });

    const evidenceById = new Map<string, EvidenceSourceRecord>();
    for (const ev of rankedEvidence) evidenceById.set(ev.id, ev);

    const evidenceContextLines: string[] = [];
    Array.from(evidenceById.values()).forEach((ev, idx) => {
      evidenceContextLines.push(
        `[${idx + 1}] id="${ev.id}" | title="${sanitizeExternalEvidenceText(ev.title, 220)}" | publisher="${sanitizeExternalEvidenceText(ev.publisher, 120)}" | year="${ev.year}" | type="${ev.sourceType}" | status="${ev.publicationStatus}" | ref="${ev.doiOrPmid}"\nSummary: ${sanitizeExternalEvidenceText(ev.excerpt || ev.title, 700)}`
      );
    });

    const passageContextLines = passageHits.map(
      (h, idx) =>
        `[P${idx + 1}] sourceTitle="${sanitizeExternalEvidenceText(h.title, 180)}" (${h.organizationOrJournal}, ${h.year}${h.grade ? `, Grade ${h.grade}` : ''}): ${sanitizeExternalEvidenceText(h.passage, 500)}`
    );

    const hasMatchedEvidence =
      evidenceContextLines.length > 0 || passageContextLines.length > 0;

    // Inspect recent history to see if the tutor previously posed a Socratic or Exam-style question
    const safeHistory = Array.isArray(conversationHistory)
      ? conversationHistory.slice(-10)
      : [];
    const lastTutorTurn = [...safeHistory].reverse().find((m) => m.role === 'tutor');
    const learnerIsAnsweringPriorQuestion = Boolean(
      lastTutorTurn?.socraticOrFollowUpQuestion &&
        lastTutorTurn.socraticOrFollowUpQuestion.trim().length > 8
    );

    const historyTranscript =
      safeHistory.length > 0
        ? safeHistory
            .map((m, i) => {
              const roleLabel = m.role === 'learner' ? 'LEARNER' : 'TUTOR';
              const body = sanitizeClinicalInputForAi(m.content || '').slice(0, 900);
              const priorQ = m.socraticOrFollowUpQuestion
                ? `\n[Question posed to learner: ${sanitizeClinicalInputForAi(m.socraticOrFollowUpQuestion).slice(0, 400)}]`
                : '';
              return `Turn ${i + 1} (${roleLabel}${m.modeAtTurn ? ` · mode=${m.modeAtTurn}` : ''}): ${body}${priorQ}`;
            })
            .join('\n\n')
        : 'No prior messages in this conversation.';

    const modeInstructions: Record<TutorTeachingMode, string> = {
      explain: `MODE: EXPLAIN A CONCEPT
- Deliver a structured postgraduate ESENeph consultant-level explanation covering: (1) Pathophysiology & Mechanisms, (2) Differential Diagnosis, (3) Investigation Interpretation, (4) Clinical Decision-Making & Guideline/Trial Principles, and (5) High-Yield ESENeph Examination Pitfalls.
- Include an original educational clinical example in clinicalExampleOrQuestion.
- Only populate learningFeedback if the learner explicitly answered a prior question; otherwise leave learningFeedback fields empty and set demonstratedUnderstanding="not_applicable".`,

      socratic: `MODE: SOCRATIC TEACHING
- Ask ONE focused, progressive clinical reasoning question at a time in socraticOrFollowUpQuestion.
- If the learner is answering a prior question (${learnerIsAnsweringPriorQuestion ? 'YES — evaluate their response!' : 'NO — initiate Socratic dialogue with concise framing and ONE clear opening question'}):
  * Populate learningFeedback (understoodCorrectly, missingConcepts, incorrectReasoning, conciseTeachingExplanation, followUpQuestion) WITHOUT any numerical scores.
  * Set demonstratedUnderstanding to "strong", "partial", or "struggling".
  * CRITICAL ADAPTIVE RULE: If the learner struggles or gives an incomplete/incorrect answer, explain the underlying physiological and clinical concept clearly BEFORE introducing the next single question. Never fire repeated questions without substantive teaching feedback.`,

      exam_prep: `MODE: EXAM PREPARATION
- Present an ORIGINAL ESENeph-style clinical reasoning scenario (either a 5-option Best-of-Five A–E vignette or structured consultant viva stem) in clinicalExampleOrQuestion / socraticOrFollowUpQuestion—NEVER reproduce copyrighted commercial question-bank items.
- If the learner is submitting an answer/rationale to a prior question (${learnerIsAnsweringPriorQuestion ? 'YES — dissect their answer!' : 'NO — present a fresh original ESENeph-style question and wait for their answer without revealing the key yet!'}):
  * Populate learningFeedback (understoodCorrectly, missingConcepts, incorrectReasoning, conciseTeachingExplanation, followUpQuestion) explaining why the correct clinical choice holds and why tempting distractors fail, WITHOUT numerical scores.
  * Set demonstratedUnderstanding to "strong", "partial", or "struggling".`,

      weakness_revision: `MODE: WEAKNESS-BASED REVISION
- Anchor your teaching directly on the learner's ACTUAL recorded performance data below.
- Do NOT invent prior mock exam scores, weak topics, or study history. If hasSufficientLearnerData is false, explicitly state that personalisation is currently limited due to sparse recorded activity and teach high-yield aspects of ${resolvedTopic}.
- Combine targeted concept clarification of common pitfalls in the learner's weak area with ONE focused check question in socraticOrFollowUpQuestion.
- If the learner is answering a prior check question, populate learningFeedback without numerical scores.`,
    };

    const difficultyInstructions: Record<TutorDifficulty, string> = {
      Intermediate:
        'DIFFICULTY: INTERMEDIATE — Emphasize core physiological mechanisms, classic diagnostic criteria, first-line KDIGO/European management steps, and clear step-by-step clinical reasoning.',
      Advanced:
        'DIFFICULTY: ADVANCED — Teach at ESENeph specialty trainee standard: integrate competing differentials, nuanced lab/biopsy interpretation, head-to-head trial comparisons, and second-line/refractory management.',
      Expert:
        'DIFFICULTY: EXPERT — Teach at senior registrar / consultant standard: probe grey-zone clinical dilemmas, conflicting international guidelines (KDIGO vs ERA/ERBP/UKKA/KDOQI/ISPD), complex comorbidities, and subtle diagnostic traps.',
    };

    const safePerfSummary = sanitizeClinicalInputForAi(
      learnerPerformanceSummary ||
        'DATA ADEQUACY: LIMITED (No learner performance summary supplied).'
    ).slice(0, 2200);

    const ai = getGeminiClient();
    const { result: parsed } = await callGeminiWithRetry(
      async () => {
        const response = await ai.models.generateContent({
          model: GEMINI_CASE_MODEL,
          contents: `Provide personalised postgraduate ESENeph nephrology tutoring for the learner turn below.

ACTIVE TOPIC: ${resolvedTopic}
${modeInstructions[resolvedMode]}
${difficultyInstructions[resolvedDifficulty]}

ACTUAL LEARNER PERFORMANCE DATA (strictly factual; NEVER invent history beyond these exact records; hasSufficientData=${String(Boolean(hasSufficientLearnerData))}):
${safePerfSummary}

VERIFIED EVIDENCE LIBRARY SOURCES (prioritise KDIGO, ERA/ERBP, UKKA, KDOQI, ISPD, and peer-reviewed clinical trials; cite ONLY source IDs listed here):
${hasMatchedEvidence ? [...evidenceContextLines, ...passageContextLines].join('\n\n') : 'NONE_RETRIEVED_FOR_QUERY — No direct verified record matched in the local Evidence Library for this exact query. Disclose this limitation in evidenceLimitations[] and do NOT invent guideline years, DOIs, PMIDs, or trial statistics.'}

RECENT CONVERSATION HISTORY:
${historyTranscript}

CURRENT LEARNER MESSAGE:
"${cleanLearnerMessage}"

MANDATORY CLINICAL & EVIDENCE RULES:
1. Teach at advanced postgraduate nephrology level using original educational examples only (never copy commercial question banks).
2. Cite source names and publication years ONLY when verified in VERIFIED EVIDENCE LIBRARY SOURCES above, and return only exact matching id values in citedSourceIds[]. Never fabricate citations, guideline grades, or trial hazard ratios.
3. Distinguish established guideline/trial evidence from uncertain or evolving clinical areas in evidenceCertaintyNote.
4. Never assign arbitrary numerical scores or percentages to the learner's response.
5. Keep socraticOrFollowUpQuestion to at most ONE clear question, and provide 3 concise suggestedFollowUps[] written from the learner's perspective.`,
          config: {
            systemInstruction:
              'You are the AI Personal Nephrology Tutor for ESENeph specialty examination preparation. You deliver rigorous, supportive consultant-level nephrology teaching grounded strictly in verified KDIGO, ERA/ERBP, UKKA, KDOQI, ISPD guidelines, peer-reviewed clinical trials, and the learner’s actual recorded study data. Never fabricate citations or learner history.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                mainExplanation: { type: Type.STRING },
                clinicalExampleOrQuestion: { type: Type.STRING },
                includeLearningFeedback: { type: Type.BOOLEAN },
                learningFeedback: {
                  type: Type.OBJECT,
                  properties: {
                    understoodCorrectly: { type: Type.ARRAY, items: { type: Type.STRING } },
                    missingConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
                    incorrectReasoning: { type: Type.ARRAY, items: { type: Type.STRING } },
                    conciseTeachingExplanation: { type: Type.STRING },
                    followUpQuestion: { type: Type.STRING },
                  },
                  required: [
                    'understoodCorrectly',
                    'missingConcepts',
                    'incorrectReasoning',
                    'conciseTeachingExplanation',
                    'followUpQuestion',
                  ],
                },
                socraticOrFollowUpQuestion: { type: Type.STRING },
                demonstratedUnderstanding: { type: Type.STRING },
                suggestedFollowUps: { type: Type.ARRAY, items: { type: Type.STRING } },
                flashcardCandidate: {
                  type: Type.OBJECT,
                  properties: {
                    front: { type: Type.STRING },
                    conciseAnswer: { type: Type.STRING },
                    detailedExplanation: { type: Type.STRING },
                    guidelineAnchor: { type: Type.STRING },
                  },
                  required: [
                    'front',
                    'conciseAnswer',
                    'detailedExplanation',
                    'guidelineAnchor',
                  ],
                },
                citedSourceIds: { type: Type.ARRAY, items: { type: Type.STRING } },
                evidenceCertaintyNote: { type: Type.STRING },
                evidenceLimitations: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: [
                'mainExplanation',
                'clinicalExampleOrQuestion',
                'includeLearningFeedback',
                'learningFeedback',
                'socraticOrFollowUpQuestion',
                'demonstratedUnderstanding',
                'suggestedFollowUps',
                'flashcardCandidate',
                'citedSourceIds',
                'evidenceCertaintyNote',
                'evidenceLimitations',
              ],
            },
          },
        });

        const cleaned = (response.text ?? '')
          .trim()
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();

        let obj: {
          mainExplanation?: string;
          clinicalExampleOrQuestion?: string;
          includeLearningFeedback?: boolean;
          learningFeedback?: {
            understoodCorrectly?: string[];
            missingConcepts?: string[];
            incorrectReasoning?: string[];
            conciseTeachingExplanation?: string;
            followUpQuestion?: string;
          };
          socraticOrFollowUpQuestion?: string;
          demonstratedUnderstanding?: string;
          suggestedFollowUps?: string[];
          flashcardCandidate?: {
            front?: string;
            conciseAnswer?: string;
            detailedExplanation?: string;
            guidelineAnchor?: string;
          };
          citedSourceIds?: string[];
          evidenceCertaintyNote?: string;
          evidenceLimitations?: string[];
        };

        try {
          obj = JSON.parse(cleaned || '{}');
        } catch {
          const err = new Error('Transient malformed JSON from Gemini Personal Tutor') as Error & {
            status?: number;
          };
          err.status = 503;
          throw err;
        }

        if (
          typeof obj.mainExplanation !== 'string' ||
          obj.mainExplanation.trim().length < 15
        ) {
          const err = new Error('Transient empty explanation from Gemini Personal Tutor') as Error & {
            status?: number;
          };
          err.status = 503;
          throw err;
        }

        return obj;
      },
      { maxAttempts: 3, baseDelayMs: 900, maxDelayMs: 10000 }
    );

    // Filter citedSourceIds strictly against retrieved verified evidence records (anti-hallucination gate)
    const verifiedCitations: TutorCitedEvidence[] = (parsed.citedSourceIds || [])
      .map((id) => evidenceById.get(String(id).trim()))
      .filter((ev): ev is EvidenceSourceRecord => Boolean(ev))
      .slice(0, 6)
      .map((ev) => ({
        id: ev.id,
        title: ev.title,
        sourceType: ev.sourceType,
        publisher: ev.publisher,
        year: ev.year,
        publicationStatus: ev.publicationStatus,
        medicalVerificationStatus: ev.medicalVerificationStatus,
        doiOrPmid: ev.doiOrPmid,
        url: ev.url,
        excerpt: ev.excerpt,
      }));

    const rawUnderstanding = String(parsed.demonstratedUnderstanding || '').toLowerCase();
    const demonstratedUnderstanding: TutorDemonstratedUnderstanding =
      rawUnderstanding === 'strong' ||
      rawUnderstanding === 'partial' ||
      rawUnderstanding === 'struggling'
        ? rawUnderstanding
        : 'not_applicable';

    const fbRaw = parsed.learningFeedback;
    const hasFeedbackContent =
      Boolean(parsed.includeLearningFeedback) &&
      fbRaw &&
      ((Array.isArray(fbRaw.understoodCorrectly) && fbRaw.understoodCorrectly.length > 0) ||
        (Array.isArray(fbRaw.missingConcepts) && fbRaw.missingConcepts.length > 0) ||
        (Array.isArray(fbRaw.incorrectReasoning) && fbRaw.incorrectReasoning.length > 0) ||
        Boolean(fbRaw.conciseTeachingExplanation?.trim()));

    const learningFeedback = hasFeedbackContent
      ? {
          understoodCorrectly: (fbRaw?.understoodCorrectly || [])
            .map((s) => String(s).trim())
            .filter(Boolean)
            .slice(0, 5),
          missingConcepts: (fbRaw?.missingConcepts || [])
            .map((s) => String(s).trim())
            .filter(Boolean)
            .slice(0, 5),
          incorrectReasoning: (fbRaw?.incorrectReasoning || [])
            .map((s) => String(s).trim())
            .filter(Boolean)
            .slice(0, 5),
          conciseTeachingExplanation: String(fbRaw?.conciseTeachingExplanation || '')
            .trim()
            .slice(0, 1400),
          followUpQuestion: String(
            fbRaw?.followUpQuestion || parsed.socraticOrFollowUpQuestion || ''
          )
            .trim()
            .slice(0, 600),
        }
      : null;

    const fcRaw = parsed.flashcardCandidate;
    const defaultAnchor =
      verifiedCitations[0]
        ? `${verifiedCitations[0].title} (${verifiedCitations[0].year})`
        : `${resolvedTopic} — AI Personal Tutor Learning Point`;
    const flashcardCandidate =
      fcRaw &&
      typeof fcRaw.front === 'string' &&
      fcRaw.front.trim().length >= 8 &&
      typeof fcRaw.conciseAnswer === 'string' &&
      fcRaw.conciseAnswer.trim().length >= 4
        ? {
            front: fcRaw.front.trim().slice(0, 450),
            conciseAnswer: fcRaw.conciseAnswer.trim().slice(0, 700),
            detailedExplanation: String(
              fcRaw.detailedExplanation || parsed.mainExplanation || ''
            )
              .trim()
              .slice(0, 2200),
            guidelineAnchor: String(fcRaw.guidelineAnchor || defaultAnchor)
              .trim()
              .slice(0, 260),
          }
        : null;

    const evidenceLimitations = Array.isArray(parsed.evidenceLimitations)
      ? parsed.evidenceLimitations.map((s) => String(s).trim()).filter(Boolean).slice(0, 4)
      : [];
    if (!hasMatchedEvidence && evidenceLimitations.length === 0) {
      evidenceLimitations.push(
        `No indexed guideline or clinical trial entry in the local Evidence Library directly matched "${resolvedTopic}" for this specific query; verify detailed recommendations against primary society publications.`
      );
    }

    res.json({
      mainExplanation: String(parsed.mainExplanation || '').trim(),
      clinicalExampleOrQuestion: String(parsed.clinicalExampleOrQuestion || '').trim(),
      learningFeedback,
      socraticOrFollowUpQuestion: String(
        learningFeedback?.followUpQuestion || parsed.socraticOrFollowUpQuestion || ''
      )
        .trim()
        .slice(0, 700) || null,
      demonstratedUnderstanding,
      suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps)
        ? parsed.suggestedFollowUps
            .map((s) => String(s).trim())
            .filter(Boolean)
            .slice(0, 4)
        : [],
      flashcardCandidate,
      citedEvidence: verifiedCitations,
      evidenceCertaintyNote: String(parsed.evidenceCertaintyNote || '').trim(),
      evidenceLimitations,
      model: GEMINI_CASE_MODEL,
      generatedAtIso: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Gemini /api/tutor/chat error:', error);
    if (handleAuthOrRateLimitResponse(error, res)) return;
    const formatted = formatGeminiUserError(error, 'tutor');
    res.status(formatted.httpStatus).json({
      error: formatted.userMessage,
      code: formatted.rawCode,
      retryable: formatted.retryable,
      retryAfterSec: formatted.retryAfterSec,
    });
  } finally {
    releaseRateLimit?.();
  }
});

// Phase 1 safety gate: legacy nephrology background evidence surveillance is disabled.
void PORT;
void loadSurveillanceState;
void rescheduleBackgroundEvidenceMonitor;

export function stopCardiologyBackgroundJobs(): void {
  if (backgroundEvidenceTimer) {
    clearInterval(backgroundEvidenceTimer);
    backgroundEvidenceTimer = null;
  }
}

export { app as cardiologyApiApp };

