import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  ExternalLink,
  FileUp,
  History,
  Loader2,
  Lock,
  RefreshCw,
  ShieldCheck,
  UploadCloud,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { ECG_DATASET_REGISTRY } from '../../data/ecgDatasetRegistry';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_TOPICS,
  type CardiologyContentWorkflowStatus,
  type CardiologyQuestionDifficulty,
  type CardiologyTopic,
} from '../../types/cardiology';
import {
  ECG_PILOT_CATEGORIES,
  type EcgAdminCatalogRecord,
  type EcgDatasetRegistryEntry,
  type EcgImportHistoryEntry,
  type EcgPilotCategory,
  type EcgWaveformPayload,
} from '../../types/ecg';
import { loadExternalEcgWaveform } from '../../utils/ecgWaveformLoader';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

type SubSection = 'queue' | 'import' | 'registry' | 'history';

const ECG_WORKFLOW_STAGES: { status: CardiologyContentWorkflowStatus; label: string }[] = [
  { status: 'Imported', label: '01. Imported' },
  { status: 'Technical Validation', label: '02. Technical Validation' },
  { status: 'Specialist Review', label: '03. Specialist Review' },
  { status: 'Approved', label: '04. Approved' },
  { status: 'Published', label: '05. Published' },
];

interface AdminCatalogResponse {
  datasets: EcgDatasetRegistryEntry[];
  pilotSummary: {
    totalImported: number;
    publishedCount: number;
    unpublishedCount: number;
    totalRawDownloadedBytes: number;
    totalUncompressedAssetBytes: number;
    totalCompressedAssetBytes: number;
    maxNumericalFidelityErrorMv: number;
  };
  cases: EcgAdminCatalogRecord[];
  importHistory: EcgImportHistoryEntry[];
  updatedAtIso: string;
}

function uint8ToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export const EcgAdminDatasetManager: React.FC = () => {
  const { user, theme } = useCardiology();
  const isDark = theme === 'dark';

  const [subSection, setSubSection] = useState<SubSection>('queue');
  const [catalog, setCatalog] = useState<AdminCatalogResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters & Selection
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [pilotCategoryFilter, setPilotCategoryFilter] = useState<string>('ALL');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  // Preview waveform state
  const [previewWaveform, setPreviewWaveform] = useState<EcgWaveformPayload | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);

  // Selected case editable controls
  const [editCategory, setEditCategory] = useState<CardiologyTopic>('Arrhythmias');
  const [editPilotCategory, setEditPilotCategory] = useState<EcgPilotCategory>('Normal ECG');
  const [editRhythmTag, setEditRhythmTag] = useState('');
  const [editDifficulty, setEditDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [editLinkedQuestionId, setEditLinkedQuestionId] = useState('');
  const [editReviewNotes, setEditReviewNotes] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Local Upload Form State
  const [uploadDatasetId, setUploadDatasetId] = useState<string>('ptb-xl');
  const [uploadFormat, setUploadFormat] = useState<'wfdb' | 'json'>('wfdb');
  const [uploadRecordId, setUploadRecordId] = useState('');
  const [uploadCategory, setUploadCategory] = useState<CardiologyTopic>('Arrhythmias');
  const [uploadPilotCategory, setUploadPilotCategory] = useState<EcgPilotCategory>('Other / Uncategorised');
  const [uploadDifficulty, setUploadDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [heaFile, setHeaFile] = useState<File | null>(null);
  const [datFile, setDatFile] = useState<File | null>(null);
  const [jsonFile, setJsonFile] = useState<File | null>(null);
  const [uploadBusy, setUploadBusy] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Controlled PhysioNet PTB-XL Batch Fetch State (default 5, max 20)
  const [batchPathsText, setBatchPathsText] = useState(
    'records500/00000/00001_hr\nrecords500/00000/00002_hr\nrecords500/00000/00004_hr\nrecords500/00000/00005_hr\nrecords500/00000/00006_hr'
  );
  const [batchCategory, setBatchCategory] = useState<CardiologyTopic>('Arrhythmias');
  const [batchDifficulty, setBatchDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [batchBusy, setBatchBusy] = useState(false);
  const [batchFeedback, setBatchFeedback] = useState<string | null>(null);
  const [batchError, setBatchError] = useState<string | null>(null);

  const loadAdminCatalog = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/admin/ecg-cases', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setCatalog(data as AdminCatalogResponse);
      setSelectedCaseId((prev) => prev || data.cases?.[0]?.caseId || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load ECG Dataset Manager catalog.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadAdminCatalog();
  }, [loadAdminCatalog]);

  const filteredCases = useMemo(() => {
    if (!catalog) return [];
    return catalog.cases.filter((c) => {
      if (statusFilter !== 'ALL' && c.workflowStatus !== statusFilter) return false;
      if (pilotCategoryFilter !== 'ALL' && c.pilotCategory !== pilotCategoryFilter) return false;
      return true;
    });
  }, [catalog, statusFilter, pilotCategoryFilter]);

  const selectedCase = useMemo(
    () => catalog?.cases.find((c) => c.caseId === selectedCaseId) || null,
    [catalog, selectedCaseId]
  );

  // Sync editable metadata whenever selectedCase changes
  useEffect(() => {
    if (!selectedCase) return;
    setEditCategory(selectedCase.category);
    setEditPilotCategory(selectedCase.pilotCategory);
    setEditRhythmTag(selectedCase.rhythmTag);
    setEditDifficulty(selectedCase.difficulty);
    setEditLinkedQuestionId(selectedCase.linkedQuestionId || '');
    setEditReviewNotes(selectedCase.reviewNotes || '');
    setActionMsg(null);
  }, [selectedCase?.caseId, selectedCase?.updatedAtIso]);

  // Lazy-load selected ECG opaque waveform via Admin Bearer token
  useEffect(() => {
    if (!selectedCase || !user) {
      setPreviewWaveform(null);
      setPreviewError(null);
      return;
    }
    const controller = new AbortController();
    setLoadingPreview(true);
    setPreviewError(null);
    user
      .getIdToken()
      .then((token) =>
        loadExternalEcgWaveform(selectedCase.waveformAssetRef, controller.signal, {
          authToken: token,
        })
      )
      .then((wf) => {
        if (!controller.signal.aborted) setPreviewWaveform(wf);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setPreviewWaveform(null);
        setPreviewError(err instanceof Error ? err.message : 'Unable to load waveform preview.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingPreview(false);
      });
    return () => controller.abort();
  }, [selectedCase?.waveformAssetRef, user]);

  const handleWorkflowAction = async (
    action:
      | 'update_metadata'
      | 'advance_technical_validation'
      | 'submit_specialist_review'
      | 'approve'
      | 'publish'
      | 'unpublish'
      | 'return_for_revision'
      | 'reject'
  ) => {
    if (!selectedCase || !user) return;
    setActionBusy(true);
    setActionMsg(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `/api/cardiology/admin/ecg-cases/${encodeURIComponent(selectedCase.caseId)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            action,
            patch: {
              category: editCategory,
              pilotCategory: editPilotCategory,
              rhythmTag: editRhythmTag,
              difficulty: editDifficulty,
              linkedQuestionId: editLinkedQuestionId,
              reviewNotes: editReviewNotes,
            },
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Workflow update failed (HTTP ${res.status}).`);
      await loadAdminCatalog();
      setActionMsg(
        `Updated ${selectedCase.caseCode} -> ${data.record.workflowStatus} (${
          data.record.published ? 'Published to Learners' : 'Unpublished'
        }).`
      );
    } catch (err) {
      setActionMsg(err instanceof Error ? err.message : 'Failed to update ECG workflow status.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setUploadBusy(true);
    setUploadFeedback(null);
    setUploadError(null);
    try {
      const token = await user.getIdToken();
      const payload: Record<string, unknown> = {
        datasetId: uploadDatasetId,
        originalRecordId: uploadRecordId.trim() || `manual_${Date.now()}`,
        category: uploadCategory,
        pilotCategory: uploadPilotCategory,
        difficulty: uploadDifficulty,
        format: uploadFormat,
      };

      if (uploadFormat === 'wfdb') {
        if (!heaFile || !datFile) {
          throw new Error('Select both a WFDB .hea header file and its matching .dat binary signal file.');
        }
        const headerText = await heaFile.text();
        const datBuf = new Uint8Array(await datFile.arrayBuffer());
        payload.headerText = headerText;
        payload.datBase64 = uint8ToBase64(datBuf);
        payload.sourceFileNames = [heaFile.name, datFile.name];
      } else {
        if (!jsonFile) {
          throw new Error('Select a JSON waveform asset file to upload.');
        }
        payload.jsonText = await jsonFile.text();
        payload.sourceFileNames = [jsonFile.name];
      }

      const res = await fetch('/api/cardiology/admin/ecg-import', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ mode: 'upload', upload: payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `Upload failed (HTTP ${res.status}).`);

      setUploadFeedback(
        `Imported ${data.record.caseCode} (${data.record.samplingFrequencyHz} Hz, ${data.record.leadNames.length} leads) as unpublished Technical Validation record.`
      );
      setHeaFile(null);
      setDatFile(null);
      setJsonFile(null);
      setUploadRecordId('');
      await loadAdminCatalog();
      setSelectedCaseId(data.record.caseId);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to import uploaded ECG file.');
    } finally {
      setUploadBusy(false);
    }
  };

  const handlePhysioNetBatchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setBatchBusy(true);
    setBatchFeedback(null);
    setBatchError(null);
    try {
      const paths = batchPathsText
        .split(/[\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (paths.length === 0 || paths.length > 20) {
        throw new Error('Provide between 1 and 20 PTB-XL record paths per batch (default 5).');
      }
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/admin/ecg-import', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mode: 'physionet_ptbxl_batch',
          recordPaths: paths,
          category: batchCategory,
          difficulty: batchDifficulty,
        }),
      });
      const data = await res.json();
      if (!res.ok && (!data.imported || data.imported.length === 0)) {
        throw new Error(data.error || data.errors?.join(' | ') || `Batch import failed (HTTP ${res.status}).`);
      }
      setBatchFeedback(
        `Imported ${data.imported?.length || 0} of ${paths.length} PTB-XL recording(s) as unpublished records.${
          data.errors?.length ? ` Skipped/Rejected: ${data.errors.join(' | ')}` : ''
        }`
      );
      await loadAdminCatalog();
    } catch (err) {
      setBatchError(err instanceof Error ? err.message : 'PhysioNet PTB-XL batch import failed.');
    } finally {
      setBatchBusy(false);
    }
  };

  const datasets = catalog?.datasets || ECG_DATASET_REGISTRY;
  const summary = catalog?.pilotSummary;

  return (
    <div className="space-y-6">
      {/* Top Summary Strip */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-medium text-[#9F1239] dark:text-rose-400">
              Phase 3B · Authentic Clinical ECG Ingestion & Specialist Governance · Zero Gemini Dependency
            </p>
            <h2 className="mt-0.5 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B1F3A] dark:text-white">
              ECG Dataset Manager & Pilot Review Queue
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
              Manage verified PhysioNet ECG datasets, import authentic WFDB/JSON recordings without
              signal alteration, inspect protected original labels and SHA-256 provenance, and
              advance records through Technical Validation and Specialist Approval before learner
              release.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs shrink-0">
            <div>
              <div className="text-slate-500 dark:text-slate-400">Imported</div>
              <div className="text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {summary?.totalImported ?? 0}
              </div>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <div className="text-slate-500 dark:text-slate-400">Unpublished</div>
              <div className="text-base font-bold tabular-nums text-amber-700 dark:text-amber-400">
                {summary?.unpublishedCount ?? 0}
              </div>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <div className="text-slate-500 dark:text-slate-400">Published</div>
              <div className="text-base font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                {summary?.publishedCount ?? 0}
              </div>
            </div>
            <div className="h-7 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <div className="text-slate-500 dark:text-slate-400">Compressed Assets</div>
              <div className="text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {summary
                  ? `${(summary.totalCompressedAssetBytes / (1024 * 1024)).toFixed(2)} MB`
                  : '—'}
              </div>
            </div>
            <button
              type="button"
              onClick={() => void loadAdminCatalog()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-sans font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 dark:border-slate-800 pt-3">
          {(
            [
              { id: 'queue', label: `Pilot & Imported Queue (${catalog?.cases.length ?? 0})`, icon: ShieldCheck },
              { id: 'import', label: 'Import WFDB / JSON / PTB-XL', icon: UploadCloud },
              { id: 'registry', label: `Verified Dataset Registry (${datasets.length})`, icon: Database },
              { id: 'history', label: `Import History (${catalog?.importHistory.length ?? 0})`, icon: History },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = subSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubSection(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-4 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 1: IMPORTED ECG QUEUE & SPECIALIST REVIEW WORKBENCH       */}
      {/* ================================================================= */}
      {subSection === 'queue' && (
        <div className="space-y-4">
          {/* 5-Stage ECG Governance Pipeline */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {ECG_WORKFLOW_STAGES.map((stage) => {
              const count =
                catalog?.cases.filter((c) => c.workflowStatus === stage.status).length ?? 0;
              return (
                <button
                  key={stage.status}
                  type="button"
                  onClick={() =>
                    setStatusFilter((prev) => (prev === stage.status ? 'ALL' : stage.status))
                  }
                  className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                    statusFilter === stage.status
                      ? 'border-[#9F1239] bg-rose-50/60 dark:bg-rose-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {stage.label}
                  </div>
                  <div className="mt-0.5 font-mono text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {count}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
            {/* Left List */}
            <div className="xl:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] overflow-hidden flex flex-col">
              <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                    Clinical Recordings ({filteredCases.length})
                  </span>
                  {statusFilter !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setStatusFilter('ALL')}
                      className="text-[11px] text-[#9F1239] dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      Clear status filter
                    </button>
                  )}
                </div>
                <select
                  aria-label="Filter by pilot diagnostic category"
                  value={pilotCategoryFilter}
                  onChange={(e) => setPilotCategoryFilter(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100"
                >
                  <option value="ALL">All Pilot Diagnostic Categories</option>
                  {ECG_PILOT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-[780px] overflow-y-auto">
                {loading ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    <Loader2 className="h-5 w-5 animate-spin mx-auto mb-2 text-[#9F1239]" />
                    Loading clinical ECG catalog...
                  </div>
                ) : filteredCases.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">
                    No ECG recordings match the active filters.
                  </div>
                ) : (
                  filteredCases.map((item) => {
                    const selected = item.caseId === selectedCaseId;
                    return (
                      <button
                        key={item.caseId}
                        type="button"
                        onClick={() => setSelectedCaseId(item.caseId)}
                        className={`w-full text-left p-3.5 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-rose-50/70 dark:bg-rose-950/30 border-l-2 border-[#9F1239]'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-[#0B1F3A] dark:text-white">
                            {item.caseCode}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                              item.published
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : item.workflowStatus === 'Rejected'
                                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                            }`}
                          >
                            {item.workflowStatus}
                          </span>
                        </div>
                        <div className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-1">
                          {item.pilotCategory}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          <span>{item.datasetId.toUpperCase()} v{item.datasetVersion}</span>
                          <span>·</span>
                          <span>{item.leadNames.length}-lead</span>
                          <span>·</span>
                          <span>{item.samplingFrequencyHz} Hz</span>
                          <span>·</span>
                          <span>{(item.compressedAssetBytes / 1024).toFixed(1)} KB</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Inspector */}
            <div className="xl:col-span-8 space-y-4">
              {!selectedCase ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-10 text-center text-xs text-slate-500">
                  Select an imported clinical ECG recording from the left queue to inspect its
                  calibrated waveform, protected dataset annotations, and specialist workflow.
                </div>
              ) : (
                <>
                  {/* Waveform Preview (reusing Phase 3A InteractiveEcgViewer) */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                          {selectedCase.caseCode}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Opaque Asset: <code className="font-mono">{selectedCase.opaqueAssetId}</code>
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        <Lock className="h-3 w-3" />
                        {selectedCase.published
                          ? 'Published to learners (original labels remain hidden pre-submission)'
                          : 'Unpublished — HTTP 403 blocked for ordinary learners'}
                      </span>
                    </div>

                    <InteractiveEcgViewer
                      waveform={previewWaveform}
                      loading={loadingPreview}
                      errorMessage={previewError}
                      learnerMode={false}
                      answerSubmitted={true}
                      isDarkTheme={isDark}
                    />
                  </div>

                  {/* Protected Provenance & Original Dataset Labels (Admin Only) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
                          Protected Original Dataset Labels (Admin Only)
                        </h3>
                        <span className="text-[10px] font-mono text-slate-500">
                          Hidden from learners
                        </span>
                      </div>

                      <dl className="space-y-1.5 text-xs">
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Original Record ID</dt>
                          <dd className="font-mono text-[#0B1F3A] dark:text-white text-right">
                            {selectedCase.originalRecordId}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Human Validated (Source)</dt>
                          <dd className="font-mono text-[#0B1F3A] dark:text-white">
                            {selectedCase.protectedClinicalLabels.validatedByHuman ? 'Yes' : 'No'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Source Demographics</dt>
                          <dd className="text-slate-800 dark:text-slate-200 text-right">
                            {selectedCase.protectedClinicalLabels.sourceDemographics.ageYears != null
                              ? `${selectedCase.protectedClinicalLabels.sourceDemographics.ageYears} y`
                              : 'Age N/A'}{' '}
                            · {selectedCase.protectedClinicalLabels.sourceDemographics.sex || 'Unknown'}
                            {selectedCase.protectedClinicalLabels.sourceDemographics.recordingDevice
                              ? ` · ${selectedCase.protectedClinicalLabels.sourceDemographics.recordingDevice}`
                              : ''}
                          </dd>
                        </div>
                      </dl>

                      <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 space-y-1.5">
                        <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                          Original SCP-ECG Diagnostic Statements
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 font-mono">
                          {selectedCase.protectedClinicalLabels.originalDiagnosticStatements.map(
                            (st, i) => (
                              <li key={i} className="leading-snug">
                                • {st}
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <div className="border-t border-slate-200 dark:border-slate-800 pt-2.5 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            Rhythm Tags:{' '}
                          </span>
                          {selectedCase.protectedClinicalLabels.rhythmAnnotations.join('; ')}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            Source Quality Notes:{' '}
                          </span>
                          {selectedCase.protectedClinicalLabels.recordingQualityNotes.join('; ')}
                        </div>
                      </div>
                    </section>

                    {/* Technical QC & Checksum Provenance */}
                    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-white">
                          Technical QC, Calibration & Provenance
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                            selectedCase.qcReport.passed
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {selectedCase.qcReport.passed ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5" />
                          )}
                          {selectedCase.qcReport.passed ? 'Technical QC Passed' : 'Technical QC Failed'}
                        </span>
                      </div>

                      <p className="rounded-lg bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 px-2.5 py-2 text-[11px] text-slate-600 dark:text-slate-400">
                        {selectedCase.qcReport.disclaimer}
                      </p>

                      <dl className="space-y-1.5 text-xs">
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Calibration & Units</dt>
                          <dd className="font-mono text-[#0B1F3A] dark:text-white">
                            {selectedCase.samplingFrequencyHz} Hz · {selectedCase.durationSec} s ·{' '}
                            {selectedCase.voltageUnits} · {selectedCase.leadNames.length} leads
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">De-Identification</dt>
                          <dd className="text-emerald-700 dark:text-emerald-400 font-medium">
                            {selectedCase.provenance.deIdentificationStatus}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Licence</dt>
                          <dd className="text-slate-800 dark:text-slate-200 text-right">
                            {selectedCase.provenance.licence}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Source SHA-256</dt>
                          <dd className="font-mono text-[10px] text-slate-600 dark:text-slate-400 truncate max-w-[200px]">
                            {selectedCase.sourceChecksumSha256}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-slate-500 dark:text-slate-400">Converted SHA-256</dt>
                          <dd className="font-mono text-[10px] text-slate-600 dark:text-slate-400 truncate max-w-[200px]">
                            {selectedCase.convertedChecksumSha256}
                          </dd>
                        </div>
                      </dl>

                      {selectedCase.qcReport.issues.length > 0 && (
                        <div className="border-t border-slate-200 dark:border-slate-800 pt-2 space-y-1">
                          {selectedCase.qcReport.issues.map((iss, idx) => (
                            <div
                              key={idx}
                              className={`text-[11px] ${
                                iss.severity === 'error'
                                  ? 'text-rose-700 dark:text-rose-300'
                                  : 'text-amber-700 dark:text-amber-300'
                              }`}
                            >
                              [{iss.severity.toUpperCase()}] {iss.message}
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  </div>

                  {/* Category / Difficulty / Question Link & Specialist Workflow Transitions */}
                  <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-white">
                      Classification, Question Linking & Specialist Review Workflow
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      <label className="space-y-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Cardiology Curriculum Topic
                        </span>
                        <select
                          value={editCategory}
                          onChange={(e) => setEditCategory(e.target.value as CardiologyTopic)}
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                        >
                          {CARDIOLOGY_TOPICS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="space-y-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Pilot Diagnostic Category
                        </span>
                        <select
                          value={editPilotCategory}
                          onChange={(e) =>
                            setEditPilotCategory(e.target.value as EcgPilotCategory)
                          }
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                        >
                          {ECG_PILOT_CATEGORIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="space-y-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Difficulty Level
                        </span>
                        <select
                          value={editDifficulty}
                          onChange={(e) =>
                            setEditDifficulty(e.target.value as CardiologyQuestionDifficulty)
                          }
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                        >
                          {CARDIOLOGY_DIFFICULTIES.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="space-y-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Rhythm Filter Tag (Post-Approval)
                        </span>
                        <input
                          type="text"
                          value={editRhythmTag}
                          onChange={(e) => setEditRhythmTag(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                        />
                      </label>

                      <label className="space-y-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Linked Question Bank ID (Optional)
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. cardio_q_001"
                          value={editLinkedQuestionId}
                          onChange={(e) => setEditLinkedQuestionId(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 font-mono text-slate-800 dark:text-slate-100"
                        />
                      </label>

                      <label className="space-y-1">
                        <span className="text-slate-600 dark:text-slate-400 font-medium">
                          Specialist Review Notes
                        </span>
                        <input
                          type="text"
                          placeholder="Calibration verified, findings confirmed..."
                          value={editReviewNotes}
                          onChange={(e) => setEditReviewNotes(e.target.value)}
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                        />
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => void handleWorkflowAction('update_metadata')}
                        className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
                      >
                        Save Metadata
                      </button>

                      <button
                        type="button"
                        disabled={actionBusy || !selectedCase.qcReport.passed}
                        onClick={() => void handleWorkflowAction('submit_specialist_review')}
                        className="rounded-lg bg-slate-800 text-white px-3 py-1.5 text-xs font-medium hover:bg-slate-900 disabled:opacity-50 cursor-pointer"
                      >
                        Submit for Specialist Review
                      </button>

                      <button
                        type="button"
                        disabled={actionBusy || !selectedCase.qcReport.passed}
                        onClick={() => void handleWorkflowAction('approve')}
                        className="rounded-lg bg-sky-700 text-white px-3 py-1.5 text-xs font-medium hover:bg-sky-800 disabled:opacity-50 cursor-pointer"
                      >
                        Approve Recording
                      </button>

                      {!selectedCase.published ? (
                        <button
                          type="button"
                          disabled={actionBusy || selectedCase.workflowStatus !== 'Approved'}
                          onClick={() => void handleWorkflowAction('publish')}
                          title={
                            selectedCase.workflowStatus !== 'Approved'
                              ? 'Recording must be Approved by a specialist before publishing'
                              : 'Publish clinical ECG to learners'
                          }
                          className="rounded-lg bg-emerald-700 text-white px-3 py-1.5 text-xs font-medium hover:bg-emerald-800 disabled:opacity-40 cursor-pointer"
                        >
                          Publish to Learners
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={actionBusy}
                          onClick={() => void handleWorkflowAction('unpublish')}
                          className="rounded-lg bg-amber-600 text-white px-3 py-1.5 text-xs font-medium hover:bg-amber-700 disabled:opacity-50 cursor-pointer"
                        >
                          Unpublish
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => void handleWorkflowAction('reject')}
                        className="rounded-lg border border-rose-300 dark:border-rose-800 px-3 py-1.5 text-xs font-medium text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-50 cursor-pointer"
                      >
                        Reject Recording
                      </button>
                    </div>

                    {actionMsg && (
                      <div className="rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-700 dark:text-slate-200">
                        {actionMsg}
                      </div>
                    )}
                  </section>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 2: IMPORT WFDB / JSON / CONTROLLED PHYSIONET BATCH        */}
      {/* ================================================================= */}
      {subSection === 'import' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Local File Upload (.hea + .dat or .json) */}
          <form
            onSubmit={handleUploadSubmit}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4"
          >
            <div className="flex items-center gap-2">
              <FileUp className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                Upload Authentic WFDB (.hea + .dat) or JSON Waveform
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Supports WFDB Formats 16, 212, 61, and 80 (5 MB limit per file). Unsupported binary
              encodings and duplicates are safely rejected. Imported recordings always start
              unpublished.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Verified Source Dataset</span>
                <select
                  value={uploadDatasetId}
                  onChange={(e) => setUploadDatasetId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  {datasets.map((ds) => (
                    <option key={ds.datasetId} value={ds.datasetId}>
                      {ds.datasetId.toUpperCase()} v{ds.version} ({ds.licenceName.split('(')[0].trim()})
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Import File Type</span>
                <select
                  value={uploadFormat}
                  onChange={(e) => setUploadFormat(e.target.value as 'wfdb' | 'json')}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  <option value="wfdb">WFDB Pair (.hea + .dat)</option>
                  <option value="json">Calibrated JSON Waveform</option>
                </select>
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Original Dataset Record Identifier (Protected Admin Provenance)
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. records500/00000/00001_hr or mitdb/100"
                  value={uploadRecordId}
                  onChange={(e) => setUploadRecordId(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 font-mono text-slate-800 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Curriculum Topic</span>
                <select
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value as CardiologyTopic)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  {CARDIOLOGY_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Difficulty</span>
                <select
                  value={uploadDifficulty}
                  onChange={(e) =>
                    setUploadDifficulty(e.target.value as CardiologyQuestionDifficulty)
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  {CARDIOLOGY_DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">Pilot Category</span>
                <select
                  value={uploadPilotCategory}
                  onChange={(e) => setUploadPilotCategory(e.target.value as EcgPilotCategory)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  {ECG_PILOT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {uploadFormat === 'wfdb' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-medium text-slate-700 dark:text-slate-300">WFDB Header (.hea)</span>
                  <input
                    type="file"
                    accept=".hea,.txt"
                    onChange={(e) => setHeaFile(e.target.files?.[0] || null)}
                    className="block w-full text-xs text-slate-600 dark:text-slate-300"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-medium text-slate-700 dark:text-slate-300">WFDB Signal (.dat)</span>
                  <input
                    type="file"
                    accept=".dat"
                    onChange={(e) => setDatFile(e.target.files?.[0] || null)}
                    className="block w-full text-xs text-slate-600 dark:text-slate-300"
                  />
                </label>
              </div>
            ) : (
              <label className="block space-y-1 text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">JSON Waveform File (.json)</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={(e) => setJsonFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-slate-600 dark:text-slate-300"
                />
              </label>
            )}

            <button
              type="submit"
              disabled={uploadBusy}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              {uploadBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Import & Run Technical QC
            </button>

            {uploadFeedback && (
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-800 dark:text-emerald-200">
                {uploadFeedback}
              </div>
            )}
            {uploadError && (
              <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 text-xs text-rose-800 dark:text-rose-200">
                {uploadError}
              </div>
            )}
          </form>

          {/* Controlled PhysioNet PTB-XL Single / Batch Fetch */}
          <form
            onSubmit={handlePhysioNetBatchSubmit}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4"
          >
            <div className="flex items-center gap-2">
              <UploadCloud className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                Controlled PhysioNet PTB-XL v1.0.3 Batch Import (Default 5 · Max 20)
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Downloads ONLY the specified PTB-XL v1.0.3 WFDB <code className="font-mono">.hea</code>{' '}
              + <code className="font-mono">.dat</code> files over HTTPS from approved PhysioNet
              hosts (<code className="font-mono">physionet.org</code>). Never downloads bulk
              archives and never auto-publishes.
            </p>

            <label className="block space-y-1 text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                PTB-XL Record Paths (one per line, max 20)
              </span>
              <textarea
                rows={6}
                value={batchPathsText}
                onChange={(e) => setBatchPathsText(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-2.5 font-mono text-xs text-slate-800 dark:text-slate-100"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Initial Topic Tag</span>
                <select
                  value={batchCategory}
                  onChange={(e) => setBatchCategory(e.target.value as CardiologyTopic)}
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  {CARDIOLOGY_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Initial Difficulty</span>
                <select
                  value={batchDifficulty}
                  onChange={(e) =>
                    setBatchDifficulty(e.target.value as CardiologyQuestionDifficulty)
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1.5 text-slate-800 dark:text-slate-100"
                >
                  {CARDIOLOGY_DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={batchBusy}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              {batchBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Fetch Selected PTB-XL Recordings
            </button>

            {batchFeedback && (
              <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-800 dark:text-emerald-200">
                {batchFeedback}
              </div>
            )}
            {batchError && (
              <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 text-xs text-rose-800 dark:text-rose-200">
                {batchError}
              </div>
            )}
          </form>
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 3: VERIFIED CLINICAL ECG DATASET REGISTRY (SECTION 4)     */}
      {/* ================================================================= */}
      {subSection === 'registry' && (
        <div className="space-y-3">
          {datasets.map((ds) => (
            <article
              key={ds.datasetId}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold uppercase text-[#9F1239] dark:text-rose-400">
                      {ds.datasetId} · v{ds.version}
                    </span>
                    <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                      {ds.pilotPriority} Dataset
                    </span>
                    <span className="rounded bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 dark:text-emerald-300">
                      {ds.verificationStatus} ({ds.dateVerified})
                    </span>
                  </div>
                  <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                    {ds.officialName}
                  </h3>
                </div>
                <a
                  href={ds.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#9F1239] dark:text-rose-400 hover:underline"
                >
                  Official PhysioNet Page
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs border-t border-slate-200 dark:border-slate-800 pt-3">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Licence & Redistribution</div>
                  <div className="font-medium text-slate-800 dark:text-slate-200 mt-0.5">
                    {ds.licenceName}
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    {ds.redistributionEligibility} · DOI: {ds.doi}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Leads & Sampling</div>
                  <div className="font-mono text-slate-800 dark:text-slate-200 mt-0.5">
                    {ds.samplingFrequenciesHz.join(' / ')} Hz · {ds.recordingDurationsSec}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    {ds.availableLeadConfigurations.join('; ')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Access & De-Identification</div>
                  <div className="text-slate-700 dark:text-slate-300 mt-0.5">
                    {ds.deIdentificationStatus}
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong className="text-slate-700 dark:text-slate-300">Attribution:</strong>{' '}
                {ds.attributionText}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* ================================================================= */}
      {/* SUB-TAB 4: IMPORT HISTORY AUDIT LOG                               */}
      {/* ================================================================= */}
      {subSection === 'history' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Timestamp</th>
                  <th className="px-4 py-2.5 font-semibold">Dataset</th>
                  <th className="px-4 py-2.5 font-semibold">Source</th>
                  <th className="px-4 py-2.5 font-semibold">Actor</th>
                  <th className="px-4 py-2.5 font-semibold font-mono">Imported / Req</th>
                  <th className="px-4 py-2.5 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {(catalog?.importHistory || []).map((entry) => (
                  <tr key={entry.importId} className="text-slate-700 dark:text-slate-300">
                    <td className="px-4 py-2.5 font-mono text-[11px] whitespace-nowrap">
                      {entry.timestampIso.replace('T', ' ').slice(0, 19)}Z
                    </td>
                    <td className="px-4 py-2.5 font-mono uppercase">{entry.datasetId}</td>
                    <td className="px-4 py-2.5">{entry.sourceType}</td>
                    <td className="px-4 py-2.5">{entry.actorEmail}</td>
                    <td className="px-4 py-2.5 font-mono">
                      {entry.importedCount} / {entry.requestedCount}
                      {entry.duplicateCount > 0 ? ` (${entry.duplicateCount} dup)` : ''}
                    </td>
                    <td className="px-4 py-2.5 max-w-md">{entry.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
