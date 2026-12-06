import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  Archive,
  CheckCircle2,
  Clock,
  Download,
  FileArchive,
  Loader2,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import type {
  ResourceMonitoringSnapshot,
  RestoreDryRunReport,
  SchedulerReadinessReport,
} from '../../types/productionReadiness';

export const BackupAndOperationsPanel: React.FC = () => {
  const [resources, setResources] = useState<ResourceMonitoringSnapshot | null>(null);
  const [scheduler, setScheduler] = useState<SchedulerReadinessReport | null>(null);
  const [dryRunReport, setDryRunReport] = useState<RestoreDryRunReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadOperationalData = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Administrator sign-in required.');
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };
      const [resOps, resSched] = await Promise.all([
        fetch('/api/cardiology/operations/resources', { headers }),
        fetch('/api/cardiology/operations/scheduler', { headers }),
      ]);
      if (!resOps.ok || !resSched.ok) throw new Error('Failed to load operational telemetry.');
      setResources((await resOps.json()) as ResourceMonitoringSnapshot);
      setScheduler((await resSched.json()) as SchedulerReadinessReport);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load operational panels.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOperationalData();
  }, [loadOperationalData]);

  const handleDownloadBackup = async (format: 'json' | 'zip') => {
    setBusyAction(`export_${format}`);
    setErrorMsg(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Administrator sign-in required.');
      const token = await user.getIdToken();
      const res = await fetch(`/api/cardiology/backup/export?format=${format}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`Backup export (${format}) failed.`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const dateStamp = new Date().toISOString().slice(0, 10);
      a.download = `cardiology-backup-${dateStamp}.${format}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Backup download failed.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleRunRestoreDryRun = async () => {
    setBusyAction('dry_run');
    setErrorMsg(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Administrator sign-in required.');
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/backup/restore-dry-run', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ useFreshSnapshot: true }),
      });
      if (!res.ok) throw new Error('Restore dry-run verification failed.');
      setDryRunReport((await res.json()) as RestoreDryRunReport);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Restore dry-run failed.');
    } finally {
      setBusyAction(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-10 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading Cardiology Backup, Free-Tier Resource &amp; Scheduler panels...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {errorMsg && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* 1. Read-Only Backup Export & Non-Destructive Restore Dry-Run */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              <Archive className="h-4 w-4" />
              <span>Cardiology Backup, Checksum Manifest &amp; Restore Dry-Run</span>
            </div>
            <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Secret-Free Export (JSON / ZIP) &amp; Integrity Verification
            </h2>
            <p className="mt-1 max-w-3xl text-xs text-slate-600 dark:text-slate-300">
              Exports guidelines, landmark trials, recommendations, algorithms, flashcards, question drafts,
              case manifests, governance logs, and evidence dependency graphs with SHA-256 verification.
              Automated secret-exclusion assertions block any API keys, private keys, or bearer tokens.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void handleDownloadBackup('json')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700 cursor-pointer"
            >
              {busyAction === 'export_json' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>Export JSON Backup</span>
            </button>
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void handleDownloadBackup('zip')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
            >
              {busyAction === 'export_zip' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <FileArchive className="h-3.5 w-3.5" />
              )}
              <span>Export ZIP Archive</span>
            </button>
            <button
              type="button"
              disabled={busyAction !== null}
              onClick={() => void handleRunRestoreDryRun()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200 cursor-pointer"
            >
              {busyAction === 'dry_run' ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              <span>Run Non-Destructive Restore Dry-Run</span>
            </button>
          </div>
        </div>

        {dryRunReport && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-semibold text-[#0B1F3A] dark:text-white">
                <CheckCircle2
                  className={`h-4 w-4 ${dryRunReport.checksumValid && dryRunReport.manifestValid ? 'text-emerald-600' : 'text-rose-600'}`}
                />
                <span>
                  Restore Dry-Run {dryRunReport.checksumValid ? 'PASSED' : 'FAILED'} — Zero Live Writes Executed
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                {dryRunReport.sectionsChecked} sections · {dryRunReport.verifiedAtIso}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <div className="text-[11px] text-slate-500">Secrets Clean</div>
                <div className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {dryRunReport.secretsClean ? 'Verified Clean' : 'Blocked'}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Records Matching</div>
                <div className="font-semibold text-[#0B1F3A] dark:text-white">
                  {dryRunReport.recordsMatching}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Records To Add</div>
                <div className="font-semibold text-[#0B1F3A] dark:text-white">
                  {dryRunReport.recordsToAdd}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Conflicts Detected</div>
                <div className="font-semibold text-amber-700 dark:text-amber-400">
                  {dryRunReport.conflictsDetected.length}
                </div>
              </div>
            </div>
            <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-300">{dryRunReport.summary}</p>
          </div>
        )}
      </section>

      {/* 2. Free-Tier Resource & Cost-Safety Monitoring */}
      {resources && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
                <Activity className="h-4 w-4" />
                <span>Free-Tier Resource &amp; Cost-Safety Monitoring</span>
              </div>
              <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                Measured Runtime Telemetry vs Spark-Tier Capacity Estimates
              </h3>
            </div>
            <button
              type="button"
              onClick={() => void loadOperationalData()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Refresh</span>
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                Measured · Media Repository Disk
              </div>
              <div className="mt-1 text-lg font-bold text-[#0B1F3A] dark:text-white">
                {(resources.measured.mediaRepositoryBytes / (1024 * 1024)).toFixed(2)} MB
              </div>
              <div className="text-[11px] text-slate-500">
                {resources.measured.mediaRepositoryFileCount} clinical files verified
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                Measured · API Requests (Uptime)
              </div>
              <div className="mt-1 text-lg font-bold text-[#0B1F3A] dark:text-white">
                {resources.measured.serverApiRequestsSinceBoot}
              </div>
              <div className="text-[11px] text-slate-500">
                Session cache: {resources.measured.activeSessionCacheCount}/{resources.measured.activeSessionCacheLimit}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[10px] font-semibold uppercase text-amber-700 dark:text-amber-400">
                Estimated · Firestore Storage
              </div>
              <div className="mt-1 text-lg font-bold text-[#0B1F3A] dark:text-white">
                {resources.estimates.estimatedFirestoreStorageMbIfFullySeeded.toFixed(2)} MB
              </div>
              <div className="text-[11px] text-slate-500">
                ~{resources.estimates.estimatedFirestoreDocumentsIfFullySeeded} docs if fully seeded
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[10px] font-semibold uppercase text-amber-700 dark:text-amber-400">
                Cost-Safety Guardrail
              </div>
              <div className="mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {resources.autoBillingUpgradeEnabled ? 'PAID' : 'FREE TIER ONLY'}
              </div>
              <div className="text-[11px] text-slate-500">
                Est. daily reads/writes: {resources.estimates.estimatedDailyReadsPreview} / {resources.estimates.estimatedDailyWritesPreview}
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
            {resources.freeTierLimitsNote}
          </p>
        </section>
      )}

      {/* 3. External Free-Tier Scheduler Readiness */}
      {scheduler && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            <Clock className="h-4 w-4" />
            <span>External Free-Tier Evidence Surveillance Scheduler Readiness</span>
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Token-Authenticated Scheduled Check Endpoint (Zero Paid Cloud Scheduler)
          </h3>
          <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[11px] text-slate-500">Endpoint Path</div>
              <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#0B1F3A] dark:text-white">
                POST {scheduler.externalSchedulerEndpointPath}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[11px] text-slate-500">Secret Configuration</div>
              <div className="mt-0.5 font-semibold text-amber-700 dark:text-amber-400">
                {scheduler.schedulerSecretConfigured
                  ? 'EVIDENCE_SCHEDULER_TOKEN Configured'
                  : 'Not Configured (Fail-Closed HTTP 401)'}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <div className="text-[11px] text-slate-500">Status</div>
              <div className="mt-0.5 font-semibold text-slate-700 dark:text-slate-300">
                {scheduler.statusLabel}
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
            Manual administrator evidence check remains available inside the Guidelines &amp; Trials Admin Studio
            without any external cron dependency. Automated checks never auto-apply clinical edits.
          </p>
        </section>
      )}
    </div>
  );
};
