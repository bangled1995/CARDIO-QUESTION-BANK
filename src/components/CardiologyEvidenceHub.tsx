import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Database,
  ExternalLink,
  FileText,
  Scale,
  Search,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINES_REGISTRY, CARDIOLOGY_GUIDELINE_BY_ID } from '../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../data/cardiologyGuidelineComparisons';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry';
import { CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE } from '../utils/evidenceGovernance';
import { TrialStatisticsLabView } from './evidence/TrialStatisticsLabView';
import { EchoCalculationLaboratory } from './echo/EchoCalculationLaboratory';
import { CoronaryPhysiologyLab } from './angio/CoronaryPhysiologyLab';
import { HaemodynamicCardiacOutputPhLab } from './haemodynamics/HaemodynamicCardiacOutputPhLab';
import { GuidelineTopicComparison } from './evidence/GuidelineTopicComparison';
import type { CardiologyGuidelineRecord } from '../types/cardiology';

export type EvidenceHubTab = 'guidelines' | 'comparisons' | 'trials' | 'calculators';
type CalculatorGroup =
  | 'trial-stats'
  | 'echo-valve'
  | 'coronary-physiology'
  | 'haemodynamics-co'
  | 'haemodynamics-ph';

interface CardiologyEvidenceHubProps {
  initialTab?: EvidenceHubTab;
}

export const CardiologyEvidenceHub: React.FC<CardiologyEvidenceHubProps> = ({
  initialTab = 'guidelines',
}) => {
  const { launchQBankWithFilter } = useCardiology();
  const [activeTab, setActiveTab] = useState<EvidenceHubTab>(initialTab);
  const [calculatorGroup, setCalculatorGroup] = useState<CalculatorGroup>('trial-stats');

  // Guidelines filters
  const [guidelineQuery, setGuidelineQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<'ALL' | CardiologyGuidelineRecord['region']>('ALL');
  const [showSuperseded, setShowSuperseded] = useState(false);

  // Comparisons filter
  const [comparisonQuery, setComparisonQuery] = useState('');

  // Trials filter
  const [trialQuery, setTrialQuery] = useState('');

  const filteredGuidelines = useMemo(() => {
    const q = guidelineQuery.trim().toLowerCase();
    return CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => {
      if (!showSuperseded && (g.superseded || g.supersededById)) return false;
      if (regionFilter !== 'ALL' && g.region !== regionFilter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.organization.toLowerCase().includes(q) ||
        g.keyRecommendationSummary.toLowerCase().includes(q) ||
        g.categories.some((cat) => cat.toLowerCase().includes(q))
      );
    });
  }, [guidelineQuery, regionFilter, showSuperseded]);

  const filteredComparisons = useMemo(() => {
    const q = comparisonQuery.trim().toLowerCase();
    if (!q) return CARDIOLOGY_GUIDELINE_COMPARISONS;
    return CARDIOLOGY_GUIDELINE_COMPARISONS.filter(
      (c) =>
        c.topicTitle.toLowerCase().includes(q) ||
        c.escRecommendation.toLowerCase().includes(q) ||
        c.accAhaRecommendation.toLowerCase().includes(q) ||
        c.categories.some((cat) => cat.toLowerCase().includes(q))
    );
  }, [comparisonQuery]);

  const filteredTrials = useMemo(() => {
    const q = trialQuery.trim().toLowerCase();
    if (!q) return CARDIOLOGY_TRIALS_REGISTRY;
    return CARDIOLOGY_TRIALS_REGISTRY.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.fullTitle.toLowerCase().includes(q) ||
        t.mainResults.toLowerCase().includes(q) ||
        t.categories.some((cat) => cat.toLowerCase().includes(q))
    );
  }, [trialQuery]);

  const tabs: Array<{
    id: EvidenceHubTab;
    label: string;
    count: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'guidelines',
      label: 'Guidelines',
      count: `${CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded && !g.supersededById).length}`,
      icon: FileText,
    },
    {
      id: 'comparisons',
      label: 'Guideline Comparisons',
      count: `${CARDIOLOGY_GUIDELINE_COMPARISONS.length}`,
      icon: Scale,
    },
    {
      id: 'trials',
      label: 'Landmark Trials',
      count: `${CARDIOLOGY_TRIALS_REGISTRY.length}`,
      icon: Database,
    },
    {
      id: 'calculators',
      label: 'Calculators',
      count: '5 labs',
      icon: Calculator,
    },
  ];

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 dark:border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Evidence
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Search European, American, Malaysian and joint international guidance. Compare documents by topic and explore landmark trials and calculators.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            launchQBankWithFilter({
              bank: 'evidence',
              practiceTab: 'custom',
            })
          }
          className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] hover:bg-[#132E54] dark:bg-[#9F1239] dark:hover:bg-[#881337] text-white text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
        >
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Practice Guidelines &amp; Trials Bank</span>
        </button>
      </header>

      {/* Clean Tab Strip */}
      <div
        role="tablist"
        aria-label="Evidence sections"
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
              <span className="font-mono text-[11px] opacity-80 tabular-nums">{tab.count}</span>
            </button>
          );
        })}
      </div>

      {/* GUIDELINES */}
      {activeTab === 'guidelines' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={guidelineQuery}
                onChange={(e) => setGuidelineQuery(e.target.value)}
                placeholder="Search guidelines by title, society, or topic..."
                aria-label="Search guidelines"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <select
                aria-label="Filter guidelines by region"
                value={regionFilter}
                onChange={(e) =>
                  setRegionFilter(
                    e.target.value as typeof regionFilter
                  )
                }
                className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs"
              >
                <option value="ALL">All regions</option>
                <option value="European">European (ESC / EACVI / EHRA)</option>
                <option value="American">American (ACC / AHA / ASE)</option>
                <option value="Malaysian">Malaysian (MOH / NHAM)</option>
                <option value="Joint International">Joint international</option>
              </select>

              <label className="inline-flex items-center gap-2 min-h-[40px] px-2 cursor-pointer text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={showSuperseded}
                  onChange={(e) => setShowSuperseded(e.target.checked)}
                  className="rounded border-slate-300 accent-[#9F1239]"
                />
                <span>Include superseded editions</span>
              </label>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Showing {filteredGuidelines.length} guideline{filteredGuidelines.length === 1 ? '' : 's'}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuidelines.map((g) => (
              <article
                key={g.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {g.organization} · {g.publicationYear} · {g.region}
                      {g.superseded || g.supersededById ? ' · Superseded' : ''}
                    </p>
                    <h2 className="mt-0.5 text-sm font-bold text-[#0B1F3A] dark:text-white leading-snug">
                      {g.title}
                    </h2>
                  </div>
                  {g.officialUrl && (
                    <a
                      href={g.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open official source for ${g.title}`}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-[#9F1239] dark:text-slate-400 dark:hover:text-rose-400 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {g.keyRecommendationSummary}
                </p>

                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {g.categories.slice(0, 3).join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* ESC vs ACC/AHA COMPARISONS */}
      {activeTab === 'comparisons' && (
        <div className="space-y-4">
          <GuidelineTopicComparison />
          <h2 className="font-semibold">Focused ESC and ACC/AHA comparisons</h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={comparisonQuery}
                onChange={(e) => setComparisonQuery(e.target.value)}
                placeholder="Search ESC vs ACC/AHA differences..."
                aria-label="Search ESC versus ACC/AHA comparisons"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {filteredComparisons.length} comparative clinical topics
            </p>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-lg px-3.5 py-2.5">
            {CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE}
          </p>

          <div className="space-y-4">
            {filteredComparisons.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4"
              >
                <div>
                  <h2 className="font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {item.topicTitle}
                  </h2>
                  {[item.escGuidelineId, item.accAhaGuidelineId].some((id) => {
                    const guideline = CARDIOLOGY_GUIDELINE_BY_ID[id];
                    return guideline?.superseded || guideline?.supersededById;
                  }) && <p className="mt-1 text-xs font-medium text-amber-800 dark:text-amber-300">Historical comparison. Consult the newer edition above for current guidance.</p>}
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.categories.join(' · ')}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#091426] p-3.5 space-y-1">
                    <div className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                      ESC ({item.escPublicationYear})
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.escRecommendation}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#091426] p-3.5 space-y-1">
                    <div className="text-xs font-bold text-[#9F1239] dark:text-rose-400">
                      ACC/AHA ({item.accAhaPublicationYear})
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {item.accAhaRecommendation}
                    </p>
                  </div>
                </div>

                {item.clinicalDifferences && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong className="text-[#0B1F3A] dark:text-white">Key difference: </strong>
                    {item.clinicalDifferences}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* LANDMARK TRIALS */}
      {activeTab === 'trials' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={trialQuery}
                onChange={(e) => setTrialQuery(e.target.value)}
                placeholder="Search landmark trials (e.g. DAPA-HF, ISCHEMIA, PARTNER)..."
                aria-label="Search landmark trials"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {filteredTrials.length} landmark trial{filteredTrials.length === 1 ? '' : 's'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTrials.map((trial) => (
              <article
                key={trial.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-sm font-bold text-[#0B1F3A] dark:text-white">
                    <a href={trial.officialUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      {trial.name}<span className="sr-only"> (original publication, opens in a new tab)</span>
                    </a>
                  </h2>
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {trial.journal} · {trial.publicationYear}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{trial.fullTitle}</p>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {trial.mainResults}
                </p>
                <details className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  <summary className="cursor-pointer font-semibold">Study details</summary>
                  <dl className="space-y-2">
                    <div><dt className="font-semibold">Population</dt><dd>{trial.studyPopulation}</dd></div>
                    <div><dt className="font-semibold">Intervention and comparator</dt><dd>{trial.intervention} Compared with {trial.comparator}</dd></div>
                    <div><dt className="font-semibold">Primary outcome</dt><dd>{trial.primaryOutcome}</dd></div>
                    <div><dt className="font-semibold">Limitations</dt><dd>{trial.importantLimitations}</dd></div>
                  </dl>
                </details>
                {trial.clinicalImplications && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
                    <strong className="text-[#0B1F3A] dark:text-white">Practice impact: </strong>
                    {trial.clinicalImplications}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {/* AVAILABLE CLINICAL CALCULATORS */}
      {activeTab === 'calculators' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'trial-stats', label: 'Trial Statistics (ARR / RRR / NNT)' },
                { id: 'echo-valve', label: 'Echo Valve & Doppler Calculators' },
                { id: 'coronary-physiology', label: 'Coronary Physiology (FFR / CFR / IMR)' },
                { id: 'haemodynamics-co', label: 'Cardiac Output & Resistance (Fick / PVR)' },
                { id: 'haemodynamics-ph', label: 'Pulmonary Hypertension Classification' },
              ] as const
            ).map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => setCalculatorGroup(calc.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
                  calculatorGroup === calc.id
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {calc.label}
              </button>
            ))}
          </div>

          {calculatorGroup === 'trial-stats' && <TrialStatisticsLabView />}
          {calculatorGroup === 'echo-valve' && <EchoCalculationLaboratory />}
          {calculatorGroup === 'coronary-physiology' && <CoronaryPhysiologyLab />}
          {calculatorGroup === 'haemodynamics-co' && (
            <HaemodynamicCardiacOutputPhLab mode="co_resistance" />
          )}
          {calculatorGroup === 'haemodynamics-ph' && (
            <HaemodynamicCardiacOutputPhLab mode="ph_classification" />
          )}
        </div>
      )}
    </div>
  );
};
