import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Flame, Play, SlidersHorizontal } from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { buildDeterministicBetaStudyPlan } from '../utils/betaStudyPlanner';
import type { BetaStudyPlanSummary } from '../types/sharedBeta';

const DAY_BUTTONS = [
  { dow: 1, label: 'Mon' },
  { dow: 2, label: 'Tue' },
  { dow: 3, label: 'Wed' },
  { dow: 4, label: 'Thu' },
  { dow: 5, label: 'Fri' },
  { dow: 6, label: 'Sat' },
  { dow: 0, label: 'Sun' },
] as const;

interface BetaStudyPlannerPanelProps {
  onLaunchRecommendedSession?: (rec: BetaStudyPlanSummary['recommendedNextSession']) => void;
}

export const BetaStudyPlannerPanel: React.FC<BetaStudyPlannerPanelProps> = ({
  onLaunchRecommendedSession,
}) => {
  const {
    studyPlannerConfig,
    updateStudyPlannerConfig,
    attempts,
    dashboardMetrics,
    betaAccess,
    setActiveModule,
  } = useCardiology();

  const [editing, setEditing] = useState(false);

  const totalEligible = betaAccess?.accessibleCounts.totalBetaEligible || 3006;
  const dueRevisions = Object.values(attempts).filter((a) => a.attemptCount > 0 && !a.isCorrect).length;

  const plan = useMemo(
    () =>
      buildDeterministicBetaStudyPlan({
        config: studyPlannerConfig,
        attempts,
        totalEligibleQuestions: totalEligible,
        weakestTopics: dashboardMetrics.weakestTopics,
        dueRevisionCount: dueRevisions,
      }),
    [attempts, dashboardMetrics.weakestTopics, dueRevisions, studyPlannerConfig, totalEligible]
  );

  const toggleStudyDay = (dow: number) => {
    const current = studyPlannerConfig.preferredStudyDays;
    const exists = current.includes(dow);
    const next = exists ? current.filter((d) => d !== dow) : [...current, dow].sort((a, b) => a - b);
    if (next.length > 0) {
      updateStudyPlannerConfig({ preferredStudyDays: next });
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold font-display text-[#0B1F3A] dark:text-white flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
            Personalised Study Planner
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Deterministic schedule recalculated automatically from your recorded attempts &amp; weak domains
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer self-start sm:self-auto"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          {editing ? 'Done Editing' : 'Configure Plan'}
        </button>
      </div>

      {/* Key Planner Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200/80 dark:border-slate-800 p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Exam Countdown
          </div>
          <div className="text-xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
            {plan.daysRemaining !== null ? `${plan.daysRemaining}d` : 'Not set'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
            {studyPlannerConfig.targetExamName}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200/80 dark:border-slate-800 p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Weekly Target
          </div>
          <div className="text-xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
            {plan.weeklyQuestionTarget} Qs
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {studyPlannerConfig.questionsPerDay}/day · {studyPlannerConfig.preferredStudyDays.length} days/wk
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200/80 dark:border-slate-800 p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Weakness Allocation
          </div>
          <div className="text-xl font-bold font-display tabular-nums text-[#0B1F3A] dark:text-white mt-1">
            {studyPlannerConfig.weaknessAllocationPct}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Revision: {studyPlannerConfig.revisionFrequency.replace(/_/g, ' ')}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200/80 dark:border-slate-800 p-3.5">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Pace Status
          </div>
          <div className="text-sm font-bold text-[#0B1F3A] dark:text-white mt-1.5 flex items-center gap-1.5">
            {plan.onTrack ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>On Track</span>
              </>
            ) : (
              <>
                <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>Need {plan.requiredDailyPace} Qs/day</span>
              </>
            )}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
            {plan.remainingEligibleQuestions.toLocaleString()} eligible remaining
          </div>
        </div>
      </div>

      {/* Inline Configuration Controls */}
      {editing && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Target Examination
              </label>
              <select
                value={studyPlannerConfig.targetExamName}
                onChange={(e) => updateStudyPlannerConfig({ targetExamName: e.target.value })}
                className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
              >
                <option value="EECC (European Exam in Core Cardiology)">EECC (European Exam in Core Cardiology)</option>
                <option value="ABIM Cardiovascular Disease Board">ABIM Cardiovascular Disease Board</option>
                <option value="Cardiology CME / Fellowship Review">Cardiology CME / Fellowship Review</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Target Exam Date
              </label>
              <input
                type="date"
                value={studyPlannerConfig.targetExamDate}
                onChange={(e) => updateStudyPlannerConfig({ targetExamDate: e.target.value })}
                className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Questions per Study Day
              </label>
              <input
                type="number"
                min={5}
                max={120}
                value={studyPlannerConfig.questionsPerDay}
                onChange={(e) =>
                  updateStudyPlannerConfig({ questionsPerDay: Number(e.target.value) || 20 })
                }
                className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Daily Minutes Available
              </label>
              <input
                type="number"
                min={15}
                max={360}
                value={studyPlannerConfig.dailyAvailabilityMinutes}
                onChange={(e) =>
                  updateStudyPlannerConfig({
                    dailyAvailabilityMinutes: Number(e.target.value) || 45,
                  })
                }
                className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div>
              <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                Preferred Study Days
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DAY_BUTTONS.map((d) => {
                  const active = studyPlannerConfig.preferredStudyDays.includes(d.dow);
                  return (
                    <button
                      key={d.dow}
                      type="button"
                      onClick={() => toggleStudyDay(d.dow)}
                      className={`min-h-[34px] px-2.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-transparent'
                          : 'bg-white dark:bg-[#0D1B30] text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Revision Frequency
              </label>
              <select
                value={studyPlannerConfig.revisionFrequency}
                onChange={(e) =>
                  updateStudyPlannerConfig({
                    revisionFrequency: e.target.value as 'daily' | 'alternate_days' | 'twice_weekly',
                  })
                }
                className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
              >
                <option value="daily">Daily Spaced Repetition</option>
                <option value="alternate_days">Alternate Study Days</option>
                <option value="twice_weekly">Twice Weekly Consolidation</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Weakness Focus Allocation ({studyPlannerConfig.weaknessAllocationPct}%)
              </label>
              <input
                type="range"
                min={20}
                max={70}
                step={5}
                value={studyPlannerConfig.weaknessAllocationPct}
                onChange={(e) =>
                  updateStudyPlannerConfig({ weaknessAllocationPct: Number(e.target.value) })
                }
                className="w-full accent-[#9F1239]"
              />
            </div>
          </div>
        </div>
      )}

      {/* Next 7 Days Schedule Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {plan.next7Days.map((day) => (
          <div
            key={day.dateKey}
            className={`rounded-lg p-3 border text-xs ${
              day.dayLabel === 'Today'
                ? 'border-[#9F1239]/60 bg-rose-50/50 dark:bg-rose-950/20'
                : day.isStudyDay
                ? 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#091426]'
                : 'border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-[#0B172A] opacity-70'
            }`}
          >
            <div className="flex items-center justify-between font-semibold text-[#0B1F3A] dark:text-white">
              <span>{day.dayLabel}</span>
              <span className="text-[10px] font-normal text-slate-500 tabular-nums">
                {day.dateKey.slice(5)}
              </span>
            </div>
            {day.isStudyDay ? (
              <div className="mt-2 space-y-1">
                <div className="font-bold tabular-nums text-[#0B1F3A] dark:text-slate-100">
                  {day.plannedQuestions} Qs
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 tabular-nums">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>~{day.estimatedMinutes}m</span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate" title={day.focusTopics.join(', ')}>
                  {day.focusTopics[0]}
                </div>
              </div>
            ) : (
              <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">Rest Day</div>
            )}
          </div>
        ))}
      </div>

      {/* Recommended Next Session CTA */}
      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs uppercase tracking-wider font-semibold text-[#9F1239] dark:text-rose-400">
            Recommended Next Session
          </div>
          <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            {plan.recommendedNextSession.title}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {plan.recommendedNextSession.reason}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (onLaunchRecommendedSession) {
              onLaunchRecommendedSession(plan.recommendedNextSession);
            } else {
              setActiveModule('exam');
            }
          }}
          className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <Play className="w-3.5 h-3.5" />
          Start Practice ({plan.recommendedNextSession.questionCount} Qs)
        </button>
      </div>
    </section>
  );
};
