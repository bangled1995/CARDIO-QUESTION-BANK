import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck, Sparkles, Stethoscope } from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  EMPTY_STRUCTURED_ECG_INTERPRETATION,
  type CardiologyEcgLearnerQuestionDoc,
  type CardiologyEcgQuestionRecord,
  type EcgVivaRecord,
  type EcgWaveformPayload,
  type StructuredEcgInterpretation,
} from '../../types/ecg';
import { buildStructuredEcgVivaEvaluation } from '../../utils/ecgExamEngine';
import { loadExternalEcgWaveform } from '../../utils/ecgWaveformLoader';
import { EcgCalculatorsPanel } from './EcgCalculatorsPanel';
import { EcgStructuredInterpretationForm } from './EcgStructuredInterpretationForm';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

interface EcgStructuredVivaViewProps {
  isDarkTheme: boolean;
  publishedLearnerDocs: CardiologyEcgLearnerQuestionDoc[];
  adminPreviewMode: boolean;
}

export const EcgStructuredVivaView: React.FC<EcgStructuredVivaViewProps> = ({
  isDarkTheme,
  publishedLearnerDocs,
  adminPreviewMode,
}) => {
  const { user, isAdmin } = useCardiology();

  const [adminDrafts, setAdminDrafts] = useState<CardiologyEcgQuestionRecord[]>([]);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('');
  const [waveform, setWaveform] = useState<EcgWaveformPayload | null>(null);
  const [loadingWaveform, setLoadingWaveform] = useState(false);
  const [waveformError, setWaveformError] = useState<string | null>(null);

  const [learnerForm, setLearnerForm] = useState<StructuredEcgInterpretation>({
    ...EMPTY_STRUCTURED_ECG_INTERPRETATION,
  });
  const [vivaResult, setVivaResult] = useState<EcgVivaRecord | null>(null);
  const [selfRatings, setSelfRatings] = useState<
    Partial<Record<keyof StructuredEcgInterpretation, 'accurate' | 'partial' | 'missed'>>
  >({});
  const [aiFeedbackBusy, setAiFeedbackBusy] = useState(false);
  const [aiFeedbackText, setAiFeedbackText] = useState<string | null>(null);
  const [aiFeedbackError, setAiFeedbackError] = useState<string | null>(null);
  const startedAtRef = useRef<number>(Date.now());

  // Admin preview fetches full drafts strictly via authenticated admin endpoint (never bundled)
  useEffect(() => {
    if (!isAdmin || !adminPreviewMode || !user) {
      setAdminDrafts([]);
      return;
    }
    let active = true;
    const loadAdminDrafts = async () => {
      try {
        const token = await user.getIdToken();
        const resp = await fetch('/api/cardiology/admin/ecg-drafts', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!resp.ok) return;
        const json = (await resp.json()) as { drafts?: CardiologyEcgQuestionRecord[] };
        if (!active) return;
        const complete = (json.drafts || []).filter(
          (d) => d.draftCompletenessStatus === 'complete_draft' && d.ecgDomain === 'diagnosis'
        );
        setAdminDrafts(complete);
        if (complete[0] && !selectedQuestionId) {
          setSelectedQuestionId(complete[0].id);
        }
      } catch {
        // ignore
      }
    };
    void loadAdminDrafts();
    return () => {
      active = false;
    };
  }, [isAdmin, adminPreviewMode, user, selectedQuestionId]);

  const activePool = useMemo(() => {
    if (isAdmin && adminPreviewMode && adminDrafts.length > 0) {
      return adminDrafts.map((d) => ({
        id: d.id,
        ecgCaseCode: d.ecgCaseCode,
        difficulty: d.difficulty,
        waveformAssetRef: d.waveformAssetRef,
        linkedEcgCaseId: d.linkedEcgCaseId,
        fullRecord: d as CardiologyEcgQuestionRecord | null,
      }));
    }
    return publishedLearnerDocs
      .filter((d) => d.draftCompletenessStatus === 'complete_draft')
      .map((d) => ({
        id: d.id,
        ecgCaseCode: d.ecgCaseCode,
        difficulty: d.difficulty,
        waveformAssetRef: d.waveformAssetRef,
        linkedEcgCaseId: d.linkedEcgCaseId,
        fullRecord: null as CardiologyEcgQuestionRecord | null,
      }));
  }, [isAdmin, adminPreviewMode, adminDrafts, publishedLearnerDocs]);

  const activeCase =
    activePool.find((c) => c.id === selectedQuestionId) || activePool[0] || null;

  useEffect(() => {
    if (!activeCase) {
      setWaveform(null);
      return;
    }
    const controller = new AbortController();
    setLoadingWaveform(true);
    setWaveformError(null);
    const loadWf = async () => {
      try {
        const token = isAdmin && adminPreviewMode && user ? await user.getIdToken() : undefined;
        const wf = await loadExternalEcgWaveform(activeCase.waveformAssetRef, controller.signal, {
          authToken: token,
        });
        if (!controller.signal.aborted) setWaveform(wf);
      } catch (err) {
        if (controller.signal.aborted) return;
        setWaveform(null);
        setWaveformError(err instanceof Error ? err.message : 'Unable to load ECG trace.');
      } finally {
        if (!controller.signal.aborted) setLoadingWaveform(false);
      }
    };
    void loadWf();
    return () => controller.abort();
  }, [activeCase, isAdmin, adminPreviewMode, user]);

  const handleSubmitViva = () => {
    if (!activeCase?.fullRecord) return;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    const evaluation = buildStructuredEcgVivaEvaluation({
      question: activeCase.fullRecord,
      learnerInterpretation: learnerForm,
      timeSpentSec: elapsedSec,
      selfRatings,
    });
    setVivaResult(evaluation);
  };

  const handleUpdateSelfRating = (
    field: keyof StructuredEcgInterpretation,
    rating: 'accurate' | 'partial' | 'missed'
  ) => {
    const nextRatings = { ...selfRatings, [field]: rating };
    setSelfRatings(nextRatings);
    if (activeCase?.fullRecord && vivaResult) {
      setVivaResult(
        buildStructuredEcgVivaEvaluation({
          question: activeCase.fullRecord,
          learnerInterpretation: learnerForm,
          timeSpentSec: vivaResult.timeSpentSec,
          selfRatings: nextRatings,
          optionalAiFeedback: aiFeedbackText,
        })
      );
    }
  };

  const handleRequestOptionalAiFeedback = async () => {
    if (!activeCase?.fullRecord || !user) return;
    setAiFeedbackBusy(true);
    setAiFeedbackError(null);
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/cardiology/ecg-viva/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ecgCaseCode: activeCase.ecgCaseCode,
          learnerInterpretation: learnerForm,
          specialistInterpretation: activeCase.fullRecord.structuredEcgInterpretation,
        }),
      });
      const json = (await resp.json()) as { feedback?: string; error?: string };
      if (!resp.ok || !json.feedback) {
        throw new Error(json.error || `Optional AI feedback unavailable (HTTP ${resp.status}).`);
      }
      setAiFeedbackText(json.feedback);
    } catch (err) {
      setAiFeedbackError(
        err instanceof Error ? err.message : 'Optional AI Viva feedback is currently unavailable.'
      );
    } finally {
      setAiFeedbackBusy(false);
    }
  };

  if (!activeCase) {
    return (
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-[#9F1239] dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              Structured ECG Viva — 0 Published Clinical Cases Released Yet
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              The Structured ECG Viva presents a complete 12-lead recording alongside the 17-field
              systematic reporting framework, comparing your report against the specialist reference
              with deterministic scoring on validated measurements and a structured self-assessment
              rubric for free-text reasoning. Specialist publication is required before learner cases
              unlock.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
          <span className="font-semibold text-[#0B1F3A] dark:text-white">
            Structured ECG Viva (17-Field Reporting &amp; Specialist Rubric)
          </span>
        </div>
        <select
          aria-label="Select ECG Viva case"
          value={activeCase.id}
          onChange={(e) => {
            setSelectedQuestionId(e.target.value);
            setVivaResult(null);
            setSelfRatings({});
            setAiFeedbackText(null);
            setAiFeedbackError(null);
            setLearnerForm({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION });
            startedAtRef.current = Date.now();
          }}
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
        >
          {activePool.map((c) => (
            <option key={c.id} value={c.id}>
              {c.ecgCaseCode} · {c.difficulty}
            </option>
          ))}
        </select>
      </section>

      <InteractiveEcgViewer
        waveform={waveform}
        loading={loadingWaveform}
        errorMessage={waveformError}
        learnerMode={true}
        answerSubmitted={Boolean(vivaResult)}
        isDarkTheme={isDarkTheme}
      />

      <EcgCalculatorsPanel />

      <EcgStructuredInterpretationForm
        value={learnerForm}
        onChange={setLearnerForm}
        onReset={() => {
          setLearnerForm({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION });
          setVivaResult(null);
          setSelfRatings({});
          setAiFeedbackText(null);
        }}
        revealed={Boolean(vivaResult)}
        onRevealSpecialist={handleSubmitViva}
        revealButtonLabel="Submit Structured Viva & Compare with Specialist Reference"
        specialistInterpretation={activeCase.fullRecord?.structuredEcgInterpretation}
      />

      {vivaResult && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                Structured Viva Self-Assessment Rubric
              </h3>
              <p className="text-slate-500">
                Deterministic numeric checks: {vivaResult.deterministicPassedCount}/
                {vivaResult.deterministicCriteriaCount} · Self-assessed Accurate:{' '}
                {vivaResult.selfAssessedAccurateCount} · Partial:{' '}
                {vivaResult.selfAssessedPartialCount} · Missed: {vivaResult.selfAssessedMissedCount}
              </p>
            </div>
            <button
              type="button"
              disabled={aiFeedbackBusy || !user}
              onClick={() => void handleRequestOptionalAiFeedback()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 disabled:opacity-40 cursor-pointer"
            >
              {aiFeedbackBusy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-[#9F1239]" />
              )}
              <span>Request Optional AI Examiner Feedback</span>
            </button>
          </div>

          {aiFeedbackText && (
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-950 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                <span>Optional AI Examiner Educational Commentary</span>
              </div>
              <p className="whitespace-pre-line text-slate-700 dark:text-slate-200 leading-relaxed">
                {aiFeedbackText}
              </p>
            </div>
          )}
          {aiFeedbackError && (
            <p className="text-amber-800 dark:text-amber-300">{aiFeedbackError}</p>
          )}

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {vivaResult.criteria.map((c) => (
              <div key={c.field} className="py-3 grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
                <div className="lg:col-span-3 font-semibold text-[#0B1F3A] dark:text-white">
                  {c.label}
                </div>
                <div className="lg:col-span-3 text-slate-600 dark:text-slate-300">
                  <div className="text-[10px] uppercase text-slate-400">Your Entry</div>
                  {c.learnerResponse}
                </div>
                <div className="lg:col-span-4 text-slate-700 dark:text-slate-200">
                  <div className="text-[10px] uppercase text-slate-400">Specialist Reference</div>
                  {c.specialistReference}
                </div>
                <div className="lg:col-span-2 flex flex-wrap gap-1 justify-end">
                  {c.gradingType === 'deterministic_numeric' ? (
                    <span
                      className={`font-mono font-semibold ${
                        c.deterministicPassed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#9F1239] dark:text-rose-400'
                      }`}
                    >
                      {c.deterministicPassed ? 'PASS (Numeric)' : 'REVIEW (Numeric)'}
                    </span>
                  ) : (
                    (['accurate', 'partial', 'missed'] as const).map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => handleUpdateSelfRating(c.field, rating)}
                        className={`rounded px-2 py-1 text-[11px] capitalize cursor-pointer ${
                          c.selfAssessmentRating === rating
                            ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                            : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {rating}
                      </button>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
