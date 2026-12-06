import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  History,
  Layers,
  Lock,
  Microscope,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { findPlateById, isVerifiedPathologyImageAvailable } from '../data/pathologyAtlas';
import {
  PATHOLOGY_QUESTIONS,
  type PathologyDiseaseCategory,
  type PathologyQuestion,
  type PathologyTechniqueCategory,
} from '../data/pathologyQuestions';
import { DetailedExplanationPanel } from './QuestionBankView';
import { type QuestionDifficulty } from '../types/nephrology';

type DiseaseFilter = 'ALL' | PathologyDiseaseCategory;
type TechniqueFilter = 'ALL' | PathologyTechniqueCategory;
type DifficultyFilter = 'ALL' | QuestionDifficulty;
type StatusFilter = 'all' | 'unanswered' | 'incorrect' | 'bookmarked';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const DISEASE_CATEGORIES: PathologyDiseaseCategory[] = [
  'Membranous Nephropathy',
  'Lupus Nephritis',
  'IgA Nephropathy',
];

const TECHNIQUE_CATEGORIES: PathologyTechniqueCategory[] = [
  'Light Microscopy',
  'Immunofluorescence',
  'Electron Microscopy',
  'Differential Diagnosis',
  'Classification & Prognosis',
];

export function RenalPathologyQuestionBankView() {
  const {
    questions,
    fetchQuestionsByIds,
    attempts,
    recordAnswer,
    toggleBookmark,
    createFlashcardFromQuestion,
    setActiveModule,
  } = useStudy();

  useEffect(() => {
    void fetchQuestionsByIds(PATHOLOGY_QUESTIONS.map((pq) => pq.id));
  }, [fetchQuestionsByIds]);

  // Merge any admin/Firestore-reviewed overrides from StudyContext `questions` onto PATHOLOGY_QUESTIONS
  const pathologyQuestions = useMemo<PathologyQuestion[]>(() => {
    const contextById = new Map(questions.map((q) => [q.id, q]));
    return PATHOLOGY_QUESTIONS.map((pq) => {
      const override = contextById.get(pq.id);
      if (!override) return pq;
      return {
        ...pq,
        ...override,
        pathologyDisease: pq.pathologyDisease,
        pathologyTechnique: pq.pathologyTechnique,
        linkedAtlasPlateId: pq.linkedAtlasPlateId,
        stainingTechnique: pq.stainingTechnique,
        histopathologyDescription: pq.histopathologyDescription,
        histopathologyLearningPoints: pq.histopathologyLearningPoints,
        clinicalCorrelation: pq.clinicalCorrelation,
        classificationVsTreatmentNote: pq.classificationVsTreatmentNote,
      };
    });
  }, [questions]);

  const [diseaseFilter, setDiseaseFilter] = useState<DiseaseFilter>('ALL');
  const [techniqueFilter, setTechniqueFilter] = useState<TechniqueFilter>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('ALL');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [repeatIds, setRepeatIds] = useState<string[] | null>(null);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [draftSelections, setDraftSelections] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [questionStartedAtMs, setQuestionStartedAtMs] = useState<number>(() => Date.now());
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [flashcardFeedback, setFlashcardFeedback] = useState<Record<string, string>>({});

  // Hydrate revealed state from persisted attempts on initial mount / update
  useEffect(() => {
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const pq of pathologyQuestions) {
        const att = attempts[pq.id];
        if (att && att.attemptCount > 0 && next[pq.id] === undefined) {
          next[pq.id] = true;
        }
      }
      return next;
    });
  }, [attempts, pathologyQuestions]);

  // Filtered question list
  const filteredQuestions = useMemo(() => {
    return pathologyQuestions.filter((pq) => {
      if (repeatIds && !repeatIds.includes(pq.id)) return false;
      if (diseaseFilter !== 'ALL' && pq.pathologyDisease !== diseaseFilter) return false;
      if (techniqueFilter !== 'ALL' && pq.pathologyTechnique !== techniqueFilter) return false;
      if (difficultyFilter !== 'ALL' && pq.difficulty !== difficultyFilter) return false;
      const att = attempts[pq.id];
      if (statusFilter === 'unanswered') {
        if (att && att.attemptCount > 0) return false;
      } else if (statusFilter === 'incorrect') {
        if (!att || att.attemptCount === 0 || att.isCorrect) return false;
      } else if (statusFilter === 'bookmarked') {
        if (!att?.bookmarked) return false;
      }
      return true;
    });
  }, [
    attempts,
    difficultyFilter,
    diseaseFilter,
    pathologyQuestions,
    repeatIds,
    statusFilter,
    techniqueFilter,
  ]);

  const safeIdx =
    filteredQuestions.length > 0 ? Math.min(currentIdx, filteredQuestions.length - 1) : 0;
  const activeQuestion = filteredQuestions[safeIdx] ?? null;

  useEffect(() => {
    setCurrentIdx(0);
  }, [diseaseFilter, techniqueFilter, difficultyFilter, statusFilter, repeatIds]);

  useEffect(() => {
    setQuestionStartedAtMs(Date.now());
  }, [activeQuestion?.id]);

  // Phase 6 Scoring Summary computed live from persisted `attempts`
  const scoringSummary = useMemo(() => {
    let attemptedCount = 0;
    let correctCount = 0;
    let incorrectCount = 0;

    const byDisease = DISEASE_CATEGORIES.map((disease) => ({
      disease,
      total: 0,
      attempted: 0,
      correct: 0,
      accuracy: 0,
    }));

    const byTechnique = TECHNIQUE_CATEGORIES.map((technique) => ({
      technique,
      total: 0,
      attempted: 0,
      correct: 0,
      accuracy: 0,
    }));

    const historyItems: {
      question: PathologyQuestion;
      isCorrect: boolean;
      attemptCount: number;
      incorrectCount: number;
      updatedAtMs: number;
    }[] = [];

    for (const pq of pathologyQuestions) {
      const dEntry = byDisease.find((x) => x.disease === pq.pathologyDisease)!;
      const tEntry = byTechnique.find((x) => x.technique === pq.pathologyTechnique)!;
      dEntry.total += 1;
      tEntry.total += 1;

      const att = attempts[pq.id];
      if (att && att.attemptCount > 0) {
        attemptedCount += 1;
        dEntry.attempted += 1;
        tEntry.attempted += 1;
        if (att.isCorrect) {
          correctCount += 1;
          dEntry.correct += 1;
          tEntry.correct += 1;
        } else {
          incorrectCount += 1;
        }
        historyItems.push({
          question: pq,
          isCorrect: att.isCorrect,
          attemptCount: att.attemptCount,
          incorrectCount: att.incorrectCount,
          updatedAtMs: att.updatedAtMs,
        });
      }
    }

    for (const d of byDisease) {
      d.accuracy = d.attempted > 0 ? Math.round((d.correct / d.attempted) * 100) : 0;
    }
    for (const t of byTechnique) {
      t.accuracy = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0;
    }

    historyItems.sort((a, b) => b.updatedAtMs - a.updatedAtMs);

    const overallAccuracy =
      attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

    return {
      totalQuestions: pathologyQuestions.length,
      attemptedCount,
      correctCount,
      incorrectCount,
      overallAccuracy,
      byDisease,
      byTechnique,
      historyItems,
    };
  }, [attempts, pathologyQuestions]);

  const incorrectQuestionIds = useMemo(
    () =>
      pathologyQuestions
        .filter((pq) => {
          const att = attempts[pq.id];
          return att && att.attemptCount > 0 && !att.isCorrect;
        })
        .map((pq) => pq.id),
    [attempts, pathologyQuestions]
  );

  const activeAttempt = activeQuestion ? attempts[activeQuestion.id] : undefined;
  const isRevealed = activeQuestion ? Boolean(revealedIds[activeQuestion.id]) : false;
  const currentDraftOption = activeQuestion ? draftSelections[activeQuestion.id] : undefined;
  const effectiveSelectedOption =
    currentDraftOption !== undefined
      ? currentDraftOption
      : isRevealed && activeAttempt && activeAttempt.selectedIndex >= 0
      ? activeAttempt.selectedIndex
      : undefined;

  const isBookmarked = Boolean(activeAttempt?.bookmarked);
  const linkedPlate = activeQuestion ? findPlateById(activeQuestion.linkedAtlasPlateId) : null;
  const hasVerifiedImage = isVerifiedPathologyImageAvailable(linkedPlate);

  const handleSelectOption = (idx: number) => {
    if (!activeQuestion || isRevealed) return;
    setDraftSelections((prev) => ({ ...prev, [activeQuestion.id]: idx }));
  };

  const handleSubmitAnswer = async () => {
    if (!activeQuestion || effectiveSelectedOption === undefined) return;
    const elapsedSec = Math.max(1, Math.round((Date.now() - questionStartedAtMs) / 1000));
    setRevealedIds((prev) => ({ ...prev, [activeQuestion.id]: true }));
    await recordAnswer(activeQuestion, effectiveSelectedOption, elapsedSec, {
      allowScoreUpdate: true,
    });
  };

  const handleStartRepeatIncorrect = () => {
    if (incorrectQuestionIds.length === 0) return;
    setRepeatIds(incorrectQuestionIds);
    setDiseaseFilter('ALL');
    setTechniqueFilter('ALL');
    setDifficultyFilter('ALL');
    setStatusFilter('all');
    setRevealedIds((prev) => {
      const next = { ...prev };
      for (const id of incorrectQuestionIds) {
        next[id] = false;
      }
      return next;
    });
    setDraftSelections((prev) => {
      const next = { ...prev };
      for (const id of incorrectQuestionIds) {
        delete next[id];
      }
      return next;
    });
    setCurrentIdx(0);
  };

  const handleReattemptCurrent = () => {
    if (!activeQuestion) return;
    setRevealedIds((prev) => ({ ...prev, [activeQuestion.id]: false }));
    setDraftSelections((prev) => {
      const next = { ...prev };
      delete next[activeQuestion.id];
      return next;
    });
    setQuestionStartedAtMs(Date.now());
  };

  const handleResetAllFilters = () => {
    setDiseaseFilter('ALL');
    setTechniqueFilter('ALL');
    setDifficultyFilter('ALL');
    setStatusFilter('all');
    setRepeatIds(null);
    setCurrentIdx(0);
  };

  const handleCreateFlashcardFromVerified = async (q: PathologyQuestion) => {
    if (q.verificationStatus !== 'Verified & Approved') return;
    const res = await createFlashcardFromQuestion(q, 'qbank');
    setFlashcardFeedback((prev) => ({
      ...prev,
      [q.id]: res.duplicate
        ? 'Already in Revision Centre flashcards'
        : 'Saved to Revision Centre flashcards',
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header & Governance Summary */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded bg-[#0B1F3A] text-white text-[11px] font-semibold tracking-wide">
              RENAL PATHOLOGY QUESTION BANK
            </span>
            <span className="text-xs font-medium text-teal-800">
              {pathologyQuestions.length} ESENeph Postgraduate Questions · Membranous · Lupus · IgA
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md font-medium">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            Initial 15 Questions Labeled DRAFT Pending Specialist Medical Review
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Challenging Single Best Answer (5-option) questions testing light microscopy,
          immunofluorescence, electron microscopy, differential diagnosis, and classification/prognosis.
          Answers remain hidden until submitted; incorrect responses automatically sync to your{' '}
          <button
            type="button"
            onClick={() => setActiveModule('weakness')}
            className="text-teal-700 font-semibold hover:underline"
          >
            Weakness Tracker
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => setActiveModule('dashboard')}
            className="text-teal-700 font-semibold hover:underline"
          >
            Dashboard
          </button>
          .
        </p>
      </div>

      {/* Phase 6: Results Summary & Breakdown by Disease and Technique */}
      <section
        aria-label="Renal Pathology Scoring Summary"
        className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div>
              <span className="text-slate-500">Attempted: </span>
              <span className="font-mono font-bold text-[#0B1F3A]">
                {scoringSummary.attemptedCount} / {scoringSummary.totalQuestions}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Correct: </span>
              <span className="font-mono font-bold text-teal-700">
                {scoringSummary.correctCount}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Incorrect: </span>
              <span className="font-mono font-bold text-red-700">
                {scoringSummary.incorrectCount}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Accuracy: </span>
              <span className="font-mono font-bold text-[#0B1F3A]">
                {scoringSummary.overallAccuracy}%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={incorrectQuestionIds.length === 0}
              onClick={handleStartRepeatIncorrect}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Repeat Incorrect ({incorrectQuestionIds.length})
            </button>
            <button
              type="button"
              onClick={() => setShowHistory((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <History className="w-3.5 h-3.5" />
              Completion History ({scoringSummary.historyItems.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          {/* Accuracy by Disease */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold text-[#0B1F3A] uppercase tracking-wide">
              Accuracy by Disease
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {scoringSummary.byDisease.map((item) => (
                <div
                  key={item.disease}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 space-y-0.5"
                >
                  <p className="font-semibold text-[#0B1F3A] truncate">{item.disease}</p>
                  <p className="font-mono text-[11px] text-slate-600">
                    {item.attempted}/{item.total} done ·{' '}
                    <span
                      className={
                        item.attempted === 0
                          ? 'text-slate-500'
                          : item.accuracy >= 65
                          ? 'text-teal-700 font-bold'
                          : 'text-red-700 font-bold'
                      }
                    >
                      {item.attempted > 0 ? `${item.accuracy}%` : '—'}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Accuracy by Histopathology Technique */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold text-[#0B1F3A] uppercase tracking-wide">
              Accuracy by Histopathology Technique
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              {scoringSummary.byTechnique.map((item) => (
                <div
                  key={item.technique}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-2 space-y-0.5"
                >
                  <p className="font-semibold text-[#0B1F3A] text-[11px] leading-tight">
                    {item.technique}
                  </p>
                  <p className="font-mono text-[11px] text-slate-600">
                    {item.attempted}/{item.total} ·{' '}
                    <span
                      className={
                        item.attempted === 0
                          ? 'text-slate-500'
                          : item.accuracy >= 65
                          ? 'text-teal-700 font-bold'
                          : 'text-red-700 font-bold'
                      }
                    >
                      {item.attempted > 0 ? `${item.accuracy}%` : '—'}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Completion History Drawer */}
        {showHistory && (
          <div className="pt-3 border-t border-slate-200 space-y-2">
            <p className="text-xs font-bold text-[#0B1F3A]">
              Completion History ({scoringSummary.historyItems.length} completed)
            </p>
            {scoringSummary.historyItems.length === 0 ? (
              <p className="text-xs text-slate-500">
                No pathology questions completed yet. Select an answer and submit to record progress.
              </p>
            ) : (
              <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-lg">
                {scoringSummary.historyItems.map((h) => (
                  <div
                    key={h.question.id}
                    className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs bg-white hover:bg-slate-50"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-semibold text-[#0B1F3A] truncate">
                        {h.question.pathologyDisease} · {h.question.subtopic}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {h.question.pathologyTechnique} · Attempts: {h.attemptCount} ·{' '}
                        {new Date(h.updatedAtMs).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded font-semibold text-[11px] ${
                          h.isCorrect
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-red-50 text-red-800 border border-red-200'
                        }`}
                      >
                        {h.isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          handleResetAllFilters();
                          const targetIdx = pathologyQuestions.findIndex(
                            (pq) => pq.id === h.question.id
                          );
                          if (targetIdx >= 0) setCurrentIdx(targetIdx);
                        }}
                        className="text-teal-700 font-semibold hover:underline"
                      >
                        Review
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Filter Controls Bar */}
      <section
        aria-label="Pathology Question Filters"
        className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <select
              aria-label="Filter by disease"
              value={diseaseFilter}
              onChange={(e) => {
                setRepeatIds(null);
                setDiseaseFilter(e.target.value as DiseaseFilter);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-[#0B1F3A]"
            >
              <option value="ALL">All Diseases (15 Questions)</option>
              {DISEASE_CATEGORIES.map((d) => (
                <option key={d} value={d}>
                  {d} (5)
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filter by histopathology technique"
              value={techniqueFilter}
              onChange={(e) => {
                setRepeatIds(null);
                setTechniqueFilter(e.target.value as TechniqueFilter);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-[#0B1F3A]"
            >
              <option value="ALL">All Histopathology Categories</option>
              {TECHNIQUE_CATEGORIES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filter by difficulty"
              value={difficultyFilter}
              onChange={(e) => {
                setRepeatIds(null);
                setDifficultyFilter(e.target.value as DifficultyFilter);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm text-[#0B1F3A]"
            >
              <option value="ALL">All Difficulties</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert / Consultant">Expert / Consultant</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {(
              [
                ['all', 'All'],
                ['unanswered', 'Unanswered'],
                ['incorrect', 'Incorrect'],
                ['bookmarked', 'Bookmarked'],
              ] as const
            ).map(([status, label]) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setRepeatIds(null);
                  setStatusFilter(status);
                }}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  statusFilter === status
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {(diseaseFilter !== 'ALL' ||
            techniqueFilter !== 'ALL' ||
            difficultyFilter !== 'ALL' ||
            statusFilter !== 'all' ||
            repeatIds !== null) && (
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              {repeatIds ? 'Exit Repeat Incorrect Mode · Reset Filters' : 'Reset Filters'}
            </button>
          )}
        </div>
      </section>

      {/* Main Question Viewport */}
      {!activeQuestion ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#0B1F3A]">
            No pathology questions match your current filters
          </p>
          <p className="text-xs sm:text-sm text-slate-500">
            Reset the disease, difficulty, or status filters to resume studying.
          </p>
          <button
            type="button"
            onClick={handleResetAllFilters}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Active Question Card (8 cols) */}
          <article className="xl:col-span-8 min-w-0 bg-white border border-slate-200 rounded-xl p-5 sm:p-7 space-y-5">
            {/* Meta Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold text-[#0B1F3A]">
                  Question {safeIdx + 1} of {filteredQuestions.length}
                </span>
                <span className="px-2 py-0.5 rounded bg-teal-50 border border-teal-200 text-teal-800 font-semibold">
                  {activeQuestion.pathologyDisease}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-medium">
                  {activeQuestion.pathologyTechnique}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-mono">
                  {activeQuestion.difficulty}
                </span>
                {activeQuestion.verificationStatus === 'Verified & Approved' ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified &amp; Approved
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-900 font-semibold">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
                    DRAFT — Pending Review
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => void toggleBookmark(activeQuestion)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                  isBookmarked
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isBookmarked ? (
                  <>
                    <BookmarkCheck className="w-3.5 h-3.5 text-teal-300" />
                    Bookmarked
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" />
                    Bookmark
                  </>
                )}
              </button>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-800">{activeQuestion.subtopic}</p>
              <p className="text-[11px] font-mono text-slate-400">ID: {activeQuestion.id}</p>
            </div>

            {/* Clinical Vignette */}
            <p className="text-sm sm:text-base text-[#0B1F3A] leading-relaxed font-medium">
              {activeQuestion.stem}
            </p>

            {/* Optional Laboratory Values */}
            {activeQuestion.labs && activeQuestion.labs.length > 0 && (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2 font-semibold">Investigation</th>
                      <th className="px-3.5 py-2 font-semibold">Result</th>
                      <th className="px-3.5 py-2 font-semibold">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeQuestion.labs.map((lab) => (
                      <tr key={lab.parameter}>
                        <td className="px-3.5 py-2 font-medium text-[#0B1F3A]">{lab.parameter}</td>
                        <td
                          className={`px-3.5 py-2 font-mono font-semibold ${
                            lab.flag === 'Critical'
                              ? 'text-red-700'
                              : lab.flag === 'High' || lab.flag === 'Low'
                              ? 'text-amber-800'
                              : 'text-slate-700'
                          }`}
                        >
                          {lab.value}
                        </td>
                        <td className="px-3.5 py-2 text-slate-500 font-mono">{lab.referenceRange}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Phase 4: Histopathology Image (if verified) OR Text-Based Histopathology Description */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                  <Microscope className="w-3.5 h-3.5 text-teal-700" />
                  Biopsy &amp; Histopathology Findings
                </span>
                <span className="text-[11px] font-medium text-teal-800">
                  Stain: {activeQuestion.stainingTechnique}
                </span>
              </div>

              {hasVerifiedImage && linkedPlate?.imageUrl ? (
                <div className="space-y-2">
                  <div className="border border-slate-200 rounded-lg bg-slate-950 flex items-center justify-center p-2">
                    <img
                      src={linkedPlate.imageUrl}
                      alt={linkedPlate.caption}
                      className="max-h-72 object-contain"
                    />
                  </div>
                  <p className="text-[11px] text-slate-600">
                    <strong>Source &amp; Licence:</strong> {linkedPlate.sourceAttribution} (
                    {linkedPlate.licenseInfo})
                  </p>
                </div>
              ) : (
                <div className="text-[11px] text-amber-900 bg-amber-50/80 border border-amber-200 rounded-md px-3 py-1.5 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>
                    Verified pathology image not yet available — interpret using the original
                    histopathology description below.
                  </span>
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeQuestion.histopathologyDescription}
              </p>
            </div>

            {/* 5 Single Best Answer Options */}
            <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
              {activeQuestion.options.map((opt, idx) => {
                const selected = effectiveSelectedOption === idx;
                const isCorrectOpt = idx === activeQuestion.correctIndex;

                let optionStyle =
                  'bg-white border-slate-200 hover:border-teal-600/60 hover:bg-slate-50 text-[#0B1F3A]';
                if (!isRevealed && selected) {
                  optionStyle = 'bg-teal-50/70 border-teal-700 text-[#0B1F3A] ring-1 ring-teal-700';
                } else if (isRevealed) {
                  if (isCorrectOpt) {
                    optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                  } else if (selected && !isCorrectOpt) {
                    optionStyle = 'bg-red-50 border-red-400 text-red-950';
                  } else {
                    optionStyle = 'bg-slate-50/60 border-slate-200 text-slate-500';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isRevealed}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${optionStyle}`}
                  >
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                      <span className="font-mono font-bold shrink-0">{LETTERS[idx]}.</span>
                      <span>{opt.replace(/^[A-E]\.\s*/, '')}</span>
                    </div>
                    {isRevealed && isCorrectOpt && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    )}
                    {isRevealed && selected && !isCorrectOpt && (
                      <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Submission / Navigation Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safeIdx >= filteredQuestions.length - 1}
                  onClick={() =>
                    setCurrentIdx((prev) => Math.min(filteredQuestions.length - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {!isRevealed ? (
                <button
                  type="button"
                  disabled={effectiveSelectedOption === undefined}
                  onClick={() => void handleSubmitAnswer()}
                  className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-teal-300" />
                  Submit Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReattemptCurrent}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Try Question Again
                </button>
              )}
            </div>

            {/* Post-Submission Detailed Answer & Pathology Explanation */}
            {isRevealed && (
              <div className="space-y-5 pt-2">
                {/* Outcome Banner + Phase 7 Integrations */}
                <div
                  className={`rounded-xl p-4 border space-y-3 ${
                    effectiveSelectedOption === activeQuestion.correctIndex
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-red-50/70 border-red-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={`text-sm font-bold flex items-center gap-2 ${
                        effectiveSelectedOption === activeQuestion.correctIndex
                          ? 'text-emerald-900'
                          : 'text-red-900'
                      }`}
                    >
                      {effectiveSelectedOption === activeQuestion.correctIndex ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          Correct — Best Answer: Option {LETTERS[activeQuestion.correctIndex]}
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-red-700" />
                          Incorrect — Best Answer: Option {LETTERS[activeQuestion.correctIndex]}
                        </>
                      )}
                    </p>
                    <span className="text-[11px] font-medium text-slate-600">
                      {effectiveSelectedOption === activeQuestion.correctIndex
                        ? 'Synced to Dashboard accuracy'
                        : 'Synced to Weakness Tracker & Dashboard'}
                    </span>
                  </div>

                  {/* Phase 7: Flashcard Creation Gate (only from Verified Explanations) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                    {activeQuestion.verificationStatus === 'Verified & Approved' ? (
                      <>
                        <span className="text-xs text-slate-700">
                          Verified explanation approved for spaced-repetition flashcards.
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleCreateFlashcardFromVerified(activeQuestion)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          {flashcardFeedback[activeQuestion.id] || 'Create Flashcard'}
                        </button>
                      </>
                    ) : (
                      <div className="flex items-start gap-2 text-[11px] text-amber-900">
                        <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                        <span>
                          Flashcard generation &amp; Mock Exam inclusion are locked while this
                          question carries <strong>DRAFT</strong> status pending specialist review.
                          Use Bookmark or save verified Atlas cards in the meantime.
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Histopathology Learning Points & Classification vs Treatment Distinction */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                    <p className="text-xs font-bold text-[#0B1F3A] uppercase tracking-wide">
                      Histopathology Learning Points
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {activeQuestion.histopathologyLearningPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5 text-xs">
                    <div>
                      <p className="font-bold text-[#0B1F3A] uppercase tracking-wide">
                        Clinicopathological Correlation
                      </p>
                      <p className="text-slate-700 leading-relaxed mt-1">
                        {activeQuestion.clinicalCorrelation}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <p className="font-bold text-teal-900 uppercase tracking-wide">
                        Classification vs Treatment Distinction
                      </p>
                      <p className="text-slate-700 leading-relaxed mt-1">
                        {activeQuestion.classificationVsTreatmentNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Reused Standard ESENeph 11-Part Detailed Explanation Panel */}
                <DetailedExplanationPanel question={activeQuestion} />
              </div>
            )}
          </article>

          {/* Question Navigator Rail (4 cols) */}
          <aside className="xl:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <h2 className="text-sm font-bold text-[#0B1F3A] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-teal-700" />
                Pathology Question Navigator
              </h2>
              <span className="text-xs font-mono text-slate-500">
                {filteredQuestions.length} shown
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {filteredQuestions.map((q, idx) => {
                const att = attempts[q.id];
                const isCurrent = idx === safeIdx;
                let pillClass = 'bg-slate-50 text-[#0B1F3A] border-slate-200 hover:bg-slate-100';
                if (att && att.attemptCount > 0) {
                  pillClass = att.isCorrect
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                    : 'bg-red-50 text-red-900 border-red-300';
                }
                if (isCurrent) {
                  pillClass = `${pillClass} ring-2 ring-[#0B1F3A] font-bold`;
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    title={`${q.pathologyDisease} — ${q.pathologyTechnique}`}
                    className={`relative py-2 rounded-lg border text-xs font-mono transition-all ${pillClass}`}
                  >
                    {idx + 1}
                    {att?.bookmarked && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-teal-700"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-3 text-[11px] text-slate-600">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-emerald-100 border border-emerald-400" />
                Correct
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-red-100 border border-red-400" />
                Incorrect
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-300" />
                Unanswered
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-teal-700" />
                Bookmarked
              </span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
