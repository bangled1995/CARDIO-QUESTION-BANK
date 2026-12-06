import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  GitBranch,
  Lock,
  RotateCcw,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  CLINICAL_ALGORITHM_DISCLAIMER,
  type ClinicalDecisionAlgorithm,
} from '../../types/evidenceMasterclass';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';

interface EvidenceAlgorithmsViewProps {
  algorithms: ClinicalDecisionAlgorithm[];
  totalInCatalog: number;
  publishedCount: number;
  isAdmin: boolean;
  adminPreviewEnabled: boolean;
  onToggleAdminPreview: () => void;
}

export const EvidenceAlgorithmsView: React.FC<EvidenceAlgorithmsViewProps> = ({
  algorithms,
  totalInCatalog,
  publishedCount,
  isAdmin,
  adminPreviewEnabled,
  onToggleAdminPreview,
}) => {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(algorithms[0]?.id || '');
  const [currentNodeId, setCurrentNodeId] = useState<string>(algorithms[0]?.entryNodeId || '');
  const [trail, setTrail] = useState<Array<{ nodeId: string; title: string; chosenLabel?: string }>>(
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return algorithms;
    return algorithms.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q)
    );
  }, [algorithms, search]);

  const activeAlgorithm = useMemo(() => {
    return (
      algorithms.find((a) => a.id === selectedId) ||
      filtered[0] ||
      algorithms[0] ||
      null
    );
  }, [algorithms, filtered, selectedId]);

  const activeNode = useMemo(() => {
    if (!activeAlgorithm) return null;
    return (
      activeAlgorithm.nodes.find((n) => n.nodeId === currentNodeId) ||
      activeAlgorithm.nodes.find((n) => n.nodeId === activeAlgorithm.entryNodeId) ||
      activeAlgorithm.nodes[0] ||
      null
    );
  }, [activeAlgorithm, currentNodeId]);

  const selectAlgorithm = (alg: ClinicalDecisionAlgorithm) => {
    setSelectedId(alg.id);
    setCurrentNodeId(alg.entryNodeId);
    setTrail([]);
  };

  const handleChooseBranch = (choiceLabel: string, nextNodeId: string | null) => {
    if (!activeAlgorithm || !activeNode) return;
    const nextTrail = [
      ...trail,
      { nodeId: activeNode.nodeId, title: activeNode.title, chosenLabel: choiceLabel },
    ];
    setTrail(nextTrail);
    if (nextNodeId) {
      setCurrentNodeId(nextNodeId);
    }
    try {
      const historyRaw = window.localStorage.getItem(
        CARDIOLOGY_STORAGE_KEYS.evidenceAlgorithmHistory
      );
      const history = historyRaw ? (JSON.parse(historyRaw) as Array<Record<string, unknown>>) : [];
      history.unshift({
        algorithmId: activeAlgorithm.id,
        nodeId: activeNode.nodeId,
        choiceLabel,
        atIso: new Date().toISOString(),
      });
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.evidenceAlgorithmHistory,
        JSON.stringify(history.slice(0, 40))
      );
    } catch {
      // ignore storage errors
    }
  };

  const resetAlgorithm = () => {
    if (!activeAlgorithm) return;
    setCurrentNodeId(activeAlgorithm.entryNodeId);
    setTrail([]);
  };

  if (algorithms.length === 0) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Clinical Decision Algorithms Awaiting Specialist Sign-Off
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {totalInCatalog} structured educational algorithms are authored in the specialist review
              catalog ({publishedCount} currently published for general learner release). Algorithms
              remain gated until independent cardiology specialist verification is complete.
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={onToggleAdminPreview}
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <GitBranch className="h-3.5 w-3.5" />
                {adminPreviewEnabled
                  ? 'Exit Administrator Preview'
                  : 'Open Administrator Draft Preview (All 25 Algorithms)'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Mandatory Non-CDSS Educational Disclaimer Banner */}
      <div className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 dark:border-rose-900/60 dark:bg-rose-950/30">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-rose-900 dark:text-rose-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400" />
          <span>
            <strong>Mandatory Governance Notice:</strong> {CLINICAL_ALGORITHM_DISCLAIMER}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left index of 25 algorithms */}
        <div className="space-y-3 lg:col-span-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter 25 clinical pathways..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="max-h-[620px] space-y-1.5 overflow-y-auto pr-1">
            {filtered.map((alg) => {
              const selected = activeAlgorithm?.id === alg.id;
              return (
                <button
                  key={alg.id}
                  type="button"
                  onClick={() => selectAlgorithm(alg)}
                  className={`w-full rounded-lg border px-3 py-2.5 text-left transition ${
                    selected
                      ? 'border-sky-500 bg-sky-50/80 dark:border-sky-500 dark:bg-sky-950/40'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      ALG-{String(alg.number).padStart(2, '0')}
                    </span>
                    <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                      {alg.workflowStatus}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {alg.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {alg.category} · {alg.nodes.length} steps
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right interactive branching walker */}
        <div className="lg:col-span-8">
          {activeAlgorithm && activeNode && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
                      Algorithm {activeAlgorithm.number} of {totalInCatalog}
                    </span>
                    <span>·</span>
                    <span>{activeAlgorithm.category}</span>
                  </div>
                  <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                    {activeAlgorithm.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {activeAlgorithm.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAlgorithm}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart Pathway
                </button>
              </div>

              {/* Breadcrumb Trail */}
              {trail.length > 0 && (
                <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Decision Path Taken
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {trail.map((t, idx) => (
                      <React.Fragment key={`${t.nodeId}-${idx}`}>
                        <span className="font-medium">{t.title}</span>
                        <ArrowRight className="h-3 w-3 text-slate-400" />
                        <span className="text-sky-700 dark:text-sky-400">{t.chosenLabel}</span>
                        <ArrowRight className="h-3 w-3 text-slate-400" />
                      </React.Fragment>
                    ))}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {activeNode.title}
                    </span>
                  </div>
                </div>
              )}

              {/* Active Step Card */}
              <div className="mt-5 rounded-xl border border-sky-200 bg-sky-50/40 p-4 dark:border-sky-900/50 dark:bg-sky-950/20">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                    Step {activeNode.stepNumber} · {activeNode.nodeType}
                  </span>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    Source: {activeNode.recommendationSourceLabel} ({activeNode.guidelineFramework})
                  </span>
                </div>
                <h4 className="mt-1.5 text-base font-bold text-slate-900 dark:text-slate-100">
                  {activeNode.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {activeNode.summary}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Required Clinical Inputs
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {activeNode.requiredClinicalInputs.map((inp) => (
                        <li key={inp} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{inp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Relevant Exclusions & Caveats
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {activeNode.relevantExclusions.map((ex) => (
                        <li key={ex} className="flex items-start gap-1.5">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-slate-600 dark:text-slate-400 md:grid-cols-2">
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">Population:</strong>{' '}
                    {activeNode.applicablePopulation}
                  </p>
                  <p>
                    <strong className="text-slate-800 dark:text-slate-200">Escalation:</strong>{' '}
                    {activeNode.escalationRequirements}
                  </p>
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-800 dark:text-slate-200">Limitations:</strong>{' '}
                  {activeNode.clinicalLimitations}
                </p>
              </div>

              {/* Branching Choices */}
              <div className="mt-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {activeNode.choices.length > 0
                    ? 'Select Clinical Branch to Proceed'
                    : 'Terminal Step Reached — Review Escalation & Restart if Needed'}
                </p>
                {activeNode.choices.map((ch) => (
                  <button
                    key={ch.label}
                    type="button"
                    onClick={() => handleChooseBranch(ch.label, ch.nextNodeId)}
                    className="flex w-full items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3 text-left transition hover:border-sky-500 hover:bg-sky-50/40 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-500"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {ch.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {ch.rationale}
                      </p>
                    </div>
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  </button>
                ))}
              </div>

              {/* Key Examination Pitfalls */}
              {activeAlgorithm.keyPitfalls.length > 0 && (
                <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    High-Yield Clinical & Examination Pitfalls
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700 dark:text-slate-300">
                    {activeAlgorithm.keyPitfalls.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
