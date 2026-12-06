import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Database,
  Edit3,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  EXPANSION_CURRICULUM_BUCKETS,
  type ExpansionBatchRecord,
  type ExpansionBucketId,
  type ExpansionDashboardStatus,
  hasUnresolvedEvidenceFlag,
  isQuestionExamEligible,
  isQuestionRejected,
  type PaginatedQuestionsResponse,
  type Question,
  type QuestionBankSummaryResponse,
  type QuestionDifficulty,
  resolveExpansionBucketForTopic,
} from '../types/nephrology';
import { DuplicateDraftIdError } from '../utils/aiDraftFirestorePersistence';
import {
  buildQuestionBankSummaryFromItems,
  queryQuestionsInMemoryPaginated,
} from '../utils/firestoreQuestionBank';
import {
  loadExpansionCheckpointFromFirestore,
  MANUAL_FIRESTORE_RULES_DEPLOY_STEPS,
  saveExpansionCheckpointToFirestore,
} from '../utils/questionMigrationPersistence';

interface QuestionExpansionDashboardProps {
  onOpenQuestionInEditor: (q: Question) => void;
}

export function QuestionExpansionDashboard({
  onOpenQuestionInEditor,
}: QuestionExpansionDashboardProps) {
  const {
    user,
    isAdmin,
    qbankSourceMode,
    allQuestionsForAdmin,
    questionBankLoading,
    questionBankError,
    retryQuestionBankLoad,
    ensureFullQuestionBankLoaded,
    persistNewAiQuestionDraft,
    commitSpecialistQuestionReview,
  } = useStudy();

  const firestoreAuthoritative = qbankSourceMode === 'firestore';

  const [statusData, setStatusData] = useState<ExpansionDashboardStatus | null>(null);
  const [publicSummary, setPublicSummary] = useState<QuestionBankSummaryResponse | null>(null);
  const [subtopicCursorByBucket, setSubtopicCursorByBucket] = useState<Record<string, number>>({});
  const [checkpointPermissionDenied, setCheckpointPermissionDenied] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [runningBatch, setRunningBatch] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const pauseRequestedRef = useRef(false);

  // Batch Generation Controls (10–20 controlled batch size)
  const [selectedBucketId, setSelectedBucketId] = useState<'AUTO' | ExpansionBucketId>('AUTO');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuestionDifficulty>('Advanced');
  const [batchCount, setBatchCount] = useState<number>(10);
  const [maxBatchesCap, setMaxBatchesCap] = useState<number>(2);

  // Stage 4: Administrator Review & Approval Queue State
  const [queueFilter, setQueueFilter] = useState<
    'ALL' | 'PENDING_VERIFICATION' | 'APPROVED' | 'UNRESOLVED_EVIDENCE' | 'REJECTED'
  >('PENDING_VERIFICATION');
  const [queueBucketFilter, setQueueBucketFilter] = useState<'ALL' | ExpansionBucketId>('ALL');
  const [queueSearch, setQueueSearch] = useState('');
  const [queuePage, setQueuePage] = useState(1);
  const [queueData, setQueueData] = useState<PaginatedQuestionsResponse | null>(null);
  const [loadingQueue, setLoadingQueue] = useState(false);
  const [selectedQueueIds, setSelectedQueueIds] = useState<string[]>([]);
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const [reviewActionBusyId, setReviewActionBusyId] = useState<string | null>(null);

  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    if (!user) return { 'Content-Type': 'application/json' };
    try {
      const token = await user.getIdToken();
      return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      };
    } catch {
      return { 'Content-Type': 'application/json' };
    }
  }, [user]);

  useEffect(() => {
    if (firestoreAuthoritative && isAdmin) {
      void ensureFullQuestionBankLoaded({ includeDrafts: true });
    }
  }, [ensureFullQuestionBankLoaded, firestoreAuthoritative, isAdmin]);

  const firestoreComputedSummary = useMemo<QuestionBankSummaryResponse>(() => {
    return buildQuestionBankSummaryFromItems(allQuestionsForAdmin);
  }, [allQuestionsForAdmin]);

  const fetchDashboardStatus = useCallback(async () => {
    setLoadingStatus(true);
    try {
      if (firestoreAuthoritative) {
        let cpDoc: Record<string, unknown> | null = null;
        if (user && isAdmin && user.emailVerified) {
          try {
            cpDoc = (await loadExpansionCheckpointFromFirestore()) as Record<string, unknown> | null;
          } catch {
            cpDoc = null;
          }
        }

        const cpCursorMap =
          cpDoc && typeof cpDoc.subtopicCursorByBucket === 'object' && cpDoc.subtopicCursorByBucket !== null
            ? (cpDoc.subtopicCursorByBucket as Record<string, number>)
            : {};
        setSubtopicCursorByBucket(cpCursorMap);

        const lastCompletedBatch: ExpansionBatchRecord | null =
          cpDoc && typeof cpDoc.lastBatchId === 'string' && cpDoc.lastBatchId
            ? {
                batchId: cpDoc.lastBatchId,
                bucketId: (cpDoc.lastBatchBucketId as ExpansionBucketId) || 'chronic_kidney_disease',
                bucketTitle: String(cpDoc.lastBatchBucketTitle || ''),
                topic: (cpDoc.lastBatchTopic as Question['topic']) || 'Chronic kidney disease',
                subtopic: String(cpDoc.lastBatchSubtopic || ''),
                difficulty: (cpDoc.lastBatchDifficulty as QuestionDifficulty) || 'Advanced',
                requestedCount: Number(cpDoc.lastBatchSavedDraftCount || 0) + Number(cpDoc.lastBatchDuplicateSkippedCount || 0),
                savedDraftCount: Number(cpDoc.lastBatchSavedDraftCount || 0),
                duplicateSkippedCount: Number(cpDoc.lastBatchDuplicateSkippedCount || 0),
                questionIds: Array.isArray(cpDoc.lastBatchQuestionIds)
                  ? cpDoc.lastBatchQuestionIds.map((x) => String(x))
                  : [],
                startedAtIso: String(cpDoc.lastCompletedAtIso || new Date().toISOString()),
                completedAtIso: String(cpDoc.lastCompletedAtIso || new Date().toISOString()),
                triggeredBy: String(cpDoc.triggeredByEmail || user?.email || 'admin'),
                status: 'completed',
              }
            : null;

        const restoredRunnerStatus =
          cpDoc?.runnerStatus === 'paused' || cpDoc?.runnerStatus === 'running'
            ? (cpDoc.runnerStatus as ExpansionDashboardStatus['runnerStatus'])
            : 'idle';

        const statusObj: ExpansionDashboardStatus = {
          runnerStatus: restoredRunnerStatus === 'running' ? 'paused' : restoredRunnerStatus,
          batchesCompletedInCurrentRun: Number(cpDoc?.batchesCompletedInCurrentRun || 0),
          maxBatchesPerRun: Number(cpDoc?.maxBatchesPerRun || 2),
          totalBatchesCompleted: Number(cpDoc?.totalBatchesCompleted || 0),
          totalBatchesFailed: Number(cpDoc?.totalBatchesFailed || 0),
          lastCheckpointIso:
            typeof cpDoc?.lastCompletedAtIso === 'string' ? cpDoc.lastCompletedAtIso : null,
          activeErrorMessage:
            typeof cpDoc?.activeErrorMessage === 'string' ? cpDoc.activeErrorMessage : null,
          lastCompletedBatch,
          recentBatches: lastCompletedBatch ? [lastCompletedBatch] : [],
          failedBatches: [],
          summary: firestoreComputedSummary,
        };
        setStatusData(statusObj);
        setPublicSummary(firestoreComputedSummary);
        setLoadingStatus(false);
        return;
      }

      const headers = await getAuthHeaders();
      if (user && isAdmin) {
        const res = await fetch('/api/admin/qbank-expansion/status', { headers });
        if (res.ok) {
          const json = (await res.json()) as ExpansionDashboardStatus;
          try {
            const fsCp = await loadExpansionCheckpointFromFirestore();
            if (fsCp && !json.lastCompletedBatch && fsCp.lastBatchId) {
              json.lastCheckpointIso =
                typeof fsCp.lastCompletedAtIso === 'string'
                  ? fsCp.lastCompletedAtIso
                  : json.lastCheckpointIso;
            }
          } catch {
            // Non-blocking checkpoint read
          }
          setStatusData(json);
          setPublicSummary(json.summary);
          setLoadingStatus(false);
          return;
        }
      }
      const sumRes = await fetch('/api/qbank/summary');
      if (sumRes.ok) {
        const sumJson = (await sumRes.json()) as QuestionBankSummaryResponse;
        setPublicSummary(sumJson);
      }
    } catch {
      // Non-blocking; summary computed cleanly from Firestore state
    } finally {
      setLoadingStatus(false);
    }
  }, [firestoreAuthoritative, firestoreComputedSummary, getAuthHeaders, isAdmin, user]);

  const fetchReviewQueue = useCallback(async () => {
    setLoadingQueue(true);
    try {
      if (firestoreAuthoritative) {
        const paginated = queryQuestionsInMemoryPaginated({
          questions: allQuestionsForAdmin,
          page: queuePage,
          pageSize: 15,
          allowDraftsForAdmin: true,
          governanceFilter: queueFilter,
          expansionBucket: queueBucketFilter !== 'ALL' ? queueBucketFilter : undefined,
          search: queueSearch.trim() || undefined,
        });
        setQueueData(paginated);
        return;
      }

      const headers = await getAuthHeaders();
      const params = new URLSearchParams({
        page: String(queuePage),
        pageSize: '15',
        includeDrafts: 'true',
        governanceFilter: queueFilter,
      });
      if (queueBucketFilter !== 'ALL') {
        params.set('expansionBucket', queueBucketFilter);
      }
      if (queueSearch.trim()) {
        params.set('search', queueSearch.trim());
      }
      const res = await fetch(`/api/qbank/questions?${params.toString()}`, { headers });
      if (res.ok) {
        const json = (await res.json()) as PaginatedQuestionsResponse;
        setQueueData(json);
        return;
      }
    } catch {
      // Non-blocking fallback handled cleanly below
    } finally {
      setLoadingQueue(false);
    }
  }, [
    allQuestionsForAdmin,
    firestoreAuthoritative,
    getAuthHeaders,
    queueBucketFilter,
    queueFilter,
    queuePage,
    queueSearch,
  ]);

  useEffect(() => {
    void fetchDashboardStatus();
  }, [fetchDashboardStatus]);

  useEffect(() => {
    void fetchReviewQueue();
  }, [fetchReviewQueue]);

  // Poll every 4.5s ONLY in legacy server-runner mode while runnerStatus === 'running'
  useEffect(() => {
    if (firestoreAuthoritative || statusData?.runnerStatus !== 'running') return;
    const id = window.setInterval(() => {
      void fetchDashboardStatus();
      void fetchReviewQueue();
    }, 4500);
    return () => window.clearInterval(id);
  }, [fetchDashboardStatus, fetchReviewQueue, firestoreAuthoritative, statusData?.runnerStatus]);

  const summary = firestoreAuthoritative
    ? firestoreComputedSummary
    : statusData?.summary || publicSummary || firestoreComputedSummary;

  const activeBucketObj = useMemo(
    () => EXPANSION_CURRICULUM_BUCKETS.find((b) => b.id === selectedBucketId) || null,
    [selectedBucketId]
  );

  const executeStatelessBatchIntoFirestore = useCallback(
    async (params: {
      overrideBucketId?: ExpansionBucketId;
      subtopicOverride?: string;
      difficulty: QuestionDifficulty;
      count: number;
      cursorMap: Record<string, number>;
      knownIds: Set<string>;
      prevStatus: ExpansionDashboardStatus;
      batchesCompletedInRun: number;
      maxBatchesInRun: number;
      runnerStatusAfter: ExpansionDashboardStatus['runnerStatus'];
    }): Promise<{
      savedDraftCount: number;
      duplicateSkippedCount: number;
      bucketTitle: string;
      nextCursorMap: Record<string, number>;
      nextStatus: ExpansionDashboardStatus;
    }> => {
      if (!user || !isAdmin || !user.emailVerified) {
        throw new Error('Verified administrator sign-in required.');
      }

      const targetBucket =
        (params.overrideBucketId &&
          EXPANSION_CURRICULUM_BUCKETS.find((b) => b.id === params.overrideBucketId)) ||
        (() => {
          const sorted = [...summary.bucketProgress].sort(
            (a, b) => b.remainingApprovedNeeded - a.remainingApprovedNeeded
          );
          const topId = sorted[0]?.bucketId || EXPANSION_CURRICULUM_BUCKETS[0].id;
          return EXPANSION_CURRICULUM_BUCKETS.find((b) => b.id === topId) || EXPANSION_CURRICULUM_BUCKETS[0];
        })();

      const bucketCursor = params.cursorMap[targetBucket.id] || 0;
      const existingBucketStems = allQuestionsForAdmin
        .filter((q) => resolveExpansionBucketForTopic(q.topic) === targetBucket.id)
        .slice(0, 120)
        .map((q) => q.stem);

      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/qbank-expansion/generate-stateless-batch', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          bucketId: targetBucket.id,
          subtopic: params.subtopicOverride || undefined,
          subtopicCursor: bucketCursor,
          difficulty: params.difficulty,
          count: Math.min(20, Math.max(5, params.count)),
          existingQuestionIds: Array.from(params.knownIds).slice(0, 2500),
          existingBucketStems,
        }),
      });

      const payload = (await res.json()) as {
        error?: string;
        batchId?: string;
        bucketId?: ExpansionBucketId;
        bucketTitle?: string;
        topic?: Question['topic'];
        subtopic?: string;
        nextSubtopicCursor?: number;
        difficulty?: QuestionDifficulty;
        drafts?: Question[];
        duplicateSkippedCount?: number;
        startedAtIso?: string;
        completedAtIso?: string;
      };

      if (!res.ok) {
        throw new Error(payload.error || 'Stateless batch generation failed.');
      }

      const drafts = Array.isArray(payload.drafts) ? payload.drafts : [];
      let savedDraftCount = 0;
      let duplicateSkippedCount = Number(payload.duplicateSkippedCount || 0);
      const savedIds: string[] = [];

      for (const draft of drafts) {
        try {
          const saved = await persistNewAiQuestionDraft(draft);
          savedDraftCount += 1;
          savedIds.push(saved.id);
          params.knownIds.add(saved.id);
        } catch (draftErr) {
          if (draftErr instanceof DuplicateDraftIdError) {
            duplicateSkippedCount += 1;
          } else {
            throw draftErr;
          }
        }
      }

      const nextCursorMap: Record<string, number> = {
        ...params.cursorMap,
        [targetBucket.id]: Number(payload.nextSubtopicCursor ?? bucketCursor + 1),
      };

      const completedBatch: ExpansionBatchRecord = {
        batchId: payload.batchId || `exp_fs_${Date.now()}`,
        bucketId: targetBucket.id,
        bucketTitle: payload.bucketTitle || targetBucket.title,
        topic: payload.topic || targetBucket.mappedTopics[0],
        subtopic: payload.subtopic || targetBucket.subtopics[0],
        difficulty: payload.difficulty || params.difficulty,
        requestedCount: params.count,
        savedDraftCount,
        duplicateSkippedCount,
        questionIds: savedIds,
        startedAtIso: payload.startedAtIso || new Date().toISOString(),
        completedAtIso: payload.completedAtIso || new Date().toISOString(),
        triggeredBy: user.email || user.uid,
        status: 'completed',
      };

      const nextStatus: ExpansionDashboardStatus = {
        ...params.prevStatus,
        runnerStatus: params.runnerStatusAfter,
        batchesCompletedInCurrentRun: params.batchesCompletedInRun,
        maxBatchesPerRun: params.maxBatchesInRun,
        totalBatchesCompleted: (params.prevStatus.totalBatchesCompleted || 0) + 1,
        lastCheckpointIso: completedBatch.completedAtIso,
        activeErrorMessage: null,
        lastCompletedBatch: completedBatch,
        recentBatches: [completedBatch, ...(params.prevStatus.recentBatches || [])].slice(0, 15),
        summary: firestoreComputedSummary,
      };

      try {
        const cpOutcome = await saveExpansionCheckpointToFirestore({
          status: nextStatus,
          subtopicCursorByBucket: nextCursorMap,
          reviewer: {
            uid: user.uid,
            email: user.email || '',
            emailVerified: Boolean(user.emailVerified),
            isAdminAuthorized: isAdmin,
          },
        });
        setCheckpointPermissionDenied(cpOutcome.permissionDenied);
      } catch {
        // Non-blocking checkpoint error; drafts are already persisted in Firestore
      }

      setSubtopicCursorByBucket(nextCursorMap);
      setStatusData(nextStatus);

      return {
        savedDraftCount,
        duplicateSkippedCount,
        bucketTitle: completedBatch.bucketTitle,
        nextCursorMap,
        nextStatus,
      };
    },
    [
      allQuestionsForAdmin,
      firestoreComputedSummary,
      getAuthHeaders,
      isAdmin,
      persistNewAiQuestionDraft,
      summary.bucketProgress,
      user,
    ]
  );

  const handleRunSingleBatch = async (overrideBucketId?: ExpansionBucketId) => {
    if (!isAdmin || !user) {
      setErrorMessage('Sign in with an authorised administrator account to run AI expansion batches.');
      return;
    }
    setRunningBatch(true);
    setErrorMessage(null);
    setActionMessage(null);
    try {
      if (firestoreAuthoritative) {
        const knownIds = new Set(allQuestionsForAdmin.map((q) => q.id));
        const baseStatus: ExpansionDashboardStatus = statusData || {
          runnerStatus: 'idle',
          batchesCompletedInCurrentRun: 0,
          maxBatchesPerRun: 1,
          totalBatchesCompleted: 0,
          totalBatchesFailed: 0,
          lastCompletedBatch: null,
          lastCheckpointIso: null,
          activeErrorMessage: null,
          recentBatches: [],
          failedBatches: [],
          summary: firestoreComputedSummary,
        };
        const targetId =
          overrideBucketId || (selectedBucketId === 'AUTO' ? undefined : selectedBucketId);

        const res = await executeStatelessBatchIntoFirestore({
          overrideBucketId: targetId,
          subtopicOverride: overrideBucketId ? '' : selectedSubtopic,
          difficulty: selectedDifficulty,
          count: Math.min(20, Math.max(5, batchCount)),
          cursorMap: subtopicCursorByBucket,
          knownIds,
          prevStatus: baseStatus,
          batchesCompletedInRun: 1,
          maxBatchesInRun: 1,
          runnerStatusAfter: 'idle',
        });

        setActionMessage(
          `Saved ${res.savedDraftCount} new draft(s) directly to Cloud Firestore in "${res.bucketTitle}" as DRAFT — PENDING MEDICAL VERIFICATION (${res.duplicateSkippedCount} duplicate(s) blocked).`
        );
        setQueueFilter('PENDING_VERIFICATION');
        setQueuePage(1);
        return;
      }

      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/qbank-expansion/run-batch', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          bucketId: overrideBucketId || (selectedBucketId === 'AUTO' ? undefined : selectedBucketId),
          subtopic: overrideBucketId ? '' : selectedSubtopic,
          difficulty: selectedDifficulty,
          count: Math.min(20, Math.max(5, batchCount)),
        }),
      });
      const json = (await res.json()) as {
        error?: string;
        status?: ExpansionDashboardStatus;
        batch?: {
          savedDraftCount: number;
          duplicateSkippedCount: number;
          bucketTitle: string;
        };
      };
      if (!res.ok) {
        throw new Error(json.error || 'Batch generation failed.');
      }

      if (json.status && user.emailVerified) {
        try {
          const cpOutcome = await saveExpansionCheckpointToFirestore({
            status: json.status,
            reviewer: {
              uid: user.uid,
              email: user.email || '',
              emailVerified: Boolean(user.emailVerified),
              isAdminAuthorized: isAdmin,
            },
          });
          setCheckpointPermissionDenied(cpOutcome.permissionDenied);
        } catch {
          // Non-fatal if rules not yet deployed
        }
      }

      setActionMessage(
        `Completed controlled batch in "${json.batch?.bucketTitle || 'Target Domain'}": ${
          json.batch?.savedDraftCount ?? 0
        } new question draft(s) saved as DRAFT — PENDING MEDICAL VERIFICATION (${
          json.batch?.duplicateSkippedCount ?? 0
        } near-duplicate(s) blocked).`
      );
      setQueueFilter('PENDING_VERIFICATION');
      setQueuePage(1);
      await Promise.all([fetchDashboardStatus(), fetchReviewQueue()]);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to execute generation batch.');
    } finally {
      setRunningBatch(false);
    }
  };

  const handleRunnerControl = async (action: 'start' | 'pause' | 'resume') => {
    if (!isAdmin || !user) {
      setErrorMessage('Sign in with an authorised administrator account to control batch expansion.');
      return;
    }
    setErrorMessage(null);
    setActionMessage(null);

    if (firestoreAuthoritative) {
      if (action === 'pause') {
        pauseRequestedRef.current = true;
        if (statusData && user.emailVerified) {
          const pausedStatus: ExpansionDashboardStatus = {
            ...statusData,
            runnerStatus: 'paused',
          };
          setStatusData(pausedStatus);
          try {
            await saveExpansionCheckpointToFirestore({
              status: pausedStatus,
              subtopicCursorByBucket,
              reviewer: {
                uid: user.uid,
                email: user.email || '',
                emailVerified: Boolean(user.emailVerified),
                isAdminAuthorized: isAdmin,
              },
            });
          } catch {
            // Non-blocking
          }
        }
        setActionMessage('Pause requested: controlled Firestore expansion will pause after the current batch.');
        return;
      }

      pauseRequestedRef.current = false;
      setRunningBatch(true);
      const cap = Math.min(5, Math.max(1, maxBatchesCap));
      const startCompleted =
        action === 'resume' && statusData && statusData.batchesCompletedInCurrentRun < cap
          ? statusData.batchesCompletedInCurrentRun
          : 0;
      const batchesToRun = Math.max(1, cap - startCompleted);

      let workingCursorMap = { ...subtopicCursorByBucket };
      let workingStatus: ExpansionDashboardStatus = statusData
        ? { ...statusData, runnerStatus: 'running', maxBatchesPerRun: cap, batchesCompletedInCurrentRun: startCompleted }
        : {
            runnerStatus: 'running',
            batchesCompletedInCurrentRun: startCompleted,
            maxBatchesPerRun: cap,
            totalBatchesCompleted: 0,
            totalBatchesFailed: 0,
            lastCompletedBatch: null,
            lastCheckpointIso: null,
            activeErrorMessage: null,
            recentBatches: [],
            failedBatches: [],
            summary: firestoreComputedSummary,
          };
      setStatusData(workingStatus);

      const knownIds = new Set(allQuestionsForAdmin.map((q) => q.id));
      let totalSavedInRun = 0;

      try {
        for (let step = 0; step < batchesToRun; step++) {
          if (pauseRequestedRef.current) {
            const pausedState: ExpansionDashboardStatus = {
              ...workingStatus,
              runnerStatus: 'paused',
            };
            setStatusData(pausedState);
            await saveExpansionCheckpointToFirestore({
              status: pausedState,
              subtopicCursorByBucket: workingCursorMap,
              reviewer: {
                uid: user.uid,
                email: user.email || '',
                emailVerified: Boolean(user.emailVerified),
                isAdminAuthorized: isAdmin,
              },
            });
            setActionMessage(`Paused controlled Firestore run after saving ${totalSavedInRun} draft(s).`);
            return;
          }

          const isLastStep = step === batchesToRun - 1;
          const res = await executeStatelessBatchIntoFirestore({
            overrideBucketId: selectedBucketId === 'AUTO' ? undefined : selectedBucketId,
            subtopicOverride: selectedSubtopic,
            difficulty: selectedDifficulty,
            count: Math.min(20, Math.max(5, batchCount)),
            cursorMap: workingCursorMap,
            knownIds,
            prevStatus: workingStatus,
            batchesCompletedInRun: startCompleted + step + 1,
            maxBatchesInRun: cap,
            runnerStatusAfter: isLastStep ? 'idle' : 'running',
          });

          workingCursorMap = res.nextCursorMap;
          workingStatus = res.nextStatus;
          totalSavedInRun += res.savedDraftCount;
        }

        setQueueFilter('PENDING_VERIFICATION');
        setQueuePage(1);
        setActionMessage(
          `Completed ${batchesToRun} controlled batch(es) into Cloud Firestore (${totalSavedInRun} draft(s) awaiting specialist verification).`
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Controlled Firestore expansion paused on error.';
        const errStatus: ExpansionDashboardStatus = {
          ...workingStatus,
          runnerStatus: 'paused',
          totalBatchesFailed: (workingStatus.totalBatchesFailed || 0) + 1,
          activeErrorMessage: msg,
        };
        setStatusData(errStatus);
        if (user.emailVerified) {
          try {
            await saveExpansionCheckpointToFirestore({
              status: errStatus,
              subtopicCursorByBucket: workingCursorMap,
              reviewer: {
                uid: user.uid,
                email: user.email || '',
                emailVerified: Boolean(user.emailVerified),
                isAdminAuthorized: isAdmin,
              },
            });
          } catch {
            // Non-blocking
          }
        }
        setErrorMessage(msg);
      } finally {
        setRunningBatch(false);
      }
      return;
    }

    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/admin/qbank-expansion/control', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          action,
          bucketId: selectedBucketId === 'AUTO' ? undefined : selectedBucketId,
          difficulty: selectedDifficulty,
          batchSize: Math.min(20, Math.max(10, batchCount)),
          maxBatches: Math.min(5, Math.max(1, maxBatchesCap)),
        }),
      });
      const json = (await res.json()) as {
        error?: string;
        message?: string;
        status?: ExpansionDashboardStatus;
      };
      if (!res.ok) throw new Error(json.error || `Failed to ${action} runner.`);
      if (json.status && user.emailVerified) {
        try {
          const cpOutcome = await saveExpansionCheckpointToFirestore({
            status: json.status,
            reviewer: {
              uid: user.uid,
              email: user.email || '',
              emailVerified: Boolean(user.emailVerified),
              isAdminAuthorized: isAdmin,
            },
          });
          setCheckpointPermissionDenied(cpOutcome.permissionDenied);
        } catch {
          // Non-fatal
        }
      }
      setActionMessage(json.message || `Batch runner action "${action}" applied.`);
      await fetchDashboardStatus();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to update batch runner.');
    }
  };

  const handleReviewDecision = async (
    questionIds: string[],
    decision: 'approve' | 'reject' | 'return_for_revision' | 'flag_guideline',
    notes?: string
  ) => {
    if (!isAdmin || !user || questionIds.length === 0) return;
    setReviewActionBusyId(questionIds[0]);
    setErrorMessage(null);
    setActionMessage(null);
    try {
      const poolById = new Map<string, Question>();
      for (const q of allQuestionsForAdmin) poolById.set(q.id, q);
      for (const q of queueData?.questions || []) poolById.set(q.id, q);

      const defaultNotes =
        notes ||
        (decision === 'approve'
          ? 'Human specialist review completed: stem, answer key, distractors, and guideline citations verified.'
          : decision === 'reject'
            ? '[REJECTED] Held from publication during specialist review.'
            : decision === 'return_for_revision'
              ? 'Returned for specialist clinical revision prior to learner publication.'
              : 'Flagged for primary guideline citation verification.');

      const committedQuestions: Question[] = [];
      for (const id of questionIds.slice(0, 20)) {
        const target = poolById.get(id);
        if (!target) {
          throw new Error(
            `Question "${id}" is not loaded in memory. Refresh the queue and retry.`
          );
        }
        const commitRes = await commitSpecialistQuestionReview({
          question: target,
          decision,
          notes: defaultNotes,
          expectedApprovalHistoryLength: Array.isArray(target.approvalHistory)
            ? target.approvalHistory.length
            : undefined,
        });
        committedQuestions.push(commitRes.savedQuestion);
      }

      setQueueData((prev) => {
        if (!prev) return prev;
        const byId = new Map(committedQuestions.map((uq) => [uq.id, uq]));
        return {
          ...prev,
          questions: prev.questions.map((item) => byId.get(item.id) || item),
        };
      });

      setSelectedQueueIds((prev) => prev.filter((id) => !questionIds.includes(id)));
      setActionMessage(
        `Transactionally persisted specialist review for ${committedQuestions.length} question(s) in Cloud Firestore (${
          decision === 'approve'
            ? 'Verified & Approved + Published'
            : decision === 'reject'
              ? 'Rejected / Held'
              : decision === 'return_for_revision'
                ? 'Returned for Revision (Unpublished)'
                : 'Flagged for Guideline Review'
        }) by ${user.email || user.uid}.`
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to persist specialist review to Firestore.'
      );
    } finally {
      setReviewActionBusyId(null);
    }
  };

  const displayedQueueQuestions = useMemo(() => {
    if (queueData) return queueData.questions;
    return allQuestionsForAdmin
      .filter((q) => {
        const rej = isQuestionRejected(q);
        const app = !rej && isQuestionExamEligible(q);
        if (queueFilter === 'PENDING_VERIFICATION' && (app || rej)) return false;
        if (queueFilter === 'APPROVED' && !app) return false;
        if (queueFilter === 'REJECTED' && !rej) return false;
        if (queueFilter === 'UNRESOLVED_EVIDENCE' && !hasUnresolvedEvidenceFlag(q)) return false;
        if (
          queueBucketFilter !== 'ALL' &&
          resolveExpansionBucketForTopic(q.topic) !== queueBucketFilter
        ) {
          return false;
        }
        if (queueSearch.trim()) {
          const s = queueSearch.toLowerCase();
          if (!`${q.id} ${q.topic} ${q.subtopic || ''} ${q.stem}`.toLowerCase().includes(s)) {
            return false;
          }
        }
        return true;
      })
      .slice((queuePage - 1) * 15, queuePage * 15);
  }, [allQuestionsForAdmin, queueBucketFilter, queueData, queueFilter, queuePage, queueSearch]);

  const totalDifficultyCount = Math.max(
    1,
    summary.difficultyBreakdown.Intermediate +
      summary.difficultyBreakdown.Advanced +
      summary.difficultyBreakdown['Expert / Consultant'] +
      summary.difficultyBreakdown.Basic
  );

  return (
    <div className="space-y-6">
      {/* Top Banner & Refresh */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-teal-800">
            <Database className="w-3.5 h-3.5" />
            <span>
              ESENeph Expansion Engine &amp; Medical Verification Governance ·{' '}
              {firestoreAuthoritative
                ? 'Authoritative Store: Cloud Firestore'
                : 'Rollback Source: Legacy Disk JSON'}
            </span>
          </div>
          <h2 className="text-lg font-bold text-[#0B1F3A]">
            Question Bank Expansion Dashboard
          </h2>
          <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
            Real-time Cloud Firestore audit across all 13 proposed ESENeph study-bank curriculum allocations (note: domain targets are study-bank allocations, not official ESENeph examination weights). Unreviewed AI-generated questions are strictly quarantined in Firestore as{' '}
            <strong>DRAFT — PENDING MEDICAL VERIFICATION</strong> until human specialist approval.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (firestoreAuthoritative) {
              void retryQuestionBankLoad().then(() => ensureFullQuestionBankLoaded({ includeDrafts: true }));
            }
            void fetchDashboardStatus();
            void fetchReviewQueue();
          }}
          disabled={loadingStatus || questionBankLoading}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] bg-slate-50 border border-slate-300 rounded-lg hover:bg-slate-100 shrink-0 self-start"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loadingStatus || questionBankLoading ? 'animate-spin' : ''}`}
          />
          Refresh Firestore Telemetry
        </button>
      </div>

      {questionBankError && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
            <span>{questionBankError}</span>
          </div>
          <button
            type="button"
            onClick={() => void retryQuestionBankLoad()}
            className="px-3 py-1.5 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800"
          >
            Retry Firestore Load
          </button>
        </div>
      )}

      {actionMessage && (
        <div className="p-3.5 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-950 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Honest Live Database Counters (Part F & Part K) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500">Target Bank</p>
          <p className="text-xl font-bold text-[#0B1F3A] font-mono tabular-nums mt-1">
            {summary.targetTotal.toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500">Actual Stored</p>
          <p className="text-xl font-bold text-[#0B1F3A] font-mono tabular-nums mt-1">
            {summary.totalStored.toLocaleString()}
          </p>
        </div>
        <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5">
          <p className="text-[11px] text-emerald-900 font-medium">Approved &amp; Published</p>
          <p className="text-xl font-bold text-emerald-950 font-mono tabular-nums mt-1">
            {summary.approvedPublished.toLocaleString()}
          </p>
        </div>
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5">
          <p className="text-[11px] text-amber-900 font-medium">Pending Drafts</p>
          <p className="text-xl font-bold text-amber-950 font-mono tabular-nums mt-1">
            {summary.draftPendingVerification.toLocaleString()}
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-600 font-medium">Awaiting Review</p>
          <p className="text-xl font-bold text-[#0B1F3A] font-mono tabular-nums mt-1">
            {summary.awaitingReview.toLocaleString()}
          </p>
        </div>
        <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-3.5">
          <p className="text-[11px] text-rose-900 font-medium">Rejected</p>
          <p className="text-xl font-bold text-rose-950 font-mono tabular-nums mt-1">
            {summary.rejected.toLocaleString()}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500">Duplicate Warnings</p>
          <p className="text-xl font-bold text-[#0B1F3A] font-mono tabular-nums mt-1">
            {summary.duplicateWarningsCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500">Unresolved Evidence</p>
          <p className="text-xl font-bold text-[#0B1F3A] font-mono tabular-nums mt-1">
            {summary.unresolvedEvidence}
          </p>
        </div>
      </div>

      {/* Difficulty Distribution & Batch Checkpoint Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#0B1F3A]">
              Difficulty Calibration (Target: 20% Intermediate · 60% Advanced · 20% Expert)
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              Remaining to 1,000 Approved: {summary.remainingApprovedNeeded}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs pt-1">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-500">Intermediate</p>
              <p className="font-mono font-bold text-[#0B1F3A] text-sm tabular-nums mt-0.5">
                {summary.difficultyBreakdown.Intermediate} (
                {Math.round((summary.difficultyBreakdown.Intermediate / totalDifficultyCount) * 100)}
                %)
              </p>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-500">Advanced</p>
              <p className="font-mono font-bold text-[#0B1F3A] text-sm tabular-nums mt-0.5">
                {summary.difficultyBreakdown.Advanced} (
                {Math.round((summary.difficultyBreakdown.Advanced / totalDifficultyCount) * 100)}%)
              </p>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-500">Expert / Consultant</p>
              <p className="font-mono font-bold text-[#0B1F3A] text-sm tabular-nums mt-0.5">
                {summary.difficultyBreakdown['Expert / Consultant']} (
                {Math.round(
                  (summary.difficultyBreakdown['Expert / Consultant'] / totalDifficultyCount) * 100
                )}
                %)
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[#0B1F3A]">
              Resumable Checkpoint &amp; Batch Telemetry
            </span>
            <span className="font-mono text-slate-600">
              Runner State:{' '}
              <strong className="uppercase text-[#0B1F3A]">
                {statusData?.runnerStatus || 'idle'}
              </strong>{' '}
              · Completed Batches: {statusData?.totalBatchesCompleted ?? 0} · Failed:{' '}
              {statusData?.totalBatchesFailed ?? 0}
            </span>
          </div>
          {statusData?.lastCompletedBatch ? (
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-0.5 font-mono text-[11px] text-slate-700">
              <p>
                Last Completed Batch: <strong>{statusData.lastCompletedBatch.batchId}</strong> ·{' '}
                {statusData.lastCompletedBatch.bucketTitle}
              </p>
              <p>
                Saved {statusData.lastCompletedBatch.savedDraftCount} draft(s) ·{' '}
                {statusData.lastCompletedBatch.duplicateSkippedCount} duplicate(s) skipped ·{' '}
                {statusData.lastCompletedBatch.completedAtIso.slice(0, 19).replace('T', ' ')} UTC
              </p>
            </div>
          ) : (
            <p className="text-slate-500 pt-1">
              No AI expansion batches executed in the current checkpoint log yet. Missing guideline citations across bank:{' '}
              <strong className="font-mono">{summary.missingGuidelineRefsCount}</strong>.
            </p>
          )}
          {statusData?.failedBatches && statusData.failedBatches.length > 0 && (
            <p className="text-rose-700 font-mono text-[11px]">
              Last Failed Batch ({statusData.failedBatches[0].batchId}):{' '}
              {statusData.failedBatches[0].errorMessage || 'Generation error'}
            </p>
          )}
        </div>
      </div>

      {/* Controlled Batch Generation Controls (10–20 Questions / Batch) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-700" />
              Resumable Controlled Batch Generation (10–20 Draft Questions per Batch)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Generates original ESENeph Best-of-Five drafts grounded in verified Evidence Library records, runs pairwise stem/option duplicate checks, and saves checkpoints without overwriting existing approved questions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-4">
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Curriculum Allocation Domain
            </label>
            <select
              value={selectedBucketId}
              onChange={(e) => {
                setSelectedBucketId(e.target.value as 'AUTO' | ExpansionBucketId);
                setSelectedSubtopic('');
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
            >
              <option value="AUTO">Auto-Select Highest Deficit Domain</option>
              {EXPANSION_CURRICULUM_BUCKETS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title} (Target {b.targetCount})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Subtopic Focus (Optional)
            </label>
            <select
              value={selectedSubtopic}
              onChange={(e) => setSelectedSubtopic(e.target.value)}
              disabled={!activeBucketObj}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs disabled:bg-slate-50"
            >
              <option value="">Rotate Under-Covered Subtopics</option>
              {(activeBucketObj?.subtopics || []).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Difficulty
            </label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as QuestionDifficulty)}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
            >
              <option value="Intermediate">Intermediate (20%)</option>
              <option value="Advanced">Advanced (60%)</option>
              <option value="Expert / Consultant">Expert (20%)</option>
            </select>
          </div>

          <div className="md:col-span-1">
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Batch Size
            </label>
            <select
              value={batchCount}
              onChange={(e) => setBatchCount(Number(e.target.value))}
              className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
            >
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-[11px] font-medium text-slate-600 mb-1">
              Max Batches Cap
            </label>
            <select
              value={maxBatchesCap}
              onChange={(e) => setMaxBatchesCap(Number(e.target.value))}
              className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono"
            >
              <option value={1}>1 Batch</option>
              <option value={2}>2 Batches</option>
              <option value={3}>3 Batches</option>
              <option value={5}>5 Batches</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={!isAdmin || runningBatch || statusData?.runnerStatus === 'running'}
            onClick={() => handleRunSingleBatch()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-45"
          >
            {runningBatch ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Generating {batchCount}-Question Batch...
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                Run Single {batchCount}-Question Batch
              </>
            )}
          </button>

          <button
            type="button"
            disabled={!isAdmin || runningBatch || statusData?.runnerStatus === 'running'}
            onClick={() => handleRunnerControl('start')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-300 rounded-lg hover:bg-teal-100 disabled:opacity-45"
          >
            <Play className="w-3.5 h-3.5" />
            Start Controlled Run ({maxBatchesCap} Batch Cap)
          </button>

          <button
            type="button"
            disabled={!isAdmin || statusData?.runnerStatus !== 'running'}
            onClick={() => handleRunnerControl('pause')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded-lg hover:bg-amber-100 disabled:opacity-45"
          >
            <Pause className="w-3.5 h-3.5" />
            Pause After Current Batch
          </button>

          <button
            type="button"
            disabled={!isAdmin || statusData?.runnerStatus !== 'paused'}
            onClick={() => handleRunnerControl('resume')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-45"
          >
            <Play className="w-3.5 h-3.5" />
            Resume From Checkpoint
          </button>
        </div>
      </div>

      {/* 13-Domain Progress Breakdown Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Generation &amp; Verification Progress by Curriculum Domain (1,000-Question Blueprint)
            </h3>
            <p className="text-xs text-slate-500">
              Proposed study-bank allocations across 13 nephrology domains (total target = 1,000 approved questions).
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[#0B1F3A]">
                <th className="py-2.5 px-4 font-semibold">Curriculum Domain</th>
                <th className="py-2.5 px-3 font-semibold text-right">Target</th>
                <th className="py-2.5 px-3 font-semibold text-right">Stored</th>
                <th className="py-2.5 px-3 font-semibold text-right">Approved</th>
                <th className="py-2.5 px-3 font-semibold text-right">Pending Drafts</th>
                <th className="py-2.5 px-3 font-semibold text-right">Remaining</th>
                <th className="py-2.5 px-4 font-semibold w-40">Coverage</th>
                <th className="py-2.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
              {summary.bucketProgress.map((bp) => {
                const pct = Math.min(
                  100,
                  Math.round((bp.approvedPublishedCount / Math.max(1, bp.targetCount)) * 100)
                );
                return (
                  <tr key={bp.bucketId} className="hover:bg-slate-50/50">
                    <td className="py-2.5 px-4 font-sans font-medium text-[#0B1F3A]">
                      {bp.title}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-600">{bp.targetCount}</td>
                    <td className="py-2.5 px-3 text-right text-slate-800 font-semibold">
                      {bp.storedCount}
                    </td>
                    <td className="py-2.5 px-3 text-right text-emerald-800 font-semibold">
                      {bp.approvedPublishedCount}
                    </td>
                    <td className="py-2.5 px-3 text-right text-amber-800">
                      {bp.draftPendingCount}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-600">
                      {bp.remainingApprovedNeeded}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-teal-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-[11px] text-slate-600 w-9 text-right">{pct}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-right font-sans">
                      <button
                        type="button"
                        disabled={!isAdmin || runningBatch}
                        onClick={() => handleRunSingleBatch(bp.bucketId)}
                        className="px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40"
                      >
                        +10 Drafts
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* STAGE 4: ADMINISTRATOR MEDICAL REVIEW & APPROVAL QUEUE */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-slate-200 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#0B1F3A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-700" />
                Specialist Medical Review &amp; Approval Queue
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Inspect clinical stems, answer keys, 5-option explanations, duplicate diagnostics, and primary guideline/trial citations before publishing to learners. AI never auto-approves AI questions.
              </p>
            </div>

            {selectedQueueIds.length > 0 && isAdmin && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-600">
                  {selectedQueueIds.length} selected
                </span>
                <button
                  type="button"
                  disabled={Boolean(reviewActionBusyId)}
                  onClick={() => handleReviewDecision(selectedQueueIds, 'approve')}
                  className="px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-45"
                >
                  Approve &amp; Publish Selected (Human Attested)
                </button>
                <button
                  type="button"
                  disabled={Boolean(reviewActionBusyId)}
                  onClick={() => handleReviewDecision(selectedQueueIds, 'reject')}
                  className="px-3 py-1.5 text-xs font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-45"
                >
                  Reject Selected
                </button>
              </div>
            )}
          </div>

          {/* Queue Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4">
              <select
                value={queueFilter}
                onChange={(e) => {
                  setQueueFilter(
                    e.target.value as
                      | 'ALL'
                      | 'PENDING_VERIFICATION'
                      | 'APPROVED'
                      | 'UNRESOLVED_EVIDENCE'
                      | 'REJECTED'
                  );
                  setQueuePage(1);
                }}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              >
                <option value="PENDING_VERIFICATION">
                  DRAFT — PENDING MEDICAL VERIFICATION ({summary.draftPendingVerification})
                </option>
                <option value="UNRESOLVED_EVIDENCE">
                  Unresolved / Missing Evidence ({summary.unresolvedEvidence})
                </option>
                <option value="APPROVED">
                  Medically Approved &amp; Published ({summary.approvedPublished})
                </option>
                <option value="REJECTED">Rejected / Held ({summary.rejected})</option>
                <option value="ALL">All Stored Questions ({summary.totalStored})</option>
              </select>
            </div>

            <div className="md:col-span-4">
              <select
                value={queueBucketFilter}
                onChange={(e) => {
                  setQueueBucketFilter(e.target.value as 'ALL' | ExpansionBucketId);
                  setQueuePage(1);
                }}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              >
                <option value="ALL">All 13 Curriculum Domains</option>
                {EXPANSION_CURRICULUM_BUCKETS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queueSearch}
                onChange={(e) => {
                  setQueueSearch(e.target.value);
                  setQueuePage(1);
                }}
                placeholder="Search ID, subtopic, stem, or citation..."
                className="w-full pl-8 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>
        </div>

        {loadingQueue ? (
          <div className="p-8 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-teal-700" />
            Loading paginated review queue...
          </div>
        ) : displayedQueueQuestions.length === 0 ? (
          <div className="p-8 text-center space-y-1">
            <p className="text-sm font-medium text-[#0B1F3A]">
              No questions in this queue filter
            </p>
            <p className="text-xs text-slate-500">
              Switch governance filter above or generate a new 10-question draft batch to inspect candidate items.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {displayedQueueQuestions.map((q) => {
              const isExpanded = expandedReviewId === q.id;
              const isChecked = selectedQueueIds.includes(q.id);
              const rejected = isQuestionRejected(q);
              const approved = !rejected && isQuestionExamEligible(q);
              const letters = ['A', 'B', 'C', 'D', 'E'] as const;

              return (
                <div key={q.id} className="p-4 space-y-3 hover:bg-slate-50/40">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      {isAdmin && (
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() =>
                            setSelectedQueueIds((prev) =>
                              prev.includes(q.id)
                                ? prev.filter((id) => id !== q.id)
                                : [...prev, q.id]
                            )
                          }
                          className="mt-1 rounded border-slate-300 text-teal-700"
                        />
                      )}
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500">
                          <span className="font-semibold text-[#0B1F3A]">{q.id}</span>
                          <span>·</span>
                          <span className="font-sans text-slate-700">{q.topic}</span>
                          {q.subtopic && (
                            <>
                              <span>·</span>
                              <span className="font-sans text-slate-600">{q.subtopic}</span>
                            </>
                          )}
                          <span>·</span>
                          <span>{q.difficulty}</span>
                          <span>·</span>
                          <span
                            className={`font-sans font-semibold ${
                              rejected
                                ? 'text-rose-700'
                                : approved
                                ? 'text-emerald-700'
                                : 'text-amber-800'
                            }`}
                          >
                            {rejected
                              ? 'REJECTED / HELD'
                              : approved
                              ? `Medically Verified (${q.reviewedBy || 'Editorial Board'})`
                              : 'DRAFT — PENDING MEDICAL VERIFICATION'}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed line-clamp-2">
                          {q.stem}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setExpandedReviewId(isExpanded ? null : q.id)}
                        className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                      >
                        {isExpanded ? 'Hide Inspection' : 'Inspect Full Question'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuestionInEditor(q)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                      >
                        <Edit3 className="w-3 h-3" />
                        Edit in 11-Part Author
                      </button>
                      {isAdmin && !approved && (
                        <button
                          type="button"
                          disabled={reviewActionBusyId === q.id}
                          onClick={() => handleReviewDecision([q.id], 'approve')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 disabled:opacity-45"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Approve &amp; Publish
                        </button>
                      )}
                      {isAdmin && (
                        <button
                          type="button"
                          disabled={reviewActionBusyId === q.id}
                          onClick={() => handleReviewDecision([q.id], 'return_for_revision')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 disabled:opacity-45"
                        >
                          Return for Revision
                        </button>
                      )}
                      {isAdmin && !rejected && (
                        <button
                          type="button"
                          disabled={reviewActionBusyId === q.id}
                          onClick={() => handleReviewDecision([q.id], 'reject')}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-45"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      )}
                    </div>
                  </div>

                  {checkpointPermissionDenied && (
                    <div className="mt-2 p-2.5 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-900">
                      Durable checkpoint write to <code>/qbankExpansionCheckpoints</code> requires manual deployment of updated <code>/firestore.rules</code> ({MANUAL_FIRESTORE_RULES_DEPLOY_STEPS[1]}).
                    </div>
                  )}

                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-slate-200 space-y-3 text-xs bg-white p-4 rounded-lg border">
                      {q.generationMetadata?.learningObjective && (
                        <p className="text-slate-600">
                          <strong>Learning Objective:</strong>{' '}
                          {q.generationMetadata.learningObjective}
                        </p>
                      )}
                      <p className="text-sm text-[#0B1F3A] leading-relaxed whitespace-pre-line">
                        {q.stem}
                      </p>

                      {q.labs && q.labs.length > 0 && (
                        <div className="overflow-x-auto border border-slate-200 rounded-lg">
                          <table className="w-full text-left text-xs font-mono">
                            <thead className="bg-slate-50 border-b border-slate-200">
                              <tr>
                                <th className="py-1.5 px-3">Investigation</th>
                                <th className="py-1.5 px-3">Result</th>
                                <th className="py-1.5 px-3">Reference</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {q.labs.map((l, idx) => (
                                <tr key={idx}>
                                  <td className="py-1.5 px-3 font-sans">{l.parameter}</td>
                                  <td className="py-1.5 px-3 font-semibold">{l.value}</td>
                                  <td className="py-1.5 px-3 text-slate-500">{l.referenceRange}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      <div className="space-y-1.5">
                        {q.options.map((opt, idx) => (
                          <div
                            key={idx}
                            className={`p-2.5 rounded-lg border ${
                              idx === q.correctIndex
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 font-medium'
                                : 'bg-slate-50/50 border-slate-200 text-slate-700'
                            }`}
                          >
                            <div>
                              <strong>{letters[idx]}.</strong> {opt}
                            </div>
                            {q.explanation?.optionBreakdowns?.[idx] && (
                              <div className="text-[11px] text-slate-600 mt-1 font-normal">
                                {q.explanation.optionBreakdowns[idx]}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                        <div>
                          <p className="font-semibold text-[#0B1F3A]">Correct Rationale</p>
                          <p className="text-slate-700 mt-0.5 leading-relaxed">
                            {q.explanation.correctRationale}
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-[#0B1F3A]">
                            Guideline &amp; Trial References
                          </p>
                          <ul className="mt-0.5 space-y-1 text-slate-700">
                            {(q.explanation.references || []).map((r, rIdx) => (
                              <li key={rIdx} className="flex items-center justify-between gap-2">
                                <span>
                                  {r.citation} ({r.year}) · <span className="font-mono">{r.doiOrPmid}</span>
                                </span>
                                {r.url && (
                                  <a
                                    href={r.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-teal-700 font-semibold shrink-0"
                                  >
                                    Verify <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {Array.isArray(q.approvalHistory) && q.approvalHistory.length > 0 && (
                        <div className="pt-2 border-t border-slate-100 space-y-1">
                          <p className="font-semibold text-[#0B1F3A]">
                            Approval &amp; Audit History ({q.approvalHistory.length})
                          </p>
                          <ul className="space-y-1 text-slate-700">
                            {q.approvalHistory.map((h, hIdx) => (
                              <li key={hIdx}>
                                <strong>{h.action}</strong> by <span className="font-mono">{h.actorEmail}</span>{' '}
                                · <span className="font-mono">{h.timestampIso.slice(0, 16).replace('T', ' ')}</span>{' '}
                                — {h.notes}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Queue Pagination Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="font-mono text-slate-600 tabular-nums">
            Page {queueData?.page ?? queuePage} of {queueData?.totalPages ?? 1} (
            {queueData?.totalMatched ?? displayedQueueQuestions.length} matching records)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={queuePage <= 1}
              onClick={() => setQueuePage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              type="button"
              disabled={queueData ? queuePage >= queueData.totalPages : displayedQueueQuestions.length < 15}
              onClick={() => setQueuePage((p) => p + 1)}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-white border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
