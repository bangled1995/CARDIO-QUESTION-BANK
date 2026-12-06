import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Calendar,
  HeartPulse,
  Layers,
  Play,
  TrendingDown,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { BetaStudyPlannerPanel } from './BetaStudyPlannerPanel';
import { CardiologyWeaknessView } from './CardiologyWeaknessView';
import { CardiologyUnifiedExamRevisionView } from './CardiologyUnifiedExamRevisionView';

export type ProgressHubTab = 'bookmarks' | 'flashcards' | 'revision' | 'weak-topics' | 'planner';

interface CardiologyProgressHubProps {
  initialTab?: ProgressHubTab;
}

export const CardiologyProgressHub: React.FC<CardiologyProgressHubProps> = ({
  initialTab = 'bookmarks',
}) => {
  const {
    attempts,
    flashcards,
    dashboardMetrics,
    toggleQuestionBookmark,
    launchQBankWithFilter,
  } = useCardiology();

  const [activeTab, setActiveTab] = useState<ProgressHubTab>(initialTab);

  const bookmarkedAttempts = useMemo(
    () =>
      Object.values(attempts)
        .filter((a) => a.bookmarked)
        .sort((a, b) => b.updatedAtMs - a.updatedAtMs),
    [attempts]
  );

  const tabs: Array<{
    id: ProgressHubTab;
    label: string;
    count?: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'bookmarks',
      label: 'Bookmarks',
      count: `${bookmarkedAttempts.length}`,
      icon: Bookmark,
    },
    {
      id: 'flashcards',
      label: 'Flashcards',
      count: `${flashcards.length}`,
      icon: Layers,
    },
    {
      id: 'revision',
      label: 'Adaptive Revision',
      icon: HeartPulse,
    },
    {
      id: 'weak-topics',
      label: 'Weak Topics',
      count:
        dashboardMetrics.weakestTopics.length > 0
          ? `${dashboardMetrics.weakestTopics.length}`
          : undefined,
      icon: TrendingDown,
    },
    {
      id: 'planner',
      label: 'Study Planner',
      icon: Calendar,
    },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
          Progress
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          Review bookmarked questions and personal notes, practise flashcards and spaced revision,
          target weak topics, and manage your exam study plan.
        </p>
      </header>

      {/* Clean Tab Strip */}
      <div
        role="tablist"
        aria-label="Progress sections"
        className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                active
                  ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                  : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="font-mono text-[11px] opacity-80 tabular-nums">{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* BOOKMARKS */}
      {activeTab === 'bookmarks' && (
        <section aria-labelledby="bookmarks-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="bookmarks-heading"
                className="font-display text-base font-bold text-[#0B1F3A] dark:text-white"
              >
                Bookmarked questions ({bookmarkedAttempts.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Items you bookmarked during practice are saved here with any personal notes.
              </p>
            </div>
            {bookmarkedAttempts.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  launchQBankWithFilter({
                    status: 'bookmarked',
                    practiceTab: 'custom',
                  })
                }
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Practice bookmarked ({bookmarkedAttempts.length})</span>
              </button>
            )}
          </div>

          {bookmarkedAttempts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                No bookmarked questions yet
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Select Bookmark on any question during practice or review to keep it in your quick
                revision list.
              </p>
              <button
                type="button"
                onClick={() =>
                  launchQBankWithFilter({
                    autoStartQuickPractice: true,
                    practiceTab: 'quick',
                  })
                }
                className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start practice</span>
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedAttempts.map((item) => (
                <article
                  key={item.questionId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                      <span className="font-mono font-semibold text-[#0B1F3A] dark:text-white">
                        {item.questionId}
                      </span>
                      <span className="text-slate-400" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">{item.topic}</span>
                      {item.attemptCount > 0 && item.selectedIndex >= 0 && (
                        <>
                          <span className="text-slate-400" aria-hidden="true">
                            ·
                          </span>
                          <span
                            className={
                              item.isCorrect
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : 'text-rose-700 dark:text-rose-400 font-semibold'
                            }
                          >
                            {item.isCorrect ? 'Last attempt: Correct' : 'Last attempt: Incorrect'}
                          </span>
                        </>
                      )}
                    </div>
                    {item.personalNote ? (
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong className="text-[#0B1F3A] dark:text-white">Note: </strong>
                        {item.personalNote}
                      </p>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        No personal note saved yet.
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void toggleQuestionBookmark(item.questionId, item.topic)}
                      className="min-h-[34px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* FLASHCARDS */}
      {activeTab === 'flashcards' && <CardiologyUnifiedExamRevisionView initialTab="flashcards" />}

      {/* ADAPTIVE REVISION */}
      {activeTab === 'revision' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
            <div>
              <h2 className="font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                Targeted revision sessions
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Prioritise previously incorrect answers, weak topics, or unseen questions in tutor mode.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() =>
                  launchQBankWithFilter({
                    status: 'incorrect',
                    practiceTab: 'custom',
                  })
                }
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-[#9F1239] dark:hover:border-rose-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Previously incorrect
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Review questions you missed in earlier sessions.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  launchQBankWithFilter({
                    status: 'bookmarked',
                    practiceTab: 'custom',
                  })
                }
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-[#9F1239] dark:hover:border-rose-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Bookmarked items ({bookmarkedAttempts.length})
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Revisit flagged clinical pearls and saved questions.
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  launchQBankWithFilter({
                    topic: dashboardMetrics.weakestTopics[0]?.topic ?? 'ALL',
                    status: dashboardMetrics.weakestTopics[0] ? 'all' : 'unanswered',
                    practiceTab: 'custom',
                  })
                }
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-[#9F1239] dark:hover:border-rose-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              >
                <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {dashboardMetrics.weakestTopics[0]
                    ? `Weakest topic: ${dashboardMetrics.weakestTopics[0].topic}`
                    : 'Unseen questions'}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {dashboardMetrics.weakestTopics[0]
                    ? 'Focus on the domain with your lowest attempted accuracy.'
                    : 'Start a fresh block of questions you have not attempted yet.'}
                </p>
              </button>
            </div>
          </section>

          <CardiologyUnifiedExamRevisionView initialTab="planner" />
        </div>
      )}

      {/* WEAK TOPICS */}
      {activeTab === 'weak-topics' && <CardiologyWeaknessView />}

      {/* STUDY PLANNER */}
      {activeTab === 'planner' && (
        <BetaStudyPlannerPanel
          onLaunchRecommendedSession={() =>
            launchQBankWithFilter({
              practiceTab: 'custom',
            })
          }
        />
      )}
    </div>
  );
};
