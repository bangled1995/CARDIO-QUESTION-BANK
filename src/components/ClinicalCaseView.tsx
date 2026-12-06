import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Eye,
  FileText,
  HelpCircle,
  Layers,
  Loader2,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  ESENEPH_TOPICS,
  type CaseAttempt,
  type CaseExaminerEvaluation,
  type CaseStageTurn,
  type ClinicalCase,
  type QuestionDifficulty,
} from '../types/nephrology';
import {
  aggregateCaseRubric,
  AI_EXAMINER_DISCLAIMER,
  EMPTY_RUBRIC,
  RUBRIC_DIMENSIONS,
  sanitizeClinicalInputForAi,
} from '../utils/caseExaminer';

interface StageApiError {
  message: string;
  status?: number;
  retryable: boolean;
}

const DIFFICULTY_OPTIONS: QuestionDifficulty[] = [
  'Intermediate',
  'Advanced',
  'Expert / Consultant',
];

function formatCaseStatusLabel(
  clinicalCase: ClinicalCase,
  attempt?: CaseAttempt
): { label: string; tone: 'idle' | 'progress' | 'done' } {
  if (!attempt) return { label: 'Not started', tone: 'idle' };
  if (attempt.status === 'completed') {
    return {
      label:
        attempt.overallScore > 0
          ? `Completed · ${attempt.overallScore}%`
          : 'Completed',
      tone: 'done',
    };
  }
  return {
    label: `In Progress · Stage ${attempt.unlockedStage}/${clinicalCase.stages.length}`,
    tone: 'progress',
  };
}

export function ClinicalCaseView() {
  const {
    user,
    isAdmin,
    clinicalCases,
    allClinicalCasesForAdmin,
    caseAttempts,
    caseLaunchId,
    clearCaseLaunchId,
    saveCaseAttempt,
    resetCaseAttempt,
    saveCustomClinicalCase,
    deleteCustomClinicalCase,
    generateAiFlashcardsFromFeedback,
    guidelines,
    trials,
    uploadedDocuments,
    dashboardStats,
  } = useStudy();

  const [selectedCaseId, setSelectedCaseId] = useState<string>(() => {
    return clinicalCases[0]?.id || 'case_mn_pla2r';
  });

  // Active case state (hydrated from caseAttempts and persisted back)
  const [unlockedStage, setUnlockedStage] = useState<number>(1);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [revealedStages, setRevealedStages] = useState<number[]>([]);
  const [stageThreads, setStageThreads] = useState<Record<string, CaseStageTurn[]>>({});
  const [stageDrafts, setStageDrafts] = useState<Record<string, string>>({});
  const [caseStatus, setCaseStatus] = useState<'in_progress' | 'completed'>('in_progress');

  const [evaluatingStage, setEvaluatingStage] = useState<number | null>(null);
  const [stageErrors, setStageErrors] = useState<Record<number, StageApiError>>({});
  const [genError, setGenError] = useState<StageApiError | null>(null);
  const [adminStatusMsg, setAdminStatusMsg] = useState<string | null>(null);
  const [turnCardStatus, setTurnCardStatus] = useState<
    Record<string, { loading?: boolean; msg?: string; error?: string }>
  >({});

  // Concurrency locks to prevent duplicate concurrent Gemini API calls
  const inFlightDiscussRef = useRef(false);
  const inFlightGenerateRef = useRef(false);
  const hydratedAttemptRef = useRef<string>('');
  const dirtyDraftRef = useRef<boolean>(false);
  const draftSaveTimerRef = useRef<number | null>(null);

  // Admin AI Case Generator & Review state
  const [genTopic, setGenTopic] = useState<string>('Membranous nephropathy');
  const [genDifficulty, setGenDifficulty] = useState<QuestionDifficulty>('Advanced');
  const [genFocus, setGenFocus] = useState<string>('');
  const [generatingCase, setGeneratingCase] = useState(false);
  const [reviewNotesMap, setReviewNotesMap] = useState<Record<string, string>>({});
  const [expandedDraftId, setExpandedDraftId] = useState<string | null>(null);
  const [savingReviewId, setSavingReviewId] = useState<string | null>(null);

  const availableCases = useMemo(() => {
    if (isAdmin) {
      const seen = new Set(clinicalCases.map((c) => c.id));
      const drafts = allClinicalCasesForAdmin.filter((c) => !seen.has(c.id));
      return [...clinicalCases, ...drafts];
    }
    return clinicalCases;
  }, [allClinicalCasesForAdmin, clinicalCases, isAdmin]);

  const activeCase =
    availableCases.find((c) => c.id === selectedCaseId) ??
    clinicalCases[0] ??
    availableCases[0];

  // Handle cross-module case launch (from Dashboard or Weakness Tracker)
  useEffect(() => {
    if (caseLaunchId) {
      setSelectedCaseId(caseLaunchId);
      dirtyDraftRef.current = false;
      hydratedAttemptRef.current = '';
      setStageErrors({});
      clearCaseLaunchId();
    }
  }, [caseLaunchId, clearCaseLaunchId]);

  // Hydrate case progress when switching cases or when saved attempt arrives from Firestore/guest storage
  useEffect(() => {
    if (!activeCase) return;
    const saved = caseAttempts[activeCase.id];
    const signature = saved
      ? `${activeCase.id}:${saved.updatedAtMs}:${saved.unlockedStage}:${saved.status}:${Object.keys(saved.stageThreads || {}).length}`
      : `${activeCase.id}:empty`;

    if (hydratedAttemptRef.current === signature) return;
    // Avoid clobbering active typing for the same case if user has unsaved text edits
    if (dirtyDraftRef.current && hydratedAttemptRef.current.startsWith(`${activeCase.id}:`)) {
      return;
    }

    hydratedAttemptRef.current = signature;
    if (saved) {
      setUnlockedStage(Math.max(1, saved.unlockedStage || 1));
      setCompletedStages(Array.isArray(saved.completedStages) ? saved.completedStages : []);
      setRevealedStages(Array.isArray(saved.revealedStages) ? saved.revealedStages : []);
      setStageThreads(saved.stageThreads || {});
      setStageDrafts(saved.stageDrafts || {});
      setCaseStatus(saved.status === 'completed' ? 'completed' : 'in_progress');
    } else {
      setUnlockedStage(1);
      setCompletedStages([]);
      setRevealedStages([]);
      setStageThreads({});
      setStageDrafts({});
      setCaseStatus('in_progress');
    }
  }, [activeCase, caseAttempts]);

  const persistProgress = useCallback(
    async (overrides?: {
      unlockedStage?: number;
      completedStages?: number[];
      revealedStages?: number[];
      stageThreads?: Record<string, CaseStageTurn[]>;
      stageDrafts?: Record<string, string>;
      status?: 'in_progress' | 'completed';
    }) => {
      if (!activeCase) return;
      const nextUnlocked = overrides?.unlockedStage ?? unlockedStage;
      const nextCompleted = overrides?.completedStages ?? completedStages;
      const nextRevealed = overrides?.revealedStages ?? revealedStages;
      const nextThreads = overrides?.stageThreads ?? stageThreads;
      const nextDrafts = overrides?.stageDrafts ?? stageDrafts;
      const nextStatus = overrides?.status ?? caseStatus;

      const rubricScores = aggregateCaseRubric(nextThreads);
      await saveCaseAttempt({
        caseId: activeCase.id,
        caseTitle: activeCase.title,
        topic: activeCase.topic,
        difficulty: activeCase.difficulty,
        unlockedStage: nextUnlocked,
        completedStages: nextCompleted,
        revealedStages: nextRevealed,
        stageThreads: nextThreads,
        stageDrafts: nextDrafts,
        rubricScores,
        overallScore: rubricScores.weightedTotal,
        learningObjectives: activeCase.learningObjectives || [],
        status: nextStatus,
      });
    },
    [
      activeCase,
      caseStatus,
      completedStages,
      revealedStages,
      saveCaseAttempt,
      stageDrafts,
      stageThreads,
      unlockedStage,
    ]
  );

  // Clean up debounce timer on unmount
  useEffect(() => {
    return () => {
      if (draftSaveTimerRef.current) {
        window.clearTimeout(draftSaveTimerRef.current);
      }
    };
  }, []);

  const selectCase = (caseId: string) => {
    if (draftSaveTimerRef.current) {
      window.clearTimeout(draftSaveTimerRef.current);
      draftSaveTimerRef.current = null;
    }
    dirtyDraftRef.current = false;
    hydratedAttemptRef.current = '';
    setSelectedCaseId(caseId);
    setStageErrors({});
    setGenError(null);
  };

  const handleDraftChange = (stageNum: number, value: string) => {
    const key = String(stageNum);
    dirtyDraftRef.current = true;
    const nextDrafts = { ...stageDrafts, [key]: value };
    setStageDrafts(nextDrafts);

    if (draftSaveTimerRef.current) {
      window.clearTimeout(draftSaveTimerRef.current);
    }
    draftSaveTimerRef.current = window.setTimeout(() => {
      const hasExisting = Boolean(caseAttempts[activeCase.id]);
      if (hasExisting || value.trim().length > 0) {
        void persistProgress({ stageDrafts: nextDrafts }).then(() => {
          dirtyDraftRef.current = false;
        });
      }
    }, 600);
  };

  const handleDraftBlur = (stageNum: number) => {
    const key = String(stageNum);
    if (!dirtyDraftRef.current) return;
    if (draftSaveTimerRef.current) {
      window.clearTimeout(draftSaveTimerRef.current);
      draftSaveTimerRef.current = null;
    }
    const val = stageDrafts[key] || '';
    if (caseAttempts[activeCase.id] || val.trim().length > 0) {
      void persistProgress({ stageDrafts }).then(() => {
        dirtyDraftRef.current = false;
      });
    }
  };

  const handleRestartCase = async () => {
    if (!activeCase) return;
    if (draftSaveTimerRef.current) {
      window.clearTimeout(draftSaveTimerRef.current);
      draftSaveTimerRef.current = null;
    }
    dirtyDraftRef.current = false;
    hydratedAttemptRef.current = `${activeCase.id}:empty`;
    setUnlockedStage(1);
    setCompletedStages([]);
    setRevealedStages([]);
    setStageThreads({});
    setStageDrafts({});
    setCaseStatus('in_progress');
    setStageErrors({});
    await resetCaseAttempt(activeCase.id);
  };

  const handleEvaluateStage = async (stageNum: number) => {
    if (!activeCase || inFlightDiscussRef.current || evaluatingStage !== null) return;

    const stage = activeCase.stages.find((s) => s.stageNumber === stageNum);
    if (!stage) return;

    const stageKey = String(stageNum);
    const rawResponse = stageDrafts[stageKey] || '';
    const cleanedResponse = sanitizeClinicalInputForAi(rawResponse);
    if (cleanedResponse.length < 5) {
      setStageErrors((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Enter at least a brief clinical interpretation before requesting AI Examiner review.',
          retryable: false,
        },
      }));
      return;
    }

    if (!user || !user.emailVerified) {
      setStageErrors((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Please sign in with your Google account (top right) to submit reasoning for AI Examiner review. Your written response is preserved, or you can use Reveal Examiner Reasoning & Continue.',
          status: 401,
          retryable: false,
        },
      }));
      return;
    }

    inFlightDiscussRef.current = true;
    setEvaluatingStage(stageNum);
    setStageErrors((prev) => {
      const next = { ...prev };
      delete next[stageNum];
      return next;
    });

    const revealedSoFar = activeCase.stages
      .filter((s) => s.stageNumber <= stageNum)
      .map((s) => `Stage ${s.stageNumber} (${s.title}): ${s.revealedData}`)
      .join('\n');

    const existingTurns = stageThreads[stageKey] || [];
    const latestTurn =
      existingTurns.length > 0 ? existingTurns[existingTurns.length - 1] : undefined;

    const priorTurnsPayload = existingTurns.map((t) => ({
      turnNumber: t.turnNumber,
      learnerResponse: t.learnerResponse,
      examinerFollowUpPrompt: t.examinerFollowUpPrompt,
    }));

    const requestKey = `discuss_${activeCase.id}_s${stageNum}_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;

    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/cases/discuss', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          caseId: activeCase.id,
          caseTitle: activeCase.title,
          topic: activeCase.topic,
          stageNumber: stage.stageNumber,
          stageTitle: stage.title,
          stagePrompt: stage.prompt,
          clinicalContext: `${activeCase.patientSummary}\n${revealedSoFar}`,
          traineeResponse: cleanedResponse,
          priorTurns: priorTurnsPayload,
          expectedConcepts: stage.expectedConcepts,
          guidelineReference: activeCase.guidelineAnchor,
          customGuidelines: guidelines.filter((g) => g.isCustom),
          customTrials: trials.filter((t) => t.isCustom),
          uploadedDocs: uploadedDocuments,
          requestKey,
        }),
      });

      const data = (await res.json()) as Partial<CaseExaminerEvaluation> & {
        error?: string;
        retryable?: boolean;
      };

      if (!res.ok) {
        // Persist draft safely so nothing is lost on transient errors
        void persistProgress();
        setStageErrors((prev) => ({
          ...prev,
          [stageNum]: {
            message:
              data.error ||
              (res.status === 503 || res.status === 429
                ? 'The AI Examiner model is temporarily busy. Your written clinical reasoning and current stage are preserved—please click Retry AI Examiner Review shortly or Request Examiner Full Reasoning.'
                : `AI Examiner evaluation failed (HTTP ${res.status}). Your response is preserved.`),
            status: res.status,
            retryable: Boolean(data.retryable ?? (res.status === 503 || res.status === 429)),
          },
        }));
        return;
      }

      const evaluation = data as CaseExaminerEvaluation;
      const newTurn: CaseStageTurn = {
        turnNumber: existingTurns.length + 1,
        learnerResponse: cleanedResponse,
        examinerFollowUpPrompt: latestTurn?.evaluation.followUpQuestion || undefined,
        evaluation,
        submittedAtMs: Date.now(),
      };

      const nextThreads = {
        ...stageThreads,
        [stageKey]: [...existingTurns, newTurn],
      };

      // Clear draft ONLY on successful turn submission so follow-up textarea starts fresh
      const nextDrafts = { ...stageDrafts, [stageKey]: '' };
      dirtyDraftRef.current = false;

      const stageDone =
        Boolean(evaluation.stageMastered) || !evaluation.followUpQuestion;
      const nextCompleted = stageDone
        ? Array.from(new Set([...completedStages, stageNum]))
        : completedStages;

      // Never reveal modelReasoning automatically; advance stage ONLY when mastered/no follow-up or user clicks Continue
      let nextUnlocked = unlockedStage;
      if (stageDone && stageNum >= unlockedStage && stageNum < activeCase.stages.length) {
        nextUnlocked = stageNum + 1;
      }
      const nextStatus =
        stageDone && stageNum === activeCase.stages.length ? 'completed' : caseStatus;

      setStageThreads(nextThreads);
      setStageDrafts(nextDrafts);
      setCompletedStages(nextCompleted);
      setUnlockedStage(nextUnlocked);
      setCaseStatus(nextStatus);

      await persistProgress({
        unlockedStage: nextUnlocked,
        completedStages: nextCompleted,
        stageThreads: nextThreads,
        stageDrafts: nextDrafts,
        status: nextStatus,
      });
    } catch {
      void persistProgress();
      setStageErrors((prev) => ({
        ...prev,
        [stageNum]: {
          message:
            'Network connection interrupted while contacting the AI Examiner service. Your written clinical reasoning is preserved—click Retry AI Examiner Review or Request Examiner Full Reasoning.',
          retryable: true,
        },
      }));
    } finally {
      inFlightDiscussRef.current = false;
      setEvaluatingStage(null);
    }
  };

  const handleRequestFullReasoning = async (stageNum: number) => {
    if (!activeCase) return;
    const nextRevealed = Array.from(new Set([...revealedStages, stageNum]));
    const nextCompleted = Array.from(new Set([...completedStages, stageNum]));
    const nextUnlocked =
      stageNum >= unlockedStage && stageNum < activeCase.stages.length
        ? stageNum + 1
        : unlockedStage;
    const nextStatus =
      stageNum === activeCase.stages.length ? 'completed' : caseStatus;

    setRevealedStages(nextRevealed);
    setCompletedStages(nextCompleted);
    setUnlockedStage(nextUnlocked);
    setCaseStatus(nextStatus);

    await persistProgress({
      unlockedStage: nextUnlocked,
      completedStages: nextCompleted,
      revealedStages: nextRevealed,
      status: nextStatus,
    });
  };

  const handleContinueToNextStage = async (stageNum: number) => {
    if (!activeCase) return;
    const nextCompleted = Array.from(new Set([...completedStages, stageNum]));
    const isFinalStage = stageNum >= activeCase.stages.length;
    const nextUnlocked = isFinalStage
      ? unlockedStage
      : Math.max(unlockedStage, stageNum + 1);
    const nextStatus = isFinalStage ? 'completed' : caseStatus;

    setCompletedStages(nextCompleted);
    setUnlockedStage(nextUnlocked);
    setCaseStatus(nextStatus);

    await persistProgress({
      unlockedStage: nextUnlocked,
      completedStages: nextCompleted,
      status: nextStatus,
    });
  };

  const handleGenerateCustomCase = async () => {
    if (!isAdmin || !user || inFlightGenerateRef.current || generatingCase) return;

    inFlightGenerateRef.current = true;
    setGenError(null);
    setAdminStatusMsg(null);
    setGeneratingCase(true);

    const requestKey = `casegen_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/cases/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          topic: genTopic,
          difficulty: genDifficulty,
          clinicalFocus: sanitizeClinicalInputForAi(genFocus),
          customGuidelines: guidelines.filter((g) => g.isCustom),
          customTrials: trials.filter((t) => t.isCustom),
          uploadedDocs: uploadedDocuments,
          requestKey,
        }),
      });
      const data = (await res.json()) as ClinicalCase & {
        error?: string;
        retryable?: boolean;
      };
      if (!res.ok) {
        setGenError({
          message:
            data.error ||
            (res.status === 503 || res.status === 429
              ? 'The AI case generator is temporarily experiencing high demand. Verified clinical cases remain available below, or retry shortly.'
              : `Case generation failed (HTTP ${res.status}).`),
          status: res.status,
          retryable: Boolean(data.retryable ?? (res.status === 503 || res.status === 429)),
        });
        return;
      }

      const newDraft: ClinicalCase = {
        ...(data as ClinicalCase),
        isAiGenerated: true,
        isCustom: true,
        verificationStatus: 'AI-Generated Draft',
        published: false,
      };

      await saveCustomClinicalCase(newDraft);
      setAdminStatusMsg(
        `Saved "${newDraft.title}" to Firestore as an AI-Generated Draft (unpublished). Review and approve below before learners can access it.`
      );
      setExpandedDraftId(newDraft.id);
      selectCase(newDraft.id);
    } catch (err) {
      setGenError({
        message:
          err instanceof Error
            ? `Case generation could not be completed: ${err.message}`
            : 'Unable to reach the AI case generator due to a temporary network issue.',
        retryable: true,
      });
    } finally {
      inFlightGenerateRef.current = false;
      setGeneratingCase(false);
    }
  };

  const handleApproveDraftCase = async (draftCase: ClinicalCase) => {
    if (!user || !isAdmin) return;
    setSavingReviewId(draftCase.id);
    setAdminStatusMsg(null);
    try {
      const reviewer = user.email || user.displayName || user.uid;
      const notes =
        reviewNotesMap[draftCase.id] ??
        draftCase.reviewNotes ??
        `Approved for learner Case Library by ${reviewer}.`;
      await saveCustomClinicalCase({
        ...draftCase,
        verificationStatus: 'Verified & Approved',
        published: true,
        reviewedBy: reviewer,
        lastReviewedDate: new Date().toISOString().slice(0, 10),
        reviewNotes: notes,
      });
      setAdminStatusMsg(
        `Approved and published "${draftCase.title}" to the verified learner Case Library.`
      );
    } catch (err) {
      setAdminStatusMsg(
        `Unable to approve case: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setSavingReviewId(null);
    }
  };

  const handleHoldDraftCase = async (draftCase: ClinicalCase) => {
    if (!user || !isAdmin) return;
    setSavingReviewId(draftCase.id);
    setAdminStatusMsg(null);
    try {
      const notes =
        reviewNotesMap[draftCase.id] ??
        draftCase.reviewNotes ??
        'Held in draft queue pending consultant revision.';
      await saveCustomClinicalCase({
        ...draftCase,
        verificationStatus: 'Needs Expert Review',
        published: false,
        reviewedBy: user.email || draftCase.reviewedBy || '',
        lastReviewedDate: new Date().toISOString().slice(0, 10),
        reviewNotes: notes,
      });
      setAdminStatusMsg(`Moved "${draftCase.title}" to Needs Expert Review (unpublished).`);
    } catch (err) {
      setAdminStatusMsg(
        `Unable to update case status: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setSavingReviewId(null);
    }
  };

  const liveRubric = useMemo(() => aggregateCaseRubric(stageThreads), [stageThreads]);
  const hasEvaluatedStages = Object.values(stageThreads).some((t) => t.length > 0);
  const adminDraftCases = useMemo(
    () => allClinicalCasesForAdmin.filter((c) => c.isCustom || c.isAiGenerated),
    [allClinicalCasesForAdmin]
  );

  if (!activeCase) {
    return (
      <div className="p-8 bg-white border border-slate-200 rounded-xl text-sm text-slate-600">
        No clinical cases available.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Module Header & AI Educational Disclaimer */}
      <div className="pb-5 border-b border-slate-200 space-y-3">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-700">
              Module 8 · Interactive ESENeph Consultant Examiner
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#0B1F3A]">
              AI Clinical Case Discussion
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Six-stage interactive postgraduate nephrology case examination with adaptive follow-up questioning, weighted 5-domain rubric scoring, and traceable guideline citations.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-700">
          <div className="flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <span>{AI_EXAMINER_DISCLAIMER}</span>
          </div>
          <span className="text-[11px] font-medium text-slate-500 shrink-0">
            Do not enter real patient names, DOBs, or identifiers.
          </span>
        </div>
      </div>

      {/* Incomplete Cases Resume Strip */}
      {dashboardStats.caseStats.incompleteCases.length > 0 && (
        <div className="bg-teal-50/60 border border-teal-200 rounded-xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#0B1F3A]">
              Resume In-Progress Clinical Cases ({dashboardStats.caseStats.incompleteCases.length})
            </p>
            <span className="text-[11px] text-teal-800">
              Saved automatically across sessions
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {dashboardStats.caseStats.incompleteCases.map((attempt) => (
              <button
                key={attempt.caseId}
                type="button"
                onClick={() => selectCase(attempt.caseId)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors text-left ${
                  attempt.caseId === activeCase.id
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-[#0B1F3A] border-teal-300 hover:bg-teal-50'
                }`}
              >
                {attempt.caseTitle || attempt.topic} · Stage {attempt.unlockedStage}/6
                {attempt.overallScore > 0 ? ` · ${attempt.overallScore}%` : ''}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Verified Case Library Selector */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#0B1F3A]">
            Verified Clinical Case Library ({availableCases.length})
          </p>
          <span className="text-[11px] text-slate-500">
            {user
              ? 'Synced to your authenticated account'
              : 'Sign in with Google to sync case progress across devices'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
          {availableCases.map((c) => {
            const isSelected = c.id === activeCase.id;
            const status = formatCaseStatusLabel(c, caseAttempts[c.id]);
            const isDraft =
              c.published === false || c.verificationStatus !== 'Verified & Approved';
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCase(c.id)}
                className={`p-3 rounded-xl text-left border transition-colors space-y-1.5 ${
                  isSelected
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-teal-600/50 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold leading-snug">{c.topic}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                      isSelected
                        ? 'bg-white/15 text-white'
                        : status.tone === 'done'
                          ? 'bg-teal-50 text-teal-800 border border-teal-200'
                          : status.tone === 'progress'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {status.label}
                  </span>
                </div>
                <p
                  className={`text-xs line-clamp-1 ${
                    isSelected ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {c.title}
                </p>
                <p
                  className={`text-[11px] ${
                    isSelected ? 'text-teal-200' : 'text-slate-500'
                  }`}
                >
                  {c.difficulty} · {isDraft ? c.verificationStatus || 'AI-Generated Draft' : 'Human Verified'}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Admin-Only AI Case Authoring & Medical Review Queue */}
      {isAdmin && (
        <section
          aria-label="Administrator AI Case Authoring and Medical Review"
          className="bg-white border border-slate-200 rounded-xl p-5 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Administrator Case Authoring &amp; Consultant Review
              </p>
              <p className="text-xs text-slate-500">
                Generated cases remain AI-Generated Drafts (unpublished) until a human medical reviewer verifies and approves them.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
            <select
              aria-label="Select topic for AI case"
              value={genTopic}
              disabled={generatingCase}
              onChange={(e) => setGenTopic(e.target.value)}
              className="md:col-span-4 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:opacity-60"
            >
              {ESENEPH_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              aria-label="Select difficulty for AI case"
              value={genDifficulty}
              disabled={generatingCase}
              onChange={(e) => setGenDifficulty(e.target.value as QuestionDifficulty)}
              className="md:col-span-2 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:opacity-60"
            >
              {DIFFICULTY_OPTIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={genFocus}
              disabled={generatingCase}
              onChange={(e) => setGenFocus(e.target.value)}
              placeholder="Optional clinical focus (e.g. postpartum TMA, refractory hyperkalaemia)"
              className="md:col-span-4 px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:opacity-60"
            />
            <button
              type="button"
              disabled={generatingCase}
              onClick={handleGenerateCustomCase}
              className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-50 whitespace-nowrap"
            >
              {generatingCase ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              {generatingCase ? 'Generating...' : 'Generate Draft'}
            </button>
          </div>

          {genError && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">AI Case Generator Temporarily Unavailable</p>
                  <p className="text-amber-900 mt-0.5 leading-relaxed">{genError.message}</p>
                </div>
              </div>
              {genError.retryable && (
                <button
                  type="button"
                  disabled={generatingCase}
                  onClick={handleGenerateCustomCase}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 disabled:opacity-50 shrink-0 w-fit"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retry Case Generation
                </button>
              )}
            </div>
          )}

          {adminStatusMsg && (
            <div className="p-3 bg-teal-50 border border-teal-200 rounded-lg text-xs text-teal-900">
              {adminStatusMsg}
            </div>
          )}

          {adminDraftCases.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Custom &amp; AI-Generated Case Review Queue ({adminDraftCases.length})
              </p>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {adminDraftCases.map((dc) => {
                  const isApproved =
                    dc.verificationStatus === 'Verified & Approved' && dc.published === true;
                  const isExpanded = expandedDraftId === dc.id;
                  const busy = savingReviewId === dc.id;
                  return (
                    <div key={dc.id} className="p-4 bg-white space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-0.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${
                                isApproved
                                  ? 'bg-teal-50 text-teal-800 border-teal-200'
                                  : 'bg-amber-50 text-amber-900 border-amber-200'
                              }`}
                            >
                              {dc.verificationStatus || 'AI-Generated Draft'}
                              {dc.published ? ' · Published' : ' · Unpublished'}
                            </span>
                            <span className="text-xs text-slate-500">
                              {dc.topic} · {dc.difficulty}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#0B1F3A]">{dc.title}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setExpandedDraftId(isExpanded ? null : dc.id)}
                            className="px-2.5 py-1.5 text-xs font-medium border border-slate-300 rounded-lg hover:bg-slate-50"
                          >
                            {isExpanded ? 'Hide Details' : 'Review Stages'}
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleApproveDraftCase(dc)}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg disabled:opacity-50"
                          >
                            {isApproved ? 'Re-confirm Approval' : 'Approve & Publish'}
                          </button>
                          {isApproved && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => handleHoldDraftCase(dc)}
                              className="px-2.5 py-1.5 text-xs font-medium text-amber-900 border border-amber-300 rounded-lg hover:bg-amber-50 disabled:opacity-50"
                            >
                              Hold Draft
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => deleteCustomClinicalCase(dc.id)}
                            aria-label={`Delete ${dc.title}`}
                            className="p-1.5 text-red-700 border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="pt-3 border-t border-slate-100 space-y-3 text-xs text-slate-700">
                          <p>
                            <strong className="text-[#0B1F3A]">Patient Vignette:</strong>{' '}
                            {dc.patientSummary}
                          </p>
                          {dc.stages.map((st) => (
                            <div
                              key={st.stageNumber}
                              className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1"
                            >
                              <p className="font-semibold text-[#0B1F3A]">{st.title}</p>
                              <p>{st.revealedData}</p>
                              <p className="text-slate-600">
                                <strong>Prompt:</strong> {st.prompt}
                              </p>
                            </div>
                          ))}
                          <div className="space-y-1">
                            <label className="block font-semibold text-[#0B1F3A]">
                              Medical Reviewer Verification Notes
                            </label>
                            <input
                              type="text"
                              value={reviewNotesMap[dc.id] ?? dc.reviewNotes ?? ''}
                              onChange={(e) =>
                                setReviewNotesMap((prev) => ({ ...prev, [dc.id]: e.target.value }))
                              }
                              placeholder="Document guideline verification or edits before approval..."
                              className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Active Case Workspace */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-8 space-y-6">
        {/* Case Title, Metadata & Reset */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-teal-700">{activeCase.topic}</span>
              <span>·</span>
              <span>{activeCase.difficulty}</span>
              <span>·</span>
              <span>
                {activeCase.verificationStatus === 'Verified & Approved'
                  ? 'Human Verified & Approved'
                  : activeCase.verificationStatus || 'Verified Case'}
              </span>
              {caseStatus === 'completed' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200 font-semibold">
                  <CheckCircle2 className="w-3 h-3" /> Case Completed
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-[#0B1F3A] leading-snug">{activeCase.title}</h2>
            <p className="text-xs text-slate-600">
              <strong className="text-[#0B1F3A]">Guideline Anchor:</strong>{' '}
              {activeCase.guidelineAnchor}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRestartCase}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Case Progress
          </button>
        </div>

        {/* Presenting Vignette + Live Weighted Rubric + Learning Objectives */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <div className="xl:col-span-7 space-y-4 flex flex-col">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-[#0B1F3A] leading-relaxed">
              <strong className="font-semibold">Presenting Vignette: </strong>
              {activeCase.patientSummary}
            </div>

            {activeCase.learningObjectives && activeCase.learningObjectives.length > 0 && (
              <div className="border border-slate-200 rounded-xl p-4 space-y-2 flex-1">
                <p className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-teal-700" />
                  ESENeph Case Learning Objectives
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 leading-relaxed">
                  {activeCase.learningObjectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Live 5-Domain Weighted Case Rubric Scorecard */}
          <div className="xl:col-span-5 bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-teal-700" />
                  <h3 className="text-xs font-bold text-[#0B1F3A]">
                    Weighted ESENeph Examiner Rubric
                  </h3>
                </div>
                <span className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A]">
                  {hasEvaluatedStages ? `${liveRubric.weightedTotal}%` : '—'}
                </span>
              </div>

              <div className="space-y-2">
                {RUBRIC_DIMENSIONS.map((dim) => {
                  const score = hasEvaluatedStages ? liveRubric[dim.key] : EMPTY_RUBRIC[dim.key];
                  return (
                    <div key={dim.key} className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-700 font-medium truncate">
                          {dim.label}{' '}
                          <span className="text-slate-400 font-mono">({dim.weightPercent}%)</span>
                        </span>
                        <span className="font-mono tabular-nums font-semibold text-[#0B1F3A] shrink-0">
                          {hasEvaluatedStages ? `${score}%` : '—'}
                        </span>
                      </div>
                      <div className="h-1.5 bg-slate-200 rounded-sm overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            !hasEvaluatedStages
                              ? 'w-0'
                              : score >= 75
                                ? 'bg-teal-600'
                                : score >= 55
                                  ? 'bg-amber-500'
                                  : 'bg-red-600'
                          }`}
                          style={{ width: `${hasEvaluatedStages ? Math.max(4, score) : 0}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
              <span>Stages unlocked: {unlockedStage}/{activeCase.stages.length}</span>
              <span>Stages completed: {completedStages.length}/{activeCase.stages.length}</span>
            </div>
          </div>
        </div>

        {/* Traceable Case Evidence Sources */}
        {activeCase.evidenceCitations && activeCase.evidenceCitations.length > 0 && (
          <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/40">
            <p className="text-xs font-bold text-[#0B1F3A] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-teal-700" />
              Traceable Curated Evidence Grounding
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {activeCase.evidenceCitations.map((cit) => (
                <div
                  key={cit.sourceId}
                  className="bg-white border border-slate-200 rounded-lg p-2.5 text-xs space-y-1"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-[#0B1F3A] leading-snug">{cit.title}</p>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200 shrink-0">
                      {cit.year}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    {cit.publisher} · {cit.sourceType} · {cit.publicationStatus}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
                    <span>{cit.doiOrPmid}</span>
                    {cit.url && (
                      <a
                        href={cit.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-teal-700 hover:underline font-sans font-medium"
                      >
                        Source <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Progressive 6 Stages */}
        <div className="space-y-6">
          {activeCase.stages
            .filter((s) => s.stageNumber <= unlockedStage)
            .map((stage) => {
              const stageKey = String(stage.stageNumber);
              const turns = stageThreads[stageKey] || [];
              const latestTurn = turns.length > 0 ? turns[turns.length - 1] : null;
              const activeFollowUp = latestTurn?.evaluation.followUpQuestion || null;
              const isModelVisible = revealedStages.includes(stage.stageNumber);
              const isStageCompleted = completedStages.includes(stage.stageNumber);
              const isEvaluating = evaluatingStage === stage.stageNumber;
              const anyEvaluationRunning = evaluatingStage !== null;
              const stageError = stageErrors[stage.stageNumber];
              const isFinalStage = stage.stageNumber === activeCase.stages.length;
              const canAdvanceNext =
                stage.stageNumber === unlockedStage && !isFinalStage;

              return (
                <section
                  key={stage.stageNumber}
                  data-stage-number={stage.stageNumber}
                  className="border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#0B1F3A]">
                        {stage.title}
                      </h3>
                      {isStageCompleted && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                          <CheckCircle2 className="w-3 h-3" /> Completed
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-teal-700 shrink-0">
                      Stage {stage.stageNumber} / {activeCase.stages.length}
                    </span>
                  </div>

                  <p className="text-sm text-slate-800 leading-relaxed bg-slate-50/80 border border-slate-200 rounded-lg p-3.5">
                    {stage.revealedData}
                  </p>

                  {stage.labs && stage.labs.length > 0 && (
                    <div className="overflow-x-auto border border-slate-200 rounded-lg">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200">
                            <th className="py-2 px-3 font-semibold">Parameter</th>
                            <th className="py-2 px-3 font-semibold">Result</th>
                            <th className="py-2 px-3 font-semibold">Reference</th>
                            <th className="py-2 px-3 font-semibold text-right">Flag</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {stage.labs.map((l, idx) => (
                            <tr key={idx}>
                              <td className="py-1.5 px-3 font-medium">{l.parameter}</td>
                              <td className="py-1.5 px-3 font-mono font-semibold">{l.value}</td>
                              <td className="py-1.5 px-3 font-mono text-slate-500">
                                {l.referenceRange}
                              </td>
                              <td className="py-1.5 px-3 text-right font-mono text-[11px]">
                                {l.flag && l.flag !== 'Normal' ? (
                                  <span
                                    className={
                                      l.flag === 'Critical'
                                        ? 'text-red-700 font-bold'
                                        : 'text-amber-700 font-semibold'
                                    }
                                  >
                                    {l.flag}
                                  </span>
                                ) : (
                                  <span className="text-slate-400">Normal</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {stage.imageUrl && (
                    <img
                      src={stage.imageUrl}
                      alt={stage.title}
                      referrerPolicy="no-referrer"
                      className="max-h-64 rounded-lg border border-slate-200 object-contain"
                    />
                  )}

                  <div className="p-3.5 bg-[#0B1F3A]/[0.03] border border-[#0B1F3A]/15 rounded-lg">
                    <p className="text-xs font-semibold text-teal-800 uppercase tracking-wide mb-1">
                      Stage Prompt
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A]">{stage.prompt}</p>
                  </div>

                  {/* Interactive Examiner Dialogue Thread */}
                  {turns.length > 0 && (
                    <div className="space-y-4">
                      {turns.map((turn) => {
                        const ev = turn.evaluation;
                        const isLatest = turn.turnNumber === latestTurn?.turnNumber;
                        return (
                          <div
                            key={turn.turnNumber}
                            className="border border-slate-200 rounded-xl overflow-hidden"
                          >
                            {/* Learner Submission */}
                            <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 space-y-1">
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-[#0B1F3A] flex items-center gap-1.5">
                                  <MessageSquare className="w-3.5 h-3.5 text-teal-700" />
                                  Your Submission · Turn {turn.turnNumber}
                                </span>
                                <span className="font-mono text-slate-500">
                                  Stage Rubric: {ev.rubric.weightedTotal}%
                                </span>
                              </div>
                              {turn.examinerFollowUpPrompt && (
                                <p className="text-xs text-slate-500 italic">
                                  In response to: &ldquo;{turn.examinerFollowUpPrompt}&rdquo;
                                </p>
                              )}
                              <p className="text-sm text-slate-800 whitespace-pre-line">
                                {turn.learnerResponse}
                              </p>
                            </div>

                            {/* Examiner Evaluation Body */}
                            <div className="p-4 sm:p-5 bg-teal-50/30 space-y-4 text-xs sm:text-sm">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs font-bold text-teal-900">
                                  AI Examiner Evaluation · Turn {turn.turnNumber}
                                </p>
                                <span className="text-[11px] text-slate-500">
                                  AI Educational Simulation
                                </span>
                              </div>

                              <p className="text-slate-800 leading-relaxed">
                                {ev.clinicalAssessment}
                              </p>

                              {/* Per-Turn Weighted Rubric Breakdown */}
                              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-white border border-slate-200 rounded-lg p-3">
                                {RUBRIC_DIMENSIONS.map((dim) => (
                                  <div key={dim.key} className="space-y-0.5 min-w-0">
                                    <p className="text-[11px] text-slate-500 truncate" title={dim.label}>
                                      {dim.label} ({dim.weightPercent}%)
                                    </p>
                                    <p className="text-sm font-mono font-bold text-[#0B1F3A]">
                                      {ev.rubric[dim.key]}%
                                    </p>
                                  </div>
                                ))}
                              </div>

                              {/* Reasoning Analysis Grid */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                                <div className="bg-white border border-teal-200/70 rounded-lg p-3 space-y-1.5">
                                  <p className="font-semibold text-teal-900">
                                    Accurate Reasoning
                                  </p>
                                  {ev.strengths.length > 0 ? (
                                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                                      {ev.strengths.map((s, i) => (
                                        <li key={i}>{s}</li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="text-slate-500">
                                      See examiner coaching below.
                                    </p>
                                  )}
                                </div>

                                <div className="bg-white border border-amber-200/80 rounded-lg p-3 space-y-1.5">
                                  <p className="font-semibold text-amber-900">
                                    Missing Differentials, Investigations or Management
                                  </p>
                                  {ev.missingConsiderations.length > 0 ? (
                                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                                      {ev.missingConsiderations.map((g, i) => (
                                        <li key={i}>{g}</li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="text-slate-500">
                                      No major omissions identified on this turn.
                                    </p>
                                  )}
                                </div>
                              </div>

                              {ev.incorrectPoints.length > 0 && (
                                <div className="bg-red-50/70 border border-red-200 rounded-lg p-3 text-xs space-y-1">
                                  <p className="font-semibold text-red-900">
                                    Incorrect or Potentially Unsafe Reasoning
                                  </p>
                                  <ul className="list-disc pl-4 space-y-1 text-red-950">
                                    {ev.incorrectPoints.map((pt, i) => (
                                      <li key={i}>{pt}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {ev.acceptedAlternatives.length > 0 && (
                                <div className="bg-white border border-slate-200 rounded-lg p-3 text-xs space-y-1">
                                  <p className="font-semibold text-[#0B1F3A]">
                                    Medically Defensible Alternatives Recognised Without Penalty
                                  </p>
                                  <ul className="list-disc pl-4 space-y-1 text-slate-700">
                                    {ev.acceptedAlternatives.map((alt, i) => (
                                      <li key={i}>{alt}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {ev.suggestedImprovements.length > 0 && (
                                <div className="text-xs space-y-1">
                                  <p className="font-semibold text-[#0B1F3A]">
                                    Constructive Examiner Feedback &amp; Next Steps
                                  </p>
                                  <ul className="list-disc pl-4 space-y-1 text-slate-700">
                                    {ev.suggestedImprovements.map((imp, i) => (
                                      <li key={i}>{imp}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Guideline Alignment & Traceable Citations */}
                              <div className="pt-3 border-t border-teal-200/70 space-y-2 text-xs">
                                <p className="text-slate-700 leading-relaxed">
                                  <strong className="text-[#0B1F3A]">
                                    Guideline &amp; Trial Alignment:
                                  </strong>{' '}
                                  {ev.guidelineAlignment}
                                </p>

                                {ev.verifiedCitations.length > 0 && (
                                  <div className="flex flex-wrap gap-2">
                                    {ev.verifiedCitations.map((cit) => (
                                      <a
                                        key={cit.sourceId}
                                        href={cit.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-md text-[11px] text-[#0B1F3A] hover:border-teal-600"
                                      >
                                        <span className="font-medium">{cit.title}</span>
                                        <span className="text-slate-500 font-mono">
                                          ({cit.year})
                                        </span>
                                        <ExternalLink className="w-3 h-3 text-teal-700 shrink-0" />
                                      </a>
                                    ))}
                                  </div>
                                )}

                                {ev.unverifiedOrUnavailableEvidence.length > 0 && (
                                  <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-950 space-y-1">
                                    <p className="font-semibold">
                                      Unverified / Unavailable Evidence Notice
                                    </p>
                                    <ul className="list-disc pl-4 space-y-0.5">
                                      {ev.unverifiedOrUnavailableEvidence.map((u, idx) => (
                                        <li key={idx}>{u}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                <p className="font-medium text-[#0B1F3A]">
                                  Clinical Pearl: {ev.takeHomePearl}
                                </p>

                                {(() => {
                                  const turnKey = `${activeCase.id}_s${stage.stageNumber}_t${turn.turnNumber}`;
                                  const tState = turnCardStatus[turnKey] || {};
                                  return (
                                    <div className="pt-2 flex flex-wrap items-center gap-3">
                                      <button
                                        type="button"
                                        disabled={Boolean(tState.loading)}
                                        onClick={async () => {
                                          setTurnCardStatus((prev) => ({
                                            ...prev,
                                            [turnKey]: { loading: true },
                                          }));
                                          try {
                                            const feedbackBlob = [
                                              `Assessment: ${ev.clinicalAssessment}`,
                                              ev.missingConsiderations.length > 0
                                                ? `Key Missing Points: ${ev.missingConsiderations.join('; ')}`
                                                : '',
                                              `Guideline Alignment: ${ev.guidelineAlignment}`,
                                              `Take-Home Pearl: ${ev.takeHomePearl}`,
                                            ]
                                              .filter(Boolean)
                                              .join('\n');
                                            const res = await generateAiFlashcardsFromFeedback({
                                              topic: activeCase.topic,
                                              difficulty: activeCase.difficulty,
                                              sourceType: 'case_discussion',
                                              sourceId: turnKey,
                                              sourceTitle: `${activeCase.title} · Stage ${stage.stageNumber}`,
                                              clinicalFeedback: feedbackBlob,
                                              guidelineAnchor: activeCase.guidelineAnchor,
                                              maxCards: 2,
                                            });
                                            setTurnCardStatus((prev) => ({
                                              ...prev,
                                              [turnKey]: {
                                                loading: false,
                                                msg:
                                                  res.created.length > 0
                                                    ? `Saved ${res.created.length} AI-Generated Draft card(s) to Revision Centre (needs verification).`
                                                    : 'Equivalent flashcards already exist in deck.',
                                              },
                                            }));
                                          } catch (err) {
                                            setTurnCardStatus((prev) => ({
                                              ...prev,
                                              [turnKey]: {
                                                loading: false,
                                                error:
                                                  err instanceof Error
                                                    ? err.message
                                                    : 'Unable to generate flashcards right now.',
                                              },
                                            }));
                                          }
                                        }}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                                      >
                                        {tState.loading ? (
                                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                          <Layers className="w-3.5 h-3.5 text-teal-700" />
                                        )}
                                        Generate AI Draft Flashcards
                                      </button>
                                      {tState.msg && (
                                        <span className="text-[11px] font-medium text-teal-800">
                                          {tState.msg}
                                        </span>
                                      )}
                                      {tState.error && (
                                        <span className="text-[11px] text-red-700">
                                          {tState.error}
                                        </span>
                                      )}
                                    </div>
                                  );
                                })()}
                              </div>

                              {/* Challenging Adaptive Follow-Up Question (Latest Turn) */}
                              {isLatest && ev.followUpQuestion && (
                                <div className="p-4 bg-[#0B1F3A] text-white rounded-xl space-y-1.5">
                                  <p className="text-xs font-semibold text-teal-300 flex items-center gap-1.5">
                                    <HelpCircle className="w-3.5 h-3.5" />
                                    Examiner Follow-Up Question
                                  </p>
                                  <p className="text-sm font-medium leading-relaxed">
                                    {ev.followUpQuestion}
                                  </p>
                                  {ev.followUpRationale && (
                                    <p className="text-[11px] text-slate-300">
                                      Focus: {ev.followUpRationale}
                                    </p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Learner Response Input */}
                  <div className="space-y-2">
                    <label
                      htmlFor={`stage-input-${activeCase.id}-${stage.stageNumber}`}
                      className="block text-xs font-semibold text-[#0B1F3A]"
                    >
                      {activeFollowUp
                        ? 'Your Answer to the Examiner Follow-Up Question'
                        : `Your Clinical Reasoning · Stage ${stage.stageNumber}`}
                    </label>
                    <textarea
                      id={`stage-input-${activeCase.id}-${stage.stageNumber}`}
                      rows={3}
                      value={stageDrafts[stageKey] || ''}
                      onChange={(e) => handleDraftChange(stage.stageNumber, e.target.value)}
                      onBlur={() => handleDraftBlur(stage.stageNumber)}
                      placeholder={
                        activeFollowUp
                          ? 'Address the follow-up question above with concise consultant-level reasoning...'
                          : 'Write your clinical interpretation, differentials, investigations, or management plan (saved automatically)...'
                      }
                      className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-teal-700"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={anyEvaluationRunning}
                        onClick={() => handleEvaluateStage(stage.stageNumber)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-50"
                      >
                        {isEvaluating ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Send className="w-3.5 h-3.5" />
                        )}
                        {isEvaluating
                          ? 'Evaluating Reasoning...'
                          : activeFollowUp
                            ? 'Submit Answer to Follow-Up'
                            : 'Submit for AI Examiner Review'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRequestFullReasoning(stage.stageNumber)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-lg hover:bg-slate-50"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Request Examiner Full Reasoning
                      </button>

                      {canAdvanceNext && (
                        <button
                          type="button"
                          onClick={() => handleContinueToNextStage(stage.stageNumber)}
                          className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100"
                        >
                          Continue to Stage {stage.stageNumber + 1}
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {isFinalStage && caseStatus !== 'completed' && (
                        <button
                          type="button"
                          onClick={() => handleContinueToNextStage(stage.stageNumber)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Complete Case &amp; Record Final Score
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Stage Error Banner (Never discards written answer or current stage) */}
                  {stageError && (
                    <div
                      role="alert"
                      className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold">
                            {stageError.status === 409
                              ? 'Request Already In Progress'
                              : stageError.retryable
                                ? 'AI Examiner Review Temporarily Unavailable'
                                : stageError.status
                                  ? 'AI Examiner Review Unavailable'
                                  : 'Clinical Reasoning Required'}
                          </p>
                          <p className="text-amber-900 leading-relaxed">{stageError.message}</p>
                        </div>
                      </div>
                      {stageError.retryable && (
                        <button
                          type="button"
                          disabled={anyEvaluationRunning}
                          onClick={() => handleEvaluateStage(stage.stageNumber)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-950 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 disabled:opacity-50 shrink-0 w-fit"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Retry AI Examiner Review
                        </button>
                      )}
                    </div>
                  )}

                  {/* Full Examiner Model Reasoning — Revealed ONLY on Explicit Learner Request */}
                  {isModelVisible && (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs sm:text-sm">
                      <p className="text-xs font-bold text-[#0B1F3A]">
                        ESENeph Examiner Full Reasoning (Curated Benchmark)
                      </p>
                      <p className="text-slate-700 leading-relaxed">{stage.modelReasoning}</p>
                    </div>
                  )}
                </section>
              );
            })}
        </div>
      </div>
    </div>
  );
}
