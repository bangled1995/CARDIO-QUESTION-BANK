import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileCheck2,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import type {
  HaemodynamicClinicalCase,
  HaemodynamicPilotQuestion,
} from '../../types/haemodynamics';
import {
  seedAndVerifyHaemodynamicsFirestoreCatalog,
  type HaemoFirestoreSeedReport,
} from '../../utils/haemodynamicsFirestore';
import { InteractiveHaemodynamicViewer } from './InteractiveHaemodynamicViewer';

export const HaemodynamicAdminStudio: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [subTab, setSubTab] = useState<'cases' | 'questions' | 'seeding'>('cases');

  const [cases, setCases] = useState<HaemodynamicClinicalCase[]>([]);
  const [questions, setQuestions] = useState<HaemodynamicPilotQuestion[]>([]);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [busyAction, setBusyAction] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [seedReport, setSeedReport] = useState<HaemoFirestoreSeedReport | null>(null);
  const [seedingBusy, setSeedingBusy] = useState(false);

  const fetchAdminData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };
      const [cResp, qResp] = await Promise.all([
        fetch('/api/cardiology/admin/haemodynamics-cases', { headers }),
        fetch('/api/cardiology/admin/haemodynamics-questions', { headers }),
      ]);
      const cJson = (await cResp.json()) as { cases?: HaemodynamicClinicalCase[]; error?: string };
      const qJson = (await qResp.json()) as {
        questions?: HaemodynamicPilotQuestion[];
        error?: string;
      };
      if (!cResp.ok) throw new Error(cJson.error || `Cases HTTP ${cResp.status}`);
      if (!qResp.ok) throw new Error(qJson.error || `Questions HTTP ${qResp.status}`);
      setCases(cJson.cases ?? []);
      setQuestions(qJson.questions ?? []);
      if ((cJson.cases ?? []).length > 0 && !selectedCaseId) {
        setSelectedCaseId(cJson.cases![0].id);
      }
      if ((qJson.questions ?? []).length > 0 && !selectedQuestionId) {
        setSelectedQuestionId(qJson.questions![0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admin haemodynamics studio.');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, selectedCaseId, selectedQuestionId]);

  useEffect(() => {
    void fetchAdminData();
  }, [fetchAdminData]);

  const selectedCase = cases.find((c) => c.id === selectedCaseId) ?? null;
  const selectedQuestion = questions.find((q) => q.id === selectedQuestionId) ?? null;

  const handleTransitionCase = async (targetStatus: string) => {
    if (!user || !selectedCase) return;
    setBusyAction(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch(
        `/api/cardiology/admin/haemodynamics-cases/${encodeURIComponent(selectedCase.id)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ workflowStatus: targetStatus }),
        }
      );
      const data = (await resp.json()) as { record?: HaemodynamicClinicalCase; error?: string };
      if (!resp.ok) throw new Error(data.error || `Transition blocked (HTTP ${resp.status})`);
      setFeedback(`Case ${selectedCase.caseCode} transitioned to ${data.record?.workflowStatus}.`);
      await fetchAdminData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Case workflow transition failed.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleTransitionQuestion = async (targetStatus: string) => {
    if (!user || !selectedQuestion) return;
    setBusyAction(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch(
        `/api/cardiology/admin/haemodynamics-questions/${encodeURIComponent(selectedQuestion.id)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ workflowStatus: targetStatus }),
        }
      );
      const data = (await resp.json()) as {
        record?: HaemodynamicPilotQuestion;
        error?: string;
      };
      if (!resp.ok) throw new Error(data.error || `Transition blocked (HTTP ${resp.status})`);
      setFeedback(
        `Question ${selectedQuestion.learnerSafeCode} transitioned to ${data.record?.workflowStatus}.`
      );
      await fetchAdminData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Question workflow transition failed.');
    } finally {
      setBusyAction(false);
    }
  };

  const handleSeedFirestore = async () => {
    if (!user || !isAdmin) return;
    setSeedingBusy(true);
    setError(null);
    setFeedback(null);
    try {
      const report = await seedAndVerifyHaemodynamicsFirestoreCatalog({
        adminUid: user.uid,
        adminEmail: user.email || 'admin',
        cases,
        questions,
      });
      setSeedReport(report);
      if (report.state === 'verified') {
        setFeedback(
          `Verified via getDocsFromServer: ${report.readbackCasesCount} cases (${report.casesWritten} written, ${report.casesPreserved} preserved) and ${report.readbackQuestionsCount} haemodynamics questions (${report.questionsWritten} written, ${report.questionsPreserved} preserved) in Cardiology Firestore.`
        );
      } else if (report.errors.length > 0) {
        setError(report.errors.join(' '));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Firestore seeding failed.');
    } finally {
      setSeedingBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Studio Header & Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Phase 5D Specialist Governance Studio
          </div>
          <h2 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Invasive Haemodynamics Media, Question &amp; Firestore Studio
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'cases', label: `Clinical Cases (${cases.length})` },
              { id: 'questions', label: `30-Question Pilot (${questions.length})` },
              { id: 'seeding', label: 'Firestore Seeding & Readback' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                subTab === tab.id
                  ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => void fetchAdminData()}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* SUBTAB 1: CLINICAL CASES */}
      {subTab === 'cases' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <aside className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-4 space-y-2">
            {cases.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCaseId(c.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs cursor-pointer ${
                  selectedCaseId === c.id
                    ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800'
                }`}
              >
                <div className="flex justify-between font-mono text-[10px] text-[#9F1239] dark:text-rose-400">
                  <span>{c.caseCode}</span>
                  <span>{c.workflowStatus} · {c.published ? 'PUBLISHED' : 'UNPUBLISHED'}</span>
                </div>
                <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-white">
                  {c.diagnosticTitle}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {c.mediaAssets.length} asset(s) · {c.provenance.exactLicence}
                </div>
              </button>
            ))}
          </aside>

          <div className="lg:col-span-8 space-y-4">
            {selectedCase ? (
              <>
                <InteractiveHaemodynamicViewer
                  initialMode="clinical_media"
                  clinicalCase={selectedCase}
                  isAdminPreview
                />
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {selectedCase.diagnosticTitle}
                    </h3>
                    <span className="font-mono text-[11px] text-[#9F1239] dark:text-rose-400">
                      {selectedCase.workflowStatus} · v{selectedCase.version}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong>Provenance:</strong> {selectedCase.provenance.authorAttribution} —{' '}
                    {selectedCase.provenance.publicationTitle} ({selectedCase.provenance.exactLicence})
                  </p>
                  <p className="text-slate-700 dark:text-slate-300">
                    <strong>Source Findings:</strong> {selectedCase.sourceFindings}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                    {(['Evidence Verification', 'Specialist Review', 'Approved', 'Published', 'Returned for Revision'] as const).map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          disabled={busyAction}
                          onClick={() => void handleTransitionCase(st)}
                          className="min-h-[38px] rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 cursor-pointer"
                        >
                          → {st}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                Select a clinical case to review provenance, protected media, and governance controls.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: 30-QUESTION PILOT */}
      {subTab === 'questions' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <aside className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-5 max-h-[600px] overflow-y-auto space-y-2">
            {questions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => setSelectedQuestionId(q.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs cursor-pointer ${
                  selectedQuestionId === q.id
                    ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                    : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800'
                }`}
              >
                <div className="flex justify-between font-mono text-[10px] text-[#9F1239] dark:text-rose-400">
                  <span>{q.learnerSafeCode}</span>
                  <span>{q.draftCompletenessStatus} · {q.workflowStatus}</span>
                </div>
                <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-white">
                  {q.diagnosticTitle}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {q.haemodynamicsDomain} · {q.difficulty} · Key: {String.fromCharCode(65 + q.correctIndex)}
                </div>
              </button>
            ))}
          </aside>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-7 space-y-3 text-xs">
            {selectedQuestion ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold text-[#9F1239] dark:text-rose-400">
                    {selectedQuestion.learnerSafeCode} · {selectedQuestion.workflowStatus} · {selectedQuestion.draftCompletenessStatus}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    Linked Case: {selectedQuestion.linkedHaemodynamicsCaseCode || 'None'}
                  </span>
                </div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {selectedQuestion.diagnosticTitle}
                </h3>
                <p className="whitespace-pre-line text-slate-700 dark:text-slate-300">
                  {selectedQuestion.clinicalVignette}
                </p>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50 space-y-1">
                  {selectedQuestion.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className={idx === selectedQuestion.correctIndex ? 'font-bold text-emerald-700 dark:text-emerald-400' : ''}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </div>
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong>Rationale:</strong> {selectedQuestion.correctAnswerExplanation}
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                  {(['Evidence Verification', 'Specialist Review', 'Approved', 'Published', 'Returned for Revision'] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        disabled={busyAction}
                        onClick={() => void handleTransitionQuestion(st)}
                        className="min-h-[38px] rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 cursor-pointer"
                      >
                        → {st}
                      </button>
                    )
                  )}
                </div>
              </>
            ) : (
              <div className="py-12 text-center text-slate-500">Select a pilot question to inspect.</div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 3: CLIENT-AUTHENTICATED FIRESTORE SEEDING & READBACK */}
      {subTab === 'seeding' && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] space-y-4 text-xs">
          <div className="flex items-start gap-3">
            <Database className="mt-0.5 h-5 w-5 text-[#9F1239]" />
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                Idempotent Client-Authenticated Firestore Seeding &amp; Server Readback
              </h3>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                Writes unpublished Draft haemodynamics cases into <code className="font-mono">cardio_haemodynamics_cases</code> and pilot questions into <code className="font-mono">cardio_questions</code> (strictly preserving any existing specialist-edited documents), then verifies counts via authoritative <code className="font-mono">getDocsFromServer</code> readback.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={seedingBusy || cases.length === 0}
            onClick={() => void handleSeedFirestore()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700 cursor-pointer"
          >
            {seedingBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileCheck2 className="h-4 w-4" />}
            <span>Seed &amp; Verify Phase 5D Catalog in Cardiology Firestore</span>
          </button>

          {seedReport && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50 space-y-1.5 font-mono text-[11px]">
              <div className="flex items-center gap-1.5 font-sans font-bold text-xs text-[#0B1F3A] dark:text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Readback Verification Status: {seedReport.state.toUpperCase()}</span>
              </div>
              <div>Cases written: {seedReport.casesWritten} · Preserved: {seedReport.casesPreserved} · Server readback: {seedReport.readbackCasesCount}</div>
              <div>Questions written: {seedReport.questionsWritten} · Preserved: {seedReport.questionsPreserved} · Server readback: {seedReport.readbackQuestionsCount}</div>
              <div>Published cases: {seedReport.publishedCasesCount} · Published questions: {seedReport.publishedQuestionsCount}</div>
              <div>Verified at: {seedReport.seededAtIso}</div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
