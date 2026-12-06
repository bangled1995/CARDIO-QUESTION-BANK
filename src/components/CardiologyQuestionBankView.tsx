import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Flag,
  GraduationCap,
  Layers,
  Loader2,
  MessageSquare,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  StickyNote,
  XCircle,
} from 'lucide-react';
import type { DocumentSnapshot } from 'firebase/firestore';
import { useCardiology } from '../context/CardiologyContext';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_HEADLINE_TARGET_QUESTIONS,
} from '../data/cardiologyCurriculum';
import { CARDIOLOGY_COMPARISON_BY_ID } from '../data/cardiologyGuidelineComparisons';
import { CARDIOLOGY_TRIAL_BY_ID } from '../data/cardiologyTrialsRegistry';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_TOPICS,
  type CardiologyActiveExamSession,
  type CardiologyExamQuestionSnapshot,
  type CardiologyGuidelineFramework,
  type CardiologyMockExamRecord,
  type CardiologyQuestion,
  type CardiologyQuestionDifficulty,
  type CardiologyQuestionIndexItem,
  type CardiologyQuestionReport,
  type CardiologyTopic,
} from '../types/cardiology';
import { selectAdaptiveSessionQuestions } from '../utils/cardiologyAdaptiveEngine';
import {
  fetchPaginatedCardiologyQuestionIndex,
  hydrateCardiologyQuestionsByIds,
  submitCardiologyQuestionReport,
} from '../utils/cardiologyFirestoreBank';
import { GuidelineComparisonCard } from './GuidelineComparisonCard';
import { GeneralQuestionBankPreviewPanel } from './GeneralQuestionBankPreviewPanel';

type SessionMode = 'tutor' | 'exam';
type StudyStatusFilter = 'all' | 'unanswered' | 'incorrect' | 'correct' | 'bookmarked' | 'flagged';
type ScreenPhase = 'select' | 'session' | 'summary';

const SESSION_SIZE_PRESETS = [5, 10, 20, 25, 50, 100] as const;

function toExamSnapshot(q: CardiologyQuestion): CardiologyExamQuestionSnapshot {
  return {
    questionId: q.id,
    version: q.version || 1,
    category: q.category,
    subcategory: q.subcategory,
    difficulty: q.difficulty,
    questionType: q.questionType,
    guidelineFramework: q.guidelineFramework,
    title: q.title,
    clinicalVignette: q.clinicalVignette,
    patientDemographics: q.patientDemographics,
    medicalHistory: q.medicalHistory,
    clinicalExamination: q.clinicalExamination,
    investigations: q.investigations,
    options: q.options,
    correctIndex: q.correctIndex,
    correctAnswerExplanation: q.correctAnswerExplanation,
    incorrectOptionExplanations: q.incorrectOptionExplanations,
    pathophysiology: q.pathophysiology,
    clinicalManagementImplications: q.clinicalManagementImplications,
    examinationPearl: q.examinationPearl,
    commonExaminationTrap: q.commonExaminationTrap,
    guidelineReferences: q.guidelineReferences,
    guidelineComparisonId: q.guidelineComparisonId,
    trialReferenceIds: q.trialReferenceIds,
    mediaItems: q.mediaItems,
    dateOfEvidenceVerification: q.dateOfEvidenceVerification,
  };
}

function fromExamSnapshot(s: CardiologyExamQuestionSnapshot): CardiologyQuestion {
  return {
    id: s.questionId,
    version: s.version,
    category: s.category,
    subcategory: s.subcategory,
    difficulty: s.difficulty,
    questionType: s.questionType,
    guidelineFramework: s.guidelineFramework,
    title: s.title,
    clinicalVignette: s.clinicalVignette,
    patientDemographics: s.patientDemographics,
    medicalHistory: s.medicalHistory,
    clinicalExamination: s.clinicalExamination,
    investigations: s.investigations,
    options: s.options,
    correctIndex: s.correctIndex,
    correctAnswerExplanation: s.correctAnswerExplanation,
    incorrectOptionExplanations: s.incorrectOptionExplanations,
    pathophysiology: s.pathophysiology,
    clinicalManagementImplications: s.clinicalManagementImplications,
    examinationPearl: s.examinationPearl,
    commonExaminationTrap: s.commonExaminationTrap,
    estimatedTimeSec: 90,
    guidelineReferences: s.guidelineReferences,
    guidelineComparisonId: s.guidelineComparisonId,
    trialReferenceIds: s.trialReferenceIds,
    mediaItems: s.mediaItems,
    dateOfEvidenceVerification: s.dateOfEvidenceVerification,
    workflowStatus: 'Published',
    published: true,
    isAiGenerated: false,
    approvalHistory: [],
    createdBy: 'snapshot',
    createdAtIso: s.dateOfEvidenceVerification,
    updatedAtIso: s.dateOfEvidenceVerification,
  };
}

interface CardiologyQuestionBankViewProps {
  initialStatusFilter?: StudyStatusFilter;
}

export const CardiologyQuestionBankView: React.FC<CardiologyQuestionBankViewProps> = ({
  initialStatusFilter = 'all',
}) => {
  const {
    user,
    isAdmin,
    attempts,
    recordQuestionAttempt,
    toggleQuestionBookmark,
    toggleQuestionFlag,
    savePersonalNote,
    activeExamSession,
    saveActiveExamSession,
    completeExamSession,
    createFlashcardFromQuestion,
    qbankLaunchFilter,
    clearQBankLaunchFilter,
    setPublishedQuestionsCount,
    setActiveModule,
  } = useCardiology();

  // Paginated index state (free-tier lazy loading)
  const [indexItems, setIndexItems] = useState<CardiologyQuestionIndexItem[]>([]);
  const [cursorDoc, setCursorDoc] = useState<DocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loadingIndex, setLoadingIndex] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [indexError, setIndexError] = useState<string | null>(null);

  // Selection Screen Filter State
  const [selectedCategories, setSelectedCategories] = useState<CardiologyTopic[]>([]);
  const [difficultyFilter, setDifficultyFilter] = useState<CardiologyQuestionDifficulty | 'ALL'>(
    'ALL'
  );
  const [frameworkFilter, setFrameworkFilter] = useState<
    CardiologyGuidelineFramework | 'ALL'
  >('ALL');
  const [statusFilter, setStatusFilter] = useState<StudyStatusFilter>(initialStatusFilter);
  const [trialsOnly, setTrialsOnly] = useState(false);
  const [mediaOnly, setMediaOnly] = useState(false);
  const [sessionMode, setSessionMode] = useState<SessionMode>('tutor');
  const [sessionSize, setSessionSize] = useState<number>(20);
  const [customSizeInput, setCustomSizeInput] = useState('15');
  const [useCustomSize, setUseCustomSize] = useState(false);

  // Active Session State
  const [screen, setScreen] = useState<ScreenPhase>('select');
  const [hydratingSession, setHydratingSession] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState<CardiologyQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionMap, setSelectedOptionMap] = useState<Record<string, number>>({});
  const [submittedMap, setSubmittedMap] = useState<Record<string, boolean>>({});
  const [questionStartMs, setQuestionStartMs] = useState<number>(Date.now());
  const [elapsedSec, setElapsedSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState<number | null>(null);
  const [showTimer, setShowTimer] = useState(true);
  const [showInvestigations, setShowInvestigations] = useState(true);
  const [showNotesPanel, setShowNotesPanel] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [flashcardSavedId, setFlashcardSavedId] = useState<string | null>(null);
  const [reviewIncorrectOnly, setReviewIncorrectOnly] = useState(false);
  const [lastCompletedSummary, setLastCompletedSummary] = useState<{
    record: CardiologyMockExamRecord;
    weakTopics: string[];
  } | null>(null);

  // Collapsible explanation sections
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    reasoning: true,
    options: true,
    pathophysiology: false,
    management: true,
    guidelines: true,
    comparison: true,
    trials: true,
    pearls: true,
  });

  // Report modal state
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] =
    useState<CardiologyQuestionReport['reason']>('Clinical inaccuracy');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [reportMessage, setReportMessage] = useState<string | null>(null);

  // AI Tutor panel state
  const [tutorOpen, setTutorOpen] = useState(false);
  const [tutorPrompt, setTutorPrompt] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorReply, setTutorReply] = useState<string | null>(null);
  const [tutorError, setTutorError] = useState<string | null>(null);

  // Initial bounded paginated index load
  const loadInitialIndex = useCallback(async () => {
    setLoadingIndex(true);
    setIndexError(null);
    try {
      const res = await fetchPaginatedCardiologyQuestionIndex({
        scope: 'learner',
        pageSize: 60,
      });
      setIndexItems(res.items);
      setCursorDoc(res.lastDoc);
      setHasMore(res.hasMore);
      setPublishedQuestionsCount(res.items.length);
    } catch (err) {
      setIndexError(
        err instanceof Error
          ? err.message
          : 'Unable to load published Cardiology questions from Firestore.'
      );
      setIndexItems([]);
      setPublishedQuestionsCount(0);
    } finally {
      setLoadingIndex(false);
    }
  }, [setPublishedQuestionsCount]);

  useEffect(() => {
    void loadInitialIndex();
  }, [loadInitialIndex]);

  useEffect(() => {
    setStatusFilter(initialStatusFilter);
  }, [initialStatusFilter]);

  // Apply external filter launches from Dashboard, Curriculum, Weakness Tracker, or Mock Exam Launcher
  useEffect(() => {
    if (!qbankLaunchFilter) return;
    if (qbankLaunchFilter.topic && qbankLaunchFilter.topic !== 'ALL') {
      setSelectedCategories([qbankLaunchFilter.topic]);
    } else if (qbankLaunchFilter.topic === 'ALL') {
      setSelectedCategories([]);
    } else if (qbankLaunchFilter.topics && qbankLaunchFilter.topics.length > 0) {
      setSelectedCategories(qbankLaunchFilter.topics);
    }
    if (qbankLaunchFilter.difficulty) setDifficultyFilter(qbankLaunchFilter.difficulty);
    if (qbankLaunchFilter.status) setStatusFilter(qbankLaunchFilter.status);
    if (qbankLaunchFilter.guidelineOrg === 'ESC') setFrameworkFilter('ESC');
    if (qbankLaunchFilter.guidelineOrg === 'ACC/AHA') setFrameworkFilter('ACC/AHA');
    if (qbankLaunchFilter.guidelineOrg === 'Comparative') {
      setFrameworkFilter('Comparative (ESC vs ACC/AHA)');
    }
    if (typeof qbankLaunchFilter.trialOnly === 'boolean') setTrialsOnly(qbankLaunchFilter.trialOnly);
    if (typeof qbankLaunchFilter.imageOnly === 'boolean') setMediaOnly(qbankLaunchFilter.imageOnly);
    if (qbankLaunchFilter.mode) setSessionMode(qbankLaunchFilter.mode);
    if (qbankLaunchFilter.sessionSize) {
      setUseCustomSize(false);
      setSessionSize(qbankLaunchFilter.sessionSize);
    }
    clearQBankLaunchFilter();
  }, [qbankLaunchFilter, clearQBankLaunchFilter]);

  const handleLoadMore = async () => {
    if (!cursorDoc || loadingMore) return;
    setLoadingMore(true);
    try {
      const res = await fetchPaginatedCardiologyQuestionIndex({
        scope: 'learner',
        pageSize: 60,
        cursorDoc,
      });
      setIndexItems((prev) => {
        const seen = new Set(prev.map((i) => i.id));
        const merged = [...prev, ...res.items.filter((i) => !seen.has(i.id))];
        setPublishedQuestionsCount(merged.length);
        return merged;
      });
      setCursorDoc(res.lastDoc);
      setHasMore(res.hasMore);
    } catch {
      // ignore pagination error quietly
    } finally {
      setLoadingMore(false);
    }
  };

  // Client-side filter over loaded lightweight index items
  const filteredIndex = useMemo(() => {
    return indexItems.filter((item) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) {
        return false;
      }
      if (difficultyFilter !== 'ALL' && item.difficulty !== difficultyFilter) return false;
      if (frameworkFilter !== 'ALL' && item.guidelineFramework !== frameworkFilter) return false;
      if (trialsOnly && !item.hasTrialReferences) return false;
      if (mediaOnly && !item.hasMedia) return false;

      const att = attempts[item.id];
      switch (statusFilter) {
        case 'unanswered':
          if (att && att.attemptCount > 0) return false;
          break;
        case 'incorrect':
          if (!att || att.attemptCount === 0 || att.isCorrect) return false;
          break;
        case 'correct':
          if (!att || att.attemptCount === 0 || !att.isCorrect) return false;
          break;
        case 'bookmarked':
          if (!att?.bookmarked) return false;
          break;
        case 'flagged':
          if (!att?.flagged) return false;
          break;
      }
      return true;
    });
  }, [
    attempts,
    difficultyFilter,
    frameworkFilter,
    indexItems,
    mediaOnly,
    selectedCategories,
    statusFilter,
    trialsOnly,
  ]);

  const effectiveSessionSize = useMemo(() => {
    if (useCustomSize) {
      return Math.min(100, Math.max(1, Number(customSizeInput) || 10));
    }
    return sessionSize;
  }, [customSizeInput, sessionSize, useCustomSize]);

  // Timer tick during active session
  useEffect(() => {
    if (screen !== 'session') return;
    const interval = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
      if (sessionMode === 'exam' && remainingSec !== null) {
        setRemainingSec((r) => (r !== null && r > 0 ? r - 1 : 0));
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [screen, sessionMode, remainingSec]);

  const displayedQuestions = useMemo(() => {
    if (!reviewIncorrectOnly) return sessionQuestions;
    return sessionQuestions.filter((q) => {
      const sel = selectedOptionMap[q.id];
      return sel !== q.correctIndex;
    });
  }, [reviewIncorrectOnly, selectedOptionMap, sessionQuestions]);

  const currentQuestion = displayedQuestions[currentIndex] || null;
  const currentAttempt = currentQuestion ? attempts[currentQuestion.id] : undefined;

  useEffect(() => {
    if (!currentQuestion) return;
    setNoteDraft(attempts[currentQuestion.id]?.personalNote || '');
    setTutorReply(null);
    setTutorError(null);
    setTutorOpen(false);
    setQuestionStartMs(Date.now());
  }, [currentQuestion?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleCategory = (topic: CardiologyTopic) => {
    setSelectedCategories((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setDifficultyFilter('ALL');
    setFrameworkFilter('ALL');
    setStatusFilter('all');
    setTrialsOnly(false);
    setMediaOnly(false);
  };

  // Start a new adaptive, duplicate-free session
  const startSession = async () => {
    if (filteredIndex.length === 0) return;
    setHydratingSession(true);
    setIndexError(null);
    try {
      const selectedIndexItems = selectAdaptiveSessionQuestions(
        filteredIndex,
        attempts,
        effectiveSessionSize
      );
      const hydrated = await hydrateCardiologyQuestionsByIds(
        selectedIndexItems.map((i) => i.id),
        true
      );
      if (hydrated.length === 0) {
        setIndexError(
          'No published specialist-approved questions were available for hydration.'
        );
        return;
      }

      setSessionQuestions(hydrated);
      setCurrentIndex(0);
      setSelectedOptionMap({});
      setSubmittedMap({});
      setElapsedSec(0);
      setReviewIncorrectOnly(false);
      setLastCompletedSummary(null);

      if (sessionMode === 'exam') {
        const totalExamSec = hydrated.reduce((s, q) => s + (q.estimatedTimeSec || 90), 0);
        const nowMs = Date.now();
        setRemainingSec(totalExamSec);
        // Freeze full question snapshots in resumable exam session (Section 15)
        const sessionSnapshot: CardiologyActiveExamSession = {
          id: `exam_${nowMs}`,
          title:
            selectedCategories.length === 1
              ? `${selectedCategories[0]} Timed Exam`
              : `Cardiology Examination (${hydrated.length} Qs)`,
          mode: sessionMode,
          questionSnapshots: hydrated.map(toExamSnapshot),
          currentIndex: 0,
          answers: {},
          submittedIds: [],
          flaggedIds: [],
          timeSpentByQuestionSec: {},
          remainingSeconds: totalExamSec,
          totalDurationSec: totalExamSec,
          startedAtMs: nowMs,
          updatedAtMs: nowMs,
          completed: false,
        };
        saveActiveExamSession(sessionSnapshot);
      } else {
        setRemainingSec(null);
      }

      setQuestionStartMs(Date.now());
      setScreen('session');
    } catch (err) {
      setIndexError(
        err instanceof Error ? err.message : 'Unable to start Cardiology question session.'
      );
    } finally {
      setHydratingSession(false);
    }
  };

  // Resume interrupted examination session using frozen question snapshots (Section 15)
  const resumeSavedExam = async () => {
    if (!activeExamSession) return;
    setHydratingSession(true);
    try {
      const frozenQuestions = (activeExamSession.questionSnapshots || []).map(fromExamSnapshot);
      if (frozenQuestions.length === 0) {
        saveActiveExamSession(null);
        setIndexError('Previously saved examination snapshot was empty.');
        return;
      }
      const savedRemaining =
        activeExamSession.remainingSeconds !== null
          ? activeExamSession.remainingSeconds
          : activeExamSession.totalDurationSec;
      const computedElapsed = Math.max(0, activeExamSession.totalDurationSec - savedRemaining);
      const restoredSubmitted: Record<string, boolean> = {};
      for (const sid of activeExamSession.submittedIds || []) {
        restoredSubmitted[sid] = true;
      }
      setSessionMode(activeExamSession.mode);
      setSessionQuestions(frozenQuestions);
      setCurrentIndex(Math.min(activeExamSession.currentIndex, frozenQuestions.length - 1));
      setSelectedOptionMap(activeExamSession.answers || {});
      setSubmittedMap(restoredSubmitted);
      setElapsedSec(computedElapsed);
      setRemainingSec(activeExamSession.remainingSeconds);
      setReviewIncorrectOnly(false);
      setScreen('session');
    } finally {
      setHydratingSession(false);
    }
  };

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (sessionMode === 'tutor' && submittedMap[questionId]) return;
    const nextAnswers = { ...selectedOptionMap, [questionId]: optionIdx };
    setSelectedOptionMap(nextAnswers);
    if (sessionMode === 'exam' && activeExamSession) {
      saveActiveExamSession({
        ...activeExamSession,
        answers: nextAnswers,
        currentIndex,
        remainingSeconds: remainingSec,
        updatedAtMs: Date.now(),
      });
    }
  };

  const handleSubmitCurrentTutor = async () => {
    if (!currentQuestion) return;
    const chosen = selectedOptionMap[currentQuestion.id];
    if (typeof chosen !== 'number') return;

    const spentSec = Math.max(1, Math.round((Date.now() - questionStartMs) / 1000));
    const isCorrect = chosen === currentQuestion.correctIndex;
    setSubmittedMap((prev) => ({ ...prev, [currentQuestion.id]: true }));
    await recordQuestionAttempt({
      question: currentQuestion,
      selectedIndex: chosen,
      isCorrect,
      timeSpentSec: spentSec,
    });
  };

  const finishExamination = async () => {
    let score = 0;
    const topicStats: Record<string, { attempted: number; correct: number }> = {};
    const questionVersions: Record<string, number> = {};

    for (const q of sessionQuestions) {
      const chosen = selectedOptionMap[q.id];
      const answered = typeof chosen === 'number';
      const isCorrect = answered && chosen === q.correctIndex;
      if (isCorrect) score += 1;
      questionVersions[q.id] = q.version || 1;
      if (answered) {
        const st = topicStats[q.category] || { attempted: 0, correct: 0 };
        st.attempted += 1;
        if (isCorrect) st.correct += 1;
        topicStats[q.category] = st;

        await recordQuestionAttempt({
          question: q,
          selectedIndex: chosen,
          isCorrect,
          timeSpentSec: Math.max(10, Math.round(elapsedSec / Math.max(1, sessionQuestions.length))),
        });
      }
    }

    const total = sessionQuestions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const weakTopics = Object.entries(topicStats)
      .filter(([, s]) => s.attempted > 0 && s.correct / s.attempted < 0.75)
      .map(([topic]) => topic);

    const inferredMode: CardiologyMockExamRecord['mode'] =
      total <= 10
        ? 'quick_10'
        : total <= 25
        ? 'topic_25'
        : total <= 50
        ? 'standard_50'
        : total <= 100
        ? 'extended_100'
        : 'custom_exam';

    const record: CardiologyMockExamRecord = {
      id: activeExamSession?.id || `exam_${Date.now()}`,
      title: activeExamSession?.title || `Cardiology Examination (${total} Qs)`,
      mode: inferredMode,
      score,
      totalQuestions: total,
      percentage,
      durationSec: elapsedSec,
      questionVersions,
      topicStats,
      createdAtMs: Date.now(),
    };

    const allSubmitted: Record<string, boolean> = {};
    for (const q of sessionQuestions) allSubmitted[q.id] = true;
    setSubmittedMap(allSubmitted);

    await completeExamSession(record, weakTopics, selectedOptionMap);
    setLastCompletedSummary({ record, weakTopics });
    setScreen('summary');
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;
    if (!user || !user.emailVerified) {
      setReportMessage('Please sign in with a verified Google account to submit a clinical issue report.');
      return;
    }
    if (reportDetails.trim().length < 5) {
      setReportMessage('Please enter a brief clinical explanation (minimum 5 characters).');
      return;
    }
    setReportSubmitting(true);
    setReportMessage(null);
    try {
      await submitCardiologyQuestionReport({
        id: `rep_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        questionId: currentQuestion.id,
        questionVersion: currentQuestion.version || 1,
        reportedByUid: user.uid,
        reportedByEmail: user.email || '',
        reason: reportReason,
        details: reportDetails.trim(),
        createdAtIso: new Date().toISOString(),
      });
      setReportMessage('Report logged for specialist review in cardio_question_reports.');
      setReportDetails('');
    } catch (err) {
      setReportMessage(
        err instanceof Error ? err.message : 'Unable to submit report right now.'
      );
    } finally {
      setReportSubmitting(false);
    }
  };

  const handleAskAiTutor = async () => {
    if (!currentQuestion) return;
    if (!user) {
      setTutorError('Sign in with your Google account to ask the Cardiology AI Tutor.');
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
            category: currentQuestion.category,
            clinicalVignette: currentQuestion.clinicalVignette,
            options: currentQuestion.options,
            correctIndex: currentQuestion.correctIndex,
            selectedIndex: selectedOptionMap[currentQuestion.id] ?? currentQuestion.correctIndex,
            correctAnswerExplanation: currentQuestion.correctAnswerExplanation,
          },
          learnerQuestion: tutorPrompt.trim() || undefined,
        }),
      });
      const json = (await resp.json()) as { explanation?: string; error?: string };
      if (!resp.ok) {
        setTutorError(json.error || 'AI Tutor request failed.');
      } else {
        setTutorReply(json.explanation || '');
      }
    } catch (err) {
      setTutorError(err instanceof Error ? err.message : 'Network error calling AI Tutor.');
    } finally {
      setTutorLoading(false);
    }
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const toggleAccordion = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // =========================================================================
  // SCREEN 1: QUESTION BANK SELECTION SCREEN
  // =========================================================================
  if (screen === 'select') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              EECC &amp; ABIM Cardiovascular Disease · Best-of-Five Specialist Question Bank
            </p>
            <h1 className="mt-1 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
              {initialStatusFilter === 'bookmarked'
                ? 'Bookmarked Cardiology Questions'
                : 'Cardiology Question Bank'}
            </h1>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
              Configure a Tutor or timed Examination session across 22 ESC &amp; ACC/AHA curriculum
              categories. Only specialist-approved published questions appear for learners.
            </p>
          </div>
          <div className="flex items-center gap-5 font-mono text-xs">
            <div>
              <div className="text-slate-500 dark:text-slate-400">Published Loaded</div>
              <div className="text-lg font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
                {indexItems.length}{' '}
                <span className="text-xs font-normal text-slate-400">
                  / {CARDIOLOGY_HEADLINE_TARGET_QUESTIONS.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
            <div>
              <div className="text-slate-500 dark:text-slate-400">Matching Filter</div>
              <div className="text-lg font-semibold tabular-nums text-[#9F1239] dark:text-rose-400">
                {filteredIndex.length}
              </div>
            </div>
          </div>
        </section>

        {/* Phase 7A Server-Backed General Question Bank Preview (Admin-Only Draft Runner / Non-Admin Fail-Closed Notice) */}
        <GeneralQuestionBankPreviewPanel />

        {/* Resume Interrupted Exam Banner */}
        {activeExamSession && !activeExamSession.completed && (
          <section className="flex flex-col gap-3 rounded-xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9F1239] dark:text-rose-400" />
              <div>
                <h2 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  Interrupted Examination Found: {activeExamSession.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {Object.keys(activeExamSession.answers || {}).length} /{' '}
                  {activeExamSession.questionSnapshots.length} answered · Elapsed{' '}
                  {formatTimer(
                    Math.max(
                      0,
                      activeExamSession.totalDurationSec -
                        (activeExamSession.remainingSeconds ?? activeExamSession.totalDurationSec)
                    )
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void resumeSavedExam()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 dark:hover:bg-rose-600"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Resume Exam</span>
              </button>
              <button
                type="button"
                onClick={() => saveActiveExamSession(null)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                Discard
              </button>
            </div>
          </section>
        )}

        {indexError && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200">
            {indexError}
          </div>
        )}

        {/* Session Configuration Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Mode, Filters, Length */}
          <div className="space-y-5 lg:col-span-5">
            {/* Tutor vs Exam Mode */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                1. Study Mode
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSessionMode('tutor')}
                  className={`rounded-lg border p-3.5 text-left transition-colors ${
                    sessionMode === 'tutor'
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                      : 'border-slate-200 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                    Tutor Mode
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    Immediate explanation, ESC vs ACC/AHA comparison, flashcards &amp; AI Tutor.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setSessionMode('exam')}
                  className={`rounded-lg border p-3.5 text-left transition-colors ${
                    sessionMode === 'exam'
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                      : 'border-slate-200 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <div className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
                    Examination Mode
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    Timed simulation, frozen question versions, post-exam breakdown &amp; review.
                  </p>
                </button>
              </div>
            </section>

            {/* Filter Dimensions */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <div className="flex items-center justify-between">
                <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  2. Clinical &amp; Guideline Filters
                </h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#9F1239] dark:text-slate-400 dark:hover:text-rose-400"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-3 space-y-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Difficulty</span>
                  <select
                    value={difficultyFilter}
                    onChange={(e) =>
                      setDifficultyFilter(
                        e.target.value as CardiologyQuestionDifficulty | 'ALL'
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="ALL">All Difficulties (15% / 50% / 35%)</option>
                    {CARDIOLOGY_DIFFICULTIES.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">
                    Guideline Framework
                  </span>
                  <select
                    value={frameworkFilter}
                    onChange={(e) =>
                      setFrameworkFilter(
                        e.target.value as CardiologyGuidelineFramework | 'ALL'
                      )
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="ALL">All Frameworks (ESC &amp; ACC/AHA)</option>
                    <option value="ESC">ESC-Focused Questions</option>
                    <option value="ACC/AHA">ACC/AHA-Focused Questions</option>
                    <option value="Comparative (ESC vs ACC/AHA)">
                      ESC vs ACC/AHA Comparative Questions
                    </option>
                    <option value="International / General">International / General</option>
                  </select>
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-medium text-slate-600 dark:text-slate-400">
                    Question Status
                  </span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as StudyStatusFilter)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All Published Questions</option>
                    <option value="unanswered">Unanswered Only</option>
                    <option value="incorrect">Previously Incorrect</option>
                    <option value="correct">Previously Correct</option>
                    <option value="bookmarked">Bookmarked Questions</option>
                    <option value="flagged">Flagged for Review</option>
                  </select>
                </label>

                <div className="flex flex-col gap-2 pt-1 text-xs">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={trialsOnly}
                      onChange={(e) => setTrialsOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0B1F3A]"
                    />
                    <span>Clinical trial–linked questions only</span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2 text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={mediaOnly}
                      onChange={(e) => setMediaOnly(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#0B1F3A]"
                    />
                    <span>Image / waveform–based questions only</span>
                  </label>
                </div>
              </div>
            </section>

            {/* Session Size */}
            <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                3. Session Length
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {SESSION_SIZE_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setUseCustomSize(false);
                      setSessionSize(n);
                    }}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                      !useCustomSize && sessionSize === n
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-600 dark:bg-rose-700'
                        : 'border-slate-200 bg-white text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setUseCustomSize(true)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    useCustomSize
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-600 dark:bg-rose-700'
                      : 'border-slate-200 bg-white text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  Custom
                </button>
              </div>
              {useCustomSize && (
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <label htmlFor="custom-q-size" className="text-slate-600 dark:text-slate-400">
                    Questions (1–100):
                  </label>
                  <input
                    id="custom-q-size"
                    type="number"
                    min={1}
                    max={100}
                    value={customSizeInput}
                    onChange={(e) => setCustomSizeInput(e.target.value)}
                    className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              )}

              <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={loadingIndex || hydratingSession || filteredIndex.length === 0}
                  onClick={() => void startSession()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132E54] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-rose-700 dark:hover:bg-rose-600"
                >
                  {hydratingSession ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span>
                    Start {sessionMode === 'tutor' ? 'Tutor' : 'Examination'} Session (
                    {Math.min(effectiveSessionSize, filteredIndex.length)} Qs)
                  </span>
                </button>
                {hasMore && (
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => void handleLoadMore()}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {loadingMore ? 'Loading next page...' : 'Load More Published Questions'}
                  </button>
                )}
              </div>
            </section>
          </div>

          {/* Right: Multi-Topic Selector across all 22 Categories */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  Curriculum Categories ({CARDIOLOGY_TOPICS.length})
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Leave empty to include all 22 categories, or select specific domains.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedCategories([...CARDIOLOGY_TOPICS])}
                  className="font-medium text-[#0B1F3A] hover:underline dark:text-slate-300"
                >
                  Select All
                </button>
                <span className="text-slate-300 dark:text-slate-700">·</span>
                <button
                  type="button"
                  onClick={() => setSelectedCategories([])}
                  className="font-medium text-slate-500 hover:underline dark:text-slate-400"
                >
                  Clear ({selectedCategories.length})
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CARDIOLOGY_CURRICULUM_DOMAINS.map((domain) => {
                const checked = selectedCategories.includes(domain.topic);
                const availableCount = indexItems.filter(
                  (i) => i.category === domain.topic
                ).length;
                return (
                  <label
                    key={domain.id}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-colors ${
                      checked
                        ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                        : 'border-slate-200 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCategory(domain.topic)}
                        className="h-3.5 w-3.5 shrink-0 rounded border-slate-300 text-[#0B1F3A]"
                      />
                      <span className="truncate font-medium text-[#0B1F3A] dark:text-slate-200">
                        {domain.topic}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                      {availableCount}/{domain.targetQuestions}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Honest Empty State if 0 Published Questions */}
            {!loadingIndex && indexItems.length === 0 && (
              <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
                <BookOpen className="mx-auto h-7 w-7 text-[#0B1F3A] dark:text-slate-300" />
                <h3 className="mt-2.5 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  No Specialist-Published Cardiology Questions Live Yet
                </h3>
                <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Every question in <code className="font-mono">cardio_questions</code> must pass
                  verified guideline citation checks and 5-stage specialist approval before
                  appearing to learners. Unpublished drafts remain strictly isolated in the Admin
                  Specialist Review Queue.
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveModule('guidelines')}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-200"
                  >
                    Explore Verified Guidelines &amp; Comparisons
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModule('trials')}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-200"
                  >
                    Browse Landmark Trials
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setActiveModule('admin')}
                      className="rounded-lg bg-[#0B1F3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700"
                    >
                      Open Admin Generator &amp; Review Queue
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SCREEN 3: EXAMINATION SUMMARY SCREEN
  // =========================================================================
  if (screen === 'summary' && lastCompletedSummary) {
    const { record, weakTopics } = lastCompletedSummary;
    const attemptedCount = Object.values(record.topicStats || {}).reduce(
      (sum, stat) => sum + stat.attempted,
      0
    );
    const incorrectCount = Math.max(0, attemptedCount - record.score);
    const unansweredCount = Math.max(0, record.totalQuestions - attemptedCount);
    const attemptedAccuracyPct =
      attemptedCount > 0 ? Math.round((record.score / attemptedCount) * 100) : null;
    return (
      <div className="space-y-6">
        <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              Practice Session Complete · Version-Frozen Snapshot Saved
            </p>
            <h1 className="mt-1 font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#0B1F3A] dark:text-white">
              {record.title}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {incorrectCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setReviewIncorrectOnly(true);
                  setCurrentIndex(0);
                  setScreen('session');
                }}
                className="rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-rose-800"
              >
                Review Incorrect ({incorrectCount})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setReviewIncorrectOnly(false);
                setCurrentIndex(0);
                setScreen('session');
              }}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-100"
            >
              Review All Questions
            </button>
            <button
              type="button"
              onClick={() => setScreen('select')}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              New Session
            </button>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="text-xs text-slate-500 dark:text-slate-400">Attempted Accuracy</div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0B1F3A] dark:text-white">
              {attemptedAccuracyPct !== null ? `${attemptedAccuracyPct}%` : '—'}
            </div>
            <div className="mt-1 text-[11px] font-mono text-slate-500">
              {record.score} / {attemptedCount} attempted
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="text-xs text-slate-500 dark:text-slate-400">Whole-Block Result</div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#9F1239] dark:text-rose-400">
              {record.percentage}%
            </div>
            <div className="mt-1 text-[11px] font-mono text-slate-500">
              {record.score} / {record.totalQuestions} whole block
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900 dark:bg-emerald-950/20">
            <div className="text-xs text-emerald-700 dark:text-emerald-300">Correct</div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
              {record.score}
            </div>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5 dark:border-rose-900 dark:bg-rose-950/20">
            <div className="text-xs text-rose-700 dark:text-rose-300">Incorrect</div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-rose-700 dark:text-rose-400">
              {incorrectCount}
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5 dark:border-amber-900 dark:bg-amber-950/20">
            <div className="text-xs text-amber-800 dark:text-amber-300">Unanswered</div>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-amber-800 dark:text-amber-400">
              {unansweredCount}
            </div>
            <div className="mt-1 text-[11px] text-amber-700 dark:text-amber-400">
              Excluded from weaknesses ({weakTopics.length} weak)
            </div>
          </div>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
            Performance by Cardiology Category
          </h2>
          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {Object.entries(record.topicStats || {}).map(([topic, stat]) => {
              const pct = stat.attempted > 0 ? Math.round((stat.correct / stat.attempted) * 100) : 0;
              return (
                <div
                  key={topic}
                  className="flex items-center justify-between gap-4 py-2.5 text-xs"
                >
                  <span className="font-medium text-[#0B1F3A] dark:text-slate-100">{topic}</span>
                  <div className="flex items-center gap-4 font-mono tabular-nums">
                    <span className="text-slate-500 dark:text-slate-400">
                      {stat.correct}/{stat.attempted}
                    </span>
                    <span
                      className={`font-semibold ${
                        pct >= 75
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#9F1239] dark:text-rose-400'
                      }`}
                    >
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // SCREEN 2: ACTIVE QUESTION ANSWERING + EXPLANATION WORKSPACE
  // =========================================================================
  if (!currentQuestion) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0D1B30]">
        <p className="text-sm text-slate-600 dark:text-slate-300">No questions in active session.</p>
        <button
          type="button"
          onClick={() => setScreen('select')}
          className="mt-4 rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white"
        >
          Back to Question Bank Selection
        </button>
      </div>
    );
  }

  const chosenOption = selectedOptionMap[currentQuestion.id];
  const isAnsweredAndRevealed = Boolean(submittedMap[currentQuestion.id]);
  const isCorrectChoice = isAnsweredAndRevealed && chosenOption === currentQuestion.correctIndex;
  const progressPct = Math.round(((currentIndex + 1) / displayedQuestions.length) * 100);
  const linkedComparison = currentQuestion.guidelineComparisonId
    ? CARDIOLOGY_COMPARISON_BY_ID[currentQuestion.guidelineComparisonId]
    : undefined;
  const linkedTrials = (currentQuestion.trialReferenceIds || [])
    .map((tid) => CARDIOLOGY_TRIAL_BY_ID[tid])
    .filter(Boolean);
  const validatedMedia = (currentQuestion.mediaItems || []).filter(
    (m) => m.specialistValidationStatus === 'Validated'
  );

  return (
    <div className="space-y-6">
      {/* Top Session Progress Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setScreen('select')}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Exit</span>
            </button>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#0B1F3A] dark:text-white">
              Question {currentIndex + 1} of {displayedQuestions.length}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              · {sessionMode === 'tutor' ? 'Tutor Mode' : 'Examination Mode'}
              {reviewIncorrectOnly ? ' (Incorrect Review)' : ''}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {showTimer && (
              <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-[#0B1F3A] dark:text-slate-200">
                <Clock className="h-3.5 w-3.5 text-[#9F1239] dark:text-rose-400" />
                <span>
                  {sessionMode === 'exam' && remainingSec !== null
                    ? `Left ${formatTimer(remainingSec)}`
                    : formatTimer(elapsedSec)}
                </span>
              </div>
            )}
            {sessionMode === 'tutor' && (
              <button
                type="button"
                onClick={() => setShowTimer((t) => !t)}
                className="text-[11px] font-medium text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400"
              >
                {showTimer ? 'Hide Timer' : 'Show Timer'}
              </button>
            )}
            {sessionMode === 'exam' && !lastCompletedSummary && (
              <button
                type="button"
                onClick={() => void finishExamination()}
                className="rounded-lg bg-[#9F1239] px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-800"
              >
                Finish &amp; Grade Exam
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-[#0B1F3A] transition-all dark:bg-rose-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </section>

      {/* Main Clinical Vignette Card (NEVER exposes diagnosis-revealing title prior to answer!) */}
      <article className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
              {currentQuestion.category}
            </span>
            <span>·</span>
            <span>{currentQuestion.difficulty}</span>
            <span>·</span>
            <span>{currentQuestion.guidelineFramework}</span>
            <span>·</span>
            <span className="font-mono text-[11px]">{currentQuestion.questionType}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                void toggleQuestionBookmark(currentQuestion.id, currentQuestion.category)
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                currentAttempt?.bookmarked
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-500 dark:bg-rose-700'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>{currentAttempt?.bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                void toggleQuestionFlag(currentQuestion.id, currentQuestion.category)
              }
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                currentAttempt?.flagged
                  ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-500/70 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{currentAttempt?.flagged ? 'Flagged' : 'Flag'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReportMessage(null);
                setReportOpen(true);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Report</span>
            </button>
          </div>
        </div>

        {/* Vignette Body */}
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#0B1F3A] dark:text-slate-100">
          {currentQuestion.patientDemographics && (
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {currentQuestion.patientDemographics}
            </p>
          )}
          <p className="whitespace-pre-line">{currentQuestion.clinicalVignette}</p>

          {(currentQuestion.medicalHistory || currentQuestion.clinicalExamination) && (
            <div className="grid grid-cols-1 gap-4 rounded-lg border border-slate-100 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/50 md:grid-cols-2">
              {currentQuestion.medicalHistory && (
                <div>
                  <div className="font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Relevant Medical History
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    {currentQuestion.medicalHistory}
                  </p>
                </div>
              )}
              {currentQuestion.clinicalExamination && (
                <div>
                  <div className="font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Clinical Examination
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    {currentQuestion.clinicalExamination}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Expandable SI + Conventional Investigations Table */}
          {currentQuestion.investigations.length > 0 && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowInvestigations((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200"
              >
                <span>
                  Investigations ({currentQuestion.investigations.length} · SI &amp; Conventional
                  Units)
                </span>
                {showInvestigations ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {showInvestigations && (
                <div className="overflow-x-auto border-t border-slate-100 dark:border-slate-800">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500 dark:bg-slate-900/70 dark:text-slate-400">
                      <tr>
                        <th className="px-4 py-2">Parameter</th>
                        <th className="px-4 py-2">SI Value</th>
                        <th className="px-4 py-2">Conventional</th>
                        <th className="px-4 py-2">Reference</th>
                        <th className="px-4 py-2">Flag</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {currentQuestion.investigations.map((inv, idx) => (
                        <tr key={`${inv.parameter}_${idx}`}>
                          <td className="px-4 py-2 font-medium text-[#0B1F3A] dark:text-slate-100">
                            {inv.parameter}
                          </td>
                          <td className="px-4 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-200">
                            {inv.siValue}
                          </td>
                          <td className="px-4 py-2 font-mono tabular-nums text-slate-600 dark:text-slate-400">
                            {inv.conventionalValue || '—'}
                          </td>
                          <td className="px-4 py-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {inv.referenceRange || '—'}
                          </td>
                          <td className="px-4 py-2 font-mono text-[11px] font-semibold">
                            {inv.flag === 'Critical' || inv.flag === 'High' ? (
                              <span className="text-[#9F1239] dark:text-rose-400">{inv.flag}</span>
                            ) : inv.flag === 'Low' ? (
                              <span className="text-amber-700 dark:text-amber-400">{inv.flag}</span>
                            ) : (
                              <span className="text-slate-400">{inv.flag || 'Normal'}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Media-Ready Viewer (renders ONLY specialist-validated media with provenance) */}
          {validatedMedia.length > 0 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {validatedMedia.map((media) => (
                <figure
                  key={media.mediaId}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
                >
                  {media.sourceUrl && (
                    <img
                      src={media.sourceUrl}
                      alt={
                        isAnsweredAndRevealed || !media.hideAnnotationsUntilAnswered
                          ? media.caption || media.mediaType
                          : `Cardiology ${media.mediaType}`
                      }
                      className="max-h-72 w-full object-contain bg-black"
                    />
                  )}
                  <figcaption className="p-3 text-[11px] text-slate-600 dark:text-slate-400">
                    <div className="font-semibold text-[#0B1F3A] dark:text-slate-200">
                      {media.mediaType}
                    </div>
                    {isAnsweredAndRevealed && media.caption && (
                      <p className="mt-1">{media.caption}</p>
                    )}
                    <p className="mt-1 text-[10px] text-slate-500">
                      Source: {media.originalSource} · Licence: {media.licence}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        {/* 5 Selectable Options */}
        <div className="mt-6 space-y-2.5" role="radiogroup" aria-label="Answer options">
          {currentQuestion.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = chosenOption === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;

            let borderStyle =
              'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/40 dark:hover:border-slate-700';
            if (isAnsweredAndRevealed) {
              if (isCorrectOpt) {
                borderStyle =
                  'border-emerald-600 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/30';
              } else if (isSelected) {
                borderStyle =
                  'border-[#9F1239] bg-rose-50/70 dark:border-rose-500 dark:bg-rose-950/30';
              }
            } else if (isSelected) {
              borderStyle =
                'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900';
            }

            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleSelectOption(currentQuestion.id, idx)}
                className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${borderStyle}`}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-300 font-mono text-xs font-semibold text-[#0B1F3A] dark:border-slate-700 dark:text-slate-200">
                  {letter}
                </span>
                <span className="flex-1 leading-relaxed text-[#0B1F3A] dark:text-slate-100">
                  {opt}
                </span>
                {isAnsweredAndRevealed && isCorrectOpt && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                )}
                {isAnsweredAndRevealed && isSelected && !isCorrectOpt && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9F1239] dark:text-rose-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Navigation & Submit Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => setShowNotesPanel((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              <StickyNote className="h-3.5 w-3.5" />
              <span>Notes</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            {sessionMode === 'tutor' && !isAnsweredAndRevealed && (
              <button
                type="button"
                disabled={typeof chosenOption !== 'number'}
                onClick={() => void handleSubmitCurrentTutor()}
                className="rounded-lg bg-[#0B1F3A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700 dark:hover:bg-rose-600"
              >
                Submit Answer
              </button>
            )}
            <button
              type="button"
              disabled={currentIndex >= displayedQuestions.length - 1}
              onClick={() =>
                setCurrentIndex((i) => Math.min(displayedQuestions.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <span>Next</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Personal Notes Panel */}
        {showNotesPanel && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
                Personal Study Note
              </span>
              <button
                type="button"
                onClick={() =>
                  void savePersonalNote(currentQuestion.id, currentQuestion.category, noteDraft)
                }
                className="font-semibold text-[#9F1239] hover:underline dark:text-rose-400"
              >
                Save Note
              </button>
            </div>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Record your clinical takeaway, diagnostic criteria, or personal mnemonic..."
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        )}
      </article>

      {/* ===================================================================== */}
      {/* COLLAPSIBLE EXPLANATION WORKSPACE (All 11 Section 9 Elements)         */}
      {/* ===================================================================== */}
      {isAnsweredAndRevealed && (
        <section className="space-y-4">
          {/* Result Banner + Tutor Mode Flashcard & AI Tutor Controls */}
          <div
            className={`flex flex-col gap-3 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
              isCorrectChoice
                ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30'
                : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {isCorrectChoice ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-[#9F1239] dark:text-rose-400" />
                )}
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                  {isCorrectChoice ? 'Correct Answer' : 'Incorrect Answer'} — Best Option:{' '}
                  {String.fromCharCode(65 + currentQuestion.correctIndex)}
                </h2>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {currentQuestion.title} · {currentQuestion.subcategory} · Verified{' '}
                {currentQuestion.dateOfEvidenceVerification} · v{currentQuestion.version}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {sessionMode === 'tutor' && (
                <button
                  type="button"
                  onClick={async () => {
                    await createFlashcardFromQuestion({
                      sourceQuestionId: currentQuestion.id,
                      topic: currentQuestion.category,
                      subtopic: currentQuestion.subcategory,
                      front: `${currentQuestion.category}: ${currentQuestion.clinicalVignette.slice(
                        0,
                        280
                      )}`,
                      answer: `${currentQuestion.options[currentQuestion.correctIndex]} — ${currentQuestion.examinationPearl}`,
                      guidelineAnchor: currentQuestion.guidelineReferences[0]?.title,
                    });
                    setFlashcardSavedId(currentQuestion.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>
                    {flashcardSavedId === currentQuestion.id
                      ? 'Flashcard Saved'
                      : 'Create Flashcard'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setTutorOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 dark:hover:bg-rose-600"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Ask AI Tutor</span>
              </button>
            </div>
          </div>

          {/* AI Tutor Drawer */}
          {tutorOpen && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
                <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                  Cardiology AI Tutor Bedside Discussion
                </h3>
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={tutorPrompt}
                  onChange={(e) => setTutorPrompt(e.target.value)}
                  placeholder="Optional follow-up question (e.g. Why is Option B contraindicated here?)..."
                  className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  disabled={tutorLoading}
                  onClick={() => void handleAskAiTutor()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700"
                >
                  {tutorLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                  <span>Explain</span>
                </button>
              </div>
              {tutorError && (
                <p className="mt-2 text-xs text-[#9F1239] dark:text-rose-400">{tutorError}</p>
              )}
              {tutorReply && (
                <div className="mt-3 whitespace-pre-line rounded-lg border border-slate-100 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200">
                  {tutorReply}
                </div>
              )}
            </div>
          )}

          {/* Collapsible 1: Detailed Clinical Reasoning */}
          <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
            <button
              type="button"
              onClick={() => toggleAccordion('reasoning')}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-semibold text-[#0B1F3A] dark:text-white"
            >
              <span>Detailed Clinical Reasoning</span>
              {openSections.reasoning ? (
                <ChevronUp className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </button>
            {openSections.reasoning && (
              <div className="border-t border-slate-100 px-5 py-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {currentQuestion.correctAnswerExplanation}
              </div>
            )}
          </div>

          {/* Collapsible 2: All 5 Option Explanations */}
          <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
            <button
              type="button"
              onClick={() => toggleAccordion('options')}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left text-sm font-semibold text-[#0B1F3A] dark:text-white"
            >
              <span>Explanation of All Five Answer Options (A–E)</span>
              {openSections.options ? (
                <ChevronUp className="h-4 w-4 text-slate-400" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-400" />
              )}
            </button>
            {openSections.options && (
              <div className="divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800 dark:border-slate-800">
                {currentQuestion.options.map((opt, idx) => {
                  const key = String(idx) as '0' | '1' | '2' | '3' | '4';
                  const letter = String.fromCharCode(65 + idx);
                  const isCorrectOpt = idx === currentQuestion.correctIndex;
                  return (
                    <div key={letter} className="px-5 py-3.5 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-[#0B1F3A] dark:text-slate-100">
                        <span className="font-mono">{letter}.</span>
                        <span>{opt}</span>
                        {isCorrectOpt && (
                          <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                            (Best Answer)
                          </span>
                        )}
                      </div>
                      <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-400">
                        {currentQuestion.incorrectOptionExplanations?.[key] ||
                          (isCorrectOpt ? currentQuestion.correctAnswerExplanation : '—')}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Collapsible 3: Pathophysiology & Clinical Management */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h3 className="font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Pathophysiological Mechanism
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentQuestion.pathophysiology}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h3 className="font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Clinical Management Implications
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentQuestion.clinicalManagementImplications}
              </p>
            </div>
          </div>

          {/* Exam Pearl & Common Trap */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h3 className="font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                Examination Pearl
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentQuestion.examinationPearl}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h3 className="font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wide text-[#9F1239] dark:text-rose-400">
                Common Examination Trap
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentQuestion.commonExaminationTrap}
              </p>
            </div>
          </div>

          {/* Side-by-Side ESC vs ACC/AHA Comparison */}
          {linkedComparison && <GuidelineComparisonCard comparison={linkedComparison} />}

          {/* Linked Landmark Clinical Trials */}
          {linkedTrials.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Supporting Landmark Clinical Trials
              </h3>
              <div className="mt-3 space-y-3">
                {linkedTrials.map((trial) => (
                  <div
                    key={trial.id}
                    className="rounded-lg border border-slate-100 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#0B1F3A] dark:text-white">
                        {trial.name} ({trial.publicationYear} · {trial.journal})
                      </span>
                      <a
                        href={trial.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#9F1239] hover:underline dark:text-rose-400"
                      >
                        <span>DOI: {trial.doi}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                      {trial.mainResults}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Clinical Implications: {trial.clinicalImplications}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Verified Guideline Reference Links */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Verified Guideline References
              </h3>
            </div>
            <ul className="mt-3 divide-y divide-slate-100 text-xs dark:divide-slate-800">
              {currentQuestion.guidelineReferences.map((ref) => (
                <li
                  key={ref.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                >
                  <div>
                    <div className="font-medium text-[#0B1F3A] dark:text-slate-100">
                      {ref.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {ref.organization} ({ref.year}) · {ref.documentType}
                      {ref.doi ? ` · DOI: ${ref.doi}` : ''}
                    </div>
                  </div>
                  {ref.url && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9F1239] hover:underline dark:text-rose-400"
                    >
                      <span>Source</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Report Question Issue Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Report Clinical / Guideline Issue
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                className="text-xs text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400"
              >
                Close
              </button>
            </div>
            <form onSubmit={(e) => void handleReportSubmit(e)} className="mt-4 space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Issue Type</span>
                <select
                  value={reportReason}
                  onChange={(e) =>
                    setReportReason(e.target.value as CardiologyQuestionReport['reason'])
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="Clinical inaccuracy">Clinical inaccuracy</option>
                  <option value="Outdated guideline">Outdated guideline</option>
                  <option value="Ambiguous options">Ambiguous options</option>
                  <option value="Units / calculation error">Units / calculation error</option>
                  <option value="Typographical / formatting">Typographical / formatting</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Details for Specialist Reviewer
                </span>
                <textarea
                  rows={4}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="Describe the issue and cite the relevant ESC/ACC-AHA guideline if applicable..."
                  className="w-full rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
              {reportMessage && (
                <p className="text-xs text-[#9F1239] dark:text-rose-400">{reportMessage}</p>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReportOpen(false)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={reportSubmitting}
                  className="rounded-lg bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700"
                >
                  {reportSubmitting ? 'Submitting...' : 'Submit Report'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
