import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileCheck2,
  Layers,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_TOPICS,
  type CardiologyContentWorkflowStatus,
  type CardiologyQualityReport,
  type CardiologyQuestion,
} from '../types/cardiology';

interface CategoryProgressRow {
  number: number;
  category: string;
  targetQuestions: number;
  authoredQuestions: number;
  completeDrafts: number;
  incompleteTemplates: number;
  publishedQuestions: number;
  remainingQuestions: number;
  completionPct: number;
}

interface GeneralManifestPayload {
  manifestVersion: string;
  phase: string;
  status: 'in_progress' | 'completed';
  generatedAtIso: string;
  targetBlueprintOption: string;
  totalTarget: number;
  authoredCount: number;
  completeDraftCount: number;
  incompleteTemplateCount: number;
  publishedCount: number;
  remainingCount: number;
  completionPct: number;
  nextCheckpoint: string;
  existingSpecialistBankPreserved: {
    totalQuestions: number;
    completeDrafts: number;
    incompleteTemplates: number;
    breakdown: Record<string, number>;
  };
  completedBatches: Array<{
    batchId: string;
    label: string;
    startId: string;
    endId: string;
    targetCount: number;
    authoredCount: number;
    completedAtIso: string;
    sourceFiles: string[];
  }>;
  categoryProgress: CategoryProgressRow[];
  difficultyBreakdown: Record<
    string,
    { authored: number; targetPct: number; actualPct: number; fullBankTarget: number }
  >;
  optionIndexBreakdown: Record<string, { label: string; count: number; pct: number }>;
  qualitySummary: {
    passedCount: number;
    failedCount: number;
    totalErrors: number;
    totalWarnings: number;
    failedQuestionIds: string[];
  };
  duplicateSummary: {
    comparedAgainstGeneralCount: number;
    comparedAgainstSpecialistCount: number;
    highRiskCount: number;
    moderateReviewCount: number;
    highRiskMatches: Array<{
      questionId: string;
      comparedWithId: string;
      comparedBank: string;
      similarity: number;
    }>;
  };
  evidenceSummary: {
    totalGuidelineCitations: number;
    verifiedGuidelineCitations: number;
    unverifiedGuidelineCitations: number;
    supersededGuidelineCitations: number;
    totalTrialCitations: number;
    verifiedTrialCitations: number;
    unverifiedTrialCitations: number;
    uniqueGuidelineIdsCited: number;
    uniqueTrialIdsCited: number;
  };
  governanceStatus: {
    allUnpublishedDrafts: boolean;
    publishedCount: number;
    approvedAwaitingPublicationCount: number;
    inSpecialistReviewCount: number;
    returnedForRevisionCount: number;
    overallProductionReady: boolean;
    scoredLearnerExamsEnabled: boolean;
    persistenceMode: string;
    deferredProductionItems: string[];
  };
}

interface AdminQuestionRow {
  question: CardiologyQuestion;
  qcReport: CardiologyQualityReport;
}

export const GeneralQuestionBankAdminPanel: React.FC = () => {
  const { user } = useCardiology();
  const [manifest, setManifest] = useState<GeneralManifestPayload | null>(null);
  const [loadingManifest, setLoadingManifest] = useState(true);
  const [manifestError, setManifestError] = useState<string | null>(null);

  const [rows, setRows] = useState<AdminQuestionRow[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalMatching, setTotalMatching] = useState(0);

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [batchFilter, setBatchFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedRow, setSelectedRow] = useState<AdminQuestionRow | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [targetStatus, setTargetStatus] = useState<CardiologyContentWorkflowStatus>('Draft');
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const token = user ? await user.getIdToken() : '';
    return token ? { Authorization: `Bearer ${token}` } : {};
  }, [user]);

  const loadManifest = useCallback(async () => {
    setLoadingManifest(true);
    setManifestError(null);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch('/api/cardiology/admin/general-questions/manifest', { headers });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setManifest(data.manifest);
    } catch (err) {
      setManifestError(err instanceof Error ? err.message : 'Unable to load Phase 7A manifest.');
    } finally {
      setLoadingManifest(false);
    }
  }, [getAuthHeaders]);

  const loadQuestions = useCallback(async () => {
    setLoadingRows(true);
    try {
      const headers = await getAuthHeaders();
      const qs = new URLSearchParams();
      qs.set('page', String(page));
      qs.set('pageSize', '15');
      if (categoryFilter !== 'All') qs.set('categories', categoryFilter);
      if (difficultyFilter !== 'All') qs.set('difficulty', difficultyFilter);
      if (batchFilter !== 'All') qs.set('batchId', batchFilter);
      if (searchTerm.trim()) qs.set('search', searchTerm.trim());
      const resp = await fetch(`/api/cardiology/admin/general-questions?${qs.toString()}`, {
        headers,
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setRows(data.items || []);
      setTotalPages(data.totalPages || 1);
      setTotalMatching(data.totalMatching || 0);
    } catch (err) {
      setManifestError(err instanceof Error ? err.message : 'Unable to load draft queue.');
    } finally {
      setLoadingRows(false);
    }
  }, [getAuthHeaders, page, categoryFilter, difficultyFilter, batchFilter, searchTerm]);

  useEffect(() => {
    void loadManifest();
  }, [loadManifest]);

  useEffect(() => {
    void loadQuestions();
  }, [loadQuestions]);

  const handleSelectRow = (row: AdminQuestionRow) => {
    setSelectedRow(row);
    setReviewNotes(row.question.reviewNotes || '');
    setTargetStatus(row.question.workflowStatus);
    setSaveMessage(null);
  };

  const handleSaveWorkflow = async () => {
    if (!selectedRow) return;
    setSavingUpdate(true);
    setSaveMessage(null);
    try {
      const headers = {
        ...(await getAuthHeaders()),
        'Content-Type': 'application/json',
      };
      const resp = await fetch(
        `/api/cardiology/admin/general-questions/${encodeURIComponent(selectedRow.question.id)}`,
        {
          method: 'PATCH',
          headers,
          body: JSON.stringify({
            targetWorkflowStatus: targetStatus,
            reviewNotes,
            confirmHumanSpecialistPublication: false,
          }),
        }
      );
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setSelectedRow({ question: data.question, qcReport: data.qcReport });
      setSaveMessage(`Saved v${data.question.version} (${data.question.workflowStatus}).`);
      await Promise.all([loadManifest(), loadQuestions()]);
    } catch (err) {
      setSaveMessage(err instanceof Error ? err.message : 'Unable to save draft update.');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleExportBackup = async () => {
    setExporting(true);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch('/api/cardiology/admin/general-questions/export', { headers });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cardiology-masterclass-9bank-audit-export-${data?.manifest?.totalAuthored || 3050}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setManifestError(err instanceof Error ? err.message : 'Backup export failed.');
    } finally {
      setExporting(false);
    }
  };

  if (loadingManifest && !manifest) {
    return (
      <div className="flex items-center justify-center py-12 text-xs text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading Phase 7A General Cardiology Question Bank manifest...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Status & Controls */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#0B1F3A] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white dark:bg-rose-700">
                Phase 7A · In Progress
              </span>
              <span className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                Unpublished Drafts Only · Production Deferred
              </span>
            </div>
            <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B1F3A] dark:text-white">
              General Cardiology Question Bank Authoring Studio (Option A: 2,100 Target)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Repository-backed server-only authoring checkpoints. Next scheduled checkpoint:{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                {manifest?.nextCheckpoint || 'phase-7a-batch-03'}
              </strong>
              . Existing 350 specialist/evidence drafts remain preserved untouched.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                void loadManifest();
                void loadQuestions();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              disabled={exporting}
              onClick={() => void handleExportBackup()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700 dark:hover:bg-rose-600"
            >
              <Download className="h-3.5 w-3.5" />
              {exporting ? 'Exporting 9-Bank Audit...' : 'Export All 9 Banks (Audit JSON)'}
            </button>
          </div>
        </div>

        {manifestError && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{manifestError}</span>
          </div>
        )}

        {manifest && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-[11px] font-medium text-slate-500">Authored General</div>
              <div className="mt-1 text-xl font-bold text-[#0B1F3A] dark:text-white">
                {manifest.authoredCount} / {manifest.totalTarget}
              </div>
              <div className="text-[11px] text-slate-500">
                {manifest.completionPct}% ({manifest.remainingCount} remaining)
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-[11px] font-medium text-slate-500">Complete Drafts</div>
              <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                {manifest.completeDraftCount}
              </div>
              <div className="text-[11px] text-slate-500">
                {manifest.incompleteTemplateCount} incomplete templates
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-[11px] font-medium text-slate-500">Extended QC Gate</div>
              <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                {manifest.qualitySummary.passedCount}/{manifest.authoredCount}
              </div>
              <div className="text-[11px] text-slate-500">
                {manifest.qualitySummary.totalErrors} errors · {manifest.qualitySummary.totalWarnings} warnings
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-[11px] font-medium text-slate-500">Duplicate Scan</div>
              <div className="mt-1 text-xl font-bold text-emerald-700 dark:text-emerald-400">
                {manifest.duplicateSummary.highRiskCount} High
              </div>
              <div className="text-[11px] text-slate-500">
                vs {manifest.duplicateSummary.comparedAgainstGeneralCount} gen +{' '}
                {manifest.duplicateSummary.comparedAgainstSpecialistCount} spec
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-[11px] font-medium text-slate-500">Verified Evidence</div>
              <div className="mt-1 text-xl font-bold text-[#0B1F3A] dark:text-white">
                {manifest.evidenceSummary.verifiedGuidelineCitations}G /{' '}
                {manifest.evidenceSummary.verifiedTrialCitations}T
              </div>
              <div className="text-[11px] text-slate-500">
                {manifest.evidenceSummary.unverifiedGuidelineCitations} unverified ·{' '}
                {manifest.evidenceSummary.supersededGuidelineCitations} superseded
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="text-[11px] font-medium text-slate-500">Published / Scored</div>
              <div className="mt-1 text-xl font-bold text-amber-700 dark:text-amber-400">
                {manifest.publishedCount} Published
              </div>
              <div className="text-[11px] text-slate-500">
                Specialist Bank: {manifest.existingSpecialistBankPreserved.totalQuestions} intact
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Difficulty & Option Distribution + Batch Checkpoints */}
      {manifest && (
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Difficulty Balance (15 / 50 / 35 Target)
            </h3>
            <div className="mt-3 space-y-2.5">
              {CARDIOLOGY_DIFFICULTIES.map((diff) => {
                const stat = manifest.difficultyBreakdown[diff];
                return (
                  <div key={diff} className="text-xs">
                    <div className="flex justify-between font-medium text-slate-700 dark:text-slate-200">
                      <span>{diff}</span>
                      <span>
                        {stat?.authored ?? 0} ({stat?.actualPct ?? 0}% vs {stat?.targetPct ?? 0}%)
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full bg-[#0B1F3A] dark:bg-rose-600"
                        style={{ width: `${Math.min(100, stat?.actualPct ?? 0)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Answer Key Balance (Options A–E)
            </h3>
            <div className="mt-3 grid grid-cols-5 gap-2 text-center">
              {(['0', '1', '2', '3', '4'] as const).map((k) => {
                const row = manifest.optionIndexBreakdown[k];
                return (
                  <div
                    key={k}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <div className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                      {row?.label}
                    </div>
                    <div className="mt-1 text-base font-bold text-emerald-700 dark:text-emerald-400">
                      {row?.count ?? 0}
                    </div>
                    <div className="text-[10px] text-slate-500">{row?.pct ?? 0}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Completed Authoring Batches
            </h3>
            <div className="mt-3 space-y-2">
              {manifest.completedBatches.map((batch) => (
                <div
                  key={batch.batchId}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div>
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">{batch.label}</div>
                    <div className="text-[11px] text-slate-500">
                      {batch.sourceFiles.length} protected server files
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {batch.authoredCount}/{batch.targetCount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 22-Category Progress Matrix */}
      {manifest && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
              <Layers className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              22-Category Curriculum Allocation Progress (Option A: 2,100)
            </h3>
            <span className="text-xs text-slate-500">
              All 22 categories represented in Batches 1–2
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-3">
            {manifest.categoryProgress.map((cat) => (
              <div
                key={cat.category}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-semibold text-slate-800 dark:text-slate-200">
                    {cat.number}. {cat.category}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    {cat.authoredQuestions}/{cat.targetQuestions}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full bg-[#9F1239] dark:bg-rose-500"
                    style={{ width: `${Math.max(2, Math.min(100, cat.completionPct))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Paginated Draft Inspection & Controlled Workflow Editor */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h3 className="flex items-center gap-2 font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            <FileCheck2 className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
            Protected General Draft Inspector &amp; Specialist Governance ({totalMatching} matching)
          </h3>
          <div className="flex flex-wrap gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                placeholder="Search ID, title, guideline, trial..."
                className="rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="All">All 22 Categories</option>
              {CARDIOLOGY_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="All">All Difficulties</option>
              {CARDIOLOGY_DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              value={batchFilter}
              onChange={(e) => {
                setBatchFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="All">All Batches</option>
              {(manifest?.completedBatches || []).map((b) => (
                <option key={b.batchId} value={b.batchId}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-6">
            {loadingRows ? (
              <div className="flex items-center py-8 text-xs text-slate-500">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Loading paginated drafts...
              </div>
            ) : (
              rows.map((row) => (
                <button
                  key={row.question.id}
                  type="button"
                  onClick={() => handleSelectRow(row)}
                  className={`w-full rounded-lg border p-3 text-left transition-colors ${
                    selectedRow?.question.id === row.question.id
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                      : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-[#9F1239] dark:text-rose-400">
                      {row.question.id}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {row.question.difficulty}
                      </span>
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                        {row.question.workflowStatus}
                      </span>
                      {row.qcReport.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 text-rose-600" />
                      )}
                    </div>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {row.question.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {row.question.category} · {row.question.subcategory} · Key:{' '}
                    {String.fromCharCode(65 + row.question.correctIndex)}
                  </div>
                </button>
              ))
            )}

            <div className="flex items-center justify-between pt-2 text-xs text-slate-600 dark:text-slate-400">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 disabled:opacity-40 dark:border-slate-700"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded border border-slate-300 px-2.5 py-1 disabled:opacity-40 dark:border-slate-700"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900/50">
            {selectedRow ? (
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                    {selectedRow.question.id} (v{selectedRow.question.version})
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    QC: {selectedRow.qcReport.passed ? 'Passed' : 'Needs Fixes'} ·{' '}
                    {selectedRow.question.guidelineReferences.length} verified guidelines
                  </span>
                </div>
                <div className="font-semibold text-slate-900 dark:text-white">
                  {selectedRow.question.title}
                </div>
                <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedRow.question.clinicalVignette}
                </p>
                <div className="space-y-1">
                  {selectedRow.question.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className={`rounded border px-2.5 py-1.5 ${
                        idx === selectedRow.question.correctIndex
                          ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#0D1B30]">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    Correct Answer Rationale
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">
                    {selectedRow.question.correctAnswerExplanation}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#0D1B30]">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    Verified Evidence References
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-600 dark:text-slate-300">
                    {selectedRow.question.guidelineReferences.map((g) => (
                      <li key={g.id}>
                        {g.title} ({g.organization} {g.year}) — {g.recommendationClass || 'Guideline'}{' '}
                        {g.levelOfEvidence || ''}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Controlled Specialist Workflow Review Box (Never Auto-Publishes) */}
                <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    Human Specialist Review Controls (Auto-Publication Disabled)
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <select
                      value={targetStatus}
                      onChange={(e) =>
                        setTargetStatus(e.target.value as CardiologyContentWorkflowStatus)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Evidence Verification">Evidence Verification</option>
                      <option value="Specialist Review">Specialist Review</option>
                      <option value="Returned for Revision">Returned for Revision</option>
                      <option value="Approved">Approved (Awaiting Release)</option>
                    </select>
                    <button
                      type="button"
                      disabled={savingUpdate}
                      onClick={() => void handleSaveWorkflow()}
                      className="rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700"
                    >
                      {savingUpdate ? 'Saving...' : 'Record Specialist Audit Update'}
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="Specialist medical review notes (required prior to approval)..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                  {saveMessage && (
                    <div className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      {saveMessage}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-500">
                Select any general cardiology draft from the left list to inspect full clinical
                reasoning, distractors, verified guideline/trial citations, and specialist workflow
                controls.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
