import React, { useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Lock, XCircle } from 'lucide-react';
import type {
  EvidenceLearnerQuestionProjection,
  EvidenceQuestionDomain,
} from '../../types/evidenceMasterclass';

interface GradeResponse {
  questionId: string;
  learnerSafeCode: string;
  isCorrect: boolean;
  selectedIndex: number;
  correctIndex: number;
  diagnosticTitle: string;
  evidenceDomain: string;
  category: string;
  difficulty: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  clinicalReasoning: string;
  evidenceInterpretation: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  guidelineReferenceIds: string[];
  studyReferenceIds: string[];
  evidenceVersion: string;
  numericalVerificationKey?: string;
  draftCompletenessStatus: string;
  incompleteReason?: string;
}

interface EvidenceQuestionBankViewProps {
  questions: EvidenceLearnerQuestionProjection[];
  totalInPilotBank: number;
  completeDraftsCount: number;
  incompleteTemplatesCount: number;
  publishedCount: number;
  isAdmin: boolean;
  adminPreviewEnabled: boolean;
  onToggleAdminPreview: () => void;
  getAuthHeaders: () => Promise<Record<string, string>>;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const EvidenceQuestionBankView: React.FC<EvidenceQuestionBankViewProps> = ({
  questions,
  totalInPilotBank,
  completeDraftsCount,
  incompleteTemplatesCount,
  publishedCount,
  isAdmin,
  adminPreviewEnabled,
  onToggleAdminPreview,
  getAuthHeaders,
}) => {
  const [domainFilter, setDomainFilter] = useState<'ALL' | EvidenceQuestionDomain>('ALL');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [gradeResult, setGradeResult] = useState<GradeResponse | null>(null);

  const filtered = useMemo(() => {
    if (domainFilter === 'ALL') return questions;
    return questions.filter((q) => q.evidenceDomain === domainFilter);
  }, [questions, domainFilter]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;
  const activeQuestion = filtered[safeIndex] || null;

  const submitAnswer = async () => {
    if (!activeQuestion || selectedIndex === null) return;
    setSubmitting(true);
    setGradeError(null);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch(
        `/api/cardiology/evidence/questions/${encodeURIComponent(activeQuestion.id)}/grade`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify({ selectedIndex }),
        }
      );
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to grade submission.');
      }
      setGradeResult(data as GradeResponse);
    } catch (err) {
      setGradeError(err instanceof Error ? err.message : 'Grading request failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex items-start gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              50-Question Evidence Interpretation Pilot Bank — Server-Protected & Unpublished
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              The dedicated Evidence-Based Cardiology pilot bank contains{' '}
              <strong>{totalInPilotBank}</strong> server-only questions ({completeDraftsCount}{' '}
              complete specialist drafts, {incompleteTemplatesCount} incomplete templates,{' '}
              {publishedCount} published). Tracked separately from the 900-item specialist
              visual/clinical curriculum. Answer keys never ship to the browser bundle.
            </p>
            {isAdmin && (
              <button
                type="button"
                onClick={onToggleAdminPreview}
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                <ClipboardCheck className="h-3.5 w-3.5" />
                {adminPreviewEnabled
                  ? 'Exit Administrator Preview'
                  : 'Open Authenticated Admin Preview (Server-Graded)'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <select
          value={domainFilter}
          onChange={(e) => {
            setDomainFilter(e.target.value as 'ALL' | EvidenceQuestionDomain);
            setActiveIndex(0);
            setSelectedIndex(null);
            setGradeResult(null);
          }}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="ALL">All 5 Evidence Domains ({questions.length} items)</option>
          <option value="Guideline recommendations">Guideline recommendations (15)</option>
          <option value="ESC versus ACC/AHA differences">ESC versus ACC/AHA differences (10)</option>
          <option value="Landmark trial interpretation">Landmark trial interpretation (10)</option>
          <option value="Clinical statistics and critical appraisal">
            Clinical statistics & critical appraisal (10)
          </option>
          <option value="Evidence-based clinical decision-making">
            Evidence-based clinical decision-making (5)
          </option>
        </select>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            disabled={safeIndex <= 0}
            onClick={() => {
              setActiveIndex((i) => Math.max(0, i - 1));
              setSelectedIndex(null);
              setGradeResult(null);
            }}
            className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40 dark:border-slate-700"
          >
            Prev
          </button>
          <span className="font-mono">
            {safeIndex + 1} / {filtered.length}
          </span>
          <button
            type="button"
            disabled={safeIndex >= filtered.length - 1}
            onClick={() => {
              setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
              setSelectedIndex(null);
              setGradeResult(null);
            }}
            className="rounded border border-slate-200 px-2.5 py-1 disabled:opacity-40 dark:border-slate-700"
          >
            Next
          </button>
        </div>
      </div>

      {activeQuestion && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-mono font-semibold text-sky-700 dark:text-sky-400">
              {activeQuestion.learnerSafeCode} · {activeQuestion.evidenceDomain}
            </span>
            <span>
              {activeQuestion.category} · {activeQuestion.difficulty} ·{' '}
              {activeQuestion.evidenceVersion}
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
            {activeQuestion.vignette}
          </p>

          <div className="mt-4 space-y-2">
            {activeQuestion.options.map((opt, idx) => {
              const isSelected = selectedIndex === idx;
              const isCorrectOption = gradeResult?.correctIndex === idx;
              const isWrongSelected =
                gradeResult && isSelected && gradeResult.correctIndex !== idx;
              return (
                <button
                  key={`${activeQuestion.id}-opt-${idx}`}
                  type="button"
                  disabled={Boolean(gradeResult)}
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition ${
                    isCorrectOption
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : isWrongSelected
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                      : isSelected
                      ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/40'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-slate-500">
                    {OPTION_LETTERS[idx]}.
                  </span>
                  <span className="text-slate-800 dark:text-slate-200">{opt}</span>
                </button>
              );
            })}
          </div>

          {!gradeResult && (
            <div className="mt-4 flex items-center gap-3">
              <button
                type="button"
                disabled={selectedIndex === null || submitting}
                onClick={submitAnswer}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                {submitting ? 'Grading on Server...' : 'Submit Answer for Server Grading'}
              </button>
              {gradeError && <span className="text-xs text-rose-600">{gradeError}</span>}
            </div>
          )}

          {gradeResult && (
            <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                {gradeResult.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-rose-600" />
                )}
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {gradeResult.isCorrect ? 'Correct' : 'Incorrect'} — {gradeResult.diagnosticTitle}
                </h4>
              </div>

              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {gradeResult.correctAnswerExplanation}
              </p>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-lg bg-slate-50 p-3 text-xs dark:bg-slate-950">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Clinical & Evidence Reasoning
                  </p>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    {gradeResult.clinicalReasoning} {gradeResult.evidenceInterpretation}
                  </p>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs dark:border-amber-900/50 dark:bg-amber-950/20">
                  <p className="font-semibold text-amber-900 dark:text-amber-300">
                    Examination Pearl & Trap
                  </p>
                  <p className="mt-1 text-amber-950/90 dark:text-amber-200">
                    {gradeResult.examinationPearl} Trap: {gradeResult.commonExaminationTrap}
                  </p>
                </div>
              </div>

              {gradeResult.numericalVerificationKey && (
                <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                  Deterministic Verification Audit: {gradeResult.numericalVerificationKey}
                </p>
              )}
              {gradeResult.draftCompletenessStatus === 'incomplete_template' && (
                <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                  Incomplete Template Flag: {gradeResult.incompleteReason}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
