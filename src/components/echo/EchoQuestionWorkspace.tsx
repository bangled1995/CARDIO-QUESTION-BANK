import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  Flag,
  Info,
  Loader2,
  LogIn,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { createEmptyStructuredEchoInterpretation } from '../../data/echoCurriculum';
import type { StructuredEchoInterpretation } from '../../types/echo';
import type {
  EchoQuestionGradedResult,
  SanitizedPreSubmissionEchoQuestion,
} from '../../types/echoQuestions';
import { recordEchoLearnerAttemptToFirestore } from '../../utils/echoQuestionBankFirestore';
import { EchoCalculationLaboratory } from './EchoCalculationLaboratory';
import { EchoStructuredInterpretationForm } from './EchoStructuredInterpretationForm';
import { InteractiveEchoViewer } from './InteractiveEchoViewer';

export interface EchoQuestionWorkspaceProps {
  question: SanitizedPreSubmissionEchoQuestion;
  authToken?: string;
  isAdminPreview: boolean;
  isBookmarked: boolean;
  isFlagged: boolean;
  onToggleBookmark: () => void;
  onToggleFlag: () => void;
  onAttemptRecorded: (questionId: string, isCorrect: boolean) => void;
  onBack: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function EchoQuestionWorkspace({
  question,
  authToken,
  isAdminPreview,
  isBookmarked,
  isFlagged,
  onToggleBookmark,
  onToggleFlag,
  onAttemptRecorded,
  onBack,
  onNext,
  onPrevious,
}: EchoQuestionWorkspaceProps) {
  const { user, signInWithGoogle } = useCardiology();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<'low' | 'medium' | 'high'>('medium');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [gradedResult, setGradedResult] = useState<EchoQuestionGradedResult | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  const [showCalculatorTool, setShowCalculatorTool] = useState(false);
  const [showStructuredForm, setShowStructuredForm] = useState(false);
  const [structuredDraft, setStructuredDraft] = useState<StructuredEchoInterpretation>(() =>
    createEmptyStructuredEchoInterpretation()
  );

  // Reset workspace state when switching questions
  useEffect(() => {
    setSelectedIndex(null);
    setConfidence('medium');
    setSubmitting(false);
    setSubmitError(null);
    setGradedResult(null);
    setElapsedSec(0);
    setShowCalculatorTool(false);
    setShowStructuredForm(false);
    setStructuredDraft(createEmptyStructuredEchoInterpretation());
  }, [question.id]);

  useEffect(() => {
    if (gradedResult) return;
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gradedResult, question.id]);

  const handleSubmit = async () => {
    if (selectedIndex === null) return;
    if (!user) {
      setSubmitError(
        'Sign in with a verified account to submit your answer for authenticated server-side grading.'
      );
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const token = authToken || (await user.getIdToken());
      const res = await fetch(`/api/cardiology/echo-questions/${encodeURIComponent(question.id)}/grade`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          selectedIndex,
          examModeActive: false,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to grade echocardiography question.');
      }
      const graded = body as EchoQuestionGradedResult;
      setGradedResult(graded);
      onAttemptRecorded(question.id, graded.isCorrect);

      // Persist genuine learner attempts to Firestore (admin previews strictly excluded)
      await recordEchoLearnerAttemptToFirestore({
        questionId: question.id,
        topic: question.category,
        subcategory: question.subcategory,
        difficulty: question.difficulty,
        guidelineFramework: question.guidelineFramework,
        echoDomain: question.echoDomain,
        echoCurriculumCategory: question.echoCurriculumCategory,
        linkedEchoCaseId: question.linkedEchoCaseId,
        selectedIndex,
        isCorrect: graded.isCorrect,
        timeSpentSec: elapsedSec,
        confidenceLevel: confidence,
        bookmarked: isBookmarked,
        flagged: isFlagged,
        questionVersion: graded.version,
        isAdminPreview,
      }).catch(() => {
        // Non-blocking telemetry persistence error
      });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to grade answer.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeAnnotations = gradedResult
    ? [...(question.nonSpoilerAnnotations || []), ...(gradedResult.postSubmissionAnnotations || [])]
    : question.nonSpoilerAnnotations || [];

  return (
    <div className="space-y-5">
      {/* Top Navigation & Controls */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Library</span>
          </button>
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#9F1239] dark:text-rose-400">
              <span>{question.learnerSafeCode}</span>
              {question.linkedEchoCaseCode && <span>· {question.linkedEchoCaseCode}</span>}
              {isAdminPreview && (
                <span className="px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 text-[10px]">
                  ADMIN PREVIEW
                </span>
              )}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400">
              {question.echoCurriculumCategory} · {question.difficulty} · {question.guidelineFramework}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono text-slate-600 dark:text-slate-300 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900">
            <Clock className="w-3.5 h-3.5" />
            {Math.floor(elapsedSec / 60)}:{String(elapsedSec % 60).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={onToggleBookmark}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
              isBookmarked
                ? 'border-[#9F1239] bg-rose-50 dark:bg-rose-950/30 text-[#9F1239] dark:text-rose-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleFlag}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer ${
              isFlagged
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
          </button>
          {onPrevious && (
            <button
              type="button"
              onClick={onPrevious}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              Prev
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Verbatim Disclosure Banner */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/25 px-4 py-2.5 text-[11px] font-mono text-amber-900 dark:text-amber-200 flex items-start gap-2">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>{question.scenarioDisclosure}</span>
      </div>

      {/* Incomplete Template Warning (Admin Preview only) */}
      {question.draftCompletenessStatus === 'incomplete_template' && (
        <div className="rounded-xl border border-rose-300 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong>Incomplete Visual Verification Template:</strong> This Domain A draft depends on
            direct specialist visual confirmation of the authentic cine-loop frames and cannot be
            approved or published until visual verification is signed off in the Admin Studio.
          </div>
        </div>
      )}

      {/* Domain A: Authentic Video Viewer (ONLY for mediaBasedQuestion === true) */}
      {question.mediaBasedQuestion && question.linkedMediaAssets.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#0B1F3A] dark:text-white">
              Authentic Clinical Echocardiography Cine Loop ({question.imagingModality} ·{' '}
              {question.imagingViews.join(', ')})
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {question.mediaCalibrationStatus === 'verified'
                ? 'Verified Calibration'
                : 'Uncalibrated Media — Qualitative Visual Interpretation Only'}
            </span>
          </div>
          <InteractiveEchoViewer
            assets={question.linkedMediaAssets}
            annotations={activeAnnotations}
            learnerMode={true}
            answerSubmitted={Boolean(gradedResult)}
            authToken={authToken}
            caseIdForCacheScope={question.linkedEchoCaseId || question.id}
          />
          {!gradedResult && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {question.preSubmissionLicenceNote}
            </p>
          )}
        </div>
      )}

      {/* Clinical Vignette + Patient Data + Haemodynamic Input Panel */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="space-y-2">
          <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">Clinical Scenario</h3>
          <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-line">
            {question.clinicalVignette}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="font-semibold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
              Demographics
            </div>
            <div className="mt-1 text-slate-800 dark:text-slate-200">
              {question.patientDemographics}
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="font-semibold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
              Relevant History
            </div>
            <div className="mt-1 text-slate-800 dark:text-slate-200">{question.medicalHistory}</div>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3">
            <div className="font-semibold text-slate-500 dark:text-slate-400 uppercase text-[10px]">
              Examination
            </div>
            <div className="mt-1 text-slate-800 dark:text-slate-200">
              {question.clinicalExamination}
            </div>
          </div>
        </div>

        {/* Structured Investigations */}
        {question.investigations && question.investigations.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-[11px] text-slate-500">
                  <th className="py-1.5 pr-3">Parameter</th>
                  <th className="py-1.5 pr-3">Value (SI)</th>
                  <th className="py-1.5">Conventional / Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {question.investigations.map((inv, i) => (
                  <tr key={`${inv.parameter}_${i}`}>
                    <td className="py-1.5 pr-3 font-medium text-slate-700 dark:text-slate-200">
                      {inv.parameter}
                    </td>
                    <td className="py-1.5 pr-3 font-mono text-[#0B1F3A] dark:text-white">
                      {inv.siValue}
                    </td>
                    <td className="py-1.5 text-slate-500 dark:text-slate-400">
                      {inv.conventionalValue || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Domain B: Dedicated Haemodynamic Data Panel (zero decorative video!) */}
        {question.haemodynamicInputPanel && question.haemodynamicInputPanel.length > 0 && (
          <div className="rounded-lg border border-sky-200 dark:border-sky-900/50 bg-sky-50/50 dark:bg-sky-950/20 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A] dark:text-white">
                <Calculator className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                <span>Haemodynamic &amp; Doppler Data Panel</span>
              </div>
              <button
                type="button"
                onClick={() => setShowCalculatorTool((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>
                  {showCalculatorTool ? 'Hide Calculation Scratchpad' : 'Open Blank Calculation Lab'}
                </span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
              {question.haemodynamicInputPanel.map((row, i) => (
                <div
                  key={`${row.label}_${i}`}
                  className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <span className="text-slate-600 dark:text-slate-400">{row.label}</span>
                  <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                    {row.value}
                    {row.unit ? ` ${row.unit}` : ''}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Optional Tools Row */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowStructuredForm((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>
              {showStructuredForm
                ? 'Hide Structured Echo Reporting Form'
                : 'Optional: Systematic Echo Reporting Worksheet'}
            </span>
          </button>
        </div>
      </div>

      {/* Optional Embedded Blank Calculation Lab (zero prefilled spoilers) */}
      {showCalculatorTool && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 bg-slate-50/50 dark:bg-[#091426]">
          <EchoCalculationLaboratory incomingHandoffs={[]} onDismissHandoff={() => {}} />
        </div>
      )}

      {/* Optional Structured Interpretation Practice Form */}
      {showStructuredForm && (
        <EchoStructuredInterpretationForm value={structuredDraft} onChange={setStructuredDraft} />
      )}

      {/* Best-of-Five Answer Options */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Select the Single Best Answer (Best-of-Five)
        </h3>

        <div className="space-y-2.5">
          {question.options.map((opt, idx) => {
            const isSelected = selectedIndex === idx;
            const isCorrectOption = gradedResult ? gradedResult.correctIndex === idx : false;
            const isWrongSelected =
              gradedResult && isSelected && gradedResult.correctIndex !== idx;

            let borderClasses =
              'border-slate-200 dark:border-slate-800 hover:border-[#0B1F3A] dark:hover:border-slate-600';
            if (gradedResult) {
              if (isCorrectOption) {
                borderClasses =
                  'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-600';
              } else if (isWrongSelected) {
                borderClasses =
                  'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30 dark:border-rose-600';
              }
            } else if (isSelected) {
              borderClasses =
                'border-[#0B1F3A] dark:border-[#9F1239] bg-slate-50 dark:bg-rose-950/20';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={Boolean(gradedResult)}
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left rounded-xl border p-3.5 transition-colors flex items-start gap-3 ${borderClasses} ${
                  gradedResult ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <span className="font-mono text-xs font-bold w-6 h-6 rounded-md bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-white flex items-center justify-center shrink-0 mt-0.5">
                  {LETTERS[idx]}
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="text-sm text-slate-800 dark:text-slate-100 leading-snug">
                    {opt}
                  </div>
                  {gradedResult && (
                    <p
                      className={`text-xs leading-relaxed ${
                        isCorrectOption
                          ? 'text-emerald-900 dark:text-emerald-300 font-medium'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {gradedResult.optionExplanations[idx]}
                    </p>
                  )}
                </div>
                {gradedResult && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {gradedResult && isWrongSelected && (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Confidence & Submit Bar */}
        {!gradedResult && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Confidence:</span>
              {(['low', 'medium', 'high'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setConfidence(lvl)}
                  className={`px-2.5 py-1 rounded-md border text-xs capitalize cursor-pointer ${
                    confidence === lvl
                      ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-transparent'
                      : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {user ? (
              <button
                type="button"
                disabled={selectedIndex === null || submitting}
                onClick={() => void handleSubmit()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:opacity-90 disabled:opacity-40 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Submit Answer for Grading</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Submit &amp; Grade</span>
              </button>
            )}
          </div>
        )}

        {submitError && (
          <p className="text-xs text-[#9F1239] dark:text-rose-400 font-medium">{submitError}</p>
        )}
      </div>

      {/* Post-Submission Full 14-Section Tutor Mode Educational Explanation */}
      {gradedResult && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div
            className={`rounded-lg p-4 border flex items-start gap-3 ${
              gradedResult.isCorrect
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
            }`}
          >
            {gradedResult.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                {gradedResult.isCorrect
                  ? `Correct — Option ${LETTERS[gradedResult.correctIndex]}`
                  : `Incorrect — Correct Answer is Option ${LETTERS[gradedResult.correctIndex]}`}
              </div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {gradedResult.title}
              </div>
            </div>
          </div>

          <div className="space-y-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <div>
              <h4 className="font-bold text-[#0B1F3A] dark:text-white uppercase tracking-wide text-[11px] mb-1">
                Specialist Clinical Explanation
              </h4>
              <p>{gradedResult.correctAnswerExplanation}</p>
            </div>

            {gradedResult.calculationSpec && (
              <div className="rounded-lg border border-sky-200 dark:border-sky-900/50 bg-sky-50/50 dark:bg-sky-950/20 p-4 space-y-2">
                <h4 className="font-bold text-[#0B1F3A] dark:text-white uppercase tracking-wide text-[11px]">
                  Step-by-Step Haemodynamic Calculation Resolution
                </h4>
                <div className="font-mono text-[11px] text-[#0B1F3A] dark:text-sky-200">
                  Formula: {gradedResult.calculationSpec.formulaUsed}
                </div>
                <ol className="list-decimal list-inside space-y-1 font-mono text-[11px]">
                  {gradedResult.calculationSpec.calculationSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
                <div className="font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  Verified Reference Result:{' '}
                  {gradedResult.calculationSpec.calculatedReferenceResult.metricLabel} ={' '}
                  {gradedResult.calculationSpec.calculatedReferenceResult.formatted}
                  {gradedResult.calculationSpec.calculatedReferenceResult.secondaryFormatted
                    ? ` · ${gradedResult.calculationSpec.calculatedReferenceResult.secondaryMetricLabel} = ${gradedResult.calculationSpec.calculatedReferenceResult.secondaryFormatted}`
                    : ''}
                </div>
                {gradedResult.calculationSpec.assumptionsAndLimitations.length > 0 && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Assumptions / Limitations:{' '}
                    {gradedResult.calculationSpec.assumptionsAndLimitations.join(' ')}
                  </p>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <h4 className="font-bold text-[#0B1F3A] dark:text-white text-[11px] uppercase">
                  Pathophysiology
                </h4>
                <p>{gradedResult.pathophysiology}</p>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <h4 className="font-bold text-[#0B1F3A] dark:text-white text-[11px] uppercase">
                  Diagnostic Reasoning Pathway
                </h4>
                <p>{gradedResult.diagnosticReasoningPathway}</p>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <h4 className="font-bold text-[#0B1F3A] dark:text-white text-[11px] uppercase">
                  Clinical Management Implications
                </h4>
                <p>{gradedResult.clinicalManagementImplications}</p>
              </div>
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <h4 className="font-bold text-[#0B1F3A] dark:text-white text-[11px] uppercase">
                  Guideline Comparison &amp; Limitations
                </h4>
                <p>{gradedResult.guidelineComparisonNotes}</p>
                {gradedResult.limitationsOfSingleViewOrData && (
                  <p className="pt-1 text-slate-500 dark:text-slate-400">
                    <strong>Limitations:</strong> {gradedResult.limitationsOfSingleViewOrData}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5 space-y-1">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-[11px] uppercase">
                  Examination Pearl
                </h4>
                <p>{gradedResult.examinationPearl}</p>
              </div>
              <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 p-3.5 space-y-1">
                <h4 className="font-bold text-amber-900 dark:text-amber-300 text-[11px] uppercase">
                  Common Examination Trap
                </h4>
                <p>{gradedResult.commonExaminationTrap}</p>
              </div>
            </div>

            {/* Verified Official Guidelines */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 space-y-1.5">
              <h4 className="font-bold text-[#0B1F3A] dark:text-white text-[11px] uppercase flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#9F1239] dark:text-rose-400" />
                <span>Verified Official Guideline References</span>
              </h4>
              <ul className="space-y-1">
                {gradedResult.guidelineReferences.map((ref) => (
                  <li key={ref.id} className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B1F3A] dark:text-sky-300 hover:underline inline-flex items-center gap-1"
                    >
                      <span>
                        [{ref.year}] {ref.organization} — {ref.title}
                      </span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Post-Submission Media Provenance & Licence Attribution */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 space-y-1 text-[11px]">
              <h4 className="font-bold text-[#0B1F3A] dark:text-white uppercase">
                Media Provenance &amp; Licence Attribution
              </h4>
              {gradedResult.provenance.sourceAttribution && (
                <p>
                  <strong>Source:</strong> {gradedResult.provenance.sourceAttribution}
                </p>
              )}
              {gradedResult.provenance.licenceReference && (
                <p>
                  <strong>Licence:</strong> {gradedResult.provenance.licenceReference}
                  {gradedResult.provenance.shareAlikeRequired
                    ? ' (ShareAlike obligation preserved)'
                    : ''}
                </p>
              )}
              <p className="text-slate-500 dark:text-slate-400">
                De-identification: {gradedResult.provenance.deIdentificationStatus} ·{' '}
                {gradedResult.provenance.attributionHandlingNote}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
