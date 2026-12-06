import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileCheck2,
  Image as ImageIcon,
  Loader2,
  Lock,
  LogIn,
  Pause,
  Play,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { DocumentSnapshot } from 'firebase/firestore';
import { useCardiology } from '../context/CardiologyContext';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_PILOT_TARGET_TOTAL,
} from '../data/cardiologyCurriculum';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry';
import { CARDIOLOGY_COLLECTIONS, CARDIOLOGY_STORAGE_KEYS } from '../lib/cardiologyIsolation';
import {
  CARDIOLOGY_DIFFICULTIES,
  CARDIOLOGY_QUESTION_TYPES,
  CARDIOLOGY_TOPICS,
  type CardiologyBatchGenerationRequest,
  type CardiologyContentWorkflowStatus,
  type CardiologyGuidelineFramework,
  type CardiologyPilotBatchCheckpoint,
  type CardiologyQuestion,
  type CardiologyQuestionDifficulty,
  type CardiologyQuestionIndexItem,
  type CardiologyQuestionType,
  type CardiologyTopic,
} from '../types/cardiology';
import {
  applyCardiologyGovernanceTransition,
  fetchCardiologyQuestionById,
  fetchPaginatedCardiologyQuestionIndex,
  saveCardiologyDraftToFirestore,
  savePilotBatchCheckpointToFirestore,
  type GovernanceAction,
} from '../utils/cardiologyFirestoreBank';
import {
  canPublishCardiologyQuestion,
  validateCardiologyQuestion,
} from '../utils/cardiologyQualityControl';
import { EcgAdminDatasetManager } from './ecg/EcgAdminDatasetManager';
import { EcgAdminQuestionAuthoring } from './ecg/EcgAdminQuestionAuthoring';
import { EchoAdminExamReadinessPanel } from './echo/EchoAdminExamReadinessPanel';
import { EchoAdminMediaManager } from './echo/EchoAdminMediaManager';
import { EchoAdminQuestionStudio } from './echo/EchoAdminQuestionStudio';
import { AngioAdminStudio } from './angio/AngioAdminStudio';
import { CmrAdminStudio } from './cmr/CmrAdminStudio';
import { CtAdminStudio } from './ct/CtAdminStudio';
import { HaemodynamicAdminStudio } from './haemodynamics/HaemodynamicAdminStudio';
import { IntegratedCaseAdminStudio } from './integrated/IntegratedCaseAdminStudio';
import { ProductionReadinessHubView } from './readiness/ProductionReadinessHubView';
import { GeneralQuestionBankAdminPanel } from './GeneralQuestionBankAdminPanel';
import { BetaAccessAdminConsole } from './admin/BetaAccessAdminConsole';

type AdminTab =
  | 'shared-beta'
  | 'production-readiness'
  | 'general-qbank'
  | 'review'
  | 'ecg-datasets'
  | 'ecg-questions'
  | 'echo-media'
  | 'echo-questions'
  | 'echo-exam-readiness'
  | 'angio-studio'
  | 'cmr-studio'
  | 'ct-studio'
  | 'haemodynamics-studio'
  | 'integrated-cases-studio'
  | 'generator'
  | 'audit';

const WORKFLOW_STATUS_FILTERS: (CardiologyContentWorkflowStatus | 'ALL')[] = [
  'ALL',
  'Imported',
  'Technical Validation',
  'Draft',
  'Evidence Verification',
  'Specialist Review',
  'Approved',
  'Published',
  'Returned for Revision',
  'Rejected',
  'Withdrawn',
];

const GOVERNANCE_STAGES = [
  {
    step: '01',
    name: 'Draft',
    detail: 'Manual specialist authoring or AI-assisted draft generation strictly isolated from learners.',
  },
  {
    step: '02',
    name: 'Evidence Verification',
    detail: 'Verify exact ESC / ACC-AHA guideline citations, classes of recommendation, and trial references.',
  },
  {
    step: '03',
    name: 'Specialist Review',
    detail: 'Cardiology specialist medical audit of vignette plausibility, distractors, and imaging findings.',
  },
  {
    step: '04',
    name: 'Approved',
    detail: 'Signed off by an authorised cardiology reviewer; eligible for release scheduling.',
  },
  {
    step: '05',
    name: 'Published',
    detail: 'Visible to learners in Question Bank, Mock Exams, ECG/Echo Masterclasses, and Revision tools.',
  },
] as const;

const MEDIA_PROVENANCE_FIELDS = [
  'Original source & verifiable source URL',
  'Author or contributing institution',
  'Explicit educational licence (e.g. CC BY / CC BY-SA / Public Domain / Original Educational)',
  'Attribution requirements displayed beside the case',
  'Media type (12-lead ECG, TTE/TOE still, cine loop, angiography, CMR/CT, or simulation)',
  'Diagnostic category & clinical presentation tag',
  'De-identification verification status (zero PHI permitted)',
  'Specialist medical validation status before learner release',
] as const;

export const CardiologyAdminView: React.FC = () => {
  const {
    user,
    authReady,
    isAdmin,
    isBootstrappedAdmin,
    betaAccess,
    betaAccessLoading,
    signInAsAdministrator,
    signOutUser,
    isolationReport,
    setActiveModule,
  } = useCardiology();
  const [activeTab, setActiveTab] = useState<AdminTab>('shared-beta');
  const [serverAdminStatus, setServerAdminStatus] = useState<
    'idle' | 'checking' | 'authorized' | 'denied'
  >('idle');
  const [serverDeniedReason, setServerDeniedReason] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const verifyServerSession = async () => {
      if (!user || !user.emailVerified) {
        setServerAdminStatus('denied');
        setServerDeniedReason(
          'Administrator privileges require signing in with an authorized administrator Google account.'
        );
        return;
      }
      setServerAdminStatus('checking');
      try {
        const idToken = await user.getIdToken();
        const res = await fetch('/api/cardiology/admin/verify-session', {
          headers: { Authorization: `Bearer ${idToken}` },
        });
        const data = (await res.json().catch(() => ({}))) as {
          authorized?: boolean;
          error?: string;
        };
        if (cancelled) return;
        if (res.ok && data.authorized === true) {
          setServerAdminStatus('authorized');
          setServerDeniedReason(null);
        } else {
          setServerAdminStatus('denied');
          setServerDeniedReason(
            data.error ||
              'Access denied: Your signed-in account does not hold an authorized administrator role.'
          );
        }
      } catch {
        if (cancelled) return;
        setServerAdminStatus('denied');
        setServerDeniedReason('Unable to verify administrator session with the server.');
      }
    };
    void verifyServerSession();
    return () => {
      cancelled = true;
    };
  }, [user, betaAccess?.account.role]);

  // Review Queue State
  const [queueItems, setQueueItems] = useState<CardiologyQuestionIndexItem[]>([]);
  const [queueCursor, setQueueCursor] = useState<DocumentSnapshot | null>(null);
  const [queueHasMore, setQueueHasMore] = useState(false);
  const [queueLoading, setQueueLoading] = useState(false);
  const [queueError, setQueueError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<CardiologyContentWorkflowStatus | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<CardiologyTopic | 'ALL'>('ALL');

  const [selectedQuestion, setSelectedQuestion] = useState<CardiologyQuestion | null>(null);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [reviewNotes, setReviewNotes] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editVignette, setEditVignette] = useState('');
  const [editCorrectExplanation, setEditCorrectExplanation] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // AI Question Generator State (Section 12)
  const [genCategory, setGenCategory] = useState<CardiologyTopic>(CARDIOLOGY_TOPICS[0]);
  const [genSubcategory, setGenSubcategory] = useState('');
  const [genDifficulty, setGenDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [genType, setGenType] = useState<CardiologyQuestionType>(
    'Most appropriate definitive treatment'
  );
  const [genCount, setGenCount] = useState(5);
  const [genFramework, setGenFramework] = useState<CardiologyGuidelineFramework>(
    'Comparative (ESC vs ACC/AHA)'
  );
  const [genSpecificGuideline, setGenSpecificGuideline] = useState('');
  const [genSpecificTrial, setGenSpecificTrial] = useState('');
  const [genScenario, setGenScenario] = useState('');
  const [genObjective, setGenObjective] = useState('');
  const [genLoading, setGenLoading] = useState(false);
  const [genFeedback, setGenFeedback] = useState<string | null>(null);
  const [genError, setGenError] = useState<string | null>(null);

  // Pilot 100 Resumable Batch Runner State (Section 17)
  const [pilotCheckpoint, setPilotCheckpoint] = useState<CardiologyPilotBatchCheckpoint>({
    id: 'pilot_100_v1',
    status: 'idle',
    targetTotal: CARDIOLOGY_PILOT_TARGET_TOTAL,
    generatedCount: 0,
    verifiedRefCount: 0,
    unverifiedRefCount: 0,
    completedByCategory: {},
    failedBatches: [],
    updatedAtIso: new Date().toISOString(),
  });
  const pilotPausedRef = useRef(false);

  const loadQueue = useCallback(async () => {
    if (!isAdmin) return;
    setQueueLoading(true);
    setQueueError(null);
    try {
      const res = await fetchPaginatedCardiologyQuestionIndex({
        scope: 'admin',
        pageSize: 40,
        category: categoryFilter,
        workflowStatus: statusFilter,
        bypassCache: true,
      });
      setQueueItems(res.items);
      setQueueCursor(res.lastDoc);
      setQueueHasMore(res.hasMore);
    } catch (err) {
      setQueueError(
        err instanceof Error ? err.message : 'Unable to load Specialist Review Queue.'
      );
    } finally {
      setQueueLoading(false);
    }
  }, [categoryFilter, isAdmin, statusFilter]);

  useEffect(() => {
    if (activeTab === 'review' && isAdmin) {
      void loadQueue();
    }
  }, [activeTab, isAdmin, loadQueue]);

  const handleLoadMoreQueue = async () => {
    if (!queueCursor || queueLoading) return;
    setQueueLoading(true);
    try {
      const res = await fetchPaginatedCardiologyQuestionIndex({
        scope: 'admin',
        pageSize: 40,
        cursorDoc: queueCursor,
        category: categoryFilter,
        workflowStatus: statusFilter,
        bypassCache: true,
      });
      setQueueItems((prev) => {
        const seen = new Set(prev.map((i) => i.id));
        return [...prev, ...res.items.filter((i) => !seen.has(i.id))];
      });
      setQueueCursor(res.lastDoc);
      setQueueHasMore(res.hasMore);
    } finally {
      setQueueLoading(false);
    }
  };

  const handleInspectQuestion = async (id: string) => {
    setLoadingQuestion(true);
    setActionFeedback(null);
    try {
      const q = await fetchCardiologyQuestionById(id, { forceServer: true, learnerOnly: false });
      setSelectedQuestion(q);
      if (q) {
        setEditTitle(q.title);
        setEditVignette(q.clinicalVignette);
        setEditCorrectExplanation(q.correctAnswerExplanation);
        setReviewNotes(q.reviewNotes || '');
      }
    } finally {
      setLoadingQuestion(false);
    }
  };

  const handleGovernanceAction = async (action: GovernanceAction) => {
    if (!selectedQuestion) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const updated = await applyCardiologyGovernanceTransition({
        questionId: selectedQuestion.id,
        action,
        expectedVersion: selectedQuestion.version || 1,
        reviewNotes: reviewNotes.trim() || undefined,
        editedFields:
          action === 'edit'
            ? {
                title: editTitle.trim(),
                clinicalVignette: editVignette.trim(),
                correctAnswerExplanation: editCorrectExplanation.trim(),
              }
            : undefined,
      });
      setSelectedQuestion(updated);
      setActionFeedback(
        `Action "${action}" verified via Firestore server readback (now ${updated.workflowStatus} · v${updated.version}).`
      );
      await loadQueue();
    } catch (err) {
      setActionFeedback(
        err instanceof Error ? err.message : 'Governance transition failed.'
      );
    } finally {
      setActionBusy(false);
    }
  };

  const selectedQuality = useMemo(() => {
    if (!selectedQuestion) return null;
    const report = validateCardiologyQuestion(selectedQuestion);
    const publishGate = canPublishCardiologyQuestion(selectedQuestion, report);
    return { report, publishGate };
  }, [selectedQuestion]);

  // Single controlled batch AI generation (always saved as unpublished Draft)
  const runSingleGenerationBatch = async (
    requestPayload: CardiologyBatchGenerationRequest
  ): Promise<{
    savedCount: number;
    skippedDuplicates: number;
    verifiedRefs: number;
    unverifiedRefs: number;
  }> => {
    if (!user) {
      throw new Error('Sign in as an authorised specialist administrator first.');
    }
    const idToken = await user.getIdToken();
    const resp = await fetch('/api/cardiology/generate-questions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({
        request: requestPayload,
        existingStems: [],
      }),
    });
    const json = (await resp.json()) as {
      drafts?: CardiologyQuestion[];
      skippedDuplicates?: number;
      verifiedReferenceCount?: number;
      unverifiedReferenceCount?: number;
      error?: string;
    };
    if (!resp.ok) {
      throw new Error(json.error || `Generation failed with HTTP ${resp.status}.`);
    }

    const drafts = json.drafts || [];
    let savedCount = 0;
    for (const draft of drafts) {
      await saveCardiologyDraftToFirestore(draft);
      savedCount += 1;
    }

    return {
      savedCount,
      skippedDuplicates: json.skippedDuplicates || 0,
      verifiedRefs: json.verifiedReferenceCount || 0,
      unverifiedRefs: json.unverifiedReferenceCount || 0,
    };
  };

  const handleGenerateCustomBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenLoading(true);
    setGenError(null);
    setGenFeedback(null);
    try {
      const result = await runSingleGenerationBatch({
        category: genCategory,
        subcategory: genSubcategory.trim() || undefined,
        difficulty: genDifficulty,
        questionType: genType,
        count: Math.min(10, Math.max(1, genCount)),
        guidelineFramework: genFramework,
        specificGuidelineId: genSpecificGuideline || undefined,
        specificTrialId: genSpecificTrial || undefined,
        clinicalScenario: genScenario.trim() || undefined,
        learningObjective: genObjective.trim() || undefined,
      });
      setGenFeedback(
        `Saved ${result.savedCount} unpublished Draft question(s) to cardio_questions (${result.skippedDuplicates} duplicates skipped, ${result.verifiedRefs} verified refs, ${result.unverifiedRefs} unverified refs). Open the Specialist Review Queue to verify and approve.`
      );
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Unable to generate Cardiology draft batch.');
    } finally {
      setGenLoading(false);
    }
  };

  // Controlled Resumable Pilot 100 Runner (5-question batches with persistent checkpoints)
  const handleRunPilot100 = async () => {
    if (!isAdmin || !user) return;
    pilotPausedRef.current = false;
    let current: CardiologyPilotBatchCheckpoint = {
      ...pilotCheckpoint,
      status: 'running',
      lastError: undefined,
      updatedAtIso: new Date().toISOString(),
    };
    setPilotCheckpoint(current);

    const pilotPlan = CARDIOLOGY_CURRICULUM_DOMAINS.filter((d) => d.pilotTargetQuestions > 0);
    const difficultiesCycle: CardiologyQuestionDifficulty[] = [
      'Advanced',
      'Specialist / Board Examination',
      'Foundation',
    ];

    for (const domain of pilotPlan) {
      let done = current.completedByCategory[domain.topic] || 0;
      while (done < domain.pilotTargetQuestions) {
        if (pilotPausedRef.current) {
          current = {
            ...current,
            status: 'paused',
            updatedAtIso: new Date().toISOString(),
          };
          setPilotCheckpoint(current);
          await savePilotBatchCheckpointToFirestore(current).catch(() => {});
          return;
        }

        const batchCount = Math.min(5, domain.pilotTargetQuestions - done);
        const diff = difficultiesCycle[Math.floor(done / 5) % difficultiesCycle.length];

        try {
          const res = await runSingleGenerationBatch({
            category: domain.topic,
            difficulty: diff,
            questionType: 'Most appropriate definitive treatment',
            count: batchCount,
            guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
          });
          done += res.savedCount;
          current = {
            ...current,
            generatedCount: current.generatedCount + res.savedCount,
            verifiedRefCount: current.verifiedRefCount + res.verifiedRefs,
            unverifiedRefCount: current.unverifiedRefCount + res.unverifiedRefs,
            completedByCategory: {
              ...current.completedByCategory,
              [domain.topic]: done,
            },
            updatedAtIso: new Date().toISOString(),
          };
          setPilotCheckpoint(current);
          await savePilotBatchCheckpointToFirestore(current).catch(() => {});
        } catch (err) {
          const errMsg = err instanceof Error ? err.message : 'Batch failed';
          current = {
            ...current,
            status: 'paused',
            lastError: errMsg,
            failedBatches: [
              ...current.failedBatches,
              { category: domain.topic, error: errMsg, timestampIso: new Date().toISOString() },
            ].slice(-20),
            updatedAtIso: new Date().toISOString(),
          };
          setPilotCheckpoint(current);
          await savePilotBatchCheckpointToFirestore(current).catch(() => {});
          return;
        }
      }
    }

    current = {
      ...current,
      status: 'completed',
      updatedAtIso: new Date().toISOString(),
    };
    setPilotCheckpoint(current);
    await savePilotBatchCheckpointToFirestore(current).catch(() => {});
  };

  const hasVerifiedAdminAccess = Boolean(
    user &&
      user.emailVerified &&
      isAdmin &&
      betaAccess?.permissions.isAdmin &&
      serverAdminStatus === 'authorized'
  );

  if (!authReady || betaAccessLoading || (user && serverAdminStatus === 'checking')) {
    return (
      <div className="min-h-[320px] flex flex-col items-center justify-center gap-3 text-sm text-slate-600 dark:text-slate-300">
        <Loader2 className="h-6 w-6 animate-spin text-[#0B1F3A] dark:text-rose-400" />
        <p>Verifying administrator role with server...</p>
      </div>
    );
  }

  if (!hasVerifiedAdminAccess) {
    const currentRoleLabel = user
      ? betaAccess?.account.role?.replace(/_/g, ' ') || 'LEARNER'
      : 'GUEST (UNAUTHENTICATED)';

    return (
      <section
        role="alert"
        aria-labelledby="admin-access-denied-heading"
        className="mx-auto max-w-2xl rounded-xl border border-rose-200 bg-white p-6 sm:p-8 shadow-xs dark:border-rose-900/60 dark:bg-[#0D1B30]"
      >
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-rose-50 p-2.5 text-[#9F1239] dark:bg-rose-950/60 dark:text-rose-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              HTTP 403 · Server-Enforced Role Authorization
            </p>
            <h1
              id="admin-access-denied-heading"
              className="font-['Plus_Jakarta_Sans'] text-xl font-bold tracking-tight text-[#0B1F3A] dark:text-white"
            >
              Access Denied — Administrator Role Required
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {serverDeniedReason ||
                'Administrator views, draft inspection, and audit exports are restricted to accounts with an authorized administrator role.'}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-slate-500 dark:text-slate-400">Current Session</span>
            <span className="font-semibold text-[#0B1F3A] dark:text-white">
              {user ? user.email : 'Guest Learning Mode (Signed Out)'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-slate-500 dark:text-slate-400">Authorized Role</span>
            <span className="font-semibold text-[#9F1239] dark:text-rose-400">
              {currentRoleLabel}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveModule('dashboard')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 dark:hover:bg-rose-600 cursor-pointer"
          >
            Return to Learning Dashboard
          </button>
          <button
            type="button"
            onClick={() => void signInAsAdministrator()}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Sign In with Administrator Account</span>
          </button>
          {user && (
            <button
              type="button"
              onClick={() => {
                void signOutUser();
                setActiveModule('dashboard');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              Sign Out &amp; Continue as Guest
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
            Specialist Governance, Audit Export &amp; Access Management
          </p>
          <h1 className="mt-1 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Cardiology Admin Portal
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            5-stage specialist medical review queue, read-only 9-bank audit export, server-side
            draft governance, and database isolation audit.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4" />
            <span>
              {isBootstrappedAdmin
                ? 'Primary Administrator (Server-Verified)'
                : `${betaAccess?.account.role?.replace(/_/g, ' ') || 'Administrator'} (Server-Verified)`}
            </span>
          </div>
        </div>
      </section>

      {/* Admin Tabs */}
      <nav className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {(
          [
            { id: 'shared-beta', label: 'Shared Beta, Users & Invitations (Phase 7H)' },
            { id: 'production-readiness', label: 'Production Readiness & Governance (Phase 6.5)' },
            { id: 'general-qbank', label: 'General Question Bank & 9-Bank Audit Export' },
            { id: 'review', label: 'Specialist Review Queue' },
            { id: 'ecg-datasets', label: 'ECG Dataset Manager (Phase 3B)' },
            { id: 'ecg-questions', label: 'ECG Question Studio (Phase 3C)' },
            { id: 'echo-media', label: 'Echo Media Manager (Phase 4A)' },
            { id: 'echo-questions', label: 'Echo Question Studio (Phase 4D)' },
            { id: 'echo-exam-readiness', label: 'Echo Exam Readiness (Phase 4E)' },
            { id: 'angio-studio', label: 'Coronary Angiography Studio (Phase 5A)' },
            { id: 'cmr-studio', label: 'Cardiac MRI Studio (Phase 5B)' },
            { id: 'ct-studio', label: 'Cardiac CT Studio (Phase 5C)' },
            { id: 'haemodynamics-studio', label: 'Invasive Haemodynamics Studio (Phase 5D)' },
            { id: 'integrated-cases-studio', label: 'Integrated Cases Studio (Phase 5E)' },
            { id: 'generator', label: 'AI Question Generator & Pilot 100' },
            { id: 'audit', label: 'Isolation & Governance Audit' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* =================================================================== */}
      {/* TAB 00: SHARED LEARNING BETA, USERS & INVITATIONS (PHASE 7H)        */}
      {/* =================================================================== */}
      {activeTab === 'shared-beta' && <BetaAccessAdminConsole />}

      {/* =================================================================== */}
      {/* TAB 0: PRODUCTION READINESS & SPECIALIST GOVERNANCE (PHASE 6.5)     */}
      {/* =================================================================== */}
      {activeTab === 'production-readiness' &&
        (isAdmin ? (
          <ProductionReadinessHubView />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Administrator Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Production readiness auditing, unified Firestore seeding, specialist review governance,
              controlled release gates, and secret-free backup tools are restricted to authorised
              Cardiology administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 0B: GENERAL CARDIOLOGY QUESTION BANK STUDIO (PHASE 7A)          */}
      {/* =================================================================== */}
      {activeTab === 'general-qbank' &&
        (isAdmin ? (
          <GeneralQuestionBankAdminPanel />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Administrator Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Unpublished Phase 7A general cardiology question drafts, authoring manifests, quality
              control reports, and backup exports are strictly restricted to authorised Cardiology
              administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 4: ECHO MEDIA MANAGER (PHASE 4A)                                */}
      {/* =================================================================== */}
      {activeTab === 'echo-media' &&
        (isAdmin ? (
          <EchoAdminMediaManager />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Echocardiography media uploads, calibration metadata, specialist checklist validation,
              and case publishing controls are restricted to authorised Cardiology specialist
              administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 4B: ECHO QUESTION STUDIO (PHASE 4D)                             */}
      {/* =================================================================== */}
      {activeTab === 'echo-questions' &&
        (isAdmin ? (
          <EchoAdminQuestionStudio />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              The 60-item unpublished Phase 4D Echocardiography question bank, visual verification
              sign-off, calculation verification, and specialist publishing controls are strictly
              restricted to authorised Cardiology administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 4C: ECHO EXAM READINESS DASHBOARD (PHASE 4E)                    */}
      {/* =================================================================== */}
      {activeTab === 'echo-exam-readiness' &&
        (isAdmin ? (
          <EchoAdminExamReadinessPanel
            onNavigateAdminTab={(tab) => setActiveTab(tab)}
            onOpenEchoExamPreview={() => setActiveModule('echo')}
          />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Echocardiography examination readiness metrics, media attribution audits, and
              examination preview controls are restricted to authorised Cardiology administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 5A: CORONARY ANGIOGRAPHY STUDIO (PHASE 5A)                      */}
      {/* =================================================================== */}
      {activeTab === 'angio-studio' &&
        (isAdmin ? (
          <AngioAdminStudio />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Coronary angiography clinical media uploads, annotation editors, 30-item pilot question
              review, and Firestore seeding controls are restricted to authorised Cardiology
              specialist administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 5B: CARDIAC MRI STUDIO (PHASE 5B)                               */}
      {/* =================================================================== */}
      {activeTab === 'cmr-studio' &&
        (isAdmin ? (
          <CmrAdminStudio />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Cardiac MRI clinical media uploads, sequence/plane metadata, specialist checklist
              review, 30-item pilot question preview, and Firestore seeding controls are restricted
              to authorised Cardiology specialist administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 5C: CARDIAC CT STUDIO (PHASE 5C)                                */}
      {/* =================================================================== */}
      {activeTab === 'ct-studio' &&
        (isAdmin ? (
          <CtAdminStudio />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Cardiac CT clinical media uploads, acquisition/reconstruction metadata, specialist
              checklist review, 30-item pilot question preview, and Firestore seeding controls are
              restricted to authorised Cardiology specialist administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 5D: INVASIVE HAEMODYNAMICS STUDIO (PHASE 5D)                    */}
      {/* =================================================================== */}
      {activeTab === 'haemodynamics-studio' &&
        (isAdmin ? (
          <HaemodynamicAdminStudio />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Invasive Haemodynamics clinical cases, provenance/calibration lockouts, 30-item pilot
              question governance, and Firestore seeding controls are restricted to authorised
              Cardiology specialist administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 5E: INTEGRATED CLINICAL CASES STUDIO (PHASE 5E)                 */}
      {/* =================================================================== */}
      {activeTab === 'integrated-cases-studio' &&
        (isAdmin ? (
          <IntegratedCaseAdminStudio />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Integrated Multimodal Clinical Cases, cross-modality dependency gates, 60-item pilot
              question governance, and Firestore seeding controls are restricted to authorised
              Cardiology specialist administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 2: ECG DATASET MANAGER (PHASE 3B)                               */}
      {/* =================================================================== */}
      {activeTab === 'ecg-datasets' &&
        (isAdmin ? (
          <EcgAdminDatasetManager />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              Unpublished clinical ECG datasets, original diagnostic annotations, WFDB imports, and
              specialist publishing controls are strictly restricted to authorised Cardiology
              administrators.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 3: ECG QUESTION STUDIO (PHASE 3C)                               */}
      {/* =================================================================== */}
      {activeTab === 'ecg-questions' &&
        (isAdmin ? (
          <EcgAdminQuestionAuthoring />
        ) : (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-8 text-center space-y-2">
            <Lock className="h-6 w-6 text-slate-400 mx-auto" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Authorised Cardiology Specialist Sign-In Required
            </h2>
            <p className="max-w-lg mx-auto text-xs text-slate-600 dark:text-slate-400">
              The 60-item unpublished ECG draft bank, specialist annotation editor, and caliper
              measurement validator are restricted to authorised Cardiology specialist reviewers.
            </p>
          </section>
        ))}

      {/* =================================================================== */}
      {/* TAB 1: SPECIALIST REVIEW QUEUE                                      */}
      {/* =================================================================== */}
      {activeTab === 'review' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Queue List */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                Question Review Queue ({queueItems.length})
              </h2>
              <button
                type="button"
                disabled={!isAdmin || queueLoading}
                onClick={() => void loadQueue()}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B1F3A] dark:text-slate-400"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${queueLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as CardiologyContentWorkflowStatus | 'ALL')
                }
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {WORKFLOW_STATUS_FILTERS.map((st) => (
                  <option key={st} value={st}>
                    {st === 'ALL' ? 'All Workflow Stages' : st}
                  </option>
                ))}
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as CardiologyTopic | 'ALL')}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="ALL">All 22 Categories</option>
                {CARDIOLOGY_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {queueError && (
              <p className="mt-3 text-xs text-[#9F1239] dark:text-rose-400">{queueError}</p>
            )}

            <div className="mt-4 max-h-[540px] space-y-2 overflow-y-auto pr-1">
              {!isAdmin ? (
                <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  Sign in as an authorised specialist administrator to inspect unpublished drafts and
                  review queue items in <code className="font-mono">cardio_questions</code>.
                </p>
              ) : queueItems.length === 0 && !queueLoading ? (
                <p className="rounded-lg border border-dashed border-slate-200 p-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  No questions match the current workflow/category filter. Generate unpublished
                  drafts in the AI Question Generator tab.
                </p>
              ) : (
                queueItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => void handleInspectQuestion(item.id)}
                    className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${
                      selectedQuestion?.id === item.id
                        ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                        : 'border-slate-200 hover:bg-slate-50/70 dark:border-slate-800 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                        {item.workflowStatus} · v{item.version}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{item.id}</span>
                    </div>
                    <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-slate-100">
                      {item.category}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      {item.subcategory} · {item.difficulty}
                      {item.unverifiedReferenceCount > 0 &&
                        ` · ${item.unverifiedReferenceCount} unverified ref`}
                    </div>
                  </button>
                ))
              )}
            </div>

            {queueHasMore && (
              <button
                type="button"
                onClick={() => void handleLoadMoreQueue()}
                className="mt-3 w-full rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
              >
                Load More Queue Items
              </button>
            )}
          </section>

          {/* Right Specialist Inspector & Transactional Controls */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-7">
            {loadingQuestion ? (
              <div className="flex items-center gap-2 py-12 text-xs text-slate-500">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading full question record from server...</span>
              </div>
            ) : !selectedQuestion ? (
              <div className="py-12 text-center text-xs text-slate-500 dark:text-slate-400">
                Select a question from the Specialist Review Queue to inspect clinical quality
                checks, verify citations, edit content, or apply a transactional governance status
                change.
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                      {selectedQuestion.workflowStatus} ·{' '}
                      {selectedQuestion.published ? 'PUBLISHED' : 'UNPUBLISHED'} · v
                      {selectedQuestion.version}
                    </div>
                    <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                      {selectedQuestion.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedQuestion.category} · {selectedQuestion.subcategory} ·{' '}
                      {selectedQuestion.difficulty}
                    </p>
                  </div>
                </div>

                {/* Automated Quality Control Report */}
                {selectedQuality && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#0B1F3A] dark:text-white">
                        Automated Quality Validation ({selectedQuality.report.passed ? 'PASSED' : 'ISSUES FOUND'})
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        Publish Gate: {selectedQuality.publishGate.allowed ? 'ELIGIBLE' : 'BLOCKED'}
                      </span>
                    </div>
                    {selectedQuality.report.issues.length > 0 ? (
                      <ul className="mt-2 space-y-1 text-[11px]">
                        {selectedQuality.report.issues.map((issue, idx) => (
                          <li key={`${issue.code}_${idx}`} className="flex items-start gap-1.5">
                            <AlertTriangle
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                issue.severity === 'error'
                                  ? 'text-[#9F1239] dark:text-rose-400'
                                  : 'text-amber-600 dark:text-amber-400'
                              }`}
                            />
                            <span className="text-slate-700 dark:text-slate-300">
                              [{issue.severity.toUpperCase()}] {issue.message}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                        Zero automated quality errors or warnings detected.
                      </p>
                    )}
                  </div>
                )}

                {/* Inline Editable Fields */}
                <div className="space-y-3 text-xs">
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Internal Title (hidden from learners before answer)
                    </span>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Clinical Vignette
                    </span>
                    <textarea
                      rows={4}
                      value={editVignette}
                      onChange={(e) => setEditVignette(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Correct Answer Explanation
                    </span>
                    <textarea
                      rows={3}
                      value={editCorrectExplanation}
                      onChange={(e) => setEditCorrectExplanation(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white p-2.5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Specialist Review Notes (recorded in Approval History)
                    </span>
                    <input
                      type="text"
                      value={reviewNotes}
                      onChange={(e) => setReviewNotes(e.target.value)}
                      placeholder="Optional note on guideline alignment, edits made, or rejection rationale..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </label>
                </div>

                {/* Transactional Governance Action Buttons */}
                <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('edit')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                  >
                    Save Edits
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('move_evidence_verification')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Evidence Verification
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('move_specialist_review')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Specialist Review
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('approve')}
                    className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy || !selectedQuality?.publishGate.allowed}
                    onClick={() => void handleGovernanceAction('publish')}
                    className="rounded-lg bg-[#0B1F3A] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700"
                  >
                    Publish to Learners
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('return_for_revision')}
                    className="rounded-lg border border-amber-300 px-3 py-1.5 text-xs font-medium text-amber-800 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300"
                  >
                    Return for Revision
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('flag')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Flag
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('unpublish')}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                  >
                    Unpublish
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('reject')}
                    className="rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleGovernanceAction('withdraw')}
                    className="rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400"
                  >
                    Withdraw
                  </button>
                </div>

                {actionFeedback && (
                  <p className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-[#0B1F3A] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    {actionFeedback}
                  </p>
                )}

                {/* Immutable Approval History */}
                <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                  <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Approval History ({selectedQuestion.approvalHistory?.length || 0})
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                    {(selectedQuestion.approvalHistory || []).map((h, i) => (
                      <li key={`${h.timestampIso}_${i}`} className="font-mono">
                        [{h.timestampIso.slice(0, 19).replace('T', ' ')}] {h.action}:{' '}
                        {h.fromStatus} → {h.toStatus} by {h.actorEmail}
                        {h.notes ? ` — ${h.notes}` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: AI QUESTION GENERATOR & PILOT 100 BATCH RUNNER               */}
      {/* =================================================================== */}
      {activeTab === 'generator' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Custom Batch Generator Form (Section 12) */}
          <form
            onSubmit={(e) => void handleGenerateCustomBatch(e)}
            className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-7"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                Controlled AI Draft Question Generator
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Executes server-side via <code className="font-mono">/api/cardiology/generate-questions</code>{' '}
              using free-tier <code className="font-mono">gemini-4-hydrogen</code>. Every generated
              question is saved strictly as an unpublished <strong>Draft</strong>.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3.5 text-xs sm:grid-cols-2">
              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Curriculum Category
                </span>
                <select
                  value={genCategory}
                  onChange={(e) => setGenCategory(e.target.value as CardiologyTopic)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {CARDIOLOGY_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Subcategory (optional)
                </span>
                <input
                  type="text"
                  value={genSubcategory}
                  onChange={(e) => setGenSubcategory(e.target.value)}
                  placeholder="e.g. NSTEMI antithrombotic escalation"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Difficulty</span>
                <select
                  value={genDifficulty}
                  onChange={(e) =>
                    setGenDifficulty(e.target.value as CardiologyQuestionDifficulty)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {CARDIOLOGY_DIFFICULTIES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Question Type (18 formats)
                </span>
                <select
                  value={genType}
                  onChange={(e) => setGenType(e.target.value as CardiologyQuestionType)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {CARDIOLOGY_QUESTION_TYPES.map((qt) => (
                    <option key={qt} value={qt}>
                      {qt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Batch Size (Default 5 · Max 10)
                </span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={genCount}
                  onChange={(e) => setGenCount(Math.min(10, Math.max(1, Number(e.target.value) || 5)))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Guideline Framework
                </span>
                <select
                  value={genFramework}
                  onChange={(e) =>
                    setGenFramework(e.target.value as CardiologyGuidelineFramework)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="Comparative (ESC vs ACC/AHA)">Comparative (ESC vs ACC/AHA)</option>
                  <option value="ESC">ESC Only</option>
                  <option value="ACC/AHA">ACC/AHA Only</option>
                  <option value="International / General">International / General</option>
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Anchor Verified Guideline (optional)
                </span>
                <select
                  value={genSpecificGuideline}
                  onChange={(e) => setGenSpecificGuideline(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="">Auto-match category verified guidelines</option>
                  {CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded).map((g) => (
                    <option key={g.id} value={g.id}>
                      [{g.publicationYear}] {g.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Anchor Landmark Trial (optional)
                </span>
                <select
                  value={genSpecificTrial}
                  onChange={(e) => setGenSpecificTrial(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <option value="">None / auto-match category trials</option>
                  {CARDIOLOGY_TRIALS_REGISTRY.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.publicationYear} · {t.journal})
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Specific Clinical Scenario (optional)
                </span>
                <input
                  type="text"
                  value={genScenario}
                  onChange={(e) => setGenScenario(e.target.value)}
                  placeholder="e.g. 68yo with low-flow low-gradient AS, LVEF 35%, dobutamine stress echo..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Desired Learning Objective (optional)
                </span>
                <input
                  type="text"
                  value={genObjective}
                  onChange={(e) => setGenObjective(e.target.value)}
                  placeholder="e.g. Distinguish ESC vs ACC/AHA intervention thresholds in asymptomatic severe AS"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            {genError && (
              <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-200">
                {genError}
              </div>
            )}
            {genFeedback && (
              <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200">
                {genFeedback}
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={!isAdmin || genLoading}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700 dark:hover:bg-rose-600"
              >
                {genLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                <span>Generate {genCount} Unpublished Drafts</span>
              </button>
            </div>
          </form>

          {/* Controlled Resumable Pilot 100 Runner (Section 17) */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-5">
            <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              Pilot Question Bank Batch Runner (100 Drafts)
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Resumable 5-question batch generator covering the 12 core pilot categories with
              checkpoint persistence to <code className="font-mono">cardio_expansion_checkpoints</code>.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center font-mono text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Generated</div>
                <div className="mt-0.5 text-base font-bold text-[#0B1F3A] dark:text-white">
                  {pilotCheckpoint.generatedCount}/{pilotCheckpoint.targetTotal}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Verified Refs</div>
                <div className="mt-0.5 text-base font-bold text-emerald-700 dark:text-emerald-400">
                  {pilotCheckpoint.verifiedRefCount}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-[10px] text-slate-500">Status</div>
                <div className="mt-0.5 text-xs font-bold uppercase text-[#9F1239] dark:text-rose-400">
                  {pilotCheckpoint.status}
                </div>
              </div>
            </div>

            {pilotCheckpoint.lastError && (
              <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-[11px] text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
                Paused on error: {pilotCheckpoint.lastError}
              </p>
            )}

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                disabled={!isAdmin || pilotCheckpoint.status === 'running'}
                onClick={() => void handleRunPilot100()}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-40 dark:bg-rose-700"
              >
                <Play className="h-3.5 w-3.5" />
                <span>
                  {pilotCheckpoint.generatedCount > 0 ? 'Resume Pilot Runner' : 'Start Pilot 100'}
                </span>
              </button>
              <button
                type="button"
                disabled={pilotCheckpoint.status !== 'running'}
                onClick={() => {
                  pilotPausedRef.current = true;
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </button>
            </div>

            <div className="mt-4 max-h-64 divide-y divide-slate-100 overflow-y-auto text-xs dark:divide-slate-800">
              {CARDIOLOGY_CURRICULUM_DOMAINS.filter((d) => d.pilotTargetQuestions > 0).map(
                (domain) => {
                  const done = pilotCheckpoint.completedByCategory[domain.topic] || 0;
                  return (
                    <div
                      key={domain.id}
                      className="flex items-center justify-between py-2 text-[11px]"
                    >
                      <span className="truncate text-slate-700 dark:text-slate-300">
                        {domain.topic}
                      </span>
                      <span className="shrink-0 font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {done} / {domain.pilotTargetQuestions}
                      </span>
                    </div>
                  );
                }
              )}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: ISOLATION & GOVERNANCE AUDIT (Preserved Phase 1 Audit)       */}
      {/* =================================================================== */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex items-start gap-3">
                <Database className="mt-0.5 h-5 w-5 text-[#0B1F3A] dark:text-slate-200" />
                <div>
                  <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                    Independent Cardiology Data Isolation Audit
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Two-layer isolation guarantees zero collision with Nephrology Masterclass.
                  </p>
                </div>
              </div>
              <div className="text-right font-mono text-xs">
                <div className="text-slate-500 dark:text-slate-400">Firestore Database ID</div>
                <div className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                  {isolationReport.databaseId}
                </div>
              </div>
            </div>

            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {isolationReport.checks.map((check) => (
                <div key={check.label} className="flex items-start justify-between gap-4 py-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        check.passed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-[#9F1239] dark:text-rose-400'
                      }`}
                    />
                    <div>
                      <div className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                        {check.label}
                      </div>
                      <div className="mt-0.5 text-slate-600 dark:text-slate-400">{check.detail}</div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {check.passed ? 'VERIFIED' : 'CHECK'}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 md:grid-cols-2">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Isolated Firestore Collections ({Object.keys(CARDIOLOGY_COLLECTIONS).length})
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                  {Object.values(CARDIOLOGY_COLLECTIONS).map((col) => (
                    <div key={col} className="truncate rounded bg-slate-50 px-2 py-1 dark:bg-slate-900">
                      /{col}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                  Isolated Browser Storage Keys ({Object.keys(CARDIOLOGY_STORAGE_KEYS).length})
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                  {Object.values(CARDIOLOGY_STORAGE_KEYS).map((key) => (
                    <div key={key} className="truncate rounded bg-slate-50 px-2 py-1 dark:bg-slate-900">
                      {key}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex items-start gap-3">
              <FileCheck2 className="mt-0.5 h-5 w-5 text-[#9F1239] dark:text-rose-400" />
              <div>
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Mandatory 5-Stage Medical Content Governance Workflow
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Unverified AI drafts are blocked at both Firestore security rules and application
                  publishing gates.
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-5">
              {GOVERNANCE_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="font-mono text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                    Stage {stage.step}
                  </div>
                  <div className="mt-1 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    {stage.name}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
              <div className="flex items-center gap-2.5">
                <ImageIcon className="h-4 w-4 text-[#0B1F3A] dark:text-slate-200" />
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  ECG, Echo &amp; Imaging Media Provenance Policy
                </h2>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {MEDIA_PROVENANCE_FIELDS.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#9F1239] dark:bg-rose-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
              <div className="flex items-center gap-2.5">
                <Server className="h-4 w-4 text-[#0B1F3A] dark:text-slate-200" />
                <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                  Free-Tier Operational Compatibility
                </h2>
              </div>
              <dl className="mt-3 space-y-3 text-xs">
                <div className="border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <dt className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                    Bounded Lazy Pagination &amp; Session Cache
                  </dt>
                  <dd className="mt-0.5 text-slate-600 dark:text-slate-400">
                    Paginated Firestore queries only (max 60 index items/page), on-demand question
                    hydration, and 5-minute session cache with automatic invalidation on edits.
                  </dd>
                </div>
                <div className="border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <dt className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                    Server-Side Gemini Rate &amp; Batch Guardrails
                  </dt>
                  <dd className="mt-0.5 text-slate-600 dark:text-slate-400">
                    All Gemini requests execute server-side using free-tier{' '}
                    <code className="font-mono">gemini-4-hydrogen</code> with 5-question default
                    batches (max 10) and exponential backoff.
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
