import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Search,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
  CARDIOLOGY_NAV_BY_ID,
  CARDIOLOGY_PILOT_TARGET_TOTAL,
  CARDIOLOGY_TARGET_ECG_CASES,
  CARDIOLOGY_TARGET_ECHO_CASES,
  CARDIOLOGY_TARGET_TOTAL_QUESTIONS,
} from '../data/cardiologyCurriculum';

export const CardiologyCurriculumView: React.FC = () => {
  const { dashboardMetrics, launchQBankWithFilter, setActiveModule } = useCardiology();
  const [searchQuery, setSearchQuery] = useState('');
  const [visualOnly, setVisualOnly] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(CARDIOLOGY_CURRICULUM_DOMAINS[0].id);

  const perfByTopic = useMemo(() => {
    const map = new Map(dashboardMetrics.topicPerformance.map((p) => [p.topic, p]));
    return map;
  }, [dashboardMetrics.topicPerformance]);

  const filteredDomains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CARDIOLOGY_CURRICULUM_DOMAINS.filter((domain) => {
      if (visualOnly && !domain.hasVisualMasterclassLink) return false;
      if (!q) return true;
      return (
        domain.topic.toLowerCase().includes(q) ||
        domain.summary.toLowerCase().includes(q) ||
        domain.escCoreSection.toLowerCase().includes(q) ||
        domain.accAhaBlueprintArea.toLowerCase().includes(q) ||
        domain.subtopics.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, visualOnly]);

  const totalTargetSum = useMemo(
    () => CARDIOLOGY_CURRICULUM_DOMAINS.reduce((sum, d) => sum + d.targetQuestions, 0),
    []
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
            ESC Core Curriculum · ACC / AHA Cardiovascular Blueprint
          </p>
          <h1 className="mt-1 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Cardiology Curriculum Tracker
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {CARDIOLOGY_CURRICULUM_DOMAINS.length} specialist cardiology categories mapped to
            European (EECC / ESC) and American (ACC/AHA / ABIM) examination blueprints. Programme
            headline:{' '}
            <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {CARDIOLOGY_HEADLINE_TARGET_QUESTIONS.toLocaleString()}
            </span>{' '}
            questions (category targets sum to{' '}
            <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {totalTargetSum.toLocaleString()}
            </span>
            ; pilot batch target{' '}
            <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {CARDIOLOGY_PILOT_TARGET_TOTAL}
            </span>
            ), separate from future{' '}
            <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {CARDIOLOGY_TARGET_ECG_CASES}
            </span>{' '}
            ECG and{' '}
            <span className="font-mono font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {CARDIOLOGY_TARGET_ECHO_CASES}
            </span>{' '}
            echocardiography visual cases.
          </p>
        </div>

        {/* Summary KPIs */}
        <div className="flex flex-wrap items-center gap-6 text-xs">
          <div>
            <div className="text-slate-500 dark:text-slate-400">Categories</div>
            <div className="font-mono text-lg font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {CARDIOLOGY_CURRICULUM_DOMAINS.length}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-slate-500 dark:text-slate-400">Category Target Sum</div>
            <div className="font-mono text-lg font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              {CARDIOLOGY_TARGET_TOTAL_QUESTIONS.toLocaleString()}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
          <div>
            <div className="text-slate-500 dark:text-slate-400">Published</div>
            <div className="font-mono text-lg font-semibold tabular-nums text-[#9F1239] dark:text-rose-400">
              {dashboardMetrics.publishedQuestionsCount}
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cardiology domain, subtopic, or guideline body..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#0B1F3A] focus:outline-hidden dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-100 dark:focus:border-rose-400"
          />
        </div>

        <div className="flex items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={visualOnly}
              onChange={(e) => setVisualOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#0B1F3A] focus:ring-[#0B1F3A] dark:border-slate-700"
            />
            <span>Linked to visual / procedural masterclass</span>
          </label>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {filteredDomains.length} / {CARDIOLOGY_CURRICULUM_DOMAINS.length}
          </span>
        </div>
      </div>

      {/* 18-Domain List */}
      <div className="space-y-3">
        {filteredDomains.map((domain) => {
          const perf = perfByTopic.get(domain.topic);
          const attempted = perf?.attempted ?? 0;
          const accuracyPct = perf?.accuracyPct ?? null;
          const isExpanded = expandedId === domain.id;
          const visualNav = domain.hasVisualMasterclassLink
            ? CARDIOLOGY_NAV_BY_ID[domain.hasVisualMasterclassLink]
            : null;

          return (
            <article
              key={domain.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isExpanded ? null : domain.id)}
                className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-[#9F1239] dark:text-rose-400">
                      {String(domain.number).padStart(2, '0')}
                    </span>
                    <span>·</span>
                    <span className="font-mono tabular-nums">
                      {domain.targetQuestions} target questions ({domain.blueprintWeightPct.toFixed(1)}
                      %)
                    </span>
                    {visualNav && (
                      <>
                        <span>·</span>
                        <span>Linked: {visualNav.shortLabel}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                    {domain.topic}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {domain.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <div className="hidden text-right sm:block">
                    <div className="font-mono text-xs font-semibold tabular-nums text-[#0B1F3A] dark:text-slate-200">
                      {attempted} / {domain.targetQuestions}
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      {accuracyPct !== null
                        ? `${accuracyPct}% accuracy`
                        : domain.pilotTargetQuestions > 0
                        ? `Pilot target: ${domain.pilotTargetQuestions}`
                        : 'Not attempted yet'}
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/40">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                        Core Subtopics
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                        {domain.subtopics.map((sub) => (
                          <li key={sub} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#9F1239] dark:bg-rose-400" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 lg:col-span-5">
                      <div>
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                          Blueprint &amp; Guideline Alignment
                        </h3>
                        <dl className="mt-2 space-y-1.5 text-xs">
                          <div>
                            <dt className="text-slate-500 dark:text-slate-400">European (ESC)</dt>
                            <dd className="font-medium text-[#0B1F3A] dark:text-slate-200">
                              {domain.europeanGuidanceScope}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-slate-500 dark:text-slate-400">
                              American (ACC/AHA)
                            </dt>
                            <dd className="font-medium text-[#0B1F3A] dark:text-slate-200">
                              {domain.americanGuidanceScope}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => launchQBankWithFilter({ topic: domain.topic })}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#132E54] dark:bg-rose-700 dark:hover:bg-rose-600"
                        >
                          <span>Filter in Question Bank</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        {domain.hasVisualMasterclassLink && visualNav && (
                          <button
                            type="button"
                            onClick={() => setActiveModule(domain.hasVisualMasterclassLink!)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-200 dark:hover:bg-slate-800"
                          >
                            <span>Open {visualNav.shortLabel}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
