import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { adminGoogleProvider, auth, db, googleProvider } from '../lib/firebase';
import {
  CARDIOLOGY_COLLECTIONS,
  CARDIOLOGY_STORAGE_KEYS,
  verifyCardiologyDatabaseIsolation,
  type CardiologyIsolationReport,
} from '../lib/cardiologyIsolation';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
  CARDIOLOGY_TARGET_ECG_CASES,
  CARDIOLOGY_TARGET_ECHO_CASES,
} from '../data/cardiologyCurriculum';
import type {
  BetaPracticeResumeRecord,
  CardiologyActiveExamSession,
  CardiologyDailyActivityPoint,
  CardiologyFlashcardItem,
  CardiologyMockExamRecord,
  CardiologyModuleId,
  CardiologyQBankFilterLaunch,
  CardiologyQuestion,
  CardiologyQuestionAttempt,
  CardiologyStudyPreferences,
  CardiologyTopic,
} from '../types/cardiology';
import type {
  BetaAuthMeResponse,
  BetaStudyPlannerConfig,
  BetaUserAccountRecord,
  PublicGuestStatusResponse,
  PublicGuestTokenResponse,
} from '../types/sharedBeta';
import {
  invalidateCardiologyQuestionCache,
  loadCardiologyUserAttempts,
  loadCardiologyUserExamSessions,
  saveCardiologyAttemptToFirestore,
  saveCardiologyExamSessionToFirestore,
  saveCardiologyFlashcardToFirestore,
  upsertCardiologyUserProfile,
} from '../utils/cardiologyFirestoreBank';
import {
  computeCardiologyAdaptiveAnalytics,
  type CardiologyAdaptiveAnalytics,
} from '../utils/cardiologyAdaptiveEngine';
import { cardiologyClientMediaCache } from '../utils/boundedMediaCache';
import { DEFAULT_BETA_STUDY_PLANNER_CONFIG } from '../utils/betaStudyPlanner';

export type CardiologyTheme = 'light' | 'dark';

export interface CardiologyDashboardMetrics {
  totalQuestionsAttempted: number;
  totalQuestionsCorrect: number;
  percentageCorrect: number;
  qbankCompletionPct: number;
  qbankTargetTotal: number;
  publishedQuestionsCount: number;
  ecgAttempted: number;
  ecgCorrect: number;
  ecgAccuracyPct: number | null;
  ecgTargetTotal: number;
  echoAttempted: number;
  echoCorrect: number;
  echoAccuracyPct: number | null;
  echoTargetTotal: number;
  mockExamsCompleted: number;
  mockExamMeanPct: number | null;
  studyStreak: number;
  dailyQuestionsToday: number;
  dailyVisualCasesToday: number;
  dailyQuestionTarget: number;
  dailyVisualCaseTarget: number;
  weeklyActivity: CardiologyDailyActivityPoint[];
  bookmarkedCount: number;
  flaggedCount: number;
  daysUntilExam: number | null;
  topicPerformance: {
    topic: CardiologyTopic;
    targetQuestions: number;
    blueprintWeightPct: number;
    attempted: number;
    correct: number;
    accuracyPct: number | null;
  }[];
  weakestTopics: {
    topic: CardiologyTopic;
    attempted: number;
    accuracyPct: number;
  }[];
  recommendedTopics: {
    topic: CardiologyTopic;
    reason: string;
    priority: 'High' | 'Medium';
    targetQuestions: number;
  }[];
}

interface CardiologyContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signInAsAdministrator: () => Promise<void>;
  signOutUser: () => Promise<void>;

  // Phase 7H: Shared Learning Beta multi-user RBAC & invitations
  betaAccess: BetaAuthMeResponse | null;
  betaAccessLoading: boolean;
  pendingInviteToken: string | null;
  clearPendingInviteToken: () => void;
  refreshBetaAccess: () => Promise<BetaAuthMeResponse | null>;
  redeemInviteToken: (token: string) => Promise<{ ok: boolean; error?: string }>;
  submitAccessRequest: (payload: {
    note?: string;
    institution?: string;
    trainingLevel?: string;
    examinationTarget?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  updateBetaProfile: (updates: {
    displayName?: string;
    institution?: string;
    trainingLevel?: string;
    examinationTarget?: string;
  }) => Promise<{ ok: boolean; account?: BetaUserAccountRecord; error?: string }>;

  studyPlannerConfig: BetaStudyPlannerConfig;
  updateStudyPlannerConfig: (updates: Partial<BetaStudyPlannerConfig>) => void;

  // Public Guest Learning Mode (no mandatory registration; token held strictly in memory)
  publicGuestStatus: PublicGuestStatusResponse | null;
  refreshPublicGuestStatus: () => Promise<PublicGuestStatusResponse | null>;
  ensureGuestSessionToken: () => Promise<string | null>;
  clearGuestSessionToken: () => void;
  exportPersonalProgressJson: () => string;
  importPersonalProgressJson: (rawJson: string) => {
    ok: boolean;
    importedAttempts: number;
    error?: string;
  };
  resetGuestProgress: () => void;

  isolationReport: CardiologyIsolationReport;

  theme: CardiologyTheme;
  toggleTheme: () => void;

  sidebarCollapsed: boolean;
  toggleSidebarCollapsed: () => void;

  activeModule: CardiologyModuleId;
  setActiveModule: (moduleId: CardiologyModuleId) => void;

  qbankLaunchFilter: CardiologyQBankFilterLaunch | null;
  launchQBankWithFilter: (filter: CardiologyQBankFilterLaunch) => void;
  clearQBankLaunchFilter: () => void;

  studyPreferences: CardiologyStudyPreferences;
  updateStudyPreferences: (updates: Partial<CardiologyStudyPreferences>) => void;

  attempts: Record<string, CardiologyQuestionAttempt>;
  recordQuestionAttempt: (params: {
    question: Pick<
      CardiologyQuestion,
      | 'id'
      | 'category'
      | 'subcategory'
      | 'difficulty'
      | 'guidelineFramework'
      | 'trialReferenceIds'
      | 'version'
    >;
    selectedIndex: number;
    isCorrect: boolean;
    timeSpentSec: number;
    modality?: CardiologyQuestionAttempt['modality'];
    ecgDomain?: CardiologyQuestionAttempt['ecgDomain'];
    ecgCategory?: string;
    linkedEcgCaseId?: string;
    measurementErrorDelta?: number;
    confidenceLevel?: 'low' | 'medium' | 'high';
  }) => Promise<void>;
  toggleQuestionBookmark: (
    questionId: string,
    topic: CardiologyTopic
  ) => Promise<void>;
  toggleQuestionFlag: (
    questionId: string,
    topic: CardiologyTopic
  ) => Promise<void>;
  savePersonalNote: (
    questionId: string,
    topic: CardiologyTopic,
    note: string
  ) => Promise<void>;

  activeExamSession: CardiologyActiveExamSession | null;
  saveActiveExamSession: (session: CardiologyActiveExamSession | null) => void;
  activeBetaSession: BetaPracticeResumeRecord | null;
  saveActiveBetaSession: (session: BetaPracticeResumeRecord | null) => void;
  completeExamSession: (
    record: CardiologyMockExamRecord,
    weakTopics: string[],
    answers: Record<string, number>
  ) => Promise<void>;

  flashcards: CardiologyFlashcardItem[];
  createFlashcardFromQuestion: (card: Omit<CardiologyFlashcardItem, 'id' | 'createdAtMs'>) => Promise<void>;

  publishedQuestionsCount: number;
  setPublishedQuestionsCount: (count: number) => void;

  mockExams: CardiologyMockExamRecord[];
  dashboardMetrics: CardiologyDashboardMetrics;
  adaptiveAnalytics: CardiologyAdaptiveAnalytics;
}

const CardiologyContext = createContext<CardiologyContextValue | null>(null);

const DEFAULT_STUDY_PREFERENCES: CardiologyStudyPreferences = {
  targetExamName: 'EECC (European Exam in Core Cardiology)',
  targetExamDate: '',
  dailyQuestionTarget: 20,
  dailyVisualCaseTarget: 5,
  preferredGuidelineLens: 'Both ESC & ACC/AHA',
};

function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStoredJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function readInitialTheme(): CardiologyTheme {
  try {
    const saved = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.theme);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

function readInitialSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.sidebarCollapsed) === 'true';
  } catch {
    return false;
  }
}

function buildWeeklyActivity(
  attempts: Record<string, CardiologyQuestionAttempt>
): CardiologyDailyActivityPoint[] {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const points: CardiologyDailyActivityPoint[] = [];
  const byDate = new Map<string, { questions: number; visual: number }>();

  for (const att of Object.values(attempts)) {
    if (!att || att.attemptCount <= 0) continue;
    const key = getLocalDateKey(new Date(att.updatedAtMs));
    const current = byDate.get(key) || { questions: 0, visual: 0 };
    if (att.modality === 'qbank') {
      current.questions += 1;
    } else {
      current.visual += 1;
    }
    byDate.set(key, current);
  }

  const now = new Date();
  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
    const dateKey = getLocalDateKey(d);
    const counts = byDate.get(dateKey) || { questions: 0, visual: 0 };
    points.push({
      dateKey,
      label: dayNames[d.getDay()],
      questionsAnswered: counts.questions,
      visualCasesCompleted: counts.visual,
    });
  }

  return points;
}

function computeDaysUntilExam(targetExamDate: string): number | null {
  if (!targetExamDate) return null;
  const parsed = new Date(`${targetExamDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const today = new Date();
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diffMs = parsed.getTime() - todayMidnight.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

function captureInviteTokenFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('invite')?.trim() || null;
    if (token) {
      params.delete('invite');
      const remaining = params.toString();
      const cleanUrl = `${window.location.pathname}${remaining ? `?${remaining}` : ''}${window.location.hash}`;
      window.history.replaceState({}, document.title, cleanUrl);
    }
    return token;
  } catch {
    return null;
  }
}

export function clearPrivateBrowserUserState(): void {
  const preservedLocalKeys = new Set<string>([
    CARDIOLOGY_STORAGE_KEYS.theme,
    CARDIOLOGY_STORAGE_KEYS.sidebarCollapsed,
  ]);
  try {
    const allCardioKeys = Object.values(CARDIOLOGY_STORAGE_KEYS);
    for (const key of allCardioKeys) {
      if (!preservedLocalKeys.has(key)) {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      }
    }
    // Also scrub any scoped session caches (e.g. cm_session_qbank_index_v1_learner)
    for (let i = sessionStorage.length - 1; i >= 0; i -= 1) {
      const k = sessionStorage.key(i);
      if (k && k.startsWith('cm_')) {
        sessionStorage.removeItem(k);
      }
    }
  } catch {
    // ignore storage errors in restricted environments
  }
  invalidateCardiologyQuestionCache();
  cardiologyClientMediaCache.clear();
}

export function CardiologyProvider({ children }: { children: React.ReactNode }) {
  const isolationReport = useMemo(() => verifyCardiologyDatabaseIsolation(), []);
  const previousUidRef = useRef<string | null>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [betaAccess, setBetaAccess] = useState<BetaAuthMeResponse | null>(null);
  const [betaAccessLoading, setBetaAccessLoading] = useState(false);
  const [publicGuestStatus, setPublicGuestStatus] = useState<PublicGuestStatusResponse | null>(
    null
  );
  // Cryptographic guest session token held strictly in JS/React memory (never localStorage)
  const guestTokenRef = useRef<{ token: string; expiresAtMs: number } | null>(null);
  const [pendingInviteToken, setPendingInviteToken] = useState<string | null>(() =>
    captureInviteTokenFromUrl()
  );

  const [theme, setTheme] = useState<CardiologyTheme>(() => readInitialTheme());
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() =>
    readInitialSidebarCollapsed()
  );
  const [activeModule, setActiveModule] = useState<CardiologyModuleId>('dashboard');
  const [qbankLaunchFilter, setQbankLaunchFilter] = useState<CardiologyQBankFilterLaunch | null>(
    null
  );
  const [studyPlannerConfig, setStudyPlannerConfig] = useState<BetaStudyPlannerConfig>(() => ({
    ...DEFAULT_BETA_STUDY_PLANNER_CONFIG,
    ...readStoredJson<Partial<BetaStudyPlannerConfig>>(CARDIOLOGY_STORAGE_KEYS.echoStudyPlanConfig, {}),
  }));

  const [studyPreferences, setStudyPreferences] = useState<CardiologyStudyPreferences>(() => ({
    ...DEFAULT_STUDY_PREFERENCES,
    ...readStoredJson<Partial<CardiologyStudyPreferences>>(
      CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs,
      {}
    ),
  }));

  const [attempts, setAttempts] = useState<Record<string, CardiologyQuestionAttempt>>(() =>
    readStoredJson<Record<string, CardiologyQuestionAttempt>>(
      CARDIOLOGY_STORAGE_KEYS.guestAttempts,
      {}
    )
  );
  const attemptsRef = useRef<Record<string, CardiologyQuestionAttempt>>(attempts);
  attemptsRef.current = attempts;

  const [mockExams, setMockExams] = useState<CardiologyMockExamRecord[]>(() =>
    readStoredJson<CardiologyMockExamRecord[]>(CARDIOLOGY_STORAGE_KEYS.guestExams, [])
  );

  const [activeExamSession, setActiveExamSession] = useState<CardiologyActiveExamSession | null>(
    () =>
      readStoredJson<CardiologyActiveExamSession | null>(
        CARDIOLOGY_STORAGE_KEYS.guestActiveExam,
        null
      )
  );

  const [activeBetaSession, setActiveBetaSession] = useState<BetaPracticeResumeRecord | null>(() => {
    try {
      const raw = sessionStorage.getItem('cm_beta_active_session_v1');
      if (!raw) return null;
      const parsed = JSON.parse(raw) as BetaPracticeResumeRecord;
      if (parsed && parsed.sessionId && parsed.totalQuestions > 0) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  const [flashcards, setFlashcards] = useState<CardiologyFlashcardItem[]>(() =>
    readStoredJson<CardiologyFlashcardItem[]>(CARDIOLOGY_STORAGE_KEYS.guestFlashcards, [])
  );

  const [publishedQuestionsCount, setPublishedQuestionsCount] = useState<number>(0);

  const [studyStreak, setStudyStreak] = useState<number>(() => {
    const saved = readStoredJson<{ streak: number; lastDate: string }>(
      CARDIOLOGY_STORAGE_KEYS.guestStreak,
      { streak: 0, lastDate: '' }
    );
    const today = getLocalDateKey();
    const yesterday = getLocalDateKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
    if (saved.lastDate === today || saved.lastDate === yesterday) {
      return saved.streak;
    }
    return 0;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.sidebarCollapsed, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const touchStreak = useCallback(() => {
    const today = getLocalDateKey();
    const yesterday = getLocalDateKey(new Date(Date.now() - 24 * 60 * 60 * 1000));
    const saved = readStoredJson<{ streak: number; lastDate: string }>(
      CARDIOLOGY_STORAGE_KEYS.guestStreak,
      { streak: 0, lastDate: '' }
    );
    let nextStreak = saved.streak;
    if (saved.lastDate === today) {
      nextStreak = Math.max(1, saved.streak);
    } else if (saved.lastDate === yesterday) {
      nextStreak = saved.streak + 1;
    } else {
      nextStreak = 1;
    }
    writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestStreak, { streak: nextStreak, lastDate: today });
    setStudyStreak(nextStreak);
    return nextStreak;
  }, []);

  const updateStudyPreferences = useCallback(
    (updates: Partial<CardiologyStudyPreferences>) => {
      setStudyPreferences((prev) => {
        const next: CardiologyStudyPreferences = {
          ...prev,
          ...updates,
          dailyQuestionTarget: Math.min(
            150,
            Math.max(5, Number(updates.dailyQuestionTarget ?? prev.dailyQuestionTarget) || 20)
          ),
          dailyVisualCaseTarget: Math.min(
            50,
            Math.max(1, Number(updates.dailyVisualCaseTarget ?? prev.dailyVisualCaseTarget) || 5)
          ),
        };
        writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs, next);
        if (user?.uid && user.emailVerified && isolationReport.isolated) {
          const allAtt = Object.values(attempts).filter((a) => a.attemptCount > 0);
          void upsertCardiologyUserProfile({
            uid: user.uid,
            displayName: user.displayName || user.email || 'Cardiology Learner',
            prefs: next,
            studyStreak,
            lastActiveDate: getLocalDateKey(),
            totalAttempted: allAtt.length,
            totalCorrect: allAtt.filter((a) => a.isCorrect).length,
          }).catch(() => {});
        }
        return next;
      });
    },
    [attempts, isolationReport.isolated, studyStreak, user]
  );

  const launchQBankWithFilter = useCallback((filter: CardiologyQBankFilterLaunch) => {
    setQbankLaunchFilter(filter);
    setActiveModule('qbank');
  }, []);

  const clearQBankLaunchFilter = useCallback(() => {
    setQbankLaunchFilter(null);
  }, []);

  const saveActiveExamSession = useCallback((session: CardiologyActiveExamSession | null) => {
    setActiveExamSession(session);
    if (session) {
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestActiveExam, session);
    } else {
      try {
        localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.guestActiveExam);
      } catch {
        // ignore
      }
    }
  }, []);

  const saveActiveBetaSession = useCallback((session: BetaPracticeResumeRecord | null) => {
    setActiveBetaSession(session);
    try {
      if (session) {
        sessionStorage.setItem('cm_beta_active_session_v1', JSON.stringify(session));
      } else {
        sessionStorage.removeItem('cm_beta_active_session_v1');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const resetInMemoryPrivateState = useCallback(() => {
    clearPrivateBrowserUserState();
    try {
      sessionStorage.removeItem('cm_beta_active_session_v1');
    } catch {
      // ignore
    }
    attemptsRef.current = {};
    setAttempts({});
    setMockExams([]);
    setActiveExamSession(null);
    setActiveBetaSession(null);
    setFlashcards([]);
    setStudyStreak(0);
    setStudyPreferences(DEFAULT_STUDY_PREFERENCES);
    setStudyPlannerConfig(DEFAULT_BETA_STUDY_PLANNER_CONFIG);
    setQbankLaunchFilter(null);
    setActiveModule('dashboard');
  }, []);

  const fetchBetaMeForUser = useCallback(async (firebaseUser: User): Promise<BetaAuthMeResponse | null> => {
    setBetaAccessLoading(true);
    try {
      const idToken = await firebaseUser.getIdToken();
      const res = await fetch('/api/cardiology/beta/me', {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (!res.ok) {
        setBetaAccess(null);
        setIsAdmin(false);
        return null;
      }
      const data = (await res.json()) as BetaAuthMeResponse;
      setBetaAccess(data);
      // Admin privilege is derived strictly from server-authoritative role resolution
      setIsAdmin(Boolean(data.permissions.isAdmin));
      return data;
    } catch {
      setBetaAccess(null);
      setIsAdmin(false);
      return null;
    } finally {
      setBetaAccessLoading(false);
    }
  }, []);

  const refreshBetaAccess = useCallback(async (): Promise<BetaAuthMeResponse | null> => {
    if (!user || !user.emailVerified) return null;
    return fetchBetaMeForUser(user);
  }, [fetchBetaMeForUser, user]);

  const redeemInviteToken = useCallback(
    async (token: string): Promise<{ ok: boolean; error?: string }> => {
      if (!user || !user.emailVerified) {
        return { ok: false, error: 'Please sign in with Google first.' };
      }
      try {
        const idToken = await user.getIdToken();
        const res = await fetch('/api/cardiology/beta/invitations/redeem', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({ token: token.trim() }),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Unable to redeem invitation.' };
        }
        setBetaAccess(data as BetaAuthMeResponse);
        setPendingInviteToken(null);
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Unable to redeem invitation.',
        };
      }
    },
    [user]
  );

  const submitAccessRequest = useCallback(
    async (payload: {
      note?: string;
      institution?: string;
      trainingLevel?: string;
      examinationTarget?: string;
    }): Promise<{ ok: boolean; error?: string }> => {
      if (!user || !user.emailVerified) {
        return { ok: false, error: 'Please sign in with Google first.' };
      }
      try {
        const idToken = await user.getIdToken();
        const res = await fetch('/api/cardiology/beta/request-access', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Unable to submit access request.' };
        }
        await fetchBetaMeForUser(user);
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Unable to submit access request.',
        };
      }
    },
    [fetchBetaMeForUser, user]
  );

  const updateBetaProfile = useCallback(
    async (updates: {
      displayName?: string;
      institution?: string;
      trainingLevel?: string;
      examinationTarget?: string;
    }): Promise<{ ok: boolean; account?: BetaUserAccountRecord; error?: string }> => {
      if (!user || !user.emailVerified) {
        return { ok: false, error: 'Please sign in first.' };
      }
      try {
        const idToken = await user.getIdToken();
        const res = await fetch('/api/cardiology/beta/profile', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify(updates),
        });
        const data = await res.json();
        if (!res.ok) {
          return { ok: false, error: data.error || 'Unable to update profile.' };
        }
        if (isolationReport.isolated) {
          const answered = Object.values(attempts).filter((a) => a.attemptCount > 0);
          void upsertCardiologyUserProfile({
            uid: user.uid,
            displayName: updates.displayName || user.displayName || user.email || 'Cardiology Learner',
            email: user.email || undefined,
            photoUrl: user.photoURL || undefined,
            institution: updates.institution,
            trainingLevel: updates.trainingLevel,
            prefs: studyPreferences,
            studyStreak,
            lastActiveDate: getLocalDateKey(),
            totalAttempted: answered.length,
            totalCorrect: answered.filter((a) => a.isCorrect).length,
          }).catch(() => {});
        }
        await fetchBetaMeForUser(user);
        return { ok: true, account: data.account as BetaUserAccountRecord };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Unable to update profile.',
        };
      }
    },
    [attempts, fetchBetaMeForUser, isolationReport.isolated, studyPreferences, studyStreak, user]
  );

  const updateStudyPlannerConfig = useCallback(
    (updates: Partial<BetaStudyPlannerConfig>) => {
      setStudyPlannerConfig((prev) => {
        const next: BetaStudyPlannerConfig = {
          ...prev,
          ...updates,
          questionsPerDay: Math.min(120, Math.max(5, Number(updates.questionsPerDay ?? prev.questionsPerDay) || 20)),
          dailyAvailabilityMinutes: Math.min(
            360,
            Math.max(15, Number(updates.dailyAvailabilityMinutes ?? prev.dailyAvailabilityMinutes) || 45)
          ),
          weaknessAllocationPct: Math.min(
            70,
            Math.max(20, Number(updates.weaknessAllocationPct ?? prev.weaknessAllocationPct) || 40)
          ),
        };
        writeStoredJson(CARDIOLOGY_STORAGE_KEYS.echoStudyPlanConfig, next);
        if (user?.uid && user.emailVerified && isolationReport.isolated) {
          const answered = Object.values(attempts).filter((a) => a.attemptCount > 0);
          const validExamName: CardiologyStudyPreferences['targetExamName'] =
            next.targetExamName === 'ABIM Cardiovascular Disease Board' ||
            next.targetExamName === 'Cardiology CME / Fellowship Review' ||
            next.targetExamName === 'EECC (European Exam in Core Cardiology)'
              ? next.targetExamName
              : studyPreferences.targetExamName;
          const syncedPrefs: CardiologyStudyPreferences = {
            ...studyPreferences,
            targetExamName: validExamName,
            targetExamDate: next.targetExamDate,
            dailyQuestionTarget: next.questionsPerDay,
          };
          setStudyPreferences(syncedPrefs);
          writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs, syncedPrefs);
          void upsertCardiologyUserProfile({
            uid: user.uid,
            displayName: user.displayName || user.email || 'Cardiology Learner',
            email: user.email || undefined,
            photoUrl: user.photoURL || undefined,
            studyPlannerJson: JSON.stringify(next),
            prefs: syncedPrefs,
            studyStreak,
            lastActiveDate: getLocalDateKey(),
            totalAttempted: answered.length,
            totalCorrect: answered.filter((a) => a.isCorrect).length,
          }).catch(() => {});
        }
        return next;
      });
    },
    [attempts, isolationReport.isolated, studyPreferences, studyStreak, user]
  );

  const clearPendingInviteToken = useCallback(() => {
    setPendingInviteToken(null);
  }, []);

  const refreshPublicGuestStatus = useCallback(async (): Promise<PublicGuestStatusResponse | null> => {
    try {
      const res = await fetch('/api/cardiology/public-guest/status');
      if (!res.ok) return null;
      const data = (await res.json()) as PublicGuestStatusResponse;
      setPublicGuestStatus(data);
      return data;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    void refreshPublicGuestStatus();
  }, [refreshPublicGuestStatus]);

  const clearGuestSessionToken = useCallback(() => {
    guestTokenRef.current = null;
  }, []);

  const ensureGuestSessionToken = useCallback(async (): Promise<string | null> => {
    const existing = guestTokenRef.current;
    if (existing && existing.expiresAtMs > Date.now() + 60_000) {
      return existing.token;
    }
    try {
      const res = await fetch('/api/cardiology/public-guest/session-token', {
        method: 'POST',
      });
      if (!res.ok) return null;
      const data = (await res.json()) as PublicGuestTokenResponse;
      if (!data.guestToken) return null;
      guestTokenRef.current = {
        token: data.guestToken,
        expiresAtMs: Date.parse(data.expiresAtIso) || Date.now() + 23 * 3_600_000,
      };
      return data.guestToken;
    } catch {
      return null;
    }
  }, []);

  const exportPersonalProgressJson = useCallback((): string => {
    const sanitizedAttempts: Record<string, CardiologyQuestionAttempt> = {};
    for (const [qid, rec] of Object.entries(attempts)) {
      if (!qid || !rec || typeof rec !== 'object') continue;
      sanitizedAttempts[qid] = {
        questionId: String(rec.questionId || qid).slice(0, 120),
        topic: rec.topic,
        subcategory: rec.subcategory ? String(rec.subcategory).slice(0, 120) : undefined,
        difficulty: rec.difficulty,
        guidelineFramework: rec.guidelineFramework,
        hasTrialReferences: Boolean(rec.hasTrialReferences),
        modality: rec.modality || 'qbank',
        selectedIndex: Number.isInteger(rec.selectedIndex) ? rec.selectedIndex : -1,
        isCorrect: Boolean(rec.isCorrect),
        attemptCount: Math.max(0, Number(rec.attemptCount) || 0),
        incorrectCount: Math.max(0, Number(rec.incorrectCount) || 0),
        timeSpentSec: Math.max(0, Number(rec.timeSpentSec) || 0),
        bookmarked: Boolean(rec.bookmarked),
        flagged: Boolean(rec.flagged),
        personalNote: typeof rec.personalNote === 'string' ? rec.personalNote.slice(0, 2000) : '',
        questionVersion: Math.max(1, Number(rec.questionVersion) || 1),
        updatedAtMs: Number(rec.updatedAtMs) || Date.now(),
      };
    }

    const payload = {
      schema: 'cardiology-masterclass-guest-progress-v1',
      exportedAtIso: new Date().toISOString(),
      studyPreferences,
      studyPlannerConfig,
      studyStreak,
      attempts: sanitizedAttempts,
      mockExams: mockExams.slice(0, 50),
      flashcards: flashcards.slice(0, 300),
    };
    return JSON.stringify(payload, null, 2);
  }, [attempts, flashcards, mockExams, studyPlannerConfig, studyPreferences, studyStreak]);

  const importPersonalProgressJson = useCallback(
    (rawJson: string): { ok: boolean; importedAttempts: number; error?: string } => {
      if (!rawJson || rawJson.length > 2 * 1024 * 1024) {
        return { ok: false, importedAttempts: 0, error: 'Progress file is empty or exceeds 2 MB limit.' };
      }
      try {
        const parsed = JSON.parse(rawJson) as Record<string, unknown>;
        if (
          !parsed ||
          typeof parsed !== 'object' ||
          parsed.schema !== 'cardiology-masterclass-guest-progress-v1'
        ) {
          return {
            ok: false,
            importedAttempts: 0,
            error: 'Unrecognized progress backup format. Please select a Cardiology Masterclass progress JSON file.',
          };
        }

        const nextAttempts: Record<string, CardiologyQuestionAttempt> = {};
        if (parsed.attempts && typeof parsed.attempts === 'object' && !Array.isArray(parsed.attempts)) {
          const entries = Object.entries(parsed.attempts as Record<string, unknown>).slice(0, 4000);
          for (const [key, val] of entries) {
            if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
            if (!val || typeof val !== 'object') continue;
            const rec = val as Record<string, unknown>;
            nextAttempts[key] = {
              questionId: String(rec.questionId || key).slice(0, 120),
              topic: (String(rec.topic || 'General Cardiology') as CardiologyTopic),
              subcategory: typeof rec.subcategory === 'string' ? rec.subcategory.slice(0, 120) : undefined,
              difficulty: rec.difficulty as CardiologyQuestionAttempt['difficulty'],
              guidelineFramework: rec.guidelineFramework as CardiologyQuestionAttempt['guidelineFramework'],
              hasTrialReferences: Boolean(rec.hasTrialReferences),
              modality: (['qbank', 'ecg', 'echo', 'imaging', 'case'].includes(String(rec.modality))
                ? rec.modality
                : 'qbank') as CardiologyQuestionAttempt['modality'],
              selectedIndex: Number.isInteger(Number(rec.selectedIndex)) ? Number(rec.selectedIndex) : -1,
              isCorrect: Boolean(rec.isCorrect),
              attemptCount: Math.max(0, Math.min(500, Math.floor(Number(rec.attemptCount) || 0))),
              incorrectCount: Math.max(0, Math.min(500, Math.floor(Number(rec.incorrectCount) || 0))),
              timeSpentSec: Math.max(0, Math.min(86400, Math.floor(Number(rec.timeSpentSec) || 0))),
              bookmarked: Boolean(rec.bookmarked),
              flagged: Boolean(rec.flagged),
              personalNote: typeof rec.personalNote === 'string' ? rec.personalNote.slice(0, 2000) : '',
              questionVersion: Math.max(1, Math.floor(Number(rec.questionVersion) || 1)),
              updatedAtMs: Number(rec.updatedAtMs) || Date.now(),
            };
          }
        }

        const nextExams = Array.isArray(parsed.mockExams)
          ? (parsed.mockExams as CardiologyMockExamRecord[]).slice(0, 50)
          : mockExams;
        const nextFlashcards = Array.isArray(parsed.flashcards)
          ? (parsed.flashcards as CardiologyFlashcardItem[]).slice(0, 300)
          : flashcards;
        const nextStreak =
          typeof parsed.studyStreak === 'number' && Number.isFinite(parsed.studyStreak)
            ? Math.max(0, Math.min(3650, Math.floor(parsed.studyStreak)))
            : studyStreak;

        if (parsed.studyPreferences && typeof parsed.studyPreferences === 'object') {
          const sp = parsed.studyPreferences as Partial<CardiologyStudyPreferences>;
          const mergedPrefs: CardiologyStudyPreferences = {
            ...DEFAULT_STUDY_PREFERENCES,
            ...studyPreferences,
            ...(sp.targetExamName ? { targetExamName: sp.targetExamName } : {}),
            ...(typeof sp.targetExamDate === 'string' ? { targetExamDate: sp.targetExamDate.slice(0, 20) } : {}),
            ...(typeof sp.dailyQuestionTarget === 'number'
              ? { dailyQuestionTarget: Math.min(150, Math.max(5, Math.floor(sp.dailyQuestionTarget))) }
              : {}),
            ...(typeof sp.dailyVisualCaseTarget === 'number'
              ? { dailyVisualCaseTarget: Math.min(50, Math.max(1, Math.floor(sp.dailyVisualCaseTarget))) }
              : {}),
            ...(sp.preferredGuidelineLens ? { preferredGuidelineLens: sp.preferredGuidelineLens } : {}),
          };
          setStudyPreferences(mergedPrefs);
          writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestStudyPrefs, mergedPrefs);
        }

        if (parsed.studyPlannerConfig && typeof parsed.studyPlannerConfig === 'object') {
          const mergedPlan: BetaStudyPlannerConfig = {
            ...DEFAULT_BETA_STUDY_PLANNER_CONFIG,
            ...(parsed.studyPlannerConfig as Partial<BetaStudyPlannerConfig>),
          };
          setStudyPlannerConfig(mergedPlan);
          writeStoredJson(CARDIOLOGY_STORAGE_KEYS.echoStudyPlanConfig, mergedPlan);
        }

        attemptsRef.current = nextAttempts;
        setAttempts(nextAttempts);
        writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestAttempts, nextAttempts);
        setMockExams(nextExams);
        writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestExams, nextExams);
        setFlashcards(nextFlashcards);
        writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestFlashcards, nextFlashcards);
        setStudyStreak(nextStreak);
        writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestStreak, {
          streak: nextStreak,
          lastDate: getLocalDateKey(),
        });

        return { ok: true, importedAttempts: Object.keys(nextAttempts).length };
      } catch {
        return {
          ok: false,
          importedAttempts: 0,
          error: 'Could not parse JSON file. Ensure the file is a valid Cardiology Masterclass backup.',
        };
      }
    },
    [flashcards, mockExams, studyPreferences, studyStreak]
  );

  const resetGuestProgress = useCallback(() => {
    clearPrivateBrowserUserState();
    guestTokenRef.current = null;
    attemptsRef.current = {};
    setAttempts({});
    setMockExams([]);
    setActiveExamSession(null);
    setFlashcards([]);
    setStudyStreak(0);
    setStudyPreferences(DEFAULT_STUDY_PREFERENCES);
    setStudyPlannerConfig(DEFAULT_BETA_STUDY_PLANNER_CONFIG);
  }, []);

  // Firebase Auth listener + strict multi-user isolation + server RBAC hydration
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      const prevUid = previousUidRef.current;
      const nextUid = firebaseUser?.uid || null;

      // Strict account-switching & sign-out isolation: scrub previous user's browser caches
      if (prevUid !== nextUid) {
        resetInMemoryPrivateState();
        previousUidRef.current = nextUid;
      }

      setUser(firebaseUser);
      setAuthError(null);

      if (firebaseUser && firebaseUser.emailVerified) {
        // Never grant client-side admin state prior to server-authoritative verification
        setIsAdmin(false);

        // Hydrate server-authoritative Shared Learning Beta RBAC & permissions
        const me = await fetchBetaMeForUser(firebaseUser);

        // Hydrate isolated Cardiology user profile, attempts & exams for this exact UID
        if (isolationReport.isolated) {
          try {
            const userSnap = await getDoc(doc(db, CARDIOLOGY_COLLECTIONS.users, firebaseUser.uid));
            if (userSnap.exists()) {
              const profile = userSnap.data();
              setStudyPreferences((prev) => ({
                ...prev,
                targetExamName: profile.targetExamName || prev.targetExamName,
                targetExamDate: profile.targetExamDate ?? prev.targetExamDate,
                dailyQuestionTarget: profile.dailyQuestionTarget ?? prev.dailyQuestionTarget,
                dailyVisualCaseTarget: profile.dailyVisualCaseTarget ?? prev.dailyVisualCaseTarget,
                preferredGuidelineLens:
                  profile.preferredGuidelineLens || prev.preferredGuidelineLens,
              }));
              if (typeof profile.studyPlannerJson === 'string') {
                try {
                  const parsedPlanner = JSON.parse(profile.studyPlannerJson) as Partial<BetaStudyPlannerConfig>;
                  setStudyPlannerConfig((prev) => ({ ...prev, ...parsedPlanner }));
                } catch {
                  // ignore malformed planner json
                }
              }
              if (typeof profile.studyStreak === 'number') {
                setStudyStreak(profile.studyStreak);
              }
            } else {
              await upsertCardiologyUserProfile({
                uid: firebaseUser.uid,
                displayName: firebaseUser.displayName || firebaseUser.email || 'Cardiology Learner',
                email: firebaseUser.email || undefined,
                photoUrl: firebaseUser.photoURL || undefined,
                institution: me?.account.institution,
                trainingLevel: me?.account.trainingLevel,
                prefs: DEFAULT_STUDY_PREFERENCES,
                studyStreak: 0,
                lastActiveDate: getLocalDateKey(),
                totalAttempted: 0,
                totalCorrect: 0,
              });
            }

            const [remoteAttempts, remoteExams] = await Promise.all([
              loadCardiologyUserAttempts(firebaseUser.uid),
              loadCardiologyUserExamSessions(firebaseUser.uid),
            ]);
            attemptsRef.current = remoteAttempts;
            setAttempts(remoteAttempts);
            setMockExams(remoteExams);
          } catch {
            // Keep isolated empty state cleanly if offline
          }
        }
      } else {
        setIsAdmin(false);
        setBetaAccess(null);
      }

      setAuthReady(true);
    });

    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isolationReport.isolated]);

  const recordQuestionAttempt = useCallback(
    async (params: {
      question: Pick<
        CardiologyQuestion,
        | 'id'
        | 'category'
        | 'subcategory'
        | 'difficulty'
        | 'guidelineFramework'
        | 'trialReferenceIds'
        | 'version'
      >;
      selectedIndex: number;
      isCorrect: boolean;
      timeSpentSec: number;
      modality?: CardiologyQuestionAttempt['modality'];
      ecgDomain?: CardiologyQuestionAttempt['ecgDomain'];
      ecgCategory?: string;
      linkedEcgCaseId?: string;
      measurementErrorDelta?: number;
      confidenceLevel?: 'low' | 'medium' | 'high';
    }) => {
      const currentMap = attemptsRef.current;
      const prev = currentMap[params.question.id];
      const nextAttempt: CardiologyQuestionAttempt = {
        questionId: params.question.id,
        topic: params.question.category,
        subcategory: params.question.subcategory,
        difficulty: params.question.difficulty,
        guidelineFramework: params.question.guidelineFramework,
        hasTrialReferences: (params.question.trialReferenceIds || []).length > 0,
        modality: params.modality || 'qbank',
        ...(params.ecgDomain ? { ecgDomain: params.ecgDomain } : prev?.ecgDomain ? { ecgDomain: prev.ecgDomain } : {}),
        ...(params.ecgCategory ? { ecgCategory: params.ecgCategory } : prev?.ecgCategory ? { ecgCategory: prev.ecgCategory } : {}),
        ...(params.linkedEcgCaseId ? { linkedEcgCaseId: params.linkedEcgCaseId } : prev?.linkedEcgCaseId ? { linkedEcgCaseId: prev.linkedEcgCaseId } : {}),
        ...(typeof params.measurementErrorDelta === 'number'
          ? { measurementErrorDelta: params.measurementErrorDelta }
          : {}),
        ...(params.confidenceLevel
          ? { confidenceLevel: params.confidenceLevel }
          : prev?.confidenceLevel
          ? { confidenceLevel: prev.confidenceLevel }
          : {}),
        selectedIndex: params.selectedIndex,
        isCorrect: params.isCorrect,
        attemptCount: (prev?.attemptCount || 0) + 1,
        incorrectCount: (prev?.incorrectCount || 0) + (params.isCorrect ? 0 : 1),
        timeSpentSec: Math.max(1, Math.round(params.timeSpentSec)),
        bookmarked: prev?.bookmarked ?? false,
        flagged: prev?.flagged ?? false,
        personalNote: prev?.personalNote ?? '',
        questionVersion: params.question.version || 1,
        updatedAtMs: Date.now(),
      };

      const nextMap = { ...currentMap, [params.question.id]: nextAttempt };
      attemptsRef.current = nextMap;
      setAttempts(nextMap);
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestAttempts, nextMap);
      const nextStreak = touchStreak();

      if (user?.uid && user.emailVerified && isolationReport.isolated) {
        const answered = Object.values(nextMap).filter((a) => a.attemptCount > 0);
        await upsertCardiologyUserProfile({
          uid: user.uid,
          displayName: user.displayName || user.email || 'Cardiology Learner',
          prefs: studyPreferences,
          studyStreak: nextStreak,
          lastActiveDate: getLocalDateKey(),
          totalAttempted: answered.length,
          totalCorrect: answered.filter((a) => a.isCorrect).length,
        }).catch(() => {});
        await saveCardiologyAttemptToFirestore(user.uid, nextAttempt).catch(() => {});
      }
    },
    [isolationReport.isolated, studyPreferences, touchStreak, user]
  );

  const toggleQuestionBookmark = useCallback(
    async (questionId: string, topic: CardiologyTopic) => {
      const currentMap = attemptsRef.current;
      const prev = currentMap[questionId];
      const nextAttempt: CardiologyQuestionAttempt = prev
        ? { ...prev, bookmarked: !prev.bookmarked, updatedAtMs: Date.now() }
        : {
            questionId,
            topic,
            modality: 'qbank',
            selectedIndex: -1,
            isCorrect: false,
            attemptCount: 0,
            incorrectCount: 0,
            timeSpentSec: 0,
            bookmarked: true,
            flagged: false,
            updatedAtMs: Date.now(),
          };

      const nextMap = { ...currentMap, [questionId]: nextAttempt };
      attemptsRef.current = nextMap;
      setAttempts(nextMap);
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestAttempts, nextMap);

      if (user?.uid && user.emailVerified && isolationReport.isolated) {
        await saveCardiologyAttemptToFirestore(user.uid, nextAttempt).catch(() => {});
      }
    },
    [isolationReport.isolated, user]
  );

  const toggleQuestionFlag = useCallback(
    async (questionId: string, topic: CardiologyTopic) => {
      const currentMap = attemptsRef.current;
      const prev = currentMap[questionId];
      const nextAttempt: CardiologyQuestionAttempt = prev
        ? { ...prev, flagged: !prev.flagged, updatedAtMs: Date.now() }
        : {
            questionId,
            topic,
            modality: 'qbank',
            selectedIndex: -1,
            isCorrect: false,
            attemptCount: 0,
            incorrectCount: 0,
            timeSpentSec: 0,
            bookmarked: false,
            flagged: true,
            updatedAtMs: Date.now(),
          };

      const nextMap = { ...currentMap, [questionId]: nextAttempt };
      attemptsRef.current = nextMap;
      setAttempts(nextMap);
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestAttempts, nextMap);

      if (user?.uid && user.emailVerified && isolationReport.isolated) {
        await saveCardiologyAttemptToFirestore(user.uid, nextAttempt).catch(() => {});
      }
    },
    [isolationReport.isolated, user]
  );

  const savePersonalNote = useCallback(
    async (questionId: string, topic: CardiologyTopic, note: string) => {
      const currentMap = attemptsRef.current;
      const prev = currentMap[questionId];
      const nextAttempt: CardiologyQuestionAttempt = prev
        ? { ...prev, personalNote: note.slice(0, 2000), updatedAtMs: Date.now() }
        : {
            questionId,
            topic,
            modality: 'qbank',
            selectedIndex: -1,
            isCorrect: false,
            attemptCount: 0,
            incorrectCount: 0,
            timeSpentSec: 0,
            bookmarked: false,
            flagged: false,
            personalNote: note.slice(0, 2000),
            updatedAtMs: Date.now(),
          };

      const nextMap = { ...currentMap, [questionId]: nextAttempt };
      attemptsRef.current = nextMap;
      setAttempts(nextMap);
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestAttempts, nextMap);

      if (user?.uid && user.emailVerified && isolationReport.isolated) {
        await saveCardiologyAttemptToFirestore(user.uid, nextAttempt).catch(() => {});
      }
    },
    [isolationReport.isolated, user]
  );

  const completeExamSession = useCallback(
    async (
      record: CardiologyMockExamRecord,
      weakTopics: string[],
      answers: Record<string, number>
    ) => {
      const nextExams = [record, ...mockExams].slice(0, 50);
      setMockExams(nextExams);
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestExams, nextExams);
      saveActiveExamSession(null);

      if (user?.uid && user.emailVerified && isolationReport.isolated) {
        await saveCardiologyExamSessionToFirestore(user.uid, record, weakTopics, answers).catch(
          () => {}
        );
      }
    },
    [isolationReport.isolated, mockExams, saveActiveExamSession, user]
  );

  const createFlashcardFromQuestion = useCallback(
    async (card: Omit<CardiologyFlashcardItem, 'id' | 'createdAtMs'>) => {
      const item: CardiologyFlashcardItem = {
        ...card,
        id: `fc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAtMs: Date.now(),
      };
      const next = [item, ...flashcards].slice(0, 300);
      setFlashcards(next);
      writeStoredJson(CARDIOLOGY_STORAGE_KEYS.guestFlashcards, next);
      if (user?.uid && user.emailVerified && isolationReport.isolated) {
        await saveCardiologyFlashcardToFirestore(user.uid, item).catch(() => {});
      }
    },
    [flashcards, isolationReport.isolated, user]
  );

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to complete Google sign-in.';
      setAuthError(msg);
    }
  }, []);

  const signInAsAdministrator = useCallback(async () => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, adminGoogleProvider);
      if (cred.user && cred.user.emailVerified) {
        await fetchBetaMeForUser(cred.user);
        setActiveModule('admin');
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to complete administrator sign-in.';
      setAuthError(msg);
    }
  }, [fetchBetaMeForUser]);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    try {
      resetInMemoryPrivateState();
      setBetaAccess(null);
      setIsAdmin(false);
      previousUidRef.current = null;
      await signOut(auth);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to sign out cleanly.';
      setAuthError(msg);
    }
  }, [resetInMemoryPrivateState]);

  const isBootstrappedAdmin = Boolean(
    user && user.emailVerified && betaAccess?.permissions.isPrimaryAdmin
  );

  const adaptiveAnalytics = useMemo(
    () => computeCardiologyAdaptiveAnalytics(attempts),
    [attempts]
  );

  const dashboardMetrics = useMemo<CardiologyDashboardMetrics>(() => {
    const attemptList = Object.values(attempts).filter((a) => a.attemptCount > 0);
    const qbankAttempts = attemptList.filter((a) => a.modality === 'qbank');
    const ecgAttempts = attemptList.filter((a) => a.modality === 'ecg');
    const echoAttempts = attemptList.filter((a) => a.modality === 'echo');

    const totalQuestionsAttempted = qbankAttempts.length;
    const totalQuestionsCorrect = qbankAttempts.filter((a) => a.isCorrect).length;
    const percentageCorrect =
      totalQuestionsAttempted > 0
        ? Math.round((totalQuestionsCorrect / totalQuestionsAttempted) * 100)
        : 0;

    const ecgAttempted = ecgAttempts.length;
    const ecgCorrect = ecgAttempts.filter((a) => a.isCorrect).length;
    const ecgAccuracyPct =
      ecgAttempted > 0 ? Math.round((ecgCorrect / ecgAttempted) * 100) : null;

    const echoAttempted = echoAttempts.length;
    const echoCorrect = echoAttempts.filter((a) => a.isCorrect).length;
    const echoAccuracyPct =
      echoAttempted > 0 ? Math.round((echoCorrect / echoAttempted) * 100) : null;

    const mockExamsCompleted = mockExams.length;
    const mockExamMeanPct =
      mockExamsCompleted > 0
        ? Math.round(mockExams.reduce((sum, e) => sum + e.percentage, 0) / mockExamsCompleted)
        : null;

    const weeklyActivity = buildWeeklyActivity(attempts);
    const todayKey = getLocalDateKey();
    const todayPoint = weeklyActivity.find((d) => d.dateKey === todayKey) || {
      questionsAnswered: 0,
      visualCasesCompleted: 0,
    };

    const topicPerformance = adaptiveAnalytics.byCategory.map((row) => ({
      topic: row.label as CardiologyTopic,
      targetQuestions: row.targetQuestions,
      blueprintWeightPct: row.blueprintWeightPct,
      attempted: row.attempted,
      correct: row.correct,
      accuracyPct: row.accuracyPct,
    }));

    const weakestTopics = topicPerformance
      .filter((t) => t.attempted > 0 && t.accuracyPct !== null && t.accuracyPct < 75)
      .sort((a, b) => (a.accuracyPct ?? 0) - (b.accuracyPct ?? 0))
      .slice(0, 5)
      .map((t) => ({
        topic: t.topic,
        attempted: t.attempted,
        accuracyPct: t.accuracyPct ?? 0,
      }));

    const recommendedTopics = adaptiveAnalytics.priorityRecommendations.map((r) => {
      const domain = CARDIOLOGY_CURRICULUM_DOMAINS.find((d) => d.topic === r.topic);
      return {
        ...r,
        targetQuestions: domain?.targetQuestions ?? 0,
      };
    });

    const allAttemptRecords = Object.values(attempts);
    const bookmarkedCount = allAttemptRecords.filter((a) => a.bookmarked).length;
    const flaggedCount = allAttemptRecords.filter((a) => a.flagged).length;

    return {
      totalQuestionsAttempted,
      totalQuestionsCorrect,
      percentageCorrect,
      qbankCompletionPct:
        CARDIOLOGY_HEADLINE_TARGET_QUESTIONS > 0
          ? Math.round((totalQuestionsAttempted / CARDIOLOGY_HEADLINE_TARGET_QUESTIONS) * 1000) / 10
          : 0,
      qbankTargetTotal: CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
      publishedQuestionsCount,
      ecgAttempted,
      ecgCorrect,
      ecgAccuracyPct,
      ecgTargetTotal: CARDIOLOGY_TARGET_ECG_CASES,
      echoAttempted,
      echoCorrect,
      echoAccuracyPct,
      echoTargetTotal: CARDIOLOGY_TARGET_ECHO_CASES,
      mockExamsCompleted,
      mockExamMeanPct,
      studyStreak,
      dailyQuestionsToday: todayPoint.questionsAnswered,
      dailyVisualCasesToday: todayPoint.visualCasesCompleted,
      dailyQuestionTarget: studyPreferences.dailyQuestionTarget,
      dailyVisualCaseTarget: studyPreferences.dailyVisualCaseTarget,
      weeklyActivity,
      bookmarkedCount,
      flaggedCount,
      daysUntilExam: computeDaysUntilExam(studyPreferences.targetExamDate),
      topicPerformance,
      weakestTopics,
      recommendedTopics,
    };
  }, [
    adaptiveAnalytics,
    attempts,
    mockExams,
    publishedQuestionsCount,
    studyPreferences,
    studyStreak,
  ]);

  const value = useMemo<CardiologyContextValue>(
    () => ({
      user,
      authReady,
      isAdmin,
      isBootstrappedAdmin,
      authError,
      signInWithGoogle,
      signInAsAdministrator,
      signOutUser,
      isolationReport,
      theme,
      toggleTheme,
      sidebarCollapsed,
      toggleSidebarCollapsed,
      activeModule,
      setActiveModule,
      qbankLaunchFilter,
      launchQBankWithFilter,
      clearQBankLaunchFilter,
      studyPreferences,
      updateStudyPreferences,
      attempts,
      recordQuestionAttempt,
      betaAccess,
      betaAccessLoading,
      pendingInviteToken,
      clearPendingInviteToken,
      refreshBetaAccess,
      redeemInviteToken,
      submitAccessRequest,
      updateBetaProfile,
      studyPlannerConfig,
      updateStudyPlannerConfig,
      publicGuestStatus,
      refreshPublicGuestStatus,
      ensureGuestSessionToken,
      clearGuestSessionToken,
      exportPersonalProgressJson,
      importPersonalProgressJson,
      resetGuestProgress,
      toggleQuestionBookmark,
      toggleQuestionFlag,
      savePersonalNote,
      activeExamSession,
      saveActiveExamSession,
      activeBetaSession,
      saveActiveBetaSession,
      completeExamSession,
      flashcards,
      createFlashcardFromQuestion,
      publishedQuestionsCount,
      setPublishedQuestionsCount,
      mockExams,
      dashboardMetrics,
      adaptiveAnalytics,
    }),
    [
      activeBetaSession,
      activeExamSession,
      activeModule,
      adaptiveAnalytics,
      attempts,
      authError,
      authReady,
      betaAccess,
      betaAccessLoading,
      clearGuestSessionToken,
      clearPendingInviteToken,
      clearQBankLaunchFilter,
      completeExamSession,
      createFlashcardFromQuestion,
      dashboardMetrics,
      ensureGuestSessionToken,
      exportPersonalProgressJson,
      flashcards,
      importPersonalProgressJson,
      isAdmin,
      isBootstrappedAdmin,
      isolationReport,
      launchQBankWithFilter,
      mockExams,
      pendingInviteToken,
      publicGuestStatus,
      publishedQuestionsCount,
      qbankLaunchFilter,
      recordQuestionAttempt,
      redeemInviteToken,
      refreshBetaAccess,
      refreshPublicGuestStatus,
      resetGuestProgress,
      saveActiveBetaSession,
      saveActiveExamSession,
      savePersonalNote,
      sidebarCollapsed,
      signInWithGoogle,
      signInAsAdministrator,
      signOutUser,
      studyPlannerConfig,
      studyPreferences,
      submitAccessRequest,
      theme,
      toggleQuestionBookmark,
      toggleQuestionFlag,
      toggleSidebarCollapsed,
      toggleTheme,
      updateBetaProfile,
      updateStudyPlannerConfig,
      updateStudyPreferences,
      user,
    ]
  );

  return <CardiologyContext.Provider value={value}>{children}</CardiologyContext.Provider>;
}

export function useCardiology() {
  const ctx = useContext(CardiologyContext);
  if (!ctx) {
    throw new Error('useCardiology must be used within CardiologyProvider');
  }
  return ctx;
}
