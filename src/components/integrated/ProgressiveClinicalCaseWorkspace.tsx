import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FlaskConical,
  ListChecks,
  Loader2,
  ShieldAlert,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import type {
  DifferentialAssessmentFeedback,
  IntegratedCaseMode,
  IntegratedStageAuthorisedView,
} from '../../types/integratedClinicalCases';
import { MultimodalityInvestigationWorkspace } from './MultimodalityInvestigationWorkspace';
import { HeartTeamLearningCentre } from './HeartTeamLearningCentre';

interface QuestionGradingPayload {
  isCorrect: boolean;
  correctIndex: number;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiologicalReasoning: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  guidelineComparisonIds: string[];
  studyReferenceIds: string[];
}

interface FinalCaseReport {
  totalQuestions: number;
  correctCount: number;
  scorePct: number;
  questionBreakdowns: Array<{
    questionId: string;
    learnerSafeCode: string;
    selectedIndex: number | null;
    correctIndex: number;
    isCorrect: boolean;
    diagnosticTitle: string;
    correctAnswerExplanation: string;
    examinationPearl: string;
    guidelineReferenceIds: string[];
    studyReferenceIds: string[];
  }>;
}

interface ProgressiveClinicalCaseWorkspaceProps {
  initialView: IntegratedStageAuthorisedView;
  onExit: () => void;
}

const MODE_LABELS: Record<IntegratedCaseMode, string> = {
  guided_learning: 'Guided Learning Mode',
  examination: 'Examination Mode (Timed, No Hints/Answers Until Completion)',
  clinical_reasoning: 'Clinical Reasoning Mode',
  admin_preview: 'Admin Preview (Excluded from Learner Analytics)',
};

export const ProgressiveClinicalCaseWorkspace: React.FC<
  ProgressiveClinicalCaseWorkspaceProps
> = ({ initialView, onExit }) => {
  const { user } = useCardiology();
  const [view, setView] = useState<IntegratedStageAuthorisedView>(initialView);
  const [unitSystem, setUnitSystem] = useState<'SI' | 'Conventional'>('SI');
  const [activePanel, setActivePanel] = useState<
    'stage' | 'media' | 'labs' | 'investigations' | 'differential' | 'heart_team'
  >('stage');

  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [confidenceByQuestion, setConfidenceByQuestion] = useState<
    Record<string, 'low' | 'moderate' | 'high'>
  >({});
  const [gradingsByQuestion, setGradingsByQuestion] = useState<
    Record<string, QuestionGradingPayload>
  >({});
  const [diffRankedIds, setDiffRankedIds] = useState<string[]>([]);
  const [diffSupportingNotes, setDiffSupportingNotes] = useState('');
  const [diffConflictingNotes, setDiffConflictingNotes] = useState('');
  const [diffMissingNotes, setDiffMissingNotes] = useState('');
  const [diffFeedback, setDiffFeedback] = useState<DifferentialAssessmentFeedback | null>(null);
  const [clinicalNote, setClinicalNote] = useState('');
  const [finalReport, setFinalReport] = useState<FinalCaseReport | null>(null);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const authHeaders = async (): Promise<Record<string, string>> => {
    const token = user ? await user.getIdToken() : '';
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
  };

  const activeStage = useMemo(
    () =>
      view.unlockedStages.find((s) => s.stageNumber === view.currentAuthorisedStage) ??
      view.unlockedStages[view.unlockedStages.length - 1],
    [view.unlockedStages, view.currentAuthorisedStage]
  );

  const orderedInvestigationSet = useMemo(
    () => new Set(view.revealedInvestigationResults.map((r) => r.investigationId)),
    [view.revealedInvestigationResults]
  );

  const submittedQuestionSet = useMemo(
    () => new Set(view.submittedQuestionIds),
    [view.submittedQuestionIds]
  );

  const stageQuestions = useMemo(
    () => view.unlockedQuestions.filter((q) => q.stageNumber === view.currentAuthorisedStage),
    [view.unlockedQuestions, view.currentAuthorisedStage]
  );

  const handleOrderInvestigation = async (investigationId: string) => {
    if (!user || busy || view.completed) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const resp = await fetch(
        `/api/cardiology/integrated-sessions/${encodeURIComponent(view.sessionId)}/investigations`,
        {
          method: 'POST',
          headers: await authHeaders(),
          body: JSON.stringify({ investigationId }),
        }
      );
      const data = (await resp.json()) as {
        view?: IntegratedStageAuthorisedView;
        error?: string;
      };
      if (!resp.ok || !data.view) {
        throw new Error(data.error || `Investigation order failed (HTTP ${resp.status})`);
      }
      setView(data.view);
      setNotice('Investigation ordered and result added to the authorised stage record.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to order investigation.');
    } finally {
      setBusy(false);
    }
  };

  const toggleDifferentialSelection = (id: string) => {
    setDiffRankedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitDifferential = async () => {
    if (!user || busy || view.completed || diffRankedIds.length === 0) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const resp = await fetch(
        `/api/cardiology/integrated-sessions/${encodeURIComponent(view.sessionId)}/differential`,
        {
          method: 'POST',
          headers: await authHeaders(),
          body: JSON.stringify({
            rankedIds: diffRankedIds,
            supportingNotes: diffSupportingNotes,
            conflictingNotes: diffConflictingNotes,
            missingInfoNotes: diffMissingNotes,
          }),
        }
      );
      const data = (await resp.json()) as {
        feedback?: DifferentialAssessmentFeedback | null;
        view?: IntegratedStageAuthorisedView;
        error?: string;
      };
      if (!resp.ok || !data.view) {
        throw new Error(data.error || `Differential submission failed (HTTP ${resp.status})`);
      }
      setView(data.view);
      setDiffFeedback(data.feedback ?? null);
      setNotice(
        view.mode === 'examination'
          ? 'Differential ranking recorded. Detailed scoring feedback is withheld until examination completion.'
          : 'Differential assessment scored against the transparent specialist rubric.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit differential diagnosis.');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmitAnswer = async (questionId: string) => {
    const selectedIndex = selectedOptions[questionId];
    if (!user || busy || view.completed || selectedIndex === undefined) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const resp = await fetch(
        `/api/cardiology/integrated-sessions/${encodeURIComponent(view.sessionId)}/answers`,
        {
          method: 'POST',
          headers: await authHeaders(),
          body: JSON.stringify({
            questionId,
            selectedIndex,
            confidenceLevel: confidenceByQuestion[questionId] ?? 'moderate',
          }),
        }
      );
      const data = (await resp.json()) as {
        grading?: QuestionGradingPayload;
        view?: IntegratedStageAuthorisedView;
        error?: string;
      };
      if (!resp.ok || !data.view) {
        throw new Error(data.error || `Answer submission failed (HTTP ${resp.status})`);
      }
      setView(data.view);
      if (data.grading) {
        setGradingsByQuestion((prev) => ({ ...prev, [questionId]: data.grading! }));
      }
      setNotice(
        view.mode === 'examination'
          ? 'Decision point recorded. Explanations remain locked until final case completion.'
          : 'Decision point graded by the server.'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit decision answer.');
    } finally {
      setBusy(false);
    }
  };

  const handleAdvanceStage = async () => {
    if (!user || busy || view.completed) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const nextStage = Math.min(view.totalStages, view.currentAuthorisedStage + 1);
      const resp = await fetch(
        `/api/cardiology/integrated-sessions/${encodeURIComponent(view.sessionId)}/advance`,
        {
          method: 'POST',
          headers: await authHeaders(),
          body: JSON.stringify({
            requestedStage:
              view.currentAuthorisedStage < view.totalStages ? nextStage : view.totalStages,
            clinicalNote: clinicalNote.trim() || undefined,
          }),
        }
      );
      const data = (await resp.json()) as {
        view?: IntegratedStageAuthorisedView;
        finalReport?: FinalCaseReport;
        error?: string;
      };
      if (!resp.ok || !data.view) {
        throw new Error(data.error || `Unable to advance stage (HTTP ${resp.status})`);
      }
      setView(data.view);
      setClinicalNote('');
      if (data.finalReport) {
        setFinalReport(data.finalReport);
        setNotice('Case completed. Final synthesis and guideline review unlocked.');
      } else {
        setNotice(`Advanced to Stage ${data.view.currentAuthorisedStage} of ${data.view.totalStages}.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to advance clinical stage.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Case Library
          </button>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            {view.caseCode} — {view.learnerSafeTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {view.curriculumCategory} · {view.difficulty} · {MODE_LABELS[view.mode]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
          <div className="rounded-md border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-slate-700 dark:text-slate-200">
            Stage {view.currentAuthorisedStage} / {view.totalStages}
          </div>
          {view.deadlineIso && (
            <div className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30 px-3 py-1.5 text-amber-900 dark:text-amber-200">
              <Clock className="h-3.5 w-3.5" />
              Deadline: {new Date(view.deadlineIso).toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>

      {/* Permanent Mandatory Authenticity & Disclosure Banner */}
      <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold uppercase tracking-wide text-[11px]">
            Authenticity Classification:{' '}
            {view.authenticityType === 'authentic_longitudinal'
              ? 'Type A — Authentic Source-Confirmed Same-Patient Longitudinal Case'
              : view.authenticityType === 'constructed_multimodality'
                ? 'Type B — Constructed Multimodality Case Referencing Authentic Assets'
                : 'Type C — Fully Constructed Educational Case'}
          </p>
          <p className="mt-1">{view.scenarioDisclosure}</p>
        </div>
      </div>

      {/* Stage Stepper (Strictly Gated) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
        {Array.from({ length: view.totalStages }, (_, i) => i + 1).map((stageNum) => {
          const isUnlocked = stageNum <= view.currentAuthorisedStage;
          const isCurrent = stageNum === view.currentAuthorisedStage;
          return (
            <div
              key={stageNum}
              className={`rounded-md border px-2.5 py-2 text-xs tabular-nums ${
                isCurrent
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900 font-semibold'
                  : isUnlocked
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-600'
              }`}
            >
              Stage {stageNum} {isUnlocked ? '' : '· Locked'}
            </div>
          );
        })}
      </div>

      {error && (
        <div className="rounded-md border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-2">
          <XCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}
      {notice && (
        <div className="rounded-md border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {notice}
        </div>
      )}

      {/* Workspace Sub-Navigation */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {[
          { id: 'stage', label: 'Clinical Stage & Decision Points' },
          { id: 'media', label: `Multimodality Media (${view.unlockedMedia.length})` },
          {
            id: 'labs',
            label: `Timeline, Vitals & Labs (${view.unlockedVitals.length + view.unlockedLabs.length})`,
          },
          {
            id: 'investigations',
            label: `Investigation Lab (${view.revealedInvestigationResults.length}/${view.availableInvestigations.length})`,
          },
          { id: 'differential', label: 'Differential Diagnosis Lab' },
          ...(view.heartTeamPanel ? [{ id: 'heart_team', label: 'Heart Team Panel' }] : []),
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActivePanel(tab.id as typeof activePanel)}
            className={`min-h-[40px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              activePanel === tab.id
                ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* PANEL 1: STAGE NARRATIVE & LINKED DECISION QUESTIONS */}
      {activePanel === 'stage' && activeStage && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Stage {activeStage.stageNumber} · {activeStage.relativeTimeLabel}
                </p>
                <Stethoscope className="h-4 w-4 text-slate-400" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {activeStage.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {activeStage.clinicalNarrative}
              </p>

              {activeStage.keyFindingsBullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-300 pt-1">
                  {activeStage.keyFindingsBullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}

              {activeStage.guidedHint && view.mode !== 'examination' && (
                <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 text-xs text-slate-700 dark:text-slate-200">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-500 dark:text-slate-400 block mb-0.5">
                    Guided Clinical Reasoning Prompt
                  </span>
                  {activeStage.guidedHint}
                </div>
              )}
            </div>

            {/* Linked Decision Point Questions at Current Stage */}
            {stageQuestions.map((q) => {
              const isSubmitted = submittedQuestionSet.has(q.id);
              const grading = gradingsByQuestion[q.id];
              const chosen = selectedOptions[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Decision Point {q.decisionPointOrder} · {q.learnerSafeCode} · {q.difficulty}
                    </p>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Est. {q.estimatedTimeSec}s · {q.guidelineFramework}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
                    {q.stem}
                  </p>

                  <div className="space-y-2">
                    {q.options.map((opt, idx) => {
                      const letter = ['A', 'B', 'C', 'D', 'E'][idx];
                      const selected = chosen === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isSubmitted || view.completed || busy}
                          onClick={() =>
                            setSelectedOptions((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-left text-xs transition-colors flex items-start gap-2.5 ${
                            selected
                              ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                          } disabled:opacity-75`}
                        >
                          <span className="font-semibold shrink-0">{letter}.</span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {!isSubmitted && !view.completed && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-500 dark:text-slate-400">Confidence:</span>
                        {(['low', 'moderate', 'high'] as const).map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() =>
                              setConfidenceByQuestion((prev) => ({ ...prev, [q.id]: lvl }))
                            }
                            className={`rounded border px-2.5 py-1 capitalize ${
                              (confidenceByQuestion[q.id] ?? 'moderate') === lvl
                                ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        disabled={chosen === undefined || busy}
                        onClick={() => void handleSubmitAnswer(q.id)}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 disabled:opacity-40"
                      >
                        {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                        Submit Decision
                      </button>
                    </div>
                  )}

                  {isSubmitted && !grading && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Response recorded. Full specialist rationale unlocks on final case submission.
                    </p>
                  )}

                  {grading && (
                    <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2.5 text-xs">
                      <p
                        className={`font-semibold flex items-center gap-1.5 ${
                          grading.isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {grading.isCorrect ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <XCircle className="h-4 w-4" />
                        )}
                        {grading.isCorrect
                          ? 'Correct Decision'
                          : `Incorrect — Best Option: ${['A', 'B', 'C', 'D', 'E'][grading.correctIndex]}`}
                      </p>
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                        {grading.correctAnswerExplanation}
                      </p>
                      <p className="text-slate-700 dark:text-slate-300">
                        <span className="font-semibold">Pathophysiology:</span>{' '}
                        {grading.pathophysiologicalReasoning}
                      </p>
                      <p className="text-slate-700 dark:text-slate-300">
                        <span className="font-semibold">Examination Pearl:</span>{' '}
                        {grading.examinationPearl}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400">
                        <span className="font-semibold">Common Trap:</span>{' '}
                        {grading.commonExaminationTrap}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Clinical Reasoning Note & Advance Button */}
            {!view.completed && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Stage {view.currentAuthorisedStage} Clinical Reasoning Reflection (Optional)
                </label>
                <textarea
                  rows={2}
                  value={clinicalNote}
                  onChange={(e) => setClinicalNote(e.target.value)}
                  placeholder="Document your working hypothesis and next diagnostic/management priorities before advancing..."
                  className="w-full rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
                />
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleAdvanceStage()}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-900 dark:bg-white px-5 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:opacity-90 disabled:opacity-40"
                  >
                    {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    {view.currentAuthorisedStage < view.totalStages
                      ? `Advance to Stage ${view.currentAuthorisedStage + 1}`
                      : 'Complete Case & Unlock Final Summary'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Earlier Unlocked Stages History */}
          <div className="space-y-4">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Unlocked Clinical Progression
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 space-y-2.5">
                {view.unlockedStages.map((st) => (
                  <div key={st.stageNumber} className="pt-2.5 first:pt-0 text-xs">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Stage {st.stageNumber}: {st.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {st.relativeTimeLabel}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {view.unlockedVitals.length > 0 && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5" />
                  Latest Unlocked Vitals
                </p>
                {(() => {
                  const v = view.unlockedVitals[view.unlockedVitals.length - 1];
                  return (
                    <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                      <div className="rounded border border-slate-100 dark:border-slate-800 p-2">
                        <span className="text-slate-500 block text-[10px]">BP</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {v.bpSystolicMmHg}/{v.bpDiastolicMmHg} mmHg
                        </span>
                      </div>
                      <div className="rounded border border-slate-100 dark:border-slate-800 p-2">
                        <span className="text-slate-500 block text-[10px]">HR</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {v.heartRateBpm} bpm
                        </span>
                      </div>
                      <div className="rounded border border-slate-100 dark:border-slate-800 p-2">
                        <span className="text-slate-500 block text-[10px]">SpO2</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {v.spo2Pct}%
                        </span>
                      </div>
                      <div className="rounded border border-slate-100 dark:border-slate-800 p-2">
                        <span className="text-slate-500 block text-[10px]">RR</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {v.respiratoryRatePerMin} /min
                        </span>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PANEL 2: MULTIMODALITY MEDIA */}
      {activePanel === 'media' && (
        <MultimodalityInvestigationWorkspace
          mediaItems={view.unlockedMedia}
          mode={view.mode}
          recommendedCalculatorIds={view.recommendedCalculatorIds}
        />
      )}

      {/* PANEL 3: TIMELINE, SERIAL VITALS & SI/CONVENTIONAL LABS */}
      {activePanel === 'labs' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Authorised Clinical Timeline, Serial Vitals & Laboratory Trends
            </h3>
            <div className="inline-flex rounded-md border border-slate-200 dark:border-slate-700 overflow-hidden text-xs">
              {(['SI', 'Conventional'] as const).map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setUnitSystem(unit)}
                  className={`px-3 py-1.5 font-medium ${
                    unitSystem === unit
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {unit} Units
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Chronological Clinical Timeline ({view.unlockedTimeline.length} events)
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {view.unlockedTimeline.map((ev) => (
                  <div key={ev.id} className="py-2.5 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {ev.title}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {ev.relativeTimeLabel}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{ev.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Serial Laboratory Results ({unitSystem} Units)
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="py-2 pr-3">Parameter</th>
                      <th className="py-2 pr-3">Timepoint</th>
                      <th className="py-2 pr-3">Value</th>
                      <th className="py-2">Assay Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 tabular-nums">
                    {view.unlockedLabs.map((lab, idx) => (
                      <tr key={idx}>
                        <td className="py-2 pr-3 font-medium text-slate-900 dark:text-white">
                          {lab.label}
                        </td>
                        <td className="py-2 pr-3 text-slate-500 dark:text-slate-400">
                          {lab.timeLabel}
                        </td>
                        <td
                          className={`py-2 pr-3 font-semibold ${
                            lab.isCriticalAbnormal
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {unitSystem === 'SI'
                            ? `${lab.siValue} ${lab.siUnit}`
                            : `${lab.conventionalValue} ${lab.conventionalUnit}`}
                        </td>
                        <td className="py-2 text-[11px] text-slate-500 dark:text-slate-400">
                          {lab.assayContextNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANEL 4: INVESTIGATION SELECTION LABORATORY */}
      {activePanel === 'investigations' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {view.availableInvestigations.map((inv) => {
              const ordered = orderedInvestigationSet.has(inv.id);
              const result = view.revealedInvestigationResults.find(
                (r) => r.investigationId === inv.id
              );
              return (
                <div
                  key={inv.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {inv.urgency}
                      </p>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                        {inv.label}
                      </h4>
                    </div>
                    <button
                      type="button"
                      disabled={ordered || view.completed || busy}
                      onClick={() => void handleOrderInvestigation(inv.id)}
                      className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold ${
                        ordered
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90'
                      } disabled:opacity-60`}
                    >
                      {ordered ? 'Ordered' : 'Order Test'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-semibold">Indication:</span> {inv.clinicalIndication}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold">Limitations:</span> {inv.limitations}
                  </p>
                  {result && (
                    <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 text-xs space-y-1">
                      <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <FlaskConical className="h-3.5 w-3.5" />
                        Result: {result.revealedResultSummary}
                      </p>
                      {result.appropriateness && (
                        <p className="text-slate-700 dark:text-slate-300">
                          <span className="font-semibold">Appropriateness:</span>{' '}
                          {result.appropriateness.replace(/_/g, ' ')} — {result.educationalFeedback}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PANEL 5: DIFFERENTIAL DIAGNOSIS LABORATORY */}
      {activePanel === 'differential' && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <ListChecks className="h-4 w-4" />
              Ranked Differential Diagnosis Assessment
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select diagnoses in priority order (1 = primary working diagnosis; include high-risk
              must-not-miss alternatives).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {view.differentialOptions.map((opt) => {
              const rankIdx = diffRankedIds.indexOf(opt.id);
              const selected = rankIdx >= 0;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={view.completed}
                  onClick={() => toggleDifferentialSelection(opt.id)}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between gap-2 ${
                    selected
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <span className="tabular-nums font-bold">#{rankIdx + 1}</span>}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <textarea
              rows={2}
              value={diffSupportingNotes}
              onChange={(e) => setDiffSupportingNotes(e.target.value)}
              placeholder="Supporting findings..."
              className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-slate-800 dark:text-slate-200"
            />
            <textarea
              rows={2}
              value={diffConflictingNotes}
              onChange={(e) => setDiffConflictingNotes(e.target.value)}
              placeholder="Conflicting findings..."
              className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-slate-800 dark:text-slate-200"
            />
            <textarea
              rows={2}
              value={diffMissingNotes}
              onChange={(e) => setDiffMissingNotes(e.target.value)}
              placeholder="Key missing information needed..."
              className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={diffRankedIds.length === 0 || busy || view.completed}
              onClick={() => void handleSubmitDifferential()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 disabled:opacity-40"
            >
              Submit Differential Ranking
            </button>
          </div>

          {diffFeedback && (
            <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2 text-xs">
              <p className="font-semibold text-slate-900 dark:text-white tabular-nums">
                Rubric Alignment: {diffFeedback.scorePct}% ({diffFeedback.diagnosticAccuracy})
              </p>
              <p className="text-slate-700 dark:text-slate-200">{diffFeedback.breadthFeedback}</p>
              <p className="text-slate-700 dark:text-slate-200">
                {diffFeedback.highRiskCoverageFeedback}
              </p>
              {diffFeedback.prematureClosureWarning && (
                <p className="text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  {diffFeedback.prematureClosureWarning}
                </p>
              )}
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {diffFeedback.scoringDisclosure}
              </p>
            </div>
          )}
        </div>
      )}

      {/* PANEL 6: HEART TEAM */}
      {activePanel === 'heart_team' && view.heartTeamPanel && (
        <HeartTeamLearningCentre casePanel={view.heartTeamPanel} />
      )}

      {/* POST-COMPLETION FINAL SYNTHESIS */}
      {view.finalSummary && (
        <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Completed Case Synthesis & Evidence Review
            </p>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
              {view.finalSummary.diagnosticTitle}
            </h3>
            {finalReport && (
              <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums mt-1">
                Decision Points Score: {finalReport.correctCount} / {finalReport.totalQuestions} (
                {finalReport.scorePct}%)
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Management Summary</p>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {view.finalSummary.managementDecisionsSummary}
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Longitudinal Follow-Up</p>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {view.finalSummary.followUpFindings}
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Clinical Outcome</p>
              <p className="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {view.finalSummary.clinicalOutcome}
              </p>
            </div>
          </div>
          {view.finalSummary.discordanceExplanation && (
            <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3 text-xs text-slate-700 dark:text-slate-200">
              <span className="font-semibold block mb-0.5">Multimodality Discordance Resolution</span>
              {view.finalSummary.discordanceExplanation}
            </div>
          )}
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 space-y-0.5">
            <p>Guidelines: {view.finalSummary.guidelineReferenceIds.join(', ')}</p>
            {view.finalSummary.guidelineComparisonIds.length > 0 && (
              <p>Comparisons: {view.finalSummary.guidelineComparisonIds.join(', ')}</p>
            )}
            <p>Landmark Studies: {view.finalSummary.studyReferenceIds.join(', ')}</p>
          </div>
        </div>
      )}
    </div>
  );
};
