import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Eye,
  FilePlus2,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../../data/cardiologyGuidelinesRegistry';
import { ECHO_200_QUESTION_CURRICULUM } from '../../data/echoCurriculum';
import type {
  CardiologyGuidelineFramework,
  CardiologyQuestionDifficulty,
  CardiologyTopic,
} from '../../types/cardiology';
import type {
  CardiologyEchoQuestionRecord,
  EchoCurriculumCategory200,
  EchoPilotReadinessSummary,
  EchoQuestionDomain,
} from '../../types/echoQuestions';
import type {
  EchoFirestoreSeedingState,
  EchoFirestoreSeedingVerificationReport,
} from '../../types/echoExamination';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import {
  applyEchoQuestionGovernanceTransition,
  fetchAdminEchoQuestionsFromFirestore,
  seedAndVerifyEchoPilotQuestionBank,
  type EchoQuestionGovernanceAction,
} from '../../utils/echoQuestionBankFirestore';

interface CaseSummaryItem {
  id: string;
  caseCode: string;
  learnerSafeTitle: string;
  published: boolean;
  workflowStatus: string;
  licence: string;
  attributionText: string;
  calibrationStatus: string;
  views: string[];
  assetIds: string[];
}

export function EchoAdminQuestionStudio() {
  const { user, isAdmin } = useCardiology();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [questions, setQuestions] = useState<CardiologyEchoQuestionRecord[]>([]);
  const [readiness, setReadiness] = useState<EchoPilotReadinessSummary | null>(null);
  const [casesSummary, setCasesSummary] = useState<CaseSummaryItem[]>([]);
  const [firestorePersistedCount, setFirestorePersistedCount] = useState<number | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [seedingState, setSeedingState] = useState<EchoFirestoreSeedingState>(
    'repository_drafts_available'
  );
  const [seedingReport, setSeedingReport] =
    useState<EchoFirestoreSeedingVerificationReport | null>(null);
  const [seedingProgress, setSeedingProgress] = useState<{
    batchIndex: number;
    totalBatches: number;
    insertedCount: number;
    preservedCount: number;
  } | null>(null);

  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'queue' | 'author' | 'ai'>(
    'dashboard'
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [domainFilter, setDomainFilter] = useState<EchoQuestionDomain | 'ALL'>('ALL');
  const [completenessFilter, setCompletenessFilter] = useState<
    'ALL' | 'complete_draft' | 'incomplete_template'
  >('ALL');
  const [reviewNotes, setReviewNotes] = useState('');
  const [actionBusy, setActionBusy] = useState(false);

  // Manual Authoring State
  const [authorDomain, setAuthorDomain] = useState<EchoQuestionDomain>(
    'guideline_clinical_reasoning'
  );
  const [authorCategory200, setAuthorCategory200] = useState<EchoCurriculumCategory200>(
    'Valvular heart disease'
  );
  const [authorTopic, setAuthorTopic] = useState<CardiologyTopic>('Valvular heart disease');
  const [authorDifficulty, setAuthorDifficulty] =
    useState<CardiologyQuestionDifficulty>('Advanced');
  const [authorFramework, setAuthorFramework] = useState<CardiologyGuidelineFramework>(
    'Comparative (ESC vs ACC/AHA)'
  );
  const [authorCaseId, setAuthorCaseId] = useState<string>('');
  const [authorTitle, setAuthorTitle] = useState('');
  const [authorVignette, setAuthorVignette] = useState('');
  const [authorOptions, setAuthorOptions] = useState<[string, string, string, string, string]>([
    '',
    '',
    '',
    '',
    '',
  ]);
  const [authorCorrectIdx, setAuthorCorrectIdx] = useState(0);
  const [authorOptionExps, setAuthorOptionExps] = useState<[string, string, string, string, string]>(
    ['', '', '', '', '']
  );
  const [authorExplanation, setAuthorExplanation] = useState('');
  const [authorPathophys, setAuthorPathophys] = useState('');
  const [authorReasoning, setAuthorReasoning] = useState('');
  const [authorManagement, setAuthorManagement] = useState('');
  const [authorPearl, setAuthorPearl] = useState('');
  const [authorTrap, setAuthorTrap] = useState('');
  const [authorGuidelineId, setAuthorGuidelineId] = useState('esc-eacts-2025-vhd');

  // Optional AI Draft Generator State
  const [aiDomain, setAiDomain] = useState<
    'constructed_haemodynamic_calculation' | 'guideline_clinical_reasoning'
  >('guideline_clinical_reasoning');
  const [aiCategory, setAiCategory] = useState<EchoCurriculumCategory200>('Valvular heart disease');
  const [aiDifficulty, setAiDifficulty] = useState<CardiologyQuestionDifficulty>('Advanced');
  const [aiCount, setAiCount] = useState(5);
  const [aiFocus, setAiFocus] = useState('');
  const [aiBusy, setAiBusy] = useState(false);

  const loadCatalog = async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/admin/echo-questions', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to load admin echo question studio.');
      }
      setQuestions(body.questions || []);
      setReadiness(body.readiness || null);
      setCasesSummary(body.casesSummary || []);
      if (!selectedId && Array.isArray(body.questions) && body.questions.length > 0) {
        setSelectedId(body.questions[0].id);
      }

      // Check Firestore authoritative persisted count (non-blocking)
      try {
        const fsDocs = await fetchAdminEchoQuestionsFromFirestore();
        setFirestorePersistedCount(fsDocs.length);
        const totalExpected = Array.isArray(body.questions) ? body.questions.length : 0;
        if (totalExpected > 0 && fsDocs.length >= totalExpected) {
          setSeedingState('firestore_readback_verified');
        } else if (fsDocs.length > 0 && fsDocs.length < totalExpected) {
          setSeedingState('partial_seeding_requiring_retry');
        } else if (totalExpected > 0) {
          setSeedingState('firestore_seeding_pending');
        }
      } catch {
        setFirestorePersistedCount(null);
        setSeedingState('repository_drafts_available');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Echo Question Studio.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCatalog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, user?.uid]);

  const filteredQueue = useMemo(() => {
    return questions.filter((q) => {
      if (domainFilter !== 'ALL' && q.echoDomain !== domainFilter) return false;
      if (completenessFilter !== 'ALL' && q.draftCompletenessStatus !== completenessFilter)
        return false;
      return true;
    });
  }, [questions, domainFilter, completenessFilter]);

  const selectedQuestion = useMemo(
    () => questions.find((q) => q.id === selectedId) || null,
    [questions, selectedId]
  );

  const handleSeedToFirestore = async (resumeFromBatch = 0) => {
    if (!isAdmin || questions.length === 0) return;
    setSeeding(true);
    setSeedingState('firestore_seeding_in_progress');
    setFeedback(null);
    setError(null);
    try {
      const report = await seedAndVerifyEchoPilotQuestionBank({
        drafts: questions,
        batchSize: 10,
        startBatchIndex: resumeFromBatch,
        onProgress: (p) => {
          setSeedingProgress(p);
          try {
            localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.echoSeedCheckpoint, JSON.stringify(p));
          } catch {
            // ignore storage errors
          }
        },
      });
      setSeedingReport(report);
      setSeedingState(report.state);
      setFirestorePersistedCount(report.verifiedReadbackCount);
      if (report.state === 'firestore_readback_verified') {
        localStorage.removeItem(CARDIOLOGY_STORAGE_KEYS.echoSeedCheckpoint);
        setFeedback(
          `Firestore Readback Verified (${report.databaseId}): inserted ${report.insertedIds.length}, preserved ${report.preservedIds.length}, verified readback = ${report.verifiedReadbackCount}/${report.expectedTotal}, published confirmed = ${report.verifiedPublishedCount} (0 auto-published).`
        );
      } else if (report.state === 'partial_seeding_requiring_retry') {
        setError(
          `Partial seeding requiring retry: ${report.verifiedReadbackCount}/${report.expectedTotal} verified, ${report.missingIds.length} missing, ${report.failedIds.length} failed.`
        );
      } else {
        setError(
          `Seeding failed: ${report.failedIds.map((f) => `${f.id}: ${f.error}`).join('; ') || 'Check verified admin permissions.'}`
        );
      }
    } catch (err) {
      setSeedingState('seeding_failed');
      setError(err instanceof Error ? err.message : 'Firestore seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  const handleWorkflowAction = async (action: EchoQuestionGovernanceAction) => {
    if (!user || !selectedQuestion) return;
    setActionBusy(true);
    setFeedback(null);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `/api/cardiology/admin/echo-questions/${encodeURIComponent(selectedQuestion.id)}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            action,
            reviewNotes: reviewNotes.trim() || undefined,
          }),
        }
      );
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || `Workflow action "${action}" failed.`);
      }

      // Mirror into Firestore if already seeded there
      let fsNote = 'Server runtime updated.';
      try {
        await applyEchoQuestionGovernanceTransition({
          questionId: selectedQuestion.id,
          expectedVersion: selectedQuestion.version,
          action,
          reviewNotes: reviewNotes.trim() || undefined,
        });
        fsNote = 'Firestore + server runtime transactionally updated & verified.';
      } catch {
        fsNote = 'Server runtime updated (seed drafts to Firestore to persist across sessions).';
      }

      setFeedback(`Action "${action}" applied to ${selectedQuestion.learnerSafeCode}. ${fsNote}`);
      setReviewNotes('');
      await loadCatalog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Governance transition failed.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleManualCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setActionBusy(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/admin/echo-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          echoDomain: authorDomain,
          echoCurriculumCategory: authorCategory200,
          category: authorTopic,
          subcategory: authorCategory200,
          difficulty: authorDifficulty,
          questionType:
            authorDomain === 'constructed_haemodynamic_calculation'
              ? 'Clinical calculation'
              : 'Guideline-based management',
          guidelineFramework: authorFramework,
          linkedEchoCaseId: authorDomain === 'authentic_video_interpretation' ? authorCaseId : null,
          requiresVisualFrameVerification: authorDomain === 'authentic_video_interpretation',
          title: authorTitle,
          clinicalVignette: authorVignette,
          options: authorOptions,
          correctIndex: authorCorrectIdx,
          optionExplanations: authorOptionExps,
          correctAnswerExplanation: authorExplanation,
          pathophysiology: authorPathophys,
          diagnosticReasoningPathway: authorReasoning,
          clinicalManagementImplications: authorManagement,
          examinationPearl: authorPearl,
          commonExaminationTrap: authorTrap,
          guidelineIds: [authorGuidelineId],
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to create manual echo question draft.');
      }
      setFeedback(
        `Created unpublished Draft ${body.record?.learnerSafeCode || ''} (QC passed: ${body.record?.qualityReport?.passed ? 'YES' : 'ISSUES'}).`
      );
      setAuthorTitle('');
      setAuthorVignette('');
      await loadCatalog();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create manual draft.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleGenerateAiBatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setAiBusy(true);
    setError(null);
    setFeedback(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/generate-echo-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          echoDomain: aiDomain,
          echoCurriculumCategory: aiCategory,
          difficulty: aiDifficulty,
          guidelineFramework: 'Comparative (ESC vs ACC/AHA)',
          count: Math.min(10, Math.max(1, aiCount)),
          clinicalFocus: aiFocus.trim() || undefined,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Optional AI draft generation unavailable.');
      }
      setFeedback(
        `Generated ${body.drafts?.length || 0} unpublished Draft(s) (${body.skippedDuplicates || 0} duplicates skipped, ${body.verifiedReferenceCount || 0} verified guideline refs).`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Optional AI draft generation failed.');
    } finally {
      setAiBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-8 flex items-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Loading Phase 4D Echocardiography Question Studio...</span>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Studio Header & Sub-Tabs */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              Phase 4D · Specialist Echocardiography Question Governance
            </p>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
              Echo Question Studio &amp; Phase 4D Readiness Dashboard
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Manages the 60-item Phase 4D pilot bank toward the 200-question echocardiography target.
              All items remain unpublished until specialist visual verification, clinical approval,
              and linked-case publication gates are satisfied.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={seeding || questions.length === 0}
              onClick={() => void handleSeedToFirestore(0)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40 cursor-pointer"
            >
              {seeding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Database className="w-3.5 h-3.5" />}
              <span>Seed and Verify Echo Pilot Question Bank ({questions.length})</span>
            </button>
            {seedingReport && seedingState === 'partial_seeding_requiring_retry' && (
              <button
                type="button"
                disabled={seeding}
                onClick={() =>
                  void handleSeedToFirestore(Math.max(0, seedingReport.lastCheckpointBatchIndex))
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-amber-50 dark:bg-amber-950/50 px-3 py-2 text-xs font-semibold text-amber-900 dark:text-amber-300 cursor-pointer"
              >
                <span>Resume Missing Batches</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void loadCatalog()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
          {(
            [
              { id: 'dashboard', label: 'Readiness & 200-Q Blueprint' },
              { id: 'queue', label: `Specialist Review Queue (${questions.length})` },
              { id: 'author', label: 'Manual Echo Authoring' },
              { id: 'ai', label: 'Optional AI Draft Generator' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSubTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                activeSubTab === t.id
                  ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                  : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Phase 4E Section 4: 6-State Firestore Seeding & Authoritative Readback Status */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#091426] p-3.5 text-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-[#9F1239] dark:text-rose-400" />
            <span>Firestore Persistence &amp; Readback State:</span>
            <span className="font-mono px-2 py-0.5 rounded bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-700">
              {
                {
                  repository_drafts_available: 'Repository drafts available',
                  firestore_seeding_pending: 'Firestore seeding pending',
                  firestore_seeding_in_progress: 'Firestore seeding in progress',
                  firestore_readback_verified: 'Firestore readback verified',
                  partial_seeding_requiring_retry: 'Partial seeding requiring retry',
                  seeding_failed: 'Seeding failed',
                }[seedingState]
              }
            </span>
          </span>
          {seedingProgress && seeding && (
            <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
              Batch {seedingProgress.batchIndex + 1}/{seedingProgress.totalBatches} · Inserted{' '}
              {seedingProgress.insertedCount} · Preserved {seedingProgress.preservedCount}
            </span>
          )}
        </div>
        {seedingReport && (
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-[11px] font-mono">
            <div>Expected: {seedingReport.expectedTotal}</div>
            <div>Inserted: {seedingReport.insertedIds.length}</div>
            <div>Preserved: {seedingReport.preservedIds.length}</div>
            <div>Missing: {seedingReport.missingIds.length}</div>
            <div>Failed: {seedingReport.failedIds.length}</div>
            <div>Published: {seedingReport.verifiedPublishedCount} (auto=false)</div>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200">
          {error}
        </div>
      )}
      {feedback && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 p-3.5 text-xs text-emerald-900 dark:text-emerald-200">
          {feedback}
        </div>
      )}

      {/* SUB-TAB 1: PHASE 4D READINESS DASHBOARD + 200-QUESTION BLUEPRINT */}
      {activeSubTab === 'dashboard' && readiness && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            {[
              { label: 'Total Authored Drafts', value: `${readiness.totalAuthoredDrafts} / ${readiness.finalCurriculumTarget}` },
              { label: 'Complete Drafts', value: String(readiness.completeDraftCount) },
              { label: 'Incomplete Visual Templates', value: String(readiness.incompleteTemplateCount) },
              { label: 'Domain A (Video-Linked)', value: String(readiness.domainCounts.authentic_video_interpretation) },
              { label: 'Domain B (Haemo Calc)', value: String(readiness.domainCounts.constructed_haemodynamic_calculation) },
              { label: 'Domain C (Guideline)', value: String(readiness.domainCounts.guideline_clinical_reasoning) },
              { label: 'Visual Verification Pending', value: String(readiness.specialistVisualVerificationPendingCount) },
              { label: 'Linked Case Unpublished', value: String(readiness.videoLinkedBlockedByUnpublishedCaseCount) },
              { label: 'Media-Free Eligible (Post-Approval)', value: String(readiness.mediaFreePublishEligibleAfterApprovalCount) },
              { label: 'Approved (Not Published)', value: String(readiness.approvedNotPublishedCount) },
              { label: 'Published to Learners', value: String(readiness.publishedCount) },
              { label: 'Remaining to 200 Target', value: String(Math.max(0, readiness.finalCurriculumTarget - readiness.totalAuthoredDrafts)) },
              {
                label: 'Difficulty (F / A / S)',
                value: `${readiness.difficultyCounts.Foundation} / ${readiness.difficultyCounts.Advanced} / ${readiness.difficultyCounts['Specialist / Board Examination']}`,
              },
              {
                label: 'ShareAlike / Spoiler Attr.',
                value: `${readiness.shareAlikeCount} / ${readiness.attributionRevealsDiagnosisCount}`,
              },
              {
                label: 'Firestore Persisted (Readback)',
                value: firestorePersistedCount === null ? 'Not verified' : String(firestorePersistedCount),
              },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-3.5"
              >
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{m.label}</div>
                <div className="mt-1 font-mono text-base font-bold text-[#0B1F3A] dark:text-white">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* 10-Category 200-Question Curriculum Blueprint Table */}
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 overflow-x-auto">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              200-Question Echocardiography Curriculum Blueprint Progress
            </h3>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-[11px] text-slate-500">
                  <th className="py-2 pr-3">Curriculum Category</th>
                  <th className="py-2 px-2 text-right">Target</th>
                  <th className="py-2 px-2 text-right">Authored</th>
                  <th className="py-2 px-2 text-right">Complete</th>
                  <th className="py-2 px-2 text-right">Incomplete</th>
                  <th className="py-2 px-2 text-right">Approved</th>
                  <th className="py-2 px-2 text-right">Published</th>
                  <th className="py-2 pl-2 text-right">Remaining Gap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono">
                {readiness.curriculumProgress.map((row) => (
                  <tr key={row.category}>
                    <td className="py-2 pr-3 font-sans font-medium text-slate-800 dark:text-slate-200">
                      {row.category}
                    </td>
                    <td className="py-2 px-2 text-right">{row.targetCount}</td>
                    <td className="py-2 px-2 text-right font-bold text-[#0B1F3A] dark:text-white">
                      {row.authoredTotal}
                    </td>
                    <td className="py-2 px-2 text-right text-emerald-700 dark:text-emerald-400">
                      {row.completeDraftCount}
                    </td>
                    <td className="py-2 px-2 text-right text-amber-700 dark:text-amber-400">
                      {row.incompleteTemplateCount}
                    </td>
                    <td className="py-2 px-2 text-right">{row.specialistApprovedCount}</td>
                    <td className="py-2 px-2 text-right">{row.publishedCount}</td>
                    <td className="py-2 pl-2 text-right text-slate-500">{row.remainingToTarget}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SPECIALIST REVIEW QUEUE */}
      {activeSubTab === 'queue' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5 bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <select
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value as EchoQuestionDomain | 'ALL')}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                <option value="ALL">All Domains ({questions.length})</option>
                <option value="authentic_video_interpretation">Domain A: Video (38)</option>
                <option value="constructed_haemodynamic_calculation">Domain B: Calc (14)</option>
                <option value="guideline_clinical_reasoning">Domain C: Guideline (8)</option>
              </select>
              <select
                value={completenessFilter}
                onChange={(e) =>
                  setCompletenessFilter(e.target.value as typeof completenessFilter)
                }
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1.5"
              >
                <option value="ALL">All Completeness</option>
                <option value="complete_draft">Complete Drafts</option>
                <option value="incomplete_template">Incomplete Templates</option>
              </select>
            </div>

            <div className="max-h-[580px] overflow-y-auto space-y-2 pr-1">
              {filteredQueue.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedId(q.id)}
                  className={`w-full text-left rounded-lg border p-3 text-xs cursor-pointer ${
                    selectedId === q.id
                      ? 'border-[#9F1239] bg-rose-50/40 dark:bg-rose-950/20'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-bold text-[#9F1239] dark:text-rose-400">
                      {q.learnerSafeCode} · {q.workflowStatus}
                    </span>
                    <span className="text-slate-400">
                      {q.draftCompletenessStatus === 'incomplete_template' ? 'TEMPLATE' : 'COMPLETE'}
                    </span>
                  </div>
                  <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-white line-clamp-1">
                    {q.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {q.echoCurriculumCategory} · {q.difficulty}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
            {!selectedQuestion ? (
              <p className="text-xs text-slate-500">Select a question to inspect.</p>
            ) : (
              <div className="space-y-4 text-xs">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="font-mono text-[11px] font-bold text-[#9F1239] dark:text-rose-400">
                    {selectedQuestion.id} · {selectedQuestion.workflowStatus} ·{' '}
                    {selectedQuestion.published ? 'PUBLISHED' : 'UNPUBLISHED'} · v
                    {selectedQuestion.version}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-[#0B1F3A] dark:text-white">
                    {selectedQuestion.title}
                  </h3>
                  <p className="text-slate-500">
                    {selectedQuestion.echoCurriculumCategory} · {selectedQuestion.difficulty} ·{' '}
                    {selectedQuestion.linkedEchoCaseCode || 'Media-Free Constructed Scenario'}
                  </p>
                </div>

                {/* Automated QC Report */}
                {selectedQuestion.qualityReport && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#091426] p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-[#0B1F3A] dark:text-white inline-flex items-center gap-1.5">
                        {selectedQuestion.qualityReport.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-rose-600" />
                        )}
                        <span>
                          QC {selectedQuestion.qualityReport.passed ? 'PASSED' : 'ERRORS'} (
                          {selectedQuestion.qualityReport.verifiedReferenceCount} verified refs)
                        </span>
                      </span>
                      <span className="font-mono text-[11px]">
                        Publish Gate:{' '}
                        {selectedQuestion.qualityReport.publishEligible ? 'ELIGIBLE' : 'BLOCKED'}
                      </span>
                    </div>
                    {selectedQuestion.qualityReport.publishBlockers.length > 0 && (
                      <ul className="space-y-1 text-[11px] text-amber-800 dark:text-amber-300">
                        {selectedQuestion.qualityReport.publishBlockers.map((b, i) => (
                          <li key={i}>• Blocker: {b}</li>
                        ))}
                      </ul>
                    )}
                    {selectedQuestion.qualityReport.calculationVerified !== null && (
                      <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                        Phase 4C Calculation Verification:{' '}
                        {selectedQuestion.qualityReport.calculationVerified ? 'VERIFIED' : 'FAILED'}
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <p className="font-semibold text-slate-700 dark:text-slate-200">Vignette:</p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedQuestion.clinicalVignette}
                  </p>
                  <p className="font-semibold text-slate-700 dark:text-slate-200 pt-2">
                    Correct Option ({String.fromCharCode(65 + selectedQuestion.correctIndex)}):
                  </p>
                  <p className="text-emerald-800 dark:text-emerald-300 font-medium">
                    {selectedQuestion.options[selectedQuestion.correctIndex]}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    {selectedQuestion.correctAnswerExplanation}
                  </p>
                </div>

                {/* Licence & Provenance Badges */}
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-3 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                  <div>
                    <strong>Origin:</strong> {selectedQuestion.provenance.mediaOrigin} ·{' '}
                    <strong>Licence:</strong> {selectedQuestion.provenance.licenceReference || 'Original'}
                  </div>
                  <div>
                    <strong>ShareAlike:</strong>{' '}
                    {selectedQuestion.provenance.shareAlikeRequired ? 'REQUIRED (CC BY-SA)' : 'No'} ·{' '}
                    <strong>Attribution Reveals Diagnosis:</strong>{' '}
                    {selectedQuestion.provenance.attributionRevealsDiagnosis ? 'YES (Hidden Pre-Submit)' : 'No'}
                  </div>
                </div>

                <label className="block space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Specialist Review Notes
                  </span>
                  <input
                    type="text"
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="Record visual verification notes, guideline check, or revision instructions..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                  />
                </label>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {selectedQuestion.requiresVisualFrameVerification &&
                    !selectedQuestion.specialistVisualVerified && (
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => void handleWorkflowAction('verify_visual')}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-700 px-3 py-1.5 font-semibold text-white cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Sign Off Visual Verification</span>
                      </button>
                    )}
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleWorkflowAction('submit_evidence')}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-medium cursor-pointer"
                  >
                    Evidence Verification
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleWorkflowAction('submit_review')}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 font-medium cursor-pointer"
                  >
                    Specialist Review
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleWorkflowAction('approve')}
                    className="rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 font-semibold text-emerald-900 dark:text-emerald-300 cursor-pointer"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy || !selectedQuestion.qualityReport?.publishEligible}
                    onClick={() => void handleWorkflowAction('publish')}
                    className="rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3 py-1.5 font-semibold text-white disabled:opacity-40 cursor-pointer"
                  >
                    Publish
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleWorkflowAction('return_for_revision')}
                    className="rounded-lg border border-amber-300 px-3 py-1.5 text-amber-800 dark:text-amber-300 cursor-pointer"
                  >
                    Return
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleWorkflowAction('unpublish')}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 cursor-pointer"
                  >
                    Unpublish
                  </button>
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() => void handleWorkflowAction('withdraw')}
                    className="rounded-lg border border-rose-300 px-3 py-1.5 text-[#9F1239] dark:text-rose-400 cursor-pointer"
                  >
                    Withdraw
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: MANUAL AUTHORING */}
      {activeSubTab === 'author' && (
        <form
          onSubmit={(e) => void handleManualCreate(e)}
          className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 text-xs"
        >
          <div className="flex items-center gap-2">
            <FilePlus2 className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Manual Echocardiography Draft Authoring (Unpublished Draft v1)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="font-semibold">Domain</span>
              <select
                value={authorDomain}
                onChange={(e) => setAuthorDomain(e.target.value as EchoQuestionDomain)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="authentic_video_interpretation">Domain A: Authentic Video</option>
                <option value="constructed_haemodynamic_calculation">Domain B: Haemodynamic Calc</option>
                <option value="guideline_clinical_reasoning">Domain C: Guideline Reasoning</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold">200-Q Curriculum Category</span>
              <select
                value={authorCategory200}
                onChange={(e) => setAuthorCategory200(e.target.value as EchoCurriculumCategory200)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                {ECHO_200_QUESTION_CURRICULUM.map((c) => (
                  <option key={c.category} value={c.category}>
                    {c.category}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold">Difficulty</span>
              <select
                value={authorDifficulty}
                onChange={(e) =>
                  setAuthorDifficulty(e.target.value as CardiologyQuestionDifficulty)
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="Foundation">Foundation</option>
                <option value="Advanced">Advanced</option>
                <option value="Specialist / Board Examination">Specialist / Board Examination</option>
              </select>
            </label>

            {authorDomain === 'authentic_video_interpretation' && (
              <label className="space-y-1 md:col-span-2">
                <span className="font-semibold">Linked Authentic Clinical Echo Case</span>
                <select
                  value={authorCaseId}
                  onChange={(e) => setAuthorCaseId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
                >
                  <option value="">Select one of the 19 authentic pilot cases...</option>
                  {casesSummary.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.caseCode} — {c.learnerSafeTitle} ({c.licence})
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="space-y-1">
              <span className="font-semibold">Verified Active Guideline</span>
              <select
                value={authorGuidelineId}
                onChange={(e) => setAuthorGuidelineId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                {CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => !g.superseded).map((g) => (
                  <option key={g.id} value={g.id}>
                    [{g.publicationYear}] {g.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold">Guideline Framework</span>
              <select
                value={authorFramework}
                onChange={(e) => setAuthorFramework(e.target.value as CardiologyGuidelineFramework)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="Comparative (ESC vs ACC/AHA)">Comparative (ESC vs ACC/AHA)</option>
                <option value="ESC">ESC</option>
                <option value="ACC/AHA">ACC/AHA</option>
                <option value="International / General">International / General</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="font-semibold">Cardiology Topic</span>
              <input
                type="text"
                value={authorTopic}
                onChange={(e) => setAuthorTopic(e.target.value as CardiologyTopic)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold">Internal Diagnostic Title (Hidden Pre-Submission)</span>
            <input
              type="text"
              required
              value={authorTitle}
              onChange={(e) => setAuthorTitle(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-semibold">Clinical Vignette (≥60 chars)</span>
            <textarea
              required
              rows={3}
              value={authorVignette}
              onChange={(e) => setAuthorVignette(e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-2.5"
            />
          </label>

          <div className="space-y-2">
            <span className="font-semibold">Five Best-of-Five Options &amp; Per-Option Explanations</span>
            {[0, 1, 2, 3, 4].map((idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                  value={authorOptions[idx]}
                  onChange={(e) => {
                    const copy = [...authorOptions] as [string, string, string, string, string];
                    copy[idx] = e.target.value;
                    setAuthorOptions(copy);
                  }}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5"
                />
                <input
                  type="text"
                  required
                  placeholder={`Explanation for Option ${String.fromCharCode(65 + idx)}`}
                  value={authorOptionExps[idx]}
                  onChange={(e) => {
                    const copy = [...authorOptionExps] as [string, string, string, string, string];
                    copy[idx] = e.target.value;
                    setAuthorOptionExps(copy);
                  }}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold">Correct Answer Index (0=A .. 4=E)</span>
              <select
                value={authorCorrectIdx}
                onChange={(e) => setAuthorCorrectIdx(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <option key={i} value={i}>
                    Option {String.fromCharCode(65 + i)}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Correct Answer Explanation</span>
              <input
                type="text"
                required
                value={authorExplanation}
                onChange={(e) => setAuthorExplanation(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Pathophysiology</span>
              <input
                type="text"
                required
                value={authorPathophys}
                onChange={(e) => setAuthorPathophys(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Diagnostic Reasoning Pathway</span>
              <input
                type="text"
                required
                value={authorReasoning}
                onChange={(e) => setAuthorReasoning(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Clinical Management Implications</span>
              <input
                type="text"
                required
                value={authorManagement}
                onChange={(e) => setAuthorManagement(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Examination Pearl</span>
              <input
                type="text"
                required
                value={authorPearl}
                onChange={(e) => setAuthorPearl(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
            <label className="space-y-1 md:col-span-2">
              <span className="font-semibold">Common Examination Trap</span>
              <input
                type="text"
                required
                value={authorTrap}
                onChange={(e) => setAuthorTrap(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              />
            </label>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={actionBusy}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-5 py-2.5 font-semibold text-white cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Save Unpublished Echo Draft</span>
            </button>
          </div>
        </form>
      )}

      {/* SUB-TAB 4: OPTIONAL SERVER-SIDE AI DRAFT GENERATOR */}
      {activeSubTab === 'ai' && (
        <form
          onSubmit={(e) => void handleGenerateAiBatch(e)}
          className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 text-xs"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Optional AI Echo Draft Generator (Media-Free Domains B &amp; C Only)
            </h3>
          </div>
          <p className="text-slate-600 dark:text-slate-400">
            Strictly optional for future scaling toward the 200-question target. The 60-item Phase 4D
            pilot does not require GEMINI_API_KEY. Protected clinical video binaries are never sent
            to external AI services. Outputs strictly unpublished Draft records (default 5, max 10).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <label className="space-y-1">
              <span className="font-semibold">Domain (Media-Free Only)</span>
              <select
                value={aiDomain}
                onChange={(e) => setAiDomain(e.target.value as typeof aiDomain)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="guideline_clinical_reasoning">Domain C: Guideline Reasoning</option>
                <option value="constructed_haemodynamic_calculation">
                  Domain B: Constructed Haemodynamic Calc
                </option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Curriculum Category</span>
              <select
                value={aiCategory}
                onChange={(e) => setAiCategory(e.target.value as EchoCurriculumCategory200)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                {ECHO_200_QUESTION_CURRICULUM.map((c) => (
                  <option key={c.category} value={c.category}>
                    {c.category}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Difficulty</span>
              <select
                value={aiDifficulty}
                onChange={(e) => setAiDifficulty(e.target.value as CardiologyQuestionDifficulty)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2"
              >
                <option value="Foundation">Foundation</option>
                <option value="Advanced">Advanced</option>
                <option value="Specialist / Board Examination">Specialist / Board Examination</option>
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold">Batch Size (Default 5 · Max 10)</span>
              <input
                type="number"
                min={1}
                max={10}
                value={aiCount}
                onChange={(e) => setAiCount(Math.min(10, Math.max(1, Number(e.target.value) || 5)))}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-2 font-mono"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-semibold">Optional Clinical Focus</span>
            <input
              type="text"
              value={aiFocus}
              onChange={(e) => setAiFocus(e.target.value)}
              placeholder="e.g. Prosthetic aortic valve PPM vs structural deterioration per 2024 ASE..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
            />
          </label>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={aiBusy}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-5 py-2.5 font-semibold text-white disabled:opacity-40 cursor-pointer"
            >
              {aiBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Generate {aiCount} Optional Unpublished Drafts</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
