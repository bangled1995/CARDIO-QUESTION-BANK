import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  Eye,
  FileCheck2,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Ruler,
  Scale,
  ShieldAlert,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  ECHO_STARTER_TIER_PERSISTENCE_NOTICE,
  type EchoAdminExamReadinessSnapshot,
} from '../../types/echoExamination';

export interface EchoAdminExamReadinessPanelProps {
  onNavigateAdminTab?: (
    tab: 'review' | 'echo-media' | 'echo-questions' | 'audit'
  ) => void;
  onOpenEchoExamPreview?: () => void;
}

/**
 * Phase 4E Section 25: Administrator Examination Readiness Dashboard
 * Displays all 16 authoritative readiness metrics, 18-mode availability matrix,
 * Firebase Starter Tier IAM persistence disclosure, and 7 direct navigation links.
 */
export function EchoAdminExamReadinessPanel({
  onNavigateAdminTab,
  onOpenEchoExamPreview,
}: EchoAdminExamReadinessPanelProps) {
  const { user, isAdmin, setActiveModule } = useCardiology();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<EchoAdminExamReadinessSnapshot | null>(null);

  const loadReadiness = async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/admin/echo-exams/readiness', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || 'Unable to load Echo Examination Readiness dashboard.');
      }
      setSnapshot(body as EchoAdminExamReadinessSnapshot);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load readiness snapshot.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadReadiness();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin, user?.uid]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-8 flex items-center gap-2 text-xs text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Loading Phase 4E Echo Examination Readiness Dashboard...</span>
      </div>
    );
  }

  if (error || !snapshot) {
    return (
      <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50 dark:bg-rose-950/30 p-5 text-xs text-rose-900 dark:text-rose-200 space-y-2">
        <p className="font-semibold">{error || 'Unable to load readiness metrics.'}</p>
        <button
          type="button"
          onClick={() => void loadReadiness()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-300 dark:border-rose-800 font-semibold cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const readinessMetrics = [
    { label: '1. Pilot Question Inventory', value: `${snapshot.pilotInventoryTotal} / ${snapshot.finalCurriculumTarget}` },
    { label: '2. Complete Drafts', value: String(snapshot.completeDraftCount) },
    { label: '3. Incomplete Visual Templates', value: String(snapshot.incompleteTemplateCount) },
    { label: '4. Video-Linked Questions (Domain A)', value: String(snapshot.videoLinkedCount) },
    { label: '5. Constructed Numerical (Domain B)', value: String(snapshot.constructedNumericalCount) },
    { label: '6. Guideline Reasoning (Domain C)', value: String(snapshot.guidelineReasoningCount) },
    { label: '7. Specialist Review Backlog', value: String(snapshot.specialistReviewBacklog) },
    { label: '8. Visual Verification Backlog', value: String(snapshot.visualVerificationBacklog) },
    {
      label: '9. Authentic Measurement Readiness',
      value: `${snapshot.authenticMeasurementReadinessCount} (${snapshot.calibrationVerifiedCasesCount}/${snapshot.totalAuthenticCasesCount} calibrated cases)`,
    },
    {
      label: '10. Linked Cases Published',
      value: `${snapshot.linkedCasesPublishedCount} / ${snapshot.totalAuthenticCasesCount}`,
    },
    {
      label: '11. Diagnosis-Revealing Attribution (Teaching-Only)',
      value: `${snapshot.diagnosisRevealingAttributionCount} items (${snapshot.teachingOnlyQuestionCount} complete teaching-only)`,
    },
    { label: '12. CC BY-SA ShareAlike Items', value: String(snapshot.shareAlikeItemsCount) },
    {
      label: '13. Published Learner Questions',
      value: `${snapshot.publishedQuestionCount} (${snapshot.scoredExamEligiblePublishedCount} scored-exam eligible)`,
    },
    {
      label: '14. Scored-Exam Eligible (Admin Preview)',
      value: `${snapshot.scoredExamEligibleAdminPreviewCount} (${snapshot.uniqueClinicalRecordingsAdminPreview} unique cases)`,
    },
    {
      label: '15. Available Modes (Learner / Admin Preview)',
      value: `${snapshot.availableLearnerModesCount} / ${snapshot.availableAdminPreviewModesCount} of ${snapshot.totalExamModesCount}`,
    },
    {
      label: '16. Remaining Gap to 200-Q Target',
      value: `${snapshot.remainingCurriculumGap} items`,
    },
  ];

  const handleOpenPreview = () => {
    if (onOpenEchoExamPreview) {
      onOpenEchoExamPreview();
    } else {
      setActiveModule('echo');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              Phase 4E · Authoritative Examination Governance &amp; Readiness
            </p>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white">
              Echocardiography Examination Readiness Dashboard
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 max-w-3xl">
              Authoritative real-time inventory metrics separating software infrastructure
              readiness, administrator preview readiness, specialist validation backlog, and
              published learner examination readiness. Zero fabricated figures.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadReadiness()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Readiness</span>
          </button>
        </div>

        {/* Starter Tier IAM Persistence Blocker Banner */}
        <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold">
              Authoritative Grading Persistence Status:{' '}
              {snapshot.authoritativeGradingReadiness.status === 'starter_tier_limited_preview'
                ? 'Starter Tier Limited Preview (Production Blocker Documented)'
                : 'Production Ready'}
            </p>
            <p>{snapshot.authoritativeGradingReadiness.summary}</p>
            <p className="text-[11px] opacity-90">{ECHO_STARTER_TIER_PERSISTENCE_NOTICE}</p>
          </div>
        </div>
      </div>

      {/* All 16 Required Readiness Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        {readinessMetrics.map((m) => (
          <div
            key={m.label}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-3.5"
          >
            <div className="text-[11px] text-slate-500 dark:text-slate-400">{m.label}</div>
            <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* 7 Direct Navigation Actions */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Direct Governance &amp; Workflow Navigation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          {[
            {
              label: '1. Echo Question Studio',
              icon: FileCheck2,
              onClick: () => onNavigateAdminTab?.('echo-questions'),
            },
            {
              label: '2. Echo Media Manager',
              icon: ImageIcon,
              onClick: () => onNavigateAdminTab?.('echo-media'),
            },
            {
              label: '3. Calibration Validator',
              icon: Ruler,
              onClick: () => onNavigateAdminTab?.('echo-media'),
            },
            {
              label: '4. Specialist Review Queue',
              icon: CheckCircle2,
              onClick: () => onNavigateAdminTab?.('review'),
            },
            {
              label: '5. Firestore Seeding & Readback',
              icon: Database,
              onClick: () => onNavigateAdminTab?.('echo-questions'),
            },
            {
              label: '6. Media Licence & Attribution Review',
              icon: Scale,
              onClick: () => onNavigateAdminTab?.('echo-media'),
            },
            {
              label: '7. Echo Examination Preview',
              icon: Eye,
              onClick: handleOpenPreview,
            },
          ].map((nav) => {
            const Icon = nav.icon;
            return (
              <button
                key={nav.label}
                type="button"
                onClick={nav.onClick}
                className="flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#091426] hover:bg-slate-100 dark:hover:bg-slate-800 text-left font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Icon className="w-4 h-4 text-[#9F1239] dark:text-rose-400 shrink-0" />
                  <span className="truncate">{nav.label}</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>
      </div>

      {/* 18-Mode Availability Matrix */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            18 Examination Modes — Live Learner vs Administrator Preview Eligibility
          </h3>
          <span className="text-[11px] text-slate-500">
            Incomplete templates &amp; diagnosis-revealing attribution items strictly excluded from scored counts
          </span>
        </div>

        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-[11px] text-slate-500">
              <th className="py-2 pr-3">Examination Mode</th>
              <th className="py-2 px-2 text-right">Learner Eligible</th>
              <th className="py-2 px-2">Learner Status</th>
              <th className="py-2 px-2 text-right">Admin Preview Eligible</th>
              <th className="py-2 px-2">Admin Preview Status</th>
              <th className="py-2 pl-2">Reason / Governance Note</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
            {snapshot.modeAvailability.map((m) => (
              <tr key={m.modeId}>
                <td className="py-2 pr-3 font-medium text-[#0B1F3A] dark:text-slate-100">
                  {m.label}
                </td>
                <td className="py-2 px-2 text-right font-mono">{m.learnerEligibleCount}</td>
                <td className="py-2 px-2">
                  {m.learnerEnabled ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Enabled
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 font-semibold">
                      <AlertTriangle className="w-3.5 h-3.5" /> Pending Publication
                    </span>
                  )}
                </td>
                <td className="py-2 px-2 text-right font-mono">{m.adminPreviewEligibleCount}</td>
                <td className="py-2 px-2">
                  {m.adminPreviewEnabled ? (
                    <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                      Preview Ready
                    </span>
                  ) : (
                    <span className="text-slate-500">Insufficient Draft Pool</span>
                  )}
                </td>
                <td className="py-2 pl-2 text-[11px] text-slate-500 dark:text-slate-400">
                  {m.disabledReason || 'Ready'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
