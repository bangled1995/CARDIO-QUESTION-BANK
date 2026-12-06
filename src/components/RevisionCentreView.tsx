import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  RotateCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { ESENEPH_CURRICULUM } from '../data/curriculum';
import {
  ACID_BASE_EXERCISES,
  CLINICAL_ALGORITHMS,
  DIFFERENTIAL_TABLES,
  DRUG_COMPARISON_TABLE,
  HIGH_YIELD_FACTS,
  PATHOLOGY_ATLAS,
} from '../data/revision';
import type {
  ESENephTopic,
  FlashcardRecallRating,
  QuestionDifficulty,
  RevisionIntensity,
  SmartFlashcard,
} from '../types/nephrology';
import {
  getLocalDateKey,
  getUpcomingScheduleHistogram,
  getWeeklyStudyActivity,
  isCardDueToday,
  isCardNew,
  isCardOverdue,
  isCardReviewedToday,
  previewNextIntervals,
} from '../utils/spacedRepetition';
import { GUIDELINE_COMPARISONS } from '../data/guidelines';

type RevisionTab =
  | 'flashcards'
  | 'plan'
  | 'pathology'
  | 'interpreters'
  | 'tables'
  | 'algorithms'
  | 'pearls'
  | 'summaries';

type FlashcardQueueFilter =
  | 'due'
  | 'all'
  | 'new'
  | 'bookmarked'
  | 'ai_drafts'
  | 'guideline_flagged';

export function RevisionCentreView() {
  const {
    questionIndex,
    fetchQuestionsByIds,
    attempts,
    trials,
    smartFlashcards,
    flashcardReviewLogs,
    revisionPlan,
    seedStage1VerifiedFlashcards,
    createFlashcardsFromQuestions,
    createCustomFlashcard,
    reviewSmartFlashcard,
    toggleSmartFlashcardBookmark,
    updateSmartFlashcardNotes,
    verifyAiDraftFlashcard,
    verifyFlashcardGuidelineUpdate,
    deleteSmartFlashcard,
    saveRevisionPlan,
    toggleRevisionTaskDone,
    personalStudySchedule,
    launchQBankWithFilter,
    setActiveModule,
  } = useStudy();

  const [tab, setTab] = useState<RevisionTab>('flashcards');

  // Flashcards Queue & Filters
  const [queueFilter, setQueueFilter] = useState<FlashcardQueueFilter>('due');
  const [topicFilter, setTopicFilter] = useState<'ALL' | ESENephTopic>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | QuestionDifficulty>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Personal Notes & AI Draft Editor
  const [notesDraft, setNotesDraft] = useState('');
  const [notesSavedToast, setNotesSavedToast] = useState(false);
  const [editingAiCardId, setEditingAiCardId] = useState<string | null>(null);
  const [aiFrontDraft, setAiFrontDraft] = useState('');
  const [aiAnswerDraft, setAiAnswerDraft] = useState('');
  const [aiExplanationDraft, setAiExplanationDraft] = useState('');

  // Custom Flashcard Drawer
  const [showNewDrawer, setShowNewDrawer] = useState(false);
  const [newTopic, setNewTopic] = useState<ESENephTopic>(ESENEPH_CURRICULUM[0].topic);
  const [newSubtopic, setNewSubtopic] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<QuestionDifficulty>('Advanced');
  const [newFront, setNewFront] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newExplanation, setNewExplanation] = useState('');
  const [newAnchor, setNewAnchor] = useState('');

  // Revision Plan Editor state
  const [planExamDate, setPlanExamDate] = useState(revisionPlan.targetExamDate || '');
  const [planMinutes, setPlanMinutes] = useState(revisionPlan.dailyStudyMinutes || 60);
  const [planCardGoal, setPlanCardGoal] = useState(revisionPlan.dailyFlashcardGoal || 20);
  const [planQGoal, setPlanQGoal] = useState(revisionPlan.dailyQuestionGoal || 15);
  const [planIntensity, setPlanIntensity] = useState<RevisionIntensity>(
    revisionPlan.intensity || 'Balanced'
  );
  const [planPreferredTopics, setPlanPreferredTopics] = useState<ESENephTopic[]>(
    revisionPlan.preferredTopics || []
  );
  const [planSavedMsg, setPlanSavedMsg] = useState<string | null>(null);

  // Interactive Acid-Base exercise state
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [userAG, setUserAG] = useState('');
  const [showExerciseSolution, setShowExerciseSolution] = useState(false);

  // Interactive Electrolyte & Fluid Calculator state
  const [calcNa, setCalcNa] = useState('126');
  const [calcGlucose, setCalcGlucose] = useState('28.0');
  const [calcUrea, setCalcUrea] = useState('6.0');
  const [calcMeasuredOsm, setCalcMeasuredOsm] = useState('295');
  const [calcUNa, setCalcUNa] = useState('45');
  const [calcUK, setCalcUK] = useState('30');
  const [calcUCl, setCalcUCl] = useState('52');

  // Sync plan fields if plan arrives from Firestore after mount
  useEffect(() => {
    setPlanExamDate(revisionPlan.targetExamDate || '');
    setPlanMinutes(revisionPlan.dailyStudyMinutes || 60);
    setPlanCardGoal(revisionPlan.dailyFlashcardGoal || 20);
    setPlanQGoal(revisionPlan.dailyQuestionGoal || 15);
    setPlanIntensity(revisionPlan.intensity || 'Balanced');
    setPlanPreferredTopics(revisionPlan.preferredTopics || []);
  }, [revisionPlan]);

  const missedQuestions = useMemo(
    () =>
      questionIndex.filter((q) => {
        const a = attempts[q.id];
        return a && a.attemptCount > 0 && (!a.isCorrect || a.incorrectCount >= 2);
      }),
    [attempts, questionIndex]
  );

  // Queue KPI metrics in user's local timezone
  const srsMetrics = useMemo(() => {
    const dueCards = smartFlashcards.filter((c) => isCardDueToday(c));
    const overdueCards = dueCards.filter((c) => isCardOverdue(c));
    const newCards = smartFlashcards.filter((c) => isCardNew(c));
    const reviewedTodayCards = smartFlashcards.filter((c) => isCardReviewedToday(c));
    const bookmarkedCards = smartFlashcards.filter((c) => c.bookmarked);
    const aiDraftCards = smartFlashcards.filter(
      (c) => c.isAiGenerated && c.verificationStatus !== 'Verified & Approved'
    );
    const guidelineFlaggedCards = smartFlashcards.filter((c) => Boolean(c.guidelineFlag?.outdated));
    const todayLocalKey = getLocalDateKey();
    const todayReviewEvents = flashcardReviewLogs.filter(
      (l) => l.localDateKey === todayLocalKey
    ).length;

    return {
      dueCount: dueCards.length,
      overdueCount: overdueCards.length,
      newCount: newCards.length,
      reviewedTodayCount: Math.max(reviewedTodayCards.length, todayReviewEvents > 0 ? reviewedTodayCards.length : 0),
      todayReviewEvents,
      bookmarkedCount: bookmarkedCards.length,
      aiDraftCount: aiDraftCards.length,
      guidelineFlaggedCount: guidelineFlaggedCards.length,
    };
  }, [flashcardReviewLogs, smartFlashcards]);

  const upcomingHistogram = useMemo(
    () => getUpcomingScheduleHistogram(smartFlashcards, 7),
    [smartFlashcards]
  );

  const weeklyActivity = useMemo(
    () => getWeeklyStudyActivity(flashcardReviewLogs, attempts),
    [attempts, flashcardReviewLogs]
  );

  const filteredCards = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    const list = smartFlashcards.filter((c) => {
      if (queueFilter === 'due' && !isCardDueToday(c)) return false;
      if (queueFilter === 'new' && !isCardNew(c)) return false;
      if (queueFilter === 'bookmarked' && !c.bookmarked) return false;
      if (
        queueFilter === 'ai_drafts' &&
        !(c.isAiGenerated && c.verificationStatus !== 'Verified & Approved')
      ) {
        return false;
      }
      if (queueFilter === 'guideline_flagged' && !c.guidelineFlag?.outdated) return false;

      if (topicFilter !== 'ALL' && c.topic !== topicFilter) return false;
      if (difficultyFilter !== 'ALL' && c.difficulty !== difficultyFilter) return false;

      if (qLower) {
        const hay = `${c.topic} ${c.subtopic} ${c.front} ${c.conciseAnswer} ${c.guidelineAnchor} ${c.sourceTitle || ''}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    // Prioritize overdue -> due -> new -> lowest stability
    return [...list].sort((a, b) => {
      const aOverdue = isCardOverdue(a) ? 0 : isCardDueToday(a) ? 1 : 2;
      const bOverdue = isCardOverdue(b) ? 0 : isCardDueToday(b) ? 1 : 2;
      if (aOverdue !== bOverdue) return aOverdue - bOverdue;
      return a.srs.dueAtMs - b.srs.dueAtMs;
    });
  }, [difficultyFilter, queueFilter, searchQuery, smartFlashcards, topicFilter]);

  const safeIdx = filteredCards.length > 0 ? Math.min(cardIdx, filteredCards.length - 1) : 0;
  const currentCard: SmartFlashcard | undefined = filteredCards[safeIdx];

  // Reset notes draft & AI draft editor when active card changes
  useEffect(() => {
    setNotesDraft(currentCard?.personalNotes || '');
    setNotesSavedToast(false);
    setEditingAiCardId(null);
  }, [currentCard?.id, currentCard?.personalNotes]);

  const intervalPreview = useMemo(() => {
    if (!currentCard) return null;
    return previewNextIntervals(currentCard.srs);
  }, [currentCard]);

  const handleRateCard = useCallback(
    async (rating: FlashcardRecallRating) => {
      if (!currentCard) return;
      await reviewSmartFlashcard(currentCard.id, rating);
      setFlipped(false);
      // Advance index cleanly if list stays stable, otherwise clamp
      if (queueFilter === 'due' && rating !== 'again') {
        setCardIdx((i) => Math.max(0, Math.min(i, Math.max(0, filteredCards.length - 2))));
      } else if (filteredCards.length > 1) {
        setCardIdx((i) => (i + 1) % filteredCards.length);
      }
    },
    [currentCard, filteredCards.length, queueFilter, reviewSmartFlashcard]
  );

  // Keyboard Shortcuts: Space/Enter = Flip, 1/2/3/4 = Rate, B = Bookmark, ArrowLeft/Right = Prev/Next
  useEffect(() => {
    if (tab !== 'flashcards') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.tagName === 'SELECT' ||
          active.isContentEditable)
      ) {
        return;
      }
      if (!currentCard) return;

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === '1') {
        e.preventDefault();
        void handleRateCard('again');
      } else if (e.key === '2') {
        e.preventDefault();
        void handleRateCard('hard');
      } else if (e.key === '3') {
        e.preventDefault();
        void handleRateCard('good');
      } else if (e.key === '4') {
        e.preventDefault();
        void handleRateCard('easy');
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        void toggleSmartFlashcardBookmark(currentCard.id);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCardIdx((i) => (i - 1 + filteredCards.length) % filteredCards.length);
        setFlipped(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCardIdx((i) => (i + 1) % filteredCards.length);
        setFlipped(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, filteredCards.length, handleRateCard, tab, toggleSmartFlashcardBookmark]);

  const handleSeed5Starters = async () => {
    const res = await seedStage1VerifiedFlashcards();
    setStatusBanner(
      res.created > 0
        ? `Added ${res.created} verified Q-Bank starter flashcard${res.created > 1 ? 's' : ''}${
            res.skippedDuplicates > 0 ? ` (${res.skippedDuplicates} already in deck)` : ''
          }.`
        : 'All 5 Stage 1 starter flashcards are already in your deck (deduplicated).'
    );
  };

  const handleCreateFromMissed = async () => {
    if (missedQuestions.length === 0) return;
    const fullMissedQuestions = await fetchQuestionsByIds(missedQuestions.map((q) => q.id));
    if (fullMissedQuestions.length === 0) return;
    const res = await createFlashcardsFromQuestions(fullMissedQuestions, 'qbank');
    setStatusBanner(
      res.created > 0
        ? `Created ${res.created} flashcard${res.created > 1 ? 's' : ''} from missed Q-Bank items${
            res.skippedDuplicates > 0 ? ` (${res.skippedDuplicates} skipped as duplicates)` : ''
          }.`
        : `All ${fullMissedQuestions.length} missed questions already exist in your flashcard deck.`
    );
  };

  const handleCreateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newAnswer.trim()) return;
    const res = await createCustomFlashcard({
      topic: newTopic,
      subtopic: newSubtopic.trim() || newTopic,
      difficulty: newDifficulty,
      front: newFront,
      conciseAnswer: newAnswer,
      detailedExplanation: newExplanation,
      guidelineAnchor: newAnchor,
    });
    setStatusBanner(
      res.duplicate
        ? 'An equivalent flashcard already exists in your deck (deduplicated).'
        : 'Created new custom flashcard and scheduled it for active recall.'
    );
    if (!res.duplicate) {
      setNewFront('');
      setNewAnswer('');
      setNewExplanation('');
      setNewAnchor('');
      setNewSubtopic('');
      setShowNewDrawer(false);
      setQueueFilter('all');
    }
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveRevisionPlan({
      targetExamDate: planExamDate,
      dailyStudyMinutes: planMinutes,
      dailyFlashcardGoal: planCardGoal,
      dailyQuestionGoal: planQGoal,
      intensity: planIntensity,
      preferredTopics: planPreferredTopics,
    });
    setPlanSavedMsg('Personalised revision schedule updated and synced.');
    setTimeout(() => setPlanSavedMsg(null), 4000);
  };

  const currentExercise = ACID_BASE_EXERCISES[exerciseIdx];

  const numNa = parseFloat(calcNa) || 0;
  const numGlu = parseFloat(calcGlucose) || 0;
  const numUrea = parseFloat(calcUrea) || 0;
  const numMeasOsm = parseFloat(calcMeasuredOsm) || 0;
  const correctedNa = numNa + Math.max(0, (numGlu - 5.5) / 5.5) * 1.6;
  const calcOsm = 2 * numNa + numGlu + numUrea;
  const osmGap = numMeasOsm - calcOsm;
  const uag = (parseFloat(calcUNa) || 0) + (parseFloat(calcUK) || 0) - (parseFloat(calcUCl) || 0);

  const dailyGoalPct = Math.min(
    100,
    Math.round((srsMetrics.todayReviewEvents / Math.max(1, revisionPlan.dailyFlashcardGoal)) * 100)
  );
  const completedTodayKeys = new Set(
    revisionPlan.completedTaskKeysByDate[personalStudySchedule.todayKey] || []
  );
  const maxHistogramCount = Math.max(1, ...upcomingHistogram.map((b) => b.count));

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-slate-200 space-y-1">
        <p className="text-xs font-medium text-teal-700">
          Module 6 · Adaptive Spaced Repetition &amp; High-Yield Consolidation
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
          Revision Centre &amp; Smart Flashcards
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          FSRS spaced-repetition flashcards with guideline currency tracking, configurable revision schedules, renal histopathology atlas, differential matrices, and acid-base interpreters.
        </p>
      </div>

      {/* Sub-module Segmented Navigation */}
      <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
        {(
          [
            ['flashcards', `Smart Flashcards (${srsMetrics.dueCount} due)`],
            ['plan', 'Study Plan & History'],
            ['pathology', 'Renal Pathology Atlas'],
            ['interpreters', 'Acid-Base & Electrolytes'],
            ['tables', 'Differentials & Drugs'],
            ['algorithms', 'Clinical Algorithms'],
            ['pearls', 'Exam Facts'],
            ['summaries', 'Trial & Guideline Briefs'],
          ] as [RevisionTab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === id
                ? 'bg-white text-[#0B1F3A] shadow-xs'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. SMART SPACED-REPETITION FLASHCARDS */}
      {tab === 'flashcards' && (
        <div className="space-y-6">
          {/* SRS KPI Bar & 7-Day Upcoming Forecast */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Due Today</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                {srsMetrics.dueCount}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Overdue</p>
              <p
                className={`text-2xl font-bold font-mono tabular-nums mt-0.5 ${
                  srsMetrics.overdueCount > 0 ? 'text-red-700' : 'text-slate-400'
                }`}
              >
                {srsMetrics.overdueCount}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">New Cards</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-teal-700 mt-0.5">
                {srsMetrics.newCount}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <p className="text-xs text-slate-500">Reviewed Today</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                {srsMetrics.todayReviewEvents}
                <span className="text-xs font-normal text-slate-400 ml-1">
                  /{revisionPlan.dailyFlashcardGoal}
                </span>
              </p>
              <div className="mt-1.5 h-1.5 bg-slate-100 rounded-sm overflow-hidden">
                <div className="h-full bg-teal-600" style={{ width: `${dailyGoalPct}%` }} />
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4 col-span-2 sm:col-span-1">
              <p className="text-xs text-slate-500">Deck Total</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                {smartFlashcards.length}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                {srsMetrics.guidelineFlaggedCount > 0
                  ? `${srsMetrics.guidelineFlaggedCount} guideline flagged`
                  : `${srsMetrics.aiDraftCount} AI draft`}
              </p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['due', `Due & Overdue (${srsMetrics.dueCount})`],
                    ['all', `All Cards (${smartFlashcards.length})`],
                    ['new', `New (${srsMetrics.newCount})`],
                    ['bookmarked', `Bookmarked (${srsMetrics.bookmarkedCount})`],
                    ['ai_drafts', `AI Drafts (${srsMetrics.aiDraftCount})`],
                    ['guideline_flagged', `Guideline Review (${srsMetrics.guidelineFlaggedCount})`],
                  ] as [FlashcardQueueFilter, string][]
                ).map(([qid, label]) => (
                  <button
                    key={qid}
                    type="button"
                    onClick={() => {
                      setQueueFilter(qid);
                      setCardIdx(0);
                      setFlipped(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      queueFilter === qid
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSeed5Starters()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Seed 5 Verified Q-Bank Starters
                </button>
                <button
                  type="button"
                  disabled={missedQuestions.length === 0}
                  onClick={() => void handleCreateFromMissed()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40 transition-colors"
                >
                  Create from Missed Q-Bank ({missedQuestions.length})
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewDrawer((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  New Flashcard
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCardIdx(0);
                  }}
                  placeholder="Search cards, guidelines, subtopics..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-teal-700"
                />
              </div>

              <select
                aria-label="Filter flashcards by topic"
                value={topicFilter}
                onChange={(e) => {
                  setTopicFilter(e.target.value as 'ALL' | ESENephTopic);
                  setCardIdx(0);
                }}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="ALL">All 26 ESENeph Topics</option>
                {ESENEPH_CURRICULUM.map((c) => (
                  <option key={c.topic} value={c.topic}>
                    {c.topic}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter flashcards by difficulty"
                value={difficultyFilter}
                onChange={(e) => {
                  setDifficultyFilter(e.target.value as 'ALL' | QuestionDifficulty);
                  setCardIdx(0);
                }}
                className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="ALL">All Difficulty Levels</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert/Consultant">Expert/Consultant</option>
              </select>
            </div>

            {statusBanner && (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-teal-50 border border-teal-200 rounded-lg text-xs text-teal-900">
                <span>{statusBanner}</span>
                <button
                  type="button"
                  onClick={() => setStatusBanner(null)}
                  className="text-[11px] font-semibold text-teal-800 hover:underline"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Inline New Flashcard Form */}
            {showNewDrawer && (
              <form
                onSubmit={(e) => void handleCreateCustom(e)}
                className="pt-4 border-t border-slate-200 space-y-3 bg-slate-50/60 p-4 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[#0B1F3A]">
                    Create Custom Clinical Flashcard
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowNewDrawer(false)}
                    className="text-xs text-slate-500 hover:text-[#0B1F3A]"
                  >
                    Cancel
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value as ESENephTopic)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                  >
                    {ESENEPH_CURRICULUM.map((c) => (
                      <option key={c.topic} value={c.topic}>
                        {c.topic}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={newSubtopic}
                    onChange={(e) => setNewSubtopic(e.target.value)}
                    placeholder="Subtopic (e.g., PLA2R membranous)"
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                  <select
                    value={newDifficulty}
                    onChange={(e) => setNewDifficulty(e.target.value as QuestionDifficulty)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                  >
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert/Consultant">Expert/Consultant</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={2}
                  value={newFront}
                  onChange={(e) => setNewFront(e.target.value)}
                  placeholder="Front: Clinical vignette prompt or active recall concept..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <textarea
                  required
                  rows={2}
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  placeholder="Back: Concise single-best clinical answer..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <textarea
                    rows={2}
                    value={newExplanation}
                    onChange={(e) => setNewExplanation(e.target.value)}
                    placeholder="Detailed rationale & management thresholds (optional)"
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newAnchor}
                    onChange={(e) => setNewAnchor(e.target.value)}
                    placeholder="KDIGO / Guideline anchor (e.g., KDIGO 2024 CKD 3.4)"
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg self-start"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
                >
                  Save Flashcard
                </button>
              </form>
            )}
          </div>

          {/* Active Card Stage */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <div className="xl:col-span-8 space-y-4">
              {!currentCard ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
                  <p className="text-sm font-semibold text-[#0B1F3A]">
                    {queueFilter === 'due'
                      ? 'All due flashcards completed for today in your local timezone.'
                      : 'No flashcards match your current filter selection.'}
                  </p>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Seed the 5 verified Q-Bank starter flashcards, generate cards from missed questions, or browse All Cards to preview future reviews.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setQueueFilter('all')}
                      className="px-3.5 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50"
                    >
                      Show All Cards ({smartFlashcards.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSeed5Starters()}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
                    >
                      Seed 5 Verified Starters
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Position & Metadata Line (unboxed dot-separated typographic discipline) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono">
                      <span className="font-semibold text-[#0B1F3A]">
                        {safeIdx + 1} / {filteredCards.length}
                      </span>
                      <span>·</span>
                      <span>{currentCard.topic}</span>
                      {currentCard.subtopic && currentCard.subtopic !== currentCard.topic && (
                        <>
                          <span>·</span>
                          <span>{currentCard.subtopic}</span>
                        </>
                      )}
                      <span>·</span>
                      <span>{currentCard.difficulty}</span>
                      <span>·</span>
                      <span className="capitalize">{currentCard.sourceType.replace('_', ' ')}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-medium ${
                          currentCard.verificationStatus === 'AI-Generated Draft'
                            ? 'text-amber-700'
                            : 'text-teal-700'
                        }`}
                      >
                        {currentCard.verificationStatus}
                      </span>
                      <button
                        type="button"
                        onClick={() => void toggleSmartFlashcardBookmark(currentCard.id)}
                        aria-label={currentCard.bookmarked ? 'Remove bookmark' : 'Bookmark card'}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md border transition-colors ${
                          currentCard.bookmarked
                            ? 'border-teal-600 bg-teal-50 text-teal-900'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                        {currentCard.bookmarked ? 'Bookmarked' : 'Bookmark'}
                      </button>
                      {currentCard.sourceType !== 'curated' && (
                        <button
                          type="button"
                          onClick={() => void deleteSmartFlashcard(currentCard.id)}
                          aria-label="Delete flashcard"
                          className="p-1.5 text-slate-400 hover:text-red-700 rounded-md hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Guideline Update Warning & Side-by-Side Comparison Banner (Part 8) */}
                  {currentCard.guidelineFlag?.outdated && (
                    <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 space-y-3 text-xs">
                      <div className="flex items-start gap-2 text-amber-950">
                        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold">
                            Guideline Update Detected — Human Verification Required
                          </p>
                          <p className="text-amber-900 leading-relaxed">
                            {currentCard.guidelineFlag.reason}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-white border border-amber-200 rounded-lg p-3 space-y-1">
                          <p className="text-[11px] font-semibold text-slate-500">
                            Previous Card Evidence
                          </p>
                          <p className="font-medium text-[#0B1F3A]">
                            {currentCard.guidelineFlag.previousEvidenceLabel}
                          </p>
                        </div>
                        <div className="bg-white border border-teal-200 rounded-lg p-3 space-y-1">
                          <p className="text-[11px] font-semibold text-teal-800">
                            Updated Evidence Source
                          </p>
                          <p className="font-medium text-[#0B1F3A]">
                            {currentCard.guidelineFlag.updatedGuidelineTitle || 'Updated Guidance Detected'}
                          </p>
                          {currentCard.guidelineFlag.updatedEvidenceSummary && (
                            <p className="text-slate-600 leading-relaxed">
                              {currentCard.guidelineFlag.updatedEvidenceSummary}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void verifyFlashcardGuidelineUpdate(currentCard.id, 'adopt_updated')
                          }
                          className="px-3 py-1.5 font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
                        >
                          Adopt Updated Guidance &amp; Verify
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void verifyFlashcardGuidelineUpdate(currentCard.id, 'keep_confirmed')
                          }
                          className="px-3 py-1.5 font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                        >
                          Confirm Current Card Still Accurate
                        </button>
                      </div>
                    </div>
                  )}

                  {/* AI-Generated Draft Explicit Warning & Human Approval Flow */}
                  {currentCard.isAiGenerated &&
                    currentCard.verificationStatus !== 'Verified & Approved' && (
                      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-amber-950 font-semibold">
                            <Sparkles className="w-4 h-4 text-amber-700 shrink-0" />
                            <span>
                              AI-Generated Draft — Review against primary KDIGO/society source before treating as verified
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingAiCardId === currentCard.id) {
                                setEditingAiCardId(null);
                              } else {
                                setEditingAiCardId(currentCard.id);
                                setAiFrontDraft(currentCard.front);
                                setAiAnswerDraft(currentCard.conciseAnswer);
                                setAiExplanationDraft(currentCard.detailedExplanation);
                              }
                            }}
                            className="text-xs font-medium text-[#0B1F3A] hover:underline"
                          >
                            {editingAiCardId === currentCard.id ? 'Close Editor' : 'Edit & Verify Draft'}
                          </button>
                        </div>

                        {editingAiCardId === currentCard.id ? (
                          <div className="space-y-2.5 pt-1">
                            <textarea
                              rows={2}
                              value={aiFrontDraft}
                              onChange={(e) => setAiFrontDraft(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                            />
                            <textarea
                              rows={2}
                              value={aiAnswerDraft}
                              onChange={(e) => setAiAnswerDraft(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                            />
                            <textarea
                              rows={3}
                              value={aiExplanationDraft}
                              onChange={(e) => setAiExplanationDraft(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                void verifyAiDraftFlashcard(currentCard.id, {
                                  front: aiFrontDraft,
                                  conciseAnswer: aiAnswerDraft,
                                  detailedExplanation: aiExplanationDraft,
                                });
                                setEditingAiCardId(null);
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Save Edits &amp; Mark Clinical Content Verified
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void verifyAiDraftFlashcard(currentCard.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Mark Clinical Content Verified
                          </button>
                        )}
                      </div>
                    )}

                  {/* Main Flip Card Surface */}
                  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setFlipped((f) => !f)}
                      className="w-full min-h-[260px] p-6 sm:p-8 text-left flex flex-col justify-between hover:bg-slate-50/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-semibold text-teal-700">
                          {flipped ? 'ANSWER & GUIDELINE RATIONALE' : 'ACTIVE RECALL PROMPT'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <RotateCw className="w-3.5 h-3.5" />
                          Click or press Space to flip
                        </span>
                      </div>

                      <div className="py-6 space-y-4">
                        {!flipped ? (
                          <p className="text-base sm:text-lg font-semibold text-[#0B1F3A] leading-relaxed">
                            {currentCard.front}
                          </p>
                        ) : (
                          <>
                            <div className="space-y-1.5">
                              <p className="text-xs font-medium text-teal-700">Concise Answer</p>
                              <p className="text-base sm:text-lg font-semibold text-[#0B1F3A] leading-relaxed">
                                {currentCard.conciseAnswer}
                              </p>
                            </div>
                            {currentCard.detailedExplanation && (
                              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                                <p className="text-xs font-medium text-slate-500">
                                  Detailed Explanation &amp; Evidence
                                </p>
                                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                                  {currentCard.detailedExplanation}
                                </p>
                              </div>
                            )}
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
                        <span>Anchor: {currentCard.guidelineAnchor}</span>
                        <span>
                          State: {currentCard.srs.state} · S={currentCard.srs.stability}d · Reps={currentCard.srs.reps} · Lapses={currentCard.srs.lapses}
                          {currentCard.srs.lastReviewedAtMs
                            ? ` · Last reviewed ${getLocalDateKey(new Date(currentCard.srs.lastReviewedAtMs))}`
                            : ' · Unreviewed'}
                        </span>
                      </div>
                    </button>

                    {/* Personal Notes Editor (shown on back or expandable) */}
                    {flipped && (
                      <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-3">
                        {currentCard.evidenceCitations && currentCard.evidenceCitations.length > 0 && (
                          <p className="text-[11px] text-slate-500 font-mono">
                            Citations: {currentCard.evidenceCitations.join(' · ')}
                          </p>
                        )}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label
                              htmlFor="card-personal-notes"
                              className="text-xs font-semibold text-[#0B1F3A]"
                            >
                              Personal Study Notes
                            </label>
                            {notesSavedToast && (
                              <span className="text-[11px] font-medium text-teal-700">
                                Notes saved
                              </span>
                            )}
                          </div>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <textarea
                              id="card-personal-notes"
                              rows={2}
                              value={notesDraft}
                              onChange={(e) => setNotesDraft(e.target.value)}
                              placeholder="Add your own mnemonic, ward pearl, or threshold reminder..."
                              className="flex-1 px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-teal-700"
                            />
                            <button
                              type="button"
                              onClick={async () => {
                                await updateSmartFlashcardNotes(currentCard.id, notesDraft);
                                setNotesSavedToast(true);
                                setTimeout(() => setNotesSavedToast(false), 2500);
                              }}
                              className="px-3.5 py-2 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-100 self-end sm:self-stretch whitespace-nowrap"
                            >
                              Save Notes
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* FSRS Rating & Navigation Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={filteredCards.length <= 1}
                        onClick={() => {
                          setCardIdx(
                            (i) => (i - 1 + filteredCards.length) % filteredCards.length
                          );
                          setFlipped(false);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Prev
                      </button>
                      <button
                        type="button"
                        disabled={filteredCards.length <= 1}
                        onClick={() => {
                          setCardIdx((i) => (i + 1) % filteredCards.length);
                          setFlipped(false);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto">
                      {(
                        [
                          [
                            'again',
                            'Again',
                            '1',
                            'border-red-300 text-red-800 bg-white hover:bg-red-50',
                          ],
                          [
                            'hard',
                            'Hard',
                            '2',
                            'border-amber-300 text-amber-900 bg-white hover:bg-amber-50',
                          ],
                          [
                            'good',
                            'Good',
                            '3',
                            'border-teal-600 text-teal-900 bg-teal-50 hover:bg-teal-100',
                          ],
                          [
                            'easy',
                            'Easy',
                            '4',
                            'border-[#0B1F3A] text-white bg-[#0B1F3A] hover:bg-[#14335c]',
                          ],
                        ] as const
                      ).map(([rating, label, shortcut, cls]) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => void handleRateCard(rating)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors flex flex-col items-center min-w-[78px] ${cls}`}
                        >
                          <span className="font-semibold">
                            {label}{' '}
                            <span className="opacity-65 font-mono text-[10px]">[{shortcut}]</span>
                          </span>
                          <span className="text-[10px] font-mono opacity-85">
                            {intervalPreview ? intervalPreview[rating] : ''}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 font-mono">
                    Keyboard shortcuts: Space/Enter flip · 1 Again · 2 Hard · 3 Good · 4 Easy · B bookmark · ←/→ navigate
                  </p>
                </>
              )}
            </div>

            {/* Right Rail: Upcoming 7-Day Review Forecast & Queue Snapshot */}
            <aside className="xl:col-span-4 space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-[#0B1F3A]">
                    7-Day Upcoming Review Load
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">Local TZ</span>
                </div>
                <div className="space-y-2.5">
                  {upcomingHistogram.map((bucket) => (
                    <div key={bucket.dateKey} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">{bucket.label}</span>
                        <span className="font-mono tabular-nums font-semibold text-[#0B1F3A]">
                          {bucket.count}
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-sm overflow-hidden">
                        <div
                          className="h-full bg-teal-600"
                          style={{
                            width: `${bucket.count > 0 ? Math.max(6, Math.round((bucket.count / maxHistogramCount) * 100)) : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-5 space-y-2.5 text-xs">
                <p className="font-semibold text-[#0B1F3A]">FSRS-4.5 Spaced Repetition Model</p>
                <p className="text-slate-600 leading-relaxed">
                  Intervals adapt to memory stability (S) and item difficulty (D). Missed recalls reset stability into relearning; easy recalls expand intervals smoothly up to 365 days.
                </p>
                <button
                  type="button"
                  onClick={() => setTab('plan')}
                  className="text-xs font-medium text-teal-700 hover:underline pt-1 inline-block"
                >
                  Configure Daily Study Plan &amp; Goals →
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* 1B. PERSONALISED REVISION PLAN & STUDY HISTORY */}
      {tab === 'plan' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Configurable Study Plan Form */}
            <section className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-700 shrink-0" />
                <div>
                  <h2 className="text-base font-semibold text-[#0B1F3A]">
                    Personalised Revision Schedule
                  </h2>
                  <p className="text-xs text-slate-500">
                    Tailor exam timeline, daily study minutes, and topic priorities.
                  </p>
                </div>
              </div>

              <form onSubmit={(e) => void handleSavePlan(e)} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="space-y-1">
                    <span className="font-medium text-slate-700 block">Target ESENeph Exam Date</span>
                    <input
                      type="date"
                      value={planExamDate}
                      onChange={(e) => setPlanExamDate(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-slate-700 block">Revision Intensity</span>
                    <select
                      value={planIntensity}
                      onChange={(e) => setPlanIntensity(e.target.value as RevisionIntensity)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Light">Light (Maintenance)</option>
                      <option value="Balanced">Balanced (Standard)</option>
                      <option value="Intensive">Intensive (Pre-Exam Sprint)</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <label className="space-y-1">
                    <span className="font-medium text-slate-700 block">Daily Mins</span>
                    <input
                      type="number"
                      min={15}
                      max={480}
                      value={planMinutes}
                      onChange={(e) => setPlanMinutes(Number(e.target.value) || 45)}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-slate-700 block">Card Goal</span>
                    <input
                      type="number"
                      min={5}
                      max={200}
                      value={planCardGoal}
                      onChange={(e) => setPlanCardGoal(Number(e.target.value) || 20)}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="font-medium text-slate-700 block">Q-Bank Goal</span>
                    <input
                      type="number"
                      min={3}
                      max={150}
                      value={planQGoal}
                      onChange={(e) => setPlanQGoal(Number(e.target.value) || 15)}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  <span className="font-medium text-slate-700 block">
                    Preferred Focus Topics ({planPreferredTopics.length} selected)
                  </span>
                  <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-lg p-2.5 grid grid-cols-1 gap-1.5 bg-slate-50/50">
                    {ESENEPH_CURRICULUM.map((c) => {
                      const checked = planPreferredTopics.includes(c.topic);
                      return (
                        <label
                          key={c.topic}
                          className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setPlanPreferredTopics((prev) =>
                                prev.includes(c.topic)
                                  ? prev.filter((t) => t !== c.topic)
                                  : [...prev, c.topic]
                              )
                            }
                            className="rounded border-slate-300 text-teal-700"
                          />
                          <span className="truncate">{c.topic}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
                  >
                    Save Study Plan
                  </button>
                  {planSavedMsg && (
                    <span className="text-xs font-medium text-teal-700">{planSavedMsg}</span>
                  )}
                </div>
              </form>
            </section>

            {/* Today's Tasks & Rolling 7-Day Plan */}
            <div className="xl:col-span-7 space-y-6">
              <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-[#0B1F3A]">
                      Today&apos;s Adaptive Tasks ({personalStudySchedule.todayKey})
                    </h2>
                    <p className="text-xs text-slate-500">
                      {personalStudySchedule.daysUntilExam !== null
                        ? `${personalStudySchedule.daysUntilExam} days until target exam · `
                        : ''}
                      {revisionPlan.intensity} mode · {revisionPlan.dailyStudyMinutes} min budget
                    </p>
                  </div>
                  <span className="text-xs font-mono text-teal-800">
                    {completedTodayKeys.size}/{personalStudySchedule.tasks.length} done
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {personalStudySchedule.tasks.map((task) => {
                    const isDone = completedTodayKeys.has(task.key);
                    return (
                      <div
                        key={task.key}
                        className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <button
                            type="button"
                            onClick={() =>
                              void toggleRevisionTaskDone(personalStudySchedule.todayKey, task.key)
                            }
                            aria-label={`Toggle ${task.title}`}
                            className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                              isDone
                                ? 'bg-teal-700 border-teal-700 text-white'
                                : 'bg-white border-slate-300 hover:border-teal-600'
                            }`}
                          >
                            {isDone && <Check className="w-3.5 h-3.5" />}
                          </button>
                          <div className="space-y-0.5 min-w-0">
                            <p
                              className={`text-sm font-semibold ${
                                isDone ? 'line-through text-slate-400' : 'text-[#0B1F3A]'
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              {task.description} ·{' '}
                              <span className="font-mono">~{task.estimatedMinutes} min</span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (task.category === 'flashcards') {
                              setTab('flashcards');
                              setQueueFilter('due');
                            } else if (task.category === 'repeat_incorrect') {
                              launchQBankWithFilter({
                                questionIds: missedQuestions.map((q) => q.id),
                                status: 'incorrect',
                              });
                            } else if (task.topic) {
                              launchQBankWithFilter({ topic: task.topic, status: 'all' });
                            } else {
                              setActiveModule('qbank');
                            }
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg whitespace-nowrap shrink-0 self-start sm:self-center"
                        >
                          {task.actionLabel}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 7-Day Rolling Focus & Weekly Study Activity */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-[#0B1F3A]">
                    7-Day Rolling Schedule Focus
                  </h3>
                  <div className="divide-y divide-slate-100 text-xs">
                    {personalStudySchedule.weeklyPreview.map((d) => (
                      <div key={d.dayLabel} className="py-2 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-semibold text-[#0B1F3A]">{d.dayLabel}: </span>
                          <span className="text-slate-600">{d.focus}</span>
                        </div>
                        <span className="font-mono text-slate-400 shrink-0">
                          {d.targetMinutes}m
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-[#0B1F3A]">
                    Last 7 Days Activity (Local Time)
                  </h3>
                  <div className="divide-y divide-slate-100 text-xs">
                    {weeklyActivity.map((day) => (
                      <div key={day.dateKey} className="py-2 flex items-center justify-between gap-2">
                        <span className="font-mono text-slate-600">
                          {day.label} ({day.dateKey.slice(5)})
                        </span>
                        <span className="font-mono tabular-nums text-[#0B1F3A]">
                          {day.flashcardsReviewed} cards · {day.questionsAnswered} q
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* Recent Flashcard Review Completion Log */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-700" />
                <h2 className="text-base font-semibold text-[#0B1F3A]">
                  Recent Flashcard Review Log ({flashcardReviewLogs.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500">Latest 20 review events</span>
            </div>
            {flashcardReviewLogs.length === 0 ? (
              <p className="p-6 text-xs text-slate-500 text-center">
                Rate flashcards in Smart Flashcards to record spaced-repetition completion history.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-4 font-semibold">Date (Local)</th>
                      <th className="py-2.5 px-4 font-semibold">Topic</th>
                      <th className="py-2.5 px-4 font-semibold">Rating</th>
                      <th className="py-2.5 px-4 font-semibold">Transition</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Next Interval</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {flashcardReviewLogs.slice(0, 20).map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/50">
                        <td className="py-2.5 px-4 font-mono tabular-nums text-slate-600">
                          {new Date(log.reviewedAtMs).toLocaleString()}
                        </td>
                        <td className="py-2.5 px-4 font-medium text-[#0B1F3A]">{log.topic}</td>
                        <td className="py-2.5 px-4 capitalize font-semibold text-teal-800">
                          {log.rating}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-slate-500">
                          {log.previousState} → {log.nextState}
                        </td>
                        <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#0B1F3A]">
                          {log.scheduledDays === 0 ? '10 mins' : `${log.scheduledDays}d`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* 2. RENAL PATHOLOGY ATLAS & NEPHRON DIAGRAM */}
      {tab === 'pathology' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PATHOLOGY_ATLAS.map((entry) => (
              <article
                key={entry.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="bg-slate-50 border-b border-slate-200 p-4">
                  <img
                    src={entry.imageUrl}
                    alt={entry.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-64 object-contain rounded-lg bg-white border border-slate-200"
                  />
                </div>
                <div className="p-5 space-y-3 flex-1">
                  <div>
                    <p className="text-xs text-teal-700 font-medium">{entry.topic}</p>
                    <h2 className="text-base font-bold text-[#0B1F3A] mt-0.5">{entry.title}</h2>
                  </div>
                  <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                    <p>
                      <strong className="text-[#0B1F3A]">Light Microscopy:</strong>{' '}
                      {entry.lightMicroscopy}
                    </p>
                    <p>
                      <strong className="text-[#0B1F3A]">Immunofluorescence:</strong>{' '}
                      {entry.immunofluorescence}
                    </p>
                    <p>
                      <strong className="text-[#0B1F3A]">Electron Microscopy:</strong>{' '}
                      {entry.electronMicroscopy}
                    </p>
                    <p>
                      <strong className="text-[#0B1F3A]">Clinical Correlation:</strong>{' '}
                      {entry.clinicalCorrelation}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-slate-500 pt-2 border-t border-slate-100">
                    Key clues: {entry.examClues.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Vector SVG Nephron Segmental Transport Schematic */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Nephron Segmental Transporter &amp; Tubulopathy Map
              </h2>
              <p className="text-xs text-slate-500">
                High-yield anatomical localisation of diuretic targets and inherited tubular disorders
              </p>
            </div>
            <div className="overflow-x-auto">
              <svg viewBox="0 0 920 220" className="w-full min-w-[680px] h-auto" role="img" aria-label="Nephron transporter map">
                <rect x="0" y="0" width="920" height="220" fill="#F8FAFC" rx="10" />
                {/* Connecting tubule path */}
                <path
                  d="M 80 110 H 840"
                  stroke="#0B1F3A"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                {[
                  { x: 90, title: 'Glomerulus', sub: 'Filtration Barrier', note: 'Podocytes / GBM / Endo', color: '#0D9488' },
                  { x: 260, title: 'Proximal Tubule', sub: 'SGLT2 · NHE3 · NaPi2a', note: 'Fanconi / Type 2 RTA / Acetazolamide', color: '#0B1F3A' },
                  { x: 450, title: 'Thick Ascending Limb', sub: 'NKCC2 · ROMK · CaSR', note: 'Bartter / Loop Diuretics', color: '#0B1F3A' },
                  { x: 640, title: 'Distal Convoluted', sub: 'NCCT (SLC12A3) · TRPM6', note: 'Gitelman / Thiazides', color: '#0D9488' },
                  { x: 820, title: 'Collecting Duct', sub: 'ENaC · V2R · H+-ATPase', note: 'Liddle / Type 1 & 4 RTA / Tolvaptan', color: '#0B1F3A' },
                ].map((node, i) => (
                  <g key={i}>
                    <circle cx={node.x} cy="110" r="14" fill={node.color} stroke="#FFFFFF" strokeWidth="3" />
                    <text x={node.x} y="64" textAnchor="middle" fill="#0B1F3A" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                      {node.title}
                    </text>
                    <text x={node.x} y="82" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                      {node.sub}
                    </text>
                    <text x={node.x} y="152" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="DM Sans, sans-serif">
                      {node.note}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* 3. INTERACTIVE ACID-BASE & ELECTROLYTE INTERPRETERS */}
      {tab === 'interpreters' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Acid-Base Case Drill */}
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Acid-Base Interpretation Exercises
              </h2>
              <div className="flex gap-1">
                {ACID_BASE_EXERCISES.map((ex, idx) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setExerciseIdx(idx);
                      setUserAG('');
                      setShowExerciseSolution(false);
                    }}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md border ${
                      exerciseIdx === idx
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-600 border-slate-300'
                    }`}
                  >
                    Case {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-[#0B1F3A]">{currentExercise.title}</h3>
              <p className="text-sm text-slate-600">{currentExercise.vignette}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs font-mono tabular-nums">
              <div>
                <span className="text-slate-500">pH:</span>{' '}
                <strong className="text-[#0B1F3A]">{currentExercise.ph}</strong>
              </div>
              <div>
                <span className="text-slate-500">PaCO2:</span>{' '}
                <strong className="text-[#0B1F3A]">{currentExercise.paco2MmHg} mmHg</strong>
              </div>
              <div>
                <span className="text-slate-500">HCO3-:</span>{' '}
                <strong className="text-[#0B1F3A]">{currentExercise.hco3} mmol/L</strong>
              </div>
              <div>
                <span className="text-slate-500">Na+:</span>{' '}
                <strong className="text-[#0B1F3A]">{currentExercise.na} mmol/L</strong>
              </div>
              <div>
                <span className="text-slate-500">Cl-:</span>{' '}
                <strong className="text-[#0B1F3A]">{currentExercise.cl} mmol/L</strong>
              </div>
              {currentExercise.measuredOsm && (
                <div>
                  <span className="text-slate-500">Meas Osm:</span>{' '}
                  <strong className="text-[#0B1F3A]">{currentExercise.measuredOsm} mOsm/kg</strong>
                </div>
              )}
              {currentExercise.urineNa !== undefined && (
                <div className="col-span-2 sm:col-span-3 pt-1 border-t border-slate-200">
                  <span className="text-slate-500">Urine Na/K/Cl:</span>{' '}
                  <strong className="text-[#0B1F3A]">
                    {currentExercise.urineNa} / {currentExercise.urineK} / {currentExercise.urineCl} mmol/L
                  </strong>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <div className="space-y-1">
                <label htmlFor="calc-ag-input" className="block text-xs font-medium text-slate-700">
                  1. Calculate Serum Anion Gap (Na - [Cl + HCO3]):
                </label>
                <input
                  id="calc-ag-input"
                  type="number"
                  value={userAG}
                  onChange={(e) => setUserAG(e.target.value)}
                  placeholder="mmol/L"
                  className="w-36 px-3 py-1.5 border border-slate-300 rounded-lg text-sm font-mono"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowExerciseSolution(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
              >
                Check Interpretation
              </button>
            </div>

            {showExerciseSolution && (
              <div className="bg-teal-50/50 border border-teal-200 rounded-lg p-4 space-y-2 text-sm">
                <p className="font-semibold text-[#0B1F3A]">
                  Expected Anion Gap: <span className="font-mono">{currentExercise.expectedAG} mmol/L</span>
                  {userAG && (
                    <span className="ml-2 text-xs font-mono">
                      (Your entry: {userAG} —{' '}
                      {Math.abs(Number(userAG) - currentExercise.expectedAG) <= 1 ? 'Accurate' : 'Recheck'})
                    </span>
                  )}
                </p>
                <p className="text-xs font-mono text-teal-900">
                  {currentExercise.expectedCompensation}
                </p>
                <p className="font-semibold text-teal-900">{currentExercise.diagnosis}</p>
                <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                  {currentExercise.explanation}
                </p>
              </div>
            )}
          </section>

          {/* Interactive Electrolyte Workbench */}
          <section className="lg:col-span-5 bg-slate-50/70 border border-slate-200 rounded-xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Electrolyte &amp; Osmolarity Interpreter
              </h2>
              <p className="text-xs text-slate-500">
                Real-time SI calculations for hyperglycaemic Na+ correction, osmolar gap, and urine anion gap.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Serum Na+ (mmol/L)</span>
                <input
                  type="number"
                  value={calcNa}
                  onChange={(e) => setCalcNa(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Glucose (mmol/L)</span>
                <input
                  type="number"
                  step="0.5"
                  value={calcGlucose}
                  onChange={(e) => setCalcGlucose(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Urea (mmol/L)</span>
                <input
                  type="number"
                  step="0.5"
                  value={calcUrea}
                  onChange={(e) => setCalcUrea(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
              </label>
              <label className="space-y-1">
                <span className="text-slate-600 font-medium">Measured Osm (mOsm/kg)</span>
                <input
                  type="number"
                  value={calcMeasuredOsm}
                  onChange={(e) => setCalcMeasuredOsm(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
              </label>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2 text-xs font-mono tabular-nums">
              <div className="flex justify-between">
                <span className="text-slate-600 font-sans">Corrected Na+ (Katz 1.6/5.5 mmol):</span>
                <strong className="text-[#0B1F3A]">{correctedNa.toFixed(1)} mmol/L</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 font-sans">Calculated Osmolarity:</span>
                <strong className="text-[#0B1F3A]">{calcOsm.toFixed(1)} mOsm/kg</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 font-sans">Osmolar Gap:</span>
                <strong className={osmGap > 10 ? 'text-red-700' : 'text-teal-700'}>
                  {osmGap > 0 ? `+${osmGap.toFixed(1)}` : osmGap.toFixed(1)} mOsm/kg{' '}
                  {osmGap > 10 ? '(Elevated)' : '(Normal)'}
                </strong>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 space-y-2">
              <p className="text-xs font-semibold text-[#0B1F3A]">Urine Anion Gap (NAGMA Differentiation)</p>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <input
                  aria-label="Urine sodium"
                  type="number"
                  value={calcUNa}
                  onChange={(e) => setCalcUNa(e.target.value)}
                  placeholder="UNa"
                  className="px-2 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
                <input
                  aria-label="Urine potassium"
                  type="number"
                  value={calcUK}
                  onChange={(e) => setCalcUK(e.target.value)}
                  placeholder="UK"
                  className="px-2 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
                <input
                  aria-label="Urine chloride"
                  type="number"
                  value={calcUCl}
                  onChange={(e) => setCalcUCl(e.target.value)}
                  placeholder="UCl"
                  className="px-2 py-1.5 bg-white border border-slate-300 rounded-md font-mono"
                />
              </div>
              <p className="text-xs font-mono text-[#0B1F3A]">
                UAG = {uag > 0 ? `+${uag}` : uag} mmol/L →{' '}
                {uag < 0 ? 'Negative (GI HCO3- loss / intact NH4+)' : 'Positive (Impaired renal NH4+ / RTA)'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* 4. DIFFERENTIAL & DRUG TABLES */}
      {tab === 'tables' && (
        <div className="space-y-6">
          {[...DIFFERENTIAL_TABLES, DRUG_COMPARISON_TABLE].map((table, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-5 border-b border-slate-200">
                <h2 className="text-base font-semibold text-[#0B1F3A]">{table.title}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                      {table.headers.map((h) => (
                        <th key={h} className="py-3 px-4 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="align-top hover:bg-slate-50/50">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-3 px-4 leading-relaxed ${
                              cIdx === 0 ? 'font-semibold text-[#0B1F3A]' : 'text-slate-700'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. CLINICAL ALGORITHMS */}
      {tab === 'algorithms' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CLINICAL_ALGORITHMS.map((alg) => (
            <section
              key={alg.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#0B1F3A]">{alg.title}</h2>
              <div className="space-y-3">
                {alg.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5"
                  >
                    <p className="text-xs font-bold text-teal-800">{st.stage}</p>
                    <p className="text-sm text-[#0B1F3A] font-medium">{st.detail}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{st.decision}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* 6. HIGH-YIELD FACTS */}
      {tab === 'pearls' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGH_YIELD_FACTS.map((group) => (
            <section
              key={group.category}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
            >
              <h2 className="text-base font-semibold text-[#0B1F3A]">{group.category}</h2>
              <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-4">
                {group.facts.map((fact, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {fact}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      {/* 7. TRIAL & GUIDELINE SUMMARIES */}
      {tab === 'summaries' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Rapid Trial Revision Sheet
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-2.5 px-4 font-semibold">Trial (Year)</th>
                    <th className="py-2.5 px-4 font-semibold">Domain</th>
                    <th className="py-2.5 px-4 font-semibold">Key Finding</th>
                    <th className="py-2.5 px-4 font-semibold">Effect Measure</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {trials.map((t) => (
                    <tr key={t.id}>
                      <td className="py-2.5 px-4 font-semibold text-[#0B1F3A]">
                        {t.name} ({t.year})
                      </td>
                      <td className="py-2.5 px-4 text-slate-600">{t.domain}</td>
                      <td className="py-2.5 px-4 text-slate-700">{t.practiceChange}</td>
                      <td className="py-2.5 px-4 font-mono text-xs text-teal-800">
                        {t.effectMeasure}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              European vs American Guideline Takeaways
            </h2>
            <div className="divide-y divide-slate-100">
              {GUIDELINE_COMPARISONS.map((c) => (
                <div key={c.id} className="py-3 first:pt-0 last:pb-0 space-y-1 text-sm">
                  <p className="font-semibold text-[#0B1F3A]">{c.topic}</p>
                  <p className="text-slate-700">{c.clinicalTakeaway}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
