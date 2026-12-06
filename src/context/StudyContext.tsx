import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { INITIAL_QUESTIONS } from '../data/questions';
import { PATHOLOGY_QUESTIONS } from '../data/pathologyQuestions';
import { INITIAL_GUIDELINES, EVIDENCE_LAST_REVIEWED } from '../data/guidelines';
import { INITIAL_TRIALS } from '../data/trials';
import { INITIAL_FLASHCARDS } from '../data/revision';
import { INITIAL_CLINICAL_CASES } from '../data/cases';
import { ESENEPH_CURRICULUM } from '../data/curriculum';
import {
  aggregateCaseRubric,
  EMPTY_RUBRIC,
  findWeakestRubricDomain,
} from '../utils/caseExaminer';
import {
  buildCuratedSmartFlashcard,
  buildFlashcardFromGuidelinePoint,
  buildFlashcardFromQuestion,
  computeObjectiveKey,
  createDefaultSrsState,
  evaluateFlashcardGuidelineStatus,
  findDuplicateFlashcard,
  getLocalDateKey,
  getLocalYesterdayKey,
  sanitizeCardId,
  scheduleFlashcardFSRS,
  STAGE1_VERIFIED_QUESTION_IDS,
} from '../utils/spacedRepetition';
import {
  DraftDurabilityVerificationError,
  DraftSchemaValidationError,
  DraftSizeLimitError,
  DuplicateDraftIdError,
  persistNewAiQuestionDraftToFirestore,
} from '../utils/aiDraftFirestorePersistence';
import {
  isLearnerVisibleQuestionItem,
  mergeAndDeduplicateQuestionIndex,
  mergeAndDeduplicateQuestions,
} from '../utils/questionBankMerge';
import {
  buildQuestionBankSummaryFromItems,
  classifyFirestoreReadError,
  fetchFirestoreQuestionsByIdsDirect,
  hydrateFirestoreQuestionBankPaginated,
  invalidateFirestoreQuestionCache,
  queryQuestionsInMemoryPaginated,
  type FirestoreQuestionBankErrorKind,
} from '../utils/firestoreQuestionBank';
import { resolveQBankSourceMode, type QBankSourceMode } from '../utils/qbankCutoverConfig';
import {
  commitSpecialistQuestionDecisionToFirestore,
  ConcurrentQuestionEditError,
  SpecialistApprovalRuleError,
  SpecialistDurabilityVerificationError,
  type SpecialistCommitResult,
  type SpecialistReviewDecision,
} from '../utils/specialistApprovalPersistence';
import {
  buildDailyRevisionSchedule,
  computeExamReadinessReport,
  computeIntelligentWeaknessReport,
  type ExamReadinessReport,
  type IntelligentWeaknessReport,
} from '../utils/adaptiveLearningEngine';
import {
  hasUnresolvedEvidenceFlag,
  isQuestionRejected,
  type ActiveModule,
  type AdminNotification,
  type ApprovalHistoryEntry,
  type CaseAttempt,
  type CaseEvidenceCitation,
  type CaseRubricBreakdown,
  type CaseStage,
  type CaseStageTurn,
  type ClinicalCase,
  type ClinicalTrial,
  type DailyStudyTask,
  type ESENephTopic,
  type EvidenceCheckLog,
  type EvidenceMedicalVerificationStatus,
  type EvidenceSourceRecord,
  type ExamSession,
  type FlashcardRecallRating,
  type FlashcardReviewLog,
  type GuidelineFullTextStatus,
  type GuidelineItem,
  type GuidelineVersionHistoryEntry,
  type LabValue,
  type LightweightQuestionIndexItem,
  type OptionalModuleConfig,
  type PaginatedQuestionsResponse,
  type PersonalRevisionPlan,
  type QualityCheckResult,
  type Question,
  type QuestionAttempt,
  type QuestionBankSummaryResponse,
  type QuestionGenerationMetadata,
  type QuestionImpactReview,
  type QuestionVerificationStatus,
  type SmartFlashcard,
  type UploadedEvidenceDoc,
} from '../types/nephrology';

export interface AdminRecord {
  uid: string;
  email: string;
  grantedAtMs: number;
}

export interface QBankLaunchFilter {
  topic?: ESENephTopic | 'ALL';
  status?: 'all' | 'unanswered' | 'incorrect' | 'bookmarked';
  questionIds?: string[];
}

interface StudyContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
  adminRecords: AdminRecord[];
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  activeModule: ActiveModule;
  setActiveModule: (mod: ActiveModule) => void;
  optionalModules: OptionalModuleConfig[];
  isModuleEnabled: (mod: ActiveModule) => boolean;
  qbankLaunchFilter: QBankLaunchFilter | null;
  launchQBankWithFilter: (filter: QBankLaunchFilter) => void;
  clearQBankLaunchFilter: () => void;
  caseLaunchId: string | null;
  launchCaseById: (caseId: string) => void;
  clearCaseLaunchId: () => void;

  questions: Question[];
  allQuestionsForAdmin: Question[];
  questionBankSummary: QuestionBankSummaryResponse | null;
  questionIndex: LightweightQuestionIndexItem[];
  allQuestionIndexForAdmin: LightweightQuestionIndexItem[];
  publishedQuestionCount: number;
  analyticsQuestionPool: Question[];
  fullBankLoadedForAdmin: boolean;
  loadingFullBank: boolean;
  qbankSourceMode: QBankSourceMode;
  questionBankLoading: boolean;
  questionBankError: string | null;
  questionBankErrorKind: FirestoreQuestionBankErrorKind | null;
  retryQuestionBankLoad: () => Promise<void>;
  fetchQuestionPage: (params?: {
    page?: number;
    pageSize?: number;
    topic?: string;
    expansionBucket?: string;
    subtopic?: string;
    difficulty?: string;
    search?: string;
    ids?: string[];
    excludeIds?: string[];
    randomOrder?: boolean;
    randomSeed?: string;
    includeDrafts?: boolean;
    governanceFilter?:
      | 'ALL'
      | 'PENDING_VERIFICATION'
      | 'APPROVED'
      | 'UNRESOLVED_EVIDENCE'
      | 'REJECTED';
  }) => Promise<PaginatedQuestionsResponse>;
  fetchQuestionsByIds: (
    ids: string[],
    options?: { includeDrafts?: boolean }
  ) => Promise<Question[]>;
  ensureFullQuestionBankLoaded: (options?: { includeDrafts?: boolean }) => Promise<void>;
  refreshQuestionBankSummary: (options?: { forceRefresh?: boolean }) => Promise<void>;
  firestoreQuestionIds: string[];
  clinicalCases: ClinicalCase[];
  allClinicalCasesForAdmin: ClinicalCase[];
  caseAttempts: Record<string, CaseAttempt>;
  firestoreSyncReady: boolean;
  firestoreSyncError: string | null;
  guidelines: GuidelineItem[];
  trials: ClinicalTrial[];
  uploadedDocuments: UploadedEvidenceDoc[];
  attempts: Record<string, QuestionAttempt>;
  examSessions: ExamSession[];
  flashcardMastery: Record<string, 'learning' | 'reviewing' | 'mastered'>;
  smartFlashcards: SmartFlashcard[];
  flashcardReviewLogs: FlashcardReviewLog[];
  revisionPlan: PersonalRevisionPlan;
  studyStreak: number;

  recordAnswer: (
    question: Question,
    selectedIndex: number,
    timeSpentSec: number,
    options?: { allowScoreUpdate?: boolean }
  ) => Promise<void>;
  recordExamAttempts: (
    entries: { question: Question; selectedIndex: number; timeSpentSec: number }[]
  ) => Promise<void>;
  toggleBookmark: (question: Question) => Promise<void>;
  saveExamSession: (session: Omit<ExamSession, 'id' | 'userId' | 'createdAtMs'>) => Promise<ExamSession>;
  setFlashcardState: (cardId: string, mastery: 'learning' | 'reviewing' | 'mastered') => Promise<void>;
  seedStage1VerifiedFlashcards: () => Promise<{ created: number; skippedDuplicates: number }>;
  createFlashcardFromQuestion: (
    question: Question,
    sourceType: 'qbank' | 'mock_exam'
  ) => Promise<{ card: SmartFlashcard; duplicate: boolean }>;
  createFlashcardsFromQuestions: (
    questionsList: Question[],
    sourceType: 'qbank' | 'mock_exam'
  ) => Promise<{ created: number; skippedDuplicates: number }>;
  createFlashcardFromGuidelinePoint: (
    guideline: GuidelineItem,
    rec: { recommendation: string; grade: string; sectionRef?: string },
    topic: ESENephTopic
  ) => Promise<{ card: SmartFlashcard; duplicate: boolean }>;
  createCustomFlashcard: (input: {
    topic: ESENephTopic;
    subtopic: string;
    difficulty: Question['difficulty'];
    front: string;
    conciseAnswer: string;
    detailedExplanation: string;
    guidelineAnchor: string;
  }) => Promise<{ card: SmartFlashcard; duplicate: boolean }>;
  generateAiFlashcardsFromFeedback: (params: {
    topic: ESENephTopic;
    subtopic?: string;
    difficulty?: Question['difficulty'];
    sourceType: 'case_discussion' | 'guideline';
    sourceId?: string;
    sourceTitle?: string;
    clinicalFeedback: string;
    guidelineAnchor?: string;
    maxCards?: number;
  }) => Promise<{ created: SmartFlashcard[]; skippedDuplicates: number }>;
  reviewSmartFlashcard: (cardId: string, rating: FlashcardRecallRating) => Promise<void>;
  toggleSmartFlashcardBookmark: (cardId: string) => Promise<void>;
  updateSmartFlashcardNotes: (cardId: string, notes: string) => Promise<void>;
  verifyAiDraftFlashcard: (
    cardId: string,
    edits?: { front?: string; conciseAnswer?: string; detailedExplanation?: string }
  ) => Promise<void>;
  verifyFlashcardGuidelineUpdate: (
    cardId: string,
    action: 'keep_confirmed' | 'adopt_updated',
    updatedGuideline?: GuidelineItem
  ) => Promise<void>;
  deleteSmartFlashcard: (cardId: string) => Promise<void>;
  saveRevisionPlan: (
    updates: Partial<Omit<PersonalRevisionPlan, 'id' | 'userId' | 'updatedAtMs'>>
  ) => Promise<void>;
  toggleRevisionTaskDone: (dateKey: string, taskKey: string) => Promise<void>;
  saveCaseAttempt: (
    attempt: Omit<CaseAttempt, 'userId' | 'createdAtMs' | 'updatedAtMs'>
  ) => Promise<CaseAttempt>;
  resetCaseAttempt: (caseId: string) => Promise<void>;

  saveCustomQuestion: (question: Question) => Promise<void>;
  commitSpecialistQuestionReview: (params: {
    question: Question;
    decision: SpecialistReviewDecision;
    notes?: string;
    expectedUpdatedAtMs?: number | null;
    expectedApprovalHistoryLength?: number;
  }) => Promise<SpecialistCommitResult>;
  persistNewAiQuestionDraft: (question: Question) => Promise<Question>;
  seedBaselineQuestionsToFirestore: () => Promise<{ seeded: number; skipped: number }>;
  deleteCustomQuestion: (questionId: string) => Promise<void>;
  saveCustomClinicalCase: (clinicalCase: ClinicalCase) => Promise<void>;
  deleteCustomClinicalCase: (caseId: string) => Promise<void>;
  addAdminReviewer: (uid: string, email: string) => Promise<void>;
  removeAdminReviewer: (uid: string) => Promise<void>;
  saveCustomGuideline: (guideline: GuidelineItem) => Promise<void>;
  saveCustomTrial: (trial: ClinicalTrial) => Promise<void>;
  saveUploadedDocument: (docItem: Omit<UploadedEvidenceDoc, 'uploadedBy' | 'createdAtMs'>) => Promise<void>;
  deleteUploadedDocument: (docId: string) => Promise<void>;

  refreshServerQuestions: () => Promise<void>;
  refreshEvidenceDiscoveries: () => Promise<void>;
  syncEvidenceCheckToFirestore: (payload: {
    log: EvidenceCheckLog;
    impactReviews: QuestionImpactReview[];
    notifications: AdminNotification[];
    newGuidelines?: GuidelineItem[];
    newTrials?: ClinicalTrial[];
  }) => Promise<void>;
  approveDetectedGuideline: (guideline: GuidelineItem, notes?: string) => Promise<void>;
  approveDetectedTrial: (trial: ClinicalTrial) => Promise<void>;
  applyApprovedQuestionImpact: (
    review: QuestionImpactReview,
    proposed: QuestionImpactReview['proposedExplanation'],
    notes?: string
  ) => Promise<void>;
  dismissQuestionImpactInFirestore: (review: QuestionImpactReview, notes?: string) => Promise<void>;
  markAdminNotificationReadInFirestore: (notif: AdminNotification) => Promise<void>;

  intelligentWeaknessReport: IntelligentWeaknessReport;
  examReadinessReport: ExamReadinessReport;
  personalStudySchedule: {
    todayKey: string;
    daysUntilExam: number | null;
    tasks: DailyStudyTask[];
    weeklyPreview: { dayLabel: string; focus: string; targetMinutes: number }[];
  };
  dashboardStats: {
    totalCompleted: number;
    totalCorrect: number;
    overallPercentage: number;
    answeredThisWeek: number;
    studyStreak: number;
    bookmarkedCount: number;
    topicStats: {
      topic: ESENephTopic;
      attempted: number;
      correct: number;
      accuracy: number;
      avgTimeSec: number;
    }[];
    weakestTopics: {
      topic: ESENephTopic;
      attempted: number;
      accuracy: number;
    }[];
    recommendedTopics: {
      topic: ESENephTopic;
      reason: string;
      priority: 'High' | 'Medium';
    }[];
    repeatedlyMissedIds: string[];
    caseStats: {
      startedCount: number;
      completedCount: number;
      averageScore: number;
      rubricAverages: CaseRubricBreakdown;
      weakestRubricDomain: {
        key: keyof Omit<CaseRubricBreakdown, 'weightedTotal'>;
        label: string;
        score: number;
      } | null;
      incompleteCases: CaseAttempt[];
      recentAttempts: CaseAttempt[];
    };
  };
}

const StudyContext = createContext<StudyContextValue | null>(null);

const LS_ATTEMPTS = 'nm_guest_attempts_v1';
const LS_EXAMS = 'nm_guest_exams_v1';
const LS_FLASHCARDS = 'nm_guest_flashcards_v1';
const LS_SMART_FLASHCARDS = 'nm_guest_smart_flashcards_v1';
const LS_FLASHCARD_REVIEWS = 'nm_guest_flashcard_reviews_v1';
const LS_REVISION_PLAN = 'nm_guest_revision_plan_v1';
const LS_STREAK = 'nm_guest_streak_v1';
const LS_CASE_ATTEMPTS = 'nm_guest_case_attempts_v1';

function defaultRevisionPlan(userId: string = 'guest'): PersonalRevisionPlan {
  return {
    id: 'active',
    userId,
    targetExamDate: '',
    dailyStudyMinutes: 45,
    dailyFlashcardGoal: 15,
    dailyQuestionGoal: 10,
    preferredTopics: ['Chronic kidney disease', 'AKI and acute kidney disease', 'Kidney transplantation'],
    intensity: 'Balanced',
    completedTaskKeysByDate: {},
    updatedAtMs: Date.now(),
  };
}

function stripUndefined<T>(val: T): T {
  if (Array.isArray(val)) {
    return val.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (val && typeof val === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return val;
}

function getTodayKey(): string {
  return getLocalDateKey();
}

function getYesterdayKey(): string {
  return getLocalYesterdayKey();
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || `id_${Date.now()}`;
}

function indexItemToStubQuestion(item: LightweightQuestionIndexItem): Question {
  return {
    id: item.id,
    topic: item.topic,
    subtopic: item.subtopic,
    difficulty: item.difficulty,
    stem: '',
    options: ['', '', '', '', ''],
    correctIndex: 0,
    lastReviewedDate: item.updatedAtIso ? item.updatedAtIso.slice(0, 10) : undefined,
    verificationStatus: item.verificationStatus,
    published: item.published,
    reviewedBy: item.reviewedBy,
    isAiGenerated: item.isAiGenerated,
    ...(item.isRejected ? { reviewNotes: '[REJECTED]' } : {}),
    explanation: {
      correctRationale: '',
      optionBreakdowns: ['', '', '', '', ''],
      pathophysiology: '',
      clinicalReasoning: '',
      kdigoRecommendation: '',
      europeanAndAmericanGuidelines: '',
      supportingTrials: '',
      examPearls: [],
      takeHomeMessage: '',
      references: [],
    },
  };
}

function parseFirestoreQuestionDoc(id: string, data: Record<string, unknown>): Question {
  const exp = (data.explanation || {}) as Partial<Question['explanation']>;
  const labs = Array.isArray(data.labs) ? (data.labs as LabValue[]) : undefined;
  return {
    id,
    topic: data.topic as ESENephTopic,
    subtopic: typeof data.subtopic === 'string' ? data.subtopic : undefined,
    difficulty: data.difficulty as Question['difficulty'],
    stem: String(data.stem || ''),
    ...(labs && labs.length > 0 ? { labs } : {}),
    options: (data.options as [string, string, string, string, string]) || ['', '', '', '', ''],
    correctIndex: Number(data.correctIndex || 0) as 0 | 1 | 2 | 3 | 4,
    guidelineReferences: Array.isArray(data.guidelineReferences)
      ? data.guidelineReferences.map(String)
      : undefined,
    clinicalTrialReferences: Array.isArray(data.clinicalTrialReferences)
      ? data.clinicalTrialReferences.map(String)
      : undefined,
    lastReviewedDate: typeof data.lastReviewedDate === 'string' ? data.lastReviewedDate : undefined,
    verificationStatus:
      typeof data.verificationStatus === 'string'
        ? (data.verificationStatus as QuestionVerificationStatus)
        : 'Needs Expert Review',
    published: typeof data.published === 'boolean' ? data.published : true,
    reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
    reviewNotes: typeof data.reviewNotes === 'string' ? data.reviewNotes : undefined,
    isAiGenerated: typeof data.isAiGenerated === 'boolean' ? data.isAiGenerated : undefined,
    evidenceVersion: typeof data.evidenceVersion === 'string' ? data.evidenceVersion : undefined,
    generationMetadata:
      data.generationMetadata && typeof data.generationMetadata === 'object'
        ? (data.generationMetadata as QuestionGenerationMetadata)
        : undefined,
    evidenceProvenance: Array.isArray(data.evidenceProvenance)
      ? (data.evidenceProvenance as EvidenceSourceRecord[])
      : undefined,
    qualityReport:
      data.qualityReport && typeof data.qualityReport === 'object'
        ? (data.qualityReport as QualityCheckResult)
        : undefined,
    approvalHistory: Array.isArray(data.approvalHistory)
      ? (data.approvalHistory as ApprovalHistoryEntry[])
      : undefined,
    isCustom: true,
    explanation: {
      correctRationale: String(exp.correctRationale || ''),
      optionBreakdowns: (exp.optionBreakdowns as [string, string, string, string, string]) || [
        '',
        '',
        '',
        '',
        '',
      ],
      pathophysiology: String(exp.pathophysiology || ''),
      clinicalReasoning: String(exp.clinicalReasoning || ''),
      kdigoRecommendation: String(exp.kdigoRecommendation || ''),
      europeanAndAmericanGuidelines: String(exp.europeanAndAmericanGuidelines || ''),
      supportingTrials: String(exp.supportingTrials || ''),
      examPearls: Array.isArray(exp.examPearls) ? exp.examPearls : [],
      takeHomeMessage: String(exp.takeHomeMessage || ''),
      references: Array.isArray(exp.references) ? exp.references : [],
    },
  };
}

function readGuestAttempts(): Record<string, QuestionAttempt> {
  try {
    const saved = localStorage.getItem(LS_ATTEMPTS);
    return saved ? (JSON.parse(saved) as Record<string, QuestionAttempt>) : {};
  } catch {
    return {};
  }
}

function readGuestExams(): ExamSession[] {
  try {
    const saved = localStorage.getItem(LS_EXAMS);
    return saved ? (JSON.parse(saved) as ExamSession[]) : [];
  } catch {
    return [];
  }
}

function readGuestFlashcards(): Record<string, 'learning' | 'reviewing' | 'mastered'> {
  try {
    const saved = localStorage.getItem(LS_FLASHCARDS);
    return saved
      ? (JSON.parse(saved) as Record<string, 'learning' | 'reviewing' | 'mastered'>)
      : {};
  } catch {
    return {};
  }
}

function readGuestSmartFlashcards(): Record<string, SmartFlashcard> {
  try {
    const saved = localStorage.getItem(LS_SMART_FLASHCARDS);
    return saved ? (JSON.parse(saved) as Record<string, SmartFlashcard>) : {};
  } catch {
    return {};
  }
}

function readGuestFlashcardReviews(): FlashcardReviewLog[] {
  try {
    const saved = localStorage.getItem(LS_FLASHCARD_REVIEWS);
    return saved ? (JSON.parse(saved) as FlashcardReviewLog[]) : [];
  } catch {
    return [];
  }
}

function readGuestRevisionPlan(): PersonalRevisionPlan {
  try {
    const saved = localStorage.getItem(LS_REVISION_PLAN);
    if (saved) {
      return { ...defaultRevisionPlan('guest'), ...(JSON.parse(saved) as Partial<PersonalRevisionPlan>) };
    }
    return defaultRevisionPlan('guest');
  } catch {
    return defaultRevisionPlan('guest');
  }
}

function readGuestCaseAttempts(): Record<string, CaseAttempt> {
  try {
    const saved = localStorage.getItem(LS_CASE_ATTEMPTS);
    return saved ? (JSON.parse(saved) as Record<string, CaseAttempt>) : {};
  } catch {
    return {};
  }
}

function readGuestStreakState(): { streak: number; lastDate: string } {
  try {
    const saved = localStorage.getItem(LS_STREAK);
    if (saved) {
      const parsed = JSON.parse(saved) as { streak: number; lastDate: string };
      if (parsed.lastDate === getTodayKey() || parsed.lastDate === getYesterdayKey()) {
        return { streak: parsed.streak, lastDate: parsed.lastDate };
      }
      return { streak: 0, lastDate: parsed.lastDate || '' };
    }
    return { streak: 0, lastDate: '' };
  } catch {
    return { streak: 0, lastDate: '' };
  }
}

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminRecords, setAdminRecords] = useState<AdminRecord[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState<ActiveModule>('dashboard');
  const optionalModules = useMemo<OptionalModuleConfig[]>(
    () => [
      {
        id: 'renal-pathology',
        label: 'Renal Pathology Masterclass',
        enabled: true,
      },
    ],
    []
  );
  const isModuleEnabled = useCallback(
    (mod: ActiveModule) => {
      const opt = optionalModules.find((m) => m.id === mod);
      return opt ? opt.enabled : true;
    },
    [optionalModules]
  );
  const [qbankLaunchFilter, setQbankLaunchFilter] = useState<QBankLaunchFilter | null>(null);
  const [caseLaunchId, setCaseLaunchId] = useState<string | null>(null);

  const [customQuestions, setCustomQuestions] = useState<Record<string, Question>>({});
  const customQuestionsRef = useRef<Record<string, Question>>(customQuestions);
  useEffect(() => {
    customQuestionsRef.current = customQuestions;
  }, [customQuestions]);

  const [serverBankQuestions, setServerBankQuestions] = useState<Record<string, Question>>({});
  const serverBankQuestionsRef = useRef<Record<string, Question>>(serverBankQuestions);
  useEffect(() => {
    serverBankQuestionsRef.current = serverBankQuestions;
  }, [serverBankQuestions]);

  const qbankSourceMode = useMemo<QBankSourceMode>(() => resolveQBankSourceMode(), []);
  const firestoreAuthoritative = qbankSourceMode === 'firestore';

  const [questionBankSummary, setQuestionBankSummary] =
    useState<QuestionBankSummaryResponse | null>(null);
  const [questionBankLoading, setQuestionBankLoading] = useState(false);
  const [questionBankError, setQuestionBankError] = useState<string | null>(null);
  const [questionBankErrorKind, setQuestionBankErrorKind] =
    useState<FirestoreQuestionBankErrorKind | null>(null);
  const [deletedQuestionIds, setDeletedQuestionIds] = useState<Set<string>>(() => new Set());
  const deletedQuestionIdsRef = useRef<Set<string>>(deletedQuestionIds);
  useEffect(() => {
    deletedQuestionIdsRef.current = deletedQuestionIds;
  }, [deletedQuestionIds]);

  const [fullBankLoadedForAdmin, setFullBankLoadedForAdmin] = useState(false);
  const [loadingFullBank, setLoadingFullBank] = useState(false);
  const inFlightByIdsRef = useRef<Map<string, Promise<Question[]>>>(new Map());
  const inFlightSummaryRef = useRef<Promise<void> | null>(null);
  const fullBankLoadPromiseRef = useRef<Promise<void> | null>(null);

  const [customClinicalCases, setCustomClinicalCases] = useState<Record<string, ClinicalCase>>({});
  const [firestoreSyncReady, setFirestoreSyncReady] = useState(false);
  const [firestoreSyncError, setFirestoreSyncError] = useState<string | null>(null);
  const [customGuidelines, setCustomGuidelines] = useState<Record<string, GuidelineItem>>({});
  const [customTrials, setCustomTrials] = useState<Record<string, ClinicalTrial>>({});
  const [serverDetectedGuidelines, setServerDetectedGuidelines] = useState<Record<string, GuidelineItem>>({});
  const [serverDetectedTrials, setServerDetectedTrials] = useState<Record<string, ClinicalTrial>>({});
  const [uploadedDocuments, setUploadedDocuments] = useState<UploadedEvidenceDoc[]>([]);

  const isBootstrappedAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
  );

  // Prevents authenticated Firestore state from leaking into guest localStorage during logout transitions
  const storageScopeRef = useRef<'guest' | string>('guest');
  const ensuredProfileUidsRef = useRef<Set<string>>(new Set());
  const profileInitPromisesRef = useRef<Map<string, Promise<void>>>(new Map());
  const caseWriteChainsRef = useRef<Map<string, Promise<void>>>(new Map());

  const [attempts, setAttempts] = useState<Record<string, QuestionAttempt>>(() =>
    readGuestAttempts()
  );
  const attemptsRef = useRef<Record<string, QuestionAttempt>>(attempts);
  useEffect(() => {
    attemptsRef.current = attempts;
  }, [attempts]);

  const [examSessions, setExamSessions] = useState<ExamSession[]>(() => readGuestExams());

  const [flashcardMastery, setFlashcardMastery] = useState<
    Record<string, 'learning' | 'reviewing' | 'mastered'>
  >(() => readGuestFlashcards());

  const [storedSmartFlashcards, setStoredSmartFlashcards] = useState<
    Record<string, SmartFlashcard>
  >(() => readGuestSmartFlashcards());
  const storedSmartFlashcardsRef = useRef<Record<string, SmartFlashcard>>(storedSmartFlashcards);
  useEffect(() => {
    storedSmartFlashcardsRef.current = storedSmartFlashcards;
  }, [storedSmartFlashcards]);

  const [flashcardReviewLogs, setFlashcardReviewLogs] = useState<FlashcardReviewLog[]>(() =>
    readGuestFlashcardReviews()
  );

  const [revisionPlan, setRevisionPlan] = useState<PersonalRevisionPlan>(() =>
    readGuestRevisionPlan()
  );
  const revisionPlanRef = useRef<PersonalRevisionPlan>(revisionPlan);
  useEffect(() => {
    revisionPlanRef.current = revisionPlan;
  }, [revisionPlan]);

  const [caseAttempts, setCaseAttempts] = useState<Record<string, CaseAttempt>>(() =>
    readGuestCaseAttempts()
  );
  const caseAttemptsRef = useRef<Record<string, CaseAttempt>>(caseAttempts);
  useEffect(() => {
    caseAttemptsRef.current = caseAttempts;
  }, [caseAttempts]);

  const [studyStreak, setStudyStreak] = useState<number>(() => readGuestStreakState().streak);
  const [lastActiveDate, setLastActiveDate] = useState<string>(
    () => readGuestStreakState().lastDate
  );

  const refreshEvidenceDiscoveries = useCallback(async () => {
    try {
      const resp = await fetch('/api/evidence/public-discoveries');
      if (!resp.ok) return;
      const data = (await resp.json()) as {
        detectedGuidelines?: GuidelineItem[];
        detectedTrials?: ClinicalTrial[];
      };
      if (Array.isArray(data.detectedGuidelines)) {
        const gMap: Record<string, GuidelineItem> = {};
        for (const g of data.detectedGuidelines) {
          if (g && g.id) gMap[g.id] = g;
        }
        setServerDetectedGuidelines(gMap);
      }
      if (Array.isArray(data.detectedTrials)) {
        const tMap: Record<string, ClinicalTrial> = {};
        for (const t of data.detectedTrials) {
          if (t && t.id) tMap[t.id] = t;
        }
        setServerDetectedTrials(tMap);
      }
    } catch {
      // Non-fatal if background endpoint is starting up
    }
  }, []);

  const syncSummaryEntryWithQuestion = useCallback(
    (savedQuestion: Question) => {
      setQuestionBankSummary((prev) => {
        const baseQuestions = Object.values({
          ...customQuestionsRef.current,
          [savedQuestion.id]: savedQuestion,
        });
        if (!prev) {
          return buildQuestionBankSummaryFromItems(baseQuestions);
        }
        const byId = new Map<string, Question | LightweightQuestionIndexItem>();
        for (const item of prev.index) {
          byId.set(item.id, item);
        }
        for (const [id, q] of Object.entries(customQuestionsRef.current)) {
          byId.set(id, q);
        }
        byId.set(savedQuestion.id, savedQuestion);
        return buildQuestionBankSummaryFromItems(Array.from(byId.values()));
      });
    },
    []
  );

  const removeQuestionFromSummary = useCallback((questionId: string) => {
    setQuestionBankSummary((prev) => {
      if (!prev) return prev;
      const remaining = prev.index.filter((item) => item.id !== questionId);
      return buildQuestionBankSummaryFromItems(remaining);
    });
  }, []);

  const refreshQuestionBankSummary = useCallback(
    async (options?: { forceRefresh?: boolean }) => {
      if (!firestoreAuthoritative) {
        try {
          const resp = await fetch('/api/qbank/summary');
          if (!resp.ok) return;
          const data = (await resp.json()) as QuestionBankSummaryResponse;
          if (data && Array.isArray(data.index)) {
            setQuestionBankSummary(data);
            setQuestionBankError(null);
            setQuestionBankErrorKind(null);
          }
        } catch {
          // Non-fatal in explicit legacy rollback mode
        }
        return;
      }

      if (!user || !user.emailVerified) {
        setQuestionBankErrorKind('auth_required');
        setQuestionBankError(
          'Sign in with a verified Google account to access the 1,000+ Cloud Firestore ESENeph question bank.'
        );
        return;
      }

      if (inFlightSummaryRef.current && !options?.forceRefresh) {
        await inFlightSummaryRef.current;
        return;
      }

      const run = (async () => {
        setQuestionBankLoading(true);
        setQuestionBankError(null);
        setQuestionBankErrorKind(null);
        try {
          const isPrimaryAdmin =
            user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
          const hydrated = await hydrateFirestoreQuestionBankPaginated({
            uid: user.uid,
            emailVerified: Boolean(user.emailVerified),
            includeUnpublishedForBootstrappedAdmin: isPrimaryAdmin,
            pageSize: 250,
            maxPages: 12,
            forceRefresh: Boolean(options?.forceRefresh),
          });
          setQuestionBankSummary(hydrated.summary);
          if (Object.keys(hydrated.docsById).length > 0) {
            setCustomQuestions((prev) => {
              const next = { ...prev, ...hydrated.docsById };
              customQuestionsRef.current = next;
              return next;
            });
            if (isPrimaryAdmin && hydrated.summary.totalStored >= 900) {
              fullBankIncludesDraftsRef.current = true;
              setFullBankLoadedForAdmin(true);
            }
          }
        } catch (err) {
          const classified = classifyFirestoreReadError(err);
          setQuestionBankError(classified.message);
          setQuestionBankErrorKind(classified.kind);
          setFirestoreSyncError(classified.message);
        } finally {
          setQuestionBankLoading(false);
          inFlightSummaryRef.current = null;
        }
      })();

      inFlightSummaryRef.current = run;
      await run;
    },
    [firestoreAuthoritative, user]
  );

  // Lightweight index-only startup; never downloads all full question documents on boot
  const refreshServerQuestions = useCallback(async () => {
    await refreshQuestionBankSummary({ forceRefresh: true });
  }, [refreshQuestionBankSummary]);

  const pathologyQuestionsById = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of PATHOLOGY_QUESTIONS) map.set(q.id, q);
    return map;
  }, []);

  const staticQuestionsById = useMemo(() => {
    const map = new Map<string, Question>();
    for (const q of INITIAL_QUESTIONS) map.set(q.id, q);
    for (const q of PATHOLOGY_QUESTIONS) map.set(q.id, q);
    return map;
  }, []);

  const resolveCachedQuestion = useCallback(
    (id: string): Question | undefined => {
      if (deletedQuestionIdsRef.current.has(id)) return undefined;
      if (customQuestionsRef.current[id]) return customQuestionsRef.current[id];
      if (firestoreAuthoritative) {
        // Authoritative Firestore mode: never fall back to outdated static INITIAL_QUESTIONS or server disk JSON.
        // Only the separate 15-item Renal Pathology bank may resolve directly unless overridden/deleted in Firestore.
        return pathologyQuestionsById.get(id);
      }
      return serverBankQuestionsRef.current[id] || staticQuestionsById.get(id);
    },
    [firestoreAuthoritative, pathologyQuestionsById, staticQuestionsById]
  );

  const fetchQuestionsByIds = useCallback(
    async (ids: string[], options?: { includeDrafts?: boolean }): Promise<Question[]> => {
      const canonicalIds = Array.from(
        new Set(ids.map((raw) => raw.replace(/__rep\d+$/, '')).filter(Boolean))
      );
      if (canonicalIds.length === 0) return [];

      const includeDrafts = Boolean(options?.includeDrafts && isAdmin && user);

      if (firestoreAuthoritative) {
        if (!user || !user.emailVerified) {
          // Separate 15 renal pathology questions remain accessible even before sign-in
          return canonicalIds
            .map((id) => pathologyQuestionsById.get(id))
            .filter((q): q is Question => Boolean(q))
            .filter(
              (q) =>
                includeDrafts ||
                isLearnerVisibleQuestionItem({
                  published: q.published,
                  isRejected: isQuestionRejected(q),
                  isAiGenerated: q.isAiGenerated,
                  verificationStatus: q.verificationStatus,
                })
            );
        }

        const missingIds = canonicalIds.filter(
          (id) => !deletedQuestionIdsRef.current.has(id) && !customQuestionsRef.current[id]
        );

        if (missingIds.length > 0) {
          const requestKey = `fs:${includeDrafts ? 'admin' : 'learner'}:${[...missingIds].sort().join(',')}`;
          let inFlight = inFlightByIdsRef.current.get(requestKey);
          if (!inFlight) {
            inFlight = (async () => {
              try {
                const res = await fetchFirestoreQuestionsByIdsDirect({
                  ids: missingIds,
                  uid: user.uid,
                  emailVerified: Boolean(user.emailVerified),
                  includeDrafts,
                  chunkSize: 15,
                });
                if (Object.keys(res.questionsById).length > 0) {
                  setCustomQuestions((prev) => {
                    const next = { ...prev, ...res.questionsById };
                    customQuestionsRef.current = next;
                    return next;
                  });
                }
                setQuestionBankError(null);
                setQuestionBankErrorKind(null);
                return Object.values(res.questionsById);
              } catch (err) {
                const classified = classifyFirestoreReadError(err);
                setQuestionBankError(classified.message);
                setQuestionBankErrorKind(classified.kind);
                setFirestoreSyncError(classified.message);
                throw classified;
              }
            })().finally(() => {
              inFlightByIdsRef.current.delete(requestKey);
            });
            inFlightByIdsRef.current.set(requestKey, inFlight);
          }
          try {
            await inFlight;
          } catch {
            // Never silently fall back to outdated static INITIAL_QUESTIONS or disk JSON
          }
        }

        const resolved: Question[] = [];
        for (const id of canonicalIds) {
          const q = resolveCachedQuestion(id);
          if (!q) continue;
          if (
            !includeDrafts &&
            !isLearnerVisibleQuestionItem({
              published: q.published,
              isRejected: isQuestionRejected(q),
              isAiGenerated: q.isAiGenerated,
              verificationStatus: q.verificationStatus,
            })
          ) {
            continue;
          }
          resolved.push(q);
        }
        return resolved;
      }

      // Explicit legacy rollback path (VITE_QBANK_SOURCE_MODE=legacy)
      const missingIds = canonicalIds.filter((id) => {
        if (customQuestionsRef.current[id]) return false;
        const cached = resolveCachedQuestion(id);
        if (!cached) return true;
        if (includeDrafts) return false;
        return !isLearnerVisibleQuestionItem({
          published: cached.published,
          isRejected: isQuestionRejected(cached),
          isAiGenerated: cached.isAiGenerated,
          verificationStatus: cached.verificationStatus,
        });
      });

      if (missingIds.length > 0) {
        const requestKey = `${includeDrafts ? 'admin' : 'learner'}:${[...missingIds].sort().join(',')}`;
        let inFlight = inFlightByIdsRef.current.get(requestKey);
        if (!inFlight) {
          inFlight = (async () => {
            const headers: Record<string, string> = { 'Content-Type': 'application/json' };
            if (includeDrafts && user && isAdmin) {
              headers.Authorization = `Bearer ${await user.getIdToken()}`;
            }
            const loaded: Question[] = [];
            for (let i = 0; i < missingIds.length; i += 250) {
              const chunk = missingIds.slice(i, i + 250);
              const resp = await fetch('/api/qbank/questions/by-ids', {
                method: 'POST',
                headers,
                body: JSON.stringify({ ids: chunk, includeDrafts }),
              });
              if (resp.ok) {
                const payload = (await resp.json()) as { questions?: Question[] };
                if (Array.isArray(payload.questions)) {
                  loaded.push(...payload.questions);
                }
              }
            }
            if (loaded.length > 0) {
              setServerBankQuestions((prev) => {
                const next = { ...prev };
                for (const q of loaded) {
                  if (q && q.id) next[q.id] = q;
                }
                serverBankQuestionsRef.current = next;
                return next;
              });
            }

            if (user && user.emailVerified) {
              const foundSet = new Set(loaded.map((q) => q.id));
              const unresolved = missingIds.filter(
                (id) => !foundSet.has(id) && !resolveCachedQuestion(id)
              );
              if (unresolved.length > 0 && unresolved.length <= 25) {
                const fsUpdates: Record<string, Question> = {};
                await Promise.all(
                  unresolved.map(async (id) => {
                    try {
                      const snap = await getDoc(doc(db, 'questions', sanitizeId(id)));
                      if (snap.exists()) {
                        const parsed = parseFirestoreQuestionDoc(
                          snap.id,
                          snap.data() as Record<string, unknown>
                        );
                        if (
                          includeDrafts ||
                          isLearnerVisibleQuestionItem({
                            published: parsed.published,
                            isRejected: isQuestionRejected(parsed),
                            isAiGenerated: parsed.isAiGenerated,
                            verificationStatus: parsed.verificationStatus,
                          })
                        ) {
                          fsUpdates[snap.id] = parsed;
                        }
                      }
                    } catch {
                      // Silently skip unauthorized or absent Firestore records
                    }
                  })
                );
                if (Object.keys(fsUpdates).length > 0) {
                  setCustomQuestions((prev) => {
                    const next = { ...prev, ...fsUpdates };
                    customQuestionsRef.current = next;
                    return next;
                  });
                }
              }
            }
            return loaded;
          })().finally(() => {
            inFlightByIdsRef.current.delete(requestKey);
          });
          inFlightByIdsRef.current.set(requestKey, inFlight);
        }
        try {
          await inFlight;
        } catch {
          // Graceful fallback in legacy mode
        }
      }

      const resolved: Question[] = [];
      for (const id of canonicalIds) {
        const q = resolveCachedQuestion(id);
        if (!q) continue;
        if (
          !includeDrafts &&
          !isLearnerVisibleQuestionItem({
            published: q.published,
            isRejected: isQuestionRejected(q),
            isAiGenerated: q.isAiGenerated,
            verificationStatus: q.verificationStatus,
          })
        ) {
          continue;
        }
        resolved.push(q);
      }
      return resolved;
    },
    [firestoreAuthoritative, isAdmin, pathologyQuestionsById, resolveCachedQuestion, user]
  );

  const refreshFirestoreQuestionsBounded = useCallback(
    async (maxDocs = 150) => {
      if (!user || !user.emailVerified) return;
      const isPrimaryAdmin =
        isAdmin ||
        user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
      try {
        const qRef = isPrimaryAdmin
          ? query(collection(db, 'questions'), limit(maxDocs))
          : query(collection(db, 'questions'), where('published', '==', true), limit(maxDocs));
        const snapshot = await getDocs(qRef);
        const map: Record<string, Question> = {};
        snapshot.forEach((d) => {
          map[d.id] = parseFirestoreQuestionDoc(d.id, d.data() as Record<string, unknown>);
        });
        setCustomQuestions((prev) => {
          const next = { ...prev, ...map };
          customQuestionsRef.current = next;
          return next;
        });
      } catch (error) {
        const classified = classifyFirestoreReadError(error);
        setQuestionBankError(classified.message);
        setQuestionBankErrorKind(classified.kind);
        setFirestoreSyncError(classified.message);
      }
    },
    [isAdmin, user]
  );

  const fullBankIncludesDraftsRef = useRef(false);

  const ensureFullQuestionBankLoaded = useCallback(
    async (options?: { includeDrafts?: boolean }) => {
      const wantDrafts = Boolean(options?.includeDrafts && isAdmin && user);
      if (fullBankLoadedForAdmin && (!wantDrafts || fullBankIncludesDraftsRef.current)) return;
      if (fullBankLoadPromiseRef.current) {
        await fullBankLoadPromiseRef.current;
        if (!wantDrafts || fullBankIncludesDraftsRef.current) return;
      }

      const runPromise = (async () => {
        setLoadingFullBank(true);
        setQuestionBankError(null);
        setQuestionBankErrorKind(null);
        try {
          if (firestoreAuthoritative) {
            if (!user || !user.emailVerified) {
              setQuestionBankErrorKind('auth_required');
              setQuestionBankError(
                'Sign in with a verified Google account to load the Cloud Firestore question bank.'
              );
              return;
            }
            const isBootstrapped =
              user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
            const hydrated = await hydrateFirestoreQuestionBankPaginated({
              uid: user.uid,
              emailVerified: Boolean(user.emailVerified),
              includeUnpublishedForBootstrappedAdmin: Boolean(wantDrafts && isBootstrapped),
              pageSize: 250,
              maxPages: 12,
              requireFullDocs: true,
            });
            if (Object.keys(hydrated.docsById).length > 0) {
              setCustomQuestions((prev) => {
                const next = { ...prev, ...hydrated.docsById };
                customQuestionsRef.current = next;
                return next;
              });
            }
            setQuestionBankSummary(hydrated.summary);
            if (wantDrafts) fullBankIncludesDraftsRef.current = true;
            setFullBankLoadedForAdmin(true);
            return;
          }

          // Explicit legacy rollback loader
          const pageSize = 100;
          const headers: Record<string, string> = {};
          if (wantDrafts && user && isAdmin) {
            headers.Authorization = `Bearer ${await user.getIdToken()}`;
          }
          const qsFirst = `page=1&pageSize=${pageSize}${wantDrafts ? '&includeDrafts=true' : ''}`;
          const firstResp = await fetch(`/api/qbank/questions?${qsFirst}`, { headers });
          if (firstResp.ok) {
            const firstData = (await firstResp.json()) as PaginatedQuestionsResponse;
            const collected: Record<string, Question> = {};
            for (const q of firstData.questions || []) {
              if (q && q.id) collected[q.id] = q;
            }
            const totalPages = Math.max(1, Number(firstData.totalPages) || 1);
            for (let page = 2; page <= totalPages; page += 4) {
              const batchPages = [page, page + 1, page + 2, page + 3].filter((p) => p <= totalPages);
              const results = await Promise.all(
                batchPages.map(async (p) => {
                  try {
                    const qsPage = `page=${p}&pageSize=${pageSize}${wantDrafts ? '&includeDrafts=true' : ''}`;
                    const r = await fetch(`/api/qbank/questions?${qsPage}`, { headers });
                    if (!r.ok) return [] as Question[];
                    const d = (await r.json()) as PaginatedQuestionsResponse;
                    return Array.isArray(d.questions) ? d.questions : ([] as Question[]);
                  } catch {
                    return [] as Question[];
                  }
                })
              );
              for (const items of results) {
                for (const q of items) {
                  if (q && q.id) collected[q.id] = q;
                }
              }
            }
            if (Object.keys(collected).length > 0) {
              setServerBankQuestions((prev) => {
                const next = { ...prev, ...collected };
                serverBankQuestionsRef.current = next;
                return next;
              });
            }
          }
          if (wantDrafts) {
            await refreshFirestoreQuestionsBounded(250);
            fullBankIncludesDraftsRef.current = true;
          }
          setFullBankLoadedForAdmin(true);
        } catch (err) {
          const classified = classifyFirestoreReadError(err);
          setQuestionBankError(classified.message);
          setQuestionBankErrorKind(classified.kind);
          setFirestoreSyncError(classified.message);
        } finally {
          setLoadingFullBank(false);
          fullBankLoadPromiseRef.current = null;
        }
      })();

      fullBankLoadPromiseRef.current = runPromise;
      await runPromise;
    },
    [
      firestoreAuthoritative,
      fullBankLoadedForAdmin,
      isAdmin,
      refreshFirestoreQuestionsBounded,
      user,
    ]
  );

  const fetchQuestionPage = useCallback(
    async (params?: {
      page?: number;
      pageSize?: number;
      topic?: string;
      expansionBucket?: string;
      subtopic?: string;
      difficulty?: string;
      search?: string;
      ids?: string[];
      excludeIds?: string[];
      randomOrder?: boolean;
      randomSeed?: string;
      includeDrafts?: boolean;
      governanceFilter?:
        | 'ALL'
        | 'PENDING_VERIFICATION'
        | 'APPROVED'
        | 'UNRESOLVED_EVIDENCE'
        | 'REJECTED';
    }): Promise<PaginatedQuestionsResponse> => {
      const needsAdminDraftAuth =
        Boolean(params?.includeDrafts) ||
        Boolean(
          params?.governanceFilter &&
            params.governanceFilter !== 'ALL' &&
            params.governanceFilter !== 'APPROVED'
        );

      if (needsAdminDraftAuth && (!user || !isAdmin)) {
        throw new Error('Administrator authorization required to access draft questions.');
      }

      if (firestoreAuthoritative) {
        if (!user || !user.emailVerified) {
          throw new Error(
            'Sign in with a verified Google account to search the Cloud Firestore question bank.'
          );
        }
        // Hydrate Firestore docs into memory on-demand (session-cached; zero disk JSON dependency)
        const minExpectedDocs = needsAdminDraftAuth ? 900 : 800;
        if (Object.keys(customQuestionsRef.current).length < minExpectedDocs) {
          await ensureFullQuestionBankLoaded({ includeDrafts: needsAdminDraftAuth });
        }
        const pool = mergeAndDeduplicateQuestions({
          initialQuestions: INITIAL_QUESTIONS,
          pathologyQuestions: PATHOLOGY_QUESTIONS,
          serverBankQuestions: {},
          customQuestions: customQuestionsRef.current,
          firestoreAuthoritative: true,
          deletedQuestionIds: deletedQuestionIdsRef.current,
        });
        return queryQuestionsInMemoryPaginated({
          questions: pool,
          page: params?.page,
          pageSize: params?.pageSize,
          topic: params?.topic,
          expansionBucket: params?.expansionBucket,
          subtopic: params?.subtopic,
          difficulty: params?.difficulty,
          search: params?.search,
          ids: params?.ids,
          excludeIds: params?.excludeIds,
          randomOrder: params?.randomOrder,
          randomSeed: params?.randomSeed,
          allowDraftsForAdmin: needsAdminDraftAuth,
          governanceFilter: params?.governanceFilter,
        });
      }

      const qs = new URLSearchParams();
      if (params?.page) qs.set('page', String(params.page));
      if (params?.pageSize) qs.set('pageSize', String(params.pageSize));
      if (params?.topic && params.topic !== 'ALL') qs.set('topic', params.topic);
      if (params?.expansionBucket && params.expansionBucket !== 'ALL') {
        qs.set('expansionBucket', params.expansionBucket);
      }
      if (params?.subtopic && params.subtopic !== 'ALL') qs.set('subtopic', params.subtopic);
      if (params?.difficulty && params.difficulty !== 'ALL') {
        qs.set('difficulty', params.difficulty);
      }
      if (params?.search?.trim()) qs.set('search', params.search.trim());
      if (params?.ids && params.ids.length > 0) qs.set('ids', params.ids.join(','));
      if (params?.excludeIds && params.excludeIds.length > 0) {
        qs.set('excludeIds', params.excludeIds.join(','));
      }
      if (params?.randomOrder) qs.set('randomOrder', 'true');
      if (params?.randomSeed) qs.set('randomSeed', params.randomSeed);
      if (params?.includeDrafts) qs.set('includeDrafts', 'true');
      if (params?.governanceFilter) qs.set('governanceFilter', params.governanceFilter);

      const headers: Record<string, string> = {};
      if (needsAdminDraftAuth && user) {
        headers.Authorization = `Bearer ${await user.getIdToken()}`;
      }

      const resp = await fetch(`/api/qbank/questions?${qs.toString()}`, { headers });
      const data = (await resp.json()) as PaginatedQuestionsResponse & { error?: string };
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to load question page.');
      }

      const fetched = Array.isArray(data.questions) ? data.questions : [];
      if (fetched.length > 0) {
        setServerBankQuestions((prev) => {
          const next = { ...prev };
          for (const q of fetched) {
            if (q && q.id) next[q.id] = q;
          }
          serverBankQuestionsRef.current = next;
          return next;
        });
      }
      return data;
    },
    [ensureFullQuestionBankLoaded, firestoreAuthoritative, isAdmin, user]
  );

  const retryQuestionBankLoad = useCallback(async () => {
    invalidateFirestoreQuestionCache(user?.uid);
    fullBankIncludesDraftsRef.current = false;
    setFullBankLoadedForAdmin(false);
    await refreshQuestionBankSummary({ forceRefresh: true });
  }, [refreshQuestionBankSummary, user?.uid]);

  useEffect(() => {
    void refreshEvidenceDiscoveries();
    if (!firestoreAuthoritative) {
      void refreshQuestionBankSummary();
    }
  }, [firestoreAuthoritative, refreshEvidenceDiscoveries, refreshQuestionBankSummary]);

  // Trigger session-cached lightweight Firestore index hydration when a verified user signs in
  // (never downloads full bank for unauthenticated guests, and uses session cache on tab reload).
  useEffect(() => {
    if (!firestoreAuthoritative || !authReady) return;
    if (user && user.emailVerified) {
      void refreshQuestionBankSummary();
    }
  }, [authReady, firestoreAuthoritative, refreshQuestionBankSummary, user]);

  const ensureUserProfile = useCallback(async (firebaseUser: User) => {
    if (!firebaseUser.emailVerified) return;
    if (ensuredProfileUidsRef.current.has(firebaseUser.uid)) return;

    const existingPromise = profileInitPromisesRef.current.get(firebaseUser.uid);
    if (existingPromise) {
      await existingPromise;
      return;
    }

    const initPromise = (async () => {
      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const snap = await getDoc(userRef);
        if (!snap.exists()) {
          await setDoc(userRef, {
            uid: firebaseUser.uid,
            displayName: (firebaseUser.displayName || 'Nephrology Trainee').slice(0, 120),
            studyStreak: 0,
            lastActiveDate: '',
            totalAttempted: 0,
            totalCorrect: 0,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } else {
          const data = snap.data();
          if (typeof data.studyStreak === 'number') {
            setStudyStreak(data.studyStreak);
          }
          if (typeof data.lastActiveDate === 'string') {
            setLastActiveDate(data.lastActiveDate);
          }
        }
        ensuredProfileUidsRef.current.add(firebaseUser.uid);
      } finally {
        profileInitPromisesRef.current.delete(firebaseUser.uid);
      }
    })();

    profileInitPromisesRef.current.set(firebaseUser.uid, initPromise);
    await initPromise;
  }, []);

  // 1. Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthError(null);

      if (firebaseUser && firebaseUser.emailVerified) {
        storageScopeRef.current = firebaseUser.uid;
        // Check admin status
        let adminFlag =
          firebaseUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
        if (!adminFlag) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
            adminFlag = adminSnap.exists();
          } catch {
            adminFlag = false;
          }
        }
        setIsAdmin(adminFlag);

        // Ensure user profile exists in Firestore before any subcollection write or read
        try {
          await ensureUserProfile(firebaseUser);
        } catch (err) {
          setFirestoreSyncError(err instanceof Error ? err.message : String(err));
          handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
        }
      } else {
        // Restore guest workspace cleanly on sign-out so signed-in records never leak into local guest storage
        storageScopeRef.current = 'guest';
        invalidateFirestoreQuestionCache();
        fullBankIncludesDraftsRef.current = false;
        setFullBankLoadedForAdmin(false);
        setIsAdmin(false);
        setCustomQuestions({});
        customQuestionsRef.current = {};
        if (firestoreAuthoritative) {
          setQuestionBankSummary(null);
          setQuestionBankError(null);
          setQuestionBankErrorKind(null);
        }
        setDeletedQuestionIds(new Set());
        deletedQuestionIdsRef.current = new Set();
        setCustomClinicalCases({});
        setCustomGuidelines({});
        setCustomTrials({});
        setUploadedDocuments([]);
        setAdminRecords([]);
        setFirestoreSyncReady(false);
        setFirestoreSyncError(null);

        const guestAtt = readGuestAttempts();
        attemptsRef.current = guestAtt;
        setAttempts(guestAtt);
        setExamSessions(readGuestExams());
        setFlashcardMastery(readGuestFlashcards());
        const guestSmart = readGuestSmartFlashcards();
        storedSmartFlashcardsRef.current = guestSmart;
        setStoredSmartFlashcards(guestSmart);
        setFlashcardReviewLogs(readGuestFlashcardReviews());
        const guestPlan = readGuestRevisionPlan();
        revisionPlanRef.current = guestPlan;
        setRevisionPlan(guestPlan);
        const guestCases = readGuestCaseAttempts();
        caseAttemptsRef.current = guestCases;
        setCaseAttempts(guestCases);
        const guestStreak = readGuestStreakState();
        setStudyStreak(guestStreak.streak);
        setLastActiveDate(guestStreak.lastDate);
      }

      setAuthReady(true);
    });

    return () => unsub();
  }, [ensureUserProfile]);

  // 2. Real-time Firestore listeners (ONLY when authReady && user is authenticated & verified)
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      return;
    }

    const uid = user.uid;

    const attemptsPath = `users/${uid}/attempts`;
    const unsubAttempts = onSnapshot(
      query(collection(db, attemptsPath), where('userId', '==', uid)),
      (snapshot) => {
        const next: Record<string, QuestionAttempt> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          const updatedAtMs =
            data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now();
          next[d.id] = {
            userId: String(data.userId),
            questionId: String(data.questionId),
            topic: data.topic as ESENephTopic,
            selectedIndex: Number(data.selectedIndex),
            isCorrect: Boolean(data.isCorrect),
            attemptCount: Number(data.attemptCount),
            incorrectCount: Number(data.incorrectCount),
            timeSpentSec: Number(data.timeSpentSec),
            bookmarked: Boolean(data.bookmarked),
            updatedAtMs,
          };
        });
        setAttempts(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, attemptsPath)
    );

    const examsPath = `users/${uid}/examSessions`;
    const unsubExams = onSnapshot(
      query(collection(db, examsPath), where('userId', '==', uid)),
      (snapshot) => {
        const list: ExamSession[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          const createdAtMs =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          const cleanAnswers = (data.answers as Record<string, number>) || {};
          list.push({
            id: d.id,
            userId: String(data.userId),
            title: String(data.title),
            mode: data.mode as ExamSession['mode'],
            score: Number(data.score),
            totalQuestions: Number(data.totalQuestions),
            percentage: Number(data.percentage),
            durationSec: Number(data.durationSec),
            weakTopics: Array.isArray(data.weakTopics) ? (data.weakTopics as string[]) : [],
            answers: cleanAnswers,
            questionIds: Array.isArray(data.questionIds)
              ? (data.questionIds as string[])
              : Object.keys(cleanAnswers),
            flaggedIds: Array.isArray(data.flaggedIds) ? (data.flaggedIds as string[]) : [],
            topicStats: (data.topicStats as Record<string, { correct: number; total: number }>) || {},
            difficultyStats:
              (data.difficultyStats as Record<string, { correct: number; total: number }>) ||
              undefined,
            createdAtMs,
          });
        });
        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setExamSessions(list);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, examsPath)
    );

    const flashcardsPath = `users/${uid}/flashcardProgress`;
    const unsubFlashcards = onSnapshot(
      query(collection(db, flashcardsPath), where('userId', '==', uid)),
      (snapshot) => {
        const next: Record<string, 'learning' | 'reviewing' | 'mastered'> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          next[d.id] = data.mastery as 'learning' | 'reviewing' | 'mastered';
        });
        setFlashcardMastery(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, flashcardsPath)
    );

    const smartFlashcardsPath = `users/${uid}/flashcards`;
    const unsubSmartFlashcards = onSnapshot(
      query(collection(db, smartFlashcardsPath), where('userId', '==', uid)),
      (snapshot) => {
        const next: Record<string, SmartFlashcard> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          const createdAtMs =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          const updatedAtMs =
            data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now();
          next[d.id] = {
            id: String(data.id || d.id),
            userId: String(data.userId),
            topic: data.topic as ESENephTopic,
            subtopic: String(data.subtopic || data.topic),
            difficulty: data.difficulty as Question['difficulty'],
            front: String(data.front || ''),
            conciseAnswer: String(data.conciseAnswer || ''),
            detailedExplanation: String(data.detailedExplanation || ''),
            guidelineAnchor: String(data.guidelineAnchor || ''),
            guidelineId: typeof data.guidelineId === 'string' ? data.guidelineId : undefined,
            evidenceVersion: typeof data.evidenceVersion === 'string' ? data.evidenceVersion : undefined,
            evidenceCitations: Array.isArray(data.evidenceCitations)
              ? data.evidenceCitations.map(String)
              : [],
            sourceType: (data.sourceType as SmartFlashcard['sourceType']) || 'curated',
            sourceId: typeof data.sourceId === 'string' ? data.sourceId : undefined,
            sourceTitle: typeof data.sourceTitle === 'string' ? data.sourceTitle : undefined,
            objectiveKey: String(data.objectiveKey || d.id),
            verificationStatus: (data.verificationStatus as QuestionVerificationStatus) || 'Verified & Approved',
            isAiGenerated: Boolean(data.isAiGenerated),
            reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
            bookmarked: Boolean(data.bookmarked),
            personalNotes: String(data.personalNotes || ''),
            srs:
              data.srs && typeof data.srs === 'object'
                ? (data.srs as SmartFlashcard['srs'])
                : createDefaultSrsState(createdAtMs),
            guidelineFlag:
              data.guidelineFlag && typeof data.guidelineFlag === 'object'
                ? (data.guidelineFlag as SmartFlashcard['guidelineFlag'])
                : null,
            createdAtMs,
            updatedAtMs,
          };
        });
        storedSmartFlashcardsRef.current = next;
        setStoredSmartFlashcards(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, smartFlashcardsPath)
    );

    const flashcardReviewsPath = `users/${uid}/flashcardReviews`;
    const unsubFlashcardReviews = onSnapshot(
      query(collection(db, flashcardReviewsPath), where('userId', '==', uid)),
      (snapshot) => {
        const list: FlashcardReviewLog[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          list.push({
            id: String(data.id || d.id),
            userId: String(data.userId),
            cardId: String(data.cardId),
            topic: data.topic as ESENephTopic,
            rating: data.rating as FlashcardRecallRating,
            localDateKey: String(data.localDateKey || ''),
            reviewedAtMs: Number(data.reviewedAtMs || Date.now()),
            previousState: data.previousState as FlashcardReviewLog['previousState'],
            nextState: data.nextState as FlashcardReviewLog['nextState'],
            scheduledDays: Number(data.scheduledDays || 0),
          });
        });
        list.sort((a, b) => b.reviewedAtMs - a.reviewedAtMs);
        setFlashcardReviewLogs(list);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, flashcardReviewsPath)
    );

    const revisionPlansPath = `users/${uid}/revisionPlans`;
    const unsubRevisionPlans = onSnapshot(
      query(collection(db, revisionPlansPath), where('userId', '==', uid)),
      (snapshot) => {
        if (snapshot.empty) {
          const def = defaultRevisionPlan(uid);
          revisionPlanRef.current = def;
          setRevisionPlan(def);
          return;
        }
        const docSnap = snapshot.docs[0];
        const data = docSnap.data();
        const updatedAtMs =
          data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now();
        const parsedPlan: PersonalRevisionPlan = {
          id: String(data.id || docSnap.id),
          userId: String(data.userId),
          targetExamDate: String(data.targetExamDate || ''),
          dailyStudyMinutes: Number(data.dailyStudyMinutes || 45),
          dailyFlashcardGoal: Number(data.dailyFlashcardGoal || 15),
          dailyQuestionGoal: Number(data.dailyQuestionGoal || 10),
          preferredTopics: Array.isArray(data.preferredTopics)
            ? (data.preferredTopics as ESENephTopic[])
            : [],
          intensity: (data.intensity as PersonalRevisionPlan['intensity']) || 'Balanced',
          completedTaskKeysByDate:
            data.completedTaskKeysByDate && typeof data.completedTaskKeysByDate === 'object'
              ? (data.completedTaskKeysByDate as Record<string, string[]>)
              : {},
          updatedAtMs,
        };
        revisionPlanRef.current = parsedPlan;
        setRevisionPlan(parsedPlan);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, revisionPlansPath)
    );

    const isPrimaryAdmin = Boolean(
      user.emailVerified && user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
    );

    let unsubAdmins: (() => void) | null = null;
    if (isPrimaryAdmin) {
      unsubAdmins = onSnapshot(
        collection(db, 'admins'),
        (snapshot) => {
          const list: AdminRecord[] = [];
          snapshot.forEach((d) => {
            const data = d.data();
            list.push({
              uid: String(data.uid || d.id),
              email: String(data.email || ''),
              grantedAtMs:
                data.grantedAt instanceof Timestamp ? data.grantedAt.toMillis() : Date.now(),
            });
          });
          setAdminRecords(list);
        },
        (error) => handleFirestoreError(error, OperationType.LIST, 'admins')
      );
    } else {
      setAdminRecords([]);
    }

    // Do NOT attach an unbounded onSnapshot listener to collection('questions');
    // Firestore connection readiness reflects verified session + user/evidence sync,
    // while question documents load on demand via /api/qbank/summary, paginated queries, or bounded getDocs.
    setFirestoreSyncReady(true);
    setFirestoreSyncError(null);

    const unsubGuidelines = onSnapshot(
      query(collection(db, 'guidelines'), where('published', '==', true)),
      (snapshot) => {
        const map: Record<string, GuidelineItem> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          const baseline = INITIAL_GUIDELINES.find((g) => g.id === d.id);
          const parsedRecs = Array.isArray(data.keyRecommendations) && data.keyRecommendations.length > 0
            ? (data.keyRecommendations as GuidelineItem['keyRecommendations'])
            : baseline?.keyRecommendations || [
                { recommendation: String(data.summary || data.title), grade: 'Published' },
              ];
          map[d.id] = {
            ...(baseline || {}),
            id: d.id,
            title: String(data.title),
            organization: String(data.organization),
            region: data.region as GuidelineItem['region'],
            domain: String(data.domain),
            publicationYear: String(data.publicationYear),
            exactPublicationDate:
              typeof data.exactPublicationDate === 'string'
                ? data.exactPublicationDate
                : baseline?.exactPublicationDate,
            version: typeof data.version === 'string' ? data.version : baseline?.version,
            latestUpdate: String(data.version || data.publicationYear),
            status: data.status as GuidelineItem['status'],
            evidenceLastReviewed:
              typeof data.lastCheckedAt === 'string' && data.lastCheckedAt
                ? data.lastCheckedAt.slice(0, 10)
                : EVIDENCE_LAST_REVIEWED,
            lastCheckedAt:
              typeof data.lastCheckedAt === 'string' ? data.lastCheckedAt : baseline?.lastCheckedAt,
            discoveredAt:
              typeof data.discoveredAt === 'string' ? data.discoveredAt : baseline?.discoveredAt,
            doiOrPmid: typeof data.doiOrPmid === 'string' ? data.doiOrPmid : baseline?.doiOrPmid,
            fullTextStatus:
              typeof data.fullTextStatus === 'string'
                ? (data.fullTextStatus as GuidelineFullTextStatus)
                : baseline?.fullTextStatus,
            licensingStatus:
              typeof data.licensingStatus === 'string'
                ? data.licensingStatus
                : baseline?.licensingStatus,
            medicalVerificationStatus:
              typeof data.medicalVerificationStatus === 'string'
                ? (data.medicalVerificationStatus as EvidenceMedicalVerificationStatus)
                : 'Verified & Approved',
            reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : baseline?.reviewedBy,
            supersedesId:
              typeof data.supersedesId === 'string' ? data.supersedesId : baseline?.supersedesId,
            supersededById:
              typeof data.supersededById === 'string' ? data.supersededById : baseline?.supersededById,
            keyRecommendations: parsedRecs,
            changesFromPrevious: Array.isArray(data.changesFromPrevious)
              ? data.changesFromPrevious.map(String)
              : baseline?.changesFromPrevious || [],
            versionHistory: Array.isArray(data.versionHistory)
              ? (data.versionHistory as GuidelineVersionHistoryEntry[])
              : baseline?.versionHistory,
            sourceUrl: String(data.sourceUrl || ''),
            isCustom: true,
          };
        });
        setCustomGuidelines(map);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'guidelines')
    );

    const unsubTrials = onSnapshot(
      query(collection(db, 'trials'), where('published', '==', true)),
      (snapshot) => {
        const map: Record<string, ClinicalTrial> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          const baseline = INITIAL_TRIALS.find((t) => t.id === d.id);
          map[d.id] = {
            id: d.id,
            name: String(data.name),
            year: String(data.year),
            publicationDate:
              typeof data.publicationDate === 'string'
                ? data.publicationDate
                : baseline?.publicationDate,
            journal: String(data.journal),
            domain: String(data.domain),
            evidenceStatus: data.evidenceStatus as ClinicalTrial['evidenceStatus'],
            studyDesign: baseline?.studyDesign || 'Peer-Reviewed Clinical Study (Evidence Centre)',
            inclusionCriteria: baseline?.inclusionCriteria || 'See primary publication',
            exclusionCriteria: baseline?.exclusionCriteria || 'See primary publication',
            participants: baseline?.participants || 'See primary publication',
            intervention: baseline?.intervention || 'See summary',
            controlGroup: baseline?.controlGroup || 'See summary',
            primaryEndpoint: baseline?.primaryEndpoint || 'See summary',
            secondaryEndpoints: baseline?.secondaryEndpoints || 'See summary',
            mainResults: String(data.summary),
            effectMeasure: baseline?.effectMeasure || 'See primary publication',
            adverseEffects: baseline?.adverseEffects || 'See primary publication',
            limitations: baseline?.limitations || 'See primary publication',
            clinicalImplications: baseline?.clinicalImplications || String(data.summary),
            practiceChange: baseline?.practiceChange || 'Indexed in Smart Nephrology Evidence Centre',
            doiOrPmid: String(data.doiOrPmid || ''),
            sourceUrl: String(data.sourceUrl || ''),
            discoveredAt:
              typeof data.discoveredAt === 'string' ? data.discoveredAt : baseline?.discoveredAt,
            lastCheckedAt:
              typeof data.lastCheckedAt === 'string' ? data.lastCheckedAt : baseline?.lastCheckedAt,
            medicalVerificationStatus:
              typeof data.medicalVerificationStatus === 'string'
                ? (data.medicalVerificationStatus as EvidenceMedicalVerificationStatus)
                : 'Verified & Approved',
            reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : baseline?.reviewedBy,
            retractionOrCorrectionNote:
              typeof data.retractionOrCorrectionNote === 'string'
                ? data.retractionOrCorrectionNote
                : baseline?.retractionOrCorrectionNote,
            isCustom: true,
          };
        });
        setCustomTrials(map);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'trials')
    );

    const unsubDocs = onSnapshot(
      query(collection(db, 'uploadedDocuments'), where('published', '==', true)),
      (snapshot) => {
        const list: UploadedEvidenceDoc[] = [];
        snapshot.forEach((d) => {
          const data = d.data();
          const createdAtMs =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          list.push({
            id: d.id,
            title: String(data.title),
            category: data.category as UploadedEvidenceDoc['category'],
            organization: String(data.organization),
            publicationDate: String(data.publicationDate),
            fileName: String(data.fileName),
            fileUrl: String(data.fileUrl),
            fileSizeBytes: Number(data.fileSizeBytes),
            notes: String(data.notes || ''),
            uploadedBy: String(data.uploadedBy),
            createdAtMs,
          });
        });
        list.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setUploadedDocuments(list);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'uploadedDocuments')
    );

    const caseAttemptsPath = `users/${uid}/caseAttempts`;
    const unsubCaseAttempts = onSnapshot(
      query(collection(db, caseAttemptsPath), where('userId', '==', uid)),
      (snapshot) => {
        const next: Record<string, CaseAttempt> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          const createdAtMs =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          const updatedAtMs =
            data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : Date.now();
          next[d.id] = {
            userId: String(data.userId),
            caseId: String(data.caseId || d.id),
            caseTitle: String(data.caseTitle || ''),
            topic: data.topic as ESENephTopic,
            difficulty: data.difficulty as ClinicalCase['difficulty'],
            unlockedStage: Number(data.unlockedStage || 1),
            completedStages: Array.isArray(data.completedStages)
              ? data.completedStages.map(Number)
              : [],
            revealedStages: Array.isArray(data.revealedStages)
              ? data.revealedStages.map(Number)
              : [],
            stageThreads:
              data.stageThreads && typeof data.stageThreads === 'object'
                ? (data.stageThreads as Record<string, CaseStageTurn[]>)
                : {},
            stageDrafts:
              data.stageDrafts && typeof data.stageDrafts === 'object'
                ? (data.stageDrafts as Record<string, string>)
                : {},
            rubricScores:
              data.rubricScores && typeof data.rubricScores === 'object'
                ? (data.rubricScores as CaseRubricBreakdown)
                : { ...EMPTY_RUBRIC },
            overallScore: Number(data.overallScore || 0),
            learningObjectives: Array.isArray(data.learningObjectives)
              ? data.learningObjectives.map(String)
              : [],
            status: data.status === 'completed' ? 'completed' : 'in_progress',
            createdAtMs,
            updatedAtMs,
          };
        });
        caseAttemptsRef.current = next;
        setCaseAttempts(next);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, caseAttemptsPath)
    );

    const clinicalCasesQuery = isPrimaryAdmin
      ? collection(db, 'clinicalCases')
      : query(
          collection(db, 'clinicalCases'),
          where('published', '==', true),
          where('verificationStatus', '==', 'Verified & Approved')
        );

    const unsubClinicalCases = onSnapshot(
      clinicalCasesQuery,
      (snapshot) => {
        const map: Record<string, ClinicalCase> = {};
        snapshot.forEach((d) => {
          const data = d.data();
          const createdAtMs =
            data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
          map[d.id] = {
            id: d.id,
            title: String(data.title),
            topic: data.topic as ESENephTopic,
            difficulty: data.difficulty as ClinicalCase['difficulty'],
            patientSummary: String(data.patientSummary),
            guidelineAnchor: String(data.guidelineAnchor),
            stages: Array.isArray(data.stages) ? (data.stages as CaseStage[]) : [],
            learningObjectives: Array.isArray(data.learningObjectives)
              ? data.learningObjectives.map(String)
              : [],
            isAiGenerated: Boolean(data.isAiGenerated),
            isCustom: true,
            verificationStatus: data.verificationStatus as QuestionVerificationStatus,
            published: Boolean(data.published),
            reviewedBy: typeof data.reviewedBy === 'string' ? data.reviewedBy : undefined,
            lastReviewedDate:
              typeof data.lastReviewedDate === 'string' ? data.lastReviewedDate : undefined,
            reviewNotes: typeof data.reviewNotes === 'string' ? data.reviewNotes : undefined,
            evidenceCitations: Array.isArray(data.evidenceCitations)
              ? (data.evidenceCitations as CaseEvidenceCitation[])
              : [],
            unverifiedEvidenceNotes: Array.isArray(data.unverifiedEvidenceNotes)
              ? data.unverifiedEvidenceNotes.map(String)
              : [],
            createdAtMs,
          };
        });
        setCustomClinicalCases(map);
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'clinicalCases')
    );

    return () => {
      unsubAttempts();
      unsubExams();
      unsubFlashcards();
      unsubSmartFlashcards();
      unsubFlashcardReviews();
      unsubRevisionPlans();
      unsubGuidelines();
      unsubTrials();
      unsubDocs();
      unsubCaseAttempts();
      unsubClinicalCases();
      if (unsubAdmins) unsubAdmins();
    };
  }, [authReady, user]);

  // Persist guest data locally ONLY when truly in guest scope
  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_ATTEMPTS, JSON.stringify(attempts));
      } catch {
        // ignore storage quota
      }
    }
  }, [attempts, authReady, user]);

  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_EXAMS, JSON.stringify(examSessions));
      } catch {
        // ignore
      }
    }
  }, [authReady, examSessions, user]);

  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_FLASHCARDS, JSON.stringify(flashcardMastery));
      } catch {
        // ignore
      }
    }
  }, [authReady, flashcardMastery, user]);

  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_SMART_FLASHCARDS, JSON.stringify(storedSmartFlashcards));
      } catch {
        // ignore
      }
    }
  }, [authReady, storedSmartFlashcards, user]);

  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_FLASHCARD_REVIEWS, JSON.stringify(flashcardReviewLogs.slice(0, 500)));
      } catch {
        // ignore
      }
    }
  }, [authReady, flashcardReviewLogs, user]);

  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_REVISION_PLAN, JSON.stringify(revisionPlan));
      } catch {
        // ignore
      }
    }
  }, [authReady, revisionPlan, user]);

  useEffect(() => {
    if (authReady && (!user || !user.emailVerified) && storageScopeRef.current === 'guest') {
      try {
        localStorage.setItem(LS_CASE_ATTEMPTS, JSON.stringify(caseAttempts));
      } catch {
        // ignore
      }
    }
  }, [authReady, caseAttempts, user]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-blocked') {
        setAuthError(
          'Browser blocked the Google sign-in popup. Allow popups for this site or open the app URL in a full browser tab and try again.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not in Firebase Auth Authorized Domains. Add it in Firebase Console -> Authentication -> Settings -> Authorized domains.'
        );
      } else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError('Google sign-in popup was closed before completing authentication.');
      } else {
        const msg = error instanceof Error ? error.message : 'Unable to complete Google sign-in.';
        setAuthError(msg);
      }
    }
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const launchQBankWithFilter = useCallback((filter: QBankLaunchFilter) => {
    setQbankLaunchFilter(filter);
    setActiveModule('qbank');
  }, []);

  const clearQBankLaunchFilter = useCallback(() => {
    setQbankLaunchFilter(null);
  }, []);

  const launchCaseById = useCallback((caseId: string) => {
    setCaseLaunchId(caseId);
    setActiveModule('cases');
  }, []);

  const clearCaseLaunchId = useCallback(() => {
    setCaseLaunchId(null);
  }, []);

  // Authoritative Cloud Firestore records in 'firestore' mode (with separate 15-item Renal Pathology bank preserved)
  const allQuestionsForAdmin = useMemo(() => {
    return mergeAndDeduplicateQuestions({
      initialQuestions: INITIAL_QUESTIONS,
      pathologyQuestions: PATHOLOGY_QUESTIONS,
      serverBankQuestions,
      customQuestions,
      firestoreAuthoritative,
      deletedQuestionIds,
    });
  }, [customQuestions, deletedQuestionIds, firestoreAuthoritative, serverBankQuestions]);

  const firestoreQuestionIds = useMemo(() => Object.keys(customQuestions), [customQuestions]);

  const questions = useMemo(() => {
    return allQuestionsForAdmin.filter((q) =>
      isLearnerVisibleQuestionItem({
        published: q.published,
        isRejected: isQuestionRejected(q),
        isAiGenerated: q.isAiGenerated,
        verificationStatus: q.verificationStatus,
      })
    );
  }, [allQuestionsForAdmin]);

  const allQuestionIndexForAdmin = useMemo(() => {
    return mergeAndDeduplicateQuestionIndex({
      summaryIndex: questionBankSummary?.index || [],
      initialQuestions: INITIAL_QUESTIONS,
      pathologyQuestions: PATHOLOGY_QUESTIONS,
      serverBankQuestions,
      customQuestions,
      firestoreAuthoritative,
      deletedQuestionIds,
    });
  }, [
    customQuestions,
    deletedQuestionIds,
    firestoreAuthoritative,
    questionBankSummary,
    serverBankQuestions,
  ]);

  const questionIndex = useMemo(() => {
    return allQuestionIndexForAdmin.filter((item) => isLearnerVisibleQuestionItem(item));
  }, [allQuestionIndexForAdmin]);

  const publishedQuestionCount = questionIndex.length;

  const analyticsQuestionPool = useMemo(() => {
    const fullById = new Map(questions.map((q) => [q.id, q]));
    return questionIndex.map((item) => fullById.get(item.id) ?? indexItemToStubQuestion(item));
  }, [questionIndex, questions]);

  const allClinicalCasesForAdmin = useMemo(() => {
    const merged = new Map<string, ClinicalCase>();
    for (const c of INITIAL_CLINICAL_CASES) merged.set(c.id, c);
    for (const [id, c] of Object.entries(customClinicalCases)) merged.set(id, c);
    return Array.from(merged.values());
  }, [customClinicalCases]);

  const clinicalCases = useMemo(() => {
    return allClinicalCasesForAdmin.filter(
      (c) =>
        c.published !== false &&
        (c.verificationStatus === undefined || c.verificationStatus === 'Verified & Approved')
    );
  }, [allClinicalCasesForAdmin]);

  const guidelines = useMemo(() => {
    const merged = new Map<string, GuidelineItem>();
    for (const g of INITIAL_GUIDELINES) merged.set(g.id, g);
    for (const [id, g] of Object.entries(serverDetectedGuidelines)) merged.set(id, g);
    for (const [id, g] of Object.entries(customGuidelines)) merged.set(id, g);
    return Array.from(merged.values());
  }, [customGuidelines, serverDetectedGuidelines]);

  const trials = useMemo(() => {
    const merged = new Map<string, ClinicalTrial>();
    for (const t of INITIAL_TRIALS) merged.set(t.id, t);
    for (const [id, t] of Object.entries(serverDetectedTrials)) merged.set(id, t);
    for (const [id, t] of Object.entries(customTrials)) merged.set(id, t);
    return Array.from(merged.values());
  }, [customTrials, serverDetectedTrials]);

  const computeUpdatedStreak = useCallback((): { nextStreak: number; today: string } => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    let nextStreak = studyStreak;
    if (lastActiveDate === today) {
      nextStreak = Math.max(1, studyStreak);
    } else if (lastActiveDate === yesterday) {
      nextStreak = studyStreak + 1;
    } else {
      nextStreak = 1;
    }
    return { nextStreak, today };
  }, [lastActiveDate, studyStreak]);

  const recordAnswer = useCallback(
    async (
      question: Question,
      selectedIndex: number,
      timeSpentSec: number,
      options?: { allowScoreUpdate?: boolean }
    ) => {
      const existingAttempt = attemptsRef.current[question.id];
      // Prevent duplicate scoring or inflating counts when revisiting previously answered questions
      if (existingAttempt && existingAttempt.attemptCount > 0 && !options?.allowScoreUpdate) {
        return;
      }

      const isCorrect = selectedIndex === question.correctIndex;
      const nextAttemptCount = (existingAttempt?.attemptCount ?? 0) + 1;
      const nextIncorrectCount = (existingAttempt?.incorrectCount ?? 0) + (isCorrect ? 0 : 1);
      const boundedTime = Math.max(0, Math.min(86400, Math.round(timeSpentSec)));
      const { nextStreak, today } = computeUpdatedStreak();

      setStudyStreak(nextStreak);
      setLastActiveDate(today);
      if (!user) {
        try {
          localStorage.setItem(
            LS_STREAK,
            JSON.stringify({ streak: nextStreak, lastDate: today })
          );
        } catch {
          // ignore
        }
      }

      const nextRecord: QuestionAttempt = {
        userId: user?.uid || 'guest',
        questionId: question.id,
        topic: question.topic,
        selectedIndex,
        isCorrect,
        attemptCount: nextAttemptCount,
        incorrectCount: nextIncorrectCount,
        timeSpentSec: boundedTime,
        bookmarked: existingAttempt?.bookmarked ?? false,
        updatedAtMs: Date.now(),
      };

      const updatedMap = { ...attemptsRef.current, [question.id]: nextRecord };
      attemptsRef.current = updatedMap;
      setAttempts(updatedMap);

      if (user && user.emailVerified) {
        const qId = sanitizeId(question.id);
        const attemptPath = `users/${user.uid}/attempts/${qId}`;
        try {
          await ensureUserProfile(user);
          if (existingAttempt) {
            await updateDoc(doc(db, attemptPath), {
              selectedIndex,
              isCorrect,
              attemptCount: nextAttemptCount,
              incorrectCount: nextIncorrectCount,
              timeSpentSec: boundedTime,
              bookmarked: existingAttempt.bookmarked,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, attemptPath), {
              userId: user.uid,
              questionId: qId,
              topic: question.topic.slice(0, 100),
              selectedIndex,
              isCorrect,
              attemptCount: nextAttemptCount,
              incorrectCount: nextIncorrectCount,
              timeSpentSec: boundedTime,
              bookmarked: false,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }

          const allList = Object.values(updatedMap).filter((a) => a.attemptCount > 0);
          await updateDoc(doc(db, 'users', user.uid), {
            studyStreak: nextStreak,
            lastActiveDate: today,
            totalAttempted: allList.length,
            totalCorrect: allList.filter((a) => a.isCorrect).length,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, attemptPath);
        }
      }
    },
    [computeUpdatedStreak, user]
  );

  const recordExamAttempts = useCallback(
    async (entries: { question: Question; selectedIndex: number; timeSpentSec: number }[]) => {
      if (entries.length === 0) return;
      const { nextStreak, today } = computeUpdatedStreak();
      setStudyStreak(nextStreak);
      setLastActiveDate(today);
      if (!user) {
        try {
          localStorage.setItem(
            LS_STREAK,
            JSON.stringify({ streak: nextStreak, lastDate: today })
          );
        } catch {
          // ignore
        }
      }

      const nextMap = { ...attemptsRef.current };
      const pendingWrites: {
        question: Question;
        record: QuestionAttempt;
        hadExistingDoc: boolean;
      }[] = [];

      // Deduplicate by canonical question ID within a single exam submission
      const seenInBatch = new Set<string>();

      for (const { question, selectedIndex, timeSpentSec } of entries) {
        if (selectedIndex < 0 || selectedIndex > 4) continue;
        const canonicalId = question.id.replace(/__rep\d+$/, '');
        if (seenInBatch.has(canonicalId)) continue;
        seenInBatch.add(canonicalId);

        const canonicalQuestion: Question =
          canonicalId === question.id ? question : { ...question, id: canonicalId };
        const existingAttempt = nextMap[canonicalId];
        const isCorrect = selectedIndex === canonicalQuestion.correctIndex;
        const nextAttemptCount = (existingAttempt?.attemptCount ?? 0) + 1;
        const nextIncorrectCount =
          (existingAttempt?.incorrectCount ?? 0) + (isCorrect ? 0 : 1);
        const boundedTime = Math.max(0, Math.min(86400, Math.round(timeSpentSec)));

        const nextRecord: QuestionAttempt = {
          userId: user?.uid || 'guest',
          questionId: canonicalId,
          topic: canonicalQuestion.topic,
          selectedIndex,
          isCorrect,
          attemptCount: nextAttemptCount,
          incorrectCount: nextIncorrectCount,
          timeSpentSec: boundedTime,
          bookmarked: existingAttempt?.bookmarked ?? false,
          updatedAtMs: Date.now(),
        };
        nextMap[canonicalId] = nextRecord;
        pendingWrites.push({
          question: canonicalQuestion,
          record: nextRecord,
          hadExistingDoc: Boolean(existingAttempt),
        });
      }

      if (pendingWrites.length === 0) return;

      attemptsRef.current = nextMap;
      setAttempts(nextMap);

      if (user && user.emailVerified) {
        try {
          await ensureUserProfile(user);
        } catch (err) {
          setFirestoreSyncError(err instanceof Error ? err.message : String(err));
          handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
        }
        for (const item of pendingWrites) {
          const qId = sanitizeId(item.question.id);
          const attemptPath = `users/${user.uid}/attempts/${qId}`;
          try {
            if (item.hadExistingDoc) {
              await updateDoc(doc(db, attemptPath), {
                selectedIndex: item.record.selectedIndex,
                isCorrect: item.record.isCorrect,
                attemptCount: item.record.attemptCount,
                incorrectCount: item.record.incorrectCount,
                timeSpentSec: item.record.timeSpentSec,
                bookmarked: item.record.bookmarked,
                updatedAt: serverTimestamp(),
              });
            } else {
              await setDoc(doc(db, attemptPath), {
                userId: user.uid,
                questionId: qId,
                topic: item.question.topic.slice(0, 100),
                selectedIndex: item.record.selectedIndex,
                isCorrect: item.record.isCorrect,
                attemptCount: item.record.attemptCount,
                incorrectCount: item.record.incorrectCount,
                timeSpentSec: item.record.timeSpentSec,
                bookmarked: item.record.bookmarked,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            }
          } catch (err) {
            setFirestoreSyncError(err instanceof Error ? err.message : String(err));
          }
        }

        try {
          const allList = Object.values(nextMap).filter((a) => a.attemptCount > 0);
          await updateDoc(doc(db, 'users', user.uid), {
            studyStreak: nextStreak,
            lastActiveDate: today,
            totalAttempted: allList.length,
            totalCorrect: allList.filter((a) => a.isCorrect).length,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          setFirestoreSyncError(err instanceof Error ? err.message : String(err));
        }
      }
    },
    [computeUpdatedStreak, ensureUserProfile, user]
  );

  const toggleBookmark = useCallback(
    async (question: Question) => {
      const canonicalId = question.id.replace(/__rep\d+$/, '');
      const existingAttempt = attemptsRef.current[canonicalId];
      const nextBookmarked = !(existingAttempt?.bookmarked ?? false);
      const nextRecord: QuestionAttempt = {
        userId: user?.uid || 'guest',
        questionId: canonicalId,
        topic: question.topic,
        selectedIndex: existingAttempt?.selectedIndex ?? -1,
        isCorrect: existingAttempt?.isCorrect ?? false,
        attemptCount: existingAttempt?.attemptCount ?? 0,
        incorrectCount: existingAttempt?.incorrectCount ?? 0,
        timeSpentSec: existingAttempt?.timeSpentSec ?? 0,
        bookmarked: nextBookmarked,
        updatedAtMs: Date.now(),
      };

      const nextMap = { ...attemptsRef.current, [canonicalId]: nextRecord };
      attemptsRef.current = nextMap;
      setAttempts(nextMap);

      if (user && user.emailVerified) {
        const qId = sanitizeId(canonicalId);
        const attemptPath = `users/${user.uid}/attempts/${qId}`;
        try {
          if (existingAttempt) {
            await updateDoc(doc(db, attemptPath), {
              bookmarked: nextBookmarked,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, attemptPath), {
              userId: user.uid,
              questionId: qId,
              topic: question.topic.slice(0, 100),
              selectedIndex: -1,
              isCorrect: false,
              attemptCount: 0,
              incorrectCount: 0,
              timeSpentSec: 0,
              bookmarked: nextBookmarked,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          setFirestoreSyncError(err instanceof Error ? err.message : String(err));
        }
      }
    },
    [user]
  );

  const saveExamSession = useCallback(
    async (sessionInput: Omit<ExamSession, 'id' | 'userId' | 'createdAtMs'>): Promise<ExamSession> => {
      const sessionId = sanitizeId(`exam_${Date.now()}`);
      const cleanAnswers: Record<string, number> = {};
      for (const [k, v] of Object.entries(sessionInput.answers)) {
        if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 4) {
          cleanAnswers[sanitizeId(k)] = v;
        }
      }
      const cleanQuestionIds = sessionInput.questionIds.map((id) => sanitizeId(id)).slice(0, 500);
      const cleanFlaggedIds = (sessionInput.flaggedIds || []).map((id) => sanitizeId(id)).slice(0, 500);

      const fullSession: ExamSession = {
        ...sessionInput,
        answers: cleanAnswers,
        questionIds: cleanQuestionIds,
        flaggedIds: cleanFlaggedIds,
        id: sessionId,
        userId: user?.uid || 'guest',
        createdAtMs: Date.now(),
      };

      // Always retain the completed session in local state immediately so saved answers are never discarded
      setExamSessions((prev) => {
        if (prev.some((s) => s.id === fullSession.id)) return prev;
        return [fullSession, ...prev];
      });

      if (!user || !user.emailVerified) {
        return fullSession;
      }

      const path = `users/${user.uid}/examSessions/${sessionId}`;
      try {
        setFirestoreSyncError(null);
        await ensureUserProfile(user);
        await setDoc(doc(db, path), {
          userId: user.uid,
          title: sessionInput.title.slice(0, 120),
          mode: sessionInput.mode,
          score: sessionInput.score,
          totalQuestions: sessionInput.totalQuestions,
          percentage: Number(sessionInput.percentage.toFixed(1)),
          durationSec: Math.max(0, Math.min(28800, Math.round(sessionInput.durationSec))),
          weakTopics: sessionInput.weakTopics.slice(0, 26),
          answers: cleanAnswers,
          questionIds: cleanQuestionIds,
          flaggedIds: cleanFlaggedIds,
          topicStats: sessionInput.topicStats,
          ...(sessionInput.difficultyStats ? { difficultyStats: sessionInput.difficultyStats } : {}),
          status: 'completed',
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        setFirestoreSyncError(err instanceof Error ? err.message : String(err));
      }

      return fullSession;
    },
    [ensureUserProfile, user]
  );

  const setFlashcardState = useCallback(
    async (cardId: string, mastery: 'learning' | 'reviewing' | 'mastered') => {
      const exists = Boolean(flashcardMastery[cardId]);
      setFlashcardMastery((prev) => ({ ...prev, [cardId]: mastery }));

      if (user && user.emailVerified) {
        const safeCardId = sanitizeId(cardId);
        const path = `users/${user.uid}/flashcardProgress/${safeCardId}`;
        try {
          await ensureUserProfile(user);
          if (exists) {
            await updateDoc(doc(db, path), {
              mastery,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, path), {
              userId: user.uid,
              cardId: safeCardId,
              mastery,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      }
    },
    [ensureUserProfile, flashcardMastery, user]
  );

  // Merge baseline curated flashcards + stored user FSRS flashcards + live guideline status evaluation
  const smartFlashcards = useMemo(() => {
    const uid = user?.uid || 'guest';
    const mergedMap = new Map<string, SmartFlashcard>();
    for (const fc of INITIAL_FLASHCARDS) {
      const base = buildCuratedSmartFlashcard(fc, uid, guidelines, flashcardMastery[fc.id]);
      mergedMap.set(base.id, base);
    }
    for (const [id, stored] of Object.entries(storedSmartFlashcards)) {
      mergedMap.set(id, stored);
    }
    return Array.from(mergedMap.values()).map((card) => {
      const detectedFlag = evaluateFlashcardGuidelineStatus(card, guidelines);
      return {
        ...card,
        guidelineFlag: detectedFlag || card.guidelineFlag || null,
      };
    });
  }, [flashcardMastery, guidelines, storedSmartFlashcards, user]);

  const smartFlashcardsRef = useRef<SmartFlashcard[]>(smartFlashcards);
  useEffect(() => {
    smartFlashcardsRef.current = smartFlashcards;
  }, [smartFlashcards]);

  const persistSmartFlashcard = useCallback(
    async (card: SmartFlashcard) => {
      const safeId = sanitizeCardId(card.id);
      const uid = user?.uid || 'guest';
      const normalizedCard: SmartFlashcard = {
        ...card,
        id: safeId,
        userId: uid,
        updatedAtMs: Date.now(),
      };
      const existedInStorage = Boolean(storedSmartFlashcardsRef.current[safeId]);
      const nextMap = { ...storedSmartFlashcardsRef.current, [safeId]: normalizedCard };
      storedSmartFlashcardsRef.current = nextMap;
      setStoredSmartFlashcards(nextMap);

      if (user && user.emailVerified) {
        const cardPath = `users/${user.uid}/flashcards/${safeId}`;
        try {
          await ensureUserProfile(user);
          const mutablePayload = stripUndefined({
            topic: normalizedCard.topic.slice(0, 100),
            subtopic: normalizedCard.subtopic.slice(0, 150),
            difficulty: normalizedCard.difficulty,
            front: normalizedCard.front.slice(0, 1000),
            conciseAnswer: normalizedCard.conciseAnswer.slice(0, 1200),
            detailedExplanation: normalizedCard.detailedExplanation.slice(0, 4000),
            guidelineAnchor: normalizedCard.guidelineAnchor.slice(0, 350),
            ...(normalizedCard.guidelineId ? { guidelineId: normalizedCard.guidelineId.slice(0, 128) } : {}),
            ...(normalizedCard.evidenceVersion
              ? { evidenceVersion: normalizedCard.evidenceVersion.slice(0, 60) }
              : {}),
            ...(normalizedCard.evidenceCitations && normalizedCard.evidenceCitations.length > 0
              ? {
                  evidenceCitations: normalizedCard.evidenceCitations
                    .slice(0, 10)
                    .map((s) => s.slice(0, 300)),
                }
              : {}),
            verificationStatus: normalizedCard.verificationStatus,
            ...(normalizedCard.reviewedBy ? { reviewedBy: normalizedCard.reviewedBy.slice(0, 150) } : {}),
            bookmarked: Boolean(normalizedCard.bookmarked),
            personalNotes: (normalizedCard.personalNotes || '').slice(0, 2000),
            srs: normalizedCard.srs,
            guidelineFlag: normalizedCard.guidelineFlag ?? null,
          });

          const existingSnap = existedInStorage ? await getDoc(doc(db, cardPath)) : null;
          if (existingSnap?.exists()) {
            await updateDoc(doc(db, cardPath), {
              ...mutablePayload,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, cardPath), {
              id: safeId,
              userId: user.uid,
              ...mutablePayload,
              sourceType: normalizedCard.sourceType,
              ...(normalizedCard.sourceId ? { sourceId: normalizedCard.sourceId.slice(0, 128) } : {}),
              ...(normalizedCard.sourceTitle
                ? { sourceTitle: normalizedCard.sourceTitle.slice(0, 240) }
                : {}),
              objectiveKey: normalizedCard.objectiveKey.slice(0, 160),
              isAiGenerated: Boolean(normalizedCard.isAiGenerated),
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, cardPath);
        }
      }
      return normalizedCard;
    },
    [ensureUserProfile, user]
  );

  const createFlashcardFromQuestion = useCallback(
    async (question: Question, sourceType: 'qbank' | 'mock_exam') => {
      const uid = user?.uid || 'guest';
      const candidate = buildFlashcardFromQuestion(question, sourceType, uid, guidelines);
      const dup = findDuplicateFlashcard(candidate, smartFlashcardsRef.current);
      if (dup) {
        return { card: dup, duplicate: true };
      }
      const saved = await persistSmartFlashcard(candidate);
      return { card: saved, duplicate: false };
    },
    [guidelines, persistSmartFlashcard, user]
  );

  const createFlashcardsFromQuestions = useCallback(
    async (questionsList: Question[], sourceType: 'qbank' | 'mock_exam') => {
      let created = 0;
      let skippedDuplicates = 0;
      const uid = user?.uid || 'guest';
      const pool = [...smartFlashcardsRef.current];
      for (const q of questionsList) {
        const candidate = buildFlashcardFromQuestion(q, sourceType, uid, guidelines);
        const dup = findDuplicateFlashcard(candidate, pool);
        if (dup) {
          skippedDuplicates += 1;
          continue;
        }
        const saved = await persistSmartFlashcard(candidate);
        pool.push(saved);
        created += 1;
      }
      return { created, skippedDuplicates };
    },
    [guidelines, persistSmartFlashcard, user]
  );

  const seedStage1VerifiedFlashcards = useCallback(async () => {
    const loaded = await fetchQuestionsByIds([...STAGE1_VERIFIED_QUESTION_IDS]);
    const loadedMap = new Map(loaded.map((q) => [q.id, q]));
    const starterQuestions = STAGE1_VERIFIED_QUESTION_IDS.map(
      (id) => loadedMap.get(id) || questions.find((q) => q.id === id)
    ).filter((q): q is Question => Boolean(q));
    return createFlashcardsFromQuestions(starterQuestions, 'qbank');
  }, [createFlashcardsFromQuestions, fetchQuestionsByIds, questions]);

  const createFlashcardFromGuidelinePoint = useCallback(
    async (
      guideline: GuidelineItem,
      rec: { recommendation: string; grade: string; sectionRef?: string },
      topic: ESENephTopic
    ) => {
      const uid = user?.uid || 'guest';
      const candidate = buildFlashcardFromGuidelinePoint(guideline, rec, topic, uid);
      const dup = findDuplicateFlashcard(candidate, smartFlashcardsRef.current);
      if (dup) return { card: dup, duplicate: true };
      const saved = await persistSmartFlashcard(candidate);
      return { card: saved, duplicate: false };
    },
    [persistSmartFlashcard, user]
  );

  const createCustomFlashcard = useCallback(
    async (input: {
      topic: ESENephTopic;
      subtopic: string;
      difficulty: Question['difficulty'];
      front: string;
      conciseAnswer: string;
      detailedExplanation: string;
      guidelineAnchor: string;
    }) => {
      const uid = user?.uid || 'guest';
      const nowMs = Date.now();
      const objKey = computeObjectiveKey('custom', undefined, input.front, input.topic);
      const candidate: SmartFlashcard = {
        id: sanitizeCardId(`fc_custom_${nowMs}_${Math.random().toString(36).slice(2, 6)}`),
        userId: uid,
        topic: input.topic,
        subtopic: input.subtopic.trim() || input.topic,
        difficulty: input.difficulty,
        front: input.front.trim(),
        conciseAnswer: input.conciseAnswer.trim(),
        detailedExplanation: input.detailedExplanation.trim() || input.conciseAnswer.trim(),
        guidelineAnchor: input.guidelineAnchor.trim() || `${input.topic} — Personal Note`,
        sourceType: 'custom',
        sourceTitle: 'Personal Revision Note',
        objectiveKey: objKey,
        verificationStatus: 'Needs Expert Review',
        isAiGenerated: false,
        bookmarked: false,
        personalNotes: '',
        srs: createDefaultSrsState(nowMs),
        guidelineFlag: null,
        createdAtMs: nowMs,
        updatedAtMs: nowMs,
      };
      const dup = findDuplicateFlashcard(candidate, smartFlashcardsRef.current);
      if (dup) return { card: dup, duplicate: true };
      const saved = await persistSmartFlashcard(candidate);
      return { card: saved, duplicate: false };
    },
    [persistSmartFlashcard, user]
  );

  const generateAiFlashcardsFromFeedback = useCallback(
    async (params: {
      topic: ESENephTopic;
      subtopic?: string;
      difficulty?: Question['difficulty'];
      sourceType: 'case_discussion' | 'guideline';
      sourceId?: string;
      sourceTitle?: string;
      clinicalFeedback: string;
      guidelineAnchor?: string;
      maxCards?: number;
    }) => {
      if (!user || !user.emailVerified) {
        throw new Error('Please sign in with your Google account to generate AI flashcards.');
      }
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/flashcards/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          topic: params.topic,
          subtopic: params.subtopic,
          difficulty: params.difficulty,
          sourceType: params.sourceType,
          sourceTitle: params.sourceTitle,
          clinicalFeedback: params.clinicalFeedback,
          guidelineAnchor: params.guidelineAnchor,
          customGuidelines: Object.values(customGuidelines),
          customTrials: Object.values(customTrials),
          uploadedDocs: uploadedDocuments,
          maxCards: params.maxCards ?? 2,
        }),
      });
      const payload = (await resp.json()) as {
        cards?: {
          topic: ESENephTopic;
          subtopic: string;
          difficulty: Question['difficulty'];
          front: string;
          conciseAnswer: string;
          detailedExplanation: string;
          guidelineAnchor: string;
          guidelineId?: string;
          evidenceVersion?: string;
          evidenceCitations?: string[];
        }[];
        error?: string;
      };
      if (!resp.ok || !Array.isArray(payload.cards)) {
        throw new Error(payload.error || 'Unable to generate draft flashcards from AI feedback.');
      }

      const uid = user?.uid || 'guest';
      const created: SmartFlashcard[] = [];
      let skippedDuplicates = 0;
      const pool = [...smartFlashcardsRef.current];

      for (const raw of payload.cards) {
        const nowMs = Date.now();
        const objKey = computeObjectiveKey(
          params.sourceType,
          params.sourceId ? `${params.sourceId}_${raw.front.slice(0, 32)}` : undefined,
          raw.front,
          raw.topic || params.topic
        );
        const candidate: SmartFlashcard = {
          id: sanitizeCardId(`fc_ai_${nowMs}_${Math.random().toString(36).slice(2, 6)}`),
          userId: uid,
          topic: raw.topic || params.topic,
          subtopic: raw.subtopic || params.subtopic || params.topic,
          difficulty: raw.difficulty || params.difficulty || 'Advanced',
          front: raw.front,
          conciseAnswer: raw.conciseAnswer,
          detailedExplanation: raw.detailedExplanation,
          guidelineAnchor: raw.guidelineAnchor,
          guidelineId: raw.guidelineId,
          evidenceVersion: raw.evidenceVersion,
          evidenceCitations: raw.evidenceCitations || [],
          sourceType: params.sourceType,
          sourceId: params.sourceId,
          sourceTitle: params.sourceTitle || 'AI Clinical Case Discussion',
          objectiveKey: objKey,
          verificationStatus: 'AI-Generated Draft',
          isAiGenerated: true,
          bookmarked: false,
          personalNotes: '',
          srs: createDefaultSrsState(nowMs),
          guidelineFlag: null,
          createdAtMs: nowMs,
          updatedAtMs: nowMs,
        };
        const dup = findDuplicateFlashcard(candidate, pool);
        if (dup) {
          skippedDuplicates += 1;
          continue;
        }
        const saved = await persistSmartFlashcard(candidate);
        pool.push(saved);
        created.push(saved);
      }
      return { created, skippedDuplicates };
    },
    [customGuidelines, customTrials, persistSmartFlashcard, uploadedDocuments, user]
  );

  const reviewSmartFlashcard = useCallback(
    async (cardId: string, rating: FlashcardRecallRating) => {
      const card = smartFlashcardsRef.current.find((c) => c.id === cardId);
      if (!card) return;

      const nowMs = Date.now();
      const prevState = card.srs.state;
      const { nextSrs, scheduledDays } = scheduleFlashcardFSRS(card.srs, rating, nowMs);
      const updatedCard: SmartFlashcard = {
        ...card,
        srs: nextSrs,
        updatedAtMs: nowMs,
      };
      await persistSmartFlashcard(updatedCard);

      // Keep legacy flashcardMastery synchronized for curated baseline compatibility
      const legacyMastery: 'learning' | 'reviewing' | 'mastered' =
        rating === 'again'
          ? 'learning'
          : scheduledDays >= 10 || rating === 'easy'
          ? 'mastered'
          : 'reviewing';
      setFlashcardMastery((prev) => ({ ...prev, [card.id]: legacyMastery }));
      if (user && user.emailVerified) {
        const safeId = sanitizeId(card.id);
        const legacyPath = `users/${user.uid}/flashcardProgress/${safeId}`;
        try {
          const snap = await getDoc(doc(db, legacyPath));
          if (snap.exists()) {
            await updateDoc(doc(db, legacyPath), {
              mastery: legacyMastery,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, legacyPath), {
              userId: user.uid,
              cardId: safeId,
              mastery: legacyMastery,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch {
          // Non-fatal compatibility sync
        }
      }

      // Append review completion history (using user local calendar date)
      const localDateKey = getLocalDateKey(new Date(nowMs));
      const reviewId = sanitizeId(`fcr_${nowMs}_${Math.random().toString(36).slice(2, 6)}`);
      const reviewLog: FlashcardReviewLog = {
        id: reviewId,
        userId: user?.uid || 'guest',
        cardId: updatedCard.id,
        topic: updatedCard.topic,
        rating,
        localDateKey,
        reviewedAtMs: nowMs,
        previousState: prevState,
        nextState: nextSrs.state,
        scheduledDays,
      };
      setFlashcardReviewLogs((prev) => [reviewLog, ...prev]);

      // Update local-tz study streak
      const { nextStreak, today } = computeUpdatedStreak();
      setStudyStreak(nextStreak);
      setLastActiveDate(today);
      if (!user) {
        try {
          localStorage.setItem(
            LS_STREAK,
            JSON.stringify({ streak: nextStreak, lastDate: today })
          );
        } catch {
          // ignore
        }
      }

      if (user && user.emailVerified) {
        const revPath = `users/${user.uid}/flashcardReviews/${reviewId}`;
        try {
          await ensureUserProfile(user);
          await setDoc(doc(db, revPath), {
            id: reviewId,
            userId: user.uid,
            cardId: updatedCard.id,
            topic: updatedCard.topic.slice(0, 100),
            rating,
            localDateKey,
            reviewedAtMs: nowMs,
            previousState: prevState,
            nextState: nextSrs.state,
            scheduledDays,
            createdAt: serverTimestamp(),
          });
          await updateDoc(doc(db, 'users', user.uid), {
            studyStreak: nextStreak,
            lastActiveDate: today,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, revPath);
        }
      }
    },
    [computeUpdatedStreak, ensureUserProfile, persistSmartFlashcard, user]
  );

  const toggleSmartFlashcardBookmark = useCallback(
    async (cardId: string) => {
      const card = smartFlashcardsRef.current.find((c) => c.id === cardId);
      if (!card) return;
      await persistSmartFlashcard({ ...card, bookmarked: !card.bookmarked });
    },
    [persistSmartFlashcard]
  );

  const updateSmartFlashcardNotes = useCallback(
    async (cardId: string, notes: string) => {
      const card = smartFlashcardsRef.current.find((c) => c.id === cardId);
      if (!card) return;
      await persistSmartFlashcard({ ...card, personalNotes: notes.slice(0, 2000) });
    },
    [persistSmartFlashcard]
  );

  const verifyAiDraftFlashcard = useCallback(
    async (
      cardId: string,
      edits?: { front?: string; conciseAnswer?: string; detailedExplanation?: string }
    ) => {
      const card = smartFlashcardsRef.current.find((c) => c.id === cardId);
      if (!card) return;
      const reviewer = user?.email || user?.uid || 'Local Trainee Review';
      await persistSmartFlashcard({
        ...card,
        ...(edits?.front ? { front: edits.front.trim().slice(0, 1000) } : {}),
        ...(edits?.conciseAnswer ? { conciseAnswer: edits.conciseAnswer.trim().slice(0, 1200) } : {}),
        ...(edits?.detailedExplanation
          ? { detailedExplanation: edits.detailedExplanation.trim().slice(0, 4000) }
          : {}),
        verificationStatus: 'Verified & Approved',
        reviewedBy: reviewer,
      });
    },
    [persistSmartFlashcard, user]
  );

  const verifyFlashcardGuidelineUpdate = useCallback(
    async (
      cardId: string,
      action: 'keep_confirmed' | 'adopt_updated',
      updatedGuideline?: GuidelineItem
    ) => {
      const card = smartFlashcardsRef.current.find((c) => c.id === cardId);
      if (!card) return;
      const reviewer = user?.email || user?.uid || 'Human Review';
      const targetG =
        updatedGuideline ||
        (card.guidelineFlag?.updatedGuidelineId
          ? guidelines.find((g) => g.id === card.guidelineFlag?.updatedGuidelineId)
          : undefined);

      if (action === 'adopt_updated' && targetG) {
        const recSummary = targetG.keyRecommendations[0]?.recommendation || targetG.latestUpdate;
        await persistSmartFlashcard({
          ...card,
          guidelineId: targetG.id,
          guidelineAnchor: `${targetG.title} (${targetG.version || targetG.publicationYear})`.slice(0, 300),
          evidenceVersion: targetG.version || targetG.publicationYear,
          detailedExplanation: `${card.detailedExplanation}\n\n[Verified Guideline Update — ${targetG.title} (${targetG.version || targetG.publicationYear})]:\n${recSummary}`.slice(0, 4000),
          verificationStatus: 'Verified & Approved',
          reviewedBy: reviewer,
          guidelineFlag: null,
        });
      } else {
        await persistSmartFlashcard({
          ...card,
          ...(targetG
            ? {
                guidelineId: targetG.id,
                evidenceVersion: targetG.version || targetG.publicationYear,
              }
            : {}),
          verificationStatus: 'Verified & Approved',
          reviewedBy: reviewer,
          guidelineFlag: null,
        });
      }
    },
    [guidelines, persistSmartFlashcard, user]
  );

  const deleteSmartFlashcard = useCallback(
    async (cardId: string) => {
      const safeId = sanitizeCardId(cardId);
      const next = { ...storedSmartFlashcardsRef.current };
      delete next[safeId];
      storedSmartFlashcardsRef.current = next;
      setStoredSmartFlashcards(next);
      if (user && user.emailVerified) {
        const path = `users/${user.uid}/flashcards/${safeId}`;
        try {
          await deleteDoc(doc(db, path));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      }
    },
    [user]
  );

  const saveRevisionPlan = useCallback(
    async (updates: Partial<Omit<PersonalRevisionPlan, 'id' | 'userId' | 'updatedAtMs'>>) => {
      const cur = revisionPlanRef.current;
      // Keep completedTaskKeysByDate trimmed to recent 30 date keys so Firestore map stays compact
      const rawMap = updates.completedTaskKeysByDate ?? cur.completedTaskKeysByDate;
      const trimmedEntries = Object.entries(rawMap)
        .sort(([a], [b]) => b.localeCompare(a))
        .slice(0, 30);
      const cleanMap = Object.fromEntries(trimmedEntries);

      const nextPlan: PersonalRevisionPlan = {
        ...cur,
        ...updates,
        id: 'active',
        userId: user?.uid || 'guest',
        dailyStudyMinutes: Math.max(10, Math.min(600, Math.round(updates.dailyStudyMinutes ?? cur.dailyStudyMinutes))),
        dailyFlashcardGoal: Math.max(1, Math.min(500, Math.round(updates.dailyFlashcardGoal ?? cur.dailyFlashcardGoal))),
        dailyQuestionGoal: Math.max(1, Math.min(300, Math.round(updates.dailyQuestionGoal ?? cur.dailyQuestionGoal))),
        preferredTopics: (updates.preferredTopics ?? cur.preferredTopics).slice(0, 26),
        completedTaskKeysByDate: cleanMap,
        updatedAtMs: Date.now(),
      };
      revisionPlanRef.current = nextPlan;
      setRevisionPlan(nextPlan);

      if (user && user.emailVerified) {
        const planPath = `users/${user.uid}/revisionPlans/active`;
        try {
          await ensureUserProfile(user);
          const snap = await getDoc(doc(db, planPath));
          const mutablePayload = {
            targetExamDate: nextPlan.targetExamDate.slice(0, 32),
            dailyStudyMinutes: nextPlan.dailyStudyMinutes,
            dailyFlashcardGoal: nextPlan.dailyFlashcardGoal,
            dailyQuestionGoal: nextPlan.dailyQuestionGoal,
            preferredTopics: nextPlan.preferredTopics,
            intensity: nextPlan.intensity,
            completedTaskKeysByDate: nextPlan.completedTaskKeysByDate,
          };
          if (snap.exists()) {
            await updateDoc(doc(db, planPath), {
              ...mutablePayload,
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(doc(db, planPath), {
              id: 'active',
              userId: user.uid,
              ...mutablePayload,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, planPath);
        }
      }
    },
    [ensureUserProfile, user]
  );

  const toggleRevisionTaskDone = useCallback(
    async (dateKey: string, taskKey: string) => {
      const cur = revisionPlanRef.current;
      const existing = cur.completedTaskKeysByDate[dateKey] || [];
      const nextForDate = existing.includes(taskKey)
        ? existing.filter((k) => k !== taskKey)
        : [...existing, taskKey];
      await saveRevisionPlan({
        completedTaskKeysByDate: {
          ...cur.completedTaskKeysByDate,
          [dateKey]: nextForDate,
        },
      });
    },
    [saveRevisionPlan]
  );

  // Admin writes
  const saveCustomQuestion = useCallback(
    async (q: Question) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(q.id);
      const path = `questions/${id}`;
      const cleanLabs = (q.labs || [])
        .filter((l) => l && l.parameter.trim())
        .slice(0, 20)
        .map((l) => ({
          parameter: l.parameter.trim().slice(0, 120),
          value: (l.value || '').trim().slice(0, 120),
          referenceRange: (l.referenceRange || '').trim().slice(0, 120),
          ...(l.flag ? { flag: l.flag } : {}),
        }));
      const cleanGuidelineRefs = (q.guidelineReferences || [])
        .map((s) => s.trim().slice(0, 300))
        .filter(Boolean)
        .slice(0, 20);
      const cleanTrialRefs = (q.clinicalTrialReferences || [])
        .map((s) => s.trim().slice(0, 300))
        .filter(Boolean)
        .slice(0, 20);

      const resolvedStatus: QuestionVerificationStatus =
        q.isAiGenerated === true &&
        q.verificationStatus !== 'Verified & Approved' &&
        q.verificationStatus !== 'Needs Expert Review'
          ? 'AI-Generated Draft'
          : q.verificationStatus || 'Needs Expert Review';
      const resolvedPublished =
        q.isAiGenerated === true && resolvedStatus !== 'Verified & Approved'
          ? false
          : q.published !== false;
      const resolvedReviewedBy =
        resolvedStatus === 'Verified & Approved'
          ? (q.reviewedBy || user.email || user.uid).slice(0, 150)
          : !q.isAiGenerated && q.reviewedBy?.trim()
          ? q.reviewedBy.trim().slice(0, 150)
          : '';

      const cleanProvenance = (q.evidenceProvenance || []).slice(0, 15).map((ev) => ({
        id: String(ev.id || '').slice(0, 128),
        title: String(ev.title || '').slice(0, 300),
        sourceType: ev.sourceType,
        publicationStatus: ev.publicationStatus,
        year: String(ev.year || '').slice(0, 20),
        publisher: String(ev.publisher || '').slice(0, 150),
        url: String(ev.url || '').slice(0, 500),
        doiOrPmid: String(ev.doiOrPmid || '').slice(0, 200),
        lastReviewedDate: String(ev.lastReviewedDate || '').slice(0, 32),
      }));

      const cleanHistory = (q.approvalHistory || []).slice(0, 25).map((h) => ({
        action: h.action,
        actorEmail: String(h.actorEmail || '').slice(0, 150),
        actorUid: String(h.actorUid || '').slice(0, 128),
        timestampIso: String(h.timestampIso || '').slice(0, 40),
        evidenceVersion: String(h.evidenceVersion || '').slice(0, 40),
        notes: String(h.notes || '').slice(0, 500),
      }));

      const cleanQc = q.qualityReport
        ? {
            passed: Boolean(q.qualityReport.passed),
            passedCount: Number(q.qualityReport.passedCount || 0),
            totalChecks: Number(q.qualityReport.totalChecks || 0),
            warnings: (q.qualityReport.warnings || []).slice(0, 20).map((s) => String(s).slice(0, 300)),
            errors: (q.qualityReport.errors || []).slice(0, 20).map((s) => String(s).slice(0, 300)),
            duplicateScore: Number(q.qualityReport.duplicateScore || 0),
            ...(q.qualityReport.nearestExistingId
              ? { nearestExistingId: String(q.qualityReport.nearestExistingId).slice(0, 128) }
              : {}),
            verifiedCitations: (q.qualityReport.verifiedCitations || [])
              .slice(0, 20)
              .map((s) => String(s).slice(0, 150)),
            checks: (q.qualityReport.checks || []).slice(0, 12).map((c) => ({
              name: String(c.name || '').slice(0, 100),
              status: c.status,
              message: String(c.message || '').slice(0, 300),
            })),
          }
        : undefined;

      const basePayload = {
        topic: q.topic.slice(0, 100),
        subtopic: (q.subtopic || q.topic).trim().slice(0, 150),
        difficulty: q.difficulty,
        stem: q.stem.trim().slice(0, 4000),
        labs: cleanLabs,
        options: q.options.map((o) => o.trim().slice(0, 600)),
        correctIndex: q.correctIndex,
        explanation: {
          correctRationale: (q.explanation.correctRationale || '').trim(),
          optionBreakdowns: q.explanation.optionBreakdowns.map((b) => (b || '').trim()),
          pathophysiology: (q.explanation.pathophysiology || '').trim(),
          clinicalReasoning: (q.explanation.clinicalReasoning || '').trim(),
          kdigoRecommendation: (q.explanation.kdigoRecommendation || '').trim(),
          europeanAndAmericanGuidelines: (q.explanation.europeanAndAmericanGuidelines || '').trim(),
          supportingTrials: (q.explanation.supportingTrials || '').trim(),
          examPearls: (q.explanation.examPearls || []).map((p) => p.trim()).filter(Boolean),
          takeHomeMessage: (q.explanation.takeHomeMessage || '').trim(),
          references: (q.explanation.references || []).map((r) => ({
            citation: (r.citation || '').trim(),
            year: (r.year || '').trim(),
            doiOrPmid: (r.doiOrPmid || '').trim(),
            url: (r.url || '').trim(),
          })),
        },
        guidelineReferences: cleanGuidelineRefs,
        clinicalTrialReferences: cleanTrialRefs,
        lastReviewedDate: (q.lastReviewedDate || getTodayKey()).slice(0, 32),
        verificationStatus: resolvedStatus,
        reviewedBy: resolvedReviewedBy,
        reviewNotes: (q.reviewNotes || '').slice(0, 1000),
        published: resolvedPublished,
        isAiGenerated: Boolean(q.isAiGenerated),
        ...(q.evidenceVersion ? { evidenceVersion: String(q.evidenceVersion).slice(0, 40) } : {}),
        ...(q.generationMetadata
          ? {
              generationMetadata: {
                model: String(q.generationMetadata.model || '').slice(0, 80),
                generatedAtIso: String(q.generationMetadata.generatedAtIso || '').slice(0, 40),
                topic: String(q.generationMetadata.topic || q.topic).slice(0, 100),
                subtopic: String(q.generationMetadata.subtopic || '').slice(0, 150),
                difficulty: q.generationMetadata.difficulty || q.difficulty,
                requestedCount: Number(q.generationMetadata.requestedCount || 1),
                evidenceFilter: String(q.generationMetadata.evidenceFilter || '').slice(0, 80),
                clinicalFocus: String(q.generationMetadata.clinicalFocus || '').slice(0, 400),
                generatorRequestId: String(q.generationMetadata.generatorRequestId || '').slice(0, 128),
                ...(q.generationMetadata.curriculumDomainId
                  ? {
                      curriculumDomainId: String(
                        q.generationMetadata.curriculumDomainId
                      ).slice(0, 80),
                    }
                  : {}),
                ...(q.generationMetadata.questionType
                  ? { questionType: q.generationMetadata.questionType }
                  : {}),
                ...(q.generationMetadata.learningObjective
                  ? {
                      learningObjective: String(
                        q.generationMetadata.learningObjective
                      ).slice(0, 300),
                    }
                  : {}),
              },
            }
          : {}),
        ...(cleanProvenance.length > 0 ? { evidenceProvenance: cleanProvenance } : {}),
        ...(cleanQc ? { qualityReport: cleanQc } : {}),
        ...(cleanHistory.length > 0 ? { approvalHistory: cleanHistory } : {}),
      };

      try {
        const existingSnap = await getDoc(doc(db, path));
        if (existingSnap.exists()) {
          await updateDoc(doc(db, path), {
            ...basePayload,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(doc(db, path), {
            id,
            ...basePayload,
            createdBy: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        const localUpdated: Question = {
          ...q,
          id,
          verificationStatus: resolvedStatus,
          published: resolvedPublished,
          reviewedBy: resolvedReviewedBy || undefined,
          lastReviewedDate: basePayload.lastReviewedDate,
          reviewNotes: basePayload.reviewNotes,
          isCustom: true,
        };
        setDeletedQuestionIds((prev) => {
          if (!prev.has(id)) return prev;
          const next = new Set(prev);
          next.delete(id);
          deletedQuestionIdsRef.current = next;
          return next;
        });
        setCustomQuestions((prev) => {
          const next = { ...prev, [id]: localUpdated };
          customQuestionsRef.current = next;
          return next;
        });
        invalidateFirestoreQuestionCache(user.uid);
        syncSummaryEntryWithQuestion(localUpdated);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [isAdmin, syncSummaryEntryWithQuestion, user]
  );

  const persistNewAiQuestionDraft = useCallback(
    async (question: Question): Promise<Question> => {
      if (!user || !user.emailVerified || !isAdmin) {
        throw new Error('Verified administrator sign-in required to save new AI question drafts.');
      }
      const draftId = typeof question.id === 'string' ? question.id : '';
      const knownIndexHit = questionBankSummary?.index?.some((item) => item.id === draftId);
      const existsInStaticOrServer =
        !firestoreAuthoritative &&
        (staticQuestionsById.has(draftId) || Boolean(serverBankQuestionsRef.current[draftId]));
      if (
        draftId &&
        (existsInStaticOrServer ||
          Boolean(customQuestionsRef.current[draftId]) ||
          knownIndexHit)
      ) {
        throw new DuplicateDraftIdError(draftId);
      }

      try {
        const result = await persistNewAiQuestionDraftToFirestore({
          question,
          authorUid: user.uid,
          emailVerified: Boolean(user.emailVerified),
          isAdminAuthorized: isAdmin,
        });
        setDeletedQuestionIds((prev) => {
          if (!prev.has(result.savedQuestion.id)) return prev;
          const next = new Set(prev);
          next.delete(result.savedQuestion.id);
          deletedQuestionIdsRef.current = next;
          return next;
        });
        setCustomQuestions((prev) => {
          const next = { ...prev, [result.savedQuestion.id]: result.savedQuestion };
          customQuestionsRef.current = next;
          return next;
        });
        invalidateFirestoreQuestionCache(user.uid);
        syncSummaryEntryWithQuestion(result.savedQuestion);
        return result.savedQuestion;
      } catch (err) {
        if (
          err instanceof DuplicateDraftIdError ||
          err instanceof DraftSchemaValidationError ||
          err instanceof DraftSizeLimitError ||
          err instanceof DraftDurabilityVerificationError
        ) {
          throw err;
        }
        return handleFirestoreError(err, OperationType.CREATE, `questions/${draftId}`);
      }
    },
    [
      firestoreAuthoritative,
      isAdmin,
      questionBankSummary,
      staticQuestionsById,
      syncSummaryEntryWithQuestion,
      user,
    ]
  );

  const commitSpecialistQuestionReview = useCallback(
    async (params: {
      question: Question;
      decision: SpecialistReviewDecision;
      notes?: string;
      expectedUpdatedAtMs?: number | null;
      expectedApprovalHistoryLength?: number;
    }): Promise<SpecialistCommitResult> => {
      if (!user || !user.emailVerified || !isAdmin) {
        throw new SpecialistApprovalRuleError(
          'Verified administrator authentication session is required for specialist review.'
        );
      }

      try {
        const result = await commitSpecialistQuestionDecisionToFirestore({
          question: params.question,
          decision: params.decision,
          reviewer: {
            uid: user.uid,
            email: user.email || '',
            emailVerified: Boolean(user.emailVerified),
            isAdminAuthorized: isAdmin,
          },
          notes: params.notes,
          expectedUpdatedAtMs: params.expectedUpdatedAtMs,
          expectedApprovalHistoryLength:
            params.expectedApprovalHistoryLength ??
            (Array.isArray(params.question.approvalHistory)
              ? params.question.approvalHistory.length
              : undefined),
        });

        setCustomQuestions((prev) => {
          const next = {
            ...prev,
            [result.savedQuestion.id]: result.savedQuestion,
          };
          customQuestionsRef.current = next;
          return next;
        });
        invalidateFirestoreQuestionCache(user.uid);
        syncSummaryEntryWithQuestion(result.savedQuestion);

        return result;
      } catch (err) {
        if (
          err instanceof ConcurrentQuestionEditError ||
          err instanceof SpecialistApprovalRuleError ||
          err instanceof SpecialistDurabilityVerificationError ||
          err instanceof DraftSchemaValidationError ||
          err instanceof DraftSizeLimitError
        ) {
          throw err;
        }
        return handleFirestoreError(
          err,
          OperationType.WRITE,
          `questions/${sanitizeId(params.question.id)}`
        );
      }
    },
    [isAdmin, user]
  );

  const seedBaselineQuestionsToFirestore = useCallback(async (): Promise<{
    seeded: number;
    skipped: number;
  }> => {
    if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
    let seeded = 0;
    let skipped = 0;
    for (const q of INITIAL_QUESTIONS) {
      const id = sanitizeId(q.id);
      const path = `questions/${id}`;
      try {
        const existingSnap = await getDoc(doc(db, path));
        if (existingSnap.exists()) {
          skipped++;
          continue;
        }
        await saveCustomQuestion({
          ...q,
          published: q.published !== false,
          verificationStatus: q.verificationStatus || 'Needs Expert Review',
          lastReviewedDate: q.lastReviewedDate || getTodayKey(),
        });
        seeded++;
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    }
    return { seeded, skipped };
  }, [isAdmin, saveCustomQuestion, user]);

  const deleteCustomQuestion = useCallback(
    async (questionId: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(questionId);
      try {
        await deleteDoc(doc(db, 'questions', id));
        setDeletedQuestionIds((prev) => {
          const next = new Set(prev);
          next.add(id);
          deletedQuestionIdsRef.current = next;
          return next;
        });
        setCustomQuestions((prev) => {
          const next = { ...prev };
          delete next[id];
          customQuestionsRef.current = next;
          return next;
        });
        invalidateFirestoreQuestionCache(user.uid);
        removeQuestionFromSummary(id);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `questions/${id}`);
      }
    },
    [isAdmin, removeQuestionFromSummary, user]
  );

  const saveCaseAttempt = useCallback(
    async (
      input: Omit<CaseAttempt, 'userId' | 'createdAtMs' | 'updatedAtMs'>
    ): Promise<CaseAttempt> => {
      const caseId = sanitizeId(input.caseId);
      const now = Date.now();
      const prev = caseAttemptsRef.current[caseId];
      const computedRubric = aggregateCaseRubric(input.stageThreads);
      const rubricScores =
        computedRubric.weightedTotal > 0 ? computedRubric : input.rubricScores || { ...EMPTY_RUBRIC };
      const overallScore = Number(rubricScores.weightedTotal || 0);

      const cleanCompletedStages = Array.from(
        new Set(
          (input.completedStages || [])
            .map((n) => Math.round(Number(n)))
            .filter((n) => Number.isFinite(n) && n >= 1 && n <= 6)
        )
      ).slice(0, 6);
      const cleanRevealedStages = Array.from(
        new Set(
          (input.revealedStages || [])
            .map((n) => Math.round(Number(n)))
            .filter((n) => Number.isFinite(n) && n >= 1 && n <= 6)
        )
      ).slice(0, 6);

      const fullAttempt: CaseAttempt = {
        ...input,
        caseId,
        completedStages: cleanCompletedStages,
        revealedStages: cleanRevealedStages,
        userId: user && user.emailVerified ? user.uid : 'guest',
        rubricScores,
        overallScore,
        createdAtMs: prev?.createdAtMs ?? now,
        updatedAtMs: now,
      };

      const nextMap = { ...caseAttemptsRef.current, [caseId]: fullAttempt };
      caseAttemptsRef.current = nextMap;
      setCaseAttempts(nextMap);

      if (user && user.emailVerified) {
        const uid = user.uid;
        const path = `users/${uid}/caseAttempts/${caseId}`;
        const cleanThreads = stripUndefined(input.stageThreads || {});
        const cleanDrafts: Record<string, string> = {};
        for (const [k, v] of Object.entries(input.stageDrafts || {})) {
          if (typeof v === 'string') cleanDrafts[k] = v.slice(0, 8000);
        }

        const mutableFields = {
          caseTitle: (input.caseTitle || 'Clinical Case').slice(0, 240),
          topic: (input.topic || 'Chronic kidney disease').slice(0, 100),
          difficulty: input.difficulty,
          unlockedStage: Math.max(1, Math.min(6, Math.round(Number(input.unlockedStage) || 1))),
          completedStages: cleanCompletedStages,
          revealedStages: cleanRevealedStages,
          stageThreads: cleanThreads,
          stageDrafts: cleanDrafts,
          rubricScores: stripUndefined(rubricScores),
          overallScore: Math.max(0, Math.min(100, Math.round(overallScore))),
          learningObjectives: (input.learningObjectives || [])
            .slice(0, 12)
            .map((o) => String(o).slice(0, 400)),
          status: input.status === 'completed' ? 'completed' : 'in_progress',
          updatedAt: serverTimestamp(),
        };

        // Serialize Firestore writes per caseId so debounced draft saves & stage submissions never race getDoc+setDoc
        const priorWrite = caseWriteChainsRef.current.get(caseId) || Promise.resolve();
        const nextWrite = priorWrite
          .catch(() => undefined)
          .then(async () => {
            await ensureUserProfile(user);
            const docRef = doc(db, path);
            const existingSnap = await getDoc(docRef);
            if (existingSnap.exists()) {
              const existingData = existingSnap.data();
              if (existingData.status === 'completed') {
                // Preserve completed status & completedStages per Firestore immutability rule
                await updateDoc(docRef, {
                  caseTitle: mutableFields.caseTitle,
                  learningObjectives: mutableFields.learningObjectives,
                  stageThreads: mutableFields.stageThreads,
                  stageDrafts: mutableFields.stageDrafts,
                  revealedStages: mutableFields.revealedStages,
                  rubricScores: mutableFields.rubricScores,
                  overallScore: mutableFields.overallScore,
                  updatedAt: serverTimestamp(),
                });
              } else {
                await updateDoc(docRef, mutableFields);
              }
            } else {
              await setDoc(docRef, {
                userId: uid,
                caseId,
                ...mutableFields,
                createdAt: serverTimestamp(),
              });
            }
          });

        caseWriteChainsRef.current.set(caseId, nextWrite);
        try {
          await nextWrite;
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      }

      return fullAttempt;
    },
    [ensureUserProfile, user]
  );

  const resetCaseAttempt = useCallback(
    async (rawCaseId: string) => {
      const caseId = sanitizeId(rawCaseId);
      const next = { ...caseAttemptsRef.current };
      delete next[caseId];
      caseAttemptsRef.current = next;
      setCaseAttempts(next);

      if (user && user.emailVerified) {
        const path = `users/${user.uid}/caseAttempts/${caseId}`;
        try {
          await deleteDoc(doc(db, path));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, path);
        }
      }
    },
    [user]
  );

  const saveCustomClinicalCase = useCallback(
    async (c: ClinicalCase) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(c.id);
      const path = `clinicalCases/${id}`;

      const verificationStatus: QuestionVerificationStatus =
        c.verificationStatus || (c.isAiGenerated ? 'AI-Generated Draft' : 'Needs Expert Review');

      if (c.isAiGenerated && verificationStatus === 'Verified & Approved' && !c.reviewedBy?.trim()) {
        throw new Error(
          'AI-generated clinical cases require explicit human medical reviewer attribution before approval.'
        );
      }

      const published =
        c.isAiGenerated && verificationStatus !== 'Verified & Approved' ? false : c.published === true;

      try {
        const existingSnap = await getDoc(doc(db, path));
        const cleanStages = stripUndefined((c.stages || []).slice(0, 6));
        const cleanCitations = stripUndefined((c.evidenceCitations || []).slice(0, 20));
        const baseFields = {
          id,
          title: c.title.trim().slice(0, 300),
          topic: c.topic,
          difficulty: c.difficulty,
          patientSummary: c.patientSummary.trim().slice(0, 4000),
          guidelineAnchor: c.guidelineAnchor.trim().slice(0, 400),
          stages: cleanStages,
          learningObjectives: (c.learningObjectives || [])
            .slice(0, 12)
            .map((o) => String(o).slice(0, 400)),
          isAiGenerated: Boolean(c.isAiGenerated),
          verificationStatus,
          reviewedBy: (c.reviewedBy || '').slice(0, 150),
          lastReviewedDate: (c.lastReviewedDate || getTodayKey()).slice(0, 32),
          reviewNotes: (c.reviewNotes || '').slice(0, 1000),
          evidenceCitations: cleanCitations,
          unverifiedEvidenceNotes: (c.unverifiedEvidenceNotes || [])
            .slice(0, 20)
            .map((n) => String(n).slice(0, 400)),
          published,
          updatedAt: serverTimestamp(),
        };

        if (existingSnap.exists()) {
          const { id: _omitId, ...updateFields } = baseFields;
          void _omitId;
          await updateDoc(doc(db, path), updateFields);
        } else {
          await setDoc(doc(db, path), {
            ...baseFields,
            createdBy: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [isAdmin, user]
  );

  const deleteCustomClinicalCase = useCallback(
    async (rawCaseId: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(rawCaseId);
      const path = `clinicalCases/${id}`;
      try {
        await deleteDoc(doc(db, path));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, path);
      }
    },
    [isAdmin, user]
  );

  const addAdminReviewer = useCallback(
    async (uidInput: string, emailInput: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const uid = sanitizeId(uidInput);
      const email = emailInput.trim().slice(0, 256);
      if (!uid || !email.includes('@')) {
        throw new Error('Provide a valid Firebase UID and email address.');
      }
      const path = `admins/${uid}`;
      try {
        await setDoc(doc(db, path), {
          uid,
          email,
          grantedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [isAdmin, user]
  );

  const removeAdminReviewer = useCallback(
    async (uidInput: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const uid = sanitizeId(uidInput);
      try {
        await deleteDoc(doc(db, 'admins', uid));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `admins/${uid}`);
      }
    },
    [isAdmin, user]
  );

  const saveCustomGuideline = useCallback(
    async (g: GuidelineItem) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(g.id);
      const path = `guidelines/${id}`;
      const cleanRecs = (g.keyRecommendations || [])
        .slice(0, 25)
        .map((r) =>
          stripUndefined({
            recommendation: String(r.recommendation || '').slice(0, 1000),
            grade: String(r.grade || 'Published').slice(0, 80),
            ...(r.sectionRef ? { sectionRef: String(r.sectionRef).slice(0, 120) } : {}),
          })
        );
      const cleanChanges = (g.changesFromPrevious || [])
        .slice(0, 20)
        .map((c) => String(c || '').slice(0, 500))
        .filter(Boolean);
      const cleanHistory = (g.versionHistory || []).slice(0, 25).map((vh) =>
        stripUndefined({
          version: String(vh.version || g.publicationYear).slice(0, 80),
          status: vh.status,
          publicationYear: String(vh.publicationYear || g.publicationYear).slice(0, 32),
          ...(vh.exactPublicationDate
            ? { exactPublicationDate: String(vh.exactPublicationDate).slice(0, 40) }
            : {}),
          summaryOfChanges: String(vh.summaryOfChanges || '').slice(0, 500),
          recordedAtIso: String(vh.recordedAtIso || new Date().toISOString()).slice(0, 40),
          ...(vh.approvedBy ? { approvedBy: String(vh.approvedBy).slice(0, 150) } : {}),
        })
      );

      const mutableFields = stripUndefined({
        title: (g.title || 'Guideline').slice(0, 300),
        organization: (g.organization || 'KDIGO').slice(0, 120),
        region: g.region,
        domain: (g.domain || 'Nephrology').slice(0, 120),
        publicationYear: (g.publicationYear || new Date().getFullYear().toString()).slice(0, 32),
        ...(g.exactPublicationDate
          ? { exactPublicationDate: g.exactPublicationDate.slice(0, 40) }
          : {}),
        ...(g.version ? { version: g.version.slice(0, 80) } : {}),
        status: g.status,
        summary: (g.keyRecommendations[0]?.recommendation || g.title || 'Guideline summary').slice(
          0,
          4000
        ),
        sourceUrl: (g.sourceUrl || '').slice(0, 500),
        ...(g.doiOrPmid ? { doiOrPmid: g.doiOrPmid.slice(0, 200) } : {}),
        ...(g.lastCheckedAt ? { lastCheckedAt: g.lastCheckedAt.slice(0, 40) } : {}),
        ...(g.discoveredAt ? { discoveredAt: g.discoveredAt.slice(0, 40) } : {}),
        ...(g.fullTextStatus ? { fullTextStatus: g.fullTextStatus } : {}),
        ...(g.licensingStatus ? { licensingStatus: g.licensingStatus.slice(0, 300) } : {}),
        medicalVerificationStatus: g.medicalVerificationStatus || 'Verified & Approved',
        ...(g.reviewedBy ? { reviewedBy: g.reviewedBy.slice(0, 150) } : {}),
        ...(g.supersedesId ? { supersedesId: sanitizeId(g.supersedesId) } : {}),
        ...(g.supersededById ? { supersededById: sanitizeId(g.supersededById) } : {}),
        changesFromPrevious: cleanChanges,
        keyRecommendations: cleanRecs,
        versionHistory: cleanHistory,
        published: true,
        updatedAt: serverTimestamp(),
      });

      try {
        const existingSnap = await getDoc(doc(db, path));
        if (existingSnap.exists()) {
          await updateDoc(doc(db, path), mutableFields);
        } else {
          await setDoc(doc(db, path), {
            id,
            ...mutableFields,
            createdBy: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [isAdmin, user]
  );

  const saveCustomTrial = useCallback(
    async (t: ClinicalTrial) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(t.id);
      const path = `trials/${id}`;
      const mutableFields = stripUndefined({
        name: (t.name || 'Clinical Trial').slice(0, 200),
        year: (t.year || new Date().getFullYear().toString()).slice(0, 20),
        ...(t.publicationDate ? { publicationDate: t.publicationDate.slice(0, 40) } : {}),
        journal: (t.journal || 'Peer-Reviewed Journal').slice(0, 200),
        domain: (t.domain || 'Nephrology').slice(0, 120),
        evidenceStatus: t.evidenceStatus,
        summary: (t.mainResults || t.name || 'Clinical trial summary').slice(0, 4000),
        doiOrPmid: (t.doiOrPmid || '').slice(0, 200),
        sourceUrl: (t.sourceUrl || '').slice(0, 500),
        ...(t.discoveredAt ? { discoveredAt: t.discoveredAt.slice(0, 40) } : {}),
        ...(t.lastCheckedAt ? { lastCheckedAt: t.lastCheckedAt.slice(0, 40) } : {}),
        medicalVerificationStatus: t.medicalVerificationStatus || 'Verified & Approved',
        ...(t.reviewedBy ? { reviewedBy: t.reviewedBy.slice(0, 150) } : {}),
        ...(t.retractionOrCorrectionNote
          ? { retractionOrCorrectionNote: t.retractionOrCorrectionNote.slice(0, 1000) }
          : {}),
        published: true,
        updatedAt: serverTimestamp(),
      });

      try {
        const existingSnap = await getDoc(doc(db, path));
        if (existingSnap.exists()) {
          await updateDoc(doc(db, path), mutableFields);
        } else {
          await setDoc(doc(db, path), {
            id,
            ...mutableFields,
            createdBy: user.uid,
            createdAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [isAdmin, user]
  );

  const syncEvidenceCheckToFirestore = useCallback(
    async (payload: {
      log: EvidenceCheckLog;
      impactReviews: QuestionImpactReview[];
      notifications: AdminNotification[];
      newGuidelines?: GuidelineItem[];
      newTrials?: ClinicalTrial[];
    }) => {
      if (!user || !isAdmin) return;
      const logId = sanitizeId(payload.log.id);
      try {
        await setDoc(doc(db, 'evidenceSyncLogs', logId), {
          id: logId,
          checkedAtIso: payload.log.checkedAtIso.slice(0, 40),
          trigger: payload.log.trigger,
          triggeredBy: payload.log.triggeredBy.slice(0, 150),
          sourcesChecked: Math.max(0, Math.min(100, payload.log.sourcesChecked)),
          sourcesSucceeded: Math.max(0, Math.min(100, payload.log.sourcesSucceeded)),
          sourcesFailed: Math.max(0, Math.min(100, payload.log.sourcesFailed)),
          newGuidelinesCount: Math.max(0, Math.min(500, payload.log.newGuidelinesCount)),
          updatedGuidelinesCount: Math.max(0, Math.min(500, payload.log.updatedGuidelinesCount)),
          newTrialsCount: Math.max(0, Math.min(500, payload.log.newTrialsCount)),
          questionsFlaggedCount: Math.max(0, Math.min(5000, payload.log.questionsFlaggedCount)),
          summary: (payload.log.summary || 'Evidence check completed.').slice(0, 2000),
          sourceOutcomes: (payload.log.sourceOutcomes || []).slice(0, 25).map((so) =>
            stripUndefined({
              sourceId: String(so.sourceId || '').slice(0, 100),
              sourceName: String(so.sourceName || '').slice(0, 150),
              status: so.status,
              ...(typeof so.httpStatus === 'number' ? { httpStatus: so.httpStatus } : {}),
              itemsRetrieved: Number(so.itemsRetrieved || 0),
              ...(so.errorMessage ? { errorMessage: String(so.errorMessage).slice(0, 300) } : {}),
            })
          ),
          createdBy: user.uid,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `evidenceSyncLogs/${logId}`);
      }

      for (const notif of payload.notifications) {
        const notifId = sanitizeId(notif.id);
        const notifPath = `adminNotifications/${notifId}`;
        try {
          const existing = await getDoc(doc(db, notifPath));
          if (!existing.exists()) {
            await setDoc(doc(db, notifPath), {
              id: notifId,
              dedupeKey: notif.dedupeKey.slice(0, 200),
              category: notif.category,
              severity: notif.severity,
              title: notif.title.slice(0, 240),
              message: notif.message.slice(0, 2000),
              ...(notif.relatedEntityId ? { relatedEntityId: sanitizeId(notif.relatedEntityId) } : {}),
              read: Boolean(notif.read),
              ...(notif.emailSentStatus ? { emailSentStatus: notif.emailSentStatus } : {}),
              createdBy: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, notifPath);
        }
      }

      for (const rev of payload.impactReviews) {
        const revId = sanitizeId(rev.id);
        const revPath = `questionImpactReviews/${revId}`;
        try {
          const existingRev = await getDoc(doc(db, revPath));
          if (!existingRev.exists()) {
            await setDoc(doc(db, revPath), {
              id: revId,
              questionId: sanitizeId(rev.questionId),
              questionTopic: rev.questionTopic.slice(0, 100),
              questionStemSnippet: rev.questionStemSnippet.slice(0, 600),
              guidelineId: sanitizeId(rev.guidelineId),
              guidelineTitle: rev.guidelineTitle.slice(0, 300),
              previousVersion: (rev.previousVersion || '').slice(0, 80),
              newVersion: (rev.newVersion || '').slice(0, 80),
              impactSummary: rev.impactSummary.slice(0, 2000),
              affectedRecommendations: (rev.affectedRecommendations || [])
                .slice(0, 20)
                .map((r) => String(r).slice(0, 600)),
              materiallyDisputed: Boolean(rev.materiallyDisputed),
              lockedCorrectIndex: rev.lockedCorrectIndex,
              oldExplanation: stripUndefined(rev.oldExplanation),
              proposedExplanation: stripUndefined(rev.proposedExplanation),
              status: rev.status,
              detectedAtIso: rev.detectedAtIso.slice(0, 40),
              createdBy: user.uid,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, revPath);
        }

        // Flag impacted question in Question Bank as "Requires Guideline Review" WITHOUT ever changing correctIndex!
        let targetQ = allQuestionsForAdmin.find((q) => q.id === rev.questionId);
        if (!targetQ) {
          const fetched = await fetchQuestionsByIds([rev.questionId], { includeDrafts: true });
          targetQ = fetched[0];
        }
        if (targetQ && targetQ.verificationStatus !== 'Requires Guideline Review') {
          const historyEntry: ApprovalHistoryEntry = {
            action: 'Flagged for Guideline Update',
            actorEmail: user.email || 'system_surveillance',
            actorUid: user.uid,
            timestampIso: new Date().toISOString(),
            evidenceVersion: rev.newVersion || getTodayKey(),
            notes: `Flagged for human medical review due to ${rev.guidelineTitle} (${rev.newVersion}). Correct answer index locked at ${targetQ.correctIndex}.`.slice(
              0,
              500
            ),
          };
          await saveCustomQuestion({
            ...targetQ,
            correctIndex: targetQ.correctIndex, // Strictly locked!
            verificationStatus: 'Requires Guideline Review',
            reviewNotes: `Requires Guideline Review: ${rev.guidelineTitle} (${rev.newVersion}).`.slice(
              0,
              1000
            ),
            approvalHistory: [...(targetQ.approvalHistory || []), historyEntry],
          });
        }
      }
    },
    [allQuestionsForAdmin, fetchQuestionsByIds, isAdmin, saveCustomQuestion, user]
  );

  const approveDetectedGuideline = useCallback(
    async (guideline: GuidelineItem, notes?: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const nowIso = new Date().toISOString();
      const reviewer = user.email || user.uid;
      const updatedVersionHistory: GuidelineVersionHistoryEntry[] = [
        ...(guideline.versionHistory || []),
        {
          version: guideline.version || guideline.publicationYear,
          status: guideline.status,
          publicationYear: guideline.publicationYear,
          exactPublicationDate: guideline.exactPublicationDate,
          summaryOfChanges:
            notes?.trim() || `Medically verified and approved by ${reviewer}.`,
          recordedAtIso: nowIso,
          approvedBy: reviewer,
        },
      ];

      await saveCustomGuideline({
        ...guideline,
        medicalVerificationStatus: 'Verified & Approved',
        reviewedBy: reviewer,
        evidenceLastReviewed: nowIso.slice(0, 10),
        versionHistory: updatedVersionHistory,
      });

      // Preserve prior guideline version in Firestore as Superseded without overwriting its recommendations
      if (guideline.supersedesId) {
        const prior = guidelines.find((g) => g.id === guideline.supersedesId);
        if (prior && prior.id !== guideline.id) {
          await saveCustomGuideline({
            ...prior,
            status: 'Superseded',
            supersededById: guideline.id,
            versionHistory: [
              ...(prior.versionHistory || []),
              {
                version: prior.version || prior.publicationYear,
                status: 'Superseded',
                publicationYear: prior.publicationYear,
                exactPublicationDate: prior.exactPublicationDate,
                summaryOfChanges: `Superseded by ${guideline.title} (${guideline.version || guideline.publicationYear}); preserved in historical guideline archive.`,
                recordedAtIso: nowIso,
                approvedBy: reviewer,
              },
            ],
          });
        }
      }
      await refreshEvidenceDiscoveries();
    },
    [guidelines, isAdmin, refreshEvidenceDiscoveries, saveCustomGuideline, user]
  );

  const approveDetectedTrial = useCallback(
    async (trial: ClinicalTrial) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const reviewer = user.email || user.uid;
      await saveCustomTrial({
        ...trial,
        medicalVerificationStatus: 'Verified & Approved',
        reviewedBy: reviewer,
      });
      await refreshEvidenceDiscoveries();
    },
    [isAdmin, refreshEvidenceDiscoveries, saveCustomTrial, user]
  );

  const applyApprovedQuestionImpact = useCallback(
    async (
      review: QuestionImpactReview,
      proposed: QuestionImpactReview['proposedExplanation'],
      notes?: string
    ) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      let targetQ = allQuestionsForAdmin.find((q) => q.id === review.questionId);
      if (!targetQ) {
        const fetched = await fetchQuestionsByIds([review.questionId], { includeDrafts: true });
        targetQ = fetched[0];
      }
      if (!targetQ) {
        throw new Error(`Question "${review.questionId}" was not found in the Question Bank.`);
      }

      const nowIso = new Date().toISOString();
      const reviewer = user.email || user.uid;
      const historyEntry: ApprovalHistoryEntry = {
        action: 'Approved & Published',
        actorEmail: reviewer,
        actorUid: user.uid,
        timestampIso: nowIso,
        evidenceVersion: review.newVersion || nowIso.slice(0, 10),
        notes: (
          notes?.trim() ||
          `Approved updated guideline explanation (${review.guidelineTitle} ${review.newVersion}); correctIndex locked at Option ${String.fromCharCode(65 + targetQ.correctIndex)}.`
        ).slice(0, 500),
      };

      // Strictly preserve targetQ.correctIndex — never automatically change a question's correct answer!
      await saveCustomQuestion({
        ...targetQ,
        correctIndex: targetQ.correctIndex,
        explanation: {
          ...targetQ.explanation,
          correctRationale: proposed.correctRationale.trim() || targetQ.explanation.correctRationale,
          kdigoRecommendation:
            proposed.kdigoRecommendation.trim() || targetQ.explanation.kdigoRecommendation,
          europeanAndAmericanGuidelines:
            proposed.europeanAndAmericanGuidelines.trim() ||
            targetQ.explanation.europeanAndAmericanGuidelines,
          takeHomeMessage: proposed.takeHomeMessage.trim() || targetQ.explanation.takeHomeMessage,
        },
        verificationStatus: 'Verified & Approved',
        reviewedBy: reviewer,
        lastReviewedDate: nowIso.slice(0, 10),
        evidenceVersion: review.newVersion || nowIso.slice(0, 10),
        reviewNotes: (
          notes?.trim() || `Aligned with ${review.guidelineTitle} (${review.newVersion}).`
        ).slice(0, 1000),
        approvalHistory: [...(targetQ.approvalHistory || []), historyEntry],
      });

      const revId = sanitizeId(review.id);
      const revPath = `questionImpactReviews/${revId}`;
      try {
        const snap = await getDoc(doc(db, revPath));
        if (snap.exists()) {
          await updateDoc(doc(db, revPath), {
            proposedExplanation: stripUndefined(proposed),
            status: 'approved',
            reviewedBy: reviewer.slice(0, 150),
            reviewedAtIso: nowIso.slice(0, 40),
            reviewNotes: (notes?.trim() || 'Explanation update approved by specialist reviewer.').slice(
              0,
              1000
            ),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, revPath);
      }
    },
    [allQuestionsForAdmin, isAdmin, saveCustomQuestion, user]
  );

  const dismissQuestionImpactInFirestore = useCallback(
    async (review: QuestionImpactReview, notes?: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const nowIso = new Date().toISOString();
      const reviewer = user.email || user.uid;

      let targetQ = allQuestionsForAdmin.find((q) => q.id === review.questionId);
      if (!targetQ) {
        const fetched = await fetchQuestionsByIds([review.questionId], { includeDrafts: true });
        targetQ = fetched[0];
      }
      if (targetQ && targetQ.verificationStatus === 'Requires Guideline Review') {
        await saveCustomQuestion({
          ...targetQ,
          correctIndex: targetQ.correctIndex,
          verificationStatus: 'Verified & Approved',
          reviewedBy: reviewer,
          lastReviewedDate: nowIso.slice(0, 10),
          reviewNotes: (
            notes?.trim() ||
            `Specialist reviewed ${review.guidelineTitle} update — existing explanation confirmed accurate.`
          ).slice(0, 1000),
        });
      }

      const revId = sanitizeId(review.id);
      const revPath = `questionImpactReviews/${revId}`;
      try {
        const snap = await getDoc(doc(db, revPath));
        if (snap.exists()) {
          await updateDoc(doc(db, revPath), {
            status: 'dismissed',
            reviewedBy: reviewer.slice(0, 150),
            reviewedAtIso: nowIso.slice(0, 40),
            reviewNotes: (notes?.trim() || 'Reviewed and dismissed — no change required.').slice(
              0,
              1000
            ),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, revPath);
      }
    },
    [allQuestionsForAdmin, fetchQuestionsByIds, isAdmin, saveCustomQuestion, user]
  );

  const markAdminNotificationReadInFirestore = useCallback(
    async (notif: AdminNotification) => {
      if (!user || !isAdmin) return;
      const notifId = sanitizeId(notif.id);
      const notifPath = `adminNotifications/${notifId}`;
      try {
        const snap = await getDoc(doc(db, notifPath));
        if (snap.exists()) {
          await updateDoc(doc(db, notifPath), {
            read: true,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, notifPath);
      }
    },
    [isAdmin, user]
  );

  const saveUploadedDocument = useCallback(
    async (docItem: Omit<UploadedEvidenceDoc, 'uploadedBy' | 'createdAtMs'>) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(docItem.id);
      const path = `uploadedDocuments/${id}`;
      try {
        await setDoc(doc(db, path), {
          id,
          title: docItem.title.slice(0, 300),
          category: docItem.category,
          organization: docItem.organization.slice(0, 150),
          publicationDate: docItem.publicationDate.slice(0, 40),
          fileName: docItem.fileName.slice(0, 260),
          fileUrl: docItem.fileUrl.slice(0, 500),
          fileSizeBytes: Math.max(1, Math.min(52428800, docItem.fileSizeBytes)),
          notes: (docItem.notes || '').slice(0, 2000),
          published: true,
          uploadedBy: user.uid,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [isAdmin, user]
  );

  const deleteUploadedDocument = useCallback(
    async (docId: string) => {
      if (!user || !isAdmin) throw new Error('Administrator sign-in required.');
      const id = sanitizeId(docId);
      try {
        await deleteDoc(doc(db, 'uploadedDocuments', id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `uploadedDocuments/${id}`);
      }
    },
    [isAdmin, user]
  );

  // Dashboard & Weakness Analytics
  const dashboardStats = useMemo(() => {
    const attemptList = Object.values(attempts).filter((a) => a.attemptCount > 0);
    const totalCompleted = attemptList.length;
    const totalCorrect = attemptList.filter((a) => a.isCorrect).length;
    const overallPercentage =
      totalCompleted > 0 ? Math.round((totalCorrect / totalCompleted) * 100) : 0;

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const answeredThisWeek = attemptList.filter((a) => a.updatedAtMs >= sevenDaysAgo).length;
    const bookmarkedCount = Object.values(attempts).filter((a) => a.bookmarked).length;

    const topicMap = new Map<
      ESENephTopic,
      { attempted: number; correct: number; totalTime: number }
    >();
    for (const item of ESENEPH_CURRICULUM) {
      topicMap.set(item.topic, { attempted: 0, correct: 0, totalTime: 0 });
    }
    for (const a of attemptList) {
      const current = topicMap.get(a.topic) ?? { attempted: 0, correct: 0, totalTime: 0 };
      current.attempted += 1;
      if (a.isCorrect) current.correct += 1;
      current.totalTime += a.timeSpentSec;
      topicMap.set(a.topic, current);
    }

    const topicStats = Array.from(topicMap.entries()).map(([topic, s]) => ({
      topic,
      attempted: s.attempted,
      correct: s.correct,
      accuracy: s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0,
      avgTimeSec: s.attempted > 0 ? Math.round(s.totalTime / s.attempted) : 0,
    }));

    const weakestTopics = topicStats
      .filter((t) => t.attempted > 0 && t.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 6)
      .map((t) => ({ topic: t.topic, attempted: t.attempted, accuracy: t.accuracy }));

    const recommendedTopics: {
      topic: ESENephTopic;
      reason: string;
      priority: 'High' | 'Medium';
    }[] = [];

    for (const w of weakestTopics.slice(0, 3)) {
      recommendedTopics.push({
        topic: w.topic,
        reason: `${w.accuracy}% accuracy across ${w.attempted} completed question${w.attempted > 1 ? 's' : ''}`,
        priority: 'High',
      });
    }

    if (recommendedTopics.length < 4) {
      for (const item of ESENEPH_CURRICULUM) {
        const stat = topicMap.get(item.topic);
        if (stat && stat.attempted === 0) {
          recommendedTopics.push({
            topic: item.topic,
            reason: `High-yield ESENeph blueprint (${item.blueprintWeight} weight) — not yet started`,
            priority: 'Medium',
          });
          if (recommendedTopics.length >= 4) break;
        }
      }
    }

    const repeatedlyMissedIds = attemptList
      .filter((a) => !a.isCorrect || a.incorrectCount >= 2)
      .sort((a, b) => b.incorrectCount - a.incorrectCount)
      .map((a) => a.questionId);

    // Clinical Case Examiner Analytics
    const allCaseAttempts = Object.values(caseAttempts).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    const evaluatedAttempts = allCaseAttempts.filter((ca) => ca.overallScore > 0);
    const completedCasesCount = allCaseAttempts.filter((ca) => ca.status === 'completed').length;
    const incompleteCases = allCaseAttempts.filter((ca) => ca.status === 'in_progress');
    const averageScore =
      evaluatedAttempts.length > 0
        ? Math.round(
            evaluatedAttempts.reduce((sum, ca) => sum + ca.overallScore, 0) / evaluatedAttempts.length
          )
        : 0;

    const rubricAverages: CaseRubricBreakdown =
      evaluatedAttempts.length > 0
        ? {
            diagnosticReasoning: Math.round(
              evaluatedAttempts.reduce((s, ca) => s + (ca.rubricScores?.diagnosticReasoning || 0), 0) /
                evaluatedAttempts.length
            ),
            investigationSelection: Math.round(
              evaluatedAttempts.reduce(
                (s, ca) => s + (ca.rubricScores?.investigationSelection || 0),
                0
              ) / evaluatedAttempts.length
            ),
            managementDecisions: Math.round(
              evaluatedAttempts.reduce((s, ca) => s + (ca.rubricScores?.managementDecisions || 0), 0) /
                evaluatedAttempts.length
            ),
            guidelineKnowledge: Math.round(
              evaluatedAttempts.reduce((s, ca) => s + (ca.rubricScores?.guidelineKnowledge || 0), 0) /
                evaluatedAttempts.length
            ),
            patientSafetyMonitoring: Math.round(
              evaluatedAttempts.reduce(
                (s, ca) => s + (ca.rubricScores?.patientSafetyMonitoring || 0),
                0
              ) / evaluatedAttempts.length
            ),
            weightedTotal: averageScore,
          }
        : { ...EMPTY_RUBRIC };

    const weakestRubricDomain = findWeakestRubricDomain(rubricAverages);

    return {
      totalCompleted,
      totalCorrect,
      overallPercentage,
      answeredThisWeek,
      studyStreak,
      bookmarkedCount,
      topicStats,
      weakestTopics,
      recommendedTopics,
      repeatedlyMissedIds,
      caseStats: {
        startedCount: allCaseAttempts.length,
        completedCount: completedCasesCount,
        averageScore,
        rubricAverages,
        weakestRubricDomain,
        incompleteCases,
        recentAttempts: allCaseAttempts.slice(0, 6),
      },
    };
  }, [attempts, caseAttempts, studyStreak]);

  const intelligentWeaknessReport = useMemo(
    () =>
      computeIntelligentWeaknessReport({
        questions: analyticsQuestionPool,
        attempts,
        examSessions,
        caseAttempts,
        flashcards: smartFlashcards,
        reviewLogs: flashcardReviewLogs,
        curriculum: ESENEPH_CURRICULUM,
      }),
    [analyticsQuestionPool, attempts, caseAttempts, examSessions, flashcardReviewLogs, smartFlashcards]
  );

  const examReadinessReport = useMemo(
    () => computeExamReadinessReport(intelligentWeaknessReport),
    [intelligentWeaknessReport]
  );

  const personalStudySchedule = useMemo(
    () =>
      buildDailyRevisionSchedule({
        plan: revisionPlan,
        weakness: intelligentWeaknessReport,
        flashcards: smartFlashcards,
        questions: analyticsQuestionPool,
        attempts,
      }),
    [analyticsQuestionPool, attempts, intelligentWeaknessReport, revisionPlan, smartFlashcards]
  );

  const value: StudyContextValue = {
    user,
    authReady,
    isAdmin,
    isBootstrappedAdmin,
    adminRecords,
    authError,
    signInWithGoogle,
    signOutUser,
    activeModule,
    setActiveModule,
    optionalModules,
    isModuleEnabled,
    qbankLaunchFilter,
    launchQBankWithFilter,
    clearQBankLaunchFilter,
    caseLaunchId,
    launchCaseById,
    clearCaseLaunchId,
    questions,
    allQuestionsForAdmin,
    questionBankSummary,
    questionIndex,
    allQuestionIndexForAdmin,
    publishedQuestionCount,
    analyticsQuestionPool,
    fullBankLoadedForAdmin,
    loadingFullBank,
    qbankSourceMode,
    questionBankLoading,
    questionBankError,
    questionBankErrorKind,
    retryQuestionBankLoad,
    fetchQuestionPage,
    fetchQuestionsByIds,
    ensureFullQuestionBankLoaded,
    refreshQuestionBankSummary,
    firestoreQuestionIds,
    clinicalCases,
    allClinicalCasesForAdmin,
    caseAttempts,
    firestoreSyncReady,
    firestoreSyncError,
    guidelines,
    trials,
    uploadedDocuments,
    attempts,
    examSessions,
    flashcardMastery,
    smartFlashcards,
    flashcardReviewLogs,
    revisionPlan,
    studyStreak,
    recordAnswer,
    recordExamAttempts,
    toggleBookmark,
    saveExamSession,
    setFlashcardState,
    seedStage1VerifiedFlashcards,
    createFlashcardFromQuestion,
    createFlashcardsFromQuestions,
    createFlashcardFromGuidelinePoint,
    createCustomFlashcard,
    generateAiFlashcardsFromFeedback,
    reviewSmartFlashcard,
    toggleSmartFlashcardBookmark,
    updateSmartFlashcardNotes,
    verifyAiDraftFlashcard,
    verifyFlashcardGuidelineUpdate,
    deleteSmartFlashcard,
    saveRevisionPlan,
    toggleRevisionTaskDone,
    saveCaseAttempt,
    resetCaseAttempt,
    saveCustomQuestion,
    commitSpecialistQuestionReview,
    persistNewAiQuestionDraft,
    seedBaselineQuestionsToFirestore,
    deleteCustomQuestion,
    saveCustomClinicalCase,
    deleteCustomClinicalCase,
    addAdminReviewer,
    removeAdminReviewer,
    saveCustomGuideline,
    saveCustomTrial,
    saveUploadedDocument,
    deleteUploadedDocument,
    refreshServerQuestions,
    refreshEvidenceDiscoveries,
    syncEvidenceCheckToFirestore,
    approveDetectedGuideline,
    approveDetectedTrial,
    applyApprovedQuestionImpact,
    dismissQuestionImpactInFirestore,
    markAdminNotificationReadInFirestore,
    intelligentWeaknessReport,
    examReadinessReport,
    personalStudySchedule,
    dashboardStats,
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
