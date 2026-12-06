import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Columns3,
  ExternalLink,
  FileText,
  Layers,
  RotateCcw,
  Scale,
  Search,
  Table2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { EVIDENCE_LAST_REVIEWED, GUIDELINE_COMPARISONS } from '../data/guidelines';
import {
  GUIDELINE_SOCIETIES,
  type ESENephTopic,
  type GuidelineComparison,
  type GuidelineComparisonCategory,
  type GuidelineSocietyName,
  type GuidelineSocietyPosition,
} from '../types/nephrology';

export type ComparisonFocusKey =
  | 'priority'
  | 'ckd'
  | 'glomerular'
  | 'transplantation'
  | 'dialysis-electrolytes'
  | 'all';

const COMPARISON_FOCUS_STORAGE_KEY = 'nephro_comparison_focus';

const FOCUS_TABS: {
  key: ComparisonFocusKey;
  label: string;
  categories: GuidelineComparisonCategory[] | null;
}[] = [
  {
    key: 'priority',
    label: 'Priority Focus (CKD · GN · Transplant)',
    categories: [
      'CKD management',
      'Glomerular diseases',
      'Transplantation',
      'Anaemia in CKD',
      'CKD-MBD',
      'Hypertension',
    ],
  },
  {
    key: 'ckd',
    label: 'CKD',
    categories: ['CKD management', 'Anaemia in CKD', 'CKD-MBD', 'Hypertension'],
  },
  {
    key: 'glomerular',
    label: 'Glomerular Disease',
    categories: ['Glomerular diseases'],
  },
  {
    key: 'transplantation',
    label: 'Transplantation',
    categories: ['Transplantation'],
  },
  {
    key: 'dialysis-electrolytes',
    label: 'PD (ISPD) · HD · Electrolytes',
    categories: ['Peritoneal dialysis', 'Haemodialysis', 'Electrolyte disorders'],
  },
  {
    key: 'all',
    label: 'All Domains',
    categories: null,
  },
];

const SOCIETY_PRESETS: {
  label: string;
  societies: GuidelineSocietyName[];
}[] = [
  {
    label: 'All 5 Societies',
    societies: ['KDIGO', 'ERA / ERBP', 'UKKA', 'KDOQI', 'ISPD'],
  },
  {
    label: 'KDIGO vs ERA / UKKA',
    societies: ['KDIGO', 'ERA / ERBP', 'UKKA'],
  },
  {
    label: 'KDIGO vs KDOQI',
    societies: ['KDIGO', 'KDOQI'],
  },
  {
    label: 'KDIGO · UKKA · ISPD',
    societies: ['KDIGO', 'UKKA', 'ISPD'],
  },
];

function mapCategoryToESENephTopic(category?: GuidelineComparisonCategory): ESENephTopic {
  switch (category) {
    case 'CKD management':
      return 'Chronic kidney disease';
    case 'Glomerular diseases':
      return 'Glomerular diseases';
    case 'Transplantation':
      return 'Kidney transplantation';
    case 'Anaemia in CKD':
      return 'Renal anaemia';
    case 'CKD-MBD':
      return 'CKD-MBD';
    case 'Haemodialysis':
      return 'Haemodialysis';
    case 'Peritoneal dialysis':
      return 'Peritoneal dialysis';
    case 'Hypertension':
      return 'Hypertension';
    case 'Electrolyte disorders':
      return 'Electrolyte disorders';
    default:
      return 'Chronic kidney disease';
  }
}

function getSocietyPosition(
  item: GuidelineComparison,
  society: GuidelineSocietyName
): GuidelineSocietyPosition | undefined {
  return (item.societyPositions || []).find((p) => p.organization === society);
}

function getScopeDeferralNote(
  item: GuidelineComparison,
  society: GuidelineSocietyName
): string {
  if (society === 'ISPD') {
    return 'Outside standalone ISPD scope; ISPD focuses on peritoneal dialysis prescribing, peritonitis, catheter care, and CKD/transplant-to-PD transitions.';
  }
  if (society === 'KDIGO' && item.category === 'Peritoneal dialysis') {
    return 'KDIGO defers peritoneal dialysis prescribing and peritonitis protocols to ISPD as the global specialist authority.';
  }
  if (society === 'KDIGO' && item.category === 'Haemodialysis') {
    return 'KDIGO does not publish a standalone HD vascular access or online HDF guideline; ERA/UKKA and KDOQI lead this domain.';
  }
  return `No separate ${society} consensus statement indexed for this specific clinical question; aligns with primary international guidance.`;
}

function getColumnGridClass(colCount: number): string {
  if (colCount <= 1) return 'grid-cols-1';
  if (colCount === 2) return 'grid-cols-1 md:grid-cols-2';
  if (colCount === 3) return 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';
  if (colCount === 4) return 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4';
  return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5';
}

export function GuidelineComparisonCentreView() {
  const { setActiveModule, createCustomFlashcard, launchQBankWithFilter } = useStudy();

  const [activeFocus, setActiveFocus] = useState<ComparisonFocusKey>(() => {
    try {
      const saved = sessionStorage.getItem(COMPARISON_FOCUS_STORAGE_KEY) as ComparisonFocusKey | null;
      if (saved && FOCUS_TABS.some((t) => t.key === saved)) {
        sessionStorage.removeItem(COMPARISON_FOCUS_STORAGE_KEY);
        return saved;
      }
    } catch {
      // Ignore storage read failures in restricted contexts
    }
    return 'priority';
  });

  const [selectedSocieties, setSelectedSocieties] = useState<GuidelineSocietyName[]>([
    ...GUIDELINE_SOCIETIES,
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'columns' | 'matrix'>('columns');
  const [showUnlistedSocieties, setShowUnlistedSocieties] = useState(false);
  const [expandedMatrixId, setExpandedMatrixId] = useState<string | null>(null);
  const [flashcardStatusById, setFlashcardStatusById] = useState<
    Record<string, 'saving' | 'saved' | 'duplicate'>
  >({});

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(COMPARISON_FOCUS_STORAGE_KEY) as ComparisonFocusKey | null;
      if (saved && FOCUS_TABS.some((t) => t.key === saved)) {
        setActiveFocus(saved);
        sessionStorage.removeItem(COMPARISON_FOCUS_STORAGE_KEY);
      }
    } catch {
      // Ignore storage read failures
    }
  }, []);

  const toggleSociety = (society: GuidelineSocietyName) => {
    setSelectedSocieties((prev) => {
      if (prev.includes(society)) {
        if (prev.length <= 1) return prev;
        return prev.filter((s) => s !== society);
      }
      return GUIDELINE_SOCIETIES.filter((s) => prev.includes(s) || s === society);
    });
  };

  const applyPreset = (societies: GuidelineSocietyName[]) => {
    setSelectedSocieties(societies);
  };

  const resetFilters = () => {
    setActiveFocus('priority');
    setSelectedSocieties([...GUIDELINE_SOCIETIES]);
    setSearchQuery('');
    setShowUnlistedSocieties(false);
  };

  const focusCounts = useMemo(() => {
    const map: Record<ComparisonFocusKey, number> = {
      priority: 0,
      ckd: 0,
      glomerular: 0,
      transplantation: 0,
      'dialysis-electrolytes': 0,
      all: GUIDELINE_COMPARISONS.length,
    };
    for (const tab of FOCUS_TABS) {
      if (!tab.categories) continue;
      map[tab.key] = GUIDELINE_COMPARISONS.filter(
        (c) => c.category && tab.categories!.includes(c.category)
      ).length;
    }
    return map;
  }, []);

  const filteredComparisons = useMemo(() => {
    const activeTab = FOCUS_TABS.find((t) => t.key === activeFocus);
    const q = searchQuery.trim().toLowerCase();

    return GUIDELINE_COMPARISONS.filter((item) => {
      if (activeTab?.categories && (!item.category || !activeTab.categories.includes(item.category))) {
        return false;
      }

      const itemSocieties = (item.societyPositions || []).map((p) => p.organization);
      const hasMatchingSociety =
        showUnlistedSocieties || selectedSocieties.some((s) => itemSocieties.includes(s));
      if (!hasMatchingSociety) return false;

      if (!q) return true;

      const haystack = [
        item.topic,
        item.category || '',
        item.clinicalDimension,
        item.clinicalQuestion || '',
        item.importantDifferences || '',
        item.clinicalImplications || '',
        item.clinicalTakeaway,
        ...(item.societyPositions || []).map(
          (p) =>
            `${p.organization} ${p.recommendation} ${p.sourceTitle} ${p.publicationYear} ${
              p.evidenceStrength
            } ${p.doiOrPmid || ''}`
        ),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [activeFocus, searchQuery, selectedSocieties, showUnlistedSocieties]);

  const handleSaveFlashcard = async (item: GuidelineComparison) => {
    setFlashcardStatusById((prev) => ({ ...prev, [item.id]: 'saving' }));
    try {
      const topic = mapCategoryToESENephTopic(item.category);
      const summaryLines = (item.societyPositions || [])
        .filter((p) => selectedSocieties.includes(p.organization))
        .map((p) => `${p.organization} (${p.publicationYear}): ${p.recommendation}`)
        .join('\n\n');

      const result = await createCustomFlashcard({
        topic,
        subtopic: item.clinicalDimension,
        difficulty: 'Advanced',
        front: item.clinicalQuestion || `Compare international guidelines on: ${item.topic}`,
        conciseAnswer: item.clinicalTakeaway,
        detailedExplanation: [
          summaryLines,
          item.importantDifferences ? `Key Divergences: ${item.importantDifferences}` : '',
          item.clinicalImplications ? `Clinical Implications: ${item.clinicalImplications}` : '',
        ]
          .filter(Boolean)
          .join('\n\n'),
        guidelineAnchor: (item.societyPositions || [])
          .map((p) => `${p.organization} (${p.publicationYear})`)
          .join(' · '),
      });

      setFlashcardStatusById((prev) => ({
        ...prev,
        [item.id]: result.duplicate ? 'duplicate' : 'saved',
      }));
    } catch {
      setFlashcardStatusById((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-teal-700">
            Multi-Society Clinical Evidence Comparison · Reviewed {EVIDENCE_LAST_REVIEWED}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] font-display">
            Guideline Comparison Centre
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            Side-by-side synthesis of KDIGO, ERA / ERBP, UKKA, KDOQI, and ISPD recommendations
            across Chronic Kidney Disease, Glomerular Disease, Transplantation, and Dialysis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveModule('dashboard')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Dashboard
          </button>
          <button
            type="button"
            onClick={() => setActiveModule('guidelines')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-teal-300" />
            Open Full Guideline Library
          </button>
        </div>
      </div>

      {/* Summary Metric Strip (Single-elevation, hairline dividers, tabular-nums) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-xl bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        <div className="p-4">
          <p className="text-xs text-slate-500">Indexed Comparisons</p>
          <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {GUIDELINE_COMPARISONS.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {filteredComparisons.length} matching current filter
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">CKD &amp; Metabolic Coverage</p>
          <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {focusCounts.ckd}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            SGLT2i · KFRE · DKD · BP · Anaemia · MBD
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Glomerular &amp; Transplant</p>
          <p className="text-xl font-bold font-mono tabular-nums text-teal-700 mt-1">
            {focusCounts.glomerular + focusCounts.transplantation}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {focusCounts.glomerular} Glomerular · {focusCounts.transplantation} Transplantation
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">Active Societies Selected</p>
          <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {selectedSocieties.length} / {GUIDELINE_SOCIETIES.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-0.5 truncate">
            {selectedSocieties.join(' · ')}
          </p>
        </div>
      </div>

      {/* Controls Bar: Focus Tabs + Society Comparison Selector + Search & View Mode */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
        {/* Row 1: Priority Clinical Focus Tabs */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#0B1F3A]">Clinical Focus Domain</span>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              Showing {filteredComparisons.length} of {GUIDELINE_COMPARISONS.length} topics
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {FOCUS_TABS.map((tab) => {
              const active = activeFocus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFocus(tab.key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}{' '}
                  <span
                    className={`font-mono tabular-nums ml-1 ${
                      active ? 'text-teal-300' : 'text-slate-400'
                    }`}
                  >
                    ({focusCounts[tab.key]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Multi-Society Side-by-Side Toggles & Presets */}
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#0B1F3A]">
              Societies Compared Side-by-Side (toggle 1–5)
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {SOCIETY_PRESETS.map((preset) => {
                const isExact =
                  preset.societies.length === selectedSocieties.length &&
                  preset.societies.every((s) => selectedSocieties.includes(s));
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyPreset(preset.societies)}
                    className={`text-[11px] font-medium transition-colors whitespace-nowrap ${
                      isExact
                        ? 'text-teal-700 underline underline-offset-4'
                        : 'text-slate-500 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GUIDELINE_SOCIETIES.map((society) => {
              const selected = selectedSocieties.includes(society);
              return (
                <button
                  key={society}
                  type="button"
                  onClick={() => toggleSociety(society)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-teal-50 text-teal-800 border-teal-600'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 ${selected ? 'opacity-100 text-teal-700' : 'opacity-20'}`}
                  />
                  {society}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Search, View Mode & Alignment Option */}
        <div className="pt-4 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search drug, threshold, trial, society, or PMID (e.g. SGLT2, Nefecon, BKV, PIVOTAL)..."
              className="w-full pl-9 pr-3 py-2 text-xs text-[#0B1F3A] bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-teal-600"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showUnlistedSocieties}
                onChange={(e) => setShowUnlistedSocieties(e.target.checked)}
                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
              />
              Align N/A society columns
            </label>

            <div className="inline-flex items-center border border-slate-200 rounded-lg p-0.5 bg-slate-50">
              <button
                type="button"
                onClick={() => setViewMode('columns')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  viewMode === 'columns'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-500 hover:text-[#0B1F3A]'
                }`}
              >
                <Columns3 className="w-3.5 h-3.5" />
                Side-by-Side
              </button>
              <button
                type="button"
                onClick={() => setViewMode('matrix')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  viewMode === 'matrix'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-500 hover:text-[#0B1F3A]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                Matrix Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Empty State */}
      {filteredComparisons.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <Scale className="w-8 h-8 text-slate-300 mx-auto" />
          <h2 className="text-base font-semibold text-[#0B1F3A]">
            No matching guideline comparisons
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            No topics matched your current domain, society selection, and search query. Note that
            some societies only issue standalone guidance in specific domains (for example, ISPD
            focuses on peritoneal dialysis and CKD/transplant-to-PD transitions).
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All Filters
          </button>
        </section>
      ) : viewMode === 'matrix' ? (
        /* High-Density Side-by-Side Matrix Table View */
        <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-3 px-4 text-xs font-semibold text-[#0B1F3A] min-w-[230px] align-top">
                    Clinical Domain &amp; Question
                  </th>
                  {selectedSocieties.map((society) => (
                    <th
                      key={society}
                      className="py-3 px-4 text-xs font-semibold text-[#0B1F3A] min-w-[220px] align-top border-l border-slate-200"
                    >
                      {society}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredComparisons.map((item) => {
                  const isExpanded = expandedMatrixId === item.id;
                  const mappedTopic = mapCategoryToESENephTopic(item.category);
                  return (
                    <React.Fragment key={item.id}>
                      <tr className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 px-4 align-top">
                          <p className="text-[11px] font-medium text-teal-700">
                            {item.category} · {item.clinicalDimension}
                          </p>
                          <p className="text-xs font-semibold text-[#0B1F3A] mt-1 leading-snug">
                            {item.topic}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px]">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedMatrixId(isExpanded ? null : item.id)
                              }
                              className="font-semibold text-teal-700 hover:underline"
                            >
                              {isExpanded ? 'Hide synthesis' : 'Key divergences & takeaway'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                launchQBankWithFilter({ topic: mappedTopic, status: 'all' })
                              }
                              className="font-medium text-slate-600 hover:text-[#0B1F3A] hover:underline"
                            >
                              Practice QBank
                            </button>
                          </div>
                        </td>

                        {selectedSocieties.map((society) => {
                          const pos = getSocietyPosition(item, society);
                          return (
                            <td
                              key={society}
                              className="py-4 px-4 align-top border-l border-slate-200"
                            >
                              {pos ? (
                                <div className="space-y-1.5">
                                  <p className="text-[11px] font-mono tabular-nums text-slate-500">
                                    {pos.publicationYear} · {pos.evidenceStrength}
                                  </p>
                                  <p className="text-xs text-slate-700 leading-relaxed">
                                    {pos.recommendation}
                                  </p>
                                  <a
                                    href={pos.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700 hover:underline"
                                  >
                                    {pos.doiOrPmid || pos.sourceTitle}
                                    <ExternalLink className="w-3 h-3 shrink-0" />
                                  </a>
                                </div>
                              ) : (
                                <p className="text-[11px] text-slate-400 italic leading-relaxed">
                                  {getScopeDeferralNote(item, society)}
                                </p>
                              )}
                            </td>
                          );
                        })}
                      </tr>

                      {isExpanded && (
                        <tr className="bg-slate-50/80">
                          <td colSpan={selectedSocieties.length + 1} className="p-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0B1F3A]">
                                  Key Divergences
                                </p>
                                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                                  {item.importantDifferences}
                                </p>
                              </div>
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0B1F3A]">
                                  Clinical Implications
                                </p>
                                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                                  {item.clinicalImplications}
                                </p>
                              </div>
                              <div>
                                <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-800">
                                  ESENeph Exam Takeaway
                                </p>
                                <p className="text-xs text-[#0B1F3A] font-medium mt-1 leading-relaxed">
                                  {item.clinicalTakeaway}
                                </p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        /* Side-by-Side Columns Comparison View */
        <div className="space-y-6">
          {filteredComparisons.map((item) => {
            const visibleSocieties = showUnlistedSocieties
              ? selectedSocieties
              : selectedSocieties.filter((s) => Boolean(getSocietyPosition(item, s)));

            const mappedTopic = mapCategoryToESENephTopic(item.category);
            const cardState = flashcardStatusById[item.id];

            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                {/* Topic Header */}
                <div className="p-5 sm:p-6 border-b border-slate-200 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-teal-700">
                      {item.category || 'Clinical Nephrology'} · {item.clinicalDimension}
                    </span>
                    <span className="font-mono tabular-nums">
                      {visibleSocieties.length}{' '}
                      {visibleSocieties.length === 1 ? 'society' : 'societies'} compared
                    </span>
                  </div>
                  <h2 className="text-lg font-bold tracking-tight text-[#0B1F3A] font-display">
                    {item.topic}
                  </h2>
                  {item.clinicalQuestion && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-[#0B1F3A]">Clinical question: </span>
                      {item.clinicalQuestion}
                    </p>
                  )}
                </div>

                {/* Aligned Side-by-Side Society Columns */}
                <div
                  className={`grid ${getColumnGridClass(
                    visibleSocieties.length
                  )} divide-y md:divide-y-0 md:divide-x divide-slate-200`}
                >
                  {visibleSocieties.map((society) => {
                    const pos = getSocietyPosition(item, society);
                    return (
                      <div key={society} className="p-5 flex flex-col justify-between gap-3">
                        <div className="space-y-2.5">
                          <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-slate-100">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A]">
                              {society}
                            </h3>
                            {pos ? (
                              <span className="text-[11px] font-mono tabular-nums text-slate-500 whitespace-nowrap">
                                {pos.publicationYear}
                              </span>
                            ) : (
                              <span className="text-[11px] font-mono text-slate-400">N/A</span>
                            )}
                          </div>

                          {pos ? (
                            <>
                              <p className="text-[11px] font-medium text-teal-700 font-mono tabular-nums">
                                {pos.evidenceStrength}
                              </p>
                              <p className="text-xs text-slate-700 leading-relaxed">
                                {pos.recommendation}
                              </p>
                            </>
                          ) : (
                            <p className="text-xs text-slate-400 italic leading-relaxed">
                              {getScopeDeferralNote(item, society)}
                            </p>
                          )}
                        </div>

                        {pos && (
                          <div className="pt-2.5 border-t border-slate-100 text-[11px] space-y-0.5">
                            <p className="text-slate-600 font-medium line-clamp-2">
                              {pos.sourceTitle}
                            </p>
                            <a
                              href={pos.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-teal-700 hover:underline"
                            >
                              {pos.doiOrPmid || 'Official guideline source'}
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Clinical Synthesis Band */}
                <div className="bg-slate-50/70 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                  <div className="p-4 sm:p-5 space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Key Guideline Divergences
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {item.importantDifferences}
                    </p>
                  </div>
                  <div className="p-4 sm:p-5 space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                      Bedside Clinical Implications
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {item.clinicalImplications}
                    </p>
                  </div>
                  <div className="p-4 sm:p-5 space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-teal-700">
                      ESENeph Examination Takeaway
                    </p>
                    <p className="text-xs font-medium text-[#0B1F3A] leading-relaxed">
                      {item.clinicalTakeaway}
                    </p>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      disabled={cardState === 'saving'}
                      onClick={() => handleSaveFlashcard(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-60 transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5 text-teal-700" />
                      {cardState === 'saving'
                        ? 'Saving...'
                        : cardState === 'saved'
                        ? 'Saved to Revision Centre'
                        : cardState === 'duplicate'
                        ? 'Already in Revision Deck'
                        : 'Save Comparison Flashcard'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        launchQBankWithFilter({ topic: mappedTopic, status: 'all' })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Practice {mappedTopic} Questions
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveModule('guidelines')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors"
                  >
                    Browse source guidelines
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
