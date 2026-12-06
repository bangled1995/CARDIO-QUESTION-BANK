import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileWarning,
  Loader2,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import type {
  ClinicalModalityKey,
  ClinicalReviewPriorityTier,
  EvidenceSupersessionClassification,
  EvidenceSupersessionReviewItem,
  IncompleteQuestionQueueItem,
  IncompleteQuestionResolutionStrategy,
  SpecialistReviewActionType,
  SpecialistRoleProfile,
  UnifiedGovernanceItem,
} from '../../types/productionReadiness';

type GovernanceSubTab = 'backlog' | 'incomplete' | 'supersession' | 'roles';

const REVIEW_ACTIONS: { id: SpecialistReviewActionType; label: string; clinicalOnly?: boolean }[] = [
  { id: 'approve', label: 'Approve (Clinical Reviewer Required)', clinicalOnly: true },
  { id: 'request_corrections', label: 'Request Corrections' },
  { id: 'flag_outdated_evidence', label: 'Flag Outdated Evidence' },
  { id: 'flag_ambiguous_answer', label: 'Flag Ambiguous Answer' },
  { id: 'flag_unsafe_recommendation', label: 'Flag Unsafe Recommendation' },
  { id: 'flag_incorrect_numerical', label: 'Flag Incorrect Numerical' },
  { id: 'flag_inappropriate_media', label: 'Flag Inappropriate Media' },
  { id: 'classify_teaching_only', label: 'Classify Teaching-Only' },
  { id: 'reject', label: 'Reject' },
  { id: 'withdraw_published', label: 'Withdraw' },
];

const INCOMPLETE_STRATEGIES: { id: IncompleteQuestionResolutionStrategy; label: string }[] = [
  { id: 'complete_with_verified_existing_data', label: 'Complete with Verified Existing Data' },
  { id: 'convert_to_qualitative_interpretation', label: 'Convert to Qualitative Interpretation' },
  { id: 'convert_to_constructed_numerical', label: 'Convert to Constructed Numerical' },
  { id: 'replace_with_new_original_question', label: 'Replace with New Original Question' },
  { id: 'retain_as_incomplete_template', label: 'Retain Quarantined as Incomplete Template' },
];

const SUPERSESSION_CLASSIFICATIONS: { id: EvidenceSupersessionClassification; label: string }[] = [
  { id: 'no_material_change', label: 'No Material Clinical Change' },
  { id: 'reference_update_only', label: 'Reference Update Only' },
  { id: 'minor_clinical_wording_change', label: 'Minor Clinical Wording Change' },
  { id: 'material_management_change', label: 'Material Management Change (Exam Blocked)' },
  { id: 'potentially_unsafe_or_obsolete', label: 'Potentially Unsafe / Obsolete (Exam Blocked)' },
  { id: 'further_verification_required', label: 'Further Verification Required (Exam Blocked)' },
];

export const UnifiedSpecialistGovernanceView: React.FC = () => {
  const [subTab, setSubTab] = useState<GovernanceSubTab>('backlog');
  const [roleProfile, setRoleProfile] = useState<SpecialistRoleProfile | null>(null);

  const [modalityFilter, setModalityFilter] = useState<ClinicalModalityKey | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<ClinicalReviewPriorityTier | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [backlogItems, setBacklogItems] = useState<UnifiedGovernanceItem[]>([]);
  const [backlogTotal, setBacklogTotal] = useState(0);
  const [selectedItem, setSelectedItem] = useState<UnifiedGovernanceItem | null>(null);
  const [checklistDone, setChecklistDone] = useState(false);
  const [reviewRationale, setReviewRationale] = useState('');

  const [incompleteItems, setIncompleteItems] = useState<IncompleteQuestionQueueItem[]>([]);
  const [incompleteNotesById, setIncompleteNotesById] = useState<Record<string, string>>({});
  const [incompleteStrategyById, setIncompleteStrategyById] = useState<
    Record<string, IncompleteQuestionResolutionStrategy>
  >({});

  const [supersessionItems, setSupersessionItems] = useState<EvidenceSupersessionReviewItem[]>([]);
  const [supersessionNoteByKey, setSupersessionNoteByKey] = useState<Record<string, string>>({});
  const [supersessionClassByKey, setSupersessionClassByKey] = useState<
    Record<string, EvidenceSupersessionClassification>
  >({});

  const [reviewerSpecialty, setReviewerSpecialty] = useState('Consultant Cardiology');
  const [reviewerCredentialNote, setReviewerCredentialNote] = useState('');

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const getToken = async (): Promise<string> => {
    const user = auth.currentUser;
    if (!user) throw new Error('Sign in as an authorised administrator to use Governance Studio.');
    return user.getIdToken();
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const headers = { Authorization: `Bearer ${token}` };
      const params = new URLSearchParams({
        modality: modalityFilter,
        priority: priorityFilter,
        search: searchQuery,
        limit: '40',
        offset: '0',
      });
      const [rRole, rBacklog, rIncomplete, rSuper] = await Promise.all([
        fetch('/api/cardiology/readiness/role-profile', { headers }),
        fetch(`/api/cardiology/governance/backlog?${params.toString()}`, { headers }),
        fetch('/api/cardiology/governance/incomplete-queue', { headers }),
        fetch('/api/cardiology/governance/supersession-queue', { headers }),
      ]);
      if (rRole.ok) setRoleProfile((await rRole.json()) as SpecialistRoleProfile);
      if (rBacklog.ok) {
        const b = (await rBacklog.json()) as {
          totalItems: number;
          filteredCount?: number;
          items: UnifiedGovernanceItem[];
        };
        setBacklogItems(b.items);
        setBacklogTotal(b.filteredCount ?? b.totalItems);
      }
      if (rIncomplete.ok) {
        const inc = (await rIncomplete.json()) as { items: IncompleteQuestionQueueItem[] };
        setIncompleteItems(inc.items);
      }
      if (rSuper.ok) {
        const sup = (await rSuper.json()) as { items: EvidenceSupersessionReviewItem[] };
        setSupersessionItems(sup.items);
      }
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to load governance queues.',
      });
    } finally {
      setLoading(false);
    }
  }, [modalityFilter, priorityFilter, searchQuery]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const handleApplyReviewAction = async (action: SpecialistReviewActionType) => {
    if (!selectedItem) return;
    setBusy(true);
    setFeedback(null);
    try {
      const token = await getToken();
      const res = await fetch('/api/cardiology/governance/review', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: selectedItem.itemId,
          action,
          checklistCompleted: checklistDone,
          rationale: reviewRationale,
        }),
      });
      const data = (await res.json()) as { item?: UnifiedGovernanceItem; error?: string };
      if (!res.ok) throw new Error(data.error || 'Governance action blocked.');
      if (data.item) setSelectedItem(data.item);
      setReviewRationale('');
      setFeedback({ type: 'ok', text: `Recorded "${action.replace(/_/g, ' ')}" for ${selectedItem.itemId}.` });
      await loadAll();
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to apply review action.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleRegisterReviewer = async () => {
    setBusy(true);
    setFeedback(null);
    try {
      const token = await getToken();
      const res = await fetch('/api/cardiology/readiness/reviewers/register', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          specialty: reviewerSpecialty,
          credentialNote: reviewerCredentialNote,
        }),
      });
      const data = (await res.json()) as { profile?: SpecialistRoleProfile; error?: string };
      if (!res.ok) throw new Error(data.error || 'Reviewer registration failed.');
      if (data.profile) setRoleProfile(data.profile);
      setReviewerCredentialNote('');
      setFeedback({ type: 'ok', text: 'Explicit Clinical Reviewer credential registered.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to register clinical reviewer.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleIncompleteDisposition = async (questionId: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      const token = await getToken();
      const strategy = incompleteStrategyById[questionId] || 'retain_as_incomplete_template';
      const notes = incompleteNotesById[questionId] || '';
      const res = await fetch(
        `/api/cardiology/governance/incomplete-queue/${encodeURIComponent(questionId)}/disposition`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ strategy, notes }),
        }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Disposition update failed.');
      setFeedback({ type: 'ok', text: `Recorded resolution disposition for ${questionId}.` });
      await loadAll();
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to record disposition.',
      });
    } finally {
      setBusy(false);
    }
  };

  const handleClassifySupersession = async (artifactKey: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      const token = await getToken();
      const classification = supersessionClassByKey[artifactKey] || 'further_verification_required';
      const proposedCorrection = supersessionNoteByKey[artifactKey] || '';
      const res = await fetch('/api/cardiology/governance/supersession-queue/classify', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ artifactKey, classification, proposedCorrection }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error || 'Classification update failed.');
      setFeedback({ type: 'ok', text: `Classified ${artifactKey} as ${classification.replace(/_/g, ' ')}.` });
      await loadAll();
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to classify supersession artifact.',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              Individual Specialist Review Governance — Zero Bulk Auto-Approval
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1 font-medium text-[#0B1F3A] dark:text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Admin Role: {roleProfile?.isAdministrator ? 'Verified' : 'Not Assigned'}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-[#0B1F3A] dark:text-white">
                <UserCheck
                  className={`h-3.5 w-3.5 ${roleProfile?.isClinicalReviewer ? 'text-emerald-600' : 'text-amber-600'}`}
                />
                Clinical Reviewer Role:{' '}
                {roleProfile?.isClinicalReviewer
                  ? `Active (${roleProfile.reviewerSpecialty || 'Cardiology'})`
                  : 'Not Registered (Required for Clinical Approval)'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'backlog', label: `350-Item Backlog (${backlogTotal})` },
                { id: 'incomplete', label: `Incomplete Queue (${incompleteItems.length})` },
                { id: 'supersession', label: `Evidence Supersession (${supersessionItems.length})` },
                { id: 'roles', label: 'Reviewer Credentials' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  subTab === t.id
                    ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-3 flex items-center gap-2 rounded-lg border p-2.5 text-xs ${
              feedback.type === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
            }`}
          >
            {feedback.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </section>

      {loading && (
        <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-8 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Loading Specialist Governance Backlog...
        </div>
      )}

      {!loading && subTab === 'backlog' && (
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={modalityFilter}
                  onChange={(e) => setModalityFilter(e.target.value as ClinicalModalityKey | 'all')}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <option value="all">All 8 Modalities</option>
                  <option value="ecg">ECG (60)</option>
                  <option value="echo">Echo (60)</option>
                  <option value="angio">Angio (30)</option>
                  <option value="cmr">CMR (30)</option>
                  <option value="ct">CT (30)</option>
                  <option value="haemodynamics">Haemodynamics (30)</option>
                  <option value="integrated">Integrated Cases (60)</option>
                  <option value="evidence">Evidence (50)</option>
                </select>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value as ClinicalReviewPriorityTier | 'all')}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <option value="all">All Priorities (P1–P4)</option>
                  <option value="P1">P1 · Pilot Release Ready</option>
                  <option value="P2">P2 · Evidence Supersession Flagged</option>
                  <option value="P3">P3 · Standard Complete Drafts</option>
                  <option value="P4">P4 · Incomplete Templates</option>
                </select>
              </div>
              <div className="relative mt-2">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by ID, vignette, or topic..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
            </div>

            <div className="max-h-[560px] space-y-2 overflow-y-auto pr-1">
              {backlogItems.map((item) => (
                <button
                  key={item.itemId}
                  type="button"
                  onClick={() => {
                    setSelectedItem(item);
                    setChecklistDone(false);
                  }}
                  className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                    selectedItem?.itemId === item.itemId
                      ? 'border-[#9F1239] bg-rose-50/40 dark:border-rose-600 dark:bg-rose-950/30'
                      : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wide">
                    <span className="text-[#9F1239] dark:text-rose-400">
                      {item.priorityTier} · {item.modality}
                    </span>
                    <span className="text-slate-500">{item.workflowStatus}</span>
                  </div>
                  <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#0B1F3A] dark:text-white">
                    {item.title}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                    <span className="font-mono">{item.itemId}</span>
                    <span>
                      {item.draftCompletenessStatus === 'incomplete_template'
                        ? 'Incomplete Template'
                        : 'Complete Draft'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {selectedItem ? (
              <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[11px] text-slate-500">
                      {selectedItem.itemId} · {selectedItem.modality.toUpperCase()} · {selectedItem.priorityTier}
                    </div>
                    <h3 className="mt-0.5 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                      {selectedItem.title}
                    </h3>
                  </div>
                  <span className="rounded border border-slate-300 px-2 py-0.5 text-[11px] font-semibold dark:border-slate-700">
                    {selectedItem.workflowStatus} · v{selectedItem.version}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  {selectedItem.vignette && (
                    <div>
                      <div className="font-semibold text-slate-700 dark:text-slate-300">Clinical Vignette</div>
                      <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-600 dark:text-slate-300">
                        {selectedItem.vignette}
                      </p>
                    </div>
                  )}

                  {selectedItem.options && selectedItem.options.length > 0 && (
                    <div>
                      <div className="font-semibold text-slate-700 dark:text-slate-300">
                        Options &amp; Correct Answer (Admin/Reviewer Only)
                      </div>
                      <ol className="mt-1 space-y-1">
                        {selectedItem.options.map((opt, idx) => (
                          <li
                            key={idx}
                            className={`rounded border px-2.5 py-1.5 ${
                              idx === selectedItem.correctIndex
                                ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : 'border-slate-200 bg-slate-50/50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300'
                            }`}
                          >
                            {String.fromCharCode(65 + idx)}. {opt}
                            {idx === selectedItem.correctIndex && '  [CORRECT]'}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {(selectedItem.correctAnswerExplanation || selectedItem.clinicalReasoning) && (
                    <div>
                      <div className="font-semibold text-slate-700 dark:text-slate-300">
                        Clinical Explanation &amp; Reasoning
                      </div>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                        {selectedItem.correctAnswerExplanation || selectedItem.clinicalReasoning}
                      </p>
                    </div>
                  )}

                  {selectedItem.guidelineReferenceIds && selectedItem.guidelineReferenceIds.length > 0 && (
                    <div className="text-[11px] text-slate-500">
                      Guideline Refs: {selectedItem.guidelineReferenceIds.join(', ')}
                    </div>
                  )}
                </div>

                <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <label className="flex items-start gap-2 text-xs font-medium text-[#0B1F3A] dark:text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checklistDone}
                      onChange={(e) => setChecklistDone(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 accent-[#9F1239]"
                    />
                    <span>
                      I have individually audited the vignette, options, distractors, calculations,
                      media provenance/de-identification, and current ESC/ACC-AHA citations.
                    </span>
                  </label>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      Documented Clinical / Governance Rationale (Required — min 8 characters)
                    </label>
                    <textarea
                      rows={2}
                      value={reviewRationale}
                      onChange={(e) => setReviewRationale(e.target.value)}
                      placeholder="Record specific clinical review notes or revision instructions..."
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white p-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {REVIEW_ACTIONS.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        disabled={busy || (act.clinicalOnly && !roleProfile?.isClinicalReviewer)}
                        onClick={() => void handleApplyReviewAction(act.id)}
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold disabled:opacity-45 cursor-pointer ${
                          act.id === 'approve'
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                            : act.id === 'reject' || act.id === 'withdraw_published'
                            ? 'border border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                            : 'border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/40 p-8 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/30">
                <ClipboardCheck className="mb-2 h-6 w-6 text-slate-400" />
                Select an individual item from the P1–P4 prioritised backlog to inspect and review.
                <br />
                Bulk &ldquo;Approve All&rdquo; is intentionally prohibited by clinical safety governance.
              </div>
            )}
          </div>
        </div>
      )}

      {!loading && subTab === 'incomplete' && (
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <FileWarning className="h-4 w-4" />
            <span>Dedicated Incomplete Question Resolution Queue ({incompleteItems.length} Templates Quarantined)</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            All {incompleteItems.length} incomplete templates are strictly excluded from learner visibility and
            scored exams. Record an individual resolution strategy below; no synthetic media fabrication is permitted.
          </p>
          <div className="space-y-2.5">
            {incompleteItems.map((item) => (
              <div
                key={item.questionId}
                className="rounded-lg border border-slate-200 p-3.5 text-xs dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono font-semibold text-[#0B1F3A] dark:text-white">
                      {item.questionId}
                    </span>{' '}
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase dark:bg-slate-800">
                      {item.modality}
                    </span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">
                      ({item.category.replace(/_/g, ' ')})
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    Strategy: {item.currentStrategy.replace(/_/g, ' ')}
                  </span>
                </div>
                <div className="mt-1 text-slate-600 dark:text-slate-300">{item.reason}</div>
                <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                  <select
                    value={incompleteStrategyById[item.questionId] || item.currentStrategy}
                    onChange={(e) =>
                      setIncompleteStrategyById((prev) => ({
                        ...prev,
                        [item.questionId]: e.target.value as IncompleteQuestionResolutionStrategy,
                      }))
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    {INCOMPLETE_STRATEGIES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={incompleteNotesById[item.questionId] || ''}
                    onChange={(e) =>
                      setIncompleteNotesById((prev) => ({
                        ...prev,
                        [item.questionId]: e.target.value,
                      }))
                    }
                    placeholder="Documented resolution notes (min 8 chars)..."
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleIncompleteDisposition(item.questionId)}
                    className="rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 cursor-pointer"
                  >
                    Save Disposition
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {!loading && subTab === 'supersession' && (
        <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            <ShieldAlert className="h-4 w-4" />
            <span>Evidence Supersession Review Queue ({supersessionItems.length} Flagged Artifacts)</span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Unreviewed, materially changed, or potentially obsolete artifacts remain automatically blocked from
            examination release until individually classified and approved by a Clinical Reviewer.
          </p>
          <div className="space-y-2.5">
            {supersessionItems.map((item) => (
              <div
                key={item.artifactKey}
                className="rounded-lg border border-slate-200 p-3.5 text-xs dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    {item.artifactLabel}{' '}
                    <span className="font-mono text-[10px] text-slate-500">({item.artifactKey})</span>
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                      item.examinationBlocked
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    }`}
                  >
                    {item.examinationBlocked ? 'Exam Blocked' : 'Exam Eligible (After Review)'}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  Source: <strong>{item.existingEvidenceSourceTitle}</strong>
                  {item.supersedingDocumentTitle ? ` → Superseded by: ${item.supersedingDocumentTitle}` : ''}
                </div>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                  <select
                    value={supersessionClassByKey[item.artifactKey] || item.classification}
                    onChange={(e) =>
                      setSupersessionClassByKey((prev) => ({
                        ...prev,
                        [item.artifactKey]: e.target.value as EvidenceSupersessionClassification,
                      }))
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="unreviewed">Unreviewed (Blocked)</option>
                    {SUPERSESSION_CLASSIFICATIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={supersessionNoteByKey[item.artifactKey] || ''}
                    onChange={(e) =>
                      setSupersessionNoteByKey((prev) => ({
                        ...prev,
                        [item.artifactKey]: e.target.value,
                      }))
                    }
                    placeholder="Proposed correction or clinical impact note..."
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleClassifySupersession(item.artifactKey)}
                    className="rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 cursor-pointer"
                  >
                    Record Classification
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {!loading && subTab === 'roles' && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Separate Administrator vs Clinical Reviewer Role Registration
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Administrator status alone does not grant Clinical Reviewer approval privileges. Register an
            explicit Cardiology specialist credential below to enable individual clinical approvals.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                Clinical Specialty / Subspecialty
              </label>
              <input
                type="text"
                value={reviewerSpecialty}
                onChange={(e) => setReviewerSpecialty(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                Verifiable Clinical Credential / Registration Note (min 8 chars)
              </label>
              <input
                type="text"
                value={reviewerCredentialNote}
                onChange={(e) => setReviewerCredentialNote(e.target.value)}
                placeholder="e.g. Consultant Cardiologist, GMC/FRCP/ESC Board Certified"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
              />
            </div>
          </div>
          <button
            type="button"
            disabled={busy || reviewerCredentialNote.trim().length < 8}
            onClick={() => void handleRegisterReviewer()}
            className="mt-4 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700 cursor-pointer"
          >
            Register Explicit Clinical Reviewer Credential
          </button>
        </section>
      )}
    </div>
  );
};
