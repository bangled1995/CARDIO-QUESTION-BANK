import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Lock,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  HAEMO_50_QUESTION_BLUEPRINT,
  HAEMO_PILOT_TARGET_QUESTION_COUNT,
  HAEMO_TARGET_QUESTION_COUNT,
} from '../../data/haemodynamicsCurriculum';
import type { HaemodynamicLearnerSafeQuestion } from '../../types/haemodynamics';

interface GradeResponse {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  diagnosticTitle: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<string, string>;
  pathophysiology: string;
  clinicalReasoningPathway: string;
  managementImplications: string;
  clinicalPearl: string;
  examinationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
}

export const HaemodynamicQuestionBankView: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [adminPreview, setAdminPreview] = useState(false);
  const [questions, setQuestions] = useState<HaemodynamicLearnerSafeQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeResult, setGradeResult] = useState<GradeResponse | null>(null);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const headers: Record<string, string> = {};
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }
      const url =
        adminPreview && isAdmin
          ? '/api/cardiology/haemodynamics-questions?includeDrafts=true'
          : '/api/cardiology/haemodynamics-questions';
      const resp = await fetch(url, { headers });
      const data = (await resp.json()) as {
        questions?: HaemodynamicLearnerSafeQuestion[];
        error?: string;
      };
      if (!resp.ok) {
        throw new Error(data.error || `Failed to load questions (HTTP ${resp.status}).`);
      }
      setQuestions(data.questions ?? []);
      if ((data.questions ?? []).length > 0 && !selectedQuestionId) {
        setSelectedQuestionId(data.questions![0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load haemodynamics question bank.');
    } finally {
      setLoading(false);
    }
  }, [adminPreview, isAdmin, user, selectedQuestionId]);

  useEffect(() => {
    void loadQuestions();
  }, [loadQuestions]);

  const activeQuestion = questions.find((q) => q.id === selectedQuestionId) ?? null;

  const handleSubmitAnswer = async () => {
    if (!activeQuestion || selectedOption === null) return;
    setGrading(true);
    setError(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }
      const resp = await fetch(
        `/api/cardiology/haemodynamics-questions/${encodeURIComponent(activeQuestion.id)}/grade`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({ selectedIndex: selectedOption }),
        }
      );
      const data = (await resp.json()) as GradeResponse & { error?: string };
      if (!resp.ok) {
        throw new Error(data.error || `Server grading blocked (HTTP ${resp.status}).`);
      }
      setGradeResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Server grading request failed.');
    } finally {
      setGrading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 50-Question Blueprint & 30-Question Pilot Overview */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              Specialist Curriculum Blueprint ({HAEMO_PILOT_TARGET_QUESTION_COUNT} Pilot Authored / {HAEMO_TARGET_QUESTION_COUNT} Target)
            </div>
            <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Invasive Haemodynamics Specialist Question Bank
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              All 30 pilot items are stored server-side with zero pre-submission answer exposure and remain unpublished drafts until specialist validation. The remaining 20 questions are intentionally deferred pending specialist pilot review.
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setAdminPreview((v) => !v);
                setSelectedQuestionId(null);
                setSelectedOption(null);
                setGradeResult(null);
              }}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                adminPreview
                  ? 'bg-[#9F1239] text-white'
                  : 'border border-slate-300 bg-white text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-white'
              }`}
            >
              <Eye className="h-4 w-4" />
              <span>{adminPreview ? 'Exit Admin Draft Preview' : 'Admin Preview (30 Unpublished Drafts)'}</span>
            </button>
          )}
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Curriculum Category</th>
                <th className="py-2 pr-3 text-right">Pilot Authored</th>
                <th className="py-2 pr-3 text-right">50-Q Blueprint</th>
                <th className="py-2">Core Assessment Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {HAEMO_50_QUESTION_BLUEPRINT.map((row) => (
                <tr key={row.category}>
                  <td className="py-2 pr-3 font-semibold text-[#0B1F3A] dark:text-white">{row.category}</td>
                  <td className="py-2 pr-3 text-right font-mono">{row.pilotAuthoredQuestions}</td>
                  <td className="py-2 pr-3 text-right font-mono">{row.targetQuestions}</td>
                  <td className="py-2 text-[11px] text-slate-500 dark:text-slate-400">{row.primaryDomains}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {/* Honest Empty State for Learners when Published === 0 */}
      {!loading && questions.length === 0 ? (
        <section className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-[#0D1B30] space-y-2.5">
          <Lock className="mx-auto h-7 w-7 text-slate-400" />
          <h4 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            0 Published Learner Haemodynamics Questions Available
          </h4>
          <p className="mx-auto max-w-xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            All 30 pilot Invasive Haemodynamics questions are currently held in the unpublished specialist governance queue awaiting independent cardiology specialist validation, calibration review, and formal approval before learner release.
          </p>
        </section>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Question List */}
          <aside className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                {adminPreview ? 'Admin Draft Preview' : 'Published Items'} ({questions.length})
              </span>
              <button
                type="button"
                onClick={() => void loadQuestions()}
                className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>
            <div className="max-h-[560px] space-y-1.5 overflow-y-auto pr-1">
              {questions.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setSelectedQuestionId(q.id);
                    setSelectedOption(null);
                    setGradeResult(null);
                  }}
                  className={`w-full rounded-lg border p-3 text-left text-xs transition-colors cursor-pointer ${
                    selectedQuestionId === q.id
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#9F1239] dark:text-rose-400">
                    <span>{q.learnerSafeCode}</span>
                    <span>{q.difficulty}</span>
                  </div>
                  <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {q.haemodynamicsCurriculumCategory}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {q.haemodynamicsDomain} · {q.examinationSuitability === 'teaching_only' ? 'Teaching Only' : 'Exam Eligible (Post-Approval)'}
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* Active Question Runner (Server-Side Grading Only) */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-8 space-y-4">
            {activeQuestion ? (
              <>
                <div className="rounded-lg border border-amber-200 bg-amber-50/80 px-3 py-2 text-[11px] font-semibold text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                  <AlertTriangle className="mr-1.5 inline h-3.5 w-3.5" />
                  {activeQuestion.scenarioDisclosure}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-[#0B1F3A] dark:text-white">
                    {activeQuestion.learnerSafeCode} · {activeQuestion.subcategory}
                  </span>
                  <span>{activeQuestion.guidelineFramework}</span>
                </div>

                <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-line">
                  {activeQuestion.clinicalVignette}
                </p>

                <div className="space-y-2">
                  {activeQuestion.options.map((opt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = selectedOption === idx;
                    const isCorrectOpt = gradeResult && gradeResult.correctIndex === idx;
                    const isWrongSelected = gradeResult && isSelected && !gradeResult.isCorrect;

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={Boolean(gradeResult)}
                        onClick={() => setSelectedOption(idx)}
                        className={`flex min-h-[46px] w-full items-start gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          isCorrectOpt
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                            : isWrongSelected
                              ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                              : isSelected
                                ? 'border-[#0B1F3A] bg-slate-100 dark:border-rose-500 dark:bg-slate-800'
                                : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40'
                        }`}
                      >
                        <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">{letter}.</span>
                        <span className="text-slate-800 dark:text-slate-200">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {!gradeResult ? (
                  <button
                    type="button"
                    disabled={selectedOption === null || grading}
                    onClick={() => void handleSubmitAnswer()}
                    className="min-h-[44px] rounded-lg bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700 cursor-pointer"
                  >
                    {grading ? 'Grading on Server...' : 'Submit Answer (Server-Side Graded)'}
                  </button>
                ) : (
                  <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/60">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      {gradeResult.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                          <span className="text-emerald-800 dark:text-emerald-400">
                            Correct — {gradeResult.diagnosticTitle}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 text-[#9F1239]" />
                          <span className="text-[#9F1239] dark:text-rose-400">
                            Incorrect (Correct: Option {String.fromCharCode(65 + gradeResult.correctIndex)}) — {gradeResult.diagnosticTitle}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong>Explanation:</strong> {gradeResult.correctAnswerExplanation}
                    </p>
                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong>Pathophysiology:</strong> {gradeResult.pathophysiology}
                    </p>
                    <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong>Clinical Pearl:</strong> {gradeResult.clinicalPearl}
                    </p>
                    <p className="leading-relaxed text-amber-800 dark:text-amber-300">
                      <strong>Examination Trap:</strong> {gradeResult.examinationTrap}
                    </p>
                    <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>
                        Guidelines: {gradeResult.guidelineReferenceIds.join(', ') || 'None'} · Studies:{' '}
                        {gradeResult.studyReferenceIds.join(', ') || 'None'}
                      </span>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="py-12 text-center text-xs text-slate-500">
                Select an item on the left to preview.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
