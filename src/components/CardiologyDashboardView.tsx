import React from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bookmark,
  Clock,
  FileText,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import type { CardiologyModuleId } from '../types/cardiology';

export const CardiologyDashboardView: React.FC = () => {
  const {
    activeBetaSession,
    activeExamSession,
    dashboardMetrics,
    attempts,
    flashcards,
    publicGuestStatus,
    betaAccess,
    setActiveModule,
    launchQBankWithFilter,
  } = useCardiology();

  const totalEligible =
    betaAccess?.accessibleCounts.totalBetaEligible ??
    publicGuestStatus?.catalogOverview.totalBetaEligibleDrafts ??
    3014;

  const hasUnfinishedBeta = Boolean(
    activeBetaSession && activeBetaSession.totalQuestions > 0
  );
  const hasUnfinishedExam = Boolean(
    !hasUnfinishedBeta && activeExamSession && !activeExamSession.completed
  );

  const totalAnswered = Object.values(attempts).filter(
    (a) => a.attemptCount > 0 && a.selectedIndex >= 0
  ).length;
  const totalCorrect = Object.values(attempts).filter(
    (a) => a.attemptCount > 0 && a.selectedIndex >= 0 && a.isCorrect
  ).length;
  const overallAccuracyPct =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : null;

  const handleStartPractice = () => {
    launchQBankWithFilter({
      autoStartFullBank: true,
      practiceTab: 'quick',
    });
  };

  const handleResumeSession = () => {
    if (hasUnfinishedBeta) {
      launchQBankWithFilter({ resumeBetaSession: true });
      return;
    }
    setActiveModule('qbank');
  };

  const quickDestinations: Array<{
    moduleId: CardiologyModuleId;
    title: string;
    detail: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      moduleId: 'imaging',
      title: 'Visual Cases',
      detail: 'ECG, Echo, Angiography, CMR, CT, Haemodynamics, and Integrated Cases',
      icon: Activity,
    },
    {
      moduleId: 'evidence-masterclass',
      title: 'Evidence',
      detail: 'ESC and ACC/AHA guidelines, side-by-side comparisons, landmark trials, and calculators',
      icon: FileText,
    },
    {
      moduleId: 'revision',
      title: 'Progress',
      detail: `${dashboardMetrics.bookmarkedCount} bookmarks · ${flashcards.length} flashcards · weak topics and study planner`,
      icon: BarChart3,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Primary Study Launch Card */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 sm:p-8">
        <div className="max-w-2xl space-y-4">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Postgraduate Cardiology Study
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Study across all nine cardiology banks ({totalEligible.toLocaleString()} available
            practice questions), interactive ECG, echocardiography, and angiography viewers, and
            ESC/ACC-AHA evidence references — no registration required.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleStartPractice}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#9F1239]"
            >
              <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Start practice</span>
            </button>

            {(hasUnfinishedBeta || hasUnfinishedExam) && (
              <button
                type="button"
                onClick={handleResumeSession}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1F3A] hover:bg-[#132E54] dark:bg-slate-100 dark:hover:bg-white text-white dark:text-[#0B1F3A] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B1F3A]"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Resume{' '}
                  {hasUnfinishedBeta && activeBetaSession
                    ? `(${activeBetaSession.answeredCount}/${activeBetaSession.totalQuestions})`
                    : activeExamSession
                      ? `(${Object.keys(activeExamSession.answers).length}/${activeExamSession.questionSnapshots.length})`
                      : 'session'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => launchQBankWithFilter({ practiceTab: 'timed' })}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <Clock className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>Timed practice</span>
            </button>

            <button
              type="button"
              onClick={() => launchQBankWithFilter({ practiceTab: 'custom' })}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              <span>Custom session</span>
            </button>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Work through unanswered questions across all nine banks at your own pace, with immediate explanations.
          </p>
        </div>
      </section>

      {/* Compact Recent Progress */}
      <section aria-labelledby="recent-progress-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2
            id="recent-progress-heading"
            className="font-display text-base font-bold text-[#0B1F3A] dark:text-white"
          >
            Recent progress
          </h2>
          <button
            type="button"
            onClick={() => setActiveModule('revision')}
            className="text-xs font-semibold text-[#9F1239] dark:text-rose-400 hover:underline inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] rounded"
          >
            <span>Open Progress</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Questions answered</div>
            <div className="mt-1 text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white">
              {totalAnswered.toLocaleString()}
            </div>
            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {dashboardMetrics.dailyQuestionsToday} today · target{' '}
              {dashboardMetrics.dailyQuestionTarget}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Attempted accuracy</div>
            <div className="mt-1 text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white">
              {overallAccuracyPct !== null ? `${overallAccuracyPct}%` : '—'}
            </div>
            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {totalAnswered > 0 ? `${totalCorrect} of ${totalAnswered} correct` : 'No answers yet'}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Study streak</div>
            <div className="mt-1 text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white">
              {dashboardMetrics.studyStreak}{' '}
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                day{dashboardMetrics.studyStreak === 1 ? '' : 's'}
              </span>
            </div>
            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {dashboardMetrics.mockExamsCompleted > 0
                ? `${dashboardMetrics.mockExamsCompleted} completed session${dashboardMetrics.mockExamsCompleted === 1 ? '' : 's'}`
                : 'Daily practice tracker'}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveModule('bookmarks')}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] hover:border-[#9F1239] dark:hover:border-rose-500 p-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Bookmarks</span>
              <Bookmark className="w-3.5 h-3.5 text-[#9F1239] dark:text-rose-400" aria-hidden="true" />
            </div>
            <div className="mt-1 text-2xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white">
              {dashboardMetrics.bookmarkedCount}
            </div>
            <div className="mt-0.5 text-xs text-[#9F1239] dark:text-rose-400 font-medium">
              Review saved items
            </div>
          </button>
        </div>

        {/* Weakest Topics Shortcut (only shown when learner has attempted data) */}
        {dashboardMetrics.weakestTopics.length > 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                Suggested focus areas
              </p>
              <div className="flex flex-wrap gap-2">
                {dashboardMetrics.weakestTopics.slice(0, 3).map((item) => (
                  <button
                    key={item.topic}
                    type="button"
                    onClick={() =>
                      launchQBankWithFilter({
                        topic: item.topic,
                        status: 'all',
                        practiceTab: 'custom',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:border-[#9F1239] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                  >
                    <span>{item.topic}</span>
                    <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {item.accuracyPct}%
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Study Areas */}
      <section aria-labelledby="study-areas-heading" className="space-y-3">
        <h2
          id="study-areas-heading"
          className="font-display text-base font-bold text-[#0B1F3A] dark:text-white"
        >
          Study areas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickDestinations.map((dest) => {
            const Icon = dest.icon;
            return (
              <button
                key={dest.moduleId}
                type="button"
                onClick={() => setActiveModule(dest.moduleId)}
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] hover:border-[#0B1F3A] dark:hover:border-rose-500 p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <div className="space-y-2">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-slate-100">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {dest.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {dest.detail}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                  <span>Open {dest.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
