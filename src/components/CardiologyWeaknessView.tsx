import React from 'react';
import {
  Activity,
  ArrowRight,
  Clock,
  HeartPulse,
  Repeat,
  Scale,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import type { CardiologyTopic } from '../types/cardiology';

export const CardiologyWeaknessView: React.FC = () => {
  const { adaptiveAnalytics, launchQBankWithFilter } = useCardiology();

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
            Spaced-Repetition Adaptive Learning Engine
          </p>
          <h1 className="mt-1 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Adaptive Weakness Tracker
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Tracks performance across all 22 cardiology categories, subcategories, difficulty tiers,
            ESC vs ACC/AHA frameworks, landmark clinical trials, answering speed, and repeated
            incorrect items.
          </p>
        </div>

        <button
          type="button"
          onClick={() => launchQBankWithFilter({ status: 'incorrect', mode: 'tutor' })}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 dark:hover:bg-rose-600"
        >
          <Target className="h-4 w-4" />
          <span>Launch Weak-Topic Practice</span>
        </button>
      </section>

      {/* Top KPI Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Overall Accuracy</span>
            <Target className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0B1F3A] dark:text-white">
            {adaptiveAnalytics.overallAccuracyPct !== null
              ? `${adaptiveAnalytics.overallAccuracyPct}%`
              : '—'}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {adaptiveAnalytics.totalAttempted} questions attempted
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Average Answering Time</span>
            <Clock className="h-4 w-4 text-[#0B1F3A] dark:text-slate-300" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0B1F3A] dark:text-white">
            {adaptiveAnalytics.averageTimeSec !== null
              ? `${adaptiveAnalytics.averageTimeSec}s`
              : '—'}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Target pace: 75–105s / vignette
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Repeated Incorrect</span>
            <Repeat className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#9F1239] dark:text-rose-400">
            {adaptiveAnalytics.repeatedIncorrectTotal}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Missed 2+ times · top spaced-rep priority
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Improvement Trend</span>
            <TrendingUp className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          </div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0B1F3A] dark:text-white">
            {adaptiveAnalytics.improvementDeltaPct !== null
              ? `${adaptiveAnalytics.improvementDeltaPct >= 0 ? '+' : ''}${
                  adaptiveAnalytics.improvementDeltaPct
                }%`
              : '—'}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Recent half vs earlier attempts (6+ Qs)
          </p>
        </div>
      </section>

      {/* Difficulty, Guideline Framework, Trials & Visual Modalities */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* By Difficulty */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
            Accuracy by Difficulty Level
          </h2>
          <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {adaptiveAnalytics.byDifficulty.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2.5">
                <div>
                  <div className="font-medium text-[#0B1F3A] dark:text-slate-100">{row.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {row.attempted} attempted · avg {row.avgTimeSec !== null ? `${row.avgTimeSec}s` : '—'}
                  </div>
                </div>
                <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
                  {row.accuracyPct !== null ? `${row.accuracyPct}%` : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* By Guideline Framework */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between">
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              ESC vs ACC/AHA Framework
            </h2>
            <Scale className="h-4 w-4 text-[#0B1F3A] dark:text-slate-300" />
          </div>
          <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {adaptiveAnalytics.byGuidelineFramework.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2.5">
                <div>
                  <div className="font-medium text-[#0B1F3A] dark:text-slate-100">{row.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {row.attempted} attempted
                  </div>
                </div>
                <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
                  {row.accuracyPct !== null ? `${row.accuracyPct}%` : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Landmark Trials, ECG & Echo */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
            Trials &amp; Visual Interpretation
          </h2>
          <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {[
              {
                row: adaptiveAnalytics.trialKnowledge,
                icon: TrendingUp,
              },
              {
                row: adaptiveAnalytics.ecgPerformance,
                icon: Activity,
              },
              {
                row: adaptiveAnalytics.echoPerformance,
                icon: HeartPulse,
              },
            ].map(({ row, icon: Icon }) => (
              <div key={row.label} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
                  <div>
                    <div className="font-medium text-[#0B1F3A] dark:text-slate-100">
                      {row.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {row.attempted} attempted
                    </div>
                  </div>
                </div>
                <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
                  {row.accuracyPct !== null ? `${row.accuracyPct}%` : '—'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 22-Category Performance Matrix */}
      <section className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
            22-Category Specialist Performance Matrix
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Click Practice on any domain to generate a spaced-repetition set prioritising missed and
            unseen vignettes.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500 dark:bg-slate-900/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3">Cardiology Category</th>
                <th className="px-4 py-3 text-right">Blueprint Wt</th>
                <th className="px-4 py-3 text-right">Attempted</th>
                <th className="px-4 py-3 text-right">Accuracy</th>
                <th className="px-4 py-3 text-right">Avg Time</th>
                <th className="px-4 py-3 text-right">Repeated Misses</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {adaptiveAnalytics.byCategory.map((row) => (
                <tr key={row.label} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                  <td className="px-5 py-3 font-medium text-[#0B1F3A] dark:text-slate-100">
                    {row.label}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {row.blueprintWeightPct.toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                    {row.attempted} / {row.targetQuestions}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums">
                    {row.accuracyPct !== null ? (
                      <span
                        className={
                          row.accuracyPct >= 75
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-[#9F1239] dark:text-rose-400'
                        }
                      >
                        {row.accuracyPct}%
                      </span>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                    {row.avgTimeSec !== null ? `${row.avgTimeSec}s` : '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                    {row.repeatedIncorrect}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        launchQBankWithFilter({
                          topic: row.label as CardiologyTopic,
                          mode: 'tutor',
                        })
                      }
                      className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:text-[#9F1239] dark:text-slate-200 dark:hover:text-rose-400"
                    >
                      <span>Practice</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Weak Subcategories */}
      {adaptiveAnalytics.bySubcategory.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
            Subcategory Granularity (Lowest Accuracy First)
          </h2>
          <div className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {adaptiveAnalytics.bySubcategory.map((sub) => (
              <div key={sub.label} className="flex items-center justify-between py-2.5">
                <span className="text-slate-700 dark:text-slate-200">{sub.label}</span>
                <span className="font-mono font-semibold tabular-nums text-[#9F1239] dark:text-rose-400">
                  {sub.accuracyPct !== null ? `${sub.accuracyPct}%` : '—'} ({sub.correct}/
                  {sub.attempted})
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
