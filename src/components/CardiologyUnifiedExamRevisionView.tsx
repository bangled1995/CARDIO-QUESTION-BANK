import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Flag,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { EVIDENCE_FLASHCARDS_REGISTRY } from '../data/evidenceFlashcards';
import type { CardiologyQuestionDifficulty } from '../types/cardiology';
import type {
  UnifiedBankKey,
  UnifiedCatalogSummary,
  UnifiedDeckFilter,
  UnifiedExamCompletionReport,
  UnifiedExamMode,
  UnifiedExamPreset,
  UnifiedExamSessionPayload,
  UnifiedQuestionGradingFeedback,
} from '../types/unifiedExam';
import {
  computeExamCountdownMetrics,
  computeSm2NextState,
  loadUnifiedRevisionStore,
  mergeCompletedExamIntoStore,
  saveUnifiedRevisionStore,
  type UnifiedLocalRevisionStore,
} from '../utils/unifiedRevisionEngine';

type WorkspaceTab = 'builder' | 'runner' | 'flashcards' | 'planner';

interface Props {
  initialTab?: WorkspaceTab;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const CardiologyUnifiedExamRevisionView: React.FC<Props> = ({
  initialTab = 'builder',
}) => {
  const { user, isAdmin, signInWithGoogle } = useCardiology();

  const [tab, setTab] = useState<WorkspaceTab>(initialTab);
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Catalog & Admin Preview State
  const [adminDraftPreview, setAdminDraftPreview] = useState<boolean>(isAdmin);
  useEffect(() => {
    setAdminDraftPreview(isAdmin);
  }, [isAdmin]);

  const [catalog, setCatalog] = useState<UnifiedCatalogSummary | null>(null);
  const [catalogLoading, setCatalogLoading] = useState<boolean>(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  // Local Deterministic Revision Store (SM-2, Exam History, Incorrect/Unanswered/Bookmarked Decks, Countdown Plan)
  const [revStore, setRevStore] = useState<UnifiedLocalRevisionStore>(() =>
    loadUnifiedRevisionStore()
  );

  // Custom Cross-Bank Builder Controls
  const [selectedBanks, setSelectedBanks] = useState<UnifiedBankKey[]>([
    'general',
    'ecg',
    'echo',
    'angio',
    'cmr',
    'ct',
    'haemodynamics',
    'integratedCases',
    'evidence',
  ]);
  const [customMode, setCustomMode] = useState<UnifiedExamMode>('tutor');
  const [customDifficulty, setCustomDifficulty] = useState<'ALL' | CardiologyQuestionDifficulty>('ALL');
  const [customGuideline, setCustomGuideline] = useState<'ALL' | 'ESC' | 'ACC/AHA' | 'Comparative'>('ALL');
  const [customDeckFilter, setCustomDeckFilter] = useState<UnifiedDeckFilter>('all');
  const [customCount, setCustomCount] = useState<number>(20);
  const [customDurationMin, setCustomDurationMin] = useState<number>(30);

  // Active Exam Session State
  const [activePayload, setActivePayload] = useState<UnifiedExamSessionPayload | null>(null);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [startingExam, setStartingExam] = useState<boolean>(false);
  const [submittingAnswer, setSubmittingAnswer] = useState<boolean>(false);
  const [completingExam, setCompletingExam] = useState<boolean>(false);
  const [examError, setExamError] = useState<string | null>(null);
  const [completionReport, setCompletionReport] = useState<UnifiedExamCompletionReport | null>(null);
  const [remainingSec, setRemainingSec] = useState<number | null>(null);

  // SM-2 Spaced Repetition Flashcards State (150 Evidence Flashcards)
  const [fcDomainFilter, setFcDomainFilter] = useState<string>('ALL');
  const [fcDueOnly, setFcDueOnly] = useState<boolean>(false);
  const [fcIndex, setFcIndex] = useState<number>(0);
  const [fcFlipped, setFcFlipped] = useState<boolean>(false);

  const fetchAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (user) {
      try {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      } catch {
        // Proceed without token; server enforces fail-closed checks
      }
    }
    return headers;
  }, [user]);

  const loadCatalog = useCallback(async () => {
    setCatalogLoading(true);
    setCatalogError(null);
    try {
      const headers = await fetchAuthHeaders();
      const wantDrafts = Boolean(isAdmin && adminDraftPreview);
      const res = await fetch(
        `/api/cardiology/unified-exam/catalog?includeDrafts=${wantDrafts ? 'true' : 'false'}`,
        { headers }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Unable to load unified examination catalog.');
      }
      setCatalog(data as UnifiedCatalogSummary);
    } catch (err) {
      setCatalogError(err instanceof Error ? err.message : 'Unable to load examination catalog.');
    } finally {
      setCatalogLoading(false);
    }
  }, [adminDraftPreview, fetchAuthHeaders, isAdmin]);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  // Countdown timer tick for active timed sessions
  useEffect(() => {
    if (!activePayload?.session.deadlineIso || activePayload.session.completed || completionReport) {
      setRemainingSec(null);
      return;
    }
    const deadlineMs = Date.parse(activePayload.session.deadlineIso);
    const update = () => {
      const diff = Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000));
      setRemainingSec(diff);
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [activePayload?.session.deadlineIso, activePayload?.session.completed, completionReport]);

  const startSession = useCallback(
    async (opts: {
      preset: UnifiedExamPreset;
      mode?: UnifiedExamMode;
      banks?: UnifiedBankKey[];
      questionCount?: number;
      durationMinutes?: number;
      difficulty?: 'ALL' | CardiologyQuestionDifficulty;
      guidelineFramework?: 'ALL' | 'ESC' | 'ACC/AHA' | 'Comparative';
      deckFilter?: UnifiedDeckFilter;
    }) => {
      setExamError(null);
      setCompletionReport(null);
      if (!user) {
        setExamError('Sign in to start a server-authoritative examination or revision session.');
        return;
      }
      setStartingExam(true);
      try {
        const headers = await fetchAuthHeaders();
        const res = await fetch('/api/cardiology/unified-exam/sessions', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            preset: opts.preset,
            mode: opts.mode,
            banks: opts.banks,
            questionCount: opts.questionCount,
            durationMinutes: opts.durationMinutes,
            difficulty: opts.difficulty,
            guidelineFramework: opts.guidelineFramework,
            deckFilter: opts.deckFilter,
            includeDrafts: Boolean(isAdmin && adminDraftPreview),
            incorrectQuestionIds: revStore.incorrectIds,
            attemptedQuestionIds: revStore.attemptedIds,
            bookmarkedQuestionIds: revStore.bookmarkedIds,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Could not start examination session.');
        }
        setActivePayload(data as UnifiedExamSessionPayload);
        setCurrentIdx(0);
        setTab('runner');
      } catch (err) {
        setExamError(err instanceof Error ? err.message : 'Unable to start examination session.');
      } finally {
        setStartingExam(false);
      }
    },
    [adminDraftPreview, fetchAuthHeaders, isAdmin, revStore.attemptedIds, revStore.bookmarkedIds, revStore.incorrectIds, user]
  );

  const handleSelectAnswer = useCallback(
    async (questionId: string, selectedIndex: number) => {
      if (!activePayload || activePayload.session.completed || submittingAnswer) return;
      setSubmittingAnswer(true);
      setExamError(null);
      try {
        const headers = await fetchAuthHeaders();
        const res = await fetch(
          `/api/cardiology/unified-exam/sessions/${activePayload.session.sessionId}/answer`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({ questionId, selectedIndex }),
          }
        );
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || 'Unable to record answer.');
        }
        setActivePayload((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            session: data.session,
            recordedAnswers: {
              ...prev.recordedAnswers,
              [questionId]: {
                selectedIndex: data.selectedIndex,
                feedback: data.feedback as UnifiedQuestionGradingFeedback | undefined,
              },
            },
          };
        });
      } catch (err) {
        setExamError(err instanceof Error ? err.message : 'Unable to submit answer.');
      } finally {
        setSubmittingAnswer(false);
      }
    },
    [activePayload, fetchAuthHeaders, submittingAnswer]
  );

  const handleToggleFlag = useCallback(
    async (questionId: string) => {
      if (!activePayload) return;
      const isFlagged = activePayload.session.flaggedIds.includes(questionId);
      try {
        const headers = await fetchAuthHeaders();
        const res = await fetch(
          `/api/cardiology/unified-exam/sessions/${activePayload.session.sessionId}/flag`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({ questionId, flagged: !isFlagged }),
          }
        );
        const data = await res.json();
        if (res.ok && data.session) {
          setActivePayload((prev) => (prev ? { ...prev, session: data.session } : prev));
        }
      } catch {
        // Ignore transient flag toggle failure
      }
    },
    [activePayload, fetchAuthHeaders]
  );

  const handleToggleBookmark = useCallback((questionId: string) => {
    setRevStore((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      const next: UnifiedLocalRevisionStore = {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedIds],
      };
      saveUnifiedRevisionStore(next);
      return next;
    });
  }, []);

  const handleCompleteExam = useCallback(async () => {
    if (!activePayload || completingExam) return;
    setCompletingExam(true);
    setExamError(null);
    try {
      const headers = await fetchAuthHeaders();
      const res = await fetch(
        `/api/cardiology/unified-exam/sessions/${activePayload.session.sessionId}/complete`,
        {
          method: 'POST',
          headers,
        }
      );
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Unable to complete examination.');
      }
      const report = data as UnifiedExamCompletionReport;
      setCompletionReport(report);
      setActivePayload((prev) =>
        prev
          ? {
              ...prev,
              session: { ...prev.session, completed: true, completedAtIso: new Date().toISOString() },
            }
          : prev
      );
      setRevStore((prev) => mergeCompletedExamIntoStore(prev, report));
    } catch (err) {
      setExamError(err instanceof Error ? err.message : 'Unable to finalise exam.');
    } finally {
      setCompletingExam(false);
    }
  }, [activePayload, completingExam, fetchAuthHeaders]);

  // Keyboard shortcuts during active exam runner (1-5 select, N next, P prev, F flag, B bookmark)
  const currentQuestion = activePayload?.questions[currentIdx] ?? null;
  useEffect(() => {
    if (tab !== 'runner' || !currentQuestion || completionReport) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        handleSelectAnswer(currentQuestion.id, Number(e.key) - 1);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        setCurrentIdx((i) =>
          activePayload ? Math.min(activePayload.questions.length - 1, i + 1) : i
        );
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleToggleFlag(currentQuestion.id);
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        handleToggleBookmark(currentQuestion.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activePayload,
    completionReport,
    currentQuestion,
    handleSelectAnswer,
    handleToggleBookmark,
    handleToggleFlag,
    tab,
  ]);

  // Evidence Flashcards SM-2 filtered deck
  const fcDomains = useMemo(
    () => Array.from(new Set(EVIDENCE_FLASHCARDS_REGISTRY.map((c) => c.domain))),
    []
  );

  const filteredFlashcards = useMemo(() => {
    const nowMs = Date.now();
    return EVIDENCE_FLASHCARDS_REGISTRY.filter((card) => {
      if (fcDomainFilter !== 'ALL' && card.domain !== fcDomainFilter) return false;
      if (fcDueOnly) {
        const state = revStore.sm2Cards[card.id];
        if (state && Date.parse(state.nextReviewIso) > nowMs) return false;
      }
      return true;
    });
  }, [fcDomainFilter, fcDueOnly, revStore.sm2Cards]);

  const activeFlashcard =
    filteredFlashcards.length > 0
      ? filteredFlashcards[fcIndex % filteredFlashcards.length]
      : null;

  const dueFlashcardsCount = useMemo(() => {
    const nowMs = Date.now();
    return EVIDENCE_FLASHCARDS_REGISTRY.filter((card) => {
      const state = revStore.sm2Cards[card.id];
      return !state || Date.parse(state.nextReviewIso) <= nowMs;
    }).length;
  }, [revStore.sm2Cards]);

  const handleRateFlashcard = (quality: 0 | 3 | 4 | 5) => {
    if (!activeFlashcard) return;
    setRevStore((prev) => {
      const nextCard = computeSm2NextState(
        prev.sm2Cards[activeFlashcard.id],
        {
          itemId: activeFlashcard.id,
          itemType: 'evidence_flashcard',
          bankKey: 'evidence_flashcards',
          label: activeFlashcard.cardCode,
          category: activeFlashcard.category,
        },
        quality
      );
      const next: UnifiedLocalRevisionStore = {
        ...prev,
        sm2Cards: { ...prev.sm2Cards, [activeFlashcard.id]: nextCard },
      };
      saveUnifiedRevisionStore(next);
      return next;
    });
    setFcFlipped(false);
    setFcIndex((i) => i + 1);
  };

  const countdown = useMemo(
    () =>
      computeExamCountdownMetrics(
        revStore.studyPlan,
        catalog?.totalAuthoredQuestions ?? 3050,
        revStore.attemptedIds.length
      ),
    [catalog?.totalAuthoredQuestions, revStore.attemptedIds.length, revStore.studyPlan]
  );

  const weakCategories = useMemo(() => {
    return Object.entries(revStore.categoryStats)
      .map(([cat, st]) => ({
        category: cat,
        answered: st.answered,
        correct: st.correct,
        accuracyPct: st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0,
      }))
      .sort((a, b) => a.accuracyPct - b.accuracyPct)
      .slice(0, 8);
  }, [revStore.categoryStats]);

  const toggleBankSelection = (bankKey: UnifiedBankKey) => {
    setSelectedBanks((prev) =>
      prev.includes(bankKey)
        ? prev.length > 1
          ? prev.filter((k) => k !== bankKey)
          : prev
        : [...prev, bankKey]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#9F1239] dark:text-rose-400">
            Postgraduate Cardiology Examination & Intelligent Revision Engine
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white font-display">
            Unified Mock Examinations & Spaced Repetition
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>{catalog?.totalAuthoredQuestions.toLocaleString() ?? '3,050'} authored questions across 9 banks</span>
            <span aria-hidden="true">·</span>
            <span>{EVIDENCE_FLASHCARDS_REGISTRY.length} evidence flashcards</span>
            <span aria-hidden="true">·</span>
            <span>Deterministic SM-2 & server-authoritative grading</span>
          </div>
        </div>

        {/* Segmented Workspace Navigation */}
        <div
          role="tablist"
          aria-label="Examination and revision workspace sections"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg self-start lg:self-auto"
        >
          {(
            [
              { id: 'builder', label: 'Exam Builder', icon: ClipboardCheck },
              {
                id: 'runner',
                label: activePayload ? `Active Session (${activePayload.session.answeredCount}/${activePayload.session.totalQuestions})` : 'Exam Runner',
                icon: Play,
              },
              { id: 'flashcards', label: `SM-2 Flashcards (${dueFlashcardsCount})`, icon: Layers },
              { id: 'planner', label: 'Countdown & Analytics', icon: Calendar },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-[#0B1F3A] dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clinical Governance & Preview Mode Notice */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-sm">
            <p className="font-semibold text-[#0B1F3A] dark:text-white">
              Pre-Publication Governance Active — Official Scored Learner Exams Disabled
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              All {catalog?.totalAuthoredQuestions.toLocaleString() ?? '3,050'} authored questions are held in protected server-side Draft storage ({catalog?.totalPublishedQuestions ?? 0} published) awaiting independent specialist review.
              {isAdmin
                ? ' As a verified administrator, you may run full interactive simulations in Admin Draft Preview Mode (excluded from official learner analytics).'
                : ' Sign in with an authorised administrator account to preview unpublished drafts, or study the 150 SM-2 evidence flashcards and countdown planner.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {!user ? (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-rose-700 hover:bg-slate-800 dark:hover:bg-rose-600 rounded-lg whitespace-nowrap cursor-pointer"
            >
              Sign In
            </button>
          ) : isAdmin ? (
            <button
              type="button"
              onClick={() => setAdminDraftPreview((v) => !v)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border whitespace-nowrap transition-colors cursor-pointer ${
                adminDraftPreview
                  ? 'bg-[#9F1239] text-white border-[#9F1239]'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
              }`}
            >
              {adminDraftPreview ? 'Admin Draft Preview: Enabled' : 'Enable Admin Draft Preview'}
            </button>
          ) : (
            <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
              Learner Mode · 0 published
            </span>
          )}
        </div>
      </div>

      {catalogError && (
        <div
          role="alert"
          className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl p-4 text-sm text-rose-800 dark:text-rose-200 flex items-center gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{catalogError}</span>
        </div>
      )}

      {examError && (
        <div
          role="alert"
          className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-4 text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{examError}</span>
          </div>
          <button
            type="button"
            onClick={() => setExamError(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* ===================== TAB 1: EXAM BUILDER & PRESETS ===================== */}
      {tab === 'builder' && (
        <div className="space-y-6">
          {/* KPI Strip across 9 Banks */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Unified Question Inventory</p>
              <p className="text-2xl font-bold text-[#0B1F3A] dark:text-white tabular-nums mt-1">
                {catalogLoading ? '...' : catalog?.totalAuthoredQuestions.toLocaleString() ?? '3,050'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                {catalog?.totalAvailableForCaller.toLocaleString() ?? 0} available in current mode
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Personal Revision Decks</p>
              <p className="text-2xl font-bold text-[#0B1F3A] dark:text-white tabular-nums mt-1">
                {revStore.incorrectIds.length} missed · {revStore.bookmarkedIds.length} saved
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                {revStore.attemptedIds.length} questions attempted
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Daily & Weekly Challenges</p>
              <p className="text-base font-semibold text-[#0B1F3A] dark:text-white tabular-nums mt-1.5">
                {catalog?.dailyChallengeKey ?? 'Today'} · {catalog?.weeklyChallengeKey ?? 'This Week'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Deterministic cross-bank rotation
              </p>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">Exam Countdown</p>
              <p className="text-2xl font-bold text-[#0B1F3A] dark:text-white tabular-nums mt-1">
                {countdown.daysRemaining} days
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                Target pace: {countdown.recommendedDailyPace} Q/day
              </p>
            </div>
          </div>

          {/* Board Exam Presets */}
          <section aria-labelledby="presets-heading" className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 id="presets-heading" className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
                Board Examination Simulations & Challenges
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Server-authoritative selection & timing
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {(catalog?.presets ?? []).map((preset) => (
                <div
                  key={preset.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
                      {preset.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {preset.subtitle}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 tabular-nums">
                      {preset.defaultQuestionCount} Qs · {preset.defaultDurationMinutes} min ·{' '}
                      {preset.defaultMode === 'timed_exam' ? 'Timed Exam' : 'Tutor Mode'} · {preset.guidelineFocus}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={startingExam}
                    onClick={() =>
                      startSession({
                        preset: preset.id,
                        mode: preset.defaultMode,
                        banks: preset.recommendedBanks,
                        questionCount: preset.defaultQuestionCount,
                        durationMinutes: preset.defaultDurationMinutes,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-rose-700 hover:bg-slate-800 dark:hover:bg-rose-600 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{startingExam ? 'Preparing Session...' : 'Launch Simulation'}</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Custom Cross-Bank Exam Builder */}
          <section
            aria-labelledby="custom-builder-heading"
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                <h2 id="custom-builder-heading" className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
                  Custom Cross-Bank Examination Builder
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  setSelectedBanks([
                    'general',
                    'ecg',
                    'echo',
                    'angio',
                    'cmr',
                    'ct',
                    'haemodynamics',
                    'integratedCases',
                    'evidence',
                  ])
                }
                className="text-xs font-medium text-[#9F1239] dark:text-rose-400 hover:underline self-start sm:self-auto cursor-pointer"
              >
                Select All 9 Banks
              </button>
            </div>

            {/* 9 Question Bank Selector Grid */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                1. Choose Question Banks ({selectedBanks.length}/9 selected)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {(catalog?.banks ?? []).map((bank) => {
                  const checked = selectedBanks.includes(bank.key);
                  return (
                    <button
                      key={bank.key}
                      type="button"
                      onClick={() => toggleBankSelection(bank.key)}
                      aria-pressed={checked}
                      className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        checked
                          ? 'bg-slate-50 dark:bg-slate-800/80 border-[#0B1F3A] dark:border-rose-500'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0B1F3A] dark:text-white truncate">
                          {bank.label}
                        </span>
                        <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                          {bank.authoredCount}/{bank.targetCount}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                        {bank.availableForCallerCount} selectable · {bank.publishedCount} published
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Parameters Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">Mode</span>
                <select
                  value={customMode}
                  onChange={(e) => setCustomMode(e.target.value as UnifiedExamMode)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                >
                  <option value="tutor">Tutor Mode (Immediate Feedback)</option>
                  <option value="timed_exam">Timed Exam (Feedback at End)</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">Difficulty</span>
                <select
                  value={customDifficulty}
                  onChange={(e) =>
                    setCustomDifficulty(e.target.value as 'ALL' | CardiologyQuestionDifficulty)
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                >
                  <option value="ALL">All Difficulties</option>
                  <option value="Foundation">Foundation</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Specialist / Board Examination">Specialist / Board Examination</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">Guideline Lens</span>
                <select
                  value={customGuideline}
                  onChange={(e) =>
                    setCustomGuideline(e.target.value as 'ALL' | 'ESC' | 'ACC/AHA' | 'Comparative')
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                >
                  <option value="ALL">All Guidelines</option>
                  <option value="ESC">ESC Focus</option>
                  <option value="ACC/AHA">ACC/AHA Focus</option>
                  <option value="Comparative">Comparative (ESC vs ACC/AHA)</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block">Revision Deck</span>
                <select
                  value={customDeckFilter}
                  onChange={(e) => setCustomDeckFilter(e.target.value as UnifiedDeckFilter)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                >
                  <option value="all">All Eligible Questions</option>
                  <option value="unanswered">Unanswered Only</option>
                  <option value="incorrect">Incorrect Deck ({revStore.incorrectIds.length})</option>
                  <option value="bookmarked">Bookmarked Deck ({revStore.bookmarkedIds.length})</option>
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300 block tabular-nums">
                  Questions ({customCount}) {customMode === 'timed_exam' ? `· ${customDurationMin}m` : ''}
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={5}
                    max={120}
                    value={customCount}
                    onChange={(e) => {
                      const val = Math.max(5, Math.min(120, Number(e.target.value) || 20));
                      setCustomCount(val);
                      setCustomDurationMin(Math.ceil(val * 1.5));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 tabular-nums"
                  />
                </div>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Keyboard shortcuts in session: 1–5 select option · N next · P previous · F flag · B bookmark
              </p>
              <button
                type="button"
                disabled={startingExam}
                onClick={() =>
                  startSession({
                    preset: 'custom',
                    mode: customMode,
                    banks: selectedBanks,
                    questionCount: customCount,
                    durationMinutes: customDurationMin,
                    difficulty: customDifficulty,
                    guidelineFramework: customGuideline,
                    deckFilter: customDeckFilter,
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#9F1239] hover:bg-rose-800 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{startingExam ? 'Building Custom Exam...' : 'Start Custom Examination'}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ===================== TAB 2: INTERACTIVE EXAM & TUTOR RUNNER ===================== */}
      {tab === 'runner' && (
        <div className="space-y-6">
          {!activePayload ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
              <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
              <h2 className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
                No Active Examination Session
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Choose a board mock simulation, daily challenge, or custom cross-bank configuration from the Exam Builder to begin.
              </p>
              <button
                type="button"
                onClick={() => setTab('builder')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-rose-700 rounded-lg cursor-pointer"
              >
                Open Exam Builder
              </button>
            </div>
          ) : completionReport ? (
            /* Completion Report */
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Session Complete · {completionReport.mode === 'timed_exam' ? 'Timed Exam' : 'Tutor Mode'}
                      {completionReport.isAdminPreview ? ' · Admin Draft Preview' : ''}
                    </p>
                    <h2 className="text-xl font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                      {completionReport.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-6 tabular-nums">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Score</p>
                      <p className="text-2xl font-bold text-[#0B1F3A] dark:text-white">
                        {completionReport.scorePct}% ({completionReport.correctCount}/{completionReport.totalQuestions})
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Elapsed</p>
                      <p className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                        {formatTimer(completionReport.elapsedSeconds)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bank Breakdown Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                        <th className="py-2 pr-4 font-semibold">Question Bank</th>
                        <th className="py-2 px-3 font-semibold text-right">Answered</th>
                        <th className="py-2 px-3 font-semibold text-right">Correct</th>
                        <th className="py-2 pl-3 font-semibold text-right">Accuracy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                      {completionReport.byBank.map((row) => (
                        <tr key={row.key}>
                          <td className="py-2.5 pr-4 font-medium text-[#0B1F3A] dark:text-white">
                            {row.label}
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-300">
                            {row.answered}/{row.total}
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-600 dark:text-slate-300">
                            {row.correct}
                          </td>
                          <td className="py-2.5 pl-3 text-right font-semibold text-[#0B1F3A] dark:text-white">
                            {row.accuracyPct}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePayload(null);
                      setCompletionReport(null);
                      setTab('builder');
                    }}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] dark:bg-rose-700 rounded-lg cursor-pointer"
                  >
                    Start Another Session
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('planner')}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer"
                  >
                    View Updated Readiness Analytics
                  </button>
                </div>
              </div>

              {/* Detailed Per-Item Review */}
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Authoritative Question-by-Question Review
                </h3>
                {completionReport.items.map((item, idx) => (
                  <article
                    key={item.questionId}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#0B1F3A] dark:text-white">
                        Q{idx + 1} · {item.learnerSafeCode} · {item.bankLabel} · {item.category}
                      </span>
                      <span
                        className={`font-semibold inline-flex items-center gap-1 ${
                          item.isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />{' '}
                            {item.selectedIndex === null
                              ? 'Unanswered'
                              : `Selected ${OPTION_LETTERS[item.selectedIndex]} · Correct ${OPTION_LETTERS[item.correctIndex]}`}
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                      {item.stem}
                    </p>
                    <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-2 text-xs">
                      <p className="font-semibold text-[#0B1F3A] dark:text-white">
                        {item.diagnosticTitle} — Correct Option {OPTION_LETTERS[item.correctIndex]}
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {item.correctAnswerExplanation}
                      </p>
                      {item.examinationPearl && (
                        <p className="text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-[#0B1F3A] dark:text-white">Exam Pearl: </span>
                          {item.examinationPearl}
                        </p>
                      )}
                      {item.commonExaminationTrap && (
                        <p className="text-slate-700 dark:text-slate-300">
                          <span className="font-semibold text-[#9F1239] dark:text-rose-400">Common Trap: </span>
                          {item.commonExaminationTrap}
                        </p>
                      )}
                      {item.guidelineReferenceIds.length > 0 && (
                        <p className="text-slate-500 dark:text-slate-400">
                          Guidelines: {item.guidelineReferenceIds.join(' · ')}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : currentQuestion ? (
            /* Active Interactive Question Stage */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 8 Cols: Clinical Stem + Best-of-Five Options */}
              <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="font-semibold text-[#0B1F3A] dark:text-white">
                      Question {currentIdx + 1} of {activePayload.questions.length}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{currentQuestion.bankLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentQuestion.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentQuestion.difficulty}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {remainingSec !== null && (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold tabular-nums text-[#9F1239] dark:text-rose-400">
                        <Clock className="w-3.5 h-3.5" />
                        {formatTimer(remainingSec)}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleToggleFlag(currentQuestion.id)}
                      aria-label="Flag question for review"
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                        activePayload.session.flaggedIds.includes(currentQuestion.id)
                          ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                      <span>Flag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(currentQuestion.id)}
                      aria-label="Bookmark question"
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                        revStore.bookmarkedIds.includes(currentQuestion.id)
                          ? 'bg-slate-100 dark:bg-slate-800 border-[#0B1F3A] dark:border-rose-400 text-[#0B1F3A] dark:text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {currentQuestion.learnerSafeCode} · {currentQuestion.guidelineFramework} · {currentQuestion.scenarioDisclosure}
                </p>

                <p className="text-base text-[#0B1F3A] dark:text-slate-100 leading-relaxed font-normal">
                  {currentQuestion.stem}
                </p>

                {/* Options */}
                <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
                  {currentQuestion.options.map((opt, oIdx) => {
                    const recorded = activePayload.recordedAnswers[currentQuestion.id];
                    const isSelected = recorded?.selectedIndex === oIdx;
                    const fb = recorded?.feedback;
                    const isCorrectOption = fb ? fb.correctIndex === oIdx : false;
                    const isWrongSelection = fb ? isSelected && !fb.isCorrect : false;

                    let styleClass =
                      'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 text-slate-800 dark:text-slate-100';
                    if (isCorrectOption) {
                      styleClass =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    } else if (isWrongSelection) {
                      styleClass =
                        'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-100';
                    } else if (isSelected) {
                      styleClass =
                        'bg-slate-100 dark:bg-slate-800 border-[#0B1F3A] dark:border-rose-400 text-[#0B1F3A] dark:text-white';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submittingAnswer}
                        onClick={() => handleSelectAnswer(currentQuestion.id, oIdx)}
                        className={`w-full text-left p-4 rounded-lg border transition-colors flex items-start gap-3 cursor-pointer ${styleClass}`}
                      >
                        <span className="font-mono text-xs font-bold mt-0.5 shrink-0">
                          {OPTION_LETTERS[oIdx]}.
                        </span>
                        <span className="text-sm leading-relaxed flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Immediate Tutor Feedback */}
                {activePayload.recordedAnswers[currentQuestion.id]?.feedback && (
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 text-sm">
                    {(() => {
                      const fb = activePayload.recordedAnswers[currentQuestion.id].feedback!;
                      return (
                        <>
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-[#0B1F3A] dark:text-white">
                              {fb.isCorrect ? 'Correct' : 'Incorrect'} — {fb.diagnosticTitle}
                            </p>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              Adaptive signal: {fb.adaptiveHint.replace('_', ' ')}
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {fb.correctAnswerExplanation}
                          </p>
                          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                            {OPTION_LETTERS.map((letter, idx) => (
                              <p key={letter} className="text-slate-600 dark:text-slate-300">
                                <span className="font-mono font-semibold text-[#0B1F3A] dark:text-white">
                                  {letter}:
                                </span>{' '}
                                {fb.incorrectOptionExplanations[String(idx) as '0' | '1' | '2' | '3' | '4']}
                              </p>
                            ))}
                          </div>
                          {fb.examinationPearl && (
                            <p className="text-xs text-slate-700 dark:text-slate-300 pt-1">
                              <span className="font-semibold text-[#0B1F3A] dark:text-white">Exam Pearl: </span>
                              {fb.examinationPearl}
                            </p>
                          )}
                          {fb.commonExaminationTrap && (
                            <p className="text-xs text-slate-700 dark:text-slate-300">
                              <span className="font-semibold text-[#9F1239] dark:text-rose-400">Common Trap: </span>
                              {fb.commonExaminationTrap}
                            </p>
                          )}
                          {fb.guidelineReferenceIds.length > 0 && (
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              Verified Guidelines: {fb.guidelineReferenceIds.join(' · ')}
                              {fb.trialReferenceIds.length > 0
                                ? ` | Trials: ${fb.trialReferenceIds.join(' · ')}`
                                : ''}
                            </p>
                          )}
                        </>
                      );
                    })()}
                  </div>
                )}

                {/* Navigation Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>

                  {currentIdx < activePayload.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(activePayload.questions.length - 1, i + 1))
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B1F3A] dark:bg-rose-700 text-white cursor-pointer"
                    >
                      Next Question <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={completingExam}
                      onClick={handleCompleteExam}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#9F1239] text-white cursor-pointer"
                    >
                      {completingExam ? 'Scoring...' : 'Finish & Score Exam'}
                    </button>
                  )}
                </div>
              </div>

              {/* Right 4 Cols: Question Navigator Matrix & Session Controls */}
              <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    {activePayload.session.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Answered {activePayload.session.answeredCount}/{activePayload.session.totalQuestions} · Flagged{' '}
                    {activePayload.session.flaggedIds.length}
                  </p>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5">
                  {activePayload.questions.map((q, idx) => {
                    const answered = Boolean(activePayload.recordedAnswers[q.id]);
                    const flagged = activePayload.session.flaggedIds.includes(q.id);
                    const isCurrent = idx === currentIdx;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-9 text-xs font-mono tabular-nums rounded-md border transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#0B1F3A] dark:bg-rose-700 text-white border-[#0B1F3A] dark:border-rose-700 font-bold'
                            : flagged
                            ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 text-amber-800 dark:text-amber-300'
                            : answered
                            ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-[#0B1F3A] dark:text-white'
                            : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={completingExam}
                  onClick={handleCompleteExam}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#9F1239] hover:bg-rose-800 disabled:opacity-50 rounded-lg cursor-pointer"
                >
                  {completingExam ? 'Calculating Official Report...' : 'Submit & Review Full Breakdown'}
                </button>
              </aside>
            </div>
          ) : null}
        </div>
      )}

      {/* ===================== TAB 3: SM-2 SPACED REPETITION & 150 EVIDENCE FLASHCARDS ===================== */}
      {tab === 'flashcards' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-[#0B1F3A] dark:text-white">
                SM-2 Evidence Flashcards Deck ({EVIDENCE_FLASHCARDS_REGISTRY.length} Cards)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {dueFlashcardsCount} due for review today · {filteredFlashcards.length} matching active filter
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Filter flashcards by evidence domain"
                value={fcDomainFilter}
                onChange={(e) => {
                  setFcDomainFilter(e.target.value);
                  setFcIndex(0);
                  setFcFlipped(false);
                }}
                className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
              >
                <option value="ALL">All 10 Evidence Domains (150)</option>
                {fcDomains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setFcDueOnly((v) => !v);
                  setFcIndex(0);
                  setFcFlipped(false);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                  fcDueOnly
                    ? 'bg-[#0B1F3A] dark:bg-rose-700 text-white border-[#0B1F3A] dark:border-rose-700'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
                }`}
              >
                {fcDueOnly ? 'Showing Due Today' : 'Show Due Only'}
              </button>
            </div>
          </div>

          {activeFlashcard ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 max-w-3xl mx-auto space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>
                  {activeFlashcard.cardCode} · {activeFlashcard.domain} · {activeFlashcard.category}
                </span>
                <span>
                  Card {(fcIndex % filteredFlashcards.length) + 1} of {filteredFlashcards.length}
                </span>
              </div>

              <div className="min-h-[160px] flex flex-col justify-center space-y-4">
                <p className="text-lg font-semibold text-[#0B1F3A] dark:text-white leading-snug">
                  {activeFlashcard.front}
                </p>

                {fcFlipped && (
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                    <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                      {activeFlashcard.back}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-[#9F1239] dark:text-rose-400">Exam Pearl: </span>
                      {activeFlashcard.examinationPearl}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Guidelines: {activeFlashcard.linkedGuidelineIds.join(' · ')}
                      {activeFlashcard.linkedStudyIds.length > 0
                        ? ` | Trials: ${activeFlashcard.linkedStudyIds.join(' · ')}`
                        : ''}
                    </p>
                  </div>
                )}
              </div>

              {!fcFlipped ? (
                <button
                  type="button"
                  onClick={() => setFcFlipped(true)}
                  className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B1F3A] dark:bg-rose-700 hover:bg-slate-800 dark:hover:bg-rose-600 rounded-lg cursor-pointer"
                >
                  Reveal Evidence Answer
                </button>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                    Rate recall to schedule next SM-2 interval
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => handleRateFlashcard(0)}
                      className="py-2.5 px-3 text-xs font-semibold rounded-lg border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                    >
                      Again (1 day)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRateFlashcard(3)}
                      className="py-2.5 px-3 text-xs font-semibold rounded-lg border border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 cursor-pointer"
                    >
                      Hard (Short)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRateFlashcard(4)}
                      className="py-2.5 px-3 text-xs font-semibold rounded-lg border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
                    >
                      Good (SM-2)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRateFlashcard(5)}
                      className="py-2.5 px-3 text-xs font-semibold rounded-lg border border-sky-300 dark:border-sky-800 text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-sky-950/40 cursor-pointer"
                    >
                      Easy (Boost)
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="text-base font-semibold text-[#0B1F3A] dark:text-white">
                All due cards in this domain are complete!
              </p>
              <button
                type="button"
                onClick={() => setFcDueOnly(false)}
                className="text-xs font-semibold text-[#9F1239] dark:text-rose-400 underline cursor-pointer"
              >
                Show all cards in deck
              </button>
            </div>
          )}
        </div>
      )}

      {/* ===================== TAB 4: EXAM COUNTDOWN & READINESS ANALYTICS ===================== */}
      {tab === 'planner' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Countdown Planner */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
              <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
                Board Exam Countdown Planner
              </h2>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Target Examination</span>
                <select
                  value={revStore.studyPlan.targetExamName}
                  onChange={(e) => {
                    const next = {
                      ...revStore,
                      studyPlan: {
                        ...revStore.studyPlan,
                        targetExamName: e.target.value as UnifiedLocalRevisionStore['studyPlan']['targetExamName'],
                      },
                    };
                    setRevStore(next);
                    saveUnifiedRevisionStore(next);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100"
                >
                  <option value="EECC (European Exam in Core Cardiology)">EECC (European Exam in Core Cardiology)</option>
                  <option value="ABIM Cardiovascular Disease Board">ABIM Cardiovascular Disease Board</option>
                  <option value="Custom Cardiology Fellowship Exam">Custom Cardiology Fellowship Exam</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Target Exam Date</span>
                <input
                  type="date"
                  value={revStore.studyPlan.examDateIso}
                  onChange={(e) => {
                    const next = {
                      ...revStore,
                      studyPlan: { ...revStore.studyPlan, examDateIso: e.target.value },
                    };
                    setRevStore(next);
                    saveUnifiedRevisionStore(next);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 tabular-nums"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Daily Question Target</span>
                <input
                  type="number"
                  min={5}
                  max={150}
                  value={revStore.studyPlan.dailyQuestionTarget}
                  onChange={(e) => {
                    const next = {
                      ...revStore,
                      studyPlan: {
                        ...revStore.studyPlan,
                        dailyQuestionTarget: Math.max(5, Math.min(150, Number(e.target.value) || 30)),
                      },
                    };
                    setRevStore(next);
                    saveUnifiedRevisionStore(next);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 tabular-nums"
                />
              </label>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs tabular-nums">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Days Remaining</span>
                <span className="font-semibold text-[#0B1F3A] dark:text-white">{countdown.daysRemaining} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Unseen Questions Remaining</span>
                <span className="font-semibold text-[#0B1F3A] dark:text-white">
                  {countdown.remainingQuestions.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Required Pace for 100% Coverage</span>
                <span className="font-semibold text-[#0B1F3A] dark:text-white">
                  {countdown.recommendedDailyPace} Q/day
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Schedule Status</span>
                <span
                  className={`font-semibold ${
                    countdown.onTrack
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-amber-700 dark:text-amber-400'
                  }`}
                >
                  {countdown.onTrack ? 'On Track' : 'Increase Daily Target'}
                </span>
              </div>
            </div>
          </div>

          {/* Readiness & Weak Category Analytics */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                  <h2 className="text-base font-semibold text-[#0B1F3A] dark:text-white">
                    Weakness Targeting & Completed Sessions
                  </h2>
                </div>
                {revStore.incorrectIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      startSession({
                        preset: 'custom',
                        mode: 'tutor',
                        deckFilter: 'incorrect',
                        questionCount: Math.min(25, revStore.incorrectIds.length),
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#9F1239] rounded-lg cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Drill Missed ({revStore.incorrectIds.length})
                  </button>
                )}
              </div>

              {weakCategories.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Complete any examination session to generate personalised category-level weakness analytics across all 9 cardiology banks.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {weakCategories.map((row) => (
                    <div key={row.category} className="space-y-1">
                      <div className="flex justify-between text-xs tabular-nums">
                        <span className="font-medium text-[#0B1F3A] dark:text-white">{row.category}</span>
                        <span className="text-slate-600 dark:text-slate-300">
                          {row.correct}/{row.answered} ({row.accuracyPct}%)
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#9F1239] dark:bg-rose-500 rounded-full"
                          style={{ width: `${row.accuracyPct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-slate-500" />
                <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  Recent Completed Simulations ({revStore.completedExams.length})
                </h3>
              </div>

              {revStore.completedExams.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No completed examination simulations recorded yet.
                </p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs tabular-nums">
                  {revStore.completedExams.slice(0, 8).map((ex) => (
                    <div key={ex.sessionId} className="py-2.5 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-medium text-[#0B1F3A] dark:text-white">{ex.title}</p>
                        <p className="text-slate-500 dark:text-slate-400">
                          {ex.completedAtIso.slice(0, 10)} · {ex.mode === 'timed_exam' ? 'Timed Exam' : 'Tutor'} · {formatTimer(ex.elapsedSeconds)}
                        </p>
                      </div>
                      <span className="font-bold text-[#0B1F3A] dark:text-white">
                        {ex.scorePct}% ({ex.correctCount}/{ex.totalQuestions})
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
