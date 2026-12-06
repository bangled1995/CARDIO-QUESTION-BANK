import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  Eye,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import { CARDIOLOGY_FIRESTORE_DATABASE_ID } from '../../lib/cardiologyIsolation';
import type { UnifiedSeedingCollectionRow } from '../../types/productionReadiness';
import {
  ALL_UNIFIED_SEED_MODULE_IDS,
  executeUnifiedFirestoreSeeding,
  mergeSeedingCatalogWithLiveMetrics,
  type UnifiedSeedAuditReport,
  type UnifiedSeedModuleSummary,
  type UnifiedSeedRunController,
} from '../../utils/unifiedSeedingFirestore';

interface Props {
  initialRows?: UnifiedSeedingCollectionRow[];
}

const CATALOG_TO_ENGINE_MODULE: Record<string, string> = {
  guidelines_and_trials: 'guidelines',
  ecg: 'ecg_cases',
  echo: 'echo_cases',
  angio: 'angio_cases',
  cmr: 'cmr_cases',
  ct: 'ct_cases',
  haemodynamics: 'haemodynamics_cases',
  integrated_cases: 'integrated_cases',
  evidence_recommendations: 'evidence_recommendations',
  evidence_algorithms: 'evidence_algorithms',
  evidence_flashcards: 'evidence_flashcards',
  evidence_questions: 'evidence_questions',
};

export const UnifiedSeedingControlCentre: React.FC<Props> = ({ initialRows }) => {
  const [rows, setRows] = useState<UnifiedSeedingCollectionRow[]>(initialRows || []);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(!initialRows);
  const [runningMode, setRunningMode] = useState<'idle' | 'dry_run' | 'seed'>('idle');
  const [paused, setPaused] = useState(false);
  const [confirmSeedOpen, setConfirmSeedOpen] = useState(false);
  const [lastReport, setLastReport] = useState<UnifiedSeedAuditReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const controllerRef = useRef<UnifiedSeedRunController>({ paused: false, cancelled: false });

  const loadCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    setErrorMsg(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Sign in as an authorised administrator to inspect seeding status.');
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/readiness/seeding-catalog', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to load unified seeding catalog.');
      const data = (await res.json()) as { modules: UnifiedSeedingCollectionRow[] };
      setRows(data.modules);
      setSelectedIds(data.modules.map((m) => m.moduleId));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load seeding catalog.');
    } finally {
      setLoadingCatalog(false);
    }
  }, []);

  useEffect(() => {
    if (!initialRows || initialRows.length === 0) {
      void loadCatalog();
    } else {
      setRows(initialRows);
      setSelectedIds(initialRows.map((m) => m.moduleId));
    }
  }, [initialRows, loadCatalog]);

  const toggleSelect = (moduleId: string) => {
    setSelectedIds((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const resolveEngineIds = (catalogIds: string[]): string[] => {
    const out = new Set<string>();
    for (const id of catalogIds) {
      const mapped = CATALOG_TO_ENGINE_MODULE[id];
      if (mapped) out.add(mapped);
      if (id === 'guidelines_and_trials') out.add('trials');
      if (id === 'ecg') out.add('ecg_questions');
    }
    return out.size > 0 ? Array.from(out) : [...ALL_UNIFIED_SEED_MODULE_IDS];
  };

  const runOperation = async (mode: 'dry_run' | 'seed', targetCatalogIds: string[]) => {
    const user = auth.currentUser;
    if (!user || !user.email) {
      setErrorMsg('Authorised administrator sign-in is required for live Firestore readback/seeding.');
      return;
    }
    if (targetCatalogIds.length === 0) {
      setErrorMsg('Select at least one Cardiology module.');
      return;
    }
    setConfirmSeedOpen(false);
    setErrorMsg(null);
    setRunningMode(mode);
    setPaused(false);
    controllerRef.current = { paused: false, cancelled: false };

    try {
      const idToken = await user.getIdToken();
      const liveByModule = new Map<string, UnifiedSeedModuleSummary>();
      const report = await executeUnifiedFirestoreSeeding({
        moduleIds: resolveEngineIds(targetCatalogIds),
        mode,
        adminUid: user.uid,
        adminEmail: user.email,
        idToken,
        controller: controllerRef.current,
        onModuleProgress: (summary) => {
          liveByModule.set(summary.moduleId, summary);
          setRows((prev) =>
            mergeSeedingCatalogWithLiveMetrics(prev, Array.from(liveByModule.values()))
          );
        },
      });
      setLastReport(report);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unified seeding operation failed.');
    } finally {
      setRunningMode('idle');
      setPaused(false);
    }
  };

  const handleTogglePause = () => {
    const next = !paused;
    controllerRef.current.paused = next;
    setPaused(next);
  };

  const handleRetryFailed = () => {
    const failedIds = rows
      .filter((r) => r.seedingStatus === 'error' || r.failedIds.length > 0)
      .map((r) => r.moduleId);
    if (failedIds.length > 0) {
      void runOperation('seed', failedIds);
    }
  };

  const handleExportReport = () => {
    if (!lastReport) return;
    const blob = new Blob([JSON.stringify(lastReport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cardiology-seeding-report-${lastReport.runId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalSource = rows.reduce((s, r) => s + r.expectedSourceCount, 0);
  const totalVerified = rows.reduce((s, r) => s + (r.existingFirestoreCount ?? 0) + r.verifiedWrites, 0);
  const failedModulesCount = rows.filter(
    (r) => r.seedingStatus === 'error' || r.failedIds.length > 0
  ).length;

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              <Database className="h-4 w-4" />
              <span>Unified Client-Authenticated Firestore Seeding &amp; Readback Centre</span>
            </div>
            <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B1F3A] dark:text-white">
              14-Module Isolated Cardiology Seeding Control
            </h2>
            <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Executes idempotent bounded writes (max 20 docs/batch) strictly against dedicated database{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] dark:bg-slate-800">
                {CARDIOLOGY_FIRESTORE_DATABASE_ID}
              </code>
              . Existing specialist-edited, reviewed, or published documents are never overwritten; all seeded
              records remain strictly unpublished Drafts until individually approved.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={runningMode !== 'idle' || loadingCatalog}
              onClick={() => void runOperation('dry_run', selectedIds)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {runningMode === 'dry_run' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              <span>Dry-Run Server Readback</span>
            </button>

            <button
              type="button"
              disabled={runningMode !== 'idle' || loadingCatalog || selectedIds.length === 0}
              onClick={() => setConfirmSeedOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700 dark:hover:bg-rose-600 cursor-pointer"
            >
              {runningMode === 'seed' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              <span>Seed Selected ({selectedIds.length})</span>
            </button>

            {runningMode === 'seed' && (
              <button
                type="button"
                onClick={handleTogglePause}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200 cursor-pointer"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{paused ? 'Resume' : 'Pause'}</span>
              </button>
            )}

            {failedModulesCount > 0 && runningMode === 'idle' && (
              <button
                type="button"
                onClick={handleRetryFailed}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200 cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Failed ({failedModulesCount})</span>
              </button>
            )}

            {lastReport && (
              <button
                type="button"
                onClick={handleExportReport}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export Seeding Report</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Source Modules</div>
            <div className="mt-0.5 text-lg font-bold text-[#0B1F3A] dark:text-white">{rows.length}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Authoritative Source Items</div>
            <div className="mt-0.5 text-lg font-bold text-[#0B1F3A] dark:text-white">{totalSource}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Server-Verified Docs</div>
            <div className="mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">{totalVerified}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Conflict Protection</div>
            <div className="mt-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Preserve Existing &amp; Reviewed
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </section>

      {confirmSeedOpen && (
        <div className="rounded-xl border-2 border-[#9F1239] bg-rose-50/70 p-5 dark:border-rose-700 dark:bg-rose-950/40">
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            Confirm Authenticated Firestore Seeding ({selectedIds.length} Modules)
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            This writes only <strong>missing</strong> documents as unpublished Drafts into{' '}
            <code>{CARDIOLOGY_FIRESTORE_DATABASE_ID}</code> in bounded batches of 20. Existing,
            specialist-edited, or published Firestore documents will never be overwritten, and an
            authoritative <code>getDocsFromServer</code> readback check runs on every module.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void runOperation('seed', selectedIds)}
              className="rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-rose-800 cursor-pointer"
            >
              Confirm &amp; Execute Seed + Readback
            </button>
            <button
              type="button"
              onClick={() => setConfirmSeedOpen(false)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <span className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
            Collection-by-Collection Seeding &amp; Readback Matrix
          </span>
          <div className="flex gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSelectedIds(rows.map((r) => r.moduleId))}
              className="font-medium text-[#0B1F3A] underline dark:text-rose-300 cursor-pointer"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="font-medium text-slate-500 underline dark:text-slate-400 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
              <tr>
                <th className="px-3 py-2.5">Select</th>
                <th className="px-3 py-2.5">Module / Collection</th>
                <th className="px-2.5 py-2.5 text-right">Expected</th>
                <th className="px-2.5 py-2.5 text-right">Existing</th>
                <th className="px-2.5 py-2.5 text-right">Matching</th>
                <th className="px-2.5 py-2.5 text-right">Missing</th>
                <th className="px-2.5 py-2.5 text-right">Conflicts</th>
                <th className="px-2.5 py-2.5 text-right">Reviewed</th>
                <th className="px-2.5 py-2.5 text-right">Written</th>
                <th className="px-2.5 py-2.5 text-right">Failed</th>
                <th className="px-3 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {rows.map((row) => (
                <tr key={row.moduleId} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                  <td className="px-3 py-2.5">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(row.moduleId)}
                      onChange={() => toggleSelect(row.moduleId)}
                      aria-label={`Select ${row.moduleLabel}`}
                      className="h-3.5 w-3.5 accent-[#0B1F3A]"
                    />
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">{row.moduleLabel}</div>
                    <div className="font-mono text-[10px] text-slate-500">{row.collectionName}</div>
                  </td>
                  <td className="px-2.5 py-2.5 text-right font-mono">{row.expectedSourceCount}</td>
                  <td className="px-2.5 py-2.5 text-right font-mono">{row.existingFirestoreCount ?? '—'}</td>
                  <td className="px-2.5 py-2.5 text-right font-mono">{row.matchingDocumentCount ?? '—'}</td>
                  <td className="px-2.5 py-2.5 text-right font-mono text-amber-700 dark:text-amber-400">
                    {row.missingDocumentCount ?? '—'}
                  </td>
                  <td className="px-2.5 py-2.5 text-right font-mono text-rose-700 dark:text-rose-400">
                    {row.conflictCount ?? '—'}
                  </td>
                  <td className="px-2.5 py-2.5 text-right font-mono text-emerald-700 dark:text-emerald-400">
                    {row.reviewedDocumentCount ?? '—'}
                  </td>
                  <td className="px-2.5 py-2.5 text-right font-mono font-semibold">{row.verifiedWrites}</td>
                  <td className="px-2.5 py-2.5 text-right font-mono text-rose-600">{row.failedIds.length}</td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-700 dark:border-slate-700 dark:text-slate-300">
                      {row.seedingStatus === 'verified_readback_complete' && (
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                      )}
                      {row.seedingStatus.replace(/_/g, ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
