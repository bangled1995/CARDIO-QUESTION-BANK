import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Database,
  ExternalLink,
  FileCheck2,
  GitBranch,
  Loader2,
  Play,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import type {
  Phase66ActivationOverview,
  PilotSpecialistReviewItem,
  PilotSpecialistReviewPack,
  ProductionIntegrationTestReport,
} from '../../types/productionActivation';

type ActivationSubTab =
  | 'architecture'
  | 'integration'
  | 'seeding_backup'
  | 'pilot_review'
  | 'migration_curriculum'
  | 'device_qa';

export const ProductionActivationView: React.FC = () => {
  const [tab, setTab] = useState<ActivationSubTab>('architecture');
  const [overview, setOverview] = useState<Phase66ActivationOverview | null>(null);
  const [pilotPack, setPilotPack] = useState<PilotSpecialistReviewPack | null>(null);
  const [selectedPilotItem, setSelectedPilotItem] = useState<PilotSpecialistReviewItem | null>(null);
  const [integrationReport, setIntegrationReport] =
    useState<ProductionIntegrationTestReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [runningTests, setRunningTests] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [curriculumChoice, setCurriculumChoice] = useState<'option_a_2100' | 'option_b_2000'>(
    'option_a_2100'
  );

  const getAuthHeaders = useCallback(async () => {
    const user = auth.currentUser;
    if (!user) throw new Error('Authorised administrator sign-in required.');
    const token = await user.getIdToken();
    return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  }, []);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeaders();
      const [ovRes, pilotRes] = await Promise.all([
        fetch('/api/cardiology/activation/overview', { headers }),
        fetch('/api/cardiology/activation/pilot-review-pack', { headers }),
      ]);
      if (!ovRes.ok) throw new Error('Unable to load Phase 6.6 Production Activation overview.');
      const ovData = (await ovRes.json()) as Phase66ActivationOverview;
      setOverview(ovData);
      if (ovData.lastIntegrationReport) {
        setIntegrationReport(ovData.lastIntegrationReport);
      }
      if (pilotRes.ok) {
        const packData = (await pilotRes.json()) as PilotSpecialistReviewPack;
        setPilotPack(packData);
        if (packData.items.length > 0) {
          setSelectedPilotItem((prev) => prev || packData.items[0]);
        }
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load Phase 6.6 data.');
    } finally {
      setLoading(false);
    }
  }, [getAuthHeaders]);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const handleRunIntegrationTests = async () => {
    setRunningTests(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/cardiology/activation/run-integration-tests', {
        method: 'POST',
        headers,
      });
      const data = (await res.json()) as ProductionIntegrationTestReport & { error?: string };
      if (!res.ok) throw new Error(data.error || 'Integration suite failed.');
      setIntegrationReport(data);
      setStatusMsg(
        data.overallPassed
          ? 'All 13 live isolated Firestore integration checks passed. persistenceMode is now production_backend_verified.'
          : data.blockerReason || 'Live integration suite failed closed; scored learner exams remain disabled.'
      );
      await loadOverview();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Integration suite error.');
    } finally {
      setRunningTests(false);
    }
  };

  const handleConfirmCurriculumTarget = async () => {
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/cardiology/activation/curriculum-target', {
        method: 'POST',
        headers,
        body: JSON.stringify({ option: curriculumChoice, confirmed: true }),
      });
      if (!res.ok) throw new Error('Unable to confirm curriculum target.');
      setStatusMsg(
        `Administrator confirmed ${
          curriculumChoice === 'option_a_2100'
            ? 'Option A (2,100 general cardiology questions)'
            : 'Option B (2,000 general cardiology questions)'
        }. Phase 7 bulk generation remains paused.`
      );
      await loadOverview();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save selection.');
    }
  };

  const handleRecordQaStatus = async (
    id: string,
    field: 'desktopStatus' | 'iphoneStatus',
    value: 'not_tested' | 'passed_by_admin' | 'failed_by_admin'
  ) => {
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/cardiology/activation/qa-checklist/${encodeURIComponent(id)}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ [field]: value }),
      });
      if (!res.ok) throw new Error('Unable to update QA status.');
      await loadOverview();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'QA update error.');
    }
  };

  if (loading && !overview) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-10 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading Phase 6.6 Production Activation & Pilot Review Workspace...
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
        {errorMsg || 'Unable to load Phase 6.6 Activation data.'}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Truthful Activation Gate Banner */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-700 dark:text-amber-400" />
              <h3 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                Phase 6.6 — Production Activation & Controlled Learner Pilot
              </h3>
            </div>
            <p className="mt-1 text-xs text-amber-900 dark:text-amber-200">
              {overview.adminSdkStatus.honestStatusMessage}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadOverview()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-lg border border-amber-200 bg-white/80 p-2 text-[11px] dark:border-amber-900/50 dark:bg-slate-900/60">
            <div className="text-slate-500">Admin SDK / Creds</div>
            <div className="font-bold text-slate-900 dark:text-white">
              {overview.adminSdkStatus.adminSdkPackageInstalled ? 'Installed' : 'Missing'} /{' '}
              {overview.adminSdkStatus.credentialsConfigured ? 'Configured' : 'Unset'}
            </div>
          </div>
          <div className="rounded-lg border border-amber-200 bg-white/80 p-2 text-[11px] dark:border-amber-900/50 dark:bg-slate-900/60">
            <div className="text-slate-500">Protected Seeding</div>
            <div className="font-bold text-slate-900 dark:text-white">
              {overview.seedingAudit.phase66ModuleCount} Modules ({overview.seedingAudit.protectedQuestionRecordsCovered}/350 Qs)
            </div>
          </div>
          <div className="rounded-lg border border-amber-200 bg-white/80 p-2 text-[11px] dark:border-amber-900/50 dark:bg-slate-900/60">
            <div className="text-slate-500">Backup Scope</div>
            <div className="font-bold text-amber-800 dark:text-amber-300">
              {overview.backupCoverage.isCompleteProductionDatabaseBackup
                ? 'Complete + Live DB'
                : 'Partial (Repo Only)'}
            </div>
          </div>
          <div className="rounded-lg border border-amber-200 bg-white/80 p-2 text-[11px] dark:border-amber-900/50 dark:bg-slate-900/60">
            <div className="text-slate-500">60-Q Pilot Published</div>
            <div className="font-bold text-slate-900 dark:text-white">
              {overview.pilotPackSummary.publishedCount} / {overview.pilotPackSummary.totalProposedQuestions} (0 Auto)
            </div>
          </div>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-sky-300 bg-sky-50 px-3 py-2 text-xs text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-2 dark:border-slate-800">
        {(
          [
            ['architecture', '1. Zero-Billing Architecture & Runbooks', Server],
            ['integration', '2. Admin SDK & Live Tests', ShieldCheck],
            ['seeding_backup', '3. 25-Module Seeding & 5-Domain Backup', Database],
            ['pilot_review', '4. 60-Q Pilot Specialist Review Pack', FileCheck2],
            ['migration_curriculum', '5. Migration & Curriculum Target', GitBranch],
            ['device_qa', '6. iPhone & Desktop QA', Smartphone],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === id
                ? 'bg-[#0F2C59] text-white dark:bg-sky-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: ARCHITECTURE & EXACT ADMIN RUNBOOKS */}
      {tab === 'architecture' && (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            {overview.architectureOptions.map((opt) => (
              <div
                key={opt.optionCode}
                className={`rounded-xl border p-3.5 text-xs ${
                  opt.recommendationStatus === 'recommended_primary'
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">Option {opt.optionCode}</span>
                  <span className="rounded border px-1.5 py-0.5 text-[10px] font-semibold">
                    {opt.creditCardRequired ? 'Card/Billing Req.' : '$0 / No Card'}
                  </span>
                </div>
                <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">{opt.title}</p>
                <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                  <strong>Allowance:</strong> {opt.freeUsageAllowance}
                </p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  <strong>Named DB Rule:</strong> {opt.namedDatabaseRestrictions}
                </p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
                  <strong>IAM / Service Account:</strong> {opt.serviceAccountProvisioning}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">
              Verified Free Hosting Provider Matrix (Official Docs Checked)
            </h4>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 text-[11px] text-slate-500 dark:border-slate-700">
                  <tr>
                    <th className="py-2 pr-3">Provider</th>
                    <th className="py-2 pr-3">Card Required?</th>
                    <th className="py-2 pr-3">Free Allowance</th>
                    <th className="py-2 pr-3">Cold Start / Disk</th>
                    <th className="py-2">Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {overview.hostingEvaluations.map((h) => (
                    <tr key={h.provider}>
                      <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-white">{h.provider}</td>
                      <td className="py-2 pr-3">{h.creditCardRequired ? 'Yes (Blocked)' : 'No ($0)'}</td>
                      <td className="py-2 pr-3 text-[11px] text-slate-600 dark:text-slate-300">{h.monthlyFreeAllowance}</td>
                      <td className="py-2 pr-3 text-[11px] text-slate-600 dark:text-slate-300">{h.coldStartBehaviour}</td>
                      <td className="py-2 text-[11px] font-semibold">
                        {h.verdict === 'recommended_primary'
                          ? 'Primary'
                          : h.verdict === 'recommended_fallback'
                          ? 'Fallback'
                          : 'Requires Billing Reg.'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {overview.runbooks.map((rb) => (
              <div
                key={rb.id}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]"
              >
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{rb.title}</h4>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{rb.subtitle}</p>
                <div className="mt-3 space-y-2.5">
                  {rb.steps.map((st) => (
                    <div
                      key={st.stepNumber}
                      className="rounded-lg border border-slate-200 p-2.5 text-xs dark:border-slate-700"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          Step {st.stepNumber}: {st.title}
                        </span>
                        <a
                          href={st.consoleUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-sky-700 hover:underline dark:text-sky-400"
                        >
                          Console <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500">Menu: {st.menuPath}</div>
                      <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[11px] text-slate-700 dark:text-slate-300">
                        {st.exactActions.map((act, idx) => (
                          <li key={idx}>{act}</li>
                        ))}
                      </ul>
                      {st.requiredEnvVars && (
                        <div className="mt-1.5 rounded bg-slate-100 p-1.5 font-mono text-[10px] text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                          {st.requiredEnvVars.join(' · ')}
                        </div>
                      )}
                      <div className="mt-1 text-[10px] font-medium text-amber-800 dark:text-amber-300">
                        Security: {st.securityNote}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: FIREBASE ADMIN SDK & 13-CHECK ISOLATED LIVE INTEGRATION SUITE */}
      {tab === 'integration' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Isolated Non-Clinical Production Integration Suite (13 Checks)
                </h4>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  Executes exclusively against the isolated non-clinical test namespace (never touches clinical records). Transitions to{' '}
                  <code>production_backend_verified</code> ONLY when all 13 live checks pass.
                </p>
              </div>
              <button
                type="button"
                disabled={runningTests}
                onClick={() => void handleRunIntegrationTests()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2C59] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1a3e78] disabled:opacity-50"
              >
                {runningTests ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                Run Live Integration Suite
              </button>
            </div>

            {integrationReport && (
              <div className="mt-4 space-y-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs dark:border-slate-700 dark:bg-slate-900">
                  <strong>Outcome:</strong>{' '}
                  {integrationReport.overallPassed ? 'ALL 13 LIVE CHECKS PASSED' : 'FAIL-CLOSED (BLOCKED)'} ·{' '}
                  <strong>Mode:</strong> <code>{integrationReport.resultingPersistenceMode}</code> ·{' '}
                  <strong>Live Firestore Executed:</strong>{' '}
                  {integrationReport.executedAgainstLiveFirestore ? 'Yes' : 'No'}
                  {integrationReport.blockerReason && (
                    <div className="mt-1 text-rose-700 dark:text-rose-300">
                      {integrationReport.blockerReason}
                    </div>
                  )}
                </div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {integrationReport.checks.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-start gap-2 rounded-lg border border-slate-200 p-2 text-[11px] dark:border-slate-800"
                    >
                      {c.passed ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      )}
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">{c.name}</div>
                        <div className="text-slate-600 dark:text-slate-300">{c.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: COMPLETE 25-MODULE PROTECTED SEEDING AUDIT & 5-DOMAIN BACKUP COVERAGE */}
      {tab === 'seeding_backup' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            <strong>Backup Honesty Banner:</strong> {overview.backupCoverage.honestWarningBanner}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Five-Domain Backup Coverage Report ({overview.backupCoverage.collectionsExportedFromRepoSource}/
              {overview.backupCoverage.totalCardiologyCollections} Repo Collections ·{' '}
              {overview.backupCoverage.collectionsExportedFromLiveFirestore} Live Firestore Collections)
            </h4>
            <div className="mt-3 space-y-2">
              {overview.backupCoverage.domains.map((d) => (
                <div
                  key={d.domain}
                  className="rounded-lg border border-slate-200 p-2.5 text-xs dark:border-slate-700"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">{d.label}</span>
                    <span className="rounded border px-1.5 py-0.5 text-[10px] font-semibold">
                      {d.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">{d.notes}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Complete 25-Module Protected Seeding Audit (Phase 6.5 Omissions Remediated)
            </h4>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-slate-600 dark:text-slate-300">
              {overview.seedingAudit.omissionsIdentifiedInPhase65.map((om, i) => (
                <li key={i}>{om}</li>
              ))}
            </ul>
            <div className="mt-3 max-h-72 overflow-y-auto">
              <table className="w-full text-left text-[11px]">
                <thead className="sticky top-0 bg-slate-50 text-slate-500 dark:bg-slate-900">
                  <tr>
                    <th className="p-2">Module</th>
                    <th className="p-2">Collection</th>
                    <th className="p-2">Records</th>
                    <th className="p-2">Answers?</th>
                    <th className="p-2">Learner Readable?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {overview.seedingAudit.rows.map((r) => (
                    <tr key={r.moduleId}>
                      <td className="p-2 font-medium text-slate-900 dark:text-white">{r.label}</td>
                      <td className="p-2 font-mono text-[10px]">{r.targetCollection}</td>
                      <td className="p-2">{r.sourceRecordCount}</td>
                      <td className="p-2">{r.containsProtectedAnswers ? 'Protected' : 'Answer-Free'}</td>
                      <td className="p-2">{r.learnerReadable ? 'Yes (Stripped)' : 'Admin Only'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 60-QUESTION LEARNER PILOT SPECIALIST REVIEW PACK */}
      {tab === 'pilot_review' && pilotPack && (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-5">
            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                60-Question Pilot Candidates (0 Auto-Approved)
              </h4>
              <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                {pilotPack.excludedSupersessionItemsCount} Superseded Excluded
              </span>
            </div>
            <div className="max-h-[520px] space-y-1.5 overflow-y-auto pr-1">
              {pilotPack.items.map((item) => (
                <button
                  key={item.questionId}
                  type="button"
                  onClick={() => setSelectedPilotItem(item)}
                  className={`w-full rounded-lg border p-2 text-left text-xs transition ${
                    selectedPilotItem?.questionId === item.questionId
                      ? 'border-sky-500 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/40'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      #{item.pilotIndex} · {item.modality.toUpperCase()}
                    </span>
                    <span className="text-[10px] text-amber-700 dark:text-amber-300">
                      {item.workflowStatus}
                    </span>
                  </div>
                  <div className="mt-0.5 line-clamp-1 font-medium text-slate-700 dark:text-slate-300">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500">
                    {item.questionId} · Licence: {item.licensingStatus}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-[#0D1B30] lg:col-span-7">
            {selectedPilotItem ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
                  <div>
                    <div className="font-mono text-[11px] text-slate-500">
                      {selectedPilotItem.questionId} · {selectedPilotItem.modalityLabel}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {selectedPilotItem.title}
                    </h4>
                  </div>
                  <span className="rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                    Manual Specialist Sign-Off Required
                  </span>
                </div>

                <div>
                  <div className="font-semibold text-slate-700 dark:text-slate-300">Clinical Question</div>
                  <p className="mt-1 whitespace-pre-wrap rounded-lg bg-slate-50 p-2.5 text-slate-800 dark:bg-slate-900 dark:text-slate-200">
                    {selectedPilotItem.clinicalVignette}
                  </p>
                </div>

                <div>
                  <div className="font-semibold text-slate-700 dark:text-slate-300">
                    Options & Correct Answer (Option {String.fromCharCode(65 + selectedPilotItem.correctIndex)})
                  </div>
                  <ul className="mt-1 space-y-1">
                    {selectedPilotItem.options.map((opt, idx) => (
                      <li
                        key={idx}
                        className={`rounded border px-2.5 py-1.5 ${
                          idx === selectedPilotItem.correctIndex
                            ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}. {opt}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-semibold text-slate-700 dark:text-slate-300">
                    Correct Answer Rationale & Distractor Explanations
                  </div>
                  <p className="mt-1 text-slate-700 dark:text-slate-300">
                    {selectedPilotItem.correctAnswerExplanation}
                  </p>
                  {Object.keys(selectedPilotItem.distractorExplanations).length > 0 && (
                    <div className="mt-1.5 space-y-1 rounded-lg bg-slate-50 p-2 text-[11px] dark:bg-slate-900">
                      {Object.entries(selectedPilotItem.distractorExplanations).map(([k, v]) => (
                        <div key={k}>
                          <strong>Option {k}:</strong> {v}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 p-2.5 dark:border-slate-800">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      Verified Evidence Sources & Years
                    </div>
                    <ul className="mt-1 list-disc pl-4 text-[11px] text-slate-600 dark:text-slate-300">
                      {selectedPilotItem.verifiedEvidenceSources.map((src, i) => (
                        <li key={i}>{src}</li>
                      ))}
                    </ul>
                    {selectedPilotItem.guidelineYears.length > 0 && (
                      <div className="mt-1 text-[10px] text-slate-500">
                        Years: {selectedPilotItem.guidelineYears.join(', ')}
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg border border-slate-200 p-2.5 dark:border-slate-800">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">
                      Media & Actual Licence Obligations
                    </div>
                    {selectedPilotItem.mediaDependencies.length === 0 ? (
                      <p className="mt-1 text-[11px] text-slate-500">No external media dependency.</p>
                    ) : (
                      <div className="mt-1 space-y-1.5 text-[11px]">
                        {selectedPilotItem.mediaDependencies.map((m) => (
                          <div key={m.assetId} className="rounded bg-slate-50 p-1.5 dark:bg-slate-900">
                            <div className="font-semibold">
                              {m.assetId} ({m.licence})
                            </div>
                            <div>Timing: {m.attributionDisplayTiming}</div>
                            <div>
                              Spoiler Risk: {m.attributionRevealsDiagnosis ? 'YES — Teaching Only / Redesign' : 'None (Post-Submit Safe)'}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900 dark:bg-amber-950/30">
                  <div className="font-semibold text-amber-950 dark:text-amber-200">
                    Outstanding Blockers ({selectedPilotItem.outstandingBlockers.length})
                  </div>
                  <ul className="mt-1 list-disc pl-4 text-[11px] text-amber-900 dark:text-amber-300">
                    {selectedPilotItem.outstandingBlockers.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-slate-500">Select a pilot question on the left to inspect.</p>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: MIGRATION & CURRICULUM TARGET SELECTION */}
      {tab === 'migration_curriculum' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-[#0D1B30]">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              General Cardiology Curriculum Target Confirmation
            </h4>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              Current Status:{' '}
              <strong>
                {overview.curriculumSelection.authoritativeTargetLocked
                  ? `Confirmed (${overview.curriculumSelection.selectedOption})`
                  : 'Pending Administrator Confirmation'}
              </strong>
              . Specialist target remains <strong>900</strong>; Evidence target remains <strong>50</strong>.
            </p>
            <div className="mt-3 space-y-2">
              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-emerald-300 bg-emerald-50/60 p-2.5 dark:border-emerald-800 dark:bg-emerald-950/30">
                <input
                  type="radio"
                  name="curriculumTarget"
                  checked={curriculumChoice === 'option_a_2100'}
                  onChange={() => setCurriculumChoice('option_a_2100')}
                  className="mt-0.5"
                />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    Option A (RECOMMENDED): 2,100 General Cardiology Questions (Grand Total 3,050)
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">
                    {overview.curriculumSelection.optionA.rationale}
                  </div>
                </div>
              </label>

              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 p-2.5 dark:border-slate-700">
                <input
                  type="radio"
                  name="curriculumTarget"
                  checked={curriculumChoice === 'option_b_2000'}
                  onChange={() => setCurriculumChoice('option_b_2000')}
                  className="mt-0.5"
                />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    Option B: 2,000 General Cardiology Questions (Grand Total 2,950)
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">
                    {overview.curriculumSelection.optionB.rationale}
                  </div>
                </div>
              </label>
            </div>
            <button
              type="button"
              onClick={() => void handleConfirmCurriculumTarget()}
              className="mt-3 rounded-lg bg-[#0F2C59] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1a3e78]"
            >
              Confirm Authoritative Curriculum Target
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-[#0D1B30]">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Non-Destructive Spark Migration & Firebase Auth UID Plan
            </h4>
            <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">
              {overview.migrationPlan.migrationRequiredReason}
            </p>
            <div className="mt-2 rounded-lg bg-slate-50 p-2.5 text-[11px] dark:bg-slate-900">
              <strong>Auth UID Warning:</strong> {overview.migrationPlan.authUidMigrationPlan.strategy}
            </div>
            <div className="mt-2">
              <div className="font-semibold text-slate-800 dark:text-slate-200">Rollback Guarantee</div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-slate-600 dark:text-slate-300">
                {overview.migrationPlan.rollbackPlan.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: PHYSICAL DESKTOP & IPHONE MANUAL QA */}
      {tab === 'device_qa' && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="mb-3 flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-sky-700 dark:text-sky-400" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Physical Desktop & iPhone Safari Manual QA Workflow (Zero Fabricated Results)
            </h4>
          </div>
          <div className="space-y-2">
            {overview.manualQaRecords.map((qa) => (
              <div
                key={qa.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-2.5 dark:border-slate-800"
              >
                <div className="max-w-xl">
                  <div className="font-semibold text-slate-900 dark:text-white">{qa.area}</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300">{qa.instruction}</div>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <label className="flex items-center gap-1">
                    Desktop:
                    <select
                      value={qa.desktopStatus}
                      onChange={(e) =>
                        void handleRecordQaStatus(
                          qa.id,
                          'desktopStatus',
                          e.target.value as 'not_tested' | 'passed_by_admin' | 'failed_by_admin'
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-1.5 py-0.5 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="not_tested">Not Tested</option>
                      <option value="passed_by_admin">Passed (Admin)</option>
                      <option value="failed_by_admin">Failed (Admin)</option>
                    </select>
                  </label>
                  <label className="flex items-center gap-1">
                    iPhone:
                    <select
                      value={qa.iphoneStatus}
                      onChange={(e) =>
                        void handleRecordQaStatus(
                          qa.id,
                          'iphoneStatus',
                          e.target.value as 'not_tested' | 'passed_by_admin' | 'failed_by_admin'
                        )
                      }
                      className="rounded border border-slate-300 bg-white px-1.5 py-0.5 dark:border-slate-700 dark:bg-slate-900"
                    >
                      <option value="not_tested">Not Tested</option>
                      <option value="passed_by_admin">Passed (Admin)</option>
                      <option value="failed_by_admin">Failed (Admin)</option>
                    </select>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
