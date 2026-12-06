import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ExternalLink,
  Flag,
  Layers,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  ESENEPH_TOPICS,
  getQuestionVerificationLabel,
  type LightweightQuestionIndexItem,
  type Question,
  type QuestionDifficulty,
  type QuestionVerificationStatus,
} from '../types/nephrology';

type QBankMode = 'practice' | 'exam';
type QBankStatus = 'all' | 'unanswered' | 'incorrect' | 'bookmarked' | 'flagged';
type SessionSize = 'ALL' | 5 | 10 | 20 | 30;
type VerificationFilter = 'ALL' | QuestionVerificationStatus;

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

type ExplanationSectionKey =
  | 'rationale'
  | 'options'
  | 'reasoning'
  | 'guidelines'
  | 'pearlsRefs';

export function DetailedExplanationPanel({ question }: { question: Question }) {
  const { explanation, options, correctIndex } = question;
  const [openSections, setOpenSections] = useState<Record<ExplanationSectionKey, boolean>>({
    rationale: true,
    options: true,
    reasoning: false,
    guidelines: false,
    pearlsRefs: true,
  });

  const allExpanded = Object.values(openSections).every(Boolean);

  const toggleSection = (key: ExplanationSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setAllSections = (open: boolean) => {
    setOpenSections({
      rationale: open,
      options: open,
      reasoning: open,
      guidelines: open,
      pearlsRefs: open,
    });
  };

  const isVerified = question.verificationStatus === 'Verified & Approved';
  const isRequiresGuidelineReview = question.verificationStatus === 'Requires Guideline Review';
  const statusLabel = getQuestionVerificationLabel(question);
  const isAiDraft = statusLabel === 'AI-Generated Draft';

  return (
    <div className="mt-6 pt-6 border-t border-slate-200 space-y-4">
      {/* Explanation Controls & Governance Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium border ${
              isVerified
                ? 'bg-teal-50 text-teal-800 border-teal-200'
                : isRequiresGuidelineReview
                ? 'bg-rose-50 text-rose-900 border-rose-200'
                : isAiDraft
                ? 'bg-violet-50 text-violet-900 border-violet-200'
                : 'bg-amber-50 text-amber-900 border-amber-200'
            }`}
          >
            {isVerified ? (
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
            ) : (
              <ShieldAlert
                className={`w-3.5 h-3.5 ${
                  isRequiresGuidelineReview
                    ? 'text-rose-700'
                    : isAiDraft
                    ? 'text-violet-700'
                    : 'text-amber-700'
                }`}
              />
            )}
            {statusLabel}
          </span>
          {isVerified && question.reviewedBy && (
            <span className="text-[11px] text-slate-500">
              Reviewer: {question.reviewedBy}
            </span>
          )}
          {question.lastReviewedDate && (
            <span className="font-mono text-[11px] text-slate-500">
              Reviewed {question.lastReviewedDate}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAllSections(!allExpanded)}
            className="px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            {allExpanded ? 'Collapse All Sections' : 'Expand All Sections'}
          </button>
        </div>
      </div>

      {isRequiresGuidelineReview && (
        <div className="p-3.5 rounded-lg bg-rose-50/80 border border-rose-200 text-xs text-rose-950 leading-relaxed flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <div>
            <strong>Flagged for Guideline Update Review:</strong> A newer clinical guideline or version update affects this topic. This question is temporarily excluded from formal timed ESENeph Mock Examinations until a human medical reviewer approves an updated explanation, while the locked correct option remains unchanged.
          </div>
        </div>
      )}

      {question.reviewNotes && !isVerified && (
        <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200 text-xs text-amber-900 leading-relaxed">
          <strong>Specialist Review Note:</strong> {question.reviewNotes}
        </div>
      )}

      {/* Take-Home Message (Always visible anchor) */}
      <div className="bg-[#0B1F3A] text-white rounded-xl p-5 space-y-1.5">
        <p className="text-xs font-semibold text-teal-300 tracking-wide">TAKE-HOME MESSAGE</p>
        <p className="text-sm leading-relaxed font-medium">{explanation.takeHomeMessage}</p>
      </div>

      {/* Section 1 & 2: Correct Answer & Detailed Rationale */}
      <div className="bg-teal-50/40 border border-teal-200 rounded-xl overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.rationale}
          onClick={() => toggleSection('rationale')}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-teal-50/70 transition-colors"
        >
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-[#0B1F3A]">
              1. Correct Answer: Option {LETTERS[correctIndex]} &amp; Detailed Rationale
            </h3>
            {question.subtopic && (
              <span className="text-xs font-mono text-teal-800">· {question.subtopic}</span>
            )}
          </div>
          {openSections.rationale ? (
            <ChevronUp className="w-4 h-4 text-slate-600 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-600 shrink-0" />
          )}
        </button>
        {openSections.rationale && (
          <div className="px-5 pb-5 pt-1 space-y-2.5 border-t border-teal-200/60">
            <p className="text-sm font-medium text-[#0B1F3A] pt-2">{options[correctIndex]}</p>
            <p className="text-sm text-slate-700 leading-relaxed">{explanation.correctRationale}</p>
          </div>
        )}
      </div>

      {/* Section 3: Option-by-option breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.options}
          onClick={() => toggleSection('options')}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
        >
          <h4 className="text-sm font-semibold text-[#0B1F3A]">
            2. Why Each Option Is Correct or Incorrect (A–E)
          </h4>
          {openSections.options ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>
        {openSections.options && (
          <div className="px-5 pb-5 pt-2 border-t border-slate-100 divide-y divide-slate-100">
            {explanation.optionBreakdowns.map((text, idx) => (
              <div key={idx} className="py-2.5 first:pt-1 last:pb-0 flex items-start gap-3 text-sm">
                <span
                  className={`font-mono text-xs font-semibold mt-0.5 shrink-0 ${
                    idx === correctIndex ? 'text-teal-700' : 'text-slate-500'
                  }`}
                >
                  [{LETTERS[idx]}]
                </span>
                <p className="text-slate-700 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 4 & 5: Pathophysiology & Clinical Reasoning */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.reasoning}
          onClick={() => toggleSection('reasoning')}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
        >
          <h4 className="text-sm font-semibold text-[#0B1F3A]">
            3. Pathophysiology &amp; Clinical Reasoning
          </h4>
          {openSections.reasoning ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>
        {openSections.reasoning && (
          <div className="p-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#0B1F3A]">Pathophysiology</p>
              <p className="text-sm text-slate-700 leading-relaxed">{explanation.pathophysiology}</p>
            </div>
            <div className="bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#0B1F3A]">Clinical Reasoning</p>
              <p className="text-sm text-slate-700 leading-relaxed">{explanation.clinicalReasoning}</p>
            </div>
          </div>
        )}
      </div>

      {/* Section 6, 7 & 8: Guidelines & Trials */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.guidelines}
          onClick={() => toggleSection('guidelines')}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
        >
          <h4 className="text-sm font-semibold text-[#0B1F3A]">
            4. KDIGO, European &amp; American Guidelines and Clinical Trials
          </h4>
          {openSections.guidelines ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>
        {openSections.guidelines && (
          <div className="p-5 border-t border-slate-100 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-800">KDIGO Recommendations</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {explanation.kdigoRecommendation}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 space-y-1">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                European &amp; American Guideline Alignment
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {explanation.europeanAndAmericanGuidelines}
              </p>
            </div>
            <div className="pt-3 border-t border-slate-100 space-y-1">
              <p className="text-xs font-semibold text-[#0B1F3A]">Supporting Clinical Trials</p>
              <p className="text-sm text-slate-700 leading-relaxed">{explanation.supportingTrials}</p>
            </div>
            {((question.guidelineReferences && question.guidelineReferences.length > 0) ||
              (question.clinicalTrialReferences &&
                question.clinicalTrialReferences.length > 0)) && (
              <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {question.guidelineReferences && question.guidelineReferences.length > 0 && (
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-600">Indexed Guidelines</p>
                    <ul className="space-y-1 text-slate-700 list-disc pl-4">
                      {question.guidelineReferences.map((g, i) => (
                        <li key={i}>{g}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {question.clinicalTrialReferences && question.clinicalTrialReferences.length > 0 && (
                  <div className="space-y-1">
                    <p className="font-semibold text-slate-600">Indexed Trials &amp; Studies</p>
                    <ul className="space-y-1 text-slate-700 list-disc pl-4">
                      {question.clinicalTrialReferences.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Section 9 & 10: Exam Pearls & Verifiable References */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <button
          type="button"
          aria-expanded={openSections.pearlsRefs}
          onClick={() => toggleSection('pearlsRefs')}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
        >
          <h4 className="text-sm font-semibold text-[#0B1F3A]">
            5. Examination Pearls &amp; Verifiable References ({explanation.references.length})
          </h4>
          {openSections.pearlsRefs ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>
        {openSections.pearlsRefs && (
          <div className="p-5 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-2.5">
              <p className="text-xs font-semibold text-[#0B1F3A]">Important Examination Pearls</p>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-4">
                {explanation.examPearls.map((pearl, i) => (
                  <li key={i} className="leading-relaxed">
                    {pearl}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50/70 border border-slate-200 rounded-lg p-4 space-y-2.5">
              <p className="text-xs font-semibold text-[#0B1F3A]">Evidence &amp; Citations</p>
              {explanation.references.length === 0 ? (
                <p className="text-xs text-amber-800">
                  No peer-reviewed citations attached yet — flagged for specialist verification.
                </p>
              ) : (
                <div className="space-y-3">
                  {explanation.references.map((ref, i) => (
                    <div key={i} className="text-xs text-slate-600 space-y-0.5">
                      <p className="leading-relaxed text-slate-800">{ref.citation}</p>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
                        <span>Published {ref.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ref.doiOrPmid}</span>
                        {ref.url && (
                          <>
                            <span aria-hidden="true">·</span>
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-teal-700 hover:underline"
                            >
                              PubMed / Source <ExternalLink className="w-3 h-3" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function QuestionBankView() {
  const {
    user,
    signInWithGoogle,
    qbankSourceMode,
    questionBankLoading,
    questionBankError,
    questionBankErrorKind,
    retryQuestionBankLoad,
    questions,
    questionIndex,
    publishedQuestionCount,
    fetchQuestionPage,
    fetchQuestionsByIds,
    attempts,
    dashboardStats,
    recordAnswer,
    toggleBookmark,
    createFlashcardFromQuestion,
    qbankLaunchFilter,
    clearQBankLaunchFilter,
  } = useStudy();

  const flagStorageKey = `nm_qbank_flagged_v1_${user?.uid || 'guest'}`;

  const [flaggedMap, setFlaggedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(flagStorageKey);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(flagStorageKey);
      setFlaggedMap(saved ? (JSON.parse(saved) as Record<string, boolean>) : {});
    } catch {
      setFlaggedMap({});
    }
  }, [flagStorageKey]);

  const toggleFlag = useCallback(
    (questionId: string) => {
      setFlaggedMap((prev) => {
        const next = { ...prev, [questionId]: !prev[questionId] };
        try {
          localStorage.setItem(flagStorageKey, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
    },
    [flagStorageKey]
  );

  // Filters & session configuration
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'ALL' | QuestionDifficulty>('ALL');
  const [selectedVerification, setSelectedVerification] = useState<VerificationFilter>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<QBankStatus>('all');
  const [sessionSize, setSessionSize] = useState<SessionSize>('ALL');
  const [mode, setMode] = useState<QBankMode>('practice');
  const [pinnedIds, setPinnedIds] = useState<string[] | null>(null);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [showTopicPerformance, setShowTopicPerformance] = useState(false);

  // Session snapshot (prevents questions from vanishing out of an 'unanswered' or 'incorrect' block mid-session)
  const [sessionIds, setSessionIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Practice mode state + unscored reattempt tracking (prevents duplicate scoring on revisits)
  const [practiceSelection, setPracticeSelection] = useState<Record<string, number>>({});
  const [practiceSubmitted, setPracticeSubmitted] = useState<Record<string, boolean>>({});
  const [unscoredPracticeIds, setUnscoredPracticeIds] = useState<Record<string, boolean>>({});
  const [timedPaceOn, setTimedPaceOn] = useState(false);
  const [questionElapsedSec, setQuestionElapsedSec] = useState(0);

  // Examination mode state (answers hidden until final submission)
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examRemainingSec, setExamRemainingSec] = useState(0);
  const [examTotalSec, setExamTotalSec] = useState(0);
  const [confirmExamFinish, setConfirmExamFinish] = useState(false);

  const [zoomImage, setZoomImage] = useState<{ url: string; caption?: string } | null>(null);
  const [flashcardFeedback, setFlashcardFeedback] = useState<{ id: string; text: string } | null>(
    null
  );
  const [searchMatchedIds, setSearchMatchedIds] = useState<string[] | null>(null);
  const [loadingSessionWindow, setLoadingSessionWindow] = useState(false);

  const cachedById = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  const topicCountsMap = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of questionIndex) {
      counts[item.topic] = (counts[item.topic] || 0) + 1;
    }
    return counts;
  }, [questionIndex]);

  const dialysisGroupCount = useMemo(
    () => (topicCountsMap['Haemodialysis'] || 0) + (topicCountsMap['Peritoneal dialysis'] || 0),
    [topicCountsMap]
  );

  const incorrectQuestionIds = useMemo(() => {
    return questionIndex
      .filter((item) => {
        const a = attempts[item.id];
        return a && a.attemptCount > 0 && !a.isCorrect;
      })
      .map((item) => item.id);
  }, [attempts, questionIndex]);

  // Debounced server-backed full-text search when learner types a query
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchMatchedIds(null);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      const matchedSet = new Set<string>();
      const needle = trimmed.toLowerCase();
      for (const q of questions) {
        const hay = `${q.topic} ${q.subtopic || ''} ${q.stem} ${q.options.join(' ')} ${q.explanation.takeHomeMessage} ${q.explanation.kdigoRecommendation} ${(q.guidelineReferences || []).join(' ')} ${(q.clinicalTrialReferences || []).join(' ')}`.toLowerCase();
        if (hay.includes(needle)) matchedSet.add(q.id);
      }

      try {
        const pageData = await fetchQuestionPage({
          page: 1,
          pageSize: 100,
          search: trimmed,
          topic:
            selectedTopic !== 'ALL' && selectedTopic !== 'DIALYSIS_GROUP'
              ? selectedTopic
              : undefined,
          difficulty: selectedDifficulty !== 'ALL' ? selectedDifficulty : undefined,
        });
        for (const q of pageData.questions || []) {
          if (q && q.id) matchedSet.add(q.id);
        }
      } catch {
        // Fallback cleanly to locally cached full questions if backend search is unavailable
      }

      if (!cancelled) {
        setSearchMatchedIds(Array.from(matchedSet));
      }
    }, 220);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [fetchQuestionPage, questions, searchQuery, selectedDifficulty, selectedTopic]);

  // Consume external launch filters (e.g., from Dashboard / Weakness Tracker)
  useEffect(() => {
    if (qbankLaunchFilter) {
      setSelectedTopic(qbankLaunchFilter.topic ?? 'ALL');
      setSelectedStatus(qbankLaunchFilter.status ?? 'all');
      setSelectedDifficulty('ALL');
      setSelectedVerification('ALL');
      setSearchQuery('');
      setSessionSize('ALL');
      if (qbankLaunchFilter.questionIds && qbankLaunchFilter.questionIds.length > 0) {
        setPinnedIds(qbankLaunchFilter.questionIds);
      } else {
        setPinnedIds(null);
      }
      setMode('practice');
      setCurrentIndex(0);
      clearQBankLaunchFilter();
    }
  }, [clearQBankLaunchFilter, qbankLaunchFilter]);

  // Compute matching pool against lightweight index and build stable session question ID list
  const matchingPool = useMemo(() => {
    const pinnedSet = pinnedIds ? new Set(pinnedIds) : null;
    const searchSet = searchQuery.trim() && searchMatchedIds !== null ? new Set(searchMatchedIds) : null;

    return questionIndex.filter((item) => {
      if (pinnedSet && !pinnedSet.has(item.id)) return false;

      if (selectedTopic === 'DIALYSIS_GROUP') {
        if (item.topic !== 'Haemodialysis' && item.topic !== 'Peritoneal dialysis') return false;
      } else if (selectedTopic !== 'ALL' && item.topic !== selectedTopic) {
        return false;
      }

      if (selectedDifficulty !== 'ALL' && item.difficulty !== selectedDifficulty) return false;

      if (selectedVerification !== 'ALL') {
        const status = item.verificationStatus || 'Needs Expert Review';
        if (status !== selectedVerification) return false;
      }

      const att = attempts[item.id];
      if (selectedStatus === 'unanswered' && att && att.attemptCount > 0) return false;
      if (selectedStatus === 'incorrect' && (!att || att.attemptCount === 0 || att.isCorrect)) {
        return false;
      }
      if (selectedStatus === 'bookmarked' && !att?.bookmarked) return false;
      if (selectedStatus === 'flagged' && !flaggedMap[item.id]) return false;

      if (searchQuery.trim()) {
        if (searchSet) {
          if (!searchSet.has(item.id)) return false;
        } else {
          const needle = searchQuery.toLowerCase();
          if (!`${item.topic} ${item.subtopic}`.toLowerCase().includes(needle)) return false;
        }
      }

      return true;
    });
  }, [
    attempts,
    flaggedMap,
    pinnedIds,
    questionIndex,
    searchMatchedIds,
    searchQuery,
    selectedDifficulty,
    selectedStatus,
    selectedTopic,
    selectedVerification,
  ]);

  const rebuildSession = useCallback(
    (
      pool: LightweightQuestionIndexItem[],
      nextMode: QBankMode,
      nextSize: SessionSize,
      seed: number,
      drillUnscoredIds?: string[]
    ) => {
      const list = [...pool];
      if (seed > 0) {
        for (let i = list.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [list[i], list[j]] = [list[j], list[i]];
        }
      }
      const sliced = nextSize === 'ALL' ? list : list.slice(0, nextSize);
      setSessionIds(sliced.map((q) => q.id));
      setCurrentIndex(0);
      setQuestionElapsedSec(0);
      setConfirmExamFinish(false);

      if (nextMode === 'exam') {
        const sec = Math.max(60, sliced.length * 108);
        setExamAnswers({});
        setExamSubmitted(false);
        setExamRemainingSec(sec);
        setExamTotalSec(sec);
      } else {
        setPracticeSelection({});
        setPracticeSubmitted({});
        if (drillUnscoredIds && drillUnscoredIds.length > 0) {
          const nextMap: Record<string, boolean> = {};
          for (const id of drillUnscoredIds) nextMap[id] = true;
          setUnscoredPracticeIds(nextMap);
        } else {
          setUnscoredPracticeIds({});
        }
      }
    },
    []
  );

  // Rebuild session when explicit filter configuration changes
  useEffect(() => {
    rebuildSession(matchingPool, mode, sessionSize, shuffleSeed);
    // Intentionally omit `matchingPool` reference updates caused solely by answering a question mid-session
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedTopic,
    selectedDifficulty,
    selectedVerification,
    selectedStatus,
    searchQuery,
    searchMatchedIds,
    sessionSize,
    mode,
    pinnedIds,
    shuffleSeed,
    questionIndex.length,
  ]);

  const safeIndex = Math.min(currentIndex, Math.max(0, sessionIds.length - 1));

  // Fetch only the active sliding window of full Question records (~25 items) on demand
  useEffect(() => {
    if (sessionIds.length === 0) return;
    const winStart = Math.max(0, safeIndex - 5);
    const winEnd = Math.min(sessionIds.length, safeIndex + 20);
    const needed = sessionIds.slice(winStart, winEnd).filter((id) => !cachedById.has(id));
    if (needed.length === 0) {
      setLoadingSessionWindow(false);
      return;
    }

    let cancelled = false;
    setLoadingSessionWindow(true);
    void fetchQuestionsByIds(needed).finally(() => {
      if (!cancelled) setLoadingSessionWindow(false);
    });
    return () => {
      cancelled = true;
    };
  }, [cachedById, fetchQuestionsByIds, safeIndex, sessionIds]);

  const indexById = useMemo(
    () => new Map(questionIndex.map((item) => [item.id, item])),
    [questionIndex]
  );

  const sessionIndexItems = useMemo(
    () =>
      sessionIds
        .map((id) => indexById.get(id))
        .filter((item): item is LightweightQuestionIndexItem => Boolean(item)),
    [indexById, sessionIds]
  );

  const sessionQuestions = useMemo(() => {
    return sessionIds.map((id) => cachedById.get(id)).filter((q): q is Question => Boolean(q));
  }, [cachedById, sessionIds]);

  const currentQuestionId = sessionIds[safeIndex] ?? null;
  const currentQuestion = currentQuestionId ? cachedById.get(currentQuestionId) ?? null : null;
  const currentAttempt = currentQuestionId ? attempts[currentQuestionId] : undefined;
  const isCurrentFlagged = currentQuestionId ? Boolean(flaggedMap[currentQuestionId]) : false;

  const isQuestionPreservedAnswered = useCallback(
    (qId: string) => {
      if (unscoredPracticeIds[qId]) return false;
      const att = attempts[qId];
      return Boolean(att && att.attemptCount > 0 && att.selectedIndex >= 0);
    },
    [attempts, unscoredPracticeIds]
  );

  // Per-question timer in Practice Mode (resets when switching questions)
  useEffect(() => {
    setQuestionElapsedSec(0);
  }, [currentQuestion?.id, mode]);

  useEffect(() => {
    if (mode !== 'practice' || !currentQuestion) return;
    if (practiceSubmitted[currentQuestion.id] || isQuestionPreservedAnswered(currentQuestion.id)) {
      return;
    }
    const id = window.setInterval(() => {
      setQuestionElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [currentQuestion, isQuestionPreservedAnswered, mode, practiceSubmitted]);

  // Examination Mode countdown timer
  useEffect(() => {
    if (mode !== 'exam' || examSubmitted || sessionIds.length === 0) return;
    const id = window.setInterval(() => {
      setExamRemainingSec((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, examSubmitted, sessionIds.length]);

  const finishExaminationMode = useCallback(async () => {
    if (examSubmitted || sessionIds.length === 0) return;
    setExamSubmitted(true);
    setConfirmExamFinish(false);

    // Ensure full Question records exist for answered or graded items before recording attempts
    const idsToHydrate =
      sessionIds.length <= 100
        ? sessionIds
        : Object.keys(examAnswers).filter((id) => examAnswers[id] !== undefined);
    const missingForGrading = idsToHydrate.filter((id) => !cachedById.has(id));
    let resolvedMap = new Map(cachedById);
    if (missingForGrading.length > 0) {
      const fetched = await fetchQuestionsByIds(missingForGrading);
      for (const q of fetched) resolvedMap.set(q.id, q);
    }

    const avgSecPerQ =
      sessionIds.length > 0
        ? Math.max(1, Math.round((examTotalSec - examRemainingSec) / sessionIds.length))
        : 60;

    for (const qId of sessionIds) {
      const sel = examAnswers[qId];
      const q = resolvedMap.get(qId);
      if (sel !== undefined && q) {
        await recordAnswer(q, sel, avgSecPerQ);
      }
    }
  }, [
    cachedById,
    examAnswers,
    examRemainingSec,
    examSubmitted,
    examTotalSec,
    fetchQuestionsByIds,
    recordAnswer,
    sessionIds,
  ]);

  // Auto-submit Examination Mode when countdown reaches 0
  useEffect(() => {
    if (mode === 'exam' && !examSubmitted && sessionIds.length > 0 && examRemainingSec === 0) {
      void finishExaminationMode();
    }
  }, [examRemainingSec, examSubmitted, finishExaminationMode, mode, sessionIds.length]);

  const handlePracticeSubmit = async () => {
    if (!currentQuestion) return;
    const chosen = practiceSelection[currentQuestion.id];
    if (chosen === undefined) return;
    const alreadyScoredBefore = Boolean(
      currentAttempt && currentAttempt.attemptCount > 0
    );
    setPracticeSubmitted((prev) => ({ ...prev, [currentQuestion.id]: true }));
    // Only record to primary score if never previously scored and not in unscored re-attempt mode
    if (!unscoredPracticeIds[currentQuestion.id] && !alreadyScoredBefore) {
      await recordAnswer(currentQuestion, chosen, questionElapsedSec);
    }
  };

  const handlePracticeReattempt = () => {
    if (!currentQuestion) return;
    setUnscoredPracticeIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
    setPracticeSelection((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
    setPracticeSubmitted((prev) => ({ ...prev, [currentQuestion.id]: false }));
    setQuestionElapsedSec(0);
  };

  const handleRepeatIncorrect = (customSubset?: string[]) => {
    const targetIds = customSubset ?? incorrectQuestionIds;
    if (targetIds.length === 0) return;
    setSelectedTopic('ALL');
    setSelectedDifficulty('ALL');
    setSelectedVerification('ALL');
    setSelectedStatus('all');
    setSearchQuery('');
    setSessionSize('ALL');
    setMode('practice');
    setPinnedIds(targetIds);
    setShuffleSeed((s) => s + 1);
    const unscoredMap: Record<string, boolean> = {};
    for (const id of targetIds) unscoredMap[id] = true;
    setUnscoredPracticeIds(unscoredMap);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('ALL');
    setSelectedDifficulty('ALL');
    setSelectedVerification('ALL');
    setSelectedStatus('all');
    setSessionSize('ALL');
    setPinnedIds(null);
    setShuffleSeed(0);
  };

  // Active selection & feedback status for current question (preserving prior answers on revisit)
  const isCurrentPreserved = Boolean(
    currentQuestion && mode === 'practice' && isQuestionPreservedAnswered(currentQuestion.id)
  );

  const isCurrentRevealed = currentQuestion
    ? mode === 'exam'
      ? examSubmitted
      : Boolean(practiceSubmitted[currentQuestion.id]) || isCurrentPreserved
    : false;

  // Keyboard navigation & option selection (skipped when typing in inputs/textareas/selects)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!currentQuestion) return;

      if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(sessionIds.length - 1, i + 1));
      } else if (/^[a-eA-E1-5]$/.test(e.key)) {
        const idx =
          e.key >= '1' && e.key <= '5'
            ? Number(e.key) - 1
            : e.key.toUpperCase().charCodeAt(0) - 65;
        if (
          mode === 'practice' &&
          !practiceSubmitted[currentQuestion.id] &&
          !isQuestionPreservedAnswered(currentQuestion.id)
        ) {
          setPracticeSelection((prev) => ({ ...prev, [currentQuestion.id]: idx }));
        } else if (mode === 'exam' && !examSubmitted) {
          setExamAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentQuestion,
    examSubmitted,
    isQuestionPreservedAnswered,
    mode,
    practiceSubmitted,
    sessionIds.length,
  ]);

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Session progress metrics
  const sessionAnsweredCount = useMemo(() => {
    if (mode === 'exam') {
      return sessionIds.filter((id) => examAnswers[id] !== undefined).length;
    }
    return sessionIds.filter(
      (id) => practiceSubmitted[id] || isQuestionPreservedAnswered(id)
    ).length;
  }, [examAnswers, isQuestionPreservedAnswered, mode, practiceSubmitted, sessionIds]);

  const sessionCorrectCount = useMemo(() => {
    if (mode === 'exam') {
      if (!examSubmitted) return 0;
      return sessionQuestions.filter((q) => examAnswers[q.id] === q.correctIndex).length;
    }
    return sessionQuestions.filter((q) => {
      if (practiceSubmitted[q.id]) {
        return practiceSelection[q.id] === q.correctIndex;
      }
      if (isQuestionPreservedAnswered(q.id)) {
        return attempts[q.id]?.selectedIndex === q.correctIndex;
      }
      return false;
    }).length;
  }, [
    attempts,
    examAnswers,
    examSubmitted,
    isQuestionPreservedAnswered,
    mode,
    practiceSelection,
    practiceSubmitted,
    sessionQuestions,
  ]);

  const examIncorrectIds = useMemo(() => {
    if (!examSubmitted) return [];
    return sessionQuestions
      .filter((q) => examAnswers[q.id] !== q.correctIndex)
      .map((q) => q.id);
  }, [examAnswers, examSubmitted, sessionQuestions]);

  const examTopicBreakdown = useMemo(() => {
    const map = new Map<string, { correct: number; total: number }>();
    for (const item of sessionIndexItems) {
      const q = cachedById.get(item.id);
      const cur = map.get(item.topic) ?? { correct: 0, total: 0 };
      cur.total += 1;
      if (q && examAnswers[item.id] === q.correctIndex) cur.correct += 1;
      map.set(item.topic, cur);
    }
    return Array.from(map.entries()).map(([topic, s]) => ({
      topic,
      correct: s.correct,
      total: s.total,
      pct: Math.round((s.correct / s.total) * 100),
    }));
  }, [cachedById, examAnswers, sessionIndexItems]);

  const selectedOption = currentQuestion
    ? mode === 'exam'
      ? examAnswers[currentQuestion.id] ?? null
      : practiceSelection[currentQuestion.id] !== undefined
      ? practiceSelection[currentQuestion.id]
      : isCurrentPreserved && currentAttempt
      ? currentAttempt.selectedIndex
      : null
    : null;

  const progressPct =
    sessionIds.length > 0
      ? Math.round((sessionAnsweredCount / sessionIds.length) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-medium text-teal-700">
            Module 1 &amp; 2 · Passmedicine / Pastest Style Best-of-Five Bank
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
            ESENeph Question Bank
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Postgraduate nephrology vignettes with structured 5-part collapsible explanations and verified KDIGO, European, and American citations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowTopicPerformance((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              showTopicPerformance
                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Topic Performance ({dashboardStats.overallPercentage}%)
          </button>

          <button
            type="button"
            disabled={incorrectQuestionIds.length === 0}
            onClick={() => handleRepeatIncorrect()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Repeat Incorrect ({incorrectQuestionIds.length})
          </button>
        </div>
      </div>

      {/* Collapsible Topic Performance Tracker */}
      {showTopicPerformance && (
        <section
          aria-label="Question Bank Topic Performance"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-[#0B1F3A]">
                Topic Performance Tracker ({dashboardStats.totalCompleted} / {publishedQuestionCount} completed ·{' '}
                {dashboardStats.overallPercentage}% accuracy)
              </h2>
              <p className="text-xs text-slate-500">
                Click any topic row to launch a focused Question Bank session on that domain.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTopicPerformance(false)}
              className="text-xs font-medium text-slate-500 hover:text-[#0B1F3A]"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
            {dashboardStats.topicStats.map((t) => {
              const totalInTopic = topicCountsMap[t.topic] || 0;
              return (
                <button
                  key={t.topic}
                  type="button"
                  onClick={() => {
                    setPinnedIds(null);
                    setSelectedTopic(t.topic);
                    setShowTopicPerformance(false);
                  }}
                  className="text-left p-3 rounded-lg border border-slate-200 hover:border-teal-600 hover:bg-slate-50/70 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0B1F3A] truncate">{t.topic}</span>
                    <span className="font-mono tabular-nums text-slate-600 shrink-0">
                      {t.attempted > 0 ? `${t.accuracy}%` : `${totalInTopic}q`}
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-sm overflow-hidden">
                    <div
                      className={`h-full ${
                        t.attempted === 0
                          ? 'bg-slate-200 w-0'
                          : t.accuracy >= 75
                          ? 'bg-teal-600'
                          : t.accuracy >= 50
                          ? 'bg-amber-500'
                          : 'bg-red-600'
                      }`}
                      style={{ width: `${t.attempted > 0 ? Math.max(5, t.accuracy) : 0}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">
                    {t.attempted > 0
                      ? `${t.correct}/${t.attempted} correct · avg ${t.avgTimeSec}s`
                      : `0/${totalInTopic} attempted`}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Passmedicine / Pastest Session Filter & Mode Configuration */}
      <section
        aria-label="Question Bank Filters and Mode"
        className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-3 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPinnedIds(null);
              }}
              placeholder="Search vignettes, labs, trials..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Select nephrology topic"
              value={selectedTopic}
              onChange={(e) => {
                setSelectedTopic(e.target.value);
                setPinnedIds(null);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
            >
              <option value="ALL">All Nephrology Topics ({publishedQuestionCount})</option>
              <option value="DIALYSIS_GROUP">
                Dialysis — Haemodialysis &amp; PD ({dialysisGroupCount})
              </option>
              {ESENEPH_TOPICS.map((topic, idx) => {
                const count = topicCountsMap[topic] || 0;
                return (
                  <option key={topic} value={topic}>
                    {idx + 1}. {topic} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Select difficulty level"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as 'ALL' | QuestionDifficulty)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
            >
              <option value="ALL">All Difficulties</option>
              <option value="Basic">Basic</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert / Consultant">Expert / Consultant</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Select verification status"
              value={selectedVerification}
              onChange={(e) => setSelectedVerification(e.target.value as VerificationFilter)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
            >
              <option value="ALL">All Verification</option>
              <option value="Verified & Approved">Human Verified &amp; Approved</option>
              <option value="Requires Guideline Review">Requires Guideline Review</option>
              <option value="Pending Medical Verification">Pending Medical Verification</option>
              <option value="Needs Expert Review">Needs Expert Review</option>
              <option value="AI-Generated Draft">AI-Generated Draft</option>
              <option value="Draft / Unverified">Draft / Unverified</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Select number of questions"
              value={String(sessionSize)}
              onChange={(e) => {
                const v = e.target.value;
                setSessionSize(v === 'ALL' ? 'ALL' : (Number(v) as 5 | 10 | 20 | 30));
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
            >
              <option value="ALL">Block: All ({matchingPool.length})</option>
              <option value="5">Block of 5</option>
              <option value="10">Block of 10</option>
              <option value="20">Block of 20</option>
              <option value="30">Block of 30</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {/* Status Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/60 rounded-lg">
            {(
              [
                ['all', 'All'],
                ['unanswered', 'Unanswered'],
                ['incorrect', 'Incorrect'],
                ['bookmarked', 'Bookmarked'],
                ['flagged', 'Flagged'],
              ] as const
            ).map(([status, label]) => (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setSelectedStatus(status);
                  setPinnedIds(null);
                }}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedStatus === status
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Mode Toggle + Shuffle + Pace */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-200/60 rounded-lg">
              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'practice'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                Practice Mode
              </button>
              <button
                type="button"
                onClick={() => setMode('exam')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'exam'
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                Examination Mode
              </button>
            </div>

            {mode === 'practice' && (
              <button
                type="button"
                onClick={() => setTimedPaceOn((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  timedPaceOn
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {timedPaceOn ? '108s Pace On' : 'Untimed Pace'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle
            </button>

            {pinnedIds && (
              <button
                type="button"
                onClick={() => setPinnedIds(null)}
                className="text-xs font-medium text-teal-700 hover:underline whitespace-nowrap"
              >
                Clear focused subset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Examination Mode Post-Submission Summary */}
      {mode === 'exam' && examSubmitted && sessionQuestions.length > 0 && (
        <section
          aria-label="Examination Block Results"
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <p className="text-xs font-medium text-teal-700">Examination Mode Complete</p>
              <h2 className="text-lg font-bold text-[#0B1F3A]">
                Score: {sessionCorrectCount} / {sessionQuestions.length} (
                {Math.round((sessionCorrectCount / sessionQuestions.length) * 100)}%)
              </h2>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                Time used: {formatTimer(Math.max(1, examTotalSec - examRemainingSec))} · All detailed explanations unlocked below
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {examIncorrectIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleRepeatIncorrect(examIncorrectIds)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Repeat Incorrect ({examIncorrectIds.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => rebuildSession(matchingPool, mode, sessionSize, shuffleSeed)}
                className="px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
              >
                Restart Block
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            {examTopicBreakdown.map((tb) => (
              <div
                key={tb.topic}
                className="flex items-center justify-between gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg"
              >
                <span className="font-medium text-[#0B1F3A] truncate">{tb.topic}</span>
                <span
                  className={`font-mono font-semibold shrink-0 ${
                    tb.pct >= 65 ? 'text-teal-700' : 'text-red-700'
                  }`}
                >
                  {tb.correct}/{tb.total} ({tb.pct}%)
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Cloud Firestore Auth / Error / Loading State Banners (No Stale Static Fallback) */}
      {qbankSourceMode === 'firestore' && (!user || !user.emailVerified) ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#0B1F3A]">
            Verified Sign-In Required for Cloud Firestore Question Bank
          </p>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            The 1,000+ ESENeph Clinical Question Bank is served directly from Cloud Firestore. Sign in with a verified Google account to access approved questions and save progress. The 15 Renal Pathology vignettes remain accessible in the Renal Pathology module.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
          >
            Sign In with Google
          </button>
        </div>
      ) : qbankSourceMode === 'firestore' && questionBankError ? (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-6 space-y-3">
          <div className="flex items-start gap-2.5 text-rose-950">
            <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold">
                {questionBankErrorKind === 'quota_exceeded'
                  ? 'Firebase Free-Tier Read Quota Reached'
                  : 'Unable to Load Cloud Firestore Question Bank'}
              </p>
              <p className="text-xs text-rose-900 leading-relaxed">{questionBankError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => void retryQuestionBankLoad()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Retry Loading Question Bank
          </button>
        </div>
      ) : qbankSourceMode === 'firestore' && questionBankLoading && questionIndex.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
          <Loader2 className="w-6 h-6 animate-spin text-teal-700 mx-auto" />
          <p className="text-base font-semibold text-[#0B1F3A]">
            Loading Approved ESENeph Question Bank from Cloud Firestore...
          </p>
          <p className="text-xs text-slate-500">
            Hydrating lightweight question index and approved clinical vignettes on demand.
          </p>
        </div>
      ) : sessionIds.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[#0B1F3A]">
            No questions match your current filters
          </p>
          <p className="text-sm text-slate-500">
            Adjust the topic, difficulty, or status filter to load available ESENeph clinical vignettes.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
          >
            Reset Filters
          </button>
        </div>
      ) : !currentQuestion ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
          <p className="text-base font-semibold text-[#0B1F3A]">
            {loadingSessionWindow
              ? 'Loading ESENeph clinical vignette...'
              : 'Preparing selected question block...'}
          </p>
          <p className="text-sm text-slate-500">
            Fetching question {safeIndex + 1} of {sessionIds.length} on demand.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Active Question Card (8 cols on xl) */}
          <article className="xl:col-span-8 min-w-0 bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-6">
            {/* Progress & Status Strip */}
            <div className="space-y-3 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 min-w-0">
                  <span className="font-mono font-semibold text-[#0B1F3A]">
                    Question {safeIndex + 1} of {sessionIds.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-teal-700">{currentQuestion.topic}</span>
                  {currentQuestion.subtopic && currentQuestion.subtopic !== currentQuestion.topic && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-600">{currentQuestion.subtopic}</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`inline-flex items-center gap-1 font-medium ${
                      currentQuestion.verificationStatus === 'Verified & Approved'
                        ? 'text-teal-700'
                        : getQuestionVerificationLabel(currentQuestion) === 'AI-Generated Draft'
                        ? 'text-violet-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {getQuestionVerificationLabel(currentQuestion)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {mode === 'exam' ? (
                    <span
                      className={`text-xs font-mono tabular-nums px-2.5 py-1 rounded-md border ${
                        !examSubmitted && examRemainingSec < 120
                          ? 'border-red-300 bg-red-50 text-red-800'
                          : 'border-slate-200 bg-[#0B1F3A] text-white'
                      }`}
                    >
                      {examSubmitted ? 'Submitted' : `Remaining ${formatTimer(examRemainingSec)}`}
                    </span>
                  ) : (
                    <span
                      className={`text-xs font-mono tabular-nums px-2.5 py-1 rounded-md border ${
                        timedPaceOn && questionElapsedSec > 108
                          ? 'border-red-300 bg-red-50 text-red-800'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {formatTimer(questionElapsedSec)}
                      {timedPaceOn ? ' / 01:48' : ''}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleFlag(currentQuestion.id)}
                    aria-label="Flag question for review"
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      isCurrentFlagged
                        ? 'border-amber-500 bg-amber-50 text-amber-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${isCurrentFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
                    {isCurrentFlagged ? 'Flagged' : 'Flag'}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(currentQuestion)}
                    aria-label="Bookmark question"
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      currentAttempt?.bookmarked
                        ? 'border-teal-600 bg-teal-50 text-teal-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        currentAttempt?.bookmarked ? 'fill-teal-700 text-teal-700' : ''
                      }`}
                    />
                    {currentAttempt?.bookmarked ? 'Bookmarked' : 'Bookmark'}
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                  <span>
                    Session progress: {sessionAnsweredCount}/{sessionIds.length} answered ({progressPct}%)
                  </span>
                  {unscoredPracticeIds[currentQuestion.id] && currentAttempt?.attemptCount ? (
                    <span className="text-teal-700 font-semibold">
                      Unscored Practice Re-attempt (Original score preserved)
                    </span>
                  ) : currentAttempt?.attemptCount ? (
                    <span className={currentAttempt.isCorrect ? 'text-teal-700' : 'text-red-700'}>
                      History: {currentAttempt.isCorrect ? 'Previously correct' : 'Previously missed'} (Score locked)
                    </span>
                  ) : (
                    <span>New item</span>
                  )}
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-600 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Clinical Vignette Stem */}
            <div className="text-[15px] sm:text-base text-[#0B1F3A] leading-relaxed max-w-[76ch]">
              {currentQuestion.stem}
            </div>

            {/* Structured Laboratory Table */}
            {currentQuestion.labs && currentQuestion.labs.length > 0 && (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-4 font-semibold">Laboratory Parameter</th>
                      <th className="py-2.5 px-4 font-semibold">Result</th>
                      <th className="py-2.5 px-4 font-semibold">Reference Range</th>
                      <th className="py-2.5 px-4 font-semibold">Flag</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {currentQuestion.labs.map((lab, i) => (
                      <tr key={i} className="hover:bg-slate-50/50">
                        <td className="py-2 px-4 font-medium text-[#0B1F3A]">{lab.parameter}</td>
                        <td className="py-2 px-4 font-mono tabular-nums font-semibold text-[#0B1F3A]">
                          {lab.value}
                        </td>
                        <td className="py-2 px-4 font-mono tabular-nums text-slate-500">
                          {lab.referenceRange}
                        </td>
                        <td className="py-2 px-4 text-xs font-medium">
                          {lab.flag === 'Critical' ? (
                            <span className="text-red-700">Critical</span>
                          ) : lab.flag === 'High' || lab.flag === 'Low' ? (
                            <span className="text-amber-700">{lab.flag}</span>
                          ) : (
                            <span className="text-slate-500">Normal</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Optional Renal Biopsy / Clinical Figure */}
            {currentQuestion.imageUrl && (
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0B1F3A]">
                    Renal Histopathology Figure
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomImage({
                        url: currentQuestion.imageUrl!,
                        caption: currentQuestion.imageCaption,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:underline whitespace-nowrap"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    Enlarge Figure
                  </button>
                </div>
                <img
                  src={currentQuestion.imageUrl}
                  alt={currentQuestion.imageCaption || 'Renal biopsy histopathology'}
                  referrerPolicy="no-referrer"
                  className="max-h-72 rounded-lg border border-slate-200 bg-white object-contain"
                />
                {currentQuestion.imageCaption && (
                  <p className="text-xs text-slate-600">{currentQuestion.imageCaption}</p>
                )}
              </div>
            )}

            {/* Best-of-Five Options (A–E) */}
            <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let containerStyle =
                  'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50';

                if (isCurrentRevealed) {
                  if (isCorrect) {
                    containerStyle = 'border-teal-600 bg-teal-50/60';
                  } else if (isSelected && !isCorrect) {
                    containerStyle = 'border-red-400 bg-red-50/60';
                  } else {
                    containerStyle = 'border-slate-200 bg-white opacity-75';
                  }
                } else if (isSelected) {
                  containerStyle = 'border-[#0B1F3A] bg-slate-50 ring-1 ring-[#0B1F3A]';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isCurrentRevealed}
                    onClick={() => {
                      if (mode === 'exam') {
                        setExamAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
                      } else {
                        setPracticeSelection((prev) => ({ ...prev, [currentQuestion.id]: idx }));
                      }
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 ${containerStyle}`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-semibold shrink-0 border ${
                        isCurrentRevealed && isCorrect
                          ? 'bg-teal-700 text-white border-teal-700'
                          : isCurrentRevealed && isSelected && !isCorrect
                          ? 'bg-red-700 text-white border-red-700'
                          : isSelected
                          ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                          : 'bg-slate-50 text-slate-700 border-slate-300'
                      }`}
                    >
                      {LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-sm text-[#0B1F3A] leading-relaxed">
                      {opt.replace(/^[A-E]\.\s*/, '')}
                    </span>
                    {isCurrentRevealed && isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        Correct
                      </span>
                    )}
                    {isCurrentRevealed && isSelected && !isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                        <XCircle className="w-4 h-4" />
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Feedback Banner (when revealed) */}
            {isCurrentRevealed && (
              <div
                className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 text-xs ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'bg-teal-50 border-teal-200 text-teal-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>
                        Correct — Option {LETTERS[currentQuestion.correctIndex]} is the single best answer.
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                      <span>
                        {selectedOption !== null
                          ? `Incorrect (selected ${LETTERS[selectedOption]}). `
                          : 'Unanswered. '}
                        Correct answer is Option {LETTERS[currentQuestion.correctIndex]}.
                      </span>
                    </>
                  )}
                </div>
                {mode === 'practice' && safeIndex < sessionIds.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((i) => Math.min(sessionIds.length - 1, i + 1))}
                    className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] hover:underline whitespace-nowrap"
                  >
                    Next Question
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Navigation & Submit Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium border border-slate-300 rounded-lg text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <button
                  type="button"
                  disabled={safeIndex >= sessionIds.length - 1}
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(sessionIds.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium border border-slate-300 rounded-lg text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isCurrentRevealed && currentQuestion && (
                  <button
                    type="button"
                    onClick={async () => {
                      const res = await createFlashcardFromQuestion(currentQuestion, 'qbank');
                      setFlashcardFeedback({
                        id: currentQuestion.id,
                        text: res.duplicate
                          ? 'Already in deck (deduplicated)'
                          : 'Saved to Flashcards',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {flashcardFeedback?.id === currentQuestion.id
                      ? flashcardFeedback.text
                      : 'Save as Flashcard'}
                  </button>
                )}
                {mode === 'practice' ? (
                  !isCurrentRevealed ? (
                    <button
                      type="button"
                      disabled={selectedOption === null}
                      onClick={handlePracticeSubmit}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40 transition-colors whitespace-nowrap"
                    >
                      {unscoredPracticeIds[currentQuestion.id] ||
                      Boolean(currentAttempt && currentAttempt.attemptCount > 0)
                        ? 'Check Answer (Unscored)'
                        : 'Submit Answer'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handlePracticeReattempt}
                      className="px-4 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50 whitespace-nowrap"
                    >
                      Re-attempt (Unscored Practice)
                    </button>
                  )
                ) : !examSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setConfirmExamFinish(true)}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
                  >
                    Finish &amp; Grade Session
                  </button>
                ) : null}
              </div>
            </div>

            {/* 5-Part Collapsible Detailed Explanation */}
            {isCurrentRevealed && <DetailedExplanationPanel question={currentQuestion} />}
          </article>

          {/* Right Rail: Passmedicine / Pastest Question Navigator & Session Progress (4 cols on xl) */}
          <aside className="xl:col-span-4 min-w-0 bg-white border border-slate-200 rounded-xl p-5 space-y-5 xl:sticky xl:top-20">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#0B1F3A]">Question Navigator</h2>
              <span className="text-xs font-mono text-slate-500">
                {mode === 'exam' ? 'Exam Mode' : 'Practice Mode'}
              </span>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 xl:grid-cols-5 gap-2 max-h-[340px] overflow-y-auto pr-1">
              {sessionIndexItems.map((item, idx) => {
                const isCurr = idx === safeIndex;
                const isFlag = Boolean(flaggedMap[item.id]);
                const fullItem = cachedById.get(item.id);

                let btnClass = 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50';
                if (mode === 'exam') {
                  const ans = examAnswers[item.id];
                  if (examSubmitted && fullItem) {
                    const ok = ans === fullItem.correctIndex;
                    btnClass = ok
                      ? 'bg-teal-50 text-teal-900 border-teal-500'
                      : 'bg-red-50 text-red-900 border-red-400';
                  } else if (ans !== undefined) {
                    btnClass = 'bg-[#0B1F3A] text-white border-[#0B1F3A]';
                  }
                } else if (practiceSubmitted[item.id] && fullItem) {
                  const ok = practiceSelection[item.id] === fullItem.correctIndex;
                  btnClass = ok
                    ? 'bg-teal-50 text-teal-900 border-teal-500'
                    : 'bg-red-50 text-red-900 border-red-400';
                } else if (isQuestionPreservedAnswered(item.id)) {
                  const ok = attempts[item.id]?.isCorrect;
                  btnClass = ok
                    ? 'bg-teal-50 text-teal-900 border-teal-500'
                    : 'bg-red-50 text-red-900 border-red-400';
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Question ${idx + 1}${isFlag ? ' (Flagged)' : ''}`}
                    className={`h-9 rounded-lg text-xs font-mono font-semibold border transition-colors relative ${btnClass} ${
                      isCurr ? 'ring-2 ring-teal-600 ring-offset-1' : ''
                    }`}
                  >
                    {idx + 1}
                    {isFlag && (
                      <span
                        title="Flagged"
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-500 border border-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Live Session Stats */}
            <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Answered in session</span>
                <span className="font-mono font-semibold text-[#0B1F3A]">
                  {sessionAnsweredCount} / {sessionIds.length}
                </span>
              </div>
              {(mode === 'practice' || examSubmitted) && (
                <div className="flex justify-between">
                  <span>Session correct</span>
                  <span className="font-mono font-semibold text-teal-700">
                    {sessionCorrectCount}
                    {sessionAnsweredCount > 0
                      ? ` (${Math.round((sessionCorrectCount / (mode === 'exam' ? sessionIds.length : sessionAnsweredCount)) * 100)}%)`
                      : ''}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Flagged in session</span>
                <span className="font-mono font-semibold text-amber-700">
                  {sessionIds.filter((id) => flaggedMap[id]).length}
                </span>
              </div>
            </div>

            {mode === 'exam' && !examSubmitted && (
              <button
                type="button"
                onClick={() => setConfirmExamFinish(true)}
                className="w-full px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
              >
                Finish &amp; Grade Session
              </button>
            )}

            <p className="text-[11px] text-slate-400 leading-relaxed">
              Tip: Press <span className="font-mono">A–E</span> (or <span className="font-mono">1–5</span>) to select an option and{' '}
              <span className="font-mono">← / →</span> to move between questions.
            </p>
          </aside>
        </div>
      )}

      {/* Confirm Examination Mode Finish Modal */}
      {confirmExamFinish && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0B1F3A]">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
              <h3 className="text-base font-semibold">Grade Examination Block?</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              You have answered <span className="font-mono font-semibold">{sessionAnsweredCount}</span> of{' '}
              <span className="font-mono font-semibold">{sessionIds.length}</span> questions (
              {sessionIds.length - sessionAnsweredCount} unanswered). Submitting will score the block and unlock all explanations.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmExamFinish(false)}
                className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Return to Questions
              </button>
              <button
                type="button"
                onClick={() => void finishExaminationMode()}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
              >
                Confirm &amp; Grade
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Pathology Figure */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#0B1F3A]">Histopathology Figure</p>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                aria-label="Close figure modal"
                className="p-1.5 text-slate-500 hover:text-[#0B1F3A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={zoomImage.url}
              alt={zoomImage.caption || 'Enlarged pathology diagram'}
              className="w-full max-h-[75vh] object-contain rounded-lg border border-slate-200"
            />
            {zoomImage.caption && <p className="text-xs text-slate-600">{zoomImage.caption}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
