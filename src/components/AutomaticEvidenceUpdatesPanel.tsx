import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FlaskConical,
  History,
  Loader2,
  Lock,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import type {
  AdminNotification,
  ClinicalTrial,
  CloudSchedulerTelemetry,
  EvidenceCheckLog,
  GuidelineItem,
  MonitoredEvidenceSource,
  Question,
  QuestionImpactReview,
} from '../types/nephrology';

type SubTab = 'sources' | 'pending' | 'impacts' | 'alerts' | 'cloud-scheduler';

interface SurveillanceStatusResponse {
  frequencyHours: 6 | 12 | 24 | 48;
  lastCheckAtIso: string | null;
  lastSuccessfulCheckAtIso: string | null;
  nextScheduledCheckAtIso: string | null;
  cloudSchedulerTelemetry?: CloudSchedulerTelemetry;
  sources: MonitoredEvidenceSource[];
  detectedGuidelines: GuidelineItem[];
  detectedTrials: ClinicalTrial[];
  checkLogs: EvidenceCheckLog[];
  impactReviews: QuestionImpactReview[];
  notifications: AdminNotification[];
  checkInProgress: boolean;
  cronSecretConfigured: boolean;
  alertWebhookConfigured: boolean;
  serverTimeIso: string;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

function formatIsoTimestamp(iso: string | null | undefined): string {
  if (!iso) return 'Not yet executed';
  return iso.slice(0, 19).replace('T', ' ') + ' UTC';
}

export function AutomaticEvidenceUpdatesPanel({
  onOpenQuestionInEditor,
}: {
  onOpenQuestionInEditor: (q: Question) => void;
}) {
  const {
    user,
    isAdmin,
    allQuestionsForAdmin,
    ensureFullQuestionBankLoaded,
    guidelines,
    trials,
    refreshEvidenceDiscoveries,
    syncEvidenceCheckToFirestore,
    approveDetectedGuideline,
    approveDetectedTrial,
    applyApprovedQuestionImpact,
    dismissQuestionImpactInFirestore,
    markAdminNotificationReadInFirestore,
  } = useStudy();

  useEffect(() => {
    if (isAdmin) {
      void ensureFullQuestionBankLoaded({ includeDrafts: true });
    }
  }, [ensureFullQuestionBankLoaded, isAdmin]);

  const [subTab, setSubTab] = useState<SubTab>('sources');
  const [statusData, setStatusData] = useState<SurveillanceStatusResponse | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [runningCheck, setRunningCheck] = useState(false);
  const [retryingSourceId, setRetryingSourceId] = useState<string | null>(null);
  const [savingConfig, setSavingConfig] = useState(false);
  const [draftingReviewId, setDraftingReviewId] = useState<string | null>(null);
  const [processingActionId, setProcessingActionId] = useState<string | null>(null);
  const [cleaningTestRecords, setCleaningTestRecords] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const [editedProposals, setEditedProposals] = useState<
    Record<string, QuestionImpactReview['proposedExplanation']>
  >({});

  const getAuthHeader = useCallback(async (): Promise<Record<string, string>> => {
    if (!user) throw new Error('Administrator sign-in required.');
    const token = await user.getIdToken();
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    };
  }, [user]);

  const fetchStatus = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoadingStatus(true);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/status', { headers });
      const data = (await resp.json()) as SurveillanceStatusResponse & { error?: string };
      if (!resp.ok) {
        throw new Error(data.error || 'Unable to load Automatic Evidence Update status.');
      }
      setStatusData(data);
      setEditedProposals((prev) => {
        const next = { ...prev };
        for (const rev of data.impactReviews || []) {
          if (!next[rev.id]) {
            next[rev.id] = { ...rev.proposedExplanation };
          }
        }
        return next;
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to fetch surveillance status.');
    } finally {
      setLoadingStatus(false);
    }
  }, [getAuthHeader, isAdmin, user]);

  useEffect(() => {
    void fetchStatus();
  }, [fetchStatus]);

  const handleRunCheck = async (options?: {
    onlySourceId?: string;
    controlledSampleUpdate?: boolean;
  }) => {
    if (!user || !isAdmin || runningCheck) return;
    setRunningCheck(true);
    if (options?.onlySourceId) setRetryingSourceId(options.onlySourceId);
    setBannerMsg(null);
    setErrorMsg(null);

    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/check-now', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          onlySourceId: options?.onlySourceId,
          forceRefresh: true,
          controlledSampleUpdate: Boolean(options?.controlledSampleUpdate),
          extraQuestions: allQuestionsForAdmin,
          extraGuidelines: guidelines.filter((g) => g.isCustom),
          extraTrials: trials.filter((t) => t.isCustom),
        }),
      });
      const data = (await resp.json()) as {
        log?: EvidenceCheckLog;
        newGuidelines?: GuidelineItem[];
        newTrials?: ClinicalTrial[];
        newImpactReviews?: QuestionImpactReview[];
        newNotifications?: AdminNotification[];
        state?: SurveillanceStatusResponse;
        error?: string;
      };
      if (!resp.ok || !data.log) {
        throw new Error(data.error || 'Evidence update check failed.');
      }

      // Sync check log, deduplicated notifications, question impact flags, and newly detected evidence to Cloud Firestore
      await syncEvidenceCheckToFirestore({
        log: data.log,
        impactReviews: data.newImpactReviews || [],
        notifications: data.newNotifications || [],
        newGuidelines: data.newGuidelines || [],
        newTrials: data.newTrials || [],
      });
      await refreshEvidenceDiscoveries();
      await fetchStatus();

      setBannerMsg(data.log.summary);
      if (options?.controlledSampleUpdate) {
        setSubTab('impacts');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Evidence check encountered an error.');
    } finally {
      setRunningCheck(false);
      setRetryingSourceId(null);
    }
  };

  const handleCleanupTestRecords = async () => {
    if (!user || !isAdmin || cleaningTestRecords) return;
    setCleaningTestRecords(true);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'cleanup_test_records' }),
      });
      const data = (await resp.json()) as { ok?: boolean; error?: string };
      if (!resp.ok || !data.ok) {
        throw new Error(data.error || 'Unable to clean up test records.');
      }
      await refreshEvidenceDiscoveries();
      await fetchStatus();
      setBannerMsg(
        'Removed controlled sample test records while preserving all genuine PubMed/KDIGO/Crossref discoveries and approvals.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Test record cleanup failed.');
    } finally {
      setCleaningTestRecords(false);
    }
  };

  const handleConfigureFrequency = async (hours: 6 | 12 | 24 | 48) => {
    if (!user || !isAdmin || savingConfig) return;
    setSavingConfig(true);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/configure', {
        method: 'POST',
        headers,
        body: JSON.stringify({ frequencyHours: hours }),
      });
      const data = (await resp.json()) as {
        frequencyHours?: 6 | 12 | 24 | 48;
        nextScheduledCheckAtIso?: string;
        error?: string;
      };
      if (!resp.ok) throw new Error(data.error || 'Unable to update schedule.');
      await fetchStatus();
      setBannerMsg(
        `Warm-container fallback interval updated to every ${hours} hours (next fallback check: ${formatIsoTimestamp(
          data.nextScheduledCheckAtIso
        )}).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save schedule frequency.');
    } finally {
      setSavingConfig(false);
    }
  };

  const handleApproveGuidelineItem = async (g: GuidelineItem) => {
    if (!user || !isAdmin) return;
    setProcessingActionId(g.id);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          action: 'approve_guideline',
          targetId: g.id,
          notes: `Verified and approved for ESENeph Smart Evidence Library by ${user.email}.`,
        }),
      });
      if (!resp.ok) {
        const d = (await resp.json()) as { error?: string };
        throw new Error(d.error || 'Unable to approve guideline.');
      }
      await approveDetectedGuideline(
        g,
        `Verified and approved for ESENeph Smart Evidence Library by ${user.email}.`
      );
      await fetchStatus();
      setBannerMsg(
        `Approved "${g.title}" (${g.version || g.publicationYear}) to Cloud Firestore with full reviewer UID/timestamp audit.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Guideline approval failed.');
    } finally {
      setProcessingActionId(null);
    }
  };

  const handleHoldGuidelineItem = async (g: GuidelineItem) => {
    if (!user || !isAdmin) return;
    setProcessingActionId(g.id);
    try {
      const headers = await getAuthHeader();
      await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'hold_guideline', targetId: g.id }),
      });
      await refreshEvidenceDiscoveries();
      await fetchStatus();
      setBannerMsg(`Marked "${g.title}" as Needs Expert Review.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update status.');
    } finally {
      setProcessingActionId(null);
    }
  };

  const handleApproveTrialItem = async (t: ClinicalTrial) => {
    if (!user || !isAdmin) return;
    setProcessingActionId(t.id);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'approve_trial', targetId: t.id }),
      });
      if (!resp.ok) {
        const d = (await resp.json()) as { error?: string };
        throw new Error(d.error || 'Unable to approve clinical trial.');
      }
      await approveDetectedTrial(t);
      await fetchStatus();
      setBannerMsg(`Approved clinical trial "${t.name}" (${t.year}) to Cloud Firestore.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Trial approval failed.');
    } finally {
      setProcessingActionId(null);
    }
  };

  const handleHoldTrialItem = async (t: ClinicalTrial) => {
    if (!user || !isAdmin) return;
    setProcessingActionId(t.id);
    try {
      const headers = await getAuthHeader();
      await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'hold_trial', targetId: t.id }),
      });
      await refreshEvidenceDiscoveries();
      await fetchStatus();
      setBannerMsg(`Marked "${t.name}" as Needs Expert Review.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to hold trial.');
    } finally {
      setProcessingActionId(null);
    }
  };

  const handleDraftAiProposal = async (rev: QuestionImpactReview) => {
    if (!user || !isAdmin) return;
    const question = allQuestionsForAdmin.find((q) => q.id === rev.questionId);
    const guideline =
      statusData?.detectedGuidelines.find((g) => g.id === rev.guidelineId) ||
      guidelines.find((g) => g.id === rev.guidelineId);

    if (!question || !guideline) {
      setErrorMsg('Matching question or guideline record not found for AI drafting.');
      return;
    }

    setDraftingReviewId(rev.id);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/propose-question-update', {
        method: 'POST',
        headers,
        body: JSON.stringify({ question, guideline }),
      });
      const data = (await resp.json()) as {
        proposedExplanation?: QuestionImpactReview['proposedExplanation'];
        materialDisputeNote?: string;
        error?: string;
      };
      if (!resp.ok || !data.proposedExplanation) {
        throw new Error(data.error || 'Unable to generate AI proposed explanation.');
      }
      setEditedProposals((prev) => ({
        ...prev,
        [rev.id]: data.proposedExplanation!,
      }));
      setBannerMsg(
        `Drafted proposed explanation for ${rev.questionId} (Correct Option ${
          LETTERS[rev.lockedCorrectIndex]
        } remains strictly locked).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'AI explanation drafting failed.');
    } finally {
      setDraftingReviewId(null);
    }
  };

  const handleApproveQuestionImpact = async (rev: QuestionImpactReview) => {
    if (!user || !isAdmin) return;
    const proposed = editedProposals[rev.id] || rev.proposedExplanation;
    setProcessingActionId(rev.id);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      const resp = await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          action: 'approve_impact_review',
          targetId: rev.id,
          proposedExplanation: proposed,
        }),
      });
      if (!resp.ok) {
        const d = (await resp.json()) as { error?: string };
        throw new Error(d.error || 'Unable to approve question update.');
      }
      await applyApprovedQuestionImpact(rev, proposed);
      await fetchStatus();
      setBannerMsg(
        `Approved updated explanation for question ${rev.questionId} and restored exam eligibility (Option ${
          LETTERS[rev.lockedCorrectIndex]
        } unchanged).`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to apply question update.');
    } finally {
      setProcessingActionId(null);
    }
  };

  const handleDismissQuestionImpact = async (rev: QuestionImpactReview) => {
    if (!user || !isAdmin) return;
    setProcessingActionId(rev.id);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeader();
      await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          action: 'dismiss_impact_review',
          targetId: rev.id,
        }),
      });
      await dismissQuestionImpactInFirestore(rev);
      await fetchStatus();
      setBannerMsg(`Dismissed guideline impact flag on question ${rev.questionId}.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to dismiss flag.');
    } finally {
      setProcessingActionId(null);
    }
  };

  const handleMarkNotificationRead = async (notif: AdminNotification) => {
    if (!user || !isAdmin) return;
    try {
      const headers = await getAuthHeader();
      await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'mark_notification_read', targetId: notif.id }),
      });
      await markAdminNotificationReadInFirestore(notif);
      await fetchStatus();
    } catch {
      // non-fatal
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    if (!user || !isAdmin) return;
    try {
      const headers = await getAuthHeader();
      await fetch('/api/evidence/review-action', {
        method: 'POST',
        headers,
        body: JSON.stringify({ action: 'mark_all_notifications_read' }),
      });
      await fetchStatus();
    } catch {
      // non-fatal
    }
  };

  const metrics = useMemo(() => {
    const sources = statusData?.sources || [];
    const healthySources = sources.filter((s) => s.lastStatus === 'success').length;
    const failedSources = sources.filter((s) => s.lastStatus === 'error').length;
    const allDetectedG = statusData?.detectedGuidelines || [];
    const allDetectedT = statusData?.detectedTrials || [];
    const pendingGuidelines = allDetectedG.filter(
      (g) => g.medicalVerificationStatus !== 'Verified & Approved'
    );
    const pendingTrials = allDetectedT.filter(
      (t) => t.medicalVerificationStatus !== 'Verified & Approved'
    );
    const testRecordCount =
      allDetectedG.filter((g) => g.isTestRecord || g.id.includes('sample')).length +
      allDetectedT.filter((t) => t.isTestRecord).length;
    const pendingImpacts = (statusData?.impactReviews || []).filter((r) => r.status === 'pending');
    const flaggedInBank = allQuestionsForAdmin.filter(
      (q) => q.verificationStatus === 'Requires Guideline Review'
    );
    const unreadNotifs = (statusData?.notifications || []).filter((n) => !n.read);

    return {
      totalSources: sources.length,
      healthySources,
      failedSources,
      totalDetectedRecords: allDetectedG.length + allDetectedT.length,
      pendingEvidenceCount: pendingGuidelines.length + pendingTrials.length,
      pendingGuidelinesCount: pendingGuidelines.length,
      pendingTrialsCount: pendingTrials.length,
      testRecordCount,
      questionsRequiringReviewCount: Math.max(pendingImpacts.length, flaggedInBank.length),
      pendingImpactsCount: pendingImpacts.length,
      unreadNotifsCount: unreadNotifs.length,
    };
  }, [allQuestionsForAdmin, statusData]);

  const schedulerVerified = Boolean(statusData?.cloudSchedulerTelemetry?.deployedAndVerified);

  const cloudSchedulerCommand = `gcloud scheduler jobs create http nephrology-evidence-24h-check \\
  --location="europe-west1" \\
  --schedule="0 3 * * *" \\
  --time-zone="Etc/UTC" \\
  --uri="https://<YOUR_CLOUD_RUN_SERVICE_URL>/api/evidence/cron/run" \\
  --http-method=POST \\
  --headers="Content-Type=application/json,X-Cron-Secret=<YOUR_CRON_SECRET>" \\
  --attempt-deadline=120s`;

  const copyCommandToClipboard = () => {
    navigator.clipboard
      .writeText(cloudSchedulerCommand)
      .then(() => {
        setCopiedCmd(true);
        setTimeout(() => setCopiedCmd(false), 2000);
      })
      .catch(() => undefined);
  };

  if (!isAdmin) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-xs text-amber-950 flex items-start gap-3">
        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">Administrator Authorization Required</p>
          <p>
            Only verified administrators and delegated medical reviewers can trigger evidence surveillance, approve newly detected guidelines/trials, or review flagged Question Bank explanations.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Action & Schedule Control Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[#0B1F3A]">
                Automatic Guideline &amp; Clinical Trial Surveillance Engine
              </h2>
              <span
                className={`px-2.5 py-0.5 rounded border text-[11px] font-mono font-semibold ${
                  schedulerVerified
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border-amber-300'
                }`}
              >
                {schedulerVerified
                  ? 'Google Cloud Scheduler: Verified Active'
                  : 'Google Cloud Scheduler: Not Yet Deployed (Warm-Instance Timer Only)'}
              </span>
            </div>
            <p className="text-xs text-slate-600 max-w-3xl">
              Performs live outbound HTTP requests to KDIGO, PubMed E-Utilities, Crossref Works, and Europe PMC. Newly discovered records persist to Cloud Firestore as <strong>Pending Medical Verification</strong>, superseded guidelines preserve version lineage, and flagged questions lock <code>correctIndex</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={runningCheck || loadingStatus}
              onClick={() => handleRunCheck()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-45 transition-colors"
            >
              {runningCheck && !retryingSourceId ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Checking Live Sources...
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  Check for Updates Now
                </>
              )}
            </button>

            <button
              type="button"
              disabled={runningCheck || loadingStatus}
              onClick={() => handleRunCheck({ controlledSampleUpdate: true })}
              title="Runs live checks plus a clearly labelled [CONTROLLED SAMPLE] KDIGO Anaemia update to test Question & Flashcard impact flagging"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-teal-900 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 disabled:opacity-45 transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5 text-teal-700" />
              Run Controlled Sample Test
            </button>

            {metrics.testRecordCount > 0 && (
              <button
                type="button"
                disabled={cleaningTestRecords}
                onClick={handleCleanupTestRecords}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-900 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 disabled:opacity-45"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clean Up Test Records ({metrics.testRecordCount})
              </button>
            )}
          </div>
        </div>

        {/* 6-Metric Telemetry Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-1">
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[11px] font-medium text-slate-500 block">
              Last Successful Check
            </span>
            <span className="font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums block">
              {formatIsoTimestamp(statusData?.lastSuccessfulCheckAtIso)}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[11px] font-medium text-slate-500 block">
              Next Warm-Instance Check
            </span>
            <span className="font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums block">
              {formatIsoTimestamp(statusData?.nextScheduledCheckAtIso)}
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[11px] font-medium text-slate-500 block">
              Sources Monitored
            </span>
            <span className="font-mono text-sm font-bold text-[#0B1F3A] tabular-nums">
              {metrics.healthySources} / {metrics.totalSources || 5} OK
            </span>
            {metrics.failedSources > 0 && (
              <span className="block text-[11px] text-rose-700 font-medium">
                {metrics.failedSources} failed
              </span>
            )}
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[11px] font-medium text-slate-500 block">
              Pending / Total Detected
            </span>
            <span className="font-mono text-sm font-bold text-amber-800 tabular-nums">
              {metrics.pendingEvidenceCount} pending / {metrics.totalDetectedRecords} total
            </span>
            <span className="block text-[11px] text-slate-500 font-mono">
              {metrics.pendingGuidelinesCount}G · {metrics.pendingTrialsCount}T awaiting review
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[11px] font-medium text-slate-500 block">
              Questions Flagged
            </span>
            <span className="font-mono text-sm font-bold text-rose-800 tabular-nums">
              {metrics.questionsRequiringReviewCount}
            </span>
            <span className="block text-[11px] text-slate-500">
              Requires Guideline Review
            </span>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
            <span className="text-[11px] font-medium text-slate-500 block">
              Fallback Timer Interval
            </span>
            <select
              aria-label="Configure automatic update check frequency"
              disabled={savingConfig}
              value={statusData?.frequencyHours || 24}
              onChange={(e) =>
                handleConfigureFrequency(Number(e.target.value) as 6 | 12 | 24 | 48)
              }
              className="w-full px-2 py-1 bg-white border border-slate-300 rounded text-xs font-mono"
            >
              <option value={6}>Every 6 hours</option>
              <option value={12}>Every 12 hours</option>
              <option value={24}>Every 24 hours (Default)</option>
              <option value={48}>Every 48 hours</option>
            </select>
          </div>
        </div>

        {/* Quick Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubTab('sources')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                subTab === 'sources'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              Monitored Sources ({statusData?.sources.length || 5})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('pending')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                subTab === 'pending'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              Detected Records &amp; Verification ({metrics.totalDetectedRecords})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('impacts')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                subTab === 'impacts'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              Affected Questions ({statusData?.impactReviews.length || 0})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('alerts')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                subTab === 'alerts'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              Alerts &amp; Audit Logs
              {metrics.unreadNotifsCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-rose-600 text-white tabular-nums">
                  {metrics.unreadNotifsCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSubTab('cloud-scheduler')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors inline-flex items-center gap-1.5 ${
                subTab === 'cloud-scheduler'
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-700 hover:text-[#0B1F3A]'
              }`}
            >
              <Server className="w-3.5 h-3.5" />
              Cloud Scheduler 24h Status
            </button>
          </div>
        </div>
      </div>

      {bannerMsg && (
        <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-950 flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
          <span>{bannerMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* SUB-TAB 1: MONITORED SOURCES & REAL OUTBOUND HTTP TELEMETRY */}
      {subTab === 'sources' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                Official Evidence Endpoints &amp; Real Outbound HTTP Telemetry
              </h3>
              <p className="text-xs text-slate-500">
                Displays actual HTTP response status codes, UTC retrieval timestamps, valid parsed records, Firestore saved counts, and raw error details when a source fails.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {(statusData?.sources || []).map((src) => {
              const isFailed = src.lastStatus === 'error';
              const isOk = src.lastStatus === 'success';
              return (
                <div
                  key={src.id}
                  className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#0B1F3A] text-sm">{src.name}</span>
                      <span className="text-slate-500">· {src.category}</span>
                      <span
                        className={`px-2 py-0.5 rounded border font-mono text-[11px] font-semibold ${
                          isOk
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : isFailed
                            ? 'bg-rose-50 text-rose-800 border-rose-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {src.lastStatus === 'idle'
                          ? 'IDLE (Not yet checked)'
                          : `HTTP ${src.httpStatus ?? 'ERR'} · ${src.lastStatus.toUpperCase()}`}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-500 break-all">
                      Source URL: {src.endpointUrl}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-700">
                      <span>Retrieved: {formatIsoTimestamp(src.lastCheckedAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span>Valid Records Parsed: {src.itemsRetrieved}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-teal-800 font-semibold">
                        Saved to Store / Firestore: {src.firestoreRecordsSaved ?? 0}
                      </span>
                      {src.consecutiveFailures > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-rose-700 font-semibold">
                            Consecutive Failures: {src.consecutiveFailures}
                          </span>
                        </>
                      )}
                    </div>
                    {src.errorMessage && (
                      <p className="text-rose-900 bg-rose-50 border border-rose-200 rounded px-2.5 py-1.5 mt-1 font-mono text-[11px]">
                        HTTP / Parse Failure Detail: {src.errorMessage}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      disabled={runningCheck}
                      onClick={() => handleRunCheck({ onlySourceId: src.id })}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                        isFailed
                          ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700'
                          : 'bg-white text-[#0B1F3A] border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          retryingSourceId === src.id ? 'animate-spin' : ''
                        }`}
                      />
                      {isFailed ? 'Retry Failed Source' : 'Check Source Now'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: DETECTED RECORDS (GUIDELINES + TRIALS) WITH PUBLISHER, DOC TYPE & REVIEWER AUDIT */}
      {subTab === 'pending' && (
        <div className="space-y-6">
          {/* Detected Guidelines */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1F3A]">
                  Detected Guidelines &amp; Version Changes (
                  {statusData?.detectedGuidelines.length || 0})
                </h3>
                <p className="text-xs text-slate-500">
                  Shows exact title, publisher, publication date, DOI/PMID, official URL, document type, verification status, and reviewer UID/timestamp.
                </p>
              </div>
              {metrics.testRecordCount > 0 && (
                <button
                  type="button"
                  disabled={cleaningTestRecords}
                  onClick={handleCleanupTestRecords}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-900 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove Controlled Sample Records
                </button>
              )}
            </div>

            {(statusData?.detectedGuidelines || []).length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
                No newly detected guidelines staged yet. Click &quot;Check for Updates Now&quot; to query KDIGO, PubMed, and Crossref.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {(statusData?.detectedGuidelines || []).map((g) => {
                  const isApproved = g.medicalVerificationStatus === 'Verified & Approved';
                  const isSample = Boolean(g.isTestRecord || g.id.includes('sample'));
                  return (
                    <div key={g.id} className="py-4 space-y-2.5 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-slate-500">
                            {isSample && (
                              <span className="px-2 py-0.5 rounded bg-violet-100 text-violet-900 border border-violet-300 font-mono text-[10px] font-bold">
                                CONTROLLED TEST RECORD
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-[#0B1F3A] font-medium text-[11px]">
                              {g.documentType || 'Practice Guideline'}
                            </span>
                            <span className="font-semibold text-teal-800">
                              Publisher: {g.publisher || g.organization}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">
                              Published: {g.exactPublicationDate || g.publicationYear}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-semibold ${
                                isApproved ? 'text-emerald-700' : 'text-amber-800'
                              }`}
                            >
                              {g.medicalVerificationStatus || 'Pending Medical Verification'}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-[#0B1F3A]">{g.title}</h4>
                          <p className="font-mono text-[11px] text-slate-600">
                            Identifier: {g.doiOrPmid || 'Official Portal'} · Version:{' '}
                            {g.version || g.publicationYear} · Source URL:{' '}
                            {g.sourceUrl || 'Not specified'}
                          </p>
                          {(g.reviewedBy || g.approvedAtIso) && (
                            <p className="font-mono text-[11px] text-emerald-800">
                              Audit: Reviewed by {g.reviewedBy}
                              {g.approvedByUid ? ` (UID: ${g.approvedByUid})` : ''}
                              {g.approvedAtIso ? ` at ${formatIsoTimestamp(g.approvedAtIso)}` : ''}
                            </p>
                          )}
                          {g.supersedesId && (
                            <p className="text-[11px] font-medium text-rose-800 flex items-center gap-1">
                              <History className="w-3.5 h-3.5" />
                              Linked Update — Supersedes existing guideline ID:{' '}
                              <code className="font-mono">{g.supersedesId}</code> (prior version preserved intact)
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {g.sourceUrl && (
                            <a
                              href={g.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                            >
                              Official Source <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {!isApproved && (
                            <>
                              <button
                                type="button"
                                disabled={processingActionId === g.id}
                                onClick={() => handleHoldGuidelineItem(g)}
                                className="px-3 py-1.5 border border-amber-300 bg-amber-50 text-amber-900 rounded-lg font-medium hover:bg-amber-100"
                              >
                                Hold for Expert Review
                              </button>
                              <button
                                type="button"
                                disabled={processingActionId === g.id}
                                onClick={() => handleApproveGuidelineItem(g)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-700 text-white rounded-lg font-semibold hover:bg-teal-800 disabled:opacity-50"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Approve Evidence
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      {g.changesFromPrevious && g.changesFromPrevious.length > 0 && (
                        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
                          <p className="font-semibold text-[#0B1F3A]">
                            Detected Version Changes / Notes:
                          </p>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                            {g.changesFromPrevious.map((c, idx) => (
                              <li key={idx}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {g.keyRecommendations.length > 0 && (
                        <div className="bg-slate-50/50 border border-slate-200 rounded-lg p-3 space-y-1">
                          <p className="font-semibold text-[#0B1F3A]">
                            Extracted Summary / Open-Access Passages:
                          </p>
                          {g.keyRecommendations.slice(0, 3).map((r, idx) => (
                            <p key={idx} className="text-slate-700 leading-relaxed">
                              <span className="font-mono font-semibold text-teal-800">
                                [{r.grade}]
                              </span>{' '}
                              {r.recommendation}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Detected Clinical Trials */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                Detected Clinical Trials, Meta-Analyses &amp; Corrections (
                {statusData?.detectedTrials.length || 0})
              </h3>
              <p className="text-xs text-slate-500">
                Extracted strictly from official PubMed EFetch XML &amp; Crossref metadata with clean HTML entity decoding and zero fabricated statistics.
              </p>
            </div>

            {(statusData?.detectedTrials || []).length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
                No newly detected clinical trials staged yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {(statusData?.detectedTrials || []).map((t) => {
                  const isApproved = t.medicalVerificationStatus === 'Verified & Approved';
                  return (
                    <div key={t.id} className="py-4 space-y-2 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-slate-500">
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-[#0B1F3A] font-medium text-[11px]">
                              {t.documentType || 'Randomised Controlled Trial'}
                            </span>
                            <span className="font-semibold text-teal-800">
                              Publisher / Journal: {t.publisher || t.journal}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">
                              Published: {t.publicationDate || t.year}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-semibold ${
                                t.evidenceStatus === 'Corrected / Retracted'
                                  ? 'text-rose-700'
                                  : isApproved
                                  ? 'text-emerald-700'
                                  : 'text-amber-800'
                              }`}
                            >
                              {t.evidenceStatus} ·{' '}
                              {t.medicalVerificationStatus || 'Pending Medical Verification'}
                            </span>
                          </div>
                          <h4 className="text-sm font-semibold text-[#0B1F3A]">{t.name}</h4>
                          <p className="text-slate-700 leading-relaxed">{t.mainResults}</p>
                          {t.retractionOrCorrectionNote && (
                            <p className="text-rose-800 bg-rose-50 border border-rose-200 rounded px-2.5 py-1">
                              {t.retractionOrCorrectionNote}
                            </p>
                          )}
                          <p className="font-mono text-[11px] text-slate-500">
                            {t.doiOrPmid} · URL: {t.sourceUrl}
                          </p>
                          {(t.reviewedBy || t.approvedAtIso) && (
                            <p className="font-mono text-[11px] text-emerald-800">
                              Audit: Reviewed by {t.reviewedBy}
                              {t.approvedByUid ? ` (UID: ${t.approvedByUid})` : ''}
                              {t.approvedAtIso ? ` at ${formatIsoTimestamp(t.approvedAtIso)}` : ''}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {t.sourceUrl && (
                            <a
                              href={t.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                            >
                              Official Source <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {!isApproved && (
                            <>
                              <button
                                type="button"
                                disabled={processingActionId === t.id}
                                onClick={() => handleHoldTrialItem(t)}
                                className="px-3 py-1.5 border border-amber-300 bg-amber-50 text-amber-900 rounded-lg font-medium hover:bg-amber-100"
                              >
                                Hold
                              </button>
                              <button
                                type="button"
                                disabled={processingActionId === t.id}
                                onClick={() => handleApproveTrialItem(t)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-700 text-white rounded-lg font-semibold hover:bg-teal-800 disabled:opacity-50"
                              >
                                <ShieldCheck className="w-3.5 h-3.5" />
                                Approve Trial
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: AFFECTED QUESTIONS — SIDE-BY-SIDE OLD VS PROPOSED EXPLANATION */}
      {subTab === 'impacts' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <h3 className="text-sm font-semibold text-[#0B1F3A]">
              Question Bank Guideline Impact Detection &amp; Side-by-Side Reviewer Queue (
              {statusData?.impactReviews.length || 0})
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Questions referencing updated or superseded guidelines are flagged <strong>Requires Guideline Review</strong> and automatically held out of formal timed mock exams until approved here. Per medical safety rules, <strong>a question&apos;s correct answer option is NEVER automatically changed</strong>.
            </p>
          </div>

          {(statusData?.impactReviews || []).length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-[#0B1F3A]">
                No Question Bank Guideline Conflicts Pending
              </p>
              <p className="text-xs text-slate-500">
                Use &quot;Run Controlled Sample Test&quot; above to verify automatic impact detection, side-by-side explanation diffing, and locked answer protection end-to-end.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {(statusData?.impactReviews || []).map((rev) => {
                const targetQ = allQuestionsForAdmin.find((q) => q.id === rev.questionId);
                const proposal = editedProposals[rev.id] || rev.proposedExplanation;
                const lockedLetter = LETTERS[rev.lockedCorrectIndex] || 'A';
                const lockedOptionText = targetQ?.options[rev.lockedCorrectIndex] || '';

                return (
                  <div
                    key={rev.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                  >
                    <div className="p-5 bg-slate-50/80 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-bold text-[#0B1F3A]">
                            {rev.questionId}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-teal-800">{rev.questionTopic}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`px-2 py-0.5 rounded border font-semibold ${
                              rev.status === 'pending'
                                ? 'bg-rose-50 text-rose-900 border-rose-200'
                                : rev.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-slate-100 text-slate-600 border-slate-300'
                            }`}
                          >
                            {rev.status === 'pending'
                              ? 'Requires Guideline Review'
                              : rev.status === 'approved'
                              ? 'Approved & Restored'
                              : 'Dismissed'}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0B1F3A] text-white font-mono text-[11px]">
                            <Lock className="w-3 h-3 text-teal-300" />
                            Correct Option {lockedLetter} Locked
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 font-medium">
                          Triggered by: <strong>{rev.guidelineTitle}</strong> ({rev.previousVersion}{' '}
                          → {rev.newVersion})
                        </p>
                        <p className="text-xs text-slate-600">{rev.impactSummary}</p>
                        {lockedOptionText && (
                          <p className="text-xs text-slate-700 font-mono">
                            Locked Answer [{lockedLetter}]: {lockedOptionText}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {targetQ && (
                          <button
                            type="button"
                            onClick={() => onOpenQuestionInEditor(targetQ)}
                            className="px-3 py-1.5 text-xs font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                          >
                            Open in Full Editor
                          </button>
                        )}
                        {rev.status === 'pending' && (
                          <button
                            type="button"
                            disabled={draftingReviewId === rev.id}
                            onClick={() => handleDraftAiProposal(rev)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-violet-900 bg-violet-50 border border-violet-200 rounded-lg hover:bg-violet-100 disabled:opacity-50"
                          >
                            {draftingReviewId === rev.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Sparkles className="w-3.5 h-3.5 text-violet-700" />
                            )}
                            Draft AI Proposed Explanation
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
                      <div className="space-y-3 bg-slate-50/70 border border-slate-200 rounded-lg p-4">
                        <p className="font-bold text-[#0B1F3A] border-b border-slate-200 pb-2">
                          Current (Old) Question Explanation
                        </p>
                        <div>
                          <span className="font-semibold text-slate-600 block mb-0.5">
                            Correct Rationale:
                          </span>
                          <p className="text-slate-700 leading-relaxed">
                            {rev.oldExplanation.correctRationale}
                          </p>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-600 block mb-0.5">
                            KDIGO Recommendation:
                          </span>
                          <p className="text-slate-700 leading-relaxed">
                            {rev.oldExplanation.kdigoRecommendation}
                          </p>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-600 block mb-0.5">
                            European &amp; American Guidelines:
                          </span>
                          <p className="text-slate-700 leading-relaxed">
                            {rev.oldExplanation.europeanAndAmericanGuidelines}
                          </p>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-600 block mb-0.5">
                            Take-Home Message:
                          </span>
                          <p className="text-slate-700 leading-relaxed">
                            {rev.oldExplanation.takeHomeMessage}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 bg-teal-50/30 border border-teal-200 rounded-lg p-4">
                        <p className="font-bold text-teal-950 border-b border-teal-200 pb-2">
                          Proposed Updated Explanation (Editable Before Approval)
                        </p>
                        <label className="block space-y-1">
                          <span className="font-semibold text-slate-700">Correct Rationale:</span>
                          <textarea
                            rows={3}
                            disabled={rev.status !== 'pending'}
                            value={proposal.correctRationale}
                            onChange={(e) =>
                              setEditedProposals((prev) => ({
                                ...prev,
                                [rev.id]: { ...proposal, correctRationale: e.target.value },
                              }))
                            }
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs leading-relaxed"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="font-semibold text-slate-700">
                            KDIGO Recommendation:
                          </span>
                          <textarea
                            rows={3}
                            disabled={rev.status !== 'pending'}
                            value={proposal.kdigoRecommendation}
                            onChange={(e) =>
                              setEditedProposals((prev) => ({
                                ...prev,
                                [rev.id]: { ...proposal, kdigoRecommendation: e.target.value },
                              }))
                            }
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs leading-relaxed"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="font-semibold text-slate-700">
                            European &amp; American Guidelines:
                          </span>
                          <textarea
                            rows={2}
                            disabled={rev.status !== 'pending'}
                            value={proposal.europeanAndAmericanGuidelines}
                            onChange={(e) =>
                              setEditedProposals((prev) => ({
                                ...prev,
                                [rev.id]: {
                                  ...proposal,
                                  europeanAndAmericanGuidelines: e.target.value,
                                },
                              }))
                            }
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs leading-relaxed"
                          />
                        </label>
                        <label className="block space-y-1">
                          <span className="font-semibold text-slate-700">Take-Home Message:</span>
                          <textarea
                            rows={2}
                            disabled={rev.status !== 'pending'}
                            value={proposal.takeHomeMessage}
                            onChange={(e) =>
                              setEditedProposals((prev) => ({
                                ...prev,
                                [rev.id]: { ...proposal, takeHomeMessage: e.target.value },
                              }))
                            }
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs leading-relaxed"
                          />
                        </label>

                        {rev.status === 'pending' && (
                          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                            <button
                              type="button"
                              disabled={processingActionId === rev.id}
                              onClick={() => handleDismissQuestionImpact(rev)}
                              className="px-3 py-1.5 border border-slate-300 bg-white text-slate-700 rounded-lg font-medium hover:bg-slate-50"
                            >
                              Dismiss Flag (Keep Current)
                            </button>
                            <button
                              type="button"
                              disabled={processingActionId === rev.id}
                              onClick={() => handleApproveQuestionImpact(rev)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-teal-700 text-white rounded-lg font-semibold hover:bg-teal-800 disabled:opacity-50"
                            >
                              <ShieldCheck className="w-3.5 h-3.5" />
                              Approve &amp; Update Explanation
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 4: DEDUPLICATED ADMIN NOTIFICATIONS & CHECK AUDIT LOGS */}
      {subTab === 'alerts' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-6 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1F3A]">
                  Administrator Notifications ({statusData?.notifications.length || 0})
                </h3>
                <p className="text-xs text-slate-500">
                  Deduplicated by event key · External Webhook/Email Alert:{' '}
                  <strong>
                    {statusData?.alertWebhookConfigured
                      ? 'Configured (Active)'
                      : 'In-App Only (Set ADMIN_ALERT_WEBHOOK_URL to enable external push)'}
                  </strong>
                </p>
              </div>
              {metrics.unreadNotifsCount > 0 && (
                <button
                  type="button"
                  onClick={handleMarkAllNotificationsRead}
                  className="text-xs font-medium text-teal-700 hover:underline shrink-0"
                >
                  Mark All Read
                </button>
              )}
            </div>

            {(statusData?.notifications || []).length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
                No administrator alerts generated yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto pr-1">
                {(statusData?.notifications || []).map((n) => (
                  <div
                    key={n.id}
                    className={`py-3.5 space-y-1 text-xs ${
                      !n.read ? 'bg-amber-50/30 px-2 rounded' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-semibold ${
                          n.severity === 'critical'
                            ? 'text-rose-800'
                            : n.severity === 'warning'
                            ? 'text-amber-800'
                            : 'text-[#0B1F3A]'
                        }`}
                      >
                        {n.title}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0">
                        {n.createdAtIso.slice(0, 16).replace('T', ' ')}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{n.message}</p>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                      <span className="font-mono">Key: {n.dedupeKey}</span>
                      {!n.read && (
                        <button
                          type="button"
                          onClick={() => handleMarkNotificationRead(n)}
                          className="text-teal-700 font-medium hover:underline"
                        >
                          Mark Read
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="xl:col-span-6 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-[#0B1F3A]">
                Surveillance Check Audit History ({statusData?.checkLogs.length || 0})
              </h3>
              <p className="text-xs text-slate-500">
                Records exact UTC timestamp, trigger source, HTTP status codes, and discovered item counts.
              </p>
            </div>

            {(statusData?.checkLogs || []).length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center border border-dashed border-slate-200 rounded-lg">
                No update checks recorded yet.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto pr-1">
                {(statusData?.checkLogs || []).map((log) => (
                  <div key={log.id} className="py-3.5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-semibold text-[#0B1F3A]">
                        {formatIsoTimestamp(log.checkedAtIso)}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        Trigger: {log.trigger} ({log.triggeredBy})
                      </span>
                    </div>
                    <p className="text-slate-700">{log.summary}</p>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
                      <span>
                        Sources OK: {log.sourcesSucceeded}/{log.sourcesChecked}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>New Guidelines: {log.newGuidelinesCount}</span>
                      <span aria-hidden="true">·</span>
                      <span>New Trials: {log.newTrialsCount}</span>
                      <span aria-hidden="true">·</span>
                      <span>Questions Flagged: {log.questionsFlaggedCount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 5: TRUTHFUL GOOGLE CLOUD SCHEDULER STATUS & 24H DEPLOYMENT */}
      {subTab === 'cloud-scheduler' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 text-xs text-slate-700 leading-relaxed">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#0B1F3A]">
                Truthful Cloud Scheduler Verification &amp; 24-Hour Automation Setup
              </h3>
              <p className="text-slate-600 max-w-3xl">
                Application code includes an in-process timer while the Cloud Run container stays warm, plus the authenticated <code>POST /api/evidence/cron/run</code> endpoint. Because Cloud Run scales to zero when idle, unattended 24-hour wake-up requires an external <strong>Google Cloud Scheduler</strong> HTTP job in your GCP project.
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0 font-mono text-[11px]">
              <span
                className={`px-3 py-1 rounded-md border font-semibold ${
                  schedulerVerified
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border-amber-300'
                }`}
              >
                Cloud Scheduler Verified: {schedulerVerified ? 'YES (Live Header Seen)' : 'NO (Not Yet Executed)'}
              </span>
              <span
                className={`px-3 py-1 rounded-md border font-semibold ${
                  statusData?.cronSecretConfigured
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border-amber-200'
                }`}
              >
                CRON_SECRET: {statusData?.cronSecretConfigured ? 'Configured on Server' : 'Not Set Yet'}
              </span>
            </div>
          </div>

          {/* Live Cron Execution Telemetry */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-sans text-slate-500 block">
                Cloud Scheduler Header Observed
              </span>
              <strong className="text-[#0B1F3A]">
                {statusData?.cloudSchedulerTelemetry?.lastCloudSchedulerHeaderSeen
                  ? 'YES (X-CloudScheduler: true)'
                  : 'NO (Never Seen)'}
              </strong>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-sans text-slate-500 block">
                Last Authenticated Cron Endpoint Call
              </span>
              <strong className="text-[#0B1F3A]">
                {formatIsoTimestamp(statusData?.cloudSchedulerTelemetry?.lastCronExecutionAtIso)}
              </strong>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-sans text-slate-500 block">
                Verified Scheduler Job Name
              </span>
              <strong className="text-[#0B1F3A]">
                {statusData?.cloudSchedulerTelemetry?.lastCloudSchedulerJobName || 'None recorded yet'}
              </strong>
            </div>
          </div>

          {statusData?.cloudSchedulerTelemetry?.note && (
            <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 text-amber-950 font-medium">
              {statusData.cloudSchedulerTelemetry.note}
            </div>
          )}

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#0B1F3A]">
              Step 1 — Generate &amp; Configure <code>CRON_SECRET</code> on Cloud Run
            </h4>
            <p>
              Generate a 32-byte secret (<code>openssl rand -hex 32</code>) and add it as an environment variable named <code>CRON_SECRET</code> on your deployed Cloud Run service. The endpoint <code>POST /api/evidence/cron/run</code> verifies <code>X-Cron-Secret</code> using constant-time <code>crypto.timingSafeEqual</code>.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-[#0B1F3A]">
                Step 2 — Create the 24-Hour Google Cloud Scheduler Job (03:00 UTC Daily)
              </h4>
              <button
                type="button"
                onClick={copyCommandToClipboard}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#0B1F3A] border border-slate-300 rounded-md hover:bg-slate-50"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedCmd ? 'Copied!' : 'Copy gcloud Command'}
              </button>
            </div>
            <pre className="p-4 rounded-lg bg-[#0B1F3A] text-slate-100 font-mono text-[11px] overflow-x-auto leading-relaxed">
              {cloudSchedulerCommand}
            </pre>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
            <p>
              <strong>Honest Status Rule:</strong> This panel will only display <em>Google Cloud Scheduler: Verified Active</em> after Google Cloud Scheduler sends an authenticated request carrying the real <code>X-CloudScheduler: true</code> header to <code>/api/evidence/cron/run</code>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
