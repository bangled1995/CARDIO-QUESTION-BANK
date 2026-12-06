import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Eye,
  Flag,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  X,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import {
  CARDIOLOGY_DIFFICULTIES,
  type CardiologyGuidelineFramework,
  type CardiologyQuestionDifficulty,
  type CardiologyTopic,
} from '../../types/cardiology';
import {
  ECHO_CALCULATOR_POLICY_LABELS,
  ECHO_PRACTICE_EXAM_DISCLAIMER,
  ECHO_STARTER_TIER_PERSISTENCE_NOTICE,
  type EchoAdminExamReadinessSnapshot,
  type EchoCalculatorAssistancePolicy,
  type EchoExamConfiguration,
  type EchoExamGradedItemResult,
  type EchoExamModeId,
  type EchoExamResultSummary,
  type EchoExamSessionRecord,
  type FirestoreEchoExamSessionMirror,
} from '../../types/echoExamination';
import {
  ECHO_200_CURRICULUM_CATEGORIES,
  ECHO_QUESTION_DOMAIN_LABELS,
  type EchoCurriculumCategory200,
} from '../../types/echoQuestions';
import { computeRemainingSeconds } from '../../utils/cardiologyExamShared';
import {
  createDefaultEchoExamConfig,
  ECHO_EXAM_MODES,
} from '../../utils/echoExamEngine';
import {
  recordEchoLearnerAttemptToFirestore,
  saveEchoExamSessionMirrorToFirestore,
} from '../../utils/echoQuestionBankFirestore';
import { CardiologyExamHeaderBar } from '../shared/CardiologyExamHeaderBar';
import { DailyEchoChallengeView } from './DailyEchoChallengeView';
import { EchoCalculationLaboratory } from './EchoCalculationLaboratory';
import { EchoStructuredVivaView } from './EchoStructuredVivaView';
import { InteractiveEchoViewer } from './InteractiveEchoViewer';

type CentreView = 'hub' | 'configure' | 'active' | 'results' | 'viva' | 'daily';

function buildFirestoreMirror(s: EchoExamSessionRecord): FirestoreEchoExamSessionMirror {
  return {
    sessionId: s.sessionId,
    userId: s.userId,
    modeId: s.modeId,
    title: s.title,
    deliveryMode: s.deliveryMode,
    calculatorPolicy: s.calculatorPolicy,
    timed: s.timed,
    totalDurationSec: s.totalDurationSec,
    startedAtMs: s.startedAtMs,
    deadlineMs: s.deadlineMs,
    submittedAtMs: s.submittedAtMs,
    lastActivityAtMs: s.lastActivityAtMs,
    status: s.status,
    persistenceMode: s.persistenceMode,
    currentIndex: s.currentIndex,
    questionIds: s.questionIds,
    questionVersions: s.questionVersions,
    selectedDisplayAnswers: s.selectedDisplayAnswers,
    numericalInputs: s.numericalInputs,
    confidenceByQuestion: s.confidenceByQuestion,
    flaggedIds: s.flaggedIds,
    withdrawnQuestionIds: s.withdrawnQuestionIds,
    timeSpentByQuestionSec: s.timeSpentByQuestionSec,
    isAdminPreview: s.isAdminPreview,
  };
}

/**
 * Neutral basic arithmetic + unit converter ONLY (no clinical formulas or guideline thresholds).
 * Rendered exclusively when calculatorPolicy === 'calculator_assisted'.
 */
function BasicArithmeticUnitHelper() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('*');
  const [unitVal, setUnitVal] = useState('');
  const [unitConv, setUnitConv] = useState<'mm_to_cm' | 'cm_to_mm' | 'cms_to_ms' | 'ms_to_cms'>('mm_to_cm');

  const calcResult = useMemo(() => {
    const na = Number(a);
    const nb = Number(b);
    if (!a.trim() || !b.trim() || !Number.isFinite(na) || !Number.isFinite(nb)) return null;
    if (op === '+') return na + nb;
    if (op === '-') return na - nb;
    if (op === '*') return na * nb;
    if (op === '/') return nb === 0 ? null : na / nb;
    return null;
  }, [a, b, op]);

  const converted = useMemo(() => {
    const nv = Number(unitVal);
    if (!unitVal.trim() || !Number.isFinite(nv)) return null;
    if (unitConv === 'mm_to_cm') return `${(nv / 10).toFixed(3)} cm`;
    if (unitConv === 'cm_to_mm') return `${(nv * 10).toFixed(2)} mm`;
    if (unitConv === 'cms_to_ms') return `${(nv / 100).toFixed(3)} m/s`;
    return `${(nv * 100).toFixed(1)} cm/s`;
  }, [unitVal, unitConv]);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 text-xs space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5 text-[#9F1239] dark:text-rose-400" />
          <span>Basic Arithmetic &amp; Unit Converter (No Clinical Formulas)</span>
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            type="number"
            step="any"
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="Value A"
            className="w-24 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2 py-1.5 text-xs font-mono"
          />
          <select
            value={op}
            onChange={(e) => setOp(e.target.value as '+' | '-' | '*' | '/')}
            className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2 py-1.5 text-xs font-mono"
          >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">×</option>
            <option value="/">÷</option>
          </select>
          <input
            type="number"
            step="any"
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="Value B"
            className="w-24 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2 py-1.5 text-xs font-mono"
          />
          <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
            = {calcResult !== null ? Number(calcResult.toFixed(4)) : '—'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            type="number"
            step="any"
            value={unitVal}
            onChange={(e) => setUnitVal(e.target.value)}
            placeholder="Convert value"
            className="w-28 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2 py-1.5 text-xs font-mono"
          />
          <select
            value={unitConv}
            onChange={(e) =>
              setUnitConv(e.target.value as 'mm_to_cm' | 'cm_to_mm' | 'cms_to_ms' | 'ms_to_cms')
            }
            className="rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2 py-1.5 text-xs"
          >
            <option value="mm_to_cm">mm → cm</option>
            <option value="cm_to_mm">cm → mm</option>
            <option value="cms_to_ms">cm/s → m/s</option>
            <option value="ms_to_cms">m/s → cm/s</option>
          </select>
          <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
            = {converted ?? '—'}
          </span>
        </div>
      </div>
    </div>
  );
}

export interface EchoExaminationCentreProps {
  initialModeId?: EchoExamModeId | null;
  onClearInitialMode?: () => void;
}

export function EchoExaminationCentre({
  initialModeId = null,
  onClearInitialMode,
}: EchoExaminationCentreProps) {
  const {
    user,
    isAdmin,
    signInWithGoogle,
    toggleQuestionBookmark,
    createFlashcardFromQuestion,
    recordQuestionAttempt,
  } = useCardiology();

  const [view, setView] = useState<CentreView>('hub');
  const [adminPreview, setAdminPreview] = useState(false);
  const [readiness, setReadiness] = useState<EchoAdminExamReadinessSnapshot | null>(null);
  const [publishedPoolCount, setPublishedPoolCount] = useState<number>(0);

  const [config, setConfig] = useState<EchoExamConfiguration>(() =>
    createDefaultEchoExamConfig('standard_10')
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoNotice, setInfoNotice] = useState<string | null>(null);

  // Active exam session state
  const [session, setSession] = useState<EchoExamSessionRecord | null>(null);
  const [idToken, setIdToken] = useState('');
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [showNavigator, setShowNavigator] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showVignetteExpanded, setShowVignetteExpanded] = useState(true);
  const [showCalcTool, setShowCalcTool] = useState(false);
  const [tutorReveals, setTutorReveals] = useState<Record<string, EchoExamGradedItemResult>>({});
  const [revealingQId, setRevealingQId] = useState<string | null>(null);

  // Results state
  const [results, setResults] = useState<EchoExamResultSummary | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'flagged'>('all');
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const [savedFlashcardIds, setSavedFlashcardIds] = useState<Set<string>>(new Set());

  const questionEnterTimeRef = useRef<number>(Date.now());
  const autoSubmittedRef = useRef<boolean>(false);

  // Load readiness / live published counts
  useEffect(() => {
    let active = true;
    const loadCounts = async () => {
      try {
        const qRes = await fetch('/api/cardiology/echo-questions');
        const qBody = await qRes.json().catch(() => ({}));
        if (active) {
          setPublishedPoolCount(Array.isArray(qBody.questions) ? qBody.questions.length : 0);
        }
      } catch {
        // leave 0
      }

      if (isAdmin && user) {
        try {
          const token = await user.getIdToken();
          if (active) setIdToken(token);
          const rRes = await fetch('/api/cardiology/admin/echo-exams/readiness', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (rRes.ok) {
            const rBody = (await rRes.json()) as EchoAdminExamReadinessSnapshot;
            if (active) setReadiness(rBody);
          }
        } catch {
          // ignore
        }
      }
    };
    void loadCounts();
    return () => {
      active = false;
    };
  }, [isAdmin, user]);

  // Resume active session from cm_* storage if still live on server
  useEffect(() => {
    let active = true;
    const tryResume = async () => {
      if (!user) return;
      try {
        const storedId = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoActiveExamSession);
        if (!storedId) return;
        const token = await user.getIdToken();
        if (active) setIdToken(token);
        const res = await fetch(`/api/cardiology/echo-exams/${encodeURIComponent(storedId)}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.echoActiveExamSession);
          return;
        }
        const body = await res.json();
        if (active && body.session) {
          if (body.session.status === 'in_progress') {
            setSession(body.session as EchoExamSessionRecord);
            setRemainingSeconds(
              typeof body.remainingSeconds === 'number' ? body.remainingSeconds : null
            );
            setView('active');
            setInfoNotice('Resumed your active server-tracked Echocardiography examination session.');
          } else {
            localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.echoActiveExamSession);
          }
        }
      } catch {
        // ignore resume failure
      }
    };
    void tryResume();
    return () => {
      active = false;
    };
  }, [user]);

  // Launch requested mode from Analytics / Adaptive Revision
  useEffect(() => {
    if (!initialModeId) return;
    handleSelectMode(initialModeId);
    onClearInitialMode?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialModeId]);

  const handleSelectMode = (modeId: EchoExamModeId) => {
    setError(null);
    setInfoNotice(null);
    if (modeId === 'structured_viva') {
      setView('viva');
      return;
    }
    if (modeId === 'daily_challenge') {
      setView('daily');
      return;
    }
    setConfig(createDefaultEchoExamConfig(modeId));
    setView('configure');
  };

  // Server-synced countdown timer tick + automatic submission on expiry
  const handleFinalSubmit = useCallback(
    async (autoExpired = false) => {
      if (!session || !user) return;
      setBusy(true);
      setError(null);
      setShowSubmitConfirm(false);
      try {
        const token = await user.getIdToken();
        setIdToken(token);
        const res = await fetch('/api/cardiology/echo-exams/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            sessionId: session.sessionId,
            selectedDisplayAnswers: session.selectedDisplayAnswers,
            numericalInputs: session.numericalInputs,
            confidenceByQuestion: session.confidenceByQuestion,
            flaggedIds: session.flaggedIds,
            timeSpentByQuestionSec: session.timeSpentByQuestionSec,
            autoExpired,
          }),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(body.error || 'Unable to submit echocardiography examination.');
        }

        const finalSession = body.session as EchoExamSessionRecord;
        const summary = body.resultSummary as EchoExamResultSummary;
        setSession(finalSession);
        setResults(summary);
        setView('results');
        localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.echoActiveExamSession);

        // Mirror terminal answer-free state to Firestore
        void saveEchoExamSessionMirrorToFirestore(buildFirestoreMirror(finalSession), false).catch(
          () => {}
        );

        // Record genuine learner attempts ONLY if NOT Admin Preview
        if (!summary.isAdminPreview) {
          for (const item of summary.items) {
            if (item.status !== 'correct' && item.status !== 'incorrect') continue;
            void recordEchoLearnerAttemptToFirestore({
              questionId: item.questionId,
              topic: item.echoCurriculumCategory,
              subcategory: item.title,
              difficulty: item.difficulty,
              guidelineFramework: item.guidelineFramework,
              echoDomain: item.echoDomain,
              echoCurriculumCategory: item.echoCurriculumCategory,
              linkedEchoCaseId: item.linkedEchoCaseId,
              selectedIndex: item.selectedCanonicalIndex ?? 0,
              isCorrect: item.status === 'correct',
              timeSpentSec: item.timeSpentSec,
              confidenceLevel: item.confidence,
              questionVersion: item.gradedVersion,
              isAdminPreview: false,
            }).catch(() => {});

            void recordQuestionAttempt({
              question: {
                id: item.questionId,
                category: 'Valvular heart disease',
                subcategory: item.echoCurriculumCategory,
                difficulty: item.difficulty,
                guidelineFramework: item.guidelineFramework,
                trialReferenceIds: item.trialReferenceIds,
                version: item.gradedVersion,
              },
              selectedIndex: item.selectedCanonicalIndex ?? 0,
              isCorrect: item.status === 'correct',
              timeSpentSec: item.timeSpentSec,
              modality: 'echo',
              confidenceLevel: item.confidence,
            }).catch(() => {});
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to submit examination.');
      } finally {
        setBusy(false);
      }
    },
    [session, user, recordQuestionAttempt]
  );

  useEffect(() => {
    if (view !== 'active' || !session || !session.timed || !session.deadlineMs) {
      setRemainingSeconds(null);
      return;
    }
    autoSubmittedRef.current = false;
    const tick = () => {
      const rem = computeRemainingSeconds(session.deadlineMs, Date.now());
      setRemainingSeconds(rem);
      if (rem !== null && rem <= 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void handleFinalSubmit(true);
      }
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [view, session, handleFinalSubmit]);

  const handleStartExam = async () => {
    if (!user) {
      setError('Please sign in with Google to start a server-tracked Echocardiography examination.');
      return;
    }
    setBusy(true);
    setError(null);
    setInfoNotice(null);
    setTutorReveals({});
    setResults(null);
    try {
      const token = await user.getIdToken();
      setIdToken(token);
      const res = await fetch('/api/cardiology/echo-exams/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          config,
          allowAdminPreview: adminPreview && isAdmin,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to start echocardiography examination.');
      }
      const started = body.session as EchoExamSessionRecord;
      setSession(started);
      setRemainingSeconds(
        started.timed && started.deadlineMs
          ? computeRemainingSeconds(started.deadlineMs, Date.now())
          : null
      );
      questionEnterTimeRef.current = Date.now();
      localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.echoActiveExamSession, started.sessionId);
      setView('active');

      if (body.selectionSummary?.cappedByUniqueRecordings) {
        setInfoNotice(
          `Delivered ${started.questionIds.length} questions to preserve unique non-repeating clinical recordings (no duplicate cases or clips in one sitting).`
        );
      }

      // Mirror answer-free session metadata to Firestore
      void saveEchoExamSessionMirrorToFirestore(buildFirestoreMirror(started), true).catch(
        () => {}
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start examination.');
    } finally {
      setBusy(false);
    }
  };

  const syncProgressToServer = async (nextSession: EchoExamSessionRecord) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      await fetch('/api/cardiology/echo-exams/progress', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sessionId: nextSession.sessionId,
          currentIndex: nextSession.currentIndex,
          selectedDisplayAnswers: nextSession.selectedDisplayAnswers,
          numericalInputs: nextSession.numericalInputs,
          confidenceByQuestion: nextSession.confidenceByQuestion,
          flaggedIds: nextSession.flaggedIds,
          timeSpentByQuestionSec: nextSession.timeSpentByQuestionSec,
        }),
      });
      void saveEchoExamSessionMirrorToFirestore(buildFirestoreMirror(nextSession), false).catch(
        () => {}
      );
    } catch {
      // non-blocking sync
    }
  };

  const commitQuestionElapsedAndMove = (nextIdx: number) => {
    if (!session) return;
    const curItem = session.questionItems[session.currentIndex];
    const deltaSec = Math.max(0, Math.round((Date.now() - questionEnterTimeRef.current) / 1000));
    questionEnterTimeRef.current = Date.now();
    const updatedTimes = { ...session.timeSpentByQuestionSec };
    if (curItem) {
      updatedTimes[curItem.questionId] = (updatedTimes[curItem.questionId] || 0) + deltaSec;
    }
    const clampedIdx = Math.max(0, Math.min(session.questionItems.length - 1, nextIdx));
    const nextSession: EchoExamSessionRecord = {
      ...session,
      currentIndex: clampedIdx,
      timeSpentByQuestionSec: updatedTimes,
      lastActivityAtMs: Date.now(),
    };
    setSession(nextSession);
    setShowNavigator(false);
    void syncProgressToServer(nextSession);
  };

  const handleSelectOption = (questionId: string, displayIndex: number) => {
    if (!session) return;
    if (session.deliveryMode === 'tutor' && tutorReveals[questionId]) return;
    const nextSession: EchoExamSessionRecord = {
      ...session,
      selectedDisplayAnswers: {
        ...session.selectedDisplayAnswers,
        [questionId]: displayIndex,
      },
      lastActivityAtMs: Date.now(),
    };
    setSession(nextSession);
    void syncProgressToServer(nextSession);
  };

  const handleNumericalInputChange = (questionId: string, rawVal: string) => {
    if (!session) return;
    const parsed = Number(rawVal);
    const nextInputs = { ...session.numericalInputs };
    if (rawVal.trim() === '' || !Number.isFinite(parsed)) {
      delete nextInputs[questionId];
    } else {
      nextInputs[questionId] = parsed;
    }
    setSession({
      ...session,
      numericalInputs: nextInputs,
    });
  };

  const handleSetConfidence = (questionId: string, level: 'low' | 'medium' | 'high') => {
    if (!session) return;
    const nextSession: EchoExamSessionRecord = {
      ...session,
      confidenceByQuestion: {
        ...session.confidenceByQuestion,
        [questionId]: level,
      },
    };
    setSession(nextSession);
    void syncProgressToServer(nextSession);
  };

  const handleToggleFlagCurrent = () => {
    if (!session) return;
    const curItem = session.questionItems[session.currentIndex];
    if (!curItem) return;
    const set = new Set(session.flaggedIds);
    if (set.has(curItem.questionId)) set.delete(curItem.questionId);
    else set.add(curItem.questionId);
    const nextSession: EchoExamSessionRecord = {
      ...session,
      flaggedIds: Array.from(set),
    };
    setSession(nextSession);
    void syncProgressToServer(nextSession);
  };

  const handleTutorReveal = async (questionId: string) => {
    if (!session || !user || session.deliveryMode !== 'tutor') return;
    const selectedIdx = session.selectedDisplayAnswers[questionId];
    if (typeof selectedIdx !== 'number') return;
    setRevealingQId(questionId);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/echo-exams/reveal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sessionId: session.sessionId,
          questionId,
          selectedDisplayIndex: selectedIdx,
          numericalValue: session.numericalInputs[questionId],
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to reveal Tutor Mode explanation.');
      }
      setTutorReveals((prev) => ({
        ...prev,
        [questionId]: body as EchoExamGradedItemResult,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reveal answer.');
    } finally {
      setRevealingQId(null);
    }
  };

  // Sub-views for Viva & Daily Challenge
  if (view === 'viva') {
    return <EchoStructuredVivaView onBack={() => setView('hub')} />;
  }
  if (view === 'daily') {
    return <DailyEchoChallengeView onBack={() => setView('hub')} />;
  }

  // =========================================================================
  // VIEW 1: 18-MODE EXAMINATION CENTRE HUB
  // =========================================================================
  if (view === 'hub') {
    return (
      <div className="space-y-5">
        {/* Banner & Readiness Summary */}
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
                Phase 4E · 18-Mode Echocardiography Examination Centre
              </p>
              <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                Echocardiography Examinations, Challenges, Structured Viva &amp; Daily Drill
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-3xl">
                Server-authoritative grading, deterministic option permutation, non-repeating
                clinical recordings, three calculator assistance policies, and zero Gemini API
                requirement.
              </p>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setAdminPreview((v) => !v)}
                className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  adminPreview
                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>{adminPreview ? 'Admin Preview Mode: ON' : 'Enable Admin Preview Mode'}</span>
              </button>
            )}
          </div>

          {/* Honest Readiness Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
              <div className="text-slate-500">Published Learner Pool</div>
              <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                {publishedPoolCount} live
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
              <div className="text-slate-500">Examination Modes</div>
              <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                {ECHO_EXAM_MODES.length} modes
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
              <div className="text-slate-500">Authentic Measurement Ready</div>
              <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                {readiness ? readiness.authenticMeasurementReadinessCount : 0}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3">
              <div className="text-slate-500">
                {adminPreview && isAdmin ? 'Admin Preview Scored-Eligible' : 'Pilot Drafts in Review'}
              </div>
              <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                {adminPreview && isAdmin && readiness
                  ? `${readiness.scoredExamEligibleAdminPreviewCount} (${readiness.teachingOnlyQuestionCount} teaching-only)`
                  : '60 drafts (0 published)'}
              </div>
            </div>
          </div>

          {/* Honest Empty State Notice for Learners */}
          {publishedPoolCount === 0 && !adminPreview && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">
                  0 Published Echocardiography Examination Questions Live Yet
                </p>
                <p>
                  All 60 pilot echocardiography questions remain unpublished pending cardiology
                  specialist review, frame-by-frame visual verification, and linked case
                  publication. Scored learner modes are disabled until published clinical items are
                  available. You can still launch <strong>Mode 15: Structured Viva</strong> (using
                  non-clinical calibrated fixtures) or explore the Echo Calculation Laboratory.
                </p>
              </div>
            </div>
          )}

          {adminPreview && isAdmin && (
            <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Administrator Preview Mode Active (Strictly Excluded from Learner Analytics)</span>
              </p>
              <p>
                Incomplete visual templates (19 items) are strictly excluded from all preview exams.
                Items whose legally required Creative Commons source title discloses the diagnosis
                are classified as <em>teaching-only</em> and excluded from standard scored exams
                unless explicitly enabled in Tutor + Structured Teaching Mode.
              </p>
            </div>
          )}
        </div>

        {/* All 18 Examination Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {ECHO_EXAM_MODES.map((mode) => {
            const availRow = readiness?.modeAvailability.find((m) => m.modeId === mode.id);
            const isViva = mode.id === 'structured_viva';
            const isDaily = mode.id === 'daily_challenge';
            const canLaunch =
              isViva ||
              isDaily ||
              publishedPoolCount > 0 ||
              (adminPreview && isAdmin && (availRow ? availRow.adminPreviewEnabled : true));

            const eligibleCountLabel = adminPreview && isAdmin && availRow
              ? `${availRow.adminPreviewEligibleCount} preview eligible`
              : `${availRow ? availRow.learnerEligibleCount : publishedPoolCount} published`;

            return (
              <div
                key={mode.id}
                className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
                      Mode {String(mode.order).padStart(2, '0')} · {mode.shortLabel}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {mode.targetQuestionCount} Q{mode.targetQuestionCount === 1 ? '' : 's'}
                      {mode.defaultDurationMinutes ? ` · ${mode.defaultDurationMinutes}m` : ''}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">{mode.label}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mode.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500">
                    {isViva ? 'Non-clinical fixture ready' : eligibleCountLabel}
                  </span>
                  <button
                    type="button"
                    disabled={!canLaunch}
                    onClick={() => handleSelectMode(mode.id)}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                      canLaunch
                        ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white hover:opacity-90'
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isViva || isDaily ? 'Open' : canLaunch ? 'Configure' : 'Pending'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: FULL 18-SETTING CONFIGURATION PANEL
  // =========================================================================
  if (view === 'configure') {
    return (
      <div className="space-y-5">
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <button
                type="button"
                onClick={() => setView('hub')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white cursor-pointer mb-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to 18 Modes</span>
              </button>
              <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
                <span>Configure: {config.title}</span>
              </h2>
            </div>

            {isAdmin && (
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 px-3 py-2 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminPreview}
                  onChange={(e) => setAdminPreview(e.target.checked)}
                />
                <span>Admin Preview Mode (Unpublished Complete Drafts)</span>
              </label>
            )}
          </div>

          {error && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200">
              {error}
            </div>
          )}

          {!user && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-3">
              <span>Sign in with Google to start a server-tracked examination session.</span>
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white font-semibold cursor-pointer"
              >
                Sign in with Google
              </button>
            </div>
          )}

          {/* Core Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">Question Count (1–50)</span>
              <input
                type="number"
                min={1}
                max={50}
                value={config.questionCount}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    questionCount: Math.max(1, Math.min(50, Number(e.target.value) || 5)),
                  }))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-3 py-2 font-mono"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">Delivery Mode</span>
              <select
                value={config.deliveryMode}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    deliveryMode: e.target.value as 'exam' | 'tutor',
                  }))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-3 py-2"
              >
                <option value="exam">Exam Mode (Answers strictly locked until final submit)</option>
                <option value="tutor">Tutor Mode (Reveal explanation per question)</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">
                Calculator Assistance Policy
              </span>
              <select
                value={config.calculatorPolicy}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    calculatorPolicy: e.target.value as EchoCalculatorAssistancePolicy,
                  }))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-3 py-2"
              >
                {(Object.keys(ECHO_CALCULATOR_POLICY_LABELS) as EchoCalculatorAssistancePolicy[]).map(
                  (pol) => (
                    <option key={pol} value={pol}>
                      {ECHO_CALCULATOR_POLICY_LABELS[pol]}
                    </option>
                  )
                )}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">Timing &amp; Duration</span>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={config.timed}
                    onChange={(e) => setConfig((prev) => ({ ...prev, timed: e.target.checked }))}
                  />
                  <span>Timed</span>
                </label>
                <input
                  type="number"
                  min={5}
                  max={180}
                  disabled={!config.timed}
                  value={config.durationMinutes}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      durationMinutes: Math.max(5, Math.min(180, Number(e.target.value) || 20)),
                    }))
                  }
                  className="w-24 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-2.5 py-1.5 font-mono disabled:opacity-40"
                />
                <span className="text-slate-500">min</span>
              </div>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">Guideline Lens</span>
              <select
                value={config.guidelineFramework}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    guidelineFramework: e.target.value as CardiologyGuidelineFramework | 'ALL',
                  }))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-3 py-2"
              >
                <option value="ALL">All Frameworks (ESC / ACC-AHA / ASE-EACVI)</option>
                <option value="ESC">ESC</option>
                <option value="ACC/AHA">ACC/AHA</option>
                <option value="Comparative (ESC vs ACC/AHA)">Comparative (ESC vs ACC/AHA)</option>
                <option value="International / General">International / General</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">Learner Status Filter</span>
              <select
                value={config.statusFilter}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    statusFilter: e.target.value as EchoExamConfiguration['statusFilter'],
                  }))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] px-3 py-2"
              >
                <option value="all">All Eligible Questions</option>
                <option value="unattempted">Unattempted Only</option>
                <option value="previously_incorrect">Previously Incorrect</option>
                <option value="bookmarked">Bookmarked</option>
              </select>
            </label>
          </div>

          {/* Domain & Randomisation Toggles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="space-y-2">
              <span className="font-semibold text-[#0B1F3A] dark:text-white block">
                Included Question Domains
              </span>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.includeVideoLinked}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, includeVideoLinked: e.target.checked }))
                  }
                />
                <span>Domain A: {ECHO_QUESTION_DOMAIN_LABELS.authentic_video_interpretation}</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.includeConstructedNumerical}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      includeConstructedNumerical: e.target.checked,
                    }))
                  }
                />
                <span>
                  Domain B: {ECHO_QUESTION_DOMAIN_LABELS.constructed_haemodynamic_calculation}
                </span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.includeGuidelineReasoning}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      includeGuidelineReasoning: e.target.checked,
                    }))
                  }
                />
                <span>Domain C: {ECHO_QUESTION_DOMAIN_LABELS.guideline_clinical_reasoning}</span>
              </label>
            </div>

            <div className="space-y-2">
              <span className="font-semibold text-[#0B1F3A] dark:text-white block">
                Randomisation &amp; Teaching Safeguards
              </span>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.randomizeQuestionOrder}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, randomizeQuestionOrder: e.target.checked }))
                  }
                />
                <span>Randomise question order deterministically</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={config.randomizeOptionOrder}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, randomizeOptionOrder: e.target.checked }))
                  }
                />
                <span>Server-side option permutation (canonical mapping hidden pre-submit)</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  disabled={
                    config.deliveryMode !== 'tutor' ||
                    config.calculatorPolicy !== 'structured_teaching_mode'
                  }
                  checked={config.allowTeachingOnlyAttributionItems}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      allowTeachingOnlyAttributionItems: e.target.checked,
                    }))
                  }
                />
                <span className="text-slate-600 dark:text-slate-400">
                  Include teaching-only CC attribution items (Tutor + Structured Teaching Mode only)
                </span>
              </label>
            </div>
          </div>

          {/* Category Multi-Select & Difficulty */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="space-y-2">
              <span className="font-semibold text-[#0B1F3A] dark:text-white block">
                Curriculum Categories (empty = all 10)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ECHO_200_CURRICULUM_CATEGORIES.map((cat) => {
                  const active = config.selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          selectedCategories: active
                            ? prev.selectedCategories.filter((c) => c !== cat)
                            : [...prev.selectedCategories, cat],
                        }))
                      }
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium cursor-pointer ${
                        active
                          ? 'border-[#0B1F3A] dark:border-rose-500 bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-semibold text-[#0B1F3A] dark:text-white block">
                Difficulty Filter (empty = all)
              </span>
              <div className="flex flex-wrap gap-2">
                {CARDIOLOGY_DIFFICULTIES.map((diff: CardiologyQuestionDifficulty) => {
                  const active = config.difficulties.includes(diff);
                  return (
                    <button
                      key={diff}
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          difficulties: active
                            ? prev.difficulties.filter((d) => d !== diff)
                            : [...prev.difficulties, diff],
                        }))
                      }
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                        active
                          ? 'border-[#0B1F3A] dark:border-rose-500 bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {diff}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Starter Tier Persistence Notice + Launch */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {ECHO_STARTER_TIER_PERSISTENCE_NOTICE}
            </p>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setView('hub')}
                className="min-h-[44px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy || !user}
                onClick={() => void handleStartExam()}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-lg bg-[#9F1239] hover:bg-[#881337] text-white text-xs font-semibold disabled:opacity-45 cursor-pointer"
              >
                {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>Start Echocardiography Examination</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 3: ACTIVE EXAMINATION WORKSPACE
  // =========================================================================
  if (view === 'active' && session) {
    const currentItem = session.questionItems[session.currentIndex];
    const q = currentItem?.sanitized;
    const selectedDisplay = currentItem
      ? session.selectedDisplayAnswers[currentItem.questionId]
      : undefined;
    const isFlagged = currentItem ? session.flaggedIds.includes(currentItem.questionId) : false;
    const answeredCount = Object.keys(session.selectedDisplayAnswers).length;
    const tutorGraded = currentItem ? tutorReveals[currentItem.questionId] : undefined;

    return (
      <div className="space-y-4">
        <CardiologyExamHeaderBar
          title={session.title}
          currentIndex={session.currentIndex}
          totalQuestions={session.questionIds.length}
          answeredCount={answeredCount}
          flaggedCount={session.flaggedIds.length}
          isCurrentFlagged={isFlagged}
          timed={session.timed}
          remainingSeconds={remainingSeconds}
          deliveryMode={session.deliveryMode}
          policyLabel={ECHO_CALCULATOR_POLICY_LABELS[session.calculatorPolicy]}
          isAdminPreview={session.isAdminPreview}
          onToggleFlag={handleToggleFlagCurrent}
          onOpenNavigator={() => setShowNavigator(true)}
          onRequestSubmit={() => setShowSubmitConfirm(true)}
          submitDisabled={busy}
        />

        {infoNotice && (
          <div className="rounded-lg border border-sky-200 dark:border-sky-900/50 bg-sky-50 dark:bg-sky-950/30 px-3.5 py-2.5 text-xs text-sky-900 dark:text-sky-200">
            {infoNotice}
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-900 dark:text-rose-200">
            {error}
          </div>
        )}

        {q && currentItem && (
          <div className="space-y-4">
            {/* Lazily mount InteractiveEchoViewer ONLY for the active question's media */}
            {q.mediaBasedQuestion && q.linkedMediaAssets.length > 0 && (
              <InteractiveEchoViewer
                key={q.id}
                assets={q.linkedMediaAssets}
                annotations={tutorGraded ? tutorGraded.postSubmissionAnnotations : []}
                learnerMode={true}
                answerSubmitted={Boolean(tutorGraded)}
                authToken={session.isAdminPreview ? idToken : undefined}
                caseIdForCacheScope={`exam_${session.sessionId}_${q.id}`}
              />
            )}

            {/* Calculator Assistance Policy Bar (strictly enforced) */}
            {session.calculatorPolicy === 'calculator_assisted' && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowCalcTool((v) => !v)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#9F1239] dark:text-rose-400" />
                  <span>
                    {showCalcTool ? 'Hide Basic Arithmetic & Unit Helper' : 'Open Basic Arithmetic & Unit Helper'}
                  </span>
                </button>
                {showCalcTool && <BasicArithmeticUnitHelper />}
              </div>
            )}

            {session.calculatorPolicy === 'structured_teaching_mode' && (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowCalcTool((v) => !v)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-xs font-semibold text-emerald-900 dark:text-emerald-200 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>
                    {showCalcTool
                      ? 'Hide Structured Teaching Calculation Lab'
                      : 'Open Structured Teaching Calculation Lab'}
                  </span>
                </button>
                {showCalcTool && <EchoCalculationLaboratory />}
              </div>
            )}

            {/* Question Stem Card */}
            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-slate-100">
                    {q.learnerSafeCode}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {q.echoCurriculumCategory}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {q.difficulty}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowVignetteExpanded((v) => !v)}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showVignetteExpanded ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      <span>Collapse Vignette</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3.5 h-3.5" />
                      <span>Expand Vignette</span>
                    </>
                  )}
                </button>
              </div>

              {showVignetteExpanded && (
                <div className="space-y-3">
                  <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-100 whitespace-pre-line">
                    {q.clinicalVignette}
                  </div>
                  {q.scenarioDisclosure && (
                    <p className="text-[11px] italic text-slate-500 dark:text-slate-400">
                      {q.scenarioDisclosure}
                    </p>
                  )}
                </div>
              )}

              {/* Domain B Provided Haemodynamic Data + Optional Numerical Entry */}
              {q.haemodynamicInputPanel && q.haemodynamicInputPanel.length > 0 && (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 space-y-3 text-xs">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    Structured Haemodynamic Measurements
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {q.haemodynamicInputPanel.map((inp, inpIdx) => (
                      <div
                        key={`${inp.label}_${inpIdx}`}
                        className="rounded border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] px-2.5 py-1.5"
                      >
                        <div className="text-[11px] text-slate-500">{inp.label}</div>
                        <div className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                          {inp.value} {inp.unit || ''}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <label className="font-semibold text-slate-700 dark:text-slate-300">
                      Optional Calculated Primary Value (scored with documented tolerance):
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={session.numericalInputs[currentItem.questionId] ?? ''}
                      onChange={(e) =>
                        handleNumericalInputChange(currentItem.questionId, e.target.value)
                      }
                      placeholder="Enter calculated value"
                      className="w-40 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] px-2.5 py-1.5 font-mono text-xs"
                    />
                  </div>
                </div>
              )}

              {/* 5 Touch-Friendly Answer Options (>=48px) */}
              <div className="space-y-2.5">
                {q.options.map((opt, idx) => {
                  const isSelected = selectedDisplay === idx;
                  const isCorrectOpt = tutorGraded && tutorGraded.correctDisplayIndex === idx;
                  const isWrongSelected =
                    tutorGraded && isSelected && tutorGraded.status === 'incorrect';
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectOption(currentItem.questionId, idx)}
                      className={`w-full min-h-[48px] text-left rounded-lg border px-4 py-3 text-xs leading-relaxed transition-colors flex items-start gap-3 cursor-pointer ${
                        isCorrectOpt
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                          : isWrongSelected
                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                            : isSelected
                              ? 'border-[#0B1F3A] dark:border-rose-500 bg-slate-100 dark:bg-slate-800/80 text-[#0B1F3A] dark:text-white font-semibold'
                              : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/50 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <span className="font-mono font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Confidence Selector + Tutor Reveal + Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-500 font-medium">Confidence:</span>
                  {(['low', 'medium', 'high'] as const).map((lvl) => {
                    const active = session.confidenceByQuestion[currentItem.questionId] === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleSetConfidence(currentItem.questionId, lvl)}
                        className={`min-h-[36px] px-2.5 rounded-lg border capitalize text-[11px] font-semibold cursor-pointer ${
                          active
                            ? 'border-[#0B1F3A] dark:border-rose-500 bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {session.deliveryMode === 'tutor' && !tutorGraded && (
                    <button
                      type="button"
                      disabled={selectedDisplay === undefined || revealingQId === currentItem.questionId}
                      onClick={() => void handleTutorReveal(currentItem.questionId)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold disabled:opacity-45 cursor-pointer"
                    >
                      {revealingQId === currentItem.questionId ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" />
                      )}
                      <span>Check Answer (Tutor Mode)</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={session.currentIndex <= 0}
                    onClick={() => commitQuestionElapsedAndMove(session.currentIndex - 1)}
                    className="inline-flex items-center gap-1 min-h-[44px] px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  {session.currentIndex < session.questionItems.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => commitQuestionElapsedAndMove(session.currentIndex + 1)}
                      className="inline-flex items-center gap-1 min-h-[44px] px-4 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSubmitConfirm(true)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Finish &amp; Submit</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Tutor Mode Immediate Feedback */}
              {tutorGraded && (
                <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-4 space-y-2 text-xs">
                  <div
                    className={`font-bold flex items-center gap-1.5 ${
                      tutorGraded.status === 'correct'
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {tutorGraded.status === 'correct' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    <span>
                      {tutorGraded.status === 'correct' ? 'Correct' : 'Incorrect'} — Correct Option:{' '}
                      {String.fromCharCode(65 + tutorGraded.correctDisplayIndex)}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {tutorGraded.correctAnswerExplanation}
                  </p>
                  {tutorGraded.numericalEvaluation && (
                    <p className="font-mono text-[11px] text-[#0B1F3A] dark:text-slate-200">
                      Numerical Check: {tutorGraded.numericalEvaluation.explanation}
                    </p>
                  )}
                  {tutorGraded.examinationPearl && (
                    <p className="text-emerald-800 dark:text-emerald-300">
                      <strong>Pearl:</strong> {tutorGraded.examinationPearl}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Question Navigator Drawer Modal */}
        {showNavigator && (
          <div className="fixed inset-0 z-40 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl max-w-lg w-full p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                  Question Navigator ({answeredCount}/{session.questionItems.length} answered)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowNavigator(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                {session.questionItems.map((item, idx) => {
                  const answered = typeof session.selectedDisplayAnswers[item.questionId] === 'number';
                  const flagged = session.flaggedIds.includes(item.questionId);
                  const active = idx === session.currentIndex;
                  return (
                    <button
                      key={item.questionId}
                      type="button"
                      onClick={() => commitQuestionElapsedAndMove(idx)}
                      className={`min-h-[44px] rounded-lg border font-mono text-xs font-bold flex flex-col items-center justify-center cursor-pointer ${
                        active
                          ? 'border-[#9F1239] bg-[#9F1239] text-white'
                          : answered
                            ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{idx + 1}</span>
                      {flagged && <Flag className="w-2.5 h-2.5 text-amber-500 mt-0.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Final Submission Confirmation Modal */}
        {showSubmitConfirm && (
          <div className="fixed inset-0 z-40 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl max-w-md w-full p-5 space-y-4 text-xs">
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Submit Echocardiography Examination?
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Answered: <strong className="font-mono">{answeredCount}</strong> /{' '}
                <strong className="font-mono">{session.questionItems.length}</strong> · Unanswered:{' '}
                <strong className="font-mono">
                  {session.questionItems.length - answeredCount}
                </strong>{' '}
                · Flagged: <strong className="font-mono">{session.flaggedIds.length}</strong>.
                Final grading runs authoritatively on the server and locks answers permanently.
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitConfirm(false)}
                  className="min-h-[44px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 font-semibold cursor-pointer"
                >
                  Continue Reviewing
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleFinalSubmit(false)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#9F1239] text-white font-semibold disabled:opacity-50 cursor-pointer"
                >
                  {busy && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>Confirm Final Submit</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW 4: POST-EXAMINATION RESULTS DASHBOARD (SECTION 21)
  // =========================================================================
  if (view === 'results' && results) {
    const filteredItems = results.items.filter((it) => {
      if (reviewFilter === 'incorrect') return it.status === 'incorrect' || it.status === 'unanswered';
      if (reviewFilter === 'flagged') return session?.flaggedIds.includes(it.questionId);
      return true;
    });

    return (
      <div className="space-y-5">
        {/* Headline Score Banner */}
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
                Server-Authoritative Post-Examination Results
              </p>
              <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
                {results.title}
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {results.practiceDisclaimer || ECHO_PRACTICE_EXAM_DISCLAIMER}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSession(null);
                setResults(null);
                setView('hub');
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Return to Examination Centre</span>
            </button>
          </div>

          {results.isAdminPreview && (
            <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>
                Administrator Preview Session — results were graded authoritatively for QA review
                and excluded from learner performance analytics.
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
            {[
              {
                label: 'Percentage Score',
                value: results.percentageScore !== null ? `${results.percentageScore}%` : 'N/A',
              },
              { label: 'Correct', value: `${results.correctCount} / ${results.totalQuestionsScored}` },
              { label: 'Incorrect', value: String(results.incorrectCount) },
              { label: 'Unanswered', value: String(results.unansweredCount) },
              { label: 'Excluded / Withdrawn', value: String(results.excludedWithdrawnCount) },
              {
                label: 'Duration / Avg Q',
                value: `${Math.round(results.totalDurationElapsedSec / 60)}m (${results.averageTimePerQuestionSec}s/Q)`,
              },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3"
              >
                <div className="text-[11px] text-slate-500">{m.label}</div>
                <div className="font-mono text-base font-bold text-[#0B1F3A] dark:text-white mt-0.5">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Breakdown Tables */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
              <div className="font-bold text-[#0B1F3A] dark:text-white">By Curriculum Category</div>
              {results.accuracyByCategory.map((r) => (
                <div key={r.label} className="flex justify-between gap-2">
                  <span className="truncate">{r.label}</span>
                  <span className="font-mono font-semibold shrink-0">
                    {r.correct}/{r.attempted} ({r.accuracyPct ?? 0}%)
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
              <div className="font-bold text-[#0B1F3A] dark:text-white">By Domain &amp; Difficulty</div>
              {results.accuracyByDomain.map((r) => (
                <div key={r.label} className="flex justify-between gap-2">
                  <span className="truncate">{r.label}</span>
                  <span className="font-mono font-semibold shrink-0">
                    {r.correct}/{r.attempted} ({r.accuracyPct ?? 0}%)
                  </span>
                </div>
              ))}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-1.5 mt-1.5" />
              {results.accuracyByDifficulty.map((r) => (
                <div key={r.label} className="flex justify-between gap-2">
                  <span className="truncate">{r.label}</span>
                  <span className="font-mono font-semibold shrink-0">
                    {r.correct}/{r.attempted} ({r.accuracyPct ?? 0}%)
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
              <div className="font-bold text-[#0B1F3A] dark:text-white">
                Confidence vs Correctness &amp; Priorities
              </div>
              <div className="text-[11px] space-y-0.5 text-slate-600 dark:text-slate-300">
                <p>
                  High conf: {results.confidenceCalibration.highConfidenceCorrect}/
                  {results.confidenceCalibration.highConfidenceAttempted}
                </p>
                <p>
                  Medium conf: {results.confidenceCalibration.mediumConfidenceCorrect}/
                  {results.confidenceCalibration.mediumConfidenceAttempted}
                </p>
                <p>
                  Low conf: {results.confidenceCalibration.lowConfidenceCorrect}/
                  {results.confidenceCalibration.lowConfidenceAttempted}
                </p>
              </div>
              {results.recommendedRevisionPriorities.length > 0 && (
                <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 text-[11px] text-rose-700 dark:text-rose-300">
                  {results.recommendedRevisionPriorities.slice(0, 3).map((p) => (
                    <p key={p}>• {p}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Item-by-Item Full Review */}
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
              <span>Item-by-Item Clinical Review ({filteredItems.length})</span>
            </h3>
            <div className="flex gap-1.5 text-xs">
              {(
                [
                  { id: 'all', label: `All (${results.items.length})` },
                  {
                    id: 'incorrect',
                    label: `Incorrect / Unanswered (${results.incorrectCount + results.unansweredCount})`,
                  },
                  { id: 'flagged', label: `Flagged (${session?.flaggedIds.length || 0})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    reviewFilter === f.id
                      ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredItems.map((item, idx) => {
              const isOpen = expandedReviewId === item.questionId || idx === 0;
              const sessionItem = session?.questionItems.find(
                (qi) => qi.questionId === item.questionId
              );
              return (
                <div
                  key={item.questionId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedReviewId(isOpen ? null : item.questionId)
                    }
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-[#091426] flex flex-wrap items-center justify-between gap-2 text-left text-xs cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {item.status === 'correct' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : item.status === 'withdrawn' ? (
                        <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                        {item.learnerSafeCode}
                      </span>
                      <span className="truncate font-semibold text-slate-700 dark:text-slate-200">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">
                      {item.echoCurriculumCategory} · {item.status.toUpperCase()} · {item.timeSpentSec}s
                    </span>
                  </button>

                  {isOpen && (
                    <div className="p-4 space-y-3 text-xs">
                      {sessionItem &&
                        sessionItem.sanitized.mediaBasedQuestion &&
                        sessionItem.sanitized.linkedMediaAssets.length > 0 && (
                          <InteractiveEchoViewer
                            assets={sessionItem.sanitized.linkedMediaAssets}
                            annotations={item.postSubmissionAnnotations}
                            learnerMode={true}
                            answerSubmitted={true}
                            authToken={results.isAdminPreview ? idToken : undefined}
                            caseIdForCacheScope={`review_${results.sessionId}_${item.questionId}`}
                          />
                        )}

                      <div className="space-y-1.5">
                        {item.canonicalOptions.map((optText, canonIdx) => {
                          const isCorrect = canonIdx === item.correctCanonicalIndex;
                          const isChosen = canonIdx === item.selectedCanonicalIndex;
                          return (
                            <div
                              key={canonIdx}
                              className={`rounded-lg border p-2.5 ${
                                isCorrect
                                  ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30'
                                  : isChosen
                                    ? 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30'
                                    : 'border-slate-200 dark:border-slate-800'
                              }`}
                            >
                              <div className="font-semibold text-[#0B1F3A] dark:text-white">
                                {String.fromCharCode(65 + canonIdx)}. {optText}{' '}
                                {isCorrect && '(Correct Answer)'}{' '}
                                {isChosen && !isCorrect && '(Your Selection)'}
                              </div>
                              {item.optionExplanations[canonIdx] && (
                                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                                  {item.optionExplanations[canonIdx]}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {item.numericalEvaluation && (
                        <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3 font-mono text-[11px]">
                          Numerical Entry: {item.numericalEvaluation.explanation}
                        </div>
                      )}

                      <div className="rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                        <p>
                          <strong>Explanation:</strong> {item.correctAnswerExplanation}
                        </p>
                        {item.diagnosticReasoningPathway && (
                          <p>
                            <strong>Reasoning Pathway:</strong> {item.diagnosticReasoningPathway}
                          </p>
                        )}
                        {item.clinicalManagementImplications && (
                          <p>
                            <strong>Clinical Management:</strong> {item.clinicalManagementImplications}
                          </p>
                        )}
                        {item.examinationPearl && (
                          <p className="text-emerald-800 dark:text-emerald-300">
                            <strong>Examination Pearl:</strong> {item.examinationPearl}
                          </p>
                        )}
                        {item.commonExaminationTrap && (
                          <p className="text-amber-800 dark:text-amber-300">
                            <strong>Common Trap:</strong> {item.commonExaminationTrap}
                          </p>
                        )}
                        {item.guidelineReferences.length > 0 && (
                          <p className="text-[11px] text-slate-500">
                            <strong>Guidelines:</strong>{' '}
                            {item.guidelineReferences
                              .map((g) => `${g.organization} (${g.year}) ${g.title}`)
                              .join(' · ')}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void toggleQuestionBookmark(
                              item.questionId,
                              'Valvular heart disease' as CardiologyTopic
                            )
                          }
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold cursor-pointer"
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Bookmark</span>
                        </button>
                        <button
                          type="button"
                          disabled={savedFlashcardIds.has(item.questionId)}
                          onClick={async () => {
                            const firstRef = item.guidelineReferences[0];
                            await createFlashcardFromQuestion({
                              sourceQuestionId: item.questionId,
                              topic: 'Valvular heart disease',
                              front: `${item.learnerSafeCode}: ${item.title}`,
                              answer: `${item.correctAnswerExplanation}\n\nPearl: ${item.examinationPearl}`,
                              guidelineAnchor: firstRef
                                ? `${firstRef.organization} ${firstRef.year}: ${firstRef.title}`
                                : 'ESC / ASE / EACVI',
                            }).catch(() => {});
                            setSavedFlashcardIds((prev) => new Set(prev).add(item.questionId));
                          }}
                          className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold disabled:opacity-50 cursor-pointer"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          <span>
                            {savedFlashcardIds.has(item.questionId)
                              ? 'Flashcard Saved'
                              : 'Save to Flashcards'}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
