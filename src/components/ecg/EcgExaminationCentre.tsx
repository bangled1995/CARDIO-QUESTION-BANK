import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Eye,
  Flag,
  Grid,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../../data/cardiologyGuidelineComparisons';
import { CARDIOLOGY_TRIAL_BY_ID } from '../../data/cardiologyTrialsRegistry';
import {
  CARDIOLOGY_DIFFICULTIES,
  type CardiologyQuestionDifficulty,
} from '../../types/cardiology';
import {
  ECG_PILOT_CATEGORIES,
  ECG_SIMULATED_SCENARIO_DISCLOSURE,
  EMPTY_STRUCTURED_ECG_INTERPRETATION,
  type CardiologyEcgLearnerQuestionDoc,
  type EcgAnnotation,
  type EcgCaliperResult,
  type EcgExamConfiguration,
  type EcgExamGradedItemResult,
  type EcgExamGuidelineFilter,
  type EcgExamModeId,
  type EcgExamQuestionStatusFilter,
  type EcgExamResultSummary,
  type EcgExamSessionRecord,
  type EcgPilotCategory,
  type EcgQuestionDomain,
  type EcgWaveformPayload,
  type StructuredEcgInterpretation,
} from '../../types/ecg';
import {
  computeRemainingSecondsFromDeadline,
  createDefaultEcgExamConfig,
  ECG_EXAM_MODE_BY_ID,
  ECG_EXAM_MODES,
  ECG_PRACTICE_EXAM_DISCLAIMER,
  filterEligibleEcgExamPool,
} from '../../utils/ecgExamEngine';
import {
  clearLocalActiveEcgExamSession,
  loadLocalActiveEcgExamSession,
  loadLocalEcgExamHistory,
  saveEcgExamSession,
} from '../../utils/ecgQuestionBankFirestore';
import { loadExternalEcgWaveform } from '../../utils/ecgWaveformLoader';
import { GuidelineComparisonCard } from '../GuidelineComparisonCard';
import { DailyEcgChallengeView } from './DailyEcgChallengeView';
import { EcgCalculatorsPanel } from './EcgCalculatorsPanel';
import { EcgStructuredInterpretationForm } from './EcgStructuredInterpretationForm';
import { EcgStructuredVivaView } from './EcgStructuredVivaView';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

interface EcgExaminationCentreProps {
  isDarkTheme: boolean;
  publishedLearnerDocs: CardiologyEcgLearnerQuestionDoc[];
  annotationsByCaseId: Record<string, EcgAnnotation[]>;
  draftCatalogCounts: {
    publishedQuestionCount: number;
    draftCatalogCount: number;
    completeDraftCount: number;
    incompleteTemplateCount: number;
  };
  externalLaunchRequest?: {
    modeId: EcgExamModeId;
    priorityQuestionIds?: string[];
    weakCategories?: string[];
    customTitle?: string;
    nonce: number;
  } | null;
  onClearExternalLaunch?: () => void;
  onStartAdaptiveRevisionTab?: () => void;
}

function formatClock(sec: number | null): string {
  if (sec === null) return 'Untimed';
  const clamped = Math.max(0, Math.floor(sec));
  const h = Math.floor(clamped / 3600);
  const m = Math.floor((clamped % 3600) / 60);
  const s = clamped % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const EcgExaminationCentre: React.FC<EcgExaminationCentreProps> = ({
  isDarkTheme,
  publishedLearnerDocs,
  annotationsByCaseId,
  draftCatalogCounts,
  externalLaunchRequest,
  onClearExternalLaunch,
}) => {
  const {
    user,
    isAdmin,
    attempts,
    recordQuestionAttempt,
    toggleQuestionBookmark,
    createFlashcardFromQuestion,
  } = useCardiology();

  const [subView, setSubView] = useState<'modes' | 'viva' | 'daily'>('modes');
  const [config, setConfig] = useState<EcgExamConfiguration>(() =>
    createDefaultEcgExamConfig('standard_10')
  );
  const [showAdvancedConfig, setShowAdvancedConfig] = useState(false);
  const [adminPreviewMode, setAdminPreviewMode] = useState(false);
  const [priorityIdsForNextLaunch, setPriorityIdsForNextLaunch] = useState<string[]>([]);
  const [weakCategoriesForNextLaunch, setWeakCategoriesForNextLaunch] = useState<string[]>([]);

  // Active exam state
  const [activeSession, setActiveSession] = useState<EcgExamSessionRecord | null>(null);
  const [resumableSession, setResumableSession] = useState<EcgExamSessionRecord | null>(() =>
    loadLocalActiveEcgExamSession()
  );
  const [examHistory, setExamHistory] = useState<EcgExamSessionRecord[]>(() =>
    loadLocalEcgExamHistory()
  );
  const [startingExam, setStartingExam] = useState(false);
  const [submittingExam, setSubmittingExam] = useState(false);
  const [examError, setExamError] = useState<string | null>(null);

  // Active exam runtime UI state
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [navGridOpen, setNavGridOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [vignetteExpanded, setVignetteExpanded] = useState(true);
  const [showStructuredNotes, setShowStructuredNotes] = useState(false);
  const [structuredNotes, setStructuredNotes] = useState<StructuredEcgInterpretation>({
    ...EMPTY_STRUCTURED_ECG_INTERPRETATION,
  });
  const [latestCaliper, setLatestCaliper] = useState<EcgCaliperResult | null>(null);
  const [waveform, setWaveform] = useState<EcgWaveformPayload | null>(null);
  const [loadingWaveform, setLoadingWaveform] = useState(false);
  const [waveformError, setWaveformError] = useState<string | null>(null);
  const [tutorRevealedById, setTutorRevealedById] = useState<
    Record<string, EcgExamGradedItemResult>
  >({});
  const [tutorRevealBusy, setTutorRevealBusy] = useState(false);

  // Post-exam results review state
  const [completedResult, setCompletedResult] = useState<EcgExamResultSummary | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'flagged'>('all');
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const [savedFlashcardIds, setSavedFlashcardIds] = useState<Record<string, boolean>>({});
  const [completedFlaggedIds, setCompletedFlaggedIds] = useState<string[]>([]);

  const questionEnteredAtRef = useRef<number>(Date.now());
  const autoSubmitTriggeredRef = useRef<boolean>(false);

  // Handle external launch requests (e.g. from Adaptive ECG Revision panel)
  useEffect(() => {
    if (!externalLaunchRequest) return;
    const base = createDefaultEcgExamConfig(externalLaunchRequest.modeId);
    if (externalLaunchRequest.customTitle) {
      base.title = externalLaunchRequest.customTitle;
    }
    if (externalLaunchRequest.priorityQuestionIds?.length) {
      base.questionCount = Math.min(20, externalLaunchRequest.priorityQuestionIds.length);
      setPriorityIdsForNextLaunch(externalLaunchRequest.priorityQuestionIds);
    } else {
      setPriorityIdsForNextLaunch([]);
    }
    setWeakCategoriesForNextLaunch(externalLaunchRequest.weakCategories || []);
    setConfig(base);
    setSubView(
      externalLaunchRequest.modeId === 'structured_viva'
        ? 'viva'
        : externalLaunchRequest.modeId === 'daily_challenge'
        ? 'daily'
        : 'modes'
    );
    setShowAdvancedConfig(true);
    onClearExternalLaunch?.();
  }, [externalLaunchRequest, onClearExternalLaunch]);

  // Compute exact eligible published pool & unique recordings for current configuration
  const publishedEligibility = useMemo(
    () =>
      filterEligibleEcgExamPool({
        pool: publishedLearnerDocs,
        config,
        attempts,
        allowAdminPreviewDrafts: false,
      }),
    [publishedLearnerDocs, config, attempts]
  );

  // Mode availability summary for all 14 modes
  const modeAvailabilityMap = useMemo(() => {
    const map: Record<string, { eligibleQuestions: number; uniqueRecordings: number; available: boolean }> = {};
    for (const mode of ECG_EXAM_MODES) {
      if (mode.id === 'structured_viva' || mode.id === 'daily_challenge') {
        const eligibleAll = filterEligibleEcgExamPool({
          pool: publishedLearnerDocs,
          config: createDefaultEcgExamConfig(mode.id),
          attempts,
          allowAdminPreviewDrafts: false,
        });
        const count = adminPreviewMode && isAdmin ? draftCatalogCounts.completeDraftCount : eligibleAll.eligibleQuestions.length;
        map[mode.id] = {
          eligibleQuestions: count,
          uniqueRecordings: adminPreviewMode && isAdmin ? 20 : eligibleAll.uniqueRecordingCount,
          available: count > 0,
        };
        continue;
      }

      const modeCfg = createDefaultEcgExamConfig(mode.id);
      const elig = filterEligibleEcgExamPool({
        pool: publishedLearnerDocs,
        config: modeCfg,
        attempts,
        allowAdminPreviewDrafts: false,
      });

      if (adminPreviewMode && isAdmin) {
        // Admin preview of unpublished Phase 3C complete drafts (40 complete drafts across 20 unique recordings)
        const approxAvailable =
          mode.requiresSpecialistMeasurement
            ? 0 // All 20 measurement templates remain incomplete_template until specialist validates references
            : mode.targetQuestionCount > 20 && !modeCfg.allowRepeatAssetInTeachingMode
            ? 20
            : Math.min(mode.targetQuestionCount, 20);
        map[mode.id] = {
          eligibleQuestions: mode.requiresSpecialistMeasurement ? 0 : draftCatalogCounts.completeDraftCount,
          uniqueRecordings: mode.requiresSpecialistMeasurement ? 0 : 20,
          available: approxAvailable > 0 && mode.targetQuestionCount <= 20,
        };
      } else {
        map[mode.id] = {
          eligibleQuestions: elig.eligibleQuestions.length,
          uniqueRecordings: elig.uniqueRecordingCount,
          available: elig.maxExamQuestionsAvailable > 0,
        };
      }
    }
    return map;
  }, [publishedLearnerDocs, attempts, adminPreviewMode, isAdmin, draftCatalogCounts]);

  const selectMode = (modeId: EcgExamModeId) => {
    setExamError(null);
    if (modeId === 'structured_viva') {
      setSubView('viva');
      return;
    }
    if (modeId === 'daily_challenge') {
      setSubView('daily');
      return;
    }
    setSubView('modes');
    const nextCfg = createDefaultEcgExamConfig(modeId);
    setConfig(nextCfg);
    if (modeId === 'custom_exam') {
      setShowAdvancedConfig(true);
    }
  };

  // Start server-tracked authenticated exam session
  const handleStartExam = async (overrideConfig?: EcgExamConfiguration) => {
    const effectiveConfig = overrideConfig || config;
    setExamError(null);

    if (!user) {
      setExamError(
        'Sign in with a verified account to start a server-verified timed ECG examination session.'
      );
      return;
    }

    setStartingExam(true);
    try {
      const token = await user.getIdToken();
      const resp = await fetch('/api/cardiology/ecg-exams/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          config: effectiveConfig,
          allowAdminPreview: Boolean(isAdmin && adminPreviewMode),
          priorityQuestionIds: priorityIdsForNextLaunch,
          weakCategories: weakCategoriesForNextLaunch,
        }),
      });
      const data = (await resp.json()) as {
        session?: EcgExamSessionRecord;
        remainingSeconds?: number | null;
        error?: string;
      };
      if (!resp.ok || !data.session) {
        throw new Error(data.error || `Unable to start examination (HTTP ${resp.status}).`);
      }

      autoSubmitTriggeredRef.current = false;
      setCompletedResult(null);
      setTutorRevealedById({});
      setActiveSession(data.session);
      setResumableSession(null);
      setRemainingSeconds(data.remainingSeconds ?? computeRemainingSecondsFromDeadline(data.session.deadlineMs));
      setShowStructuredNotes(effectiveConfig.includeStructuredInterpretationForm);
      setStructuredNotes({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION });
      questionEnteredAtRef.current = Date.now();

      await saveEcgExamSession(data.session, user.uid);
    } catch (err) {
      setExamError(err instanceof Error ? err.message : 'Unable to start ECG examination.');
    } finally {
      setStartingExam(false);
    }
  };

  const handleResumeSession = () => {
    if (!resumableSession) return;
    autoSubmitTriggeredRef.current = false;
    setCompletedResult(null);
    setActiveSession(resumableSession);
    setRemainingSeconds(computeRemainingSecondsFromDeadline(resumableSession.deadlineMs));
    setResumableSession(null);
    questionEnteredAtRef.current = Date.now();
  };

  const handleDiscardResumable = () => {
    clearLocalActiveEcgExamSession();
    setResumableSession(null);
  };

  // Helper to commit elapsed seconds on current question
  const flushCurrentQuestionTime = useCallback(
    (session: EcgExamSessionRecord): EcgExamSessionRecord => {
      const currentItem = session.questionItems?.[session.currentIndex];
      if (!currentItem) return session;
      const delta = Math.max(0, Math.round((Date.now() - questionEnteredAtRef.current) / 1000));
      questionEnteredAtRef.current = Date.now();
      return {
        ...session,
        timeSpentByQuestionSec: {
          ...session.timeSpentByQuestionSec,
          [currentItem.questionId]:
            (session.timeSpentByQuestionSec[currentItem.questionId] || 0) + delta,
        },
        updatedAtMs: Date.now(),
      };
    },
    []
  );

  // Sync active exam progress to localStorage, Firestore, and server
  const persistProgress = useCallback(
    async (updated: EcgExamSessionRecord) => {
      await saveEcgExamSession(updated, user?.uid);
      if (!user) return;
      try {
        const token = await user.getIdToken();
        const resp = await fetch(`/api/cardiology/ecg-exams/${encodeURIComponent(updated.sessionId)}/progress`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentIndex: updated.currentIndex,
            selectedDisplayAnswers: updated.selectedDisplayAnswers,
            measurementInputs: updated.measurementInputs,
            confidenceByQuestion: updated.confidenceByQuestion,
            flaggedIds: updated.flaggedIds,
            timeSpentByQuestionSec: updated.timeSpentByQuestionSec,
          }),
        });
        if (resp.ok) {
          const data = (await resp.json()) as { withdrawnQuestionIds?: string[] };
          if (
            Array.isArray(data.withdrawnQuestionIds) &&
            data.withdrawnQuestionIds.length > 0 &&
            JSON.stringify(data.withdrawnQuestionIds) !== JSON.stringify(updated.withdrawnQuestionIds)
          ) {
            setActiveSession((prev) =>
              prev ? { ...prev, withdrawnQuestionIds: data.withdrawnQuestionIds! } : prev
            );
          }
        }
      } catch {
        // local + Firestore persistence already saved
      }
    },
    [user]
  );

  // Submit active exam terminally (manual or auto-submit on expiry)
  const handleSubmitExam = useCallback(
    async (autoExpired = false) => {
      if (!activeSession || submittingExam) return;
      setSubmittingExam(true);
      setConfirmSubmitOpen(false);
      setExamError(null);

      const finalized = flushCurrentQuestionTime(activeSession);
      try {
        if (!user) {
          throw new Error('Authentication required to grade ECG examination.');
        }
        const token = await user.getIdToken();
        const resp = await fetch(
          `/api/cardiology/ecg-exams/${encodeURIComponent(finalized.sessionId)}/submit`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              selectedDisplayAnswers: finalized.selectedDisplayAnswers,
              measurementInputs: finalized.measurementInputs,
              confidenceByQuestion: finalized.confidenceByQuestion,
              flaggedIds: finalized.flaggedIds,
              timeSpentByQuestionSec: finalized.timeSpentByQuestionSec,
              autoExpired,
            }),
          }
        );
        const data = (await resp.json()) as {
          session?: EcgExamSessionRecord;
          resultSummary?: EcgExamResultSummary;
          error?: string;
        };
        if (!resp.ok || !data.resultSummary || !data.session) {
          throw new Error(data.error || `Grading failed (HTTP ${resp.status}).`);
        }

        const submittedSession: EcgExamSessionRecord = {
          ...finalized,
          status: data.session.status,
          submittedAtMs: data.session.submittedAtMs,
          withdrawnQuestionIds: data.session.withdrawnQuestionIds,
          resultSummary: data.resultSummary,
          updatedAtMs: Date.now(),
        };

        await saveEcgExamSession(submittedSession, user.uid);
        clearLocalActiveEcgExamSession();
        setCompletedFlaggedIds(submittedSession.flaggedIds);
        setCompletedResult(data.resultSummary);
        setActiveSession(null);
        setExamHistory(loadLocalEcgExamHistory());
        setExpandedReviewId(data.resultSummary.itemResults[0]?.questionId || null);

        // Record real per-question ECG attempts into CardiologyContext analytics (skip withdrawn & unvalidated)
        if (!submittedSession.isAdminPreview) {
          for (const item of data.resultSummary.itemResults) {
            if (item.status === 'withdrawn' || item.status === 'unvalidated_measurement') continue;
            await recordQuestionAttempt({
              question: {
                id: item.questionId,
                category: 'Arrhythmias',
                subcategory: item.ecgCategory,
                difficulty: item.difficulty,
                guidelineFramework: item.guidelineFramework,
                trialReferenceIds: item.trialReferenceIds,
                version: submittedSession.questionVersions[item.questionId] || 1,
              },
              selectedIndex: item.selectedCanonicalIndex ?? -1,
              isCorrect: item.status === 'correct',
              timeSpentSec: Math.max(1, item.timeSpentSec),
              modality: 'ecg',
              ecgDomain: item.ecgDomain,
              ecgCategory: item.ecgCategory,
              linkedEcgCaseId: item.linkedEcgCaseId,
              measurementErrorDelta: item.measurementEvaluation?.signedDelta ?? undefined,
              confidenceLevel: submittedSession.confidenceByQuestion[item.questionId],
            }).catch(() => {});
          }
        }
      } catch (err) {
        setExamError(err instanceof Error ? err.message : 'Unable to grade ECG examination.');
      } finally {
        setSubmittingExam(false);
      }
    },
    [activeSession, flushCurrentQuestionTime, recordQuestionAttempt, submittingExam, user]
  );

  // Persisted-deadline countdown timer (immune to page refresh; auto-submits on 0)
  useEffect(() => {
    if (!activeSession || activeSession.status !== 'in_progress') return;
    if (!activeSession.timed || !activeSession.deadlineMs) {
      setRemainingSeconds(null);
      return;
    }

    const tick = () => {
      const rem = computeRemainingSecondsFromDeadline(activeSession.deadlineMs, Date.now());
      setRemainingSeconds(rem);
      if (rem !== null && rem <= 0 && !autoSubmitTriggeredRef.current) {
        autoSubmitTriggeredRef.current = true;
        void handleSubmitExam(true);
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [activeSession, handleSubmitExam]);

  // Load waveform for active exam question
  const currentQuestionItem = activeSession?.questionItems?.[activeSession.currentIndex] || null;

  useEffect(() => {
    if (!currentQuestionItem) {
      setWaveform(null);
      return;
    }
    const controller = new AbortController();
    setLoadingWaveform(true);
    setWaveformError(null);
    const loadWf = async () => {
      try {
        const token = activeSession?.isAdminPreview && user ? await user.getIdToken() : undefined;
        const wf = await loadExternalEcgWaveform(currentQuestionItem.waveformAssetRef, controller.signal, {
          authToken: token,
        });
        if (!controller.signal.aborted) setWaveform(wf);
      } catch (err) {
        if (controller.signal.aborted) return;
        setWaveform(null);
        setWaveformError(err instanceof Error ? err.message : 'Unable to load 12-lead ECG trace.');
      } finally {
        if (!controller.signal.aborted) setLoadingWaveform(false);
      }
    };
    void loadWf();
    return () => controller.abort();
  }, [currentQuestionItem, activeSession?.isAdminPreview, user]);

  // Active exam interaction handlers
  const handleSelectDisplayOption = (displayIdx: number) => {
    if (!activeSession || !currentQuestionItem) return;
    const qId = currentQuestionItem.questionId;
    if (activeSession.withdrawnQuestionIds.includes(qId)) return;
    if (activeSession.deliveryMode === 'tutor' && tutorRevealedById[qId]) return;

    const updated: EcgExamSessionRecord = {
      ...activeSession,
      selectedDisplayAnswers: {
        ...activeSession.selectedDisplayAnswers,
        [qId]: displayIdx,
      },
      updatedAtMs: Date.now(),
    };
    setActiveSession(updated);
    void persistProgress(updated);
  };

  const handleSetConfidence = (conf: 'low' | 'medium' | 'high') => {
    if (!activeSession || !currentQuestionItem) return;
    const qId = currentQuestionItem.questionId;
    const updated: EcgExamSessionRecord = {
      ...activeSession,
      confidenceByQuestion: {
        ...activeSession.confidenceByQuestion,
        [qId]: conf,
      },
      updatedAtMs: Date.now(),
    };
    setActiveSession(updated);
    void persistProgress(updated);
  };

  const handleSetMeasurementInput = (raw: string) => {
    if (!activeSession || !currentQuestionItem) return;
    const qId = currentQuestionItem.questionId;
    const parsed = Number(raw);
    const nextMeas = { ...activeSession.measurementInputs };
    if (raw.trim() === '' || !Number.isFinite(parsed)) {
      delete nextMeas[qId];
    } else {
      nextMeas[qId] = parsed;
    }
    const updated: EcgExamSessionRecord = {
      ...activeSession,
      measurementInputs: nextMeas,
      updatedAtMs: Date.now(),
    };
    setActiveSession(updated);
    void persistProgress(updated);
  };

  const handleToggleFlagCurrent = () => {
    if (!activeSession || !currentQuestionItem) return;
    const qId = currentQuestionItem.questionId;
    const exists = activeSession.flaggedIds.includes(qId);
    const nextFlags = exists
      ? activeSession.flaggedIds.filter((id) => id !== qId)
      : [...activeSession.flaggedIds, qId];
    const updated: EcgExamSessionRecord = {
      ...activeSession,
      flaggedIds: nextFlags,
      updatedAtMs: Date.now(),
    };
    setActiveSession(updated);
    void persistProgress(updated);
  };

  const handleNavigateQuestion = (targetIndex: number) => {
    if (!activeSession) return;
    const bounded = Math.max(0, Math.min(activeSession.questionIds.length - 1, targetIndex));
    const flushed = flushCurrentQuestionTime(activeSession);
    const updated: EcgExamSessionRecord = {
      ...flushed,
      currentIndex: bounded,
    };
    setActiveSession(updated);
    setNavGridOpen(false);
    setStructuredNotes({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION });
    void persistProgress(updated);
  };

  const handleTutorRevealCurrent = async () => {
    if (!activeSession || !currentQuestionItem || activeSession.deliveryMode !== 'tutor' || !user) return;
    const qId = currentQuestionItem.questionId;
    const selectedDisplayIndex = activeSession.selectedDisplayAnswers[qId];
    if (typeof selectedDisplayIndex !== 'number') return;

    setTutorRevealBusy(true);
    try {
      const token = await user.getIdToken();
      const resp = await fetch(
        `/api/cardiology/ecg-exams/${encodeURIComponent(activeSession.sessionId)}/reveal`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            questionId: qId,
            selectedDisplayIndex,
            measurementValue: activeSession.measurementInputs[qId],
          }),
        }
      );
      const data = (await resp.json()) as EcgExamGradedItemResult & { error?: string };
      if (!resp.ok) throw new Error(data.error || 'Unable to reveal explanation.');
      setTutorRevealedById((prev) => ({ ...prev, [qId]: data }));
    } catch (err) {
      setExamError(err instanceof Error ? err.message : 'Unable to reveal Tutor explanation.');
    } finally {
      setTutorRevealBusy(false);
    }
  };

  const handleToggleCategory = (cat: EcgPilotCategory) => {
    setConfig((prev) => {
      const exists = prev.selectedCategories.includes(cat);
      return {
        ...prev,
        selectedCategories: exists
          ? prev.selectedCategories.filter((c) => c !== cat)
          : [...prev.selectedCategories, cat],
      };
    });
  };

  const handleToggleDifficulty = (diff: CardiologyQuestionDifficulty) => {
    setConfig((prev) => {
      const exists = prev.difficulties.includes(diff);
      return {
        ...prev,
        difficulties: exists
          ? prev.difficulties.filter((d) => d !== diff)
          : [...prev.difficulties, diff],
      };
    });
  };

  const handleToggleDomain = (dom: EcgQuestionDomain) => {
    setConfig((prev) => {
      const exists = prev.domains.includes(dom);
      return {
        ...prev,
        domains: exists ? prev.domains.filter((d) => d !== dom) : [...prev.domains, dom],
      };
    });
  };

  // =========================================================================
  // VIEW A: ACTIVE TIMED / UNTIMED ECG EXAMINATION ENGINE
  // =========================================================================
  if (activeSession && currentQuestionItem) {
    const qId = currentQuestionItem.questionId;
    const totalCount = activeSession.questionIds.length;
    const answeredCount = Object.keys(activeSession.selectedDisplayAnswers).length;
    const unansweredCount = totalCount - answeredCount;
    const isFlagged = activeSession.flaggedIds.includes(qId);
    const isWithdrawn = activeSession.withdrawnQuestionIds.includes(qId);
    const selectedDisplayIdx =
      typeof activeSession.selectedDisplayAnswers[qId] === 'number'
        ? activeSession.selectedDisplayAnswers[qId]
        : null;
    const tutorReveal =
      activeSession.deliveryMode === 'tutor' ? tutorRevealedById[qId] || null : null;
    const currentConfidence = activeSession.confidenceByQuestion[qId];
    const lowTimeWarning = remainingSeconds !== null && remainingSeconds <= 120;

    return (
      <div className="space-y-4">
        {/* Compact Sticky Exam Header (<= 15% mobile viewport height) */}
        <div className="sticky top-0 z-30 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0B172A]/95 backdrop-blur px-3 sm:px-4 py-2.5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                Q{activeSession.currentIndex + 1}/{totalCount}
              </span>
              <span className="text-slate-400">·</span>
              <span className="truncate font-medium text-slate-700 dark:text-slate-200 max-w-[140px] sm:max-w-[260px]">
                {activeSession.title}
              </span>
              <span className="hidden sm:inline text-slate-400">·</span>
              <span className="hidden sm:inline font-mono text-[11px] text-slate-500">
                {activeSession.deliveryMode === 'exam' ? 'Exam Mode (Locked)' : 'Tutor Mode'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 font-mono font-semibold tabular-nums px-2 py-1 rounded-md ${
                  lowTimeWarning
                    ? 'bg-rose-100 text-[#9F1239] dark:bg-rose-950/60 dark:text-rose-300'
                    : 'bg-slate-100 text-[#0B1F3A] dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{formatClock(remainingSeconds)}</span>
              </span>

              <button
                type="button"
                onClick={() => setNavGridOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 min-h-[36px] cursor-pointer"
              >
                <Grid className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Navigator</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(true)}
                className="rounded-lg bg-[#9F1239] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#881337] min-h-[36px] cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>

          {/* Slim progress bar */}
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-[#0B1F3A] dark:bg-rose-500 transition-all"
              style={{ width: `${Math.round((answeredCount / Math.max(1, totalCount)) * 100)}%` }}
            />
          </div>

          {/* Collapsible Question Navigation Grid */}
          {navGridOpen && (
            <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="font-mono tabular-nums">
                  Answered {answeredCount}/{totalCount} · Flagged {activeSession.flaggedIds.length} ·
                  Unanswered {unansweredCount}
                </span>
                <button
                  type="button"
                  onClick={() => setNavGridOpen(false)}
                  className="text-[#9F1239] dark:text-rose-400 font-semibold cursor-pointer"
                >
                  Hide Grid
                </button>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                {activeSession.questionIds.map((id, idx) => {
                  const answered = typeof activeSession.selectedDisplayAnswers[id] === 'number';
                  const flagged = activeSession.flaggedIds.includes(id);
                  const withdrawn = activeSession.withdrawnQuestionIds.includes(id);
                  const current = idx === activeSession.currentIndex;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleNavigateQuestion(idx)}
                      className={`relative rounded-md py-2 text-xs font-mono font-semibold tabular-nums transition-colors min-h-[40px] cursor-pointer ${
                        current
                          ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                          : withdrawn
                          ? 'bg-slate-200 text-slate-500 line-through dark:bg-slate-800'
                          : answered
                          ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800'
                          : 'bg-slate-50 text-slate-700 border border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {idx + 1}
                      {flagged && (
                        <span
                          aria-label="Flagged"
                          className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-amber-500"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Submission Confirmation Dialog */}
        {confirmSubmitOpen && (
          <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/90 dark:bg-amber-950/40 p-4 space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-amber-950 dark:text-amber-100">
                  Confirm Final Examination Submission
                </p>
                <p className="text-amber-900 dark:text-amber-200">
                  You have answered <strong className="font-mono">{answeredCount}/{totalCount}</strong>{' '}
                  questions ({unansweredCount} unanswered, {activeSession.flaggedIds.length} flagged).
                  Once submitted, answers are locked and full explanations &amp; specialist annotations
                  will be revealed.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={submittingExam}
                onClick={() => void handleSubmitExam(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#881337] disabled:opacity-50 min-h-[44px] cursor-pointer"
              >
                {submittingExam && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Submit &amp; Grade Examination</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 min-h-[44px] cursor-pointer"
              >
                Continue Reviewing
              </button>
            </div>
          </div>
        )}

        {activeSession.isAdminPreview && (
          <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-2 text-xs text-amber-950 dark:text-amber-200">
            <strong>Admin Preview Session:</strong> Testing unpublished Phase 3C complete drafts via
            server-verified session security. Preview attempts are not logged to learner analytics.
          </div>
        )}

        {isWithdrawn && (
          <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 p-4 text-xs text-rose-950 dark:text-rose-200 flex items-start gap-2.5">
            <ShieldAlert className="h-4 w-4 text-[#9F1239] shrink-0 mt-0.5" />
            <div>
              <strong>Question Withdrawn Mid-Examination:</strong> This ECG item has been withdrawn
              by specialist governance and is automatically excluded from scoring. Proceed to the next
              question.
            </div>
          </div>
        )}

        {/* Collapsible Clinical Vignette Card */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30]">
          <button
            type="button"
            onClick={() => setVignetteExpanded((v) => !v)}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left min-h-[44px] cursor-pointer"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono font-bold text-[#0B1F3A] dark:text-white">
                {currentQuestionItem.ecgCaseCode}
              </span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600 dark:text-slate-300">
                {currentQuestionItem.difficulty}
              </span>
              <span className="text-slate-400">·</span>
              <span className="uppercase font-mono text-[11px] text-slate-500">
                {currentQuestionItem.ecgDomain}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <span>{vignetteExpanded ? 'Hide Vignette' : 'Show Vignette'}</span>
              {vignetteExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
          </button>

          {vignetteExpanded && (
            <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3.5 space-y-3 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                {ECG_SIMULATED_SCENARIO_DISCLOSURE}
              </p>
              <p className="whitespace-pre-line">
                {currentQuestionItem.sanitized.clinicalVignette.replace(
                  ECG_SIMULATED_SCENARIO_DISCLOSURE,
                  ''
                ).trim()}
              </p>
              {currentQuestionItem.sanitized.investigations.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px] border-t border-slate-100 dark:border-slate-800">
                    <thead>
                      <tr className="text-slate-500">
                        <th className="py-1.5 pr-3 font-medium">Investigation</th>
                        <th className="py-1.5 pr-3 font-medium font-mono">SI Value</th>
                        <th className="py-1.5 font-medium font-mono">Reference</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                      {currentQuestionItem.sanitized.investigations.map((inv, i) => (
                        <tr key={i}>
                          <td className="py-1.5 pr-3">{inv.parameter}</td>
                          <td className="py-1.5 pr-3 font-mono tabular-nums font-semibold">
                            {inv.siValue}
                          </td>
                          <td className="py-1.5 font-mono text-slate-500">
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

        {/* Full-Width Interactive 12-Lead ECG Viewer (Strictly Zero Spoilers during Exam Mode) */}
        <InteractiveEcgViewer
          waveform={waveform}
          loading={loadingWaveform}
          errorMessage={waveformError}
          annotations={
            tutorReveal
              ? annotationsByCaseId[currentQuestionItem.linkedEcgCaseId] || []
              : currentQuestionItem.sanitized.nonSpoilerAnnotations
          }
          learnerMode={true}
          answerSubmitted={Boolean(tutorReveal)}
          isDarkTheme={isDarkTheme}
          onCaliperMeasured={setLatestCaliper}
        />

        {/* ECG Calculators Strip */}
        <EcgCalculatorsPanel latestCaliper={latestCaliper} />

        {/* Optional Measurement Input if Measurement Challenge Question */}
        {currentQuestionItem.sanitized.measurementChallengePrompt && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[#0B1F3A] dark:text-white">
                Calibrated Measurement Input (
                {currentQuestionItem.sanitized.measurementChallengePrompt.targetLead})
              </span>
              {latestCaliper && (
                <button
                  type="button"
                  onClick={() => {
                    const param = currentQuestionItem.sanitized.measurementChallengePrompt?.parameter;
                    if (param === 'heart_rate' && latestCaliper.calculatedHeartRateBpm) {
                      handleSetMeasurementInput(String(Math.round(latestCaliper.calculatedHeartRateBpm)));
                    } else if (param === 'st_deviation' || param === 'wave_amplitude') {
                      handleSetMeasurementInput(latestCaliper.signedVoltageMv.toFixed(2));
                    } else {
                      handleSetMeasurementInput(String(Math.round(latestCaliper.deltaTimeMs)));
                    }
                  }}
                  className="font-semibold text-[#9F1239] dark:text-rose-400 hover:underline cursor-pointer"
                >
                  Transfer Latest Caliper Value
                </button>
              )}
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              {currentQuestionItem.sanitized.measurementChallengePrompt.instruction}
            </p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                value={
                  typeof activeSession.measurementInputs[qId] === 'number'
                    ? String(activeSession.measurementInputs[qId])
                    : ''
                }
                onChange={(e) => handleSetMeasurementInput(e.target.value)}
                placeholder={`Enter value in ${currentQuestionItem.sanitized.measurementChallengePrompt.unit}`}
                className="w-48 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs min-h-[44px]"
              />
              <span className="font-mono text-slate-500">
                {currentQuestionItem.sanitized.measurementChallengePrompt.unit}
              </span>
            </div>
          </section>
        )}

        {/* Best-of-Five Options (Randomized Order from Server) */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Select the Single Best Answer
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Confidence:</span>
              {(['low', 'medium', 'high'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSetConfidence(lvl)}
                  className={`rounded px-2 py-1 text-[11px] font-medium capitalize cursor-pointer ${
                    currentConfidence === lvl
                      ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {currentQuestionItem.sanitized.options.map((optText, displayIdx) => {
              const letter = String.fromCharCode(65 + displayIdx);
              const isSelected = selectedDisplayIdx === displayIdx;
              const isCorrectRevealed = tutorReveal && tutorReveal.correctDisplayIndex === displayIdx;
              const isWrongSelected =
                tutorReveal && isSelected && tutorReveal.correctDisplayIndex !== displayIdx;

              return (
                <button
                  key={displayIdx}
                  type="button"
                  disabled={isWithdrawn}
                  onClick={() => handleSelectDisplayOption(displayIdx)}
                  className={`w-full flex items-start gap-3 rounded-lg border px-3.5 py-3 text-left text-xs transition-colors min-h-[48px] cursor-pointer disabled:opacity-50 ${
                    isCorrectRevealed
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100'
                      : isWrongSelected
                      ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100'
                      : isSelected
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900 text-[#0B1F3A] dark:text-white'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50/70 dark:hover:bg-slate-900/50 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-mono font-bold shrink-0 mt-0.5">{letter}.</span>
                  <span className="leading-relaxed">{optText}</span>
                </button>
              );
            })}
          </div>

          {/* Tutor Mode Per-Question Reveal Action (Hidden in Exam Mode) */}
          {activeSession.deliveryMode === 'tutor' && !tutorReveal && (
            <div className="pt-2">
              <button
                type="button"
                disabled={selectedDisplayIdx === null || tutorRevealBusy}
                onClick={() => void handleTutorRevealCurrent()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 min-h-[44px] cursor-pointer"
              >
                {tutorRevealBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <Eye className="h-3.5 w-3.5" />
                <span>Check Answer &amp; Reveal Tutor Explanation</span>
              </button>
            </div>
          )}

          {/* Tutor Mode Post-Check Explanation */}
          {tutorReveal && (
            <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-4 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-semibold">
                {tutorReveal.status === 'correct' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-[#9F1239]" />
                )}
                <span className="text-[#0B1F3A] dark:text-white">{tutorReveal.title}</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {tutorReveal.correctAnswerExplanation}
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong>Examination Pearl:</strong> {tutorReveal.examinationPearl}
              </p>
            </div>
          )}

          {/* Optional Structured Interpretation Worksheet Toggle */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleToggleFlagCurrent}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium min-h-[44px] cursor-pointer ${
                  isFlagged
                    ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{isFlagged ? 'Flagged for Review' : 'Flag for Review'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowStructuredNotes((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 min-h-[44px] cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {showStructuredNotes ? 'Hide 17-Field Worksheet' : 'Open 17-Field Worksheet'}
                </span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeSession.currentIndex === 0}
                onClick={() => handleNavigateQuestion(activeSession.currentIndex - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 min-h-[44px] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              {activeSession.currentIndex < totalCount - 1 ? (
                <button
                  type="button"
                  onClick={() => handleNavigateQuestion(activeSession.currentIndex + 1)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white min-h-[44px] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="rounded-lg bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white min-h-[44px] cursor-pointer"
                >
                  Finish &amp; Submit
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Optional 17-Field Structured Worksheet (Strictly No Reveal in Exam Mode) */}
        {showStructuredNotes && (
          <EcgStructuredInterpretationForm
            value={structuredNotes}
            onChange={setStructuredNotes}
            onReset={() => setStructuredNotes({ ...EMPTY_STRUCTURED_ECG_INTERPRETATION })}
            revealed={Boolean(tutorReveal)}
            specialistInterpretation={tutorReveal?.structuredEcgInterpretation}
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW B: POST-EXAMINATION RESULTS DASHBOARD (SECTION 11)
  // =========================================================================
  if (completedResult) {
    const incorrectIds = completedResult.itemResults
      .filter((i) => i.status === 'incorrect' || i.status === 'unanswered')
      .map((i) => i.questionId);
    const filteredItems = completedResult.itemResults.filter((item) => {
      if (reviewFilter === 'incorrect') {
        return item.status === 'incorrect' || item.status === 'unanswered';
      }
      if (reviewFilter === 'flagged') {
        return completedFlaggedIds.includes(item.questionId);
      }
      return true;
    });

    return (
      <div className="space-y-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-medium text-[#9F1239] dark:text-rose-400">
                Post-Examination Performance Summary · {completedResult.title}
              </p>
              <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0B1F3A] dark:text-white">
                {completedResult.percentageScore !== null
                  ? `${completedResult.percentageScore}% Practice Score`
                  : 'No Scored Questions'}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {completedResult.disclaimer}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {incorrectIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const retryCfg = createDefaultEcgExamConfig('adaptive_revision');
                    retryCfg.title = `Retry Incorrect (${incorrectIds.length} ECGs)`;
                    retryCfg.questionCount = incorrectIds.length;
                    setPriorityIdsForNextLaunch(incorrectIds);
                    setCompletedResult(null);
                    void handleStartExam(retryCfg);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3.5 py-2 text-xs font-semibold text-white min-h-[40px] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retry Incorrect ({incorrectIds.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setCompletedResult(null)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-h-[40px] cursor-pointer"
              >
                Back to Examination Centre
              </button>
            </div>
          </div>

          {/* Core Numerical KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs font-mono">
            <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
              <div className="text-slate-500">Total Items</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {completedResult.totalQuestions}
              </div>
            </div>
            <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
              <div className="text-slate-500">Correct</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                {completedResult.correctCount}
              </div>
            </div>
            <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
              <div className="text-slate-500">Incorrect</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-[#9F1239] dark:text-rose-400">
                {completedResult.incorrectCount}
              </div>
            </div>
            <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
              <div className="text-slate-500">Unanswered</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-amber-700 dark:text-amber-400">
                {completedResult.unansweredCount}
              </div>
            </div>
            <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
              <div className="text-slate-500">Time Taken</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {formatClock(completedResult.totalTimeSec)}
              </div>
            </div>
            <div className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3">
              <div className="text-slate-500">Avg / Question</div>
              <div className="mt-0.5 text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                {completedResult.averageTimePerQuestionSec}s
              </div>
            </div>
          </div>

          {completedResult.withdrawnCount > 0 && (
            <p className="text-xs text-amber-800 dark:text-amber-300">
              Note: {completedResult.withdrawnCount} question(s) withdrawn mid-exam were safely
              excluded from the denominator ({completedResult.scoredQuestions} scored items).
            </p>
          )}

          {/* Category / Difficulty / Domain Breakdowns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            {[
              { heading: 'By ECG Category', rows: completedResult.byCategory },
              { heading: 'By Difficulty', rows: completedResult.byDifficulty },
              { heading: 'By Assessment Domain', rows: completedResult.byDomain },
            ].map((block) => (
              <div
                key={block.heading}
                className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2"
              >
                <h3 className="font-semibold text-[#0B1F3A] dark:text-white">{block.heading}</h3>
                {block.rows.length === 0 ? (
                  <p className="text-slate-500">No scored items in this breakdown.</p>
                ) : (
                  <ul className="space-y-1.5">
                    {block.rows.map((r) => (
                      <li key={r.label} className="flex items-center justify-between gap-2">
                        <span className="truncate text-slate-700 dark:text-slate-300">{r.label}</span>
                        <span className="font-mono tabular-nums shrink-0 text-slate-600 dark:text-slate-400">
                          {r.accuracyPct !== null ? `${r.accuracyPct}%` : '—'} ({r.correct}/{r.attempted})
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {completedResult.frequentlyMissedFindings.length > 0 && (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 text-xs space-y-1.5">
              <h3 className="font-semibold text-[#0B1F3A] dark:text-white">
                Frequently Missed ECG Findings in This Sitting
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                {completedResult.frequentlyMissedFindings
                  .map((f) => `${f.label} (${f.missedCount}/${f.totalCount} missed)`)
                  .join(' · ')}
              </p>
            </div>
          )}
        </section>

        {/* Detailed Question-by-Question Review */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              Detailed ECG Answer &amp; Guideline Review
            </h3>
            <div className="flex items-center gap-1.5 text-xs">
              {(['all', 'incorrect', 'flagged'] as const).map((flt) => (
                <button
                  key={flt}
                  type="button"
                  onClick={() => setReviewFilter(flt)}
                  className={`rounded-lg px-3 py-1.5 font-medium capitalize cursor-pointer ${
                    reviewFilter === flt
                      ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                      : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {flt}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <p className="text-xs text-slate-500">No items match the selected review filter.</p>
          ) : (
            <div className="space-y-3">
              {filteredItems.map((item, idx) => {
                const isOpen = expandedReviewId === item.questionId;
                const comparison = item.guidelineComparisonId
                  ? CARDIOLOGY_GUIDELINE_COMPARISONS.find((c) => c.id === item.guidelineComparisonId)
                  : undefined;

                return (
                  <article
                    key={item.questionId}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedReviewId(isOpen ? null : item.questionId)
                      }
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-xs hover:bg-slate-50/70 dark:hover:bg-slate-900/40 cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.status === 'correct' ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                        ) : item.status === 'withdrawn' ? (
                          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
                        ) : (
                          <XCircle className="h-4 w-4 text-[#9F1239] shrink-0" />
                        )}
                        <span className="font-mono font-semibold text-slate-500 shrink-0">
                          #{idx + 1} · {item.ecgCaseCode}
                        </span>
                        <span className="truncate font-semibold text-[#0B1F3A] dark:text-white">
                          {item.title}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-500 shrink-0">
                        {item.timeSpentSec}s
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-100 dark:border-slate-800 p-4 space-y-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500">
                          <span>
                            {item.ecgCategory} · {item.difficulty} · {item.guidelineFramework}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => void toggleQuestionBookmark(item.questionId, 'Arrhythmias')}
                              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#9F1239] cursor-pointer"
                            >
                              <Bookmark className="h-3.5 w-3.5" />
                              <span>Bookmark</span>
                            </button>
                            <button
                              type="button"
                              disabled={savedFlashcardIds[item.questionId]}
                              onClick={() => {
                                void createFlashcardFromQuestion({
                                  topic: 'Arrhythmias',
                                  subtopic: item.ecgCategory,
                                  front: `${item.ecgCaseCode}: ${item.title} — key ECG findings & clinical action?`,
                                  answer: `${item.correctAnswerExplanation} Pearl: ${item.examinationPearl}`,
                                  guidelineAnchor: item.guidelineReferences[0]?.title,
                                  sourceQuestionId: item.questionId,
                                });
                                setSavedFlashcardIds((prev) => ({ ...prev, [item.questionId]: true }));
                              }}
                              className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] dark:text-rose-400 hover:underline disabled:opacity-50 cursor-pointer"
                            >
                              <Sparkles className="h-3.5 w-3.5" />
                              <span>
                                {savedFlashcardIds[item.questionId]
                                  ? 'Flashcard Saved'
                                  : 'Create Flashcard'}
                              </span>
                            </button>
                          </div>
                        </div>

                        <p>
                          <strong className="text-[#0B1F3A] dark:text-white">
                            Specialist Explanation:
                          </strong>{' '}
                          {item.correctAnswerExplanation}
                        </p>

                        {item.measurementEvaluation && (
                          <div className="rounded-lg bg-slate-50 dark:bg-slate-900/60 p-3 font-mono text-[11px]">
                            Measurement: {item.measurementEvaluation.learnerValue}{' '}
                            {item.measurementEvaluation.unit} (Reference:{' '}
                            {item.measurementEvaluation.referenceValue ?? 'Pending validation'} ±{' '}
                            {item.measurementEvaluation.toleranceAbs} {item.measurementEvaluation.unit})
                            — {item.measurementEvaluation.explanation}
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div className="rounded-lg bg-slate-50 dark:bg-slate-900/40 p-3">
                            <strong className="text-[#0B1F3A] dark:text-white">
                              Examination Pearl:
                            </strong>{' '}
                            {item.examinationPearl}
                          </div>
                          <div className="rounded-lg bg-slate-50 dark:bg-slate-900/40 p-3">
                            <strong className="text-[#0B1F3A] dark:text-white">
                              Common Trap:
                            </strong>{' '}
                            {item.commonExaminationTrap}
                          </div>
                        </div>

                        {comparison && <GuidelineComparisonCard comparison={comparison} />}

                        {item.guidelineReferences.length > 0 && (
                          <div className="pt-1 space-y-1">
                            <div className="font-semibold text-[#0B1F3A] dark:text-white">
                              Verified Guideline References:
                            </div>
                            <ul className="space-y-1 text-[11px]">
                              {item.guidelineReferences.map((ref) => (
                                <li key={ref.id}>
                                  <a
                                    href={ref.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#9F1239] dark:text-rose-400 hover:underline"
                                  >
                                    {ref.organization} ({ref.year}) — {ref.title}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {item.trialReferenceIds.length > 0 && (
                          <div className="text-[11px] text-slate-500">
                            <strong>Landmark Trials:</strong>{' '}
                            {item.trialReferenceIds
                              .map((tid) => CARDIOLOGY_TRIAL_BY_ID[tid]?.name || tid)
                              .join(' · ')}
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // =========================================================================
  // VIEW C: ECG EXAMINATION CENTRE LOBBY (ALL 14 MODES + CONFIGURATION)
  // =========================================================================
  const selectedModeMeta = ECG_EXAM_MODE_BY_ID[config.modeId] || ECG_EXAM_MODE_BY_ID.standard_10;
  const effectiveMaxAvailable =
    isAdmin && adminPreviewMode
      ? config.domains.includes('measurement')
        ? 0
        : config.allowRepeatAssetInTeachingMode
        ? draftCatalogCounts.completeDraftCount
        : 20
      : publishedEligibility.maxExamQuestionsAvailable;

  return (
    <div className="space-y-6">
      {/* Sub-view switcher for Exam Modes, Structured Viva, Daily Challenge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              { id: 'modes', label: 'Examination Modes (14)' },
              { id: 'viva', label: 'Structured ECG Viva' },
              { id: 'daily', label: 'Daily ECG Challenge' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubView(t.id)}
              className={`rounded-lg px-3.5 py-2 font-semibold min-h-[40px] cursor-pointer ${
                subView === t.id
                  ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                  : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {isAdmin && (
          <label className="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-200 cursor-pointer">
            <input
              type="checkbox"
              checked={adminPreviewMode}
              onChange={(e) => setAdminPreviewMode(e.target.checked)}
            />
            <span>
              Admin Preview: Test Unpublished Complete Drafts ({draftCatalogCounts.completeDraftCount})
            </span>
          </label>
        )}
      </div>

      {subView === 'viva' ? (
        <EcgStructuredVivaView
          isDarkTheme={isDarkTheme}
          publishedLearnerDocs={publishedLearnerDocs}
          adminPreviewMode={Boolean(isAdmin && adminPreviewMode)}
        />
      ) : subView === 'daily' ? (
        <DailyEcgChallengeView
          isDarkTheme={isDarkTheme}
          publishedLearnerDocs={publishedLearnerDocs}
          adminPreviewMode={Boolean(isAdmin && adminPreviewMode)}
        />
      ) : (
        <>
          {/* Interrupted Session Resume Banner */}
          {resumableSession && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <p className="font-semibold text-amber-950 dark:text-amber-100">
                  Interrupted ECG Examination Ready to Resume: {resumableSession.title}
                </p>
                <p className="text-amber-900 dark:text-amber-200 font-mono tabular-nums">
                  Progress: {Object.keys(resumableSession.selectedDisplayAnswers).length}/
                  {resumableSession.questionIds.length} answered · Remaining clock:{' '}
                  {formatClock(computeRemainingSecondsFromDeadline(resumableSession.deadlineMs))}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResumeSession}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3.5 py-2 font-semibold text-white min-h-[40px] cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Resume Examination</span>
                </button>
                <button
                  type="button"
                  onClick={handleDiscardResumable}
                  className="rounded-lg border border-amber-400 dark:border-amber-700 px-3 py-2 font-medium text-amber-900 dark:text-amber-200 min-h-[40px] cursor-pointer"
                >
                  Discard
                </button>
              </div>
            </div>
          )}

          {/* Honest Practice Disclaimer + Real Published Pool Summary */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#9F1239] dark:text-rose-400">
                  Cardiology Masterclass ECG Examination Centre · Educational Practice Assessments
                </p>
                <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0B1F3A] dark:text-white">
                  14 Specialist ECG Examination &amp; Challenge Modes
                </h2>
                <p className="mt-1 max-w-3xl text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  All modes are educational practice examinations calibrated for EECC and cardiology
                  fellowship preparation — not official EECC examination formats. Incomplete
                  measurement templates ({draftCatalogCounts.incompleteTemplateCount}) are strictly
                  excluded from scored examinations until specialist measurement validation is
                  completed.
                </p>
              </div>
              <div className="flex items-center gap-4 font-mono text-xs shrink-0">
                <div>
                  <div className="text-slate-500">Eligible Published</div>
                  <div className="text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {publishedEligibility.eligibleQuestions.length}
                  </div>
                </div>
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-800" />
                <div>
                  <div className="text-slate-500">Unique ECG Traces</div>
                  <div className="text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {publishedEligibility.uniqueRecordingCount}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* All 14 Mode Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ECG_EXAM_MODES.map((mode) => {
              const avail = modeAvailabilityMap[mode.id];
              const isSelected = config.modeId === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => selectMode(mode.id)}
                  className={`rounded-xl border p-4 text-left transition-colors space-y-2 cursor-pointer ${
                    isSelected
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] hover:bg-slate-50/60 dark:hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[#0B1F3A] dark:text-white">
                      {mode.label}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-slate-500 shrink-0">
                      {mode.targetQuestionCount === 1
                        ? '1 case'
                        : `${mode.targetQuestionCount} Qs`}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mode.description}
                  </p>
                  <div className="pt-1 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-500">
                      {mode.defaultTimed && mode.defaultDurationMinutes
                        ? `${mode.defaultDurationMinutes} min`
                        : 'Untimed'}
                    </span>
                    <span
                      className={
                        avail?.available
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }
                    >
                      {avail?.available
                        ? `${avail.uniqueRecordings} unique traces ready`
                        : 'Awaiting published pool'}
                    </span>
                  </div>
                </button>
              );
            })}
          </section>

          {/* Examination Configuration & Launch Panel (Section 3) */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Configure &amp; Launch: {selectedModeMeta.label}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Anti-repeat asset enforcement is active by default — recordings are never silently
                  duplicated to fill larger examination sizes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAdvancedConfig((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{showAdvancedConfig ? 'Hide Detailed Filters' : 'Customise Filters'}</span>
              </button>
            </div>

            {/* Primary Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Question Count
                </span>
                <select
                  value={config.questionCount}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      questionCount: Number(e.target.value),
                      durationMinutes: Math.max(5, Number(e.target.value) * 2),
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 min-h-[40px]"
                >
                  {[5, 10, 15, 20, 30, 50].map((n) => (
                    <option key={n} value={n}>
                      {n} questions
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Delivery Mode
                </span>
                <select
                  value={config.deliveryMode}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      deliveryMode: e.target.value as 'exam' | 'tutor',
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 min-h-[40px]"
                >
                  <option value="exam">Examination Mode (Answers locked until submit)</option>
                  <option value="tutor">Tutor Mode (Per-question reveal after answer)</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Timer Setting
                </span>
                <select
                  value={config.timed ? 'timed' : 'untimed'}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, timed: e.target.value === 'timed' }))
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 min-h-[40px]"
                >
                  <option value="timed">Timed ({config.durationMinutes} min persisted clock)</option>
                  <option value="untimed">Untimed Practice</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Guideline Framework
                </span>
                <select
                  value={config.guidelineFramework}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      guidelineFramework: e.target.value as EcgExamGuidelineFilter,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 min-h-[40px]"
                >
                  <option value="ALL">All Frameworks</option>
                  <option value="ESC">ESC Focus</option>
                  <option value="ACC/AHA">ACC/AHA Focus</option>
                  <option value="Mixed">Mixed Comparative</option>
                </select>
              </label>
            </div>

            {showAdvancedConfig && (
              <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">Difficulty</div>
                    <div className="space-y-1">
                      {CARDIOLOGY_DIFFICULTIES.map((diff) => (
                        <label key={diff} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={config.difficulties.includes(diff)}
                            onChange={() => handleToggleDifficulty(diff)}
                          />
                          <span>{diff}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">
                      Assessment Domain
                    </div>
                    <div className="space-y-1">
                      {(
                        [
                          ['diagnosis', 'Diagnosis & Pattern Interpretation'],
                          ['measurement', 'ECG Measurements (Validated Only)'],
                          ['management', 'Clinical Management & Guidelines'],
                        ] as [EcgQuestionDomain, string][]
                      ).map(([dom, lbl]) => (
                        <label key={dom} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={config.domains.includes(dom)}
                            onChange={() => handleToggleDomain(dom)}
                          />
                          <span>{lbl}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block space-y-1">
                      <span className="font-semibold text-[#0B1F3A] dark:text-white">
                        Learner History Filter
                      </span>
                      <select
                        value={config.statusFilter}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            statusFilter: e.target.value as EcgExamQuestionStatusFilter,
                          }))
                        }
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
                      >
                        <option value="all">All Eligible Questions</option>
                        <option value="incorrect">Previously Incorrect Only</option>
                        <option value="unanswered">Unanswered Only</option>
                        <option value="bookmarked">Bookmarked Only</option>
                      </select>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={config.allowRepeatAssetInTeachingMode}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            allowRepeatAssetInTeachingMode: e.target.checked,
                          }))
                        }
                      />
                      <span>Structured Teaching Mode (allow multiple questions per ECG)</span>
                    </label>
                  </div>
                </div>

                {/* Multi-category selector */}
                <div className="space-y-1.5">
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">
                    ECG Clinical Categories (leave empty for balanced all-category exam)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
                    {ECG_PILOT_CATEGORIES.filter((c) => c !== 'Other / Uncategorised').map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={config.selectedCategories.includes(cat)}
                          onChange={() => handleToggleCategory(cat)}
                        />
                        <span className="truncate">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {examError && (
              <div className="rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 p-3 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-[#9F1239] shrink-0 mt-0.5" />
                <span>{examError}</span>
              </div>
            )}

            {/* Pre-start Eligibility Counter & Launch CTA */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                {effectiveMaxAvailable === 0 ? (
                  <p className="flex items-center gap-1.5 font-medium text-[#0B1F3A] dark:text-white">
                    <ShieldCheck className="h-4 w-4 text-[#9F1239] shrink-0" />
                    <span>
                      0 eligible published clinical ECG questions match this configuration yet.
                      Specialist review and dual-publication are required in Admin Portal.
                    </span>
                  </p>
                ) : (
                  <p className="font-mono tabular-nums">
                    Ready to launch up to{' '}
                    <strong>{Math.min(config.questionCount, effectiveMaxAvailable)}</strong>{' '}
                    question(s) from <strong>{effectiveMaxAvailable}</strong> eligible unique
                    recording slot(s)
                    {config.questionCount > effectiveMaxAvailable
                      ? ` (requested ${config.questionCount} capped honestly at real pool size)`
                      : ''}
                    .
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={effectiveMaxAvailable === 0 || startingExam}
                onClick={() => void handleStartExam()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 min-h-[44px] cursor-pointer"
              >
                {startingExam ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                <span>Start ECG Examination</span>
              </button>
            </div>
          </section>

          {/* Past Completed Examination History */}
          {examHistory.length > 0 && (
            <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-3">
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Recent Completed ECG Practice Examinations
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                {examHistory.slice(0, 6).map((h) => (
                  <div
                    key={h.sessionId}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-semibold text-[#0B1F3A] dark:text-white">
                        {h.title}
                      </span>{' '}
                      <span className="text-slate-400">·</span>{' '}
                      <span className="font-mono text-[11px] text-slate-500">
                        {new Date(h.submittedAtMs || h.updatedAtMs).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span>
                        {h.resultSummary?.percentageScore !== null &&
                        h.resultSummary?.percentageScore !== undefined
                          ? `${h.resultSummary.percentageScore}% (${h.resultSummary.correctCount}/${h.resultSummary.scoredQuestions})`
                          : 'Submitted'}
                      </span>
                      {h.resultSummary && (
                        <button
                          type="button"
                          onClick={() => {
                            setCompletedFlaggedIds(h.flaggedIds);
                            setCompletedResult(h.resultSummary!);
                          }}
                          className="text-[#9F1239] dark:text-rose-400 font-semibold hover:underline cursor-pointer"
                        >
                          Review
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};
