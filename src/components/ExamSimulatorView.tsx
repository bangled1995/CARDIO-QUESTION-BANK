import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Flag,
  GraduationCap,
  History,
  Info,
  Layers,
  Loader2,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { CURRICULUM_DOMAINS } from '../data/curriculumBlueprint';
import { DetailedExplanationPanel } from './QuestionBankView';
import {
  ESENEPH_TOPICS,
  isQuestionExamEligible,
  type ExamSession,
  type Question,
} from '../types/nephrology';
import { mapQuestionsToCurriculum } from '../utils/curriculumEngine';
import {
  computeExamGrade,
  computeMockExamAnalytics,
  CONFIGURABLE_DIFFICULTY_OPTIONS,
  evaluateStandardCountOptions,
  EXAM_PRESET_CONFIG,
  filterAdvancedExamPool,
  formatHMS,
  freezeExamQuestions,
  getElapsedSeconds,
  getExamStorageKey,
  getPreviouslyIncorrectQuestionIds,
  getRecommendedMinutesForCount,
  getRemainingSeconds,
  isFiveMinuteWarning,
  isQuestionStructurallyValidForExam,
  loadCompletedExamSnapshot,
  mapCountToFirestoreExamMode,
  saveCompletedExamSnapshot,
  selectConfiguredExamQuestions,
  stripRepeatQuestionId,
  type ActiveExamSnapshot,
  type ExamDeliveryMode,
  type ExamDifficultyFilter,
  type LockedQuestionSnapshot,
  type QuestionPoolHistoryFilter,
  type StandardQuestionCount,
} from '../utils/examEngine';

type ReviewFilter = 'all' | 'incorrect' | 'unanswered' | 'flagged' | 'bookmarked';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function ExamSimulatorView() {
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
    analyticsQuestionPool,
    fetchQuestionsByIds,
    attempts,
    examSessions,
    saveExamSession,
    recordExamAttempts,
    toggleBookmark,
    createFlashcardFromQuestion,
    createFlashcardsFromQuestions,
    launchQBankWithFilter,
    setActiveModule,
    firestoreSyncError,
  } = useStudy();

  // Phase state
  const [phase, setPhase] = useState<'setup' | 'active' | 'results'>('setup');

  // Phase 1 Configuration state
  const [deliveryMode, setDeliveryMode] = useState<ExamDeliveryMode>('timed');
  const [immediateExplanation, setImmediateExplanation] = useState<boolean>(true);
  const [countMode, setCountMode] = useState<'standard' | 'max'>('standard');
  const [selectedStandardCount, setSelectedStandardCount] = useState<StandardQuestionCount>(10);
  const [customMinutes, setCustomMinutes] = useState<number>(18);
  const [durationManuallyEdited, setDurationManuallyEdited] = useState<boolean>(false);
  const [domainFilterMode, setDomainFilterMode] = useState<'all' | 'selected'>('all');
  const [selectedDomainIds, setSelectedDomainIds] = useState<string[]>([]);
  const [topicScope, setTopicScope] = useState<string>('ALL');
  const [difficultyScope, setDifficultyScope] = useState<ExamDifficultyFilter>('ALL');
  const [historyFilter, setHistoryFilter] = useState<QuestionPoolHistoryFilter>('all');
  const [allowRepeats, setAllowRepeats] = useState<boolean>(false);

  // Active exam state
  const [sessionToken, setSessionToken] = useState<string>('');
  const [activeTitle, setActiveTitle] = useState<string>('ESENeph Mock Examination');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [lockedSnapshots, setLockedSnapshots] = useState<Record<string, LockedQuestionSnapshot>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [questionTimeSec, setQuestionTimeSec] = useState<Record<string, number>>({});
  const [startedAtMs, setStartedAtMs] = useState(0);
  const [endTimeMs, setEndTimeMs] = useState(0);
  const [totalExamSec, setTotalExamSec] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);
  const [elapsedPracticeSec, setElapsedPracticeSec] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmDiscardResume, setConfirmDiscardResume] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startingExam, setStartingExam] = useState(false);
  const [autoSubmittedNotice, setAutoSubmittedNotice] = useState(false);
  const [setupError, setSetupError] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Results & Review state
  const [completedSession, setCompletedSession] = useState<ExamSession | null>(null);
  const [completedDeliveryMode, setCompletedDeliveryMode] = useState<ExamDeliveryMode>('timed');
  const [completedFlagged, setCompletedFlagged] = useState<Record<string, boolean>>({});
  const [completedQuestionTimeSec, setCompletedQuestionTimeSec] = useState<Record<string, number>>({});
  const [missingQuestionCount, setMissingQuestionCount] = useState<number>(0);
  const [reviewQuestionId, setReviewQuestionId] = useState<string | null>(null);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [flashcardBanner, setFlashcardBanner] = useState<string | null>(null);
  const [savedReviewCardId, setSavedReviewCardId] = useState<string | null>(null);

  // Resume state
  const [pendingResume, setPendingResume] = useState<ActiveExamSnapshot | null>(null);
  const [resumeTick, setResumeTick] = useState(0);

  // Refs for per-question dwell time & duplicate submission guards
  const isSubmittingRef = useRef(false);
  const submittedTokensRef = useRef<Set<string>>(new Set());
  const itemEnteredAtMsRef = useRef<number>(Date.now());
  const activeQuestionIdRef = useRef<string | null>(null);
  const questionTimeSecRef = useRef<Record<string, number>>({});

  useEffect(() => {
    questionTimeSecRef.current = questionTimeSec;
  }, [questionTimeSec]);

  const storageKey = useMemo(() => getExamStorageKey(user?.uid), [user?.uid]);

  // Metadata-level verified exam bank (uses lightweight analyticsQuestionPool; full 5-option structural checks run when hydrated)
  const verifiedExamBank = useMemo(
    () =>
      analyticsQuestionPool.filter((q) => {
        if (!isQuestionExamEligible(q)) return false;
        if (typeof q.stem === 'string' && q.stem.trim().length > 0) {
          return isQuestionStructurallyValidForExam(q);
        }
        return true;
      }),
    [analyticsQuestionPool]
  );

  const unverifiedExcludedCount = Math.max(
    0,
    analyticsQuestionPool.length - verifiedExamBank.length
  );

  const curriculumMappings = useMemo(
    () => mapQuestionsToCurriculum(verifiedExamBank, CURRICULUM_DOMAINS),
    [verifiedExamBank]
  );

  const domainEligibleCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const dom of CURRICULUM_DOMAINS) counts[dom.id] = 0;
    for (const q of verifiedExamBank) {
      const m = curriculumMappings[q.id];
      if (m?.domainId && counts[m.domainId] !== undefined) {
        counts[m.domainId] += 1;
      }
    }
    return counts;
  }, [curriculumMappings, verifiedExamBank]);

  const availablePool = useMemo(
    () =>
      filterAdvancedExamPool({
        questions: analyticsQuestionPool,
        selectedDomainIds: domainFilterMode === 'selected' ? selectedDomainIds : [],
        topicScope,
        difficultyScope,
        historyFilter,
        attempts,
        examSessions,
        allowMetadataStubs: true,
      }),
    [
      analyticsQuestionPool,
      attempts,
      difficultyScope,
      domainFilterMode,
      examSessions,
      historyFilter,
      selectedDomainIds,
      topicScope,
    ]
  );

  // Lazily hydrate question IDs from recent exam sessions that lack local locked snapshots
  // so mockAnalytics & incorrectPoolCount stay accurate across devices without fetching the whole bank.
  const hydratedSessionIdsRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (phase !== 'setup' || examSessions.length === 0) return;
    const cachedSet = new Set(questions.map((q) => q.id));
    const missingIds: string[] = [];
    for (const sess of examSessions.slice(0, 12)) {
      if (hydratedSessionIdsRef.current.has(sess.id)) continue;
      const localSnap = loadCompletedExamSnapshot(user?.uid, sess.id);
      if (localSnap?.lockedQuestions && Object.keys(localSnap.lockedQuestions).length > 0) {
        hydratedSessionIdsRef.current.add(sess.id);
        continue;
      }
      hydratedSessionIdsRef.current.add(sess.id);
      for (const rawQId of sess.questionIds || []) {
        const canonicalId = stripRepeatQuestionId(rawQId);
        if (!cachedSet.has(canonicalId)) {
          missingIds.push(canonicalId);
        }
      }
    }
    if (missingIds.length > 0) {
      void fetchQuestionsByIds(missingIds);
    }
  }, [examSessions, fetchQuestionsByIds, phase, questions, user?.uid]);

  const countOptions = useMemo(
    () => evaluateStandardCountOptions(availablePool.length),
    [availablePool.length]
  );

  const effectiveTargetCount = useMemo(() => {
    if (availablePool.length === 0) return 0;
    if (countMode === 'max') return availablePool.length;
    if (selectedStandardCount <= availablePool.length || allowRepeats) {
      return selectedStandardCount;
    }
    return selectedStandardCount;
  }, [allowRepeats, availablePool.length, countMode, selectedStandardCount]);

  const isSelectedCountSupported = useMemo(() => {
    if (availablePool.length === 0) return false;
    if (countMode === 'max') return availablePool.length > 0;
    return availablePool.length >= selectedStandardCount || allowRepeats;
  }, [allowRepeats, availablePool.length, countMode, selectedStandardCount]);

  // Keep custom duration synced with target question count unless user manually edited minutes
  useEffect(() => {
    if (!durationManuallyEdited && effectiveTargetCount > 0) {
      setCustomMinutes(getRecommendedMinutesForCount(effectiveTargetCount));
    }
  }, [durationManuallyEdited, effectiveTargetCount]);

  // Auto-switch standard count if current standard count is unsupported and smaller standard counts exist
  useEffect(() => {
    if (countMode === 'standard' && !allowRepeats && availablePool.length > 0) {
      if (selectedStandardCount > availablePool.length) {
        const highestSupported = [...countOptions]
          .reverse()
          .find((opt) => opt.supportedWithoutRepeat);
        if (highestSupported) {
          setSelectedStandardCount(highestSupported.count);
        } else {
          setCountMode('max');
        }
      }
    }
  }, [allowRepeats, availablePool.length, countMode, countOptions, selectedStandardCount]);

  const mockAnalytics = useMemo(
    () => computeMockExamAnalytics(examSessions, analyticsQuestionPool, user?.uid),
    [analyticsQuestionPool, examSessions, user?.uid]
  );

  const incorrectPoolCount = useMemo(() => {
    const qMap = new Map(questions.map((q) => [q.id, q]));
    return getPreviouslyIncorrectQuestionIds(attempts, examSessions, qMap).size;
  }, [attempts, examSessions, questions]);

  const clearSavedSnapshot = useCallback(() => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore storage errors
    }
    setPendingResume(null);
    setConfirmDiscardResume(false);
  }, [storageKey]);

  const persistSnapshot = useCallback(
    (snap: ActiveExamSnapshot) => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(snap));
      } catch {
        // ignore storage quota errors
      }
    },
    [storageKey]
  );

  // Flush dwell time for currently viewed question
  const flushCurrentQuestionDwell = useCallback((): Record<string, number> => {
    const activeQId = activeQuestionIdRef.current;
    const now = Date.now();
    const deltaSec = Math.max(0, Math.min(600, Math.round((now - itemEnteredAtMsRef.current) / 1000)));
    itemEnteredAtMsRef.current = now;
    if (!activeQId || deltaSec <= 0) {
      return questionTimeSecRef.current;
    }
    const next = {
      ...questionTimeSecRef.current,
      [activeQId]: (questionTimeSecRef.current[activeQId] || 0) + deltaSec,
    };
    questionTimeSecRef.current = next;
    setQuestionTimeSec(next);
    return next;
  }, []);

  // Track question navigation changes to accumulate per-question dwell time
  useEffect(() => {
    if (phase !== 'active' || examQuestions.length === 0) {
      activeQuestionIdRef.current = null;
      return;
    }
    const nextQId = examQuestions[currentIdx]?.id ?? null;
    if (activeQuestionIdRef.current && activeQuestionIdRef.current !== nextQId) {
      const prevId = activeQuestionIdRef.current;
      const now = Date.now();
      const deltaSec = Math.max(
        0,
        Math.min(600, Math.round((now - itemEnteredAtMsRef.current) / 1000))
      );
      if (deltaSec > 0) {
        setQuestionTimeSec((prev) => {
          const updated = { ...prev, [prevId]: (prev[prevId] || 0) + deltaSec };
          questionTimeSecRef.current = updated;
          return updated;
        });
      }
    }
    activeQuestionIdRef.current = nextQId;
    itemEnteredAtMsRef.current = Date.now();
  }, [currentIdx, examQuestions, phase]);

  const commitExamSubmission = useCallback(
    async (params: {
      token: string;
      title: string;
      examMode: ExamDeliveryMode;
      firestoreMode: ExamSession['mode'];
      items: Question[];
      locks: Record<string, LockedQuestionSnapshot>;
      ans: Record<string, number>;
      flg: Record<string, boolean>;
      qTimes: Record<string, number>;
      startedMs: number;
      elapsedSec: number;
      autoSubmitted: boolean;
    }) => {
      if (!params.token || itemsEmpty(params.items)) return;
      if (isSubmittingRef.current || submittedTokensRef.current.has(params.token)) {
        return;
      }

      isSubmittingRef.current = true;
      submittedTokensRef.current.add(params.token);
      setIsSubmitting(true);

      try {
        const grade = computeExamGrade(
          params.items,
          params.ans,
          params.flg,
          params.elapsedSec,
          params.locks
        );
        const fallbackPerQuestionSec = Math.max(
          1,
          Math.round(grade.durationSec / Math.max(1, params.items.length))
        );

        const answeredEntries = params.items
          .filter((q) => {
            const v = params.ans[q.id];
            return v !== undefined && v >= 0 && v <= 4;
          })
          .map((q) => {
            const lockedQ = params.locks[q.id]?.question ?? q;
            const measuredSec = params.qTimes[q.id];
            return {
              question: lockedQ,
              selectedIndex: params.ans[q.id],
              timeSpentSec:
                measuredSec && measuredSec > 0 ? measuredSec : fallbackPerQuestionSec,
            };
          });

        if (answeredEntries.length > 0) {
          await recordExamAttempts(answeredEntries);
        }

        const saved = await saveExamSession({
          title: params.title,
          mode: params.firestoreMode,
          score: grade.correct,
          totalQuestions: grade.total,
          percentage: grade.percentage,
          durationSec: grade.durationSec,
          weakTopics: grade.weakTopics,
          answers: params.ans,
          questionIds: params.items.map((q) => q.id),
          flaggedIds: grade.flaggedIds,
          topicStats: grade.topicStats,
          difficultyStats: grade.difficultyStats,
        });

        // Save frozen question & answer-key snapshot keyed by session.id so later question edits never alter completed exam scores
        saveCompletedExamSnapshot(user?.uid, {
          sessionId: saved.id,
          userId: user?.uid || 'guest',
          deliveryMode: params.examMode,
          lockedQuestions: params.locks,
          questionTimeSec: params.qTimes,
          startedAtMs: params.startedMs,
          completedAtMs: Date.now(),
          immutableScore: grade.correct,
          immutableTotal: grade.total,
          immutablePercentage: grade.percentage,
        });

        clearSavedSnapshot();
        setConfirmSubmit(false);
        setAutoSubmittedNotice(params.autoSubmitted);
        setExamQuestions(params.items.map((q) => params.locks[q.id]?.question ?? q));
        setLockedSnapshots(params.locks);
        setCompletedDeliveryMode(params.examMode);
        setCompletedFlagged(params.flg);
        setCompletedQuestionTimeSec(params.qTimes);
        setMissingQuestionCount(0);
        setCompletedSession(saved);
        setReviewFilter('all');
        setReviewQuestionId(params.items[0]?.id ?? null);
        setPhase('results');
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    },
    [clearSavedSnapshot, recordExamAttempts, saveExamSession, user?.uid]
  );

  // Reconstruct active questions from frozen snapshot first, falling back to live cache / override map for legacy snapshots
  const reconstructQuestionsFromSnapshot = useCallback(
    (
      snap: ActiveExamSnapshot,
      overrideMap?: Map<string, Question>
    ): { items: Question[]; locks: Record<string, LockedQuestionSnapshot> } => {
      const qMap = new Map<string, Question>();
      for (const q of questions) qMap.set(q.id, q);
      if (overrideMap) {
        for (const [id, q] of overrideMap.entries()) qMap.set(id, q);
      }
      const items: Question[] = [];
      const locks: Record<string, LockedQuestionSnapshot> = { ...(snap.lockedQuestions || {}) };

      for (const qId of snap.questionIds || []) {
        const lockedEntry = locks[qId];
        if (lockedEntry?.question) {
          items.push(lockedEntry.question);
          continue;
        }
        const canonicalId = stripRepeatQuestionId(qId);
        const liveQ = qMap.get(canonicalId);
        if (liveQ && isQuestionStructurallyValidForExam(liveQ)) {
          const instanceQ = qId === canonicalId ? liveQ : { ...liveQ, id: qId };
          items.push(instanceQ);
        }
      }

      const completeLocks =
        Object.keys(locks).length === items.length
          ? locks
          : { ...freezeExamQuestions(items, snap.startedAtMs || Date.now()), ...locks };

      return { items, locks: completeLocks };
    },
    [questions]
  );

  // Detect interrupted active exam snapshot on mount or account change
  useEffect(() => {
    if (phase !== 'setup') return;
    if (analyticsQuestionPool.length === 0) return;

    let cancelled = false;

    const inspectSnapshot = async () => {
      try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) {
          setPendingResume(null);
          return;
        }
        const parsed = JSON.parse(raw) as ActiveExamSnapshot;
        if (
          !parsed ||
          typeof parsed.sessionToken !== 'string' ||
          !parsed.sessionToken ||
          !Array.isArray(parsed.questionIds) ||
          parsed.questionIds.length === 0 ||
          typeof parsed.startedAtMs !== 'number' ||
          parsed.startedAtMs <= 0
        ) {
          localStorage.removeItem(storageKey);
          setPendingResume(null);
          return;
        }

        if (submittedTokensRef.current.has(parsed.sessionToken)) {
          localStorage.removeItem(storageKey);
          setPendingResume(null);
          return;
        }

        const missingLegacyIds: string[] = [];
        const cachedSet = new Set(questions.map((q) => q.id));
        for (const qId of parsed.questionIds) {
          if (parsed.lockedQuestions?.[qId]?.question) continue;
          const cId = stripRepeatQuestionId(qId);
          if (!cachedSet.has(cId)) missingLegacyIds.push(cId);
        }

        let overrideMap: Map<string, Question> | undefined;
        if (missingLegacyIds.length > 0) {
          const hydrated = await fetchQuestionsByIds(missingLegacyIds);
          if (cancelled) return;
          overrideMap = new Map(hydrated.map((q) => [q.id, q]));
        }

        const { items: restoredItems, locks } = reconstructQuestionsFromSnapshot(parsed, overrideMap);
        if (restoredItems.length === 0) {
          localStorage.removeItem(storageKey);
          setPendingResume(null);
          return;
        }

        const snapMode: ExamDeliveryMode = parsed.deliveryMode || 'timed';
        if (snapMode === 'timed') {
          const rem = getRemainingSeconds(parsed.endTimeMs, Date.now());
          if (rem <= 0) {
            const fsMode = parsed.preset
              ? parsed.preset
              : mapCountToFirestoreExamMode(restoredItems.length, 'timed');
            const title =
              parsed.sessionTitle ||
              (parsed.preset && EXAM_PRESET_CONFIG[parsed.preset]
                ? EXAM_PRESET_CONFIG[parsed.preset].title
                : `${restoredItems.length}-Question Timed Mock`);

            void commitExamSubmission({
              token: parsed.sessionToken,
              title,
              examMode: 'timed',
              firestoreMode: fsMode,
              items: restoredItems,
              locks,
              ans: parsed.answers || {},
              flg: parsed.flagged || {},
              qTimes: parsed.questionTimeSec || {},
              startedMs: parsed.startedAtMs,
              elapsedSec: Math.max(1, parsed.totalExamSec || getElapsedSeconds(parsed.startedAtMs)),
              autoSubmitted: true,
            });
            return;
          }
        }

        setPendingResume(parsed);
      } catch {
        setPendingResume(null);
      }
    };

    void inspectSnapshot();
    return () => {
      cancelled = true;
    };
  }, [
    analyticsQuestionPool.length,
    commitExamSubmission,
    fetchQuestionsByIds,
    phase,
    questions,
    reconstructQuestionsFromSnapshot,
    storageKey,
  ]);

  // Live tick for Resume banner while on setup
  useEffect(() => {
    if (phase !== 'setup' || !pendingResume) return;
    const id = window.setInterval(() => {
      setResumeTick((t) => t + 1);
      const snapMode: ExamDeliveryMode = pendingResume.deliveryMode || 'timed';
      if (snapMode === 'timed' && getRemainingSeconds(pendingResume.endTimeMs, Date.now()) <= 0) {
        const { items: restoredItems, locks } = reconstructQuestionsFromSnapshot(pendingResume);
        if (restoredItems.length > 0) {
          const fsMode = pendingResume.preset
            ? pendingResume.preset
            : mapCountToFirestoreExamMode(restoredItems.length, 'timed');
          const title =
            pendingResume.sessionTitle || `${restoredItems.length}-Question Timed Mock`;
          void commitExamSubmission({
            token: pendingResume.sessionToken,
            title,
            examMode: 'timed',
            firestoreMode: fsMode,
            items: restoredItems,
            locks,
            ans: pendingResume.answers || {},
            flg: pendingResume.flagged || {},
            qTimes: pendingResume.questionTimeSec || {},
            startedMs: pendingResume.startedAtMs,
            elapsedSec: Math.max(1, pendingResume.totalExamSec || 60),
            autoSubmitted: true,
          });
        }
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [commitExamSubmission, pendingResume, phase, reconstructQuestionsFromSnapshot]);

  // Autosave active exam snapshot whenever answers, flags, checked items, or currentIdx change
  useEffect(() => {
    if (phase !== 'active' || !sessionToken || examQuestions.length === 0) return;
    persistSnapshot({
      sessionToken,
      userId: user?.uid || 'guest',
      deliveryMode,
      immediateExplanation,
      sessionTitle: activeTitle,
      selectedDomainIds: domainFilterMode === 'selected' ? selectedDomainIds : [],
      topicScope,
      difficultyScope,
      historyFilter,
      allowRepeats,
      questionIds: examQuestions.map((q) => q.id),
      lockedQuestions: lockedSnapshots,
      answers,
      flagged,
      checkedIds,
      questionTimeSec: questionTimeSecRef.current,
      currentIdx,
      startedAtMs,
      endTimeMs,
      totalExamSec,
      status: 'in_progress',
    });
  }, [
    activeTitle,
    allowRepeats,
    answers,
    checkedIds,
    currentIdx,
    deliveryMode,
    difficultyScope,
    domainFilterMode,
    endTimeMs,
    examQuestions,
    flagged,
    historyFilter,
    immediateExplanation,
    lockedSnapshots,
    persistSnapshot,
    phase,
    selectedDomainIds,
    sessionToken,
    startedAtMs,
    topicScope,
    totalExamSec,
    user?.uid,
  ]);

  const launchExamSessionWithQuestions = (params: {
    selectedQuestions: Question[];
    mode: ExamDeliveryMode;
    durationMinutes: number;
    title: string;
    enableImmediateExplanation: boolean;
  }) => {
    const now = Date.now();
    const boundedMinutes = Math.max(5, Math.min(300, Math.round(params.durationMinutes || 18)));
    const sec = params.mode === 'timed' ? boundedMinutes * 60 : 0;
    const deadline = params.mode === 'timed' ? now + sec * 1000 : 0;
    const token = `session_${now}_${Math.random().toString(36).slice(2, 8)}`;
    const frozen = freezeExamQuestions(params.selectedQuestions, now);
    const frozenQuestionsList = params.selectedQuestions.map((q) => frozen[q.id]?.question ?? q);

    clearSavedSnapshot();
    setSetupError(null);
    setDeliveryMode(params.mode);
    setImmediateExplanation(params.enableImmediateExplanation);
    setActiveTitle(params.title);
    setSessionToken(token);
    setExamQuestions(frozenQuestionsList);
    setLockedSnapshots(frozen);
    setAnswers({});
    setFlagged({});
    setCheckedIds({});
    setQuestionTimeSec({});
    questionTimeSecRef.current = {};
    setCurrentIdx(0);
    setStartedAtMs(now);
    setEndTimeMs(deadline);
    setTotalExamSec(sec);
    setRemainingSec(sec);
    setElapsedPracticeSec(0);
    setConfirmSubmit(false);
    setAutoSubmittedNotice(false);
    setCompletedSession(null);
    setCompletedFlagged({});
    setCompletedQuestionTimeSec({});
    setReviewQuestionId(null);
    itemEnteredAtMsRef.current = now;
    activeQuestionIdRef.current = frozenQuestionsList[0]?.id ?? null;
    setPhase('active');
  };

  const hydrateSelectedSlots = async (selectedMeta: Question[]): Promise<Question[]> => {
    const canonicalIds = Array.from(
      new Set(selectedMeta.map((q) => stripRepeatQuestionId(q.id)))
    );
    const fetched = await fetchQuestionsByIds(canonicalIds);
    const byId = new Map<string, Question>();
    for (const q of questions) byId.set(q.id, q);
    for (const q of fetched) byId.set(q.id, q);

    const hydrated: Question[] = [];
    for (const slot of selectedMeta) {
      const canonicalId = stripRepeatQuestionId(slot.id);
      const fullQ = byId.get(canonicalId);
      if (!fullQ) continue;
      const instanceQ = slot.id === canonicalId ? fullQ : { ...fullQ, id: slot.id };
      if (isQuestionStructurallyValidForExam(instanceQ)) {
        hydrated.push(instanceQ);
      }
    }
    return hydrated;
  };

  const startConfiguredExam = async () => {
    if (startingExam) return;
    setSetupError(null);
    if (!isSelectedCountSupported || effectiveTargetCount <= 0 || availablePool.length === 0) {
      setSetupError(
        'Insufficient Verified & Approved questions match your current filters. Choose Maximum Available or broaden your filters.'
      );
      return;
    }

    setStartingExam(true);
    try {
      const { questions: selectedMeta, containsRepeats } = selectConfiguredExamQuestions(
        availablePool,
        effectiveTargetCount,
        { allowRepeats }
      );

      const selected = await hydrateSelectedSlots(selectedMeta);
      if (selected.length === 0) {
        throw new Error('Unable to load selected exam questions on demand. Please try again.');
      }

      const scopeParts: string[] = [];
      if (domainFilterMode === 'selected' && selectedDomainIds.length > 0) {
        if (selectedDomainIds.length === 1) {
          const dom = CURRICULUM_DOMAINS.find((d) => d.id === selectedDomainIds[0]);
          if (dom) scopeParts.push(dom.title);
        } else {
          scopeParts.push(`${selectedDomainIds.length} Domains`);
        }
      } else if (topicScope !== 'ALL') {
        scopeParts.push(topicScope);
      }
      if (difficultyScope !== 'ALL') scopeParts.push(difficultyScope);
      if (historyFilter === 'unattempted') scopeParts.push('Unattempted');
      if (historyFilter === 'incorrect') scopeParts.push('Previously Incorrect');
      if (containsRepeats) scopeParts.push('Repeat Drill');

      const baseLabel =
        deliveryMode === 'practice'
          ? `${selected.length}-Question Practice Exam`
          : `${selected.length}-Question Timed Mock`;
      const fullTitle =
        scopeParts.length > 0 ? `${baseLabel} (${scopeParts.join(' · ')})` : baseLabel;

      launchExamSessionWithQuestions({
        selectedQuestions: selected,
        mode: deliveryMode,
        durationMinutes: customMinutes,
        title: fullTitle.slice(0, 120),
        enableImmediateExplanation: deliveryMode === 'practice' ? immediateExplanation : false,
      });
    } catch (err) {
      setSetupError(err instanceof Error ? err.message : 'Unable to start examination.');
    } finally {
      setStartingExam(false);
    }
  };

  const startTargetedRevisionSitting = async (
    targetQuestionIds: string[],
    label: string,
    mode: ExamDeliveryMode = 'practice'
  ) => {
    if (startingExam) return;
    setStartingExam(true);
    try {
      const canonicalTargetIds = Array.from(
        new Set(targetQuestionIds.map((id) => stripRepeatQuestionId(id)))
      );
      const hydrated = await fetchQuestionsByIds(canonicalTargetIds);
      const pool = hydrated.filter((q) => isQuestionStructurallyValidForExam(q));
      if (pool.length === 0) return;

      const { questions: selected } = selectConfiguredExamQuestions(pool, pool.length, {
        allowRepeats: false,
      });
      launchExamSessionWithQuestions({
        selectedQuestions: selected,
        mode,
        durationMinutes: getRecommendedMinutesForCount(selected.length),
        title: `${selected.length}-Q ${label}`.slice(0, 120),
        enableImmediateExplanation: mode === 'practice',
      });
    } finally {
      setStartingExam(false);
    }
  };

  const startWeakDomainPractice = async (domainId: string, domainTitle: string) => {
    if (startingExam) return;
    const domainPool = filterAdvancedExamPool({
      questions: analyticsQuestionPool,
      selectedDomainIds: [domainId],
      topicScope: 'ALL',
      difficultyScope: 'ALL',
      historyFilter: 'all',
      attempts,
      examSessions,
      allowMetadataStubs: true,
    });
    if (domainPool.length === 0) return;
    setStartingExam(true);
    try {
      const count = Math.min(10, domainPool.length);
      const { questions: selectedMeta } = selectConfiguredExamQuestions(domainPool, count, {
        allowRepeats: false,
      });
      const selected = await hydrateSelectedSlots(selectedMeta);
      if (selected.length === 0) return;
      launchExamSessionWithQuestions({
        selectedQuestions: selected,
        mode: 'practice',
        durationMinutes: getRecommendedMinutesForCount(selected.length),
        title: `${selected.length}-Q Targeted Practice (${domainTitle})`.slice(0, 120),
        enableImmediateExplanation: true,
      });
    } finally {
      setStartingExam(false);
    }
  };

  const resumeInterruptedExam = async () => {
    if (!pendingResume || startingExam) return;
    setStartingExam(true);
    try {
      const missingIds: string[] = [];
      const cachedSet = new Set(questions.map((q) => q.id));
      for (const qId of pendingResume.questionIds || []) {
        if (pendingResume.lockedQuestions?.[qId]?.question) continue;
        const cId = stripRepeatQuestionId(qId);
        if (!cachedSet.has(cId)) missingIds.push(cId);
      }

      let overrideMap: Map<string, Question> | undefined;
      if (missingIds.length > 0) {
        const hydrated = await fetchQuestionsByIds(missingIds);
        overrideMap = new Map(hydrated.map((q) => [q.id, q]));
      }

      const { items: restoredItems, locks } = reconstructQuestionsFromSnapshot(
        pendingResume,
        overrideMap
      );

      if (restoredItems.length === 0) {
        clearSavedSnapshot();
        return;
      }

      const snapMode: ExamDeliveryMode = pendingResume.deliveryMode || 'timed';
      const title =
        pendingResume.sessionTitle ||
        (pendingResume.preset && EXAM_PRESET_CONFIG[pendingResume.preset]
          ? EXAM_PRESET_CONFIG[pendingResume.preset].title
          : `${restoredItems.length}-Question ${snapMode === 'practice' ? 'Practice' : 'Timed'} Exam`);

      if (snapMode === 'timed') {
        const rem = getRemainingSeconds(pendingResume.endTimeMs, Date.now());
        if (rem <= 0) {
          const fsMode = pendingResume.preset
            ? pendingResume.preset
            : mapCountToFirestoreExamMode(restoredItems.length, 'timed');
          void commitExamSubmission({
            token: pendingResume.sessionToken,
            title,
            examMode: 'timed',
            firestoreMode: fsMode,
            items: restoredItems,
            locks,
            ans: pendingResume.answers || {},
            flg: pendingResume.flagged || {},
            qTimes: pendingResume.questionTimeSec || {},
            startedMs: pendingResume.startedAtMs,
            elapsedSec: Math.max(1, pendingResume.totalExamSec || 60),
            autoSubmitted: true,
          });
          return;
        }
        setRemainingSec(rem);
      } else {
        setElapsedPracticeSec(getElapsedSeconds(pendingResume.startedAtMs, Date.now()));
      }

      setDeliveryMode(snapMode);
      setImmediateExplanation(pendingResume.immediateExplanation ?? true);
      setActiveTitle(title);
      setTopicScope(pendingResume.topicScope || 'ALL');
      setDifficultyScope((pendingResume.difficultyScope as ExamDifficultyFilter) || 'ALL');
      if (pendingResume.selectedDomainIds && pendingResume.selectedDomainIds.length > 0) {
        setDomainFilterMode('selected');
        setSelectedDomainIds(pendingResume.selectedDomainIds);
      }
      setSessionToken(pendingResume.sessionToken);
      setExamQuestions(restoredItems);
      setLockedSnapshots(locks);
      setAnswers(pendingResume.answers || {});
      setFlagged(pendingResume.flagged || {});
      setCheckedIds(pendingResume.checkedIds || {});
      const restoredTimes = pendingResume.questionTimeSec || {};
      setQuestionTimeSec(restoredTimes);
      questionTimeSecRef.current = restoredTimes;
      const safeIdx = Math.min(pendingResume.currentIdx || 0, restoredItems.length - 1);
      setCurrentIdx(safeIdx);
      setStartedAtMs(pendingResume.startedAtMs);
      setEndTimeMs(pendingResume.endTimeMs);
      setTotalExamSec(pendingResume.totalExamSec);
      setConfirmSubmit(false);
      setAutoSubmittedNotice(false);
      setCompletedSession(null);
      setReviewQuestionId(null);
      setPendingResume(null);
      itemEnteredAtMsRef.current = Date.now();
      activeQuestionIdRef.current = restoredItems[safeIdx]?.id ?? null;
      setPhase('active');
    } finally {
      setStartingExam(false);
    }
  };

  const finishExam = useCallback(
    async (autoSubmitted = false) => {
      if (phase !== 'active' || examQuestions.length === 0) return;
      const finalQTimes = flushCurrentQuestionDwell();
      const now = Date.now();
      const elapsedSec =
        deliveryMode === 'timed'
          ? Math.max(
              1,
              Math.min(totalExamSec, totalExamSec - getRemainingSeconds(endTimeMs, now))
            )
          : Math.max(1, getElapsedSeconds(startedAtMs, now));

      const fsMode = mapCountToFirestoreExamMode(examQuestions.length, deliveryMode);

      await commitExamSubmission({
        token: sessionToken,
        title: activeTitle,
        examMode: deliveryMode,
        firestoreMode: fsMode,
        items: examQuestions,
        locks: lockedSnapshots,
        ans: answers,
        flg: flagged,
        qTimes: finalQTimes,
        startedMs: startedAtMs,
        elapsedSec,
        autoSubmitted,
      });
    },
    [
      activeTitle,
      answers,
      commitExamSubmission,
      deliveryMode,
      endTimeMs,
      examQuestions,
      flagged,
      flushCurrentQuestionDwell,
      lockedSnapshots,
      phase,
      sessionToken,
      startedAtMs,
      totalExamSec,
    ]
  );

  // Wall-clock timer interval during active exam (Timed countdown OR Practice stopwatch)
  useEffect(() => {
    if (phase !== 'active') return;
    const syncClock = () => {
      const now = Date.now();
      if (deliveryMode === 'timed' && endTimeMs > 0) {
        setRemainingSec(getRemainingSeconds(endTimeMs, now));
      } else {
        setElapsedPracticeSec(getElapsedSeconds(startedAtMs, now));
      }
    };
    syncClock();
    const id = window.setInterval(syncClock, 500);
    return () => window.clearInterval(id);
  }, [deliveryMode, endTimeMs, phase, startedAtMs]);

  // Auto-submit when countdown hits 0 in Timed Mode
  useEffect(() => {
    if (
      phase === 'active' &&
      deliveryMode === 'timed' &&
      endTimeMs > 0 &&
      remainingSec === 0 &&
      examQuestions.length > 0 &&
      !isSubmittingRef.current &&
      !submittedTokensRef.current.has(sessionToken)
    ) {
      void finishExam(true);
    }
  }, [deliveryMode, endTimeMs, examQuestions.length, finishExam, phase, remainingSec, sessionToken]);

  const openPastSessionReport = async (session: ExamSession) => {
    const savedLock = loadCompletedExamSnapshot(user?.uid, session.id);
    const qMap = new Map(questions.map((q) => [q.id, q]));

    const missingIds: string[] = [];
    for (const rawId of session.questionIds || []) {
      if (savedLock?.lockedQuestions?.[rawId]?.question) continue;
      const canonicalId = stripRepeatQuestionId(rawId);
      if (!qMap.has(canonicalId)) {
        missingIds.push(canonicalId);
      }
    }

    if (missingIds.length > 0) {
      const hydrated = await fetchQuestionsByIds(missingIds);
      for (const q of hydrated) qMap.set(q.id, q);
    }

    const reconstructed: Question[] = [];
    const locks: Record<string, LockedQuestionSnapshot> = {};
    let missingCount = 0;

    for (const rawId of session.questionIds || []) {
      const snapEntry = savedLock?.lockedQuestions?.[rawId];
      if (snapEntry?.question) {
        reconstructed.push(snapEntry.question);
        locks[rawId] = snapEntry;
        continue;
      }
      const canonicalId = stripRepeatQuestionId(rawId);
      const liveQ = qMap.get(canonicalId);
      if (liveQ) {
        const instanceQ = rawId === canonicalId ? liveQ : { ...liveQ, id: rawId };
        reconstructed.push(instanceQ);
      } else {
        missingCount += 1;
      }
    }

    if (reconstructed.length === 0) return;

    const mergedLocks = {
      ...freezeExamQuestions(reconstructed, session.createdAtMs),
      ...locks,
    };

    const flg: Record<string, boolean> = {};
    for (const fid of session.flaggedIds || []) flg[fid] = true;

    setExamQuestions(reconstructed);
    setLockedSnapshots(mergedLocks);
    setCompletedDeliveryMode(
      savedLock?.deliveryMode ||
        (session.title.toLowerCase().includes('practice') ? 'practice' : 'timed')
    );
    setCompletedSession(session);
    setCompletedFlagged(flg);
    setCompletedQuestionTimeSec(savedLock?.questionTimeSec || {});
    setMissingQuestionCount(missingCount);
    setAutoSubmittedNotice(false);
    setReviewFilter('all');
    setReviewQuestionId(reconstructed[0]?.id ?? null);
    setPhase('results');
  };

  // =========================================================================
  // PHASE 1: EXAMINATION SETUP & PERFORMANCE ANALYTICS
  // =========================================================================
  if (phase === 'setup') {
    const resumeMode: ExamDeliveryMode = pendingResume?.deliveryMode || 'timed';
    const resumeRem =
      pendingResume && resumeMode === 'timed' && resumeTick >= 0
        ? getRemainingSeconds(pendingResume.endTimeMs, Date.now())
        : 0;
    const resumeElapsed =
      pendingResume && resumeMode === 'practice' && resumeTick >= 0
        ? getElapsedSeconds(pendingResume.startedAtMs, Date.now())
        : 0;
    const canShowResume =
      Boolean(pendingResume) && (resumeMode === 'practice' || resumeRem > 0);
    const resumeAnsweredCount = pendingResume
      ? Object.keys(pendingResume.answers || {}).length
      : 0;
    const resumeFlaggedCount = pendingResume
      ? Object.values(pendingResume.flagged || {}).filter(Boolean).length
      : 0;

    const toggleDomainSelection = (domainId: string) => {
      setSelectedDomainIds((prev) =>
        prev.includes(domainId) ? prev.filter((id) => id !== domainId) : [...prev, domainId]
      );
    };

    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-700">
              Module 3 · Advanced ESENeph Mock Examination System
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
              ESENeph Mock Examination Simulator
            </h1>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
              Configure timed ESENeph-style examinations or untimed practice sittings across approved curriculum domains. Questions and answer keys are validated and locked at examination start.
            </p>
          </div>
          {!user?.emailVerified ? (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Sign In to Sync Exam History
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200 shrink-0 self-start sm:self-auto">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
              Cloud Sync Active ({user.email})
            </span>
          )}
        </div>

        {/* Cloud Firestore Auth / Loading / Quota Error State */}
        {qbankSourceMode === 'firestore' && (!user || !user.emailVerified) && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-amber-950">
              Sign in with a verified Google account to load the Cloud Firestore ESENeph exam question pool.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] shrink-0 self-start sm:self-auto"
            >
              Sign In with Google
            </button>
          </div>
        )}

        {qbankSourceMode === 'firestore' && questionBankError && (
          <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2 text-xs text-rose-900">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
              <span>
                {questionBankErrorKind === 'quota_exceeded'
                  ? `Firebase Spark read quota reached: ${questionBankError}`
                  : questionBankError}
              </span>
            </div>
            <button
              type="button"
              onClick={() => void retryQuestionBankLoad()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 shrink-0 self-start sm:self-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry Load
            </button>
          </div>
        )}

        {qbankSourceMode === 'firestore' && questionBankLoading && questionIndex.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-2.5 text-xs text-slate-600">
            <Loader2 className="w-4 h-4 animate-spin text-teal-700 shrink-0" />
            <span>Hydrating approved examination index from Cloud Firestore...</span>
          </div>
        )}

        {/* Resume Unfinished Examination Banner */}
        {canShowResume && pendingResume && (
          <div className="bg-[#0B1F3A] text-white rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-teal-700/40">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Clock className="w-4 h-4 text-teal-300 shrink-0" />
                <p className="text-sm font-semibold">
                  Unfinished {resumeMode === 'practice' ? 'Practice' : 'Timed'} Examination Saved
                </p>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/10 text-teal-200">
                  Frozen Answer Key Intact
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {pendingResume.sessionTitle ||
                  `${pendingResume.questionIds.length}-Question Examination`}{' '}
                · Answered{' '}
                <span className="font-mono font-semibold text-white">
                  {resumeAnsweredCount}/{pendingResume.questionIds.length}
                </span>
                {resumeFlaggedCount > 0 ? ` · Flagged ${resumeFlaggedCount}` : ''} ·{' '}
                {resumeMode === 'timed' ? (
                  <>
                    Time remaining:{' '}
                    <span className="font-mono font-semibold text-teal-300">
                      {formatHMS(resumeRem)}
                    </span>
                  </>
                ) : (
                  <>
                    Elapsed study time:{' '}
                    <span className="font-mono font-semibold text-teal-300">
                      {formatHMS(resumeElapsed)}
                    </span>
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {confirmDiscardResume ? (
                <>
                  <button
                    type="button"
                    onClick={() => setConfirmDiscardResume(false)}
                    className="px-3 py-2 text-xs font-medium text-slate-200 border border-white/25 rounded-lg hover:bg-white/10"
                  >
                    Keep Saved
                  </button>
                  <button
                    type="button"
                    onClick={clearSavedSnapshot}
                    className="px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded-lg"
                  >
                    Confirm Discard
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDiscardResume(true)}
                  className="px-3.5 py-2 text-xs font-medium text-slate-200 border border-white/25 rounded-lg hover:bg-white/10 transition-colors"
                >
                  Discard Saved Exam
                </button>
              )}
              <button
                type="button"
                disabled={startingExam}
                onClick={() => void resumeInterruptedExam()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-teal-300 hover:bg-teal-200 disabled:opacity-50 rounded-lg transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                {startingExam ? 'Resuming Examination...' : 'Resume Examination'}
              </button>
            </div>
          </div>
        )}

        {/* Main Configuration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 8 Cols: Configuration Controls */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Examination Mode */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-teal-700" />
                  1. Examination Mode
                </h2>
                <span className="text-xs font-mono text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md">
                  {availablePool.length} eligible approved questions
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('timed')}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1.5 ${
                    deliveryMode === 'timed'
                      ? 'border-[#0B1F3A] bg-slate-50 ring-1 ring-[#0B1F3A]'
                      : 'border-slate-200 bg-white hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-teal-700" />
                      Timed Exam Mode
                    </span>
                    {deliveryMode === 'timed' && (
                      <span className="text-[11px] font-mono font-semibold text-white bg-[#0B1F3A] px-2 py-0.5 rounded">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Timestamp-locked countdown that persists across refreshes. Answers and explanations remain strictly hidden until examination submission.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMode('practice')}
                  className={`p-4 rounded-xl border text-left transition-colors space-y-1.5 ${
                    deliveryMode === 'practice'
                      ? 'border-[#0B1F3A] bg-slate-50 ring-1 ring-[#0B1F3A]'
                      : 'border-slate-200 bg-white hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-teal-700" />
                      Untimed Practice Mode
                    </span>
                    {deliveryMode === 'practice' && (
                      <span className="text-[11px] font-mono font-semibold text-white bg-[#0B1F3A] px-2 py-0.5 rounded">
                        Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Untimed clinical reasoning with bookmarking, free review of answered items, and optional immediate explanation checking.
                  </p>
                </button>
              </div>

              {deliveryMode === 'practice' && (
                <label className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={immediateExplanation}
                    onChange={(e) => setImmediateExplanation(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                  />
                  <span>
                    <strong className="text-[#0B1F3A]">
                      Enable immediate explanation checking
                    </strong>{' '}
                    — allows revealing the locked answer key, distractor breakdowns, and KDIGO/European/American citations immediately after answering each item.
                  </span>
                </label>
              )}
            </section>

            {/* 2. Question Count & Duration */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
              <h2 className="text-sm font-semibold text-[#0B1F3A]">
                2. Question Count &amp; Duration
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {countOptions.map((opt) => {
                  const canSelect = opt.supportedWithoutRepeat || allowRepeats;
                  const isActive =
                    countMode === 'standard' &&
                    selectedStandardCount === opt.count &&
                    canSelect;
                  return (
                    <button
                      key={opt.count}
                      type="button"
                      disabled={!canSelect}
                      onClick={() => {
                        setCountMode('standard');
                        setSelectedStandardCount(opt.count);
                        if (!durationManuallyEdited) {
                          setCustomMinutes(getRecommendedMinutesForCount(opt.count));
                        }
                      }}
                      className={`p-3.5 rounded-xl border text-left transition-colors ${
                        !canSelect
                          ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                          : isActive
                          ? 'border-[#0B1F3A] bg-slate-50 ring-1 ring-[#0B1F3A] text-[#0B1F3A]'
                          : 'border-slate-200 bg-white hover:bg-slate-50 text-[#0B1F3A]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-base font-bold font-mono tabular-nums">
                          {opt.count} Qs
                        </span>
                        {!canSelect && <Lock className="w-3.5 h-3.5 text-slate-400" />}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 font-mono">
                        {deliveryMode === 'timed'
                          ? `~${getRecommendedMinutesForCount(opt.count)} min`
                          : 'Untimed'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Insufficient Pool Notice + Maximum Available Option */}
              {availablePool.length > 0 && availablePool.length < 100 && (
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-950">
                  <div className="space-y-0.5">
                    <p className="font-semibold">
                      {availablePool.length} Verified &amp; Approved unique questions match your current filters
                    </p>
                    <p className="text-amber-900/90 leading-relaxed">
                      Counts above {availablePool.length} are disabled to prevent duplicate questions unless Repeat Drill Mode is explicitly enabled below.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCountMode('max');
                      if (!durationManuallyEdited) {
                        setCustomMinutes(getRecommendedMinutesForCount(availablePool.length));
                      }
                    }}
                    className={`px-3.5 py-2 rounded-lg font-semibold whitespace-nowrap shrink-0 border transition-colors ${
                      countMode === 'max'
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-[#0B1F3A] border-amber-300 hover:bg-amber-100/60'
                    }`}
                  >
                    Use Maximum Available ({availablePool.length} Qs)
                  </button>
                </div>
              )}

              {/* Custom Duration & Repeat Drill Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="custom-exam-minutes"
                      className="text-xs font-semibold text-[#0B1F3A]"
                    >
                      Custom Exam Duration (minutes)
                    </label>
                    {deliveryMode === 'timed' && durationManuallyEdited && (
                      <button
                        type="button"
                        onClick={() => {
                          setDurationManuallyEdited(false);
                          setCustomMinutes(getRecommendedMinutesForCount(effectiveTargetCount || 10));
                        }}
                        className="text-[11px] font-medium text-teal-700 hover:underline"
                      >
                        Reset ESENeph Pace (1.8m/Q)
                      </button>
                    )}
                  </div>
                  {deliveryMode === 'timed' ? (
                    <div className="flex items-center gap-2">
                      <input
                        id="custom-exam-minutes"
                        type="number"
                        min={5}
                        max={300}
                        value={customMinutes}
                        onChange={(e) => {
                          const val = Math.max(5, Math.min(300, Number(e.target.value) || 5));
                          setDurationManuallyEdited(true);
                          setCustomMinutes(val);
                        }}
                        className="w-28 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-mono tabular-nums"
                      />
                      <span className="text-xs text-slate-500 font-mono">
                        {effectiveTargetCount > 0
                          ? `${((customMinutes * 60) / effectiveTargetCount / 60).toFixed(1)} min / question`
                          : 'minutes'}
                      </span>
                    </div>
                  ) : (
                    <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600 font-mono">
                      Untimed Practice (elapsed study time recorded)
                    </div>
                  )}
                </div>

                <div className="flex items-center">
                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowRepeats}
                      onChange={(e) => setAllowRepeats(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                    />
                    <span>
                      <strong className="text-[#0B1F3A]">Explicit Repeat Drill Mode:</strong> Allow cycling existing approved questions if the pool is smaller than the selected count (never invents unverified items).
                    </span>
                  </label>
                </div>
              </div>
            </section>

            {/* 3. Curriculum Domains, Difficulty & Attempt History */}
            <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#0B1F3A]">
                  3. Curriculum Scope, Difficulty &amp; Question History
                </h2>
                <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
                  <button
                    type="button"
                    onClick={() => setDomainFilterMode('all')}
                    className={`px-3 py-1 rounded-md font-medium transition-colors ${
                      domainFilterMode === 'all'
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    All Nephrology Domains
                  </button>
                  <button
                    type="button"
                    onClick={() => setDomainFilterMode('selected')}
                    className={`px-3 py-1 rounded-md font-medium transition-colors ${
                      domainFilterMode === 'selected'
                        ? 'bg-[#0B1F3A] text-white'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    Select Curriculum Domains
                  </button>
                </div>
              </div>

              {domainFilterMode === 'selected' && (
                <div className="space-y-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0B1F3A]">
                      Select ESENeph Curriculum Domains ({selectedDomainIds.length} selected)
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedDomainIds(
                            CURRICULUM_DOMAINS.filter((d) => (domainEligibleCounts[d.id] || 0) > 0).map(
                              (d) => d.id
                            )
                          )
                        }
                        className="font-medium text-teal-700 hover:underline"
                      >
                        Select Populated
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedDomainIds([])}
                        className="font-medium text-slate-600 hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                    {CURRICULUM_DOMAINS.map((dom) => {
                      const count = domainEligibleCounts[dom.id] || 0;
                      const checked = selectedDomainIds.includes(dom.id);
                      return (
                        <label
                          key={dom.id}
                          className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#0B1F3A] bg-white text-[#0B1F3A] font-medium'
                              : count === 0
                              ? 'border-slate-200 bg-slate-100/60 text-slate-400'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleDomainSelection(dom.id)}
                              className="rounded border-slate-300 text-teal-700 focus:ring-teal-600 shrink-0"
                            />
                            <span className="truncate">
                              {dom.number}. {dom.title}
                            </span>
                          </span>
                          <span className="font-mono text-[11px] shrink-0">{count}Q</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="exam-topic-scope"
                    className="block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Specific Topic Filter
                  </label>
                  <select
                    id="exam-topic-scope"
                    value={topicScope}
                    onChange={(e) => setTopicScope(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="ALL">All Topics ({verifiedExamBank.length})</option>
                    {ESENEPH_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t} ({verifiedExamBank.filter((q) => q.topic === t).length})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="exam-difficulty-scope"
                    className="block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Difficulty Level
                  </label>
                  <select
                    id="exam-difficulty-scope"
                    value={difficultyScope}
                    onChange={(e) => setDifficultyScope(e.target.value as ExamDifficultyFilter)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    {CONFIGURABLE_DIFFICULTY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="exam-history-filter"
                    className="block text-xs font-semibold text-[#0B1F3A]"
                  >
                    Question Pool Status
                  </label>
                  <select
                    id="exam-history-filter"
                    value={historyFilter}
                    onChange={(e) =>
                      setHistoryFilter(e.target.value as QuestionPoolHistoryFilter)
                    }
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="all">Mixed Questions (All Approved)</option>
                    <option value="unattempted">Unattempted Questions Only</option>
                    <option value="incorrect">
                      Previously Incorrect Only ({incorrectPoolCount})
                    </option>
                  </select>
                </div>
              </div>
            </section>
          </div>

          {/* Right 4 Cols: Launch Summary & Governance */}
          <div className="lg:col-span-4 bg-slate-50/80 border border-slate-200 rounded-xl p-6 space-y-5">
            <h2 className="text-sm font-semibold text-[#0B1F3A]">Examination Launch Summary</h2>

            <div className="space-y-2.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Delivery mode</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {deliveryMode === 'timed' ? 'Timed Exam' : 'Untimed Practice'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Eligible approved pool</span>
                <span className="font-mono font-semibold text-teal-800">
                  {availablePool.length} questions
                </span>
              </div>
              <div className="flex justify-between">
                <span>Configured sitting</span>
                <span className="font-mono font-semibold text-[#0B1F3A]">
                  {isSelectedCountSupported ? `${effectiveTargetCount} questions` : 'Unavailable'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Timing</span>
                <span className="font-mono font-semibold text-[#0B1F3A]">
                  {deliveryMode === 'timed' ? `${customMinutes} minutes` : 'Untimed stopwatch'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Answer-key locking</span>
                <span className="font-medium text-teal-800">Frozen on start</span>
              </div>
              <div className="flex justify-between">
                <span>Format</span>
                <span className="font-medium text-[#0B1F3A]">Best-of-Five (A–E)</span>
              </div>
            </div>

            <div className="p-3.5 bg-white border border-slate-200 rounded-lg text-[11px] text-slate-600 leading-relaxed space-y-2">
              <p className="font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                Governance &amp; Self-Study Notice
              </p>
              <p>
                Only <strong>Verified &amp; Approved</strong> published questions with validated 5-option answer keys are included.
                {unverifiedExcludedCount > 0
                  ? ` ${unverifiedExcludedCount} draft/unverified item${unverifiedExcludedCount === 1 ? ' is' : 's are'} excluded.`
                  : ''}
              </p>
              <p className="text-slate-500">
                Because this single-page study application loads question records client-side, timing and delivery are designed for self-study preparation rather than high-stakes proctored testing. Active sittings autosave locally per user without Firestore write spam, and completed exams sync immutably to Cloud Firestore.
              </p>
            </div>

            {(setupError || !isSelectedCountSupported) && (
              <div className="text-xs text-red-800 bg-red-50 border border-red-200 rounded-lg p-3 leading-relaxed">
                {setupError ||
                  (availablePool.length === 0
                    ? 'No Verified & Approved questions match the current domain, difficulty, and attempt history filters. Broaden your selection to start.'
                    : `Only ${availablePool.length} unique approved questions match your filters. Click "Use Maximum Available (${availablePool.length} Qs)" or broaden your filters.`)}
              </div>
            )}

            <button
              type="button"
              disabled={!isSelectedCountSupported || effectiveTargetCount <= 0 || startingExam}
              onClick={() => void startConfiguredExam()}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Play className="w-4 h-4" />
              {startingExam
                ? 'Loading Examination Questions...'
                : deliveryMode === 'timed'
                ? 'Start Timed Examination'
                : 'Start Practice Examination'}
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* PHASE 9: MOCK EXAM PERFORMANCE ANALYTICS & COMPLETED HISTORY        */}
        {/* =================================================================== */}
        {examSessions.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="space-y-0.5">
                <h2 className="text-base font-semibold text-[#0B1F3A] flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-teal-700" />
                  Mock Examination Analytics &amp; History
                </h2>
                <p className="text-xs text-slate-500">
                  Historical practice performance across completed sittings (descriptive self-study metrics only; no predictive pass probabilities).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModule('curriculum')}
                  className="px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg"
                >
                  Open Curriculum Tracker
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModule('weakness')}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg"
                >
                  Open Weakness Tracker
                </button>
              </div>
            </div>

            {/* 5 Analytics KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] text-slate-500">Completed Exams</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                  {mockAnalytics.totalExams}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] text-slate-500">Mean Practice Score</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                  {mockAnalytics.averagePercentage}%
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] text-slate-500">Score Trend (First → Latest)</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5 flex items-center gap-1">
                  {mockAnalytics.improvementDeltaPct !== null ? (
                    <>
                      <TrendingUp className="w-4 h-4 text-teal-700 shrink-0" />
                      {mockAnalytics.improvementDeltaPct >= 0
                        ? `+${mockAnalytics.improvementDeltaPct}%`
                        : `${mockAnalytics.improvementDeltaPct}%`}
                    </>
                  ) : (
                    '1 sitting'
                  )}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] text-slate-500">Avg Time / Question</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                  {mockAnalytics.avgTimePerQuestionSec}s
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-[11px] text-slate-500">Domains Covered</p>
                <p className="text-xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-0.5">
                  {mockAnalytics.domainsCoveredCount}/{mockAnalytics.totalCurriculumDomains}
                </p>
              </div>
            </div>

            {/* Chronological Score Trend & Domain Accuracy */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <div className="xl:col-span-6 space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Scores Over Time
                </h3>
                <div className="space-y-2">
                  {mockAnalytics.scoresChronological.slice(-6).map((item) => (
                    <div key={item.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs gap-2">
                        <span className="truncate font-medium text-[#0B1F3A]">
                          {item.dateLabel} · {item.title}
                        </span>
                        <span className="font-mono tabular-nums text-slate-700 shrink-0">
                          {item.score}/{item.totalQuestions} ({item.percentage}%) · {item.avgSecPerQ}s/Q
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-sm overflow-hidden">
                        <div
                          className="h-full bg-teal-700"
                          style={{ width: `${Math.max(4, item.percentage)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="xl:col-span-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Accuracy by Curriculum Domain (Lowest First)
                  </h3>
                  {mockAnalytics.repeatedMistakeQuestions.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        startTargetedRevisionSitting(
                          mockAnalytics.repeatedMistakeQuestions.map((r) => r.questionId),
                          'Repeated Exam Mistakes Practice',
                          'practice'
                        )
                      }
                      className="text-xs font-semibold text-red-700 hover:underline"
                    >
                      Drill Repeated Mistakes ({mockAnalytics.repeatedMistakeQuestions.length})
                    </button>
                  )}
                </div>
                {mockAnalytics.domainAccuracy.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Domain metrics populate automatically as mapped exam questions are completed.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {mockAnalytics.domainAccuracy.slice(0, 5).map((d) => (
                      <div
                        key={d.domainId}
                        className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#0B1F3A] truncate">{d.domainTitle}</p>
                          <p className="font-mono text-[11px] text-slate-500">
                            {d.correct}/{d.total} correct ({d.accuracy}%)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => startWeakDomainPractice(d.domainId, d.domainTitle)}
                          className="px-2.5 py-1 text-[11px] font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-md shrink-0"
                        >
                          Practice Domain
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Completed Mock Examination History Table */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-teal-700" />
                <h3 className="text-sm font-semibold text-[#0B1F3A]">
                  Completed Examination History
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-semibold">Examination</th>
                      <th className="py-2 px-3 font-semibold">Date</th>
                      <th className="py-2 px-3 font-semibold text-right">Score</th>
                      <th className="py-2 px-3 font-semibold text-right">Percentage</th>
                      <th className="py-2 px-3 font-semibold text-right">Time Used</th>
                      <th className="py-2 pl-3 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {examSessions.slice(0, 10).map((sess) => {
                      const hasLocalLock = Boolean(loadCompletedExamSnapshot(user?.uid, sess.id));
                      const canOpen =
                        hasLocalLock ||
                        (Array.isArray(sess.questionIds) &&
                          sess.questionIds.some((qid) =>
                            questionIndex.some((q) => q.id === stripRepeatQuestionId(qid))
                          ));
                      return (
                        <tr key={sess.id}>
                          <td className="py-2.5 pr-3 font-medium text-[#0B1F3A]">{sess.title}</td>
                          <td className="py-2.5 px-3 font-mono text-slate-500 whitespace-nowrap">
                            {new Date(sess.createdAtMs).toLocaleDateString()}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                            {sess.score}/{sess.totalQuestions}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#0B1F3A] whitespace-nowrap">
                            {sess.percentage}%
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 whitespace-nowrap">
                            {formatHMS(sess.durationSec)}
                          </td>
                          <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                            {canOpen ? (
                              <button
                                type="button"
                                onClick={() => void openPastSessionReport(sess)}
                                className="font-semibold text-teal-800 hover:underline"
                              >
                                Review Report
                              </button>
                            ) : (
                              <span className="text-slate-400">Archived</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // PHASE 2, 3, 4: ACTIVE EXAMINATION INTERFACE (TIMED & PRACTICE MODES)
  // =========================================================================
  if (phase === 'active') {
    const q = examQuestions[currentIdx];
    const canonicalActiveId = stripRepeatQuestionId(q.id);
    const canonicalActiveQuestion: Question =
      canonicalActiveId === q.id ? q : { ...q, id: canonicalActiveId };
    const isPractice = deliveryMode === 'practice';
    const isItemChecked = isPractice && immediateExplanation && Boolean(checkedIds[q.id]);
    const isActiveBookmarked = Boolean(attempts[canonicalActiveId]?.bookmarked);

    const answeredCount = Object.keys(answers).length;
    const unansweredCount = examQuestions.length - answeredCount;
    const flaggedCount = Object.values(flagged).filter(Boolean).length;
    const fiveMinWarning = !isPractice && isFiveMinuteWarning(remainingSec);
    const urgentOneMin = !isPractice && remainingSec > 0 && remainingSec <= 60;

    const jumpToNextUnanswered = () => {
      for (let offset = 1; offset <= examQuestions.length; offset++) {
        const idx = (currentIdx + offset) % examQuestions.length;
        if (answers[examQuestions[idx].id] === undefined) {
          setCurrentIdx(idx);
          return;
        }
      }
    };

    const jumpToNextFlagged = () => {
      for (let offset = 1; offset <= examQuestions.length; offset++) {
        const idx = (currentIdx + offset) % examQuestions.length;
        if (flagged[examQuestions[idx].id]) {
          setCurrentIdx(idx);
          return;
        }
      }
    };

    const lockedCorrectIdx = lockedSnapshots[q.id]?.lockedCorrectIndex ?? q.correctIndex;

    return (
      <div className="space-y-5">
        {/* Top Exam Status Bar */}
        <div className="bg-[#0B1F3A] text-white rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-teal-300">
                {isPractice ? 'Practice Mode · Untimed' : 'Timed Exam Mode'}
              </span>
              <p className="text-xs text-slate-200 font-medium truncate">{activeTitle}</p>
            </div>
            <p className="text-sm font-mono tabular-nums">
              Question {currentIdx + 1} of {examQuestions.length} · Answered {answeredCount}/
              {examQuestions.length}
              {flaggedCount > 0 ? ` · Flagged ${flaggedCount}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="timer"
              aria-live="off"
              title={
                isPractice
                  ? 'Elapsed practice time'
                  : 'Timestamp-locked remaining time (persists across page refresh)'
              }
              className={`flex items-center gap-2 font-mono tabular-nums text-base font-semibold px-3 py-1.5 rounded-lg border ${
                urgentOneMin
                  ? 'bg-red-600/90 border-red-300 text-white'
                  : fiveMinWarning
                  ? 'bg-amber-500/90 border-amber-200 text-[#0B1F3A]'
                  : 'bg-white/10 border-white/15 text-white'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>
                {isPractice ? formatHMS(elapsedPracticeSec) : formatHMS(remainingSec)}
              </span>
            </div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setConfirmSubmit(true)}
              className="px-4 py-2 text-xs font-semibold bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white rounded-lg transition-colors whitespace-nowrap"
            >
              Submit Examination
            </button>
          </div>
        </div>

        {/* 5-Minute Warning Banner (Timed Mode Only) */}
        {fiveMinWarning && (
          <div
            role="alert"
            className={`rounded-xl px-4 py-3 border flex items-center gap-3 text-xs font-medium ${
              urgentOneMin
                ? 'bg-red-50 border-red-300 text-red-900'
                : 'bg-amber-50 border-amber-300 text-amber-900'
            }`}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              <strong>{urgentOneMin ? 'Final Minute:' : '5-Minute Warning:'}</strong>{' '}
              {formatHMS(remainingSec)} remaining. Your examination will submit automatically when the countdown reaches 00:00:00.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-semibold text-[#0B1F3A]">
                  Item {currentIdx + 1} of {examQuestions.length}
                </span>
                {q.id.includes('__rep') && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                    Repeat Drill Item
                  </span>
                )}
                {isPractice && (
                  <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                    {q.difficulty}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isPractice && (
                  <button
                    type="button"
                    onClick={() => void toggleBookmark(canonicalActiveQuestion)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      isActiveBookmarked
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {isActiveBookmarked ? 'Bookmarked' : 'Bookmark'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    flagged[q.id]
                      ? 'border-amber-500 bg-amber-50 text-amber-900'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  {flagged[q.id] ? 'Flagged for Review' : 'Flag for Review'}
                </button>
              </div>
            </div>

            <p className="text-[15px] sm:text-base text-[#0B1F3A] leading-relaxed">{q.stem}</p>

            {/* Laboratory Table */}
            {q.labs && q.labs.length > 0 && (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2 px-3 font-semibold">Parameter</th>
                      <th className="py-2 px-3 font-semibold">Result</th>
                      <th className="py-2 px-3 font-semibold">Reference Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {q.labs.map((l, i) => (
                      <tr key={i}>
                        <td className="py-1.5 px-3 font-medium text-[#0B1F3A]">{l.parameter}</td>
                        <td
                          className={`py-1.5 px-3 font-mono tabular-nums font-semibold ${
                            l.flag === 'Critical'
                              ? 'text-red-700'
                              : l.flag === 'High' || l.flag === 'Low'
                              ? 'text-amber-800'
                              : 'text-[#0B1F3A]'
                          }`}
                        >
                          {l.value}
                        </td>
                        <td className="py-1.5 px-3 font-mono tabular-nums text-slate-500">
                          {l.referenceRange}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Optional Clinical / Pathology Figure */}
            {q.imageUrl && !brokenImages[q.id] && (
              <figure className="space-y-1.5">
                <img
                  src={q.imageUrl}
                  alt={q.imageCaption || 'Clinical investigation figure'}
                  onError={() => setBrokenImages((prev) => ({ ...prev, [q.id]: true }))}
                  className="max-h-64 rounded-lg border border-slate-200 object-contain"
                />
                {q.imageCaption && (
                  <figcaption className="text-xs text-slate-500">{q.imageCaption}</figcaption>
                )}
              </figure>
            )}

            {/* 5 Answer Options (A–E) */}
            <div
              className="space-y-2"
              role="radiogroup"
              aria-label={`Options for item ${currentIdx + 1}`}
            >
              {q.options.map((opt, idx) => {
                const isSel = answers[q.id] === idx;
                const showCorrectHighlight = isItemChecked && idx === lockedCorrectIdx;
                const showWrongHighlight =
                  isItemChecked && isSel && idx !== lockedCorrectIdx;

                return (
                  <button
                    key={idx}
                    type="button"
                    role="radio"
                    aria-checked={isSel}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-start justify-between gap-3 transition-colors ${
                      showCorrectHighlight
                        ? 'border-teal-600 bg-teal-50/70 text-[#0B1F3A]'
                        : showWrongHighlight
                        ? 'border-red-400 bg-red-50/70 text-red-950'
                        : isSel
                        ? 'border-[#0B1F3A] bg-slate-50 ring-1 ring-[#0B1F3A]'
                        : 'border-slate-200 bg-white hover:bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-semibold shrink-0 border ${
                          showCorrectHighlight
                            ? 'bg-teal-700 text-white border-teal-700'
                            : showWrongHighlight
                            ? 'bg-red-600 text-white border-red-600'
                            : isSel
                            ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                            : 'bg-slate-50 text-slate-700 border-slate-300'
                        }`}
                      >
                        {LETTERS[idx]}
                      </span>
                      <span className="text-sm text-[#0B1F3A] leading-relaxed">
                        {opt.replace(/^[A-E]\.\s*/, '')}
                      </span>
                    </div>
                    {showCorrectHighlight && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                        Correct
                      </span>
                    )}
                    {showWrongHighlight && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                        <XCircle className="w-4 h-4" />
                        Selected
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Practice Mode Optional Immediate Explanation Trigger */}
            {isPractice && immediateExplanation && answers[q.id] !== undefined && (
              <div className="pt-2 space-y-4">
                {!isItemChecked ? (
                  <button
                    type="button"
                    onClick={() => setCheckedIds((prev) => ({ ...prev, [q.id]: true }))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-300 rounded-lg transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Check Answer &amp; Show Verified Explanation
                  </button>
                ) : (
                  <div className="pt-3 border-t border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#0B1F3A]">
                        Immediate Practice Feedback · Locked Answer Key: {LETTERS[lockedCorrectIdx]}
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          const res = await createFlashcardFromQuestion(
                            canonicalActiveQuestion,
                            'mock_exam'
                          );
                          setFlashcardBanner(
                            res.duplicate
                              ? 'Question is already in your Smart Flashcards deck.'
                              : 'Saved verified explanation to Smart Flashcards.'
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 font-medium"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        Save as Flashcard
                      </button>
                    </div>
                    {flashcardBanner && (
                      <p className="text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2">
                        {flashcardBanner}
                      </p>
                    )}
                    <DetailedExplanationPanel question={canonicalActiveQuestion} />
                  </div>
                )}
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium border border-slate-300 rounded-lg disabled:opacity-40 hover:bg-slate-50"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {answers[q.id] !== undefined && !isItemChecked && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })
                  }
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 underline"
                >
                  Clear Selection
                </button>
              )}

              <button
                type="button"
                disabled={currentIdx >= examQuestions.length - 1}
                onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium border border-slate-300 rounded-lg disabled:opacity-40 hover:bg-slate-50"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Question Navigation Grid Sidebar */}
          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#0B1F3A]">Question Navigator</h2>
              <span className="text-[11px] font-mono text-teal-800">Autosaved</span>
            </div>

            <div className="grid grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-1">
              {examQuestions.map((item, idx) => {
                const isCurr = idx === currentIdx;
                const sel = answers[item.id];
                const isAns = sel !== undefined;
                const isFlag = Boolean(flagged[item.id]);
                const checkedInPractice =
                  isPractice && immediateExplanation && Boolean(checkedIds[item.id]);
                const itemCorrIdx =
                  lockedSnapshots[item.id]?.lockedCorrectIndex ?? item.correctIndex;
                const checkedRight = checkedInPractice && sel === itemCorrIdx;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Question ${idx + 1}${
                      isAns ? `, answered ${LETTERS[sel]}` : ', unanswered'
                    }${isFlag ? ', flagged for review' : ''}`}
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-9 rounded-lg text-[11px] font-mono font-semibold border transition-colors relative flex items-center justify-center ${
                      isCurr
                        ? 'border-teal-700 ring-2 ring-teal-600/30 bg-teal-50 text-[#0B1F3A]'
                        : checkedInPractice
                        ? checkedRight
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-red-600 text-white border-red-600'
                        : isAns
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span>
                      {idx + 1}
                      {isAns ? `·${LETTERS[sel]}` : ''}
                    </span>
                    {isFlag && (
                      <span
                        title="Flagged for review"
                        className="absolute -top-1.5 -right-1.5 px-1 rounded bg-amber-500 text-[#0B1F3A] text-[9px] font-bold leading-tight border border-white"
                      >
                        ⚑
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#0B1F3A] inline-block" />
                  Answered
                </span>
                <span className="font-mono font-semibold">{answeredCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm border border-slate-400 bg-white inline-block" />
                  Unanswered
                </span>
                <span className="font-mono font-semibold">{unansweredCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-1 rounded bg-amber-500 text-[#0B1F3A] leading-none">
                    ⚑
                  </span>
                  Flagged for Review
                </span>
                <span className="font-mono font-semibold text-amber-800">{flaggedCount}</span>
              </div>
            </div>

            {(unansweredCount > 0 || flaggedCount > 0) && (
              <div className="pt-2 flex flex-wrap gap-2">
                {unansweredCount > 0 && (
                  <button
                    type="button"
                    onClick={jumpToNextUnanswered}
                    className="flex-1 px-2.5 py-1.5 text-[11px] font-medium text-[#0B1F3A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    Next Unanswered
                  </button>
                )}
                {flaggedCount > 0 && (
                  <button
                    type="button"
                    onClick={jumpToNextFlagged}
                    className="flex-1 px-2.5 py-1.5 text-[11px] font-medium text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                  >
                    Next Flagged
                  </button>
                )}
              </div>
            )}

            <p className="text-[11px] text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
              {isPractice
                ? 'Practice Mode: untimed session. Answers autosave locally across refreshes.'
                : 'Timed Mode: client-side practice timer anchored to wall-clock start/end timestamps. Explanations unlock after submission.'}
            </p>
          </aside>
        </div>

        {/* Confirm Voluntary / Early Submission Modal */}
        {confirmSubmit && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
            <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#0B1F3A]">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <h3 className="text-base font-semibold">Submit Examination Now?</h3>
              </div>

              {unansweredCount > 0 && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950">
                  <strong>Warning — {unansweredCount} Unanswered Question{unansweredCount === 1 ? '' : 's'}:</strong>{' '}
                  Unanswered items are scored as 0 marks (no negative marking in Best-of-Five format).
                </div>
              )}

              <p className="text-sm text-slate-600 leading-relaxed">
                You have answered <span className="font-mono font-semibold">{answeredCount}</span>{' '}
                of <span className="font-mono font-semibold">{examQuestions.length}</span> questions
                {flaggedCount > 0 ? ` (${flaggedCount} still flagged for review)` : ''}. Submitting locks your final answers and unlocks domain analytics and full evidence explanations.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => setConfirmSubmit(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  Return to Questions
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => void finishExam(false)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm & Submit Examination'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // PHASE 7, 8, 10: EXAMINATION RESULTS, DETAILED REVIEW & REVISION ACTIONS
  // =========================================================================
  if (!completedSession) return null;

  const grade = computeExamGrade(
    examQuestions,
    completedSession.answers,
    completedFlagged,
    completedSession.durationSec,
    lockedSnapshots
  );

  // Preserve immutable stored session score & percentage so later live-bank edits never alter historical results
  const displayScore = completedSession.score;
  const displayTotal = completedSession.totalQuestions;
  const displayPercentage = completedSession.percentage;

  const canonicalIncorrectIds = Array.from(
    new Set(grade.incorrectIds.map((id) => stripRepeatQuestionId(id)))
  );
  const canonicalMissedOrUnansweredIds = Array.from(
    new Set(
      [...grade.incorrectIds, ...grade.unansweredIds].map((id) => stripRepeatQuestionId(id))
    )
  );

  const filteredReviewItems = examQuestions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      const sel = completedSession.answers[q.id];
      const corrIdx = lockedSnapshots[q.id]?.lockedCorrectIndex ?? q.correctIndex;
      const isAnswered = sel !== undefined && sel >= 0 && sel <= 4;
      const isCorrect = isAnswered && sel === corrIdx;
      const canonicalId = stripRepeatQuestionId(q.id);
      if (reviewFilter === 'incorrect') return isAnswered && !isCorrect;
      if (reviewFilter === 'unanswered') return !isAnswered;
      if (reviewFilter === 'flagged') return Boolean(completedFlagged[q.id]);
      if (reviewFilter === 'bookmarked') return Boolean(attempts[canonicalId]?.bookmarked);
      return true;
    });

  const reviewEntry =
    filteredReviewItems.find(({ q }) => q.id === reviewQuestionId) ??
    filteredReviewItems[0] ??
    null;
  const reviewQuestion = reviewEntry?.q ?? null;
  const canonicalReviewId = reviewQuestion ? stripRepeatQuestionId(reviewQuestion.id) : '';
  const canonicalReviewQuestion: Question | null = reviewQuestion
    ? canonicalReviewId === reviewQuestion.id
      ? reviewQuestion
      : { ...reviewQuestion, id: canonicalReviewId }
    : null;
  const isReviewBookmarked = canonicalReviewQuestion
    ? Boolean(attempts[canonicalReviewQuestion.id]?.bookmarked)
    : false;
  const reviewLockInfo = reviewQuestion ? lockedSnapshots[reviewQuestion.id] : undefined;
  const reviewCorrectIndex = reviewQuestion
    ? reviewLockInfo?.lockedCorrectIndex ?? reviewQuestion.correctIndex
    : 0;
  const reviewSpentSec = reviewQuestion
    ? completedQuestionTimeSec[reviewQuestion.id] ?? null
    : null;

  const bookmarkAllIncorrect = async () => {
    let added = 0;
    for (const q of examQuestions) {
      const sel = completedSession.answers[q.id];
      const corr = lockedSnapshots[q.id]?.lockedCorrectIndex ?? q.correctIndex;
      if (sel !== corr) {
        const canonicalId = stripRepeatQuestionId(q.id);
        if (!attempts[canonicalId]?.bookmarked) {
          await toggleBookmark(canonicalId === q.id ? q : { ...q, id: canonicalId });
          added += 1;
        }
      }
    }
    setFlashcardBanner(
      added > 0
        ? `Bookmarked ${added} missed question${added === 1 ? '' : 's'} for targeted revision.`
        : 'All missed questions from this examination are already bookmarked.'
    );
  };

  return (
    <div className="space-y-8">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-teal-700">
            {completedDeliveryMode === 'practice'
              ? 'Practice Examination Complete'
              : 'Timed Examination Complete'}
            {autoSubmittedNotice ? ' · Auto-Submitted on Time Expiry' : ''}
          </p>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">{completedSession.title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {canonicalIncorrectIds.length > 0 && (
            <button
              type="button"
              onClick={() =>
                startTargetedRevisionSitting(
                  canonicalIncorrectIds,
                  'Repeat Incorrect Questions',
                  'practice'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-300 rounded-lg hover:bg-teal-100 transition-colors"
            >
              <Target className="w-3.5 h-3.5" />
              Repeat Incorrect Here ({canonicalIncorrectIds.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            New Examination
          </button>
        </div>
      </div>

      {/* Mandatory Non-Fabrication Practice Disclaimer */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#0B1F3A] shrink-0 mt-0.5" />
        <div className="space-y-0.5 leading-relaxed">
          <p className="font-semibold text-[#0B1F3A]">
            Practice Examination Results — Not Validated ESENeph Scores
          </p>
          <p>
            Scores below reflect unscaled percentage accuracy on approved practice questions with locked answer keys. Official ESENeph passing marks and psychometric scaling are determined per sitting by the examination board and are never fabricated here.
          </p>
        </div>
      </div>

      {/* Persistence Status Banner */}
      {user?.emailVerified ? (
        firestoreSyncError ? (
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
              <span>
                Saved locally in this browser; Cloud Firestore sync encountered a temporary issue ({firestoreSyncError}). Your answers and score were preserved.
              </span>
            </span>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs text-teal-900 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-teal-700" />
              Saved immutably to Cloud Firestore for <strong>{user.email}</strong> with locked answer-key snapshot.
            </span>
            <span className="font-mono text-[11px] text-teal-800">
              Session ID: {completedSession.id}
            </span>
          </div>
        )
      ) : (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
            <span>
              <strong>Guest Session:</strong> Saved in this browser&apos;s local storage. Sign in with Google to sync completed examinations to your Cloud Firestore account.
            </span>
          </span>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            Sign In with Google
          </button>
        </div>
      )}

      {missingQuestionCount > 0 && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          Note: {missingQuestionCount} archived question{missingQuestionCount === 1 ? ' is' : 's are'} no longer in the live bank; your original recorded score ({displayScore}/{displayTotal} · {displayPercentage}%) remains unchanged.
        </div>
      )}

      {/* 8 Summary Metric Cards (Phase 7) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Total Questions</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {displayTotal}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Questions Answered</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {grade.answered}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Correct Answers</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-teal-700 mt-1">
            {displayScore}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Incorrect Answers</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-red-700 mt-1">
            {grade.incorrect}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Unanswered Questions</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-amber-700 mt-1">
            {grade.unanswered}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Percentage Score</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {displayPercentage}%
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Time Used</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1 whitespace-nowrap">
            {formatHMS(completedSession.durationSec)}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
          <p className="text-xs text-slate-500">Avg Time / Question</p>
          <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {grade.avgTimePerQuestionSec}s
          </p>
        </div>
      </div>

      {/* Phase 10: Personalised Revision Integration Hub */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#0B1F3A]">
              Personalised Post-Exam Revision Actions
            </h2>
            <p className="text-xs text-slate-500">
              Connected directly to Weakness Tracker, Revision Centre, Smart Flashcards, Spaced Repetition, and ESENeph Curriculum Tracker.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {canonicalIncorrectIds.length > 0 && (
            <button
              type="button"
              onClick={() =>
                launchQBankWithFilter({
                  questionIds: canonicalIncorrectIds,
                  status: 'incorrect',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-red-900 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
            >
              Retry Incorrect in Q-Bank ({canonicalIncorrectIds.length})
            </button>
          )}

          {canonicalMissedOrUnansweredIds.length > 0 && (
            <>
              <button
                type="button"
                onClick={async () => {
                  const uniqueMissedQuestions: Question[] = [];
                  const seen = new Set<string>();
                  for (const q of examQuestions) {
                    const sel = completedSession.answers[q.id];
                    const corr = lockedSnapshots[q.id]?.lockedCorrectIndex ?? q.correctIndex;
                    if (sel !== corr) {
                      const cId = stripRepeatQuestionId(q.id);
                      if (!seen.has(cId)) {
                        seen.add(cId);
                        uniqueMissedQuestions.push(cId === q.id ? q : { ...q, id: cId });
                      }
                    }
                  }
                  const res = await createFlashcardsFromQuestions(
                    uniqueMissedQuestions,
                    'mock_exam'
                  );
                  setFlashcardBanner(
                    res.created > 0
                      ? `Generated ${res.created} Smart Flashcard${res.created > 1 ? 's' : ''} from verified explanations${
                          res.skippedDuplicates > 0
                            ? ` (${res.skippedDuplicates} deduplicated)`
                            : ''
                        }.`
                      : 'All missed questions from this exam are already in your Smart Flashcards deck.'
                  );
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                Generate Flashcards from Missed ({canonicalMissedOrUnansweredIds.length})
              </button>

              <button
                type="button"
                onClick={() => void bookmarkAllIncorrect()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" />
                Bookmark Missed Items
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setActiveModule('revision')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-teal-700" />
            Revision Centre &amp; Spaced Repetition
          </button>

          <button
            type="button"
            onClick={() => setActiveModule('weakness')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
          >
            Weakness Tracker
          </button>

          <button
            type="button"
            onClick={() => setActiveModule('curriculum')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
          >
            <GraduationCap className="w-3.5 h-3.5 text-teal-700" />
            ESENeph Curriculum Tracker
          </button>
        </div>

        {flashcardBanner && (
          <div className="px-3.5 py-2 bg-teal-50 border border-teal-200 rounded-lg text-xs text-teal-900 flex items-center justify-between">
            <span>{flashcardBanner}</span>
            <button
              type="button"
              onClick={() => setFlashcardBanner(null)}
              className="font-semibold text-teal-800 hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </section>

      {/* Accuracy by Curriculum Domain & Accuracy by Difficulty */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 min-w-0 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0B1F3A]">
            Accuracy by Curriculum Domain
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Curriculum Domain</th>
                  <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">Score</th>
                  <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">Accuracy</th>
                  <th className="py-2 pl-3 font-semibold text-right whitespace-nowrap">Targeted Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {grade.domainStats.map((dom) => (
                  <tr key={dom.domainId}>
                    <td className="py-2.5 pr-4 font-medium text-[#0B1F3A] break-words">
                      {dom.domainTitle}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                      {dom.correct}/{dom.total}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-[#0B1F3A] whitespace-nowrap">
                      {dom.percentage}%
                    </td>
                    <td className="py-2.5 pl-3 text-right whitespace-nowrap">
                      {dom.domainId.startsWith('dom_') ? (
                        <button
                          type="button"
                          onClick={() => startWeakDomainPractice(dom.domainId, dom.domainTitle)}
                          className="font-semibold text-teal-800 hover:underline"
                        >
                          Practice Domain
                        </button>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Topic Breakdown Sub-table */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Topic Breakdown
            </h3>
            <div className="flex flex-wrap gap-2">
              {Object.entries(grade.topicStats).map(([topic, stat]) => {
                const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() =>
                      launchQBankWithFilter({ topic: topic as Question['topic'], status: 'all' })
                    }
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 text-xs text-left transition-colors"
                  >
                    <span className="font-medium text-[#0B1F3A]">{topic}</span>{' '}
                    <span className="font-mono text-slate-600">
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 min-w-0 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0B1F3A]">Accuracy by Difficulty</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4 font-semibold">Difficulty</th>
                  <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">Score</th>
                  <th className="py-2 pl-3 font-semibold text-right whitespace-nowrap">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {Object.entries(grade.difficultyStats).map(([diff, stat]) => {
                  const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                  return (
                    <tr key={diff}>
                      <td className="py-2.5 pr-4 font-medium text-[#0B1F3A]">{diff}</td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                        {stat.correct}/{stat.total}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-mono tabular-nums font-semibold text-[#0B1F3A] whitespace-nowrap">
                        {pct}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {grade.weakDomains.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-2.5">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Domains Suggested for Targeted Revision (&lt;70% in this sitting)
              </p>
              <div className="space-y-2">
                {grade.weakDomains.map((wd) => (
                  <div
                    key={wd.domainId}
                    className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#0B1F3A] truncate">{wd.domainTitle}</p>
                      <p className="font-mono text-[11px] text-amber-900">
                        {wd.correct}/{wd.total} ({wd.percentage}%)
                      </p>
                    </div>
                    {wd.domainId.startsWith('dom_') && (
                      <button
                        type="button"
                        onClick={() => startWeakDomainPractice(wd.domainId, wd.domainTitle)}
                        className="px-2.5 py-1 text-[11px] font-semibold text-[#0B1F3A] bg-white border border-amber-300 rounded-md hover:bg-amber-100/50 shrink-0"
                      >
                        Targeted Practice
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Phase 8: Detailed Question-by-Question Review */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-[#0B1F3A]">
            Detailed Question Review &amp; Verified Explanations
          </h2>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: `All (${examQuestions.length})` },
                { id: 'incorrect', label: `Incorrect (${grade.incorrect})` },
                { id: 'unanswered', label: `Unanswered (${grade.unanswered})` },
                { id: 'flagged', label: `Flagged (${grade.flaggedIds.length})` },
                {
                  id: 'bookmarked',
                  label: `Bookmarked (${
                    examQuestions.filter(
                      (q) => attempts[stripRepeatQuestionId(q.id)]?.bookmarked
                    ).length
                  })`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setReviewFilter(tab.id);
                  setReviewQuestionId(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  reviewFilter === tab.id
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredReviewItems.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">
            No questions match this review filter.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {filteredReviewItems.map(({ q, idx }) => {
                const sel = completedSession.answers[q.id];
                const corrIdx = lockedSnapshots[q.id]?.lockedCorrectIndex ?? q.correctIndex;
                const ok = sel !== undefined && sel === corrIdx;
                const isUnans = sel === undefined;
                const isFlag = Boolean(completedFlagged[q.id]);
                const active = reviewQuestion?.id === q.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setReviewQuestionId(q.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors inline-flex items-center gap-1.5 ${
                      active ? 'ring-2 ring-[#0B1F3A]' : ''
                    } ${
                      ok
                        ? 'bg-teal-50 border-teal-500 text-teal-900'
                        : isUnans
                        ? 'bg-amber-50 border-amber-400 text-amber-900'
                        : 'bg-red-50 border-red-400 text-red-900'
                    }`}
                  >
                    <span>
                      Q{idx + 1} · {ok ? '✓ Correct' : isUnans ? '— Unanswered' : '✗ Incorrect'}
                    </span>
                    {isFlag && <Flag className="w-3 h-3 text-amber-700" />}
                  </button>
                );
              })}
            </div>

            {reviewQuestion && canonicalReviewQuestion && (
              <div className="pt-4 border-t border-slate-100 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {reviewLockInfo?.domainTitle && (
                      <span className="font-medium text-teal-900 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded">
                        {reviewLockInfo.domainTitle}
                      </span>
                    )}
                    <span className="font-mono font-semibold text-[#0B1F3A] bg-slate-100 px-2.5 py-1 rounded">
                      {reviewQuestion.topic}
                      {reviewQuestion.subtopic ? ` · ${reviewQuestion.subtopic}` : ''}
                    </span>
                    <span className="font-mono text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded">
                      {reviewQuestion.difficulty}
                    </span>
                    <span className="font-mono text-slate-700">
                      Your answer:{' '}
                      <strong>
                        {completedSession.answers[reviewQuestion.id] !== undefined
                          ? LETTERS[completedSession.answers[reviewQuestion.id]]
                          : 'Unanswered'}
                      </strong>{' '}
                      · Locked correct:{' '}
                      <strong>{LETTERS[reviewCorrectIndex]}</strong>
                      {reviewSpentSec !== null ? ` · Time: ${reviewSpentSec}s` : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        const res = await createFlashcardFromQuestion(
                          canonicalReviewQuestion,
                          'mock_exam'
                        );
                        setSavedReviewCardId(canonicalReviewQuestion.id);
                        setFlashcardBanner(
                          res.duplicate
                            ? 'Question is already in your flashcard deck (deduplicated).'
                            : 'Saved question to Smart Flashcards.'
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100 transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      {savedReviewCardId === canonicalReviewQuestion.id
                        ? 'In Flashcards'
                        : 'Save as Flashcard'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleBookmark(canonicalReviewQuestion)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        isReviewBookmarked
                          ? 'border-teal-600 bg-teal-50 text-teal-900'
                          : 'border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isReviewBookmarked ? 'Bookmarked' : 'Bookmark'}
                    </button>
                  </div>
                </div>

                <p className="text-[15px] text-[#0B1F3A] leading-relaxed font-medium">
                  {reviewQuestion.stem}
                </p>

                {reviewQuestion.labs && reviewQuestion.labs.length > 0 && (
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2 px-3 font-semibold">Parameter</th>
                          <th className="py-2 px-3 font-semibold">Result</th>
                          <th className="py-2 px-3 font-semibold">Reference Range</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {reviewQuestion.labs.map((l, i) => (
                          <tr key={i}>
                            <td className="py-1.5 px-3 font-medium text-[#0B1F3A]">
                              {l.parameter}
                            </td>
                            <td className="py-1.5 px-3 font-mono tabular-nums font-semibold">
                              {l.value}
                            </td>
                            <td className="py-1.5 px-3 font-mono tabular-nums text-slate-500">
                              {l.referenceRange}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {reviewQuestion.imageUrl && !brokenImages[reviewQuestion.id] && (
                  <figure className="space-y-1.5">
                    <img
                      src={reviewQuestion.imageUrl}
                      alt={reviewQuestion.imageCaption || 'Clinical investigation figure'}
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [reviewQuestion.id]: true }))
                      }
                      className="max-h-64 rounded-lg border border-slate-200 object-contain"
                    />
                    {reviewQuestion.imageCaption && (
                      <figcaption className="text-xs text-slate-500">
                        {reviewQuestion.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                <div className="space-y-2">
                  {reviewQuestion.options.map((opt, idx) => {
                    const userChoice = completedSession.answers[reviewQuestion.id];
                    const isCorr = idx === reviewCorrectIndex;
                    const isUserWrong = userChoice === idx && !isCorr;
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-sm ${
                          isCorr
                            ? 'border-teal-600 bg-teal-50/70 text-[#0B1F3A]'
                            : isUserWrong
                            ? 'border-red-400 bg-red-50/70 text-red-950'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono font-semibold text-xs px-2 py-0.5 rounded bg-white border border-slate-200">
                            {LETTERS[idx]}
                          </span>
                          <span>{opt.replace(/^[A-E]\.\s*/, '')}</span>
                        </div>
                        {isCorr && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 shrink-0">
                            <Check className="w-4 h-4 text-teal-700" />
                            Correct Key
                          </span>
                        )}
                        {isUserWrong && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                            <XCircle className="w-4 h-4 text-red-600" />
                            Your Answer
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <DetailedExplanationPanel question={canonicalReviewQuestion} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function itemsEmpty(items: Question[]): boolean {
  return !Array.isArray(items) || items.length === 0;
}
