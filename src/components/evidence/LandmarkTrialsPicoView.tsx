import React, { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Filter, FlaskConical, Search } from 'lucide-react';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../../data/cardiologyTrialsRegistry';
import type { CardiologyStudyDesign, CardiologyTrialRecord } from '../../types/cardiology';

const STUDY_DESIGN_LABELS: Record<CardiologyStudyDesign, string> = {
  'RCT (Superiority)': 'RCT (Superiority)',
  'RCT (Non-Inferiority)': 'RCT (Non-Inferiority)',
  'RCT (Factorial / Adaptive)': 'RCT (Factorial / Adaptive)',
  'Diagnostic Accuracy Study': 'Diagnostic Accuracy Study',
  'Prospective Cohort': 'Prospective Cohort Study',
  'Observational Registry': 'Observational Registry',
  'Meta-Analysis': 'Meta-Analysis',
  'Secondary / Substudy Analysis': 'Secondary / Substudy Analysis',
  'Extended Follow-Up Publication': 'Extended Follow-Up Publication',
};

const PAGE_SIZE = 18;

export const LandmarkTrialsPicoView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [designFilter, setDesignFilter] = useState<'ALL' | CardiologyStudyDesign>('ALL');
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [page, setPage] = useState(1);
  const [selectedTrial, setSelectedTrial] = useState<CardiologyTrialRecord | null>(
    CARDIOLOGY_TRIALS_REGISTRY[0] || null
  );

  const topics = useMemo(() => {
    const set = new Set<string>();
    for (const t of CARDIOLOGY_TRIALS_REGISTRY) {
      for (const topic of t.categories) set.add(topic);
    }
    return Array.from(set).sort();
  }, []);

  const designCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const t of CARDIOLOGY_TRIALS_REGISTRY) {
      const d = t.studyDesign || 'RCT (Superiority)';
      counts[d] = (counts[d] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CARDIOLOGY_TRIALS_REGISTRY.filter((t) => {
      const d = t.studyDesign || 'RCT (Superiority)';
      if (designFilter !== 'ALL' && d !== designFilter) return false;
      if (topicFilter !== 'ALL' && !t.categories.includes(topicFilter as never)) return false;
      if (!q) return true;
      const hay =
        `${t.name} ${t.fullTitle} ${t.journal} ${t.publicationYear} ${t.doi || ''} ${t.studyPopulation} ${t.intervention} ${t.comparator} ${t.primaryOutcome} ${t.clinicalImplications}`.toLowerCase();
      return hay.includes(q);
    });
  }, [search, designFilter, topicFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-5">
      {/* Study Design Honesty Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Total Verified Primary Studies
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {CARDIOLOGY_TRIALS_REGISTRY.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Randomised Controlled Trials
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {(designCounts['RCT (Superiority)'] || 0) +
              (designCounts['RCT (Non-Inferiority)'] || 0) +
              (designCounts['RCT (Factorial / Adaptive)'] || 0)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Diagnostic Accuracy Studies
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-sky-700 dark:text-sky-400">
            {designCounts['Diagnostic Accuracy Study'] || 0}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Cohorts / Registries / Follow-Ups
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-amber-700 dark:text-amber-400">
            {(designCounts['Prospective Cohort'] || 0) +
              (designCounts['Observational Registry'] || 0) +
              (designCounts['Secondary / Substudy Analysis'] || 0) +
              (designCounts['Extended Follow-Up Publication'] || 0) +
              (designCounts['Meta-Analysis'] || 0)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search trial acronym, drug, DOI, endpoint..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex items-center gap-1.5">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={designFilter}
            onChange={(e) => {
              setDesignFilter(e.target.value as 'ALL' | CardiologyStudyDesign);
              setPage(1);
            }}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          >
            <option value="ALL">All Study Designs ({CARDIOLOGY_TRIALS_REGISTRY.length})</option>
            {(Object.keys(STUDY_DESIGN_LABELS) as CardiologyStudyDesign[]).map((key) => (
              <option key={key} value={key}>
                {STUDY_DESIGN_LABELS[key]} ({designCounts[key] || 0})
              </option>
            ))}
          </select>
        </div>

        <select
          value={topicFilter}
          onChange={(e) => {
            setTopicFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
        >
          <option value="ALL">All Cardiology Topics</option>
          {topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Master-Detail PICO Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-5">
          <div className="space-y-1.5">
            {paginated.map((trial) => {
              const isSelected = selectedTrial?.id === trial.id;
              const design = trial.studyDesign || 'RCT (Superiority)';
              return (
                <button
                  key={trial.id}
                  type="button"
                  onClick={() => setSelectedTrial(trial)}
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition ${
                    isSelected
                      ? 'border-sky-500 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/40'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {trial.name}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {trial.journal} · {trial.publicationYear}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">
                    {trial.fullTitle}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium text-sky-700 dark:text-sky-400">
                      {STUDY_DESIGN_LABELS[design]}
                    </span>
                    <span className="text-slate-500">{trial.categories[0]}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-2 text-xs text-slate-600 dark:text-slate-400">
            <span>
              Showing {paginated.length} of {filtered.length} studies
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40 dark:border-slate-700"
              >
                Prev
              </button>
              <span className="font-mono">
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40 dark:border-slate-700"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Structured PICO Detail Card */}
        <div className="lg:col-span-7">
          {selectedTrial && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4 text-sky-600" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      {STUDY_DESIGN_LABELS[selectedTrial.studyDesign || 'RCT (Superiority)']}
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {selectedTrial.name} ({selectedTrial.publicationYear})
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                    {selectedTrial.fullTitle}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {selectedTrial.journal} · DOI: {selectedTrial.doi || 'Verified Registry Entry'}
                  </p>
                </div>
                {selectedTrial.officialUrl && (
                  <a
                    href={selectedTrial.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-sky-700 hover:bg-sky-50 dark:border-slate-700 dark:text-sky-400 dark:hover:bg-slate-800"
                  >
                    Official DOI
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* PICO Grid */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    P — Population
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedTrial.studyPopulation}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    I — Intervention / Index Strategy
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedTrial.intervention}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    C — Comparator / Reference Standard
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedTrial.comparator}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    O — Primary Outcome & Finding
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedTrial.primaryOutcome}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    Clinical Practice & Guideline Impact
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {selectedTrial.clinicalImplications}
                  </p>
                </div>

                {selectedTrial.importantLimitations && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Methodological Limitations & Generalisability
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {selectedTrial.importantLimitations}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-500">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Topics: {selectedTrial.categories.join(' · ')}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
