import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Eye,
  FileCheck2,
  Loader2,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { INTEGRATED_100_QUESTION_BLUEPRINT } from '../../data/integratedCasesCurriculum';
import type {
  CardiologyContentWorkflowStatus,
  CardiologyQuestionDifficulty,
} from '../../types/cardiology';
import {
  INTEGRATED_TYPE_A_DISCLOSURE,
  INTEGRATED_TYPE_B_DISCLOSURE,
  INTEGRATED_TYPE_C_DISCLOSURE,
  type IntegratedCaseAuthenticityType,
  type IntegratedCaseQuestion,
  type IntegratedClinicalCase,
  type IntegratedCurriculumCategory,
  type IntegratedReadinessMetrics,
  type IntegratedSpecialistChecklist,
  type PublicationDependencyCheck,
} from '../../types/integratedClinicalCases';
import {
  seedAndVerifyIntegratedCasesFirestoreCatalog,
  type IntegratedFirestoreSeedReport,
} from '../../utils/integratedCasesFirestore';

type AdminCaseRow = IntegratedClinicalCase & {
  dependencyChecks: PublicationDependencyCheck[];
  publicationEligibility: { eligible: boolean; blockers: string[] };
  timelineValidation: { valid: boolean; errors: string[] };
};

type AdminQuestionRow = IntegratedCaseQuestion & {
  publicationEligibility: { eligible: boolean; blockers: string[] };
};

const WORKFLOW_ACTIONS: CardiologyContentWorkflowStatus[] = [
  'Draft',
  'Evidence Verification',
  'Specialist Review',
  'Approved',
  'Published',
  'Returned for Revision',
  'Withdrawn',
];

const CHECKLIST_LABELS: Array<{ key: keyof IntegratedSpecialistChecklist; label: string }> = [
  { key: 'clinicalPlausibilityVerified', label: 'Clinical plausibility verified' },
  { key: 'timelineConsistencyVerified', label: 'Chronological timeline consistency verified' },
  { key: 'investigationAppropriatenessVerified', label: 'Investigation appropriateness verified' },
  { key: 'diagnosticAccuracyVerified', label: 'Diagnostic accuracy verified' },
  { key: 'numericalAccuracyVerified', label: 'Numerical/unit calculations verified' },
  { key: 'clinicalManagementVerified', label: 'Clinical management alignment verified' },
  { key: 'guidelineApplicabilityVerified', label: 'ESC & ACC/AHA guideline citations verified' },
  { key: 'primaryStudyApplicabilityVerified', label: 'Landmark study citations verified' },
  { key: 'samePatientLinkageVerified', label: 'Same-patient linkage truthfulness verified' },
  { key: 'constructedDisclosureVerified', label: 'Mandatory verbatim disclosure verified' },
  { key: 'mediaAttributionVerified', label: 'Referenced media attribution verified' },
  { key: 'questionClarityVerified', label: 'Question stem & distractor clarity verified' },
  { key: 'singleBestAnswerVerified', label: 'Single best answer validity verified' },
  { key: 'stageProgressionVerified', label: 'Sequential stage progression verified' },
  { key: 'noPrematureAnswerLeakageVerified', label: 'Zero premature answer leakage verified' },
];

interface IntegratedCaseAdminStudioProps {
  onLaunchAdminPreview?: (caseId: string) => void;
}

export const IntegratedCaseAdminStudio: React.FC<IntegratedCaseAdminStudioProps> = ({
  onLaunchAdminPreview,
}) => {
  const { user, isAdmin } = useCardiology();
  const [subTab, setSubTab] = useState<'cases' | 'questions' | 'author' | 'seeding'>('cases');
  const [cases, setCases] = useState<AdminCaseRow[]>([]);
  const [questions, setQuestions] = useState<AdminQuestionRow[]>([]);
  const [readiness, setReadiness] = useState<IntegratedReadinessMetrics | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [questionFilter, setQuestionFilter] = useState<'all' | 'complete_draft' | 'incomplete_template'>('all');

  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Author new case state
  const [newAuthType, setNewAuthType] = useState<IntegratedCaseAuthenticityType>(
    'constructed_multimodality'
  );
  const [newSamePatientConfirmed, setNewSamePatientConfirmed] = useState(false);
  const [newDiagTitle, setNewDiagTitle] = useState('');
  const [newLearnerTitle, setNewLearnerTitle] = useState('');
  const [newCategory, setNewCategory] = useState<IntegratedCurriculumCategory>(
    INTEGRATED_100_QUESTION_BLUEPRINT[0].category
  );
  const [newDifficulty, setNewDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [newPresentation, setNewPresentation] = useState('');

  // Firestore seeding state
  const [seedReport, setSeedReport] = useState<IntegratedFirestoreSeedReport | null>(null);
  const [seedingBusy, setSeedingBusy] = useState(false);

  const fetchAdminData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };
      const [cResp, qResp] = await Promise.all([
        fetch('/api/cardiology/admin/integrated-cases', { headers }),
        fetch('/api/cardiology/admin/integrated-questions', { headers }),
      ]);
      const cJson = (await cResp.json()) as {
        cases?: AdminCaseRow[];
        readiness?: IntegratedReadinessMetrics;
        error?: string;
      };
      const qJson = (await qResp.json()) as {
        questions?: AdminQuestionRow[];
        error?: string;
      };
      if (!cResp.ok) throw new Error(cJson.error || `Cases HTTP ${cResp.status}`);
      if (!qResp.ok) throw new Error(qJson.error || `Questions HTTP ${qResp.status}`);

      setCases(cJson.cases ?? []);
      setQuestions(qJson.questions ?? []);
      if (cJson.readiness) setReadiness(cJson.readiness);
      if ((cJson.cases ?? []).length > 0 && !selectedCaseId) {
        setSelectedCaseId(cJson.cases![0].id);
      }
      if ((qJson.questions ?? []).length > 0 && !selectedQuestionId) {
        setSelectedQuestionId(qJson.questions![0].id);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load integrated clinical case studio.'
      );
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, selectedCaseId, selectedQuestionId]);

  useEffect(() => {
    void fetchAdminData();
  }, [fetchAdminData]);

  const selectedCase = useMemo(
    () => cases.find((c) => c.id === selectedCaseId) ?? null,
    [cases, selectedCaseId]
  );

  const filteredQuestions = useMemo(() => {
    if (questionFilter === 'all') return questions;
    return questions.filter((q) => q.draftCompletenessStatus === questionFilter);
  }, [questions, questionFilter]);

  const selectedQuestion = useMemo(
    () => filteredQuestions.find((q) => q.id === selectedQuestionId) ?? filteredQuestions[0] ?? null,
    [filteredQuestions, selectedQuestionId]
  );

  const patchCase = async (caseId: string, body: Record<string, unknown>, successMsg: string) => {
    if (!user) return;
    setBusyAction(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch(`/api/cardiology/admin/integrated-cases/${encodeURIComponent(caseId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(body),
      });
      const data = (await resp.json()) as { error?: string };
      if (!resp.ok) throw new Error(data.error || `Case update blocked (HTTP ${resp.status})`);
      setFeedback(successMsg);
      await fetchAdminData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Case update failed.');
    } finally {
      setBusyAction(false);
    }
  };

  const patchQuestion = async (
    questionId: string,
    body: Record<string, unknown>,
    successMsg: string
  ) => {
    if (!user) return;
    setBusyAction(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch(
        `/api/cardiology/admin/integrated-questions/${encodeURIComponent(questionId)}`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(body),
        }
      );
      const data = (await resp.json()) as { error?: string };
      if (!resp.ok) throw new Error(data.error || `Question update blocked (HTTP ${resp.status})`);
      setFeedback(successMsg);
      await fetchAdminData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Question update failed.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleCreateCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setBusyAction(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/cardiology/admin/integrated-cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          authenticityType: newAuthType,
          samePatientLinkageConfirmed:
            newAuthType === 'authentic_longitudinal' ? newSamePatientConfirmed : false,
          diagnosticTitle: newDiagTitle,
          learnerSafeTitle: newLearnerTitle,
          curriculumCategory: newCategory,
          difficulty: newDifficulty,
          clinicalPresentation: newPresentation,
          learningObjectives: ['Synthesise multimodality findings across sequential clinical stages.'],
          isAcuteScenario: true,
          isLongitudinalScenario: true,
        }),
      });
      const data = (await resp.json()) as { record?: IntegratedClinicalCase; error?: string };
      if (!resp.ok || !data.record) {
        throw new Error(data.error || `Create case failed (HTTP ${resp.status})`);
      }
      setFeedback(`Created unpublished draft case ${data.record.caseCode}.`);
      setNewDiagTitle('');
      setNewLearnerTitle('');
      setNewPresentation('');
      await fetchAdminData();
      setSelectedCaseId(data.record.id);
      setSubTab('cases');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create case.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleSeedFirestore = async () => {
    if (!user || !isAdmin || seedingBusy) return;
    setSeedingBusy(true);
    setError(null);
    const result = await seedAndVerifyIntegratedCasesFirestoreCatalog({
      adminUid: user.uid,
      adminEmail: user.email || '',
      cases,
      questions,
    });
    setSeedReport(result);
    setSeedingBusy(false);
  };

  if (!isAdmin) {
    return (
      <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-5 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-3">
        <ShieldAlert className="h-5 w-5 shrink-0" />
        Administrator privileges are required to access the Integrated Clinical Case Authoring &
        Governance Studio.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            Phase 5E Integrated Clinical Cases — Specialist Governance & Authoring Studio
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All 15 integrated scenarios and 60 linked pilot questions remain strictly unpublished
            Drafts until cross-modality publication dependencies and all 15 specialist checklist
            items pass.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void fetchAdminData()}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Catalog
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'cases', label: `Cases & Dependencies (${cases.length})` },
          { id: 'questions', label: `Linked Questions (${questions.length} / 100 Blueprint)` },
          { id: 'author', label: 'Create Draft Case' },
          { id: 'seeding', label: 'Firestore Seeding & Readback' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id as typeof subTab)}
            className={`min-h-[40px] rounded-md border px-3.5 py-1.5 text-xs font-medium ${
              subTab === tab.id
                ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-md border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-900 dark:text-rose-200">
          {error}
        </div>
      )}
      {feedback && (
        <div className="rounded-md border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-3 text-xs text-emerald-900 dark:text-emerald-200">
          {feedback}
        </div>
      )}

      {/* TAB 1: CASES & CROSS-MODALITY DEPENDENCIES */}
      {subTab === 'cases' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 max-h-[680px] overflow-y-auto">
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                className={`w-full p-3.5 text-left text-xs transition-colors ${
                  selectedCaseId === c.id
                    ? 'bg-slate-100 dark:bg-slate-800'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900 dark:text-white">{c.caseCode}</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {c.workflowStatus} · {c.published ? 'Published' : 'Unpublished'}
                  </span>
                </div>
                <p className="font-medium text-slate-700 dark:text-slate-200 mt-0.5 line-clamp-1">
                  {c.diagnosticTitle}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {c.authenticityType} · {c.dependencyChecks.filter((d) => !d.eligibleForExam).length}{' '}
                  blocked media deps
                </p>
              </button>
            ))}
          </div>

          {selectedCase && (
            <div className="xl:col-span-2 space-y-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {selectedCase.caseCode} · v{selectedCase.version} · {selectedCase.authenticityType}
                    </p>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                      {selectedCase.diagnosticTitle}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Learner-Safe Title: {selectedCase.learnerSafeTitle}
                    </p>
                  </div>
                  {onLaunchAdminPreview && (
                    <button
                      type="button"
                      onClick={() => onLaunchAdminPreview(selectedCase.id)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-slate-900 dark:bg-white px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-900"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Launch Admin Preview
                    </button>
                  )}
                </div>

                {/* Publication Eligibility Gate */}
                <div
                  className={`rounded-md border p-3.5 text-xs space-y-1.5 ${
                    selectedCase.publicationEligibility.eligible
                      ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <p className="font-semibold flex items-center gap-1.5">
                    {selectedCase.publicationEligibility.eligible ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                    Publication Gate:{' '}
                    {selectedCase.publicationEligibility.eligible
                      ? 'Eligible for Specialist Publication'
                      : `Blocked (${selectedCase.publicationEligibility.blockers.length} unresolved gates)`}
                  </p>
                  {selectedCase.publicationEligibility.blockers.length > 0 && (
                    <ul className="list-disc pl-4 space-y-0.5">
                      {selectedCase.publicationEligibility.blockers.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Cross-Modality Dependency Inspector */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Cross-Modality Media Publication Dependencies (
                    {selectedCase.dependencyChecks.length})
                  </p>
                  <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 dark:bg-slate-800/50 text-[11px] text-slate-500 dark:text-slate-400">
                        <tr>
                          <th className="p-2">Modality</th>
                          <th className="p-2">Source Case / Asset</th>
                          <th className="p-2">Exists</th>
                          <th className="p-2">Source Published</th>
                          <th className="p-2">Blocker</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {selectedCase.dependencyChecks.map((dep) => (
                          <tr key={dep.refId}>
                            <td className="p-2 font-medium">{dep.modality}</td>
                            <td className="p-2 font-mono text-[11px]">
                              {dep.sourceCaseId} / {dep.sourceAssetId}
                            </td>
                            <td className="p-2">{dep.assetExists ? 'Yes' : 'Missing'}</td>
                            <td className="p-2">
                              {dep.sourceCasePublished ? 'Published' : 'Unpublished'}
                            </td>
                            <td className="p-2 text-amber-700 dark:text-amber-300">
                              {dep.blockerReason || 'Clear'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 15-Item Specialist Checklist */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Mandatory 15-Item Specialist Review Checklist
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                    {CHECKLIST_LABELS.map((item) => {
                      const checked = selectedCase.reviewChecklist[item.key];
                      return (
                        <label
                          key={item.key}
                          className="flex items-center gap-2 rounded border border-slate-100 dark:border-slate-800 px-2.5 py-1.5 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            disabled={busyAction}
                            checked={checked}
                            onChange={(e) =>
                              void patchCase(
                                selectedCase.id,
                                { reviewChecklist: { [item.key]: e.target.checked } },
                                `Updated checklist item "${item.label}" for ${selectedCase.caseCode}.`
                              )
                            }
                            className="h-3.5 w-3.5"
                          />
                          <span className="text-slate-700 dark:text-slate-200">{item.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Workflow Transition Buttons */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {WORKFLOW_ACTIONS.map((status) => (
                    <button
                      key={status}
                      type="button"
                      disabled={busyAction || selectedCase.workflowStatus === status}
                      onClick={() =>
                        void patchCase(
                          selectedCase.id,
                          { workflowStatus: status },
                          `Transitioned ${selectedCase.caseCode} to ${status}.`
                        )
                      }
                      className="min-h-[38px] rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                    >
                      Set: {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: LINKED QUESTIONS */}
      {subTab === 'questions' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {(
              [
                { id: 'all', label: `All (${questions.length})` },
                {
                  id: 'complete_draft',
                  label: `Complete Drafts (${questions.filter((q) => q.draftCompletenessStatus === 'complete_draft').length})`,
                },
                {
                  id: 'incomplete_template',
                  label: `Incomplete Templates (${questions.filter((q) => q.draftCompletenessStatus === 'incomplete_template').length})`,
                },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setQuestionFilter(f.id)}
                className={`rounded-md border px-3 py-1.5 font-medium ${
                  questionFilter === f.id
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 max-h-[600px] overflow-y-auto">
              {filteredQuestions.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedQuestionId(q.id)}
                  className={`w-full p-3 text-left text-xs ${
                    selectedQuestion?.id === q.id
                      ? 'bg-slate-100 dark:bg-slate-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {q.learnerSafeCode} · {q.integratedCaseCode}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {q.draftCompletenessStatus === 'incomplete_template'
                        ? 'Incomplete Template'
                        : q.workflowStatus}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 line-clamp-1 mt-0.5">
                    {q.diagnosticTitle}
                  </p>
                </button>
              ))}
            </div>

            {selectedQuestion && (
              <div className="xl:col-span-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4 text-xs">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {selectedQuestion.learnerSafeCode} · Stage {selectedQuestion.stageNumber} ·{' '}
                    {selectedQuestion.difficulty} · {selectedQuestion.draftCompletenessStatus}
                  </p>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                    {selectedQuestion.diagnosticTitle}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-200 mt-2 leading-relaxed">
                    {selectedQuestion.stem}
                  </p>
                </div>

                <div className="space-y-1">
                  {selectedQuestion.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className={`rounded border px-3 py-1.5 ${
                        idx === selectedQuestion.correctIndex
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30 font-semibold'
                          : 'border-slate-100 dark:border-slate-800'
                      }`}
                    >
                      {['A', 'B', 'C', 'D', 'E'][idx]}. {opt}
                    </div>
                  ))}
                </div>

                {!selectedQuestion.publicationEligibility.eligible && (
                  <div className="rounded-md border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-amber-900 dark:text-amber-200">
                    <p className="font-semibold">Question Publication Blockers:</p>
                    <ul className="list-disc pl-4 mt-1 space-y-0.5">
                      {selectedQuestion.publicationEligibility.blockers.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {WORKFLOW_ACTIONS.map((status) => (
                    <button
                      key={status}
                      type="button"
                      disabled={busyAction || selectedQuestion.workflowStatus === status}
                      onClick={() =>
                        void patchQuestion(
                          selectedQuestion.id,
                          { workflowStatus: status },
                          `Transitioned ${selectedQuestion.learnerSafeCode} to ${status}.`
                        )
                      }
                      className="min-h-[36px] rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1 text-xs font-medium text-slate-800 dark:text-slate-200 disabled:opacity-40"
                    >
                      Set: {status}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: AUTHOR NEW DRAFT CASE */}
      {subTab === 'author' && (
        <form
          onSubmit={(e) => void handleCreateCase(e)}
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4 max-w-3xl text-xs"
        >
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Author New Integrated Clinical Case Draft (Strictly Unpublished)
          </h4>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700 dark:text-slate-200 block">
              Authenticity Tier (Enforces Verbatim Disclosure)
            </label>
            <select
              value={newAuthType}
              onChange={(e) => setNewAuthType(e.target.value as IntegratedCaseAuthenticityType)}
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
            >
              <option value="constructed_multimodality">
                Type B — Constructed Multimodality Case Referencing Authentic Assets
              </option>
              <option value="fully_constructed">
                Type C — Fully Constructed Educational Case
              </option>
              <option value="authentic_longitudinal">
                Type A — Authentic Source-Confirmed Same-Patient Longitudinal Case
              </option>
            </select>
            <p className="rounded bg-amber-50 dark:bg-amber-950/30 p-2.5 text-[11px] text-amber-900 dark:text-amber-200">
              Mandatory Disclosure:{' '}
              {newAuthType === 'authentic_longitudinal'
                ? INTEGRATED_TYPE_A_DISCLOSURE
                : newAuthType === 'constructed_multimodality'
                  ? INTEGRATED_TYPE_B_DISCLOSURE
                  : INTEGRATED_TYPE_C_DISCLOSURE}
            </p>
            {newAuthType === 'authentic_longitudinal' && (
              <label className="inline-flex items-center gap-2 pt-1 text-slate-700 dark:text-slate-200">
                <input
                  type="checkbox"
                  checked={newSamePatientConfirmed}
                  onChange={(e) => setNewSamePatientConfirmed(e.target.checked)}
                />
                Confirm source-verified same-patient linkage across all linked modalities
              </label>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold block mb-1">Protected Diagnostic Title</label>
              <input
                required
                value={newDiagTitle}
                onChange={(e) => setNewDiagTitle(e.target.value)}
                placeholder="e.g., Acute Anterior STEMI with Cardiogenic Shock"
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Spoiler-Free Learner Title</label>
              <input
                required
                value={newLearnerTitle}
                onChange={(e) => setNewLearnerTitle(e.target.value)}
                placeholder="e.g., Acute Chest Pain and Hypotension"
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="font-semibold block mb-1">Curriculum Category</label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as IntegratedCurriculumCategory)}
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              >
                {INTEGRATED_100_QUESTION_BLUEPRINT.map((b) => (
                  <option key={b.category} value={b.category}>
                    {b.category}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold block mb-1">Difficulty</label>
              <select
                value={newDifficulty}
                onChange={(e) => setNewDifficulty(e.target.value as CardiologyQuestionDifficulty)}
                className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
              >
                <option value="Foundation">Foundation</option>
                <option value="Advanced">Advanced</option>
                <option value="Specialist / Board Examination">
                  Specialist / Board Examination
                </option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-1">Stage 1 Clinical Presentation</label>
            <textarea
              required
              rows={3}
              value={newPresentation}
              onChange={(e) => setNewPresentation(e.target.value)}
              placeholder="Enter initial patient presentation without revealing the final diagnosis..."
              className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2"
            />
          </div>

          <button
            type="submit"
            disabled={busyAction}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-900 dark:bg-white px-5 py-2 text-xs font-semibold text-white dark:text-slate-900 disabled:opacity-40"
          >
            {busyAction && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Create Unpublished Draft Case
          </button>
        </form>
      )}

      {/* TAB 4: FIRESTORE SEEDING & READBACK */}
      {subTab === 'seeding' && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Database className="h-4 w-4" />
                Client-Authenticated Firestore Seeding & Authoritative Server Readback
              </h4>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                Writes strictly unpublished Drafts into{' '}
                <code className="font-mono">cardio_integrated_cases</code> ({cases.length} cases)
                and <code className="font-mono">cardio_questions</code> ({questions.length}{' '}
                integrated questions) on dedicated database{' '}
                <code className="font-mono">
                  ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb
                </code>
                , preserving any existing specialist-reviewed documents and verifying counts via{' '}
                <code className="font-mono">getDocsFromServer</code>.
              </p>
            </div>
            <button
              type="button"
              disabled={seedingBusy || cases.length === 0}
              onClick={() => void handleSeedFirestore()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 disabled:opacity-40"
            >
              {seedingBusy ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileCheck2 className="h-4 w-4" />
              )}
              Seed & Verify in Firestore
            </button>
          </div>

          {readiness && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
              <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                <span className="text-[11px] text-slate-500 block">Server Draft Cases</span>
                <span className="text-base font-semibold text-slate-900 dark:text-white">
                  {readiness.totalIntegratedCases}
                </span>
              </div>
              <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                <span className="text-[11px] text-slate-500 block">Server Pilot Questions</span>
                <span className="text-base font-semibold text-slate-900 dark:text-white">
                  {readiness.authoredQuestions} / {readiness.blueprintTargetQuestions}
                </span>
              </div>
              <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                <span className="text-[11px] text-slate-500 block">Published Cases / Qs</span>
                <span className="text-base font-semibold text-slate-900 dark:text-white">
                  {readiness.publishedCases} / {readiness.publishedQuestions}
                </span>
              </div>
              <div className="rounded border border-slate-200 dark:border-slate-800 p-3">
                <span className="text-[11px] text-slate-500 block">Unresolved Media Deps</span>
                <span className="text-base font-semibold text-amber-700 dark:text-amber-400">
                  {readiness.unresolvedPublicationDependencies}
                </span>
              </div>
            </div>
          )}

          {seedReport && (
            <div
              className={`rounded-md border p-4 space-y-1.5 ${
                seedReport.state === 'verified'
                  ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                  : 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
              }`}
            >
              <p className="font-semibold">
                Seeding Status: {seedReport.state.toUpperCase()} ({seedReport.seededAtIso})
              </p>
              <p className="tabular-nums">
                Cases Written: {seedReport.casesWritten} · Preserved: {seedReport.casesPreserved} ·
                Server Readback: {seedReport.readbackCasesCount}
              </p>
              <p className="tabular-nums">
                Questions Written: {seedReport.questionsWritten} · Preserved:{' '}
                {seedReport.questionsPreserved} · Server Readback:{' '}
                {seedReport.readbackQuestionsCount}
              </p>
              <p className="tabular-nums">
                Published Learner Projections — Cases: {seedReport.learnerCasesReadbackCount} ·
                Questions: {seedReport.learnerQuestionsReadbackCount}
              </p>
              {seedReport.errors.length > 0 && (
                <p className="text-rose-700 dark:text-rose-300">{seedReport.errors.join(' | ')}</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
