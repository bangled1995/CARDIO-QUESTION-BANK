import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Database,
  FileCheck2,
  Layers,
  Loader2,
  Lock,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import type {
  ControlledReleaseStageNumber,
  ProductionReadinessDashboardPayload,
  ReadinessStatus,
} from '../../types/productionReadiness';
import { UnifiedSeedingControlCentre } from './UnifiedSeedingControlCentre';
import { UnifiedSpecialistGovernanceView } from './UnifiedSpecialistGovernanceView';
import { BackupAndOperationsPanel } from './BackupAndOperationsPanel';
import { ProductionActivationView } from './ProductionActivationView';

type HubSection =
  | 'overview'
  | 'activation'
  | 'seeding'
  | 'governance'
  | 'assets_licensing'
  | 'release_pilot'
  | 'backup_ops'
  | 'deployment_qa';

const STATUS_BADGE_STYLES: Record<ReadinessStatus, string> = {
  'Verified in production':
    'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
  'Verified in preview':
    'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  'Requires administrator action':
    'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
  Blocked:
    'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300',
  'Implemented but unverified':
    'border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-800 dark:bg-orange-950/50 dark:text-orange-300',
  'Not implemented':
    'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export const ProductionReadinessHubView: React.FC = () => {
  const [section, setSection] = useState<HubSection>('overview');
  const [dashboard, setDashboard] = useState<ProductionReadinessDashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [probing, setProbing] = useState(false);
  const [probeResult, setProbeResult] = useState<Record<string, unknown> | null>(null);
  const [stageMessage, setStageMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Authorised administrator sign-in required.');
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/readiness/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Unable to load Production Readiness Dashboard.');
      setDashboard((await res.json()) as ProductionReadinessDashboardPayload);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load readiness dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const handleRunCapabilityProbe = async () => {
    setProbing(true);
    setErrorMsg(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Administrator sign-in required.');
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/readiness/capability-probe', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Capability probe failed.');
      setProbeResult((await res.json()) as Record<string, unknown>);
      await loadDashboard();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Capability probe failed.');
    } finally {
      setProbing(false);
    }
  };

  const handleAttemptReleaseStage = async (targetStage: ControlledReleaseStageNumber) => {
    setStageMessage(null);
    try {
      const user = auth.currentUser;
      if (!user) throw new Error('Administrator sign-in required.');
      const token = await user.getIdToken();
      const res = await fetch('/api/cardiology/readiness/release-stage', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetStage }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setStageMessage(`Blocked: ${data.error || 'Gate requirements not met.'}`);
      } else {
        setStageMessage(`Stage ${targetStage} activated manually.`);
        await loadDashboard();
      }
    } catch (err) {
      setStageMessage(err instanceof Error ? err.message : 'Stage transition blocked.');
    }
  };

  if (loading && !dashboard) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-12 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Auditing live manifests, IAM capabilities, media licensing, and governance queues...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
              <ShieldCheck className="h-4 w-4" />
              <span>Phase 6.5 · Production Readiness &amp; Specialist Governance Control Centre</span>
            </div>
            <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0B1F3A] dark:text-white">
              Truthful Operational Readiness Status
            </h2>
            <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {dashboard?.overallStatusBanner ||
                'Software infrastructure is implemented and verified, while live learner production release remains explicitly gated pending Firebase IAM resolution, authenticated Firestore seeding, individual specialist clinical review, and physical iPhone / mobile QA verification.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
              <Lock className="h-3.5 w-3.5" />
              <span>Overall Production Ready: NO — ADMIN ACTION REQUIRED</span>
            </span>
            <button
              type="button"
              onClick={() => void loadDashboard()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Refresh Audit</span>
            </button>
          </div>
        </div>

        <nav className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200 pt-3.5 dark:border-slate-800">
          {(
            [
              { id: 'overview', label: '21-Area Readiness & IAM', icon: Server },
              { id: 'activation', label: 'Production Activation (Phase 6.6)', icon: ShieldCheck },
              { id: 'seeding', label: 'Unified Seeding (25 Modules)', icon: Database },
              { id: 'governance', label: 'Specialist Governance (350 Qs)', icon: ClipboardList },
              { id: 'assets_licensing', label: '97 Assets, Licensing & Integrated Refs', icon: FileCheck2 },
              { id: 'release_pilot', label: 'Controlled Release & 60-Q Pilot', icon: Layers },
              { id: 'backup_ops', label: 'Backup, Free-Tier & Scheduler', icon: Wrench },
              { id: 'deployment_qa', label: 'Free Hosting & iPhone QA', icon: Smartphone },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  section === item.id
                    ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {errorMsg && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </section>

      {section === 'activation' && <ProductionActivationView />}

      {section === 'overview' && dashboard && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                  Runtime Persistence Mode &amp; Firebase IAM Assessment
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  Dedicated DB: <code>{dashboard.iamAssessment.firestoreDatabaseId}</code> · Project:{' '}
                  <code>{dashboard.iamAssessment.projectId}</code> · Active Mode:{' '}
                  <strong>{dashboard.iamAssessment.persistenceMode}</strong>
                </p>
              </div>
              <button
                type="button"
                disabled={probing}
                onClick={() => void handleRunCapabilityProbe()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] disabled:opacity-50 dark:bg-rose-700 cursor-pointer"
              >
                {probing ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ShieldAlert className="h-3.5 w-3.5" />}
                <span>Run Non-Clinical Capability Probe</span>
              </button>
            </div>

            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Scored Learner Exams</div>
                <div className="mt-0.5 font-bold text-rose-700 dark:text-rose-400">
                  {dashboard.iamAssessment.scoredLearnerExamsEnabled
                    ? 'ENABLED'
                    : 'FAIL-CLOSED DISABLED (HTTP 503)'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Server-Side Admin Firestore</div>
                <div className="mt-0.5 font-bold text-rose-700 dark:text-rose-400">
                  {dashboard.iamAssessment.capabilities.authenticatedAuthoritativeDbRead
                    ? 'Permitted'
                    : 'Blocked (Starter Tier IAM)'}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Client-Auth Firestore SDK</div>
                <div className="mt-0.5 font-bold text-emerald-700 dark:text-emerald-400">
                  Operational (Under Deployed Rules)
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Starter Tier Hosting Constraint</div>
                <div className="mt-0.5 font-semibold text-slate-700 dark:text-slate-300">
                  Zero Paid Billing · Free Tier
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {dashboard.iamAssessment.rootCauseSummary}
            </p>

            {probeResult && (
              <pre className="mt-3 max-h-44 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-3 text-[11px] text-emerald-300 dark:border-slate-800">
                {JSON.stringify(probeResult, null, 2)}
              </pre>
            )}
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                {dashboard.readinessRows.length}-Area Production Readiness Matrix (Measured Live)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">#</th>
                    <th className="px-4 py-2.5">Operational Area</th>
                    <th className="px-4 py-2.5">Readiness State</th>
                    <th className="px-4 py-2.5">Measured Summary</th>
                    <th className="px-4 py-2.5">Required Action / Blocker</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {dashboard.readinessRows.map((row, idx) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                      <td className="px-4 py-2.5 font-mono text-slate-400">{idx + 1}</td>
                      <td className="px-4 py-2.5 font-semibold text-[#0B1F3A] dark:text-white">
                        {row.area}
                      </td>
                      <td className="px-4 py-2.5">
                        <span
                          className={`inline-block rounded border px-2 py-0.5 text-[10px] font-semibold ${
                            STATUS_BADGE_STYLES[row.status]
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{row.evidenceSummary}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-400">
                        {row.blocker || 'None'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {section === 'seeding' && <UnifiedSeedingControlCentre />}
      {section === 'governance' && <UnifiedSpecialistGovernanceView />}

      {section === 'assets_licensing' && dashboard && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Reconciled Clinical Asset Inventory ({dashboard.assetReconciliation.totalAuthoritativeCases}{' '}
              Cases · {dashboard.assetReconciliation.totalAuthoritativeAssets} Authentic Media Assets)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {dashboard.assetReconciliation.reconciliationExplanation}
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
                  <tr>
                    <th className="px-3 py-2">Modality</th>
                    <th className="px-3 py-2 text-right">Cases</th>
                    <th className="px-3 py-2 text-right">Assets</th>
                    <th className="px-3 py-2 text-right">Physical Files</th>
                    <th className="px-3 py-2 text-right">SHA-256 Verified</th>
                    <th className="px-3 py-2 text-right">Missing</th>
                    <th className="px-3 py-2 text-right">Disk (MB)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {dashboard.assetReconciliation.modalities.map((m) => (
                    <tr key={m.modality}>
                      <td className="px-3 py-2 font-semibold text-[#0B1F3A] dark:text-white">{m.label}</td>
                      <td className="px-3 py-2 text-right font-mono">{m.authoritativeCaseCount}</td>
                      <td className="px-3 py-2 text-right font-mono">{m.authoritativeAssetCount}</td>
                      <td className="px-3 py-2 text-right font-mono text-emerald-700 dark:text-emerald-400">
                        {m.physicalFilesFound}
                      </td>
                      <td className="px-3 py-2 text-right font-mono text-emerald-700 dark:text-emerald-400">
                        {m.checksumVerifiedCount}
                      </td>
                      <td className="px-3 py-2 text-right font-mono">{m.missingFileCount}</td>
                      <td className="px-3 py-2 text-right font-mono">
                        {(m.totalStorageBytes / (1024 * 1024)).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Media Licensing, Attribution Spoiler Prevention &amp; Integrated Case Dependencies
            </h3>
            <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Audited Media Assets</div>
                <div className="mt-0.5 text-lg font-bold text-[#0B1F3A] dark:text-white">
                  {dashboard.mediaLicenseSummary.totalAssetsAudited}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Compliant Non-Spoiler</div>
                <div className="mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                  {dashboard.mediaLicenseSummary.compliantNonSpoilerCount}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Teaching-Only / Spoiler Guard</div>
                <div className="mt-0.5 text-lg font-bold text-amber-700 dark:text-amber-400">
                  {dashboard.mediaLicenseSummary.teachingOnlyOrRedesignCount} Assets
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div className="text-[11px] text-slate-500">Integrated Case Media Refs</div>
                <div className="mt-0.5 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                  {dashboard.integratedDependenciesSummary.resolvedReferencesCount}/
                  {dashboard.integratedDependenciesSummary.totalMediaReferences} Resolved
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-600 dark:text-slate-300">
              Storage Safeguard: {dashboard.durableMediaStorage.ephemeralUploadWarning}
            </p>
          </section>
        </div>
      )}

      {section === 'release_pilot' && dashboard && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Five-Stage Controlled Learner Release Workflow (Manual Approval Only — Zero Auto-Advance)
            </h3>
            {stageMessage && (
              <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                {stageMessage}
              </div>
            )}
            <div className="mt-4 grid gap-3 lg:grid-cols-5">
              {dashboard.releaseStages.map((st) => (
                <div
                  key={st.stage}
                  className={`rounded-xl border p-3.5 text-xs ${
                    st.currentActive
                      ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-600 dark:bg-slate-900/70'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold uppercase text-[#9F1239] dark:text-rose-400">
                      Stage {st.stage}
                    </span>
                    {st.currentActive && (
                      <span className="rounded bg-[#0B1F3A] px-1.5 py-0.5 text-[10px] font-semibold text-white dark:bg-rose-700">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-semibold text-[#0B1F3A] dark:text-white">{st.name}</div>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">{st.description}</p>
                  <ul className="mt-2 space-y-1 text-[10px]">
                    {st.criteria.map((c, i) => (
                      <li key={i} className="flex items-start gap-1">
                        {c.met ? (
                          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                        ) : (
                          <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-600" />
                        )}
                        <span className="text-slate-700 dark:text-slate-300">{c.label}</span>
                      </li>
                    ))}
                  </ul>
                  {!st.currentActive && (
                    <button
                      type="button"
                      onClick={() => void handleAttemptReleaseStage(st.stage)}
                      className="mt-3 w-full rounded-lg border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      Request Stage {st.stage}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Initial Learner Pilot Proposal ({dashboard.initialPilotProposal.totalSelectedCandidates}{' '}
              Complete Drafts Across 8 Modalities — 0 Auto-Approved / 0 Published)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              All 60 proposed candidates remain strictly unpublished drafts requiring individual Clinical
              Reviewer sign-off before learner release.
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {dashboard.initialPilotProposal.modalities.map((m) => (
                <div
                  key={m.modality}
                  className="rounded-lg border border-slate-200 p-3 text-xs dark:border-slate-800"
                >
                  <div className="font-semibold text-[#0B1F3A] dark:text-white">{m.label}</div>
                  <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                    Selected: <strong>{m.selectedCandidateIds.length}</strong> / Target {m.proposedTargetCount}
                  </div>
                  <div className="text-[11px] text-amber-700 dark:text-amber-400">
                    Published: {m.publishedCount} (Specialist review required)
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {section === 'backup_ops' && <BackupAndOperationsPanel />}

      {section === 'deployment_qa' && dashboard && (
        <div className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Free-Tier Hosting Deployment Preparation &amp; General Curriculum Target Reconciliation
            </h3>
            <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="font-semibold text-[#0B1F3A] dark:text-white">
                  Deployment Architecture (Zero Paid Billing)
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  Node {dashboard.deploymentSummary.nodeVersionCurrent} · Build:{' '}
                  <code>{dashboard.deploymentSummary.buildCommand}</code> · Start:{' '}
                  <code>{dashboard.deploymentSummary.startCommand}</code> · Health:{' '}
                  <code>{dashboard.deploymentSummary.healthEndpointPath}</code>.{' '}
                  {dashboard.deploymentSummary.ephemeralFilesystemWarning}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                <div className="font-semibold text-[#0B1F3A] dark:text-white">
                  General Cardiology Curriculum Target (2,000 vs 2,100)
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                  Headline Blueprint Target: 2,000 questions · Sum of 14 Domain Targets: 2,100 questions
                  (+100 buffer). No bulk question generation is executed in Phase 6.5; administrator confirms
                  canonical target before Phase 7.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Physical iPhone / Mobile &amp; Desktop Usability Test Checklist (Manual QA Pending)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Automated CSS/layout checks cannot substitute for physical iOS Safari testing. All{' '}
              {dashboard.mobileDesktopChecklist.length} items below remain explicitly pending physical device testing.
            </p>
            <div className="mt-3 space-y-2">
              {dashboard.mobileDesktopChecklist.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 p-3 text-xs sm:flex-row sm:items-center dark:border-slate-800"
                >
                  <div>
                    <span className="font-semibold text-[#0B1F3A] dark:text-white">{item.area}:</span>{' '}
                    <span className="text-slate-600 dark:text-slate-300">{item.iphoneManualStep}</span>
                  </div>
                  <span className="shrink-0 rounded border border-slate-300 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-600 dark:border-slate-700 dark:text-slate-300">
                    {item.physicalDeviceStatus.replace(/_/g, ' ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
