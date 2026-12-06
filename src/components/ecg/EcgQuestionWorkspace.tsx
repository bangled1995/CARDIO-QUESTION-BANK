import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Flag,
  Info,
  Layers,
  Loader2,
  Ruler,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../../data/cardiologyGuidelineComparisons';
import { CARDIOLOGY_TRIAL_BY_ID } from '../../data/cardiologyTrialsRegistry';
import {
  ECG_QUESTION_DOMAIN_LABELS,
  EMPTY_STRUCTURED_ECG_INTERPRETATION,
  type CardiologyEcgQuestionRecord,
  type EcgAnnotation,
  type EcgCaliperResult,
  type EcgMeasurementEvaluationResult,
  type EcgWaveformPayload,
  type SanitizedPreSubmissionEcgQuestion,
  type StructuredEcgInterpretation,
} from '../../types/ecg';
import { evaluateEcgMeasurementSubmission } from '../../utils/ecgMeasurementChallenge';
import { loadExternalEcgWaveform } from '../../utils/ecgWaveformLoader';
import { GuidelineComparisonCard } from '../GuidelineComparisonCard';
import { EcgCalculatorsPanel } from './EcgCalculatorsPanel';
import { EcgStructuredInterpretationForm } from './EcgStructuredInterpretationForm';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

interface EcgQuestionWorkspaceProps {
  sanitizedQuestion: SanitizedPreSubmissionEcgQuestion;
  /** Full record only passed for Admin Preview; learners receive post-submission grading from server */
  fullQuestion?: CardiologyEcgQuestionRecord | null;
  caseAnnotations?: EcgAnnotation[];
  isAdminPreview?: boolean;
  isDarkTheme: boolean;
  questionIndexLabel?: string;
  onPrevQuestion?: () => void;
  onNextQuestion?: () => void;
  onSubmitted?: (result: { questionId: string; isCorrect: boolean; timeSpentSec: number }) => void;
}

interface ResolvedPostSubmitPayload {
  correctIndex: number;
  title: string;
  ecgCategory: CardiologyEcgQuestionRecord['ecgCategory'];
  category: CardiologyEcgQuestionRecord['category'];
  subcategory: string;
  correctAnswerExplanation: string;
  incorrectOptionExplanations: Record<'0' | '1' | '2' | '3' | '4', string>;
  pathophysiology: string;
  clinicalManagementImplications: string;
  examinationPearl: string;
  commonExaminationTrap: string;
  structuredEcgInterpretation: StructuredEcgInterpretation;
  guidelineReferences: CardiologyEcgQuestionRecord['guidelineReferences'];
  guidelineComparisonId?: string;
  trialReferenceIds: string[];
  guidelineFramework?: CardiologyEcgQuestionRecord['guidelineFramework'];
  version?: number;
}

export const EcgQuestionWorkspace: React.FC<EcgQuestionWorkspaceProps> = ({
  sanitizedQuestion,
  fullQuestion = null,
  caseAnnotations = [],
  isAdminPreview = false,
  isDarkTheme,
  questionIndexLabel,
  onPrevQuestion,
  onNextQuestion,
  onSubmitted,
}) => {
  const {
    user,
    attempts,
    recordQuestionAttempt,
    toggleQuestionBookmark,
    toggleQuestionFlag,
    createFlashcardFromQuestion,
  } = useCardiology();

  const [waveform, setWaveform] = useState<EcgWaveformPayload | null>(null);
  const [loadingWaveform, setLoadingWaveform] = useState(true);
  const [waveformError, setWaveformError] = useState<string | null>(null);

  const [vignetteExpanded, setVignetteExpanded] = useState(true);
  const [showStructuredForm, setShowStructuredForm] = useState(false);
  const [structuredForm, setStructuredForm] = useState<StructuredEcgInterpretation>({
    ...EMPTY_STRUCTURED_ECG_INTERPRETATION,
  });
  const [latestCaliper, setLatestCaliper] = useState<EcgCaliperResult | null>(null);

  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [confidenceLevel, setConfidenceLevel] = useState<'low' | 'medium' | 'high' | undefined>(undefined);
  const [measurementInput, setMeasurementInput] = useState('');
  const [measurementEval, setMeasurementEval] = useState<EcgMeasurementEvaluationResult | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [serverGraded, setServerGraded] = useState<ResolvedPostSubmitPayload | null>(null);
  const [showPostAnnotations, setShowPostAnnotations] = useState(true);
  const [flashcardSaved, setFlashcardSaved] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const startedAtRef = useRef<number>(Date.now());

  // Optional AI Tutor panel state
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorPrompt, setTutorPrompt] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorResponse, setTutorResponse] = useState<string | null>(null);
  const [tutorError, setTutorError] = useState<string | null>(null);

  // Reset per-question state cleanly when question changes
  useEffect(() => {
    setSelectedOptionIdx(null);
    setConfidenceLevel(undefined);
    setMeasurementInput('');
    setMeasurementEval(null);
    setSubmitted(false);
    setSubmitting(false);
    setSubmitError(null);
    setServerGraded(null);
    setShowPostAnnotations(true);
    setFlashcardSaved(false);
    setStructuredForm({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION });
    setTutorOpen(false);
    setTutorResponse(null);
    setTutorError(null);
    setTutorPrompt('');
    startedAtRef.current = Date.now();
    setElapsedSec(0);
  }, [sanitizedQuestion.id]);

  // Lightweight timer while awaiting submission
  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, sanitizedQuestion.id]);

  // Lazy load authentic opaque waveform asset (never embeds waveform arrays in question docs)
  useEffect(() => {
    const controller = new AbortController();
    setLoadingWaveform(true);
    setWaveformError(null);

    const run = async () => {
      try {
        const authToken = isAdminPreview && user ? await user.getIdToken() : undefined;
        const payload = await loadExternalEcgWaveform(
          sanitizedQuestion.waveformAssetRef,
          controller.signal,
          { authToken }
        );
        if (!controller.signal.aborted) {
          setWaveform(payload);
        }
      } catch (err) {
        if (controller.signal.aborted) return;
        setWaveform(null);
        setWaveformError(
          err instanceof Error ? err.message : 'Unable to load authentic ECG waveform asset.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoadingWaveform(false);
        }
      }
    };

    void run();
    return () => controller.abort();
  }, [sanitizedQuestion.waveformAssetRef, isAdminPreview, user]);

  const existingAttempt = attempts[sanitizedQuestion.id];
  const isBookmarked = Boolean(existingAttempt?.bookmarked);
  const isFlagged = Boolean(existingAttempt?.flagged);

  const resolvedPostSubmit: ResolvedPostSubmitPayload | null = useMemo(() => {
    if (!submitted) return null;
    if (serverGraded) return serverGraded;
    if (fullQuestion) {
      return {
        correctIndex: fullQuestion.correctIndex,
        title: fullQuestion.title,
        ecgCategory: fullQuestion.ecgCategory,
        category: fullQuestion.category,
        subcategory: fullQuestion.subcategory,
        correctAnswerExplanation: fullQuestion.correctAnswerExplanation,
        incorrectOptionExplanations: fullQuestion.incorrectOptionExplanations,
        pathophysiology: fullQuestion.pathophysiology,
        clinicalManagementImplications: fullQuestion.clinicalManagementImplications,
        examinationPearl: fullQuestion.examinationPearl,
        commonExaminationTrap: fullQuestion.commonExaminationTrap,
        structuredEcgInterpretation: fullQuestion.structuredEcgInterpretation,
        guidelineReferences: fullQuestion.guidelineReferences,
        guidelineComparisonId: fullQuestion.guidelineComparisonId,
        trialReferenceIds: fullQuestion.trialReferenceIds,
        guidelineFramework: fullQuestion.guidelineFramework,
        version: fullQuestion.version,
      };
    }
    return null;
  }, [submitted, serverGraded, fullQuestion]);

  const guidelineComparison = useMemo(() => {
    if (!submitted || !resolvedPostSubmit?.guidelineComparisonId) return null;
    return (
      CARDIOLOGY_GUIDELINE_COMPARISONS.find(
        (c) => c.id === resolvedPostSubmit.guidelineComparisonId
      ) || null
    );
  }, [submitted, resolvedPostSubmit?.guidelineComparisonId]);

  const linkedTrials = useMemo(() => {
    if (!submitted || !resolvedPostSubmit) return [];
    return (resolvedPostSubmit.trialReferenceIds || [])
      .map((id) => CARDIOLOGY_TRIAL_BY_ID[id])
      .filter(Boolean);
  }, [submitted, resolvedPostSubmit]);

  const displayedAnnotations = useMemo(() => {
    if (!submitted) {
      // Strictly non-spoiler annotations only prior to submission
      return sanitizedQuestion.nonSpoilerAnnotations;
    }
    return showPostAnnotations ? caseAnnotations : [];
  }, [submitted, sanitizedQuestion.nonSpoilerAnnotations, showPostAnnotations, caseAnnotations]);

  const transferCaliperToInput = () => {
    if (!latestCaliper || !sanitizedQuestion.measurementChallengePrompt) return;
    const param = sanitizedQuestion.measurementChallengePrompt.parameter;
    if (param === 'heart_rate' && latestCaliper.calculatedHeartRateBpm !== null) {
      setMeasurementInput(String(Math.round(latestCaliper.calculatedHeartRateBpm)));
    } else if (param === 'st_deviation' || param === 'wave_amplitude') {
      setMeasurementInput(latestCaliper.signedVoltageMv.toFixed(2));
    } else {
      setMeasurementInput(String(Math.round(latestCaliper.deltaTimeMs)));
    }
  };

  const handleSubmit = async () => {
    if (selectedOptionIdx === null || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    const timeSpentSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    setElapsedSec(timeSpentSec);

    try {
      let evalResult: EcgMeasurementEvaluationResult | null = null;
      let isCorrect = false;
      let gradedPayload: ResolvedPostSubmitPayload | null = null;

      const parsedMeasVal =
        measurementInput.trim() !== '' && Number.isFinite(Number(measurementInput))
          ? Number(measurementInput)
          : undefined;

      if (fullQuestion) {
        if (fullQuestion.measurementChallenge && parsedMeasVal !== undefined) {
          evalResult = evaluateEcgMeasurementSubmission({
            spec: fullQuestion.measurementChallenge,
            learnerValue: parsedMeasVal,
          });
          setMeasurementEval(evalResult);
        }
        isCorrect = selectedOptionIdx === fullQuestion.correctIndex;
        gradedPayload = {
          correctIndex: fullQuestion.correctIndex,
          title: fullQuestion.title,
          ecgCategory: fullQuestion.ecgCategory,
          category: fullQuestion.category,
          subcategory: fullQuestion.subcategory,
          correctAnswerExplanation: fullQuestion.correctAnswerExplanation,
          incorrectOptionExplanations: fullQuestion.incorrectOptionExplanations,
          pathophysiology: fullQuestion.pathophysiology,
          clinicalManagementImplications: fullQuestion.clinicalManagementImplications,
          examinationPearl: fullQuestion.examinationPearl,
          commonExaminationTrap: fullQuestion.commonExaminationTrap,
          structuredEcgInterpretation: fullQuestion.structuredEcgInterpretation,
          guidelineReferences: fullQuestion.guidelineReferences,
          guidelineComparisonId: fullQuestion.guidelineComparisonId,
          trialReferenceIds: fullQuestion.trialReferenceIds,
          guidelineFramework: fullQuestion.guidelineFramework,
          version: fullQuestion.version,
        };
      } else {
        // Learner zero-disclosure path: grade strictly via server endpoint post-submission
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (user) {
          headers.Authorization = `Bearer ${await user.getIdToken()}`;
        }
        const resp = await fetch(
          `/api/cardiology/ecg-questions/${encodeURIComponent(sanitizedQuestion.id)}/grade`,
          {
            method: 'POST',
            headers,
            body: JSON.stringify({
              selectedIndex: selectedOptionIdx,
              ...(parsedMeasVal !== undefined ? { measurementValue: parsedMeasVal } : {}),
            }),
          }
        );
        const json = (await resp.json()) as Partial<ResolvedPostSubmitPayload> & {
          isCorrect?: boolean;
          measurementEvaluation?: EcgMeasurementEvaluationResult | null;
          error?: string;
        };
        if (!resp.ok || typeof json.correctIndex !== 'number') {
          throw new Error(
            json.error ||
              'Server-side grading for this published ECG question is currently unavailable.'
          );
        }
        evalResult = json.measurementEvaluation || null;
        if (evalResult) setMeasurementEval(evalResult);
        isCorrect = Boolean(json.isCorrect);
        gradedPayload = {
          correctIndex: json.correctIndex,
          title: json.title || sanitizedQuestion.ecgCaseCode,
          ecgCategory: json.ecgCategory || 'Other / Uncategorised',
          category: json.category || 'Arrhythmias',
          subcategory: json.subcategory || 'ECG Interpretation',
          correctAnswerExplanation: json.correctAnswerExplanation || '',
          incorrectOptionExplanations:
            json.incorrectOptionExplanations || { '0': '', '1': '', '2': '', '3': '', '4': '' },
          pathophysiology: json.pathophysiology || '',
          clinicalManagementImplications: json.clinicalManagementImplications || '',
          examinationPearl: json.examinationPearl || '',
          commonExaminationTrap: json.commonExaminationTrap || '',
          structuredEcgInterpretation:
            json.structuredEcgInterpretation || { ...EMPTY_STRUCTURED_ECG_INTERPRETATION },
          guidelineReferences: json.guidelineReferences || [],
          guidelineComparisonId: json.guidelineComparisonId,
          trialReferenceIds: json.trialReferenceIds || [],
          guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
          version: 1,
        };
        setServerGraded(gradedPayload);
      }

      setSubmitted(true);

      if (!isAdminPreview && gradedPayload) {
        await recordQuestionAttempt({
          question: {
            id: sanitizedQuestion.id,
            category: gradedPayload.category,
            subcategory: gradedPayload.subcategory,
            difficulty: sanitizedQuestion.difficulty,
            guidelineFramework: gradedPayload.guidelineFramework || 'Comparative (ESC vs ACC/AHA)',
            trialReferenceIds: gradedPayload.trialReferenceIds,
            version: gradedPayload.version || 1,
          },
          selectedIndex: selectedOptionIdx,
          isCorrect,
          timeSpentSec,
          modality: 'ecg',
          ecgDomain: sanitizedQuestion.ecgDomain,
          ecgCategory: gradedPayload.ecgCategory,
          linkedEcgCaseId: sanitizedQuestion.linkedEcgCaseId,
          measurementErrorDelta: evalResult?.absDelta ?? undefined,
          confidenceLevel,
        });
      }

      onSubmitted?.({ questionId: sanitizedQuestion.id, isCorrect, timeSpentSec });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to grade ECG question submission.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateFlashcard = async () => {
    if (!submitted || !resolvedPostSubmit) return;
    await createFlashcardFromQuestion({
      sourceQuestionId: sanitizedQuestion.id,
      topic: resolvedPostSubmit.category,
      subtopic: resolvedPostSubmit.subcategory,
      front: `[ECG ${sanitizedQuestion.ecgCaseCode}] ${resolvedPostSubmit.title} — Key diagnostic features & management?`,
      answer: `${sanitizedQuestion.options[resolvedPostSubmit.correctIndex]}\n\nECG Pearl: ${resolvedPostSubmit.examinationPearl}\nCommon Trap: ${resolvedPostSubmit.commonExaminationTrap}`,
      guidelineAnchor: resolvedPostSubmit.guidelineReferences[0]
        ? `${resolvedPostSubmit.guidelineReferences[0].organization} ${resolvedPostSubmit.guidelineReferences[0].year}: ${resolvedPostSubmit.guidelineReferences[0].title}`
        : undefined,
    });
    setFlashcardSaved(true);
  };

  const handleAskTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submitted || !resolvedPostSubmit || !user) {
      setTutorError('Sign in with your Google account to ask the optional AI Tutor.');
      return;
    }
    setTutorLoading(true);
    setTutorError(null);
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/cardiology/tutor-explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          question: {
            category: resolvedPostSubmit.category,
            clinicalVignette: sanitizedQuestion.clinicalVignette,
            options: sanitizedQuestion.options,
            correctIndex: resolvedPostSubmit.correctIndex,
            selectedIndex: selectedOptionIdx ?? 0,
            correctAnswerExplanation: resolvedPostSubmit.correctAnswerExplanation,
          },
          learnerQuestion: tutorPrompt.trim() || undefined,
        }),
      });
      const json = (await resp.json()) as { explanation?: string; error?: string };
      if (!resp.ok) {
        throw new Error(json.error || `AI Tutor returned HTTP ${resp.status}.`);
      }
      setTutorResponse(json.explanation || 'No explanation returned.');
    } catch (err) {
      setTutorError(
        err instanceof Error
          ? err.message
          : 'AI Tutor is currently unavailable. Full specialist explanations remain available below.'
      );
    } finally {
      setTutorLoading(false);
    }
  };

  // Strip the verbatim disclosure prefix from the body display so we render it cleanly in a dedicated banner
  const vignetteBody = sanitizedQuestion.clinicalVignette
    .replace(sanitizedQuestion.simulatedScenarioDisclosure, '')
    .trim();

  return (
    <div className="space-y-5">
      {/* Top Bar: Opaque Case Code, Domain, Difficulty, Timer & Navigation (ZERO diagnostic spoilers before submit) */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {questionIndexLabel && (
            <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
              {questionIndexLabel}
            </span>
          )}
          <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
            {sanitizedQuestion.ecgCaseCode}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span className="font-medium text-[#9F1239] dark:text-rose-400">
            {ECG_QUESTION_DOMAIN_LABELS[sanitizedQuestion.ecgDomain]}
          </span>
          <span className="text-slate-300 dark:text-slate-700">·</span>
          <span className="text-slate-600 dark:text-slate-300">{sanitizedQuestion.difficulty}</span>
          {isAdminPreview && fullQuestion && (
            <span className="rounded bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              Admin Draft Preview ({fullQuestion.workflowStatus} · {fullQuestion.draftCompletenessStatus})
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-500 dark:text-slate-400 mr-1">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {Math.floor(elapsedSec / 60)}:{String(elapsedSec % 60).padStart(2, '0')}
            </span>
          </span>
          <button
            type="button"
            disabled={isAdminPreview}
            onClick={() =>
              void toggleQuestionBookmark(
                sanitizedQuestion.id,
                resolvedPostSubmit?.category || fullQuestion?.category || 'Arrhythmias'
              )
            }
            title="Bookmark ECG question"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-medium transition-colors cursor-pointer disabled:opacity-40 ${
              isBookmarked
                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-500 dark:bg-rose-700'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Bookmark'}</span>
          </button>
          <button
            type="button"
            disabled={isAdminPreview}
            onClick={() =>
              void toggleQuestionFlag(
                sanitizedQuestion.id,
                resolvedPostSubmit?.category || fullQuestion?.category || 'Arrhythmias'
              )
            }
            title="Flag for review"
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-medium transition-colors cursor-pointer disabled:opacity-40 ${
              isFlagged
                ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isFlagged ? 'Flagged' : 'Flag'}</span>
          </button>
          {onPrevQuestion && (
            <button
              type="button"
              onClick={onPrevQuestion}
              className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Previous ECG question"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          {onNextQuestion && (
            <button
              type="button"
              onClick={onNextQuestion}
              className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Next ECG question"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {/* Mandatory Simulated Clinical Scenario Disclosure Banner (Section 5) */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 px-4 py-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
        <span>{sanitizedQuestion.simulatedScenarioDisclosure}</span>
      </div>

      {/* Clinical Vignette + Examination + Investigations */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30]">
        <button
          type="button"
          onClick={() => setVignetteExpanded((v) => !v)}
          className="w-full flex items-center justify-between px-5 py-3.5 text-left cursor-pointer"
        >
          <div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Clinical Presentation &amp; Investigations
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {sanitizedQuestion.patientDemographics}
            </p>
          </div>
          <span className="text-slate-400">
            {vignetteExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </span>
        </button>

        {vignetteExpanded && (
          <div className="border-t border-slate-100 dark:border-slate-800 px-5 py-4 space-y-4 text-sm text-[#0B1F3A] dark:text-slate-100 leading-relaxed">
            <p>{vignetteBody}</p>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3">
                <div className="font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Relevant History
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {sanitizedQuestion.medicalHistory}
                </p>
              </div>
              <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3">
                <div className="font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Clinical Examination
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {sanitizedQuestion.clinicalExamination}
                </p>
              </div>
            </div>

            {sanitizedQuestion.investigations.length > 0 && (
              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Investigation</th>
                      <th className="px-3 py-2 font-semibold">SI Value</th>
                      <th className="px-3 py-2 font-semibold">Conventional</th>
                      <th className="px-3 py-2 font-semibold">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                    {sanitizedQuestion.investigations.map((inv, idx) => (
                      <tr key={`${inv.parameter}_${idx}`}>
                        <td className="px-3 py-2 font-sans font-medium text-[#0B1F3A] dark:text-slate-100">
                          {inv.parameter}
                        </td>
                        <td
                          className={`px-3 py-2 ${
                            inv.flag === 'Critical' || inv.flag === 'High'
                              ? 'text-[#9F1239] dark:text-rose-400 font-semibold'
                              : inv.flag === 'Low'
                              ? 'text-amber-700 dark:text-amber-400 font-semibold'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {inv.siValue}
                        </td>
                        <td className="px-3 py-2 text-slate-500 dark:text-slate-400">
                          {inv.conventionalValue || '—'}
                        </td>
                        <td className="px-3 py-2 text-slate-500 dark:text-slate-400">
                          {inv.referenceRange || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Large Interactive 12-Lead ECG Viewer (with Post-Submission Toggleable Specialist Annotations) */}
      <div className="space-y-2">
        {submitted && caseAnnotations.length > 0 && (
          <div className="flex items-center justify-between rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/30 px-4 py-2 text-xs">
            <span className="font-medium text-emerald-950 dark:text-emerald-200">
              Specialist ECG Teaching Annotations ({caseAnnotations.length}) unlocked post-submission
            </span>
            <button
              type="button"
              onClick={() => setShowPostAnnotations((v) => !v)}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300 hover:underline cursor-pointer"
            >
              {showPostAnnotations ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showPostAnnotations ? 'Hide Annotations' : 'Show Annotations'}</span>
            </button>
          </div>
        )}

        <InteractiveEcgViewer
          waveform={waveform}
          loading={loadingWaveform}
          errorMessage={waveformError}
          annotations={displayedAnnotations}
          learnerMode={!submitted}
          answerSubmitted={submitted}
          isDarkTheme={isDarkTheme}
          onCaliperMeasured={setLatestCaliper}
        />
      </div>

      {/* Live Caliper Calculators */}
      <EcgCalculatorsPanel latestCaliper={latestCaliper} />

      {/* Optional Caliper Measurement Entry for Domain B Questions */}
      {sanitizedQuestion.measurementChallengePrompt && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Caliper Measurement Input ({sanitizedQuestion.measurementChallengePrompt.targetLead})
              </h3>
            </div>
            {!sanitizedQuestion.measurementChallengePrompt.specialistReferenceValidated && (
              <span className="rounded bg-amber-100 dark:bg-amber-950/50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                Reference pending specialist validation (auto-grading disabled)
              </span>
            )}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {sanitizedQuestion.measurementChallengePrompt.instruction}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="number"
              step="any"
              disabled={submitted}
              value={measurementInput}
              onChange={(e) => setMeasurementInput(e.target.value)}
              placeholder={`Enter value (${sanitizedQuestion.measurementChallengePrompt.unit})`}
              className="w-48 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs text-[#0B1F3A] dark:text-slate-100"
            />
            <span className="font-mono text-xs text-slate-500">
              {sanitizedQuestion.measurementChallengePrompt.unit}
            </span>
            <button
              type="button"
              disabled={submitted || !latestCaliper}
              onClick={transferCaliperToInput}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
            >
              Use Active Caliper Reading
            </button>
          </div>
          {submitted && measurementEval && (
            <div
              className={`rounded-lg border p-3 text-xs space-y-1 ${
                !measurementEval.gradable
                  ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                  : measurementEval.passed
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
              }`}
            >
              <div className="font-semibold">
                {!measurementEval.gradable
                  ? 'Specialist Reference Pending'
                  : measurementEval.passed
                  ? 'Within Clinical Measurement Tolerance'
                  : 'Outside Clinical Measurement Tolerance'}
              </div>
              <p>{measurementEval.explanation}</p>
              <p className="font-mono text-[11px] opacity-80">{measurementEval.gridEquivalentNote}</p>
            </div>
          )}
        </section>
      )}

      {/* Collapsible Optional 17-Field Structured ECG Interpretation Form */}
      <div>
        <button
          type="button"
          onClick={() => setShowStructuredForm((v) => !v)}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 hover:text-[#9F1239] dark:hover:text-rose-400 cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>
            {showStructuredForm ? 'Hide' : 'Open'} Optional 17-Field Structured ECG Interpretation
            Worksheet
          </span>
        </button>
        {showStructuredForm && (
          <div className="mt-3">
            <EcgStructuredInterpretationForm
              value={structuredForm}
              onChange={setStructuredForm}
              onReset={() => setStructuredForm({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION })}
              specialistInterpretation={
                submitted && resolvedPostSubmit
                  ? resolvedPostSubmit.structuredEcgInterpretation
                  : undefined
              }
              revealed={submitted}
            />
          </div>
        )}
      </div>

      {/* Best-of-Five Options Block */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
        <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
          Select the Single Best Answer (A–E)
        </h3>

        <div className="space-y-2.5">
          {sanitizedQuestion.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedOptionIdx === idx;
            const isCorrectOpt =
              submitted && resolvedPostSubmit !== null && idx === resolvedPostSubmit.correctIndex;
            const isWrongSelected =
              submitted &&
              resolvedPostSubmit !== null &&
              isSelected &&
              idx !== resolvedPostSubmit.correctIndex;
            const optionExplanation =
              submitted && resolvedPostSubmit
                ? resolvedPostSubmit.incorrectOptionExplanations[
                    String(idx) as '0' | '1' | '2' | '3' | '4'
                  ]
                : null;

            return (
              <div
                key={letter}
                className={`rounded-lg border transition-colors ${
                  isCorrectOpt
                    ? 'border-emerald-600 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/30'
                    : isWrongSelected
                    ? 'border-[#9F1239] bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/30'
                    : isSelected
                    ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50/60 dark:hover:bg-slate-900/40'
                }`}
              >
                <button
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOptionIdx(idx)}
                  className="flex w-full min-h-[44px] items-start gap-3 px-4 py-3 text-left text-sm cursor-pointer disabled:cursor-default"
                >
                  <span className="font-mono text-xs font-bold text-[#0B1F3A] dark:text-slate-200 pt-0.5">
                    {letter}.
                  </span>
                  <span className="flex-1 text-[#0B1F3A] dark:text-slate-100 leading-relaxed">
                    {opt}
                  </span>
                  {isCorrectOpt && (
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {isWrongSelected && (
                    <XCircle className="h-4 w-4 text-[#9F1239] dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
                {submitted && optionExplanation && (
                  <div className="border-t border-slate-200/70 dark:border-slate-800/70 px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold">
                      {isCorrectOpt ? 'Why this is correct: ' : 'Why this option is less appropriate: '}
                    </span>
                    {optionExplanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {submitError && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 px-4 py-2.5 text-xs text-rose-950 dark:text-rose-200">
            {submitError}
          </div>
        )}

        {!submitted ? (
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Self-reported confidence (optional):</span>
              {(['low', 'medium', 'high'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setConfidenceLevel(confidenceLevel === lvl ? undefined : lvl)}
                  className={`min-h-[36px] rounded-lg border px-2.5 py-1 text-xs font-medium capitalize cursor-pointer ${
                    confidenceLevel === lvl
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-500 dark:bg-[#9F1239]'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={selectedOptionIdx === null || submitting}
                onClick={() => void handleSubmit()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:hover:bg-[#BE123C] disabled:opacity-40 cursor-pointer"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Submit Answer &amp; Reveal Specialist ECG Interpretation</span>
              </button>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Diagnostic title, annotations, and guidelines unlock only after submission.
              </span>
            </div>
          </div>
        ) : resolvedPostSubmit ? (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {selectedOptionIdx === resolvedPostSubmit.correctIndex ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Correct — Option {String.fromCharCode(65 + resolvedPostSubmit.correctIndex)}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#9F1239] dark:text-rose-400">
                  <XCircle className="h-4 w-4" />
                  Incorrect — Best Answer is Option{' '}
                  {String.fromCharCode(65 + resolvedPostSubmit.correctIndex)}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={flashcardSaved}
                onClick={() => void handleCreateFlashcard()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                <BookMarked className="h-3.5 w-3.5" />
                <span>{flashcardSaved ? 'Flashcard Saved' : 'Create Flashcard'}</span>
              </button>
              <button
                type="button"
                onClick={() => setTutorOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#9F1239] dark:text-rose-400" />
                <span>{tutorOpen ? 'Hide AI Tutor' : 'Ask AI Tutor (Optional)'}</span>
              </button>
              {onNextQuestion && (
                <button
                  type="button"
                  onClick={onNextQuestion}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                >
                  <span>Next ECG Case</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ) : null}
      </section>

      {/* Post-Submission Comprehensive Specialist Explanation Panel (strictly hidden prior to submit) */}
      {submitted && resolvedPostSubmit && (
        <div className="space-y-5">
          {/* Core Specialist Explanation + Pearls/Traps */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#9F1239] dark:text-rose-400">
                {resolvedPostSubmit.ecgCategory} · {resolvedPostSubmit.category} ·{' '}
                {resolvedPostSubmit.subcategory}
              </div>
              <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                {resolvedPostSubmit.title}
              </h3>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="font-semibold text-[#0B1F3A] dark:text-white mb-1">
                  Detailed Specialist Explanation
                </h4>
                <p>{resolvedPostSubmit.correctAnswerExplanation}</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] dark:text-white mb-1">
                  Electrophysiological &amp; Clinical Pathophysiology
                </h4>
                <p>{resolvedPostSubmit.pathophysiology}</p>
              </div>
              <div>
                <h4 className="font-semibold text-[#0B1F3A] dark:text-white mb-1">
                  Clinical Management Implications
                </h4>
                <p>{resolvedPostSubmit.clinicalManagementImplications}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/25 p-3.5">
                <div className="font-semibold text-emerald-900 dark:text-emerald-300 mb-1">
                  Examination Pearl
                </div>
                <p className="text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  {resolvedPostSubmit.examinationPearl}
                </p>
              </div>
              <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/25 p-3.5">
                <div className="flex items-center gap-1.5 font-semibold text-[#9F1239] dark:text-rose-300 mb-1">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Common Examination Trap</span>
                </div>
                <p className="text-rose-950 dark:text-rose-200 leading-relaxed">
                  {resolvedPostSubmit.commonExaminationTrap}
                </p>
              </div>
            </div>
          </section>

          {/* Complete 17-Field Specialist ECG Summary Table */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Structured Specialist 12-Lead ECG Interpretation Summary
            </h3>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 text-xs">
              {(
                [
                  ['Recording Quality', resolvedPostSubmit.structuredEcgInterpretation.recordingQuality],
                  ['Heart Rate', resolvedPostSubmit.structuredEcgInterpretation.heartRate],
                  ['Rhythm', resolvedPostSubmit.structuredEcgInterpretation.rhythm],
                  ['Cardiac Axis', resolvedPostSubmit.structuredEcgInterpretation.cardiacAxis],
                  ['P-Wave Morphology', resolvedPostSubmit.structuredEcgInterpretation.pWaveMorphology],
                  ['PR Interval', resolvedPostSubmit.structuredEcgInterpretation.prInterval],
                  ['QRS Duration', resolvedPostSubmit.structuredEcgInterpretation.qrsDuration],
                  ['QRS Morphology', resolvedPostSubmit.structuredEcgInterpretation.qrsMorphology],
                  ['R-Wave Progression', resolvedPostSubmit.structuredEcgInterpretation.rWaveProgression],
                  ['QT Interval', resolvedPostSubmit.structuredEcgInterpretation.qtInterval || 'See QTc'],
                  ['QTc', resolvedPostSubmit.structuredEcgInterpretation.qtAndQtc],
                  ['ST Segment', resolvedPostSubmit.structuredEcgInterpretation.stSegmentAbnormalities],
                  ['T Waves', resolvedPostSubmit.structuredEcgInterpretation.tWaveAbnormalities],
                  ['Final Diagnosis', resolvedPostSubmit.structuredEcgInterpretation.finalInterpretation],
                  ['Differential Diagnoses', resolvedPostSubmit.structuredEcgInterpretation.differentialDiagnoses || '—'],
                  ['Clinical Significance', resolvedPostSubmit.structuredEcgInterpretation.clinicalSignificance],
                  ['Next Management Step', resolvedPostSubmit.structuredEcgInterpretation.nextManagementStep],
                ] as const
              ).map(([label, val]) => (
                <div
                  key={label}
                  className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 px-3 py-2"
                >
                  <div className="font-semibold text-slate-500 dark:text-slate-400 text-[11px]">
                    {label}
                  </div>
                  <div className="mt-0.5 text-[#0B1F3A] dark:text-slate-200 leading-relaxed">
                    {val}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ESC vs ACC/AHA Side-by-Side Comparison Card */}
          {guidelineComparison && <GuidelineComparisonCard comparison={guidelineComparison} />}

          {/* Verified Guidelines & Landmark Trials */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4 text-xs">
            <div>
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white mb-2">
                Verified Guideline References ({resolvedPostSubmit.guidelineReferences.length})
              </h3>
              <ul className="space-y-2">
                {resolvedPostSubmit.guidelineReferences.map((ref, idx) => (
                  <li
                    key={`${ref.id || ref.title}_${idx}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 dark:border-slate-800 px-3 py-2"
                  >
                    <div>
                      <span className="font-semibold text-[#0B1F3A] dark:text-white">
                        {ref.organization} ({ref.year})
                      </span>{' '}
                      — <span className="text-slate-700 dark:text-slate-300">{ref.title}</span>
                      {ref.doi && (
                        <span className="ml-2 font-mono text-[11px] text-slate-400">
                          DOI: {ref.doi}
                        </span>
                      )}
                    </div>
                    {ref.url && (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#9F1239] dark:text-rose-400 hover:underline"
                      >
                        <span>Official Source</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {linkedTrials.length > 0 && (
              <div>
                <h4 className="font-semibold text-[#0B1F3A] dark:text-white mb-2">
                  Linked Landmark Clinical Trials
                </h4>
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                  {linkedTrials.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-3 space-y-1"
                    >
                      <div className="font-semibold text-[#0B1F3A] dark:text-white">
                        {t.name} ({t.publicationYear}) — {t.journal}
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t.clinicalImplications}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Optional Ask AI Tutor Panel */}
          {tutorOpen && (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3 text-xs">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
                <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  Optional Cardiology AI Tutor Follow-Up
                </h3>
              </div>
              <form onSubmit={(e) => void handleAskTutor(e)} className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={tutorPrompt}
                  onChange={(e) => setTutorPrompt(e.target.value)}
                  placeholder="Ask a follow-up question about the ECG mechanism or guideline nuance..."
                  className="flex-1 min-w-[220px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100"
                />
                <button
                  type="submit"
                  disabled={tutorLoading}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 font-semibold text-white disabled:opacity-50 cursor-pointer"
                >
                  {tutorLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>Ask Tutor</span>
                </button>
              </form>
              {tutorError && (
                <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{tutorError}</span>
                </div>
              )}
              {tutorResponse && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-3.5 whitespace-pre-line text-slate-700 dark:text-slate-200 leading-relaxed">
                  {tutorResponse}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
