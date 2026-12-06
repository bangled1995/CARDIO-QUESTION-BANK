import React, { useEffect, useMemo } from 'react';
import { AlertTriangle, ArrowRight, Award, Bookmark, Calendar, Check, ClipboardCheck, Flame, GraduationCap, Layers, Loader2, Microscope, RefreshCw, Scale, Sparkles } from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { PATHOLOGY_QUESTIONS } from '../data/pathologyQuestions';
import { GUIDELINE_COMPARISONS } from '../data/guidelines';
import { getLocalDateKey, getWeeklyStudyActivity, isCardDueToday } from '../utils/spacedRepetition';
import { computeMockExamAnalytics, loadCompletedExamSnapshot, stripRepeatQuestionId } from '../utils/examEngine';
import { type ComparisonFocusKey } from './GuidelineComparisonCentreView';

export function DashboardView() {
  const {
    user,
    qbankSourceMode,
    questionBankLoading,
    questionBankError,
    questionBankErrorKind,
    retryQuestionBankLoad,
    questions,
    publishedQuestionCount,
    questionIndex,
    analyticsQuestionPool,
    fetchQuestionsByIds,
    attempts,
    examSessions,
    smartFlashcards,
    flashcardReviewLogs,
    revisionPlan,
    toggleRevisionTaskDone,
    personalStudySchedule,
    intelligentWeaknessReport,
    examReadinessReport,
    dashboardStats,
    setActiveModule,
    launchQBankWithFilter,
    launchCaseById,
    signInWithGoogle,
  } = useStudy();

  const bookmarkedIndexItems = useMemo(
    () => questionIndex.filter((item) => attempts[item.id]?.bookmarked),
    [attempts, questionIndex]
  );

  const cachedById = useMemo(
    () => new Map(questions.map((q) => [q.id, q])),
    [questions]
  );

  useEffect(() => {
    const top4MissingIds = bookmarkedIndexItems
      .slice(0, 4)
      .map((item) => item.id)
      .filter((id) => !cachedById.has(id));
    if (top4MissingIds.length > 0) {
      void fetchQuestionsByIds(top4MissingIds);
    }
  }, [bookmarkedIndexItems, cachedById, fetchQuestionsByIds]);

  useEffect(() => {
    if (examSessions.length === 0) return;
    const missingExamQuestionIds = new Set<string>();
    for (const sess of examSessions.slice(0, 10)) {
      const snap = loadCompletedExamSnapshot(user?.uid, sess.id);
      for (const rawId of sess.questionIds || []) {
        if (snap?.lockedQuestions?.[rawId]?.question) continue;
        const canonicalId = stripRepeatQuestionId(rawId);
        if (!cachedById.has(canonicalId)) {
          missingExamQuestionIds.add(canonicalId);
        }
      }
    }
    if (missingExamQuestionIds.size > 0) {
      void fetchQuestionsByIds(Array.from(missingExamQuestionIds).slice(0, 250));
    }
  }, [cachedById, examSessions, fetchQuestionsByIds, user?.uid]);

  const bookmarkedQuestions = useMemo(
    () => bookmarkedIndexItems.map((item) => cachedById.get(item.id)).filter((q): q is NonNullable<typeof q> => Boolean(q)),
    [bookmarkedIndexItems, cachedById]
  );
  const attemptedTopics = dashboardStats.topicStats.filter((t) => t.attempted > 0);
  const displayTopics =
    attemptedTopics.length > 0
      ? attemptedTopics.slice(0, 8)
      : dashboardStats.topicStats.slice(0, 8);

  const dueFlashcardsCount = useMemo(
    () => smartFlashcards.filter((c) => isCardDueToday(c)).length,
    [smartFlashcards]
  );

  const weeklyActivity = useMemo(
    () => getWeeklyStudyActivity(flashcardReviewLogs, attempts),
    [attempts, flashcardReviewLogs]
  );

  const todayKey = getLocalDateKey();
  const todayStats = useMemo(() => {
    const bucket = weeklyActivity.find((d) => d.dateKey === todayKey);
    return bucket || { flashcardsReviewed: 0, questionsAnswered: 0 };
  }, [todayKey, weeklyActivity]);

  const completedTodayKeys = new Set(revisionPlan.completedTaskKeysByDate[todayKey] || []);

  const pathologyStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const pq of PATHOLOGY_QUESTIONS) {
      const a = attempts[pq.id];
      if (a && a.attemptCount > 0) {
        attempted += 1;
        if (a.isCorrect) correct += 1;
      }
    }
    return {
      total: PATHOLOGY_QUESTIONS.length,
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  }, [attempts]);

  const mockExamAnalytics = useMemo(
    () => computeMockExamAnalytics(examSessions, analyticsQuestionPool, user?.uid),
    [analyticsQuestionPool, examSessions, user?.uid]
  );

  const comparisonSummary = useMemo(() => {
    const ckd = GUIDELINE_COMPARISONS.filter(
      (c) =>
        c.category === 'CKD management' ||
        c.category === 'Anaemia in CKD' ||
        c.category === 'CKD-MBD' ||
        c.category === 'Hypertension'
    ).length;
    const glomerular = GUIDELINE_COMPARISONS.filter(
      (c) => c.category === 'Glomerular diseases'
    ).length;
    const transplantation = GUIDELINE_COMPARISONS.filter(
      (c) => c.category === 'Transplantation'
    ).length;
    return {
      total: GUIDELINE_COMPARISONS.length,
      ckd,
      glomerular,
      transplantation,
    };
  }, []);

  const openGuidelineComparison = (focus: ComparisonFocusKey = 'priority') => {
    try {
      sessionStorage.setItem('nephro_comparison_focus', focus);
    } catch {
      // Ignore storage access errors
    }
    setActiveModule('guideline-comparison');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header & Primary Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-teal-700">
            European Specialty Examination in Nephrology (ESENeph)
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A]">
            Clinical Readiness Dashboard
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Track blueprint mastery across 26 official ESENeph domains, launch timed Best-of-Five simulations, and review KDIGO, European, and American evidence.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!user && (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-4 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Sign in to Save Cloud Progress
            </button>
          )}
          <button
            type="button"
            onClick={() => launchQBankWithFilter({ status: 'unanswered', topic: 'ALL' })}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap"
          >
            Continue Question Bank
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Cloud Firestore Status / Auth / Error Strip */}
      {qbankSourceMode === 'firestore' && (!user || !user.emailVerified) && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-700">
            <strong>Cloud Firestore Question Bank:</strong> Sign in with a verified Google account to access all 1,000+ approved ESENeph questions and cross-device progress. The 15 Renal Pathology cases remain accessible in Module 11.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] shrink-0 self-start sm:self-auto"
          >
            Sign In with Google
          </button>
        </div>
      )}

      {qbankSourceMode === 'firestore' && questionBankError && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2 text-xs text-rose-900">
            <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
            <span>
              {questionBankErrorKind === 'quota_exceeded'
                ? `Firebase Spark read quota exceeded: ${questionBankError}`
                : questionBankError}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void retryQuestionBankLoad()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 shrink-0 self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry Load
          </button>
        </div>
      )}

      {qbankSourceMode === 'firestore' && questionBankLoading && questionIndex.length === 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-2.5 text-xs text-slate-600">
          <Loader2 className="w-4 h-4 animate-spin text-teal-700 shrink-0" />
          <span>Hydrating Cloud Firestore question index...</span>
        </div>
      )}

      {/* 4-Column KPI Strip */}
      <section
        aria-label="Study metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2 min-w-0">
          <p className="text-xs font-medium text-slate-500">Total Questions Completed</p>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A]">
              {dashboardStats.totalCompleted}
            </span>
            <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
              / {publishedQuestionCount} in bank
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2 min-w-0">
          <p className="text-xs font-medium text-slate-500">Overall Percentage Correct</p>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl font-bold font-mono tabular-nums text-teal-700">
              {dashboardStats.overallPercentage}%
            </span>
            <span className="text-xs font-mono text-slate-400 whitespace-nowrap">
              {dashboardStats.totalCorrect} correct
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2 min-w-0">
          <p className="text-xs font-medium text-slate-500">Questions Answered This Week</p>
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A]">
              {dashboardStats.answeredThisWeek}
            </span>
            <span className="text-xs text-slate-400 whitespace-nowrap">last 7 days</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2 min-w-0">
          <p className="text-xs font-medium text-slate-500">Current Study Streak</p>
          <div className="flex items-baseline gap-2 flex-wrap">
            <Flame className="w-5 h-5 text-amber-600 self-center shrink-0" />
            <span className="text-3xl font-bold font-mono tabular-nums text-[#0B1F3A]">
              {dashboardStats.studyStreak}
            </span>
            <span className="text-xs text-slate-400 whitespace-nowrap">
              {dashboardStats.studyStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>
      </section>

      {/* Personal Study Today & Revision Plan Strip (Part 5) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Calendar className="w-4 h-4 text-teal-700 shrink-0" />
            <div>
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Personal Study Plan · Today ({todayKey})
              </h2>
              <p className="text-xs text-slate-500">
                Daily goal: {todayStats.flashcardsReviewed}/{revisionPlan.dailyFlashcardGoal} flashcards ·{' '}
                {todayStats.questionsAnswered}/{revisionPlan.dailyQuestionGoal} questions ·{' '}
                {intelligentWeaknessReport.overallTopicCoveragePct}% syllabus coverage
                {personalStudySchedule.daysUntilExam !== null
                  ? ` · ${personalStudySchedule.daysUntilExam}d to target exam`
                  : ''}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveModule('revision')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg"
            >
              <Layers className="w-3.5 h-3.5" />
              Study Due Cards ({dueFlashcardsCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveModule('revision')}
              className="text-xs font-medium text-[#0B1F3A] hover:underline"
            >
              Edit Study Plan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Today's Checklist */}
          <div className="xl:col-span-7 divide-y divide-slate-100 border border-slate-200 rounded-lg">
            {personalStudySchedule.tasks.map((task) => {
              const isDone = completedTodayKeys.has(task.key);
              return (
                <div
                  key={task.key}
                  className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => void toggleRevisionTaskDone(todayKey, task.key)}
                      aria-label={`Mark ${task.title} complete`}
                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-teal-700 border-teal-700 text-white'
                          : 'bg-white border-slate-300 hover:border-teal-600'
                      }`}
                    >
                      {isDone && <Check className="w-3 h-3" />}
                    </button>
                    <div className="min-w-0">
                      <p
                        className={`text-xs font-semibold ${
                          isDone ? 'line-through text-slate-400' : 'text-[#0B1F3A]'
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {task.description} · ~{task.estimatedMinutes}m
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (task.category === 'flashcards') {
                        setActiveModule('revision');
                      } else if (task.category === 'repeat_incorrect') {
                        launchQBankWithFilter({
                          questionIds: intelligentWeaknessReport.missedQuestionIds,
                          status: 'incorrect',
                        });
                      } else if (task.topic) {
                        launchQBankWithFilter({ topic: task.topic, status: 'all' });
                      } else {
                        setActiveModule('qbank');
                      }
                    }}
                    className="px-2.5 py-1 text-[11px] font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200/80 rounded-md whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    {task.actionLabel}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 7-Day Activity & Readiness Summary */}
          <div className="xl:col-span-5 space-y-3">
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-[11px] text-slate-500">Due Cards</p>
                <p className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                  {dueFlashcardsCount}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-[11px] text-slate-500">To Repeat</p>
                <p className="text-lg font-bold font-mono tabular-nums text-red-700 mt-0.5">
                  {intelligentWeaknessReport.missedQuestionIds.length}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-[11px] text-slate-500">Readiness Index</p>
                <p className="text-sm font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                  {examReadinessReport.curriculumWeightedIndex !== null
                    ? `${examReadinessReport.curriculumWeightedIndex}%`
                    : 'Low data'}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0B1F3A]">7-Day Activity (Local Time)</span>
                <span className="text-[11px] font-mono text-slate-400">Cards / Qs</span>
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {weeklyActivity.map((day) => {
                  const total = day.flashcardsReviewed + day.questionsAnswered;
                  return (
                    <div
                      key={day.dateKey}
                      className={`p-1.5 rounded border text-[10px] font-mono ${
                        total > 0
                          ? 'bg-teal-50 border-teal-200 text-teal-900'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                      title={`${day.dateKey}: ${day.flashcardsReviewed} flashcards, ${day.questionsAnswered} questions`}
                    >
                      <span className="block font-sans font-medium">{day.label}</span>
                      <span className="block font-semibold tabular-nums mt-0.5">
                        {day.flashcardsReviewed}/{day.questionsAnswered}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Analytical Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Topic-Wise Performance (Left 7 cols on xl+) */}
        <section className="xl:col-span-7 min-w-0 flex">
          <div className="w-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <h2 className="text-base font-semibold text-[#0B1F3A]">
                    Topic-Wise Performance
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Accuracy across ESENeph curriculum topics ({attemptedTopics.length} of 26 started)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModule('weakness')}
                  className="text-xs font-medium text-teal-700 hover:underline whitespace-nowrap shrink-0"
                >
                  Full Blueprint Breakdown
                </button>
              </div>

              <div className="space-y-4">
                {displayTopics.map((item) => (
                  <div key={item.topic} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-4 text-xs">
                      <button
                        type="button"
                        onClick={() => launchQBankWithFilter({ topic: item.topic, status: 'all' })}
                        className="font-medium text-[#0B1F3A] hover:text-teal-700 text-left min-w-0 flex-1 truncate"
                      >
                        {item.topic}
                      </button>
                      <span className="font-mono tabular-nums text-slate-600 shrink-0 whitespace-nowrap">
                        {item.attempted > 0
                          ? `${item.accuracy}% (${item.correct}/${item.attempted})`
                          : 'Not started'}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-sm overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          item.attempted === 0
                            ? 'bg-slate-200 w-0'
                            : item.accuracy >= 75
                            ? 'bg-teal-600'
                            : item.accuracy >= 50
                            ? 'bg-amber-500'
                            : 'bg-red-600'
                        }`}
                        style={{ width: `${item.attempted > 0 ? Math.max(4, item.accuracy) : 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Showing {displayTopics.length} of 26 ESENeph blueprint domains</span>
              <button
                type="button"
                onClick={() => launchQBankWithFilter({ topic: 'ALL', status: 'all' })}
                className="font-medium text-[#0B1F3A] hover:text-teal-700 whitespace-nowrap"
              >
                Browse All Topics
              </button>
            </div>
          </div>
        </section>

        {/* Right 5 cols: Recommended Next Revision Topics + Weakest Subjects */}
        <section className="xl:col-span-5 min-w-0 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-[#0B1F3A] leading-snug">
                Recommended Next Revision Topics
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Prioritised by accuracy gaps and ESENeph blueprint weighting
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {dashboardStats.recommendedTopics.map((rec) => (
                <div
                  key={rec.topic}
                  className="py-3.5 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-[#0B1F3A] leading-snug break-words">
                      {rec.topic}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed break-words">
                      {rec.priority} Priority · {rec.reason}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => launchQBankWithFilter({ topic: rec.topic, status: 'all' })}
                    className="px-3.5 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200/70 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Revise
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#0B1F3A]">Weakest Subjects</h2>
                {dashboardStats.repeatedlyMissedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      launchQBankWithFilter({
                        questionIds: dashboardStats.repeatedlyMissedIds,
                        status: 'incorrect',
                      })
                    }
                    className="text-xs font-medium text-red-700 hover:underline whitespace-nowrap shrink-0"
                  >
                    Retry Incorrect ({dashboardStats.repeatedlyMissedIds.length})
                  </button>
                )}
              </div>

              {dashboardStats.weakestTopics.length === 0 ? (
                <p className="text-xs text-slate-500 leading-relaxed">
                  Complete questions across topics to automatically detect subjects scoring below 75%.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {dashboardStats.weakestTopics.map((w) => (
                    <div
                      key={w.topic}
                      className="py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => launchQBankWithFilter({ topic: w.topic, status: 'all' })}
                        className="text-sm text-[#0B1F3A] hover:text-teal-700 text-left min-w-0 flex-1 truncate"
                      >
                        {w.topic}
                      </button>
                      <span className="text-xs font-mono tabular-nums text-red-700 shrink-0 whitespace-nowrap">
                        {w.accuracy}% ({w.attempted}q)
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Threshold: &lt;75% accuracy</span>
              <button
                type="button"
                onClick={() => setActiveModule('weakness')}
                className="font-medium text-teal-700 hover:underline whitespace-nowrap"
              >
                Open Weakness Tracker
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Row: Bookmarked Questions + Recent Examination Results */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 min-w-0 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Bookmark className="w-4 h-4 text-teal-700 shrink-0" />
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Bookmarked Questions ({bookmarkedIndexItems.length})
              </h2>
            </div>
            {bookmarkedIndexItems.length > 0 && (
              <button
                type="button"
                onClick={() => launchQBankWithFilter({ status: 'bookmarked', topic: 'ALL' })}
                className="text-xs font-medium text-teal-700 hover:underline whitespace-nowrap shrink-0"
              >
                Review All
              </button>
            )}
          </div>

          {bookmarkedIndexItems.length === 0 ? (
            <div className="flex-1 py-8 px-4 flex items-center justify-center text-center border border-dashed border-slate-200 rounded-lg">
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                No bookmarked questions yet. Bookmark complex vignettes during study to build a high-yield review list.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {bookmarkedIndexItems.slice(0, 4).map((item) => {
                const loadedQ = cachedById.get(item.id) || bookmarkedQuestions.find((q) => q.id === item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => launchQBankWithFilter({ questionIds: [item.id] })}
                    className="w-full py-3 px-2.5 text-left hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <p className="text-xs text-slate-500">
                      {item.topic} · {item.difficulty}
                    </p>
                    <p className="text-sm font-medium text-[#0B1F3A] line-clamp-1 mt-0.5">
                      {loadedQ?.stem || `${item.subtopic} vignette`}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 min-w-0 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <ClipboardCheck className="w-4 h-4 text-teal-700 shrink-0" />
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Mock Examination Analytics &amp; History
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveModule('exam')}
              className="text-xs font-medium text-teal-700 hover:underline whitespace-nowrap shrink-0"
            >
              Open Mock Simulator
            </button>
          </div>

          {examSessions.length === 0 ? (
            <div className="flex-1 py-8 px-4 flex flex-col items-center justify-center text-center border border-dashed border-slate-200 rounded-lg space-y-3">
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                No completed mock examinations yet. Configure a 10, 25, 50, or 100-question timed examination or untimed practice sitting.
              </p>
              <button
                type="button"
                onClick={() => setActiveModule('exam')}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
              >
                Configure Mock Exam
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-[11px] text-slate-500">Mean Practice</p>
                  <p className="text-base font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                    {mockExamAnalytics.averagePercentage}%
                    {mockExamAnalytics.improvementDeltaPct !== null && (
                      <span className="ml-1 text-[11px] text-teal-700">
                        ({mockExamAnalytics.improvementDeltaPct >= 0 ? '+' : ''}
                        {mockExamAnalytics.improvementDeltaPct}%)
                      </span>
                    )}
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-[11px] text-slate-500">Avg Time / Q</p>
                  <p className="text-base font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                    {mockExamAnalytics.avgTimePerQuestionSec}s
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-[11px] text-slate-500">Domains Tested</p>
                  <p className="text-base font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                    {mockExamAnalytics.domainsCoveredCount}/{mockExamAnalytics.totalCurriculumDomains}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500">
                      <th className="py-2 pr-3 font-medium">Simulation</th>
                      <th className="py-2 px-3 font-medium text-right whitespace-nowrap">Score</th>
                      <th className="py-2 px-3 font-medium text-right whitespace-nowrap">Accuracy</th>
                      <th className="py-2 pl-3 font-medium text-right whitespace-nowrap">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {examSessions.slice(0, 5).map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50">
                        <td className="py-2.5 pr-3 font-medium text-[#0B1F3A]">{s.title}</td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                          {s.score}/{s.totalQuestions}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#0B1F3A] whitespace-nowrap">
                          {s.percentage}%
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono tabular-nums text-slate-500 whitespace-nowrap">
                          {new Date(s.createdAtMs).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-1">
                <span>Practice self-study scores only (not validated ESENeph marks)</span>
                {mockExamAnalytics.repeatedMistakeQuestions.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      launchQBankWithFilter({
                        questionIds: mockExamAnalytics.repeatedMistakeQuestions.map(
                          (r) => r.questionId
                        ),
                        status: 'incorrect',
                      })
                    }
                    className="font-semibold text-red-700 hover:underline"
                  >
                    Drill Repeated Exam Mistakes ({mockExamAnalytics.repeatedMistakeQuestions.length})
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Guideline Comparison Centre Module Selector */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-teal-700 shrink-0" />
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Guideline Comparison Centre
              </h2>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              Compare KDIGO, ERA / ERBP, UKKA, KDOQI, and ISPD guidelines side by side across{' '}
              <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                {comparisonSummary.total}
              </span>{' '}
              verified clinical matrices with key divergences, bedside implications, and ESENeph takeaways.
            </p>
            <p className="text-[11px] text-slate-500 font-mono tabular-nums">
              CKD ({comparisonSummary.ckd}) · Glomerular Disease ({comparisonSummary.glomerular}) ·
              Transplantation ({comparisonSummary.transplantation}) · KDIGO · ERA/ERBP · UKKA · KDOQI · ISPD
            </p>
          </div>

          <button
            type="button"
            onClick={() => openGuidelineComparison('priority')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap shrink-0 self-start"
          >
            <Scale className="w-3.5 h-3.5 text-teal-300" />
            Open Guideline Comparison Centre
          </button>
        </div>

        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-slate-500 mr-1">Direct focus views:</span>
          <button
            type="button"
            onClick={() => openGuidelineComparison('ckd')}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg transition-colors"
          >
            CKD &amp; Metabolic ({comparisonSummary.ckd})
            <ArrowRight className="w-3 h-3 text-teal-700" />
          </button>
          <button
            type="button"
            onClick={() => openGuidelineComparison('glomerular')}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg transition-colors"
          >
            Glomerular Disease ({comparisonSummary.glomerular})
            <ArrowRight className="w-3 h-3 text-teal-700" />
          </button>
          <button
            type="button"
            onClick={() => openGuidelineComparison('transplantation')}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg transition-colors"
          >
            Transplantation ({comparisonSummary.transplantation})
            <ArrowRight className="w-3 h-3 text-teal-700" />
          </button>
          <button
            type="button"
            onClick={() => openGuidelineComparison('dialysis-electrolytes')}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors"
          >
            ISPD PD · HD · Electrolytes
            <ArrowRight className="w-3 h-3 text-slate-500" />
          </button>
        </div>
      </section>

      {/* Clinical Case Examiner Progress & Resume Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Award className="w-4 h-4 text-teal-700 shrink-0" />
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Clinical Case Examiner &amp; Incomplete Cases
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveModule('cases')}
            className="text-xs font-medium text-teal-700 hover:underline whitespace-nowrap shrink-0"
          >
            Open AI Case Examiner
          </button>
        </div>

        {dashboardStats.caseStats.startedCount === 0 ? (
          <div className="py-6 px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-dashed border-slate-200 rounded-lg">
            <p className="text-xs text-slate-500 leading-relaxed">
              Practice 6-stage consultant case examinations with adaptive follow-up questions and weighted ESENeph rubric scoring.
            </p>
            <button
              type="button"
              onClick={() => setActiveModule('cases')}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              Start Case Discussion
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-5 grid grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-[11px] text-slate-500">Started</p>
                <p className="text-xl font-bold font-mono text-[#0B1F3A]">
                  {dashboardStats.caseStats.startedCount}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-[11px] text-slate-500">Completed</p>
                <p className="text-xl font-bold font-mono text-teal-700">
                  {dashboardStats.caseStats.completedCount}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <p className="text-[11px] text-slate-500">Avg Rubric</p>
                <p className="text-xl font-bold font-mono text-[#0B1F3A]">
                  {dashboardStats.caseStats.averageScore > 0
                    ? `${dashboardStats.caseStats.averageScore}%`
                    : '—'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-2.5">
              {dashboardStats.caseStats.recentAttempts.slice(0, 4).map((ca) => (
                <button
                  key={ca.caseId}
                  type="button"
                  onClick={() => launchCaseById(ca.caseId)}
                  className="px-3.5 py-2 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-lg text-left transition-colors"
                >
                  <p className="text-xs font-semibold text-[#0B1F3A]">
                    {ca.topic} ·{' '}
                    {ca.status === 'completed'
                      ? 'Completed'
                      : `Resume Stage ${ca.unlockedStage}/6`}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {ca.overallScore > 0 ? `Rubric: ${ca.overallScore}%` : 'In progress'}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* AI Personal Nephrology Tutor Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-700 shrink-0" />
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              AI Personal Nephrology Tutor (ESENeph)
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Personalised concept explanations, Socratic teaching, exam reasoning drills, and weakness-targeted revision grounded in KDIGO, ERA/UKKA, and KDOQI evidence.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveModule('tutor')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-300" />
          Open AI Personal Tutor
        </button>
      </section>

      {/* ESENeph Curriculum & Blueprint Tracker Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-teal-700 shrink-0" />
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              ESENeph Curriculum &amp; Examination Blueprint Tracker
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Track progress across 20 provisional nephrology domains, subtopics, mapped questions,
            mock exams, clinical cases, and personalised exam scheduling.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveModule('curriculum')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <GraduationCap className="w-3.5 h-3.5 text-teal-300" />
          Open Curriculum Tracker
        </button>
      </section>

      {/* Renal Pathology Question Bank Performance Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Microscope className="w-4 h-4 text-teal-700 shrink-0" />
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Renal Pathology Question Bank (ESENeph)
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            Completed:{' '}
            <span className="font-mono font-bold text-[#0B1F3A]">
              {pathologyStats.attempted}/{pathologyStats.total}
            </span>{' '}
            · Correct:{' '}
            <span className="font-mono font-bold text-teal-700">{pathologyStats.correct}</span> ·
            Accuracy:{' '}
            <span className="font-mono font-bold text-[#0B1F3A]">
              {pathologyStats.attempted > 0 ? `${pathologyStats.accuracy}%` : '—'}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveModule('renal-pathology')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Microscope className="w-3.5 h-3.5 text-teal-300" />
          Open Pathology Masterclass
        </button>
      </section>
    </div>
  );
}
