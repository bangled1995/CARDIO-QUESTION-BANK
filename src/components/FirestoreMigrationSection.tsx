import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FastForward,
  FileSearch,
  Lock,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { isVerifiedPrimaryAdminUser } from '../utils/firestoreClientBackup';
import {
  buildMigrationDryRunReport,
  executeControlledMigrationBatch,
  fetchExistingFirestoreQuestionSummariesPaginated,
  loadLatestMigrationRunFromFirestore,
  loadLocalMigrationManifestMirror,
  loadMigrationRunFromFirestore,
  MANUAL_FIRESTORE_RULES_DEPLOY_STEPS,
  MAX_MIGRATION_BATCH_SIZE,
  probeFirestorePhase2GRulesCompatibility,
  reconcileMigrationRun,
  saveLocalMigrationManifestMirror,
  type ExecuteMigrationBatchResult,
  type FirestoreRulesProbeResult,
  type MigrationDryRunReport,
  type MigrationRunManifest,
  type MigrationSourceScope,
  type SourceQuestionCandidate,
} from '../utils/questionMigrationPersistence';
import type { Question } from '../types/nephrology';

const AUTO_BATCH_COOLDOWN_MS = 3000;

type AutoRunnerState =
  | 'idle'
  | 'running'
  | 'cooling_down'
  | 'pausing'
  | 'paused'
  | 'completed'
  | 'error';

interface MigrationSourcesApiResponse {
  exportedAtIso: string;
  curatedFilePath: string;
  dynamicStoreFileExists: boolean;
  expansionStateFileExists: boolean;
  counts: {
    baselineTs: number;
    curatedJson: number;
    localDynamicJson: number;
    pathologyTs: number;
  };
  baselineQuestions: Question[];
  curatedQuestions: Question[];
  localDynamicQuestions: Question[];
  pathologyQuestions: Array<Record<string, unknown>>;
  error?: string;
}

function buildCandidatesForScope(
  srcJson: MigrationSourcesApiResponse,
  scope: MigrationSourceScope
): SourceQuestionCandidate[] {
  const candidates: SourceQuestionCandidate[] = [];
  if (scope === 'curated_and_baseline' || scope === 'all_eligible') {
    for (const q of srcJson.baselineQuestions || []) {
      candidates.push({ question: q, origin: 'baseline_ts' });
    }
    for (const q of srcJson.curatedQuestions || []) {
      candidates.push({ question: q, origin: 'curated_eseneph_json' });
    }
  }
  if (scope === 'local_dynamic_json' || scope === 'all_eligible') {
    for (const q of srcJson.localDynamicQuestions || []) {
      candidates.push({ question: q, origin: 'local_dynamic_json' });
    }
  }
  if (scope === 'all_eligible') {
    for (const pq of srcJson.pathologyQuestions || []) {
      candidates.push({ question: pq as unknown as Question, origin: 'pathology_ts' });
    }
  }
  return candidates;
}

function pickNewerManifest(
  localMirror: MigrationRunManifest | null,
  remote: MigrationRunManifest | null
): MigrationRunManifest | null {
  if (!localMirror) return remote;
  if (!remote) return localMirror;
  if (localMirror.id === remote.id) {
    if (remote.status === 'reconciled' && localMirror.status !== 'reconciled') return remote;
    if (remote.writtenIds.length !== localMirror.writtenIds.length) {
      return remote.writtenIds.length >= localMirror.writtenIds.length ? remote : localMirror;
    }
    return remote.updatedAtIso >= localMirror.updatedAtIso ? remote : localMirror;
  }
  if (remote.status !== 'reconciled' && localMirror.status === 'reconciled') return remote;
  return remote.updatedAtIso >= localMirror.updatedAtIso ? remote : localMirror;
}

export function FirestoreMigrationSection() {
  const { user, isBootstrappedAdmin, isAdmin } = useStudy();

  const [sourceScope, setSourceScope] = useState<MigrationSourceScope>('curated_and_baseline');
  const [batchSize, setBatchSize] = useState<number>(MAX_MIGRATION_BATCH_SIZE);
  const [probingRules, setProbingRules] = useState(false);
  const [rulesProbe, setRulesProbe] = useState<FirestoreRulesProbeResult | null>(null);

  const [runningDryRun, setRunningDryRun] = useState(false);
  const [hydratingCheckpoint, setHydratingCheckpoint] = useState(false);
  const [sourceMeta, setSourceMeta] = useState<MigrationSourcesApiResponse | null>(null);
  const [dryRunReport, setDryRunReport] = useState<MigrationDryRunReport | null>(null);
  const [confirmedByAdmin, setConfirmedByAdmin] = useState(false);

  const [manifest, setManifest] = useState<MigrationRunManifest | null>(() =>
    loadLocalMigrationManifestMirror()
  );
  const [executingBatch, setExecutingBatch] = useState(false);
  const [autoRunnerState, setAutoRunnerState] = useState<AutoRunnerState>('idle');
  const [cooldownSecondsLeft, setCooldownSecondsLeft] = useState(0);
  const [autoBatchesInSession, setAutoBatchesInSession] = useState(0);
  const [lastBatchOutcome, setLastBatchOutcome] = useState<ExecuteMigrationBatchResult | null>(null);
  const [reconciling, setReconciling] = useState(false);
  const [reconcileProgress, setReconcileProgress] = useState<{ checked: number; total: number } | null>(
    null
  );

  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Synchronous guards prevent concurrent loops, duplicate clicks, and unmounted updates
  const executionLockRef = useRef(false);
  const pauseRequestedRef = useRef(false);
  const unmountedRef = useRef(false);
  const didBootstrapHydrateRef = useRef(false);

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      pauseRequestedRef.current = true;
    };
  }, []);

  const fetchSourcesAndBuildDryRun = useCallback(
    async (params: {
      scope: MigrationSourceScope;
      targetManifestToResume?: MigrationRunManifest | null;
    }): Promise<{
      srcJson: MigrationSourcesApiResponse;
      report: MigrationDryRunReport;
      resumedDigestMatched: boolean;
    }> => {
      if (!user) {
        throw new Error('Verified administrator session required.');
      }
      const token = await user.getIdToken();
      const [srcRes, existingFs] = await Promise.all([
        fetch('/api/admin/qbank-migration/sources', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetchExistingFirestoreQuestionSummariesPaginated({ pageSize: 200, maxPages: 25 }),
      ]);

      const srcJson = (await srcRes.json()) as MigrationSourcesApiResponse;
      if (!srcRes.ok) {
        throw new Error(srcJson.error || 'Failed to read local question sources.');
      }

      const candidates = buildCandidatesForScope(srcJson, params.scope);
      const directReport = buildMigrationDryRunReport({
        sourceScope: params.scope,
        candidates,
        existingFirestoreById: existingFs,
        migratorUid: user.uid,
      });

      const resumeTarget = params.targetManifestToResume;
      if (
        resumeTarget &&
        resumeTarget.status !== 'reconciled' &&
        resumeTarget.sourceScope === params.scope &&
        directReport.dryRunDigest !== resumeTarget.dryRunDigest &&
        resumeTarget.writtenIds.length > 0
      ) {
        // Reconstruct the pre-run baseline by excluding ONLY IDs written by this exact run
        // so the original dryRunDigest and existing conflict count remain preserved across refreshes.
        const writtenSet = new Set(resumeTarget.writtenIds);
        const baselineExistingFs: typeof existingFs = {};
        for (const [id, summary] of Object.entries(existingFs)) {
          if (!writtenSet.has(id)) {
            baselineExistingFs[id] = summary;
          }
        }
        const resumedReport = buildMigrationDryRunReport({
          sourceScope: params.scope,
          candidates,
          existingFirestoreById: baselineExistingFs,
          migratorUid: user.uid,
        });
        if (resumedReport.dryRunDigest === resumeTarget.dryRunDigest) {
          return { srcJson, report: resumedReport, resumedDigestMatched: true };
        }
      }

      return {
        srcJson,
        report: directReport,
        resumedDigestMatched: Boolean(
          resumeTarget && directReport.dryRunDigest === resumeTarget.dryRunDigest
        ),
      };
    },
    [user]
  );

  // On initial mount (e.g. after browser refresh), sync the latest Firestore migration run
  // and safely rehydrate read-only Dry Run metadata without starting any live transfer.
  useEffect(() => {
    if (
      didBootstrapHydrateRef.current ||
      !user ||
      !isBootstrappedAdmin ||
      !isVerifiedPrimaryAdminUser(user) ||
      !isAdmin
    ) {
      return;
    }
    didBootstrapHydrateRef.current = true;

    let cancelled = false;
    const hydrate = async () => {
      setHydratingCheckpoint(true);
      try {
        const localMirror = loadLocalMigrationManifestMirror();
        let remoteLatest: MigrationRunManifest | null = null;
        try {
          if (localMirror?.id) {
            remoteLatest = await loadMigrationRunFromFirestore(localMirror.id);
          }
          if (!remoteLatest) {
            remoteLatest = await loadLatestMigrationRunFromFirestore();
          }
        } catch {
          // Fallback cleanly to local mirror if rules/offline restrict query
        }

        if (cancelled || unmountedRef.current) return;
        const chosen = pickNewerManifest(localMirror, remoteLatest);
        if (!chosen) return;

        saveLocalMigrationManifestMirror(chosen);
        setManifest(chosen);

        if (chosen.status !== 'reconciled') {
          const safeScope = chosen.sourceScope || 'curated_and_baseline';
          const safeBatch = Math.min(
            MAX_MIGRATION_BATCH_SIZE,
            Math.max(1, chosen.batchSize || MAX_MIGRATION_BATCH_SIZE)
          );
          setSourceScope(safeScope);
          setBatchSize(safeBatch);

          const { srcJson, report, resumedDigestMatched } = await fetchSourcesAndBuildDryRun({
            scope: safeScope,
            targetManifestToResume: chosen,
          });
          if (cancelled || unmountedRef.current) return;
          setSourceMeta(srcJson);
          setDryRunReport(report);

          const doneSet = new Set([...chosen.writtenIds, ...chosen.skippedConflictIds]);
          const left = report.eligibleWrites.filter((w) => !doneSet.has(w.id)).length;
          if (resumedDigestMatched) {
            setStatusMsg(
              `Restored active migration checkpoint "${chosen.id}" (Batch #${chosen.lastBatchIndex} complete: ${chosen.writtenIds.length} transferred, ${left} remaining, digest ${chosen.dryRunDigest}). Confirm below before resuming.`
            );
          }
        }
      } catch (err) {
        if (!cancelled && !unmountedRef.current) {
          setErrorMsg(
            err instanceof Error ? err.message : 'Unable to restore active migration checkpoint.'
          );
        }
      } finally {
        if (!cancelled && !unmountedRef.current) {
          setHydratingCheckpoint(false);
        }
      }
    };

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, [fetchSourcesAndBuildDryRun, isAdmin, isBootstrappedAdmin, user]);

  if (!isBootstrappedAdmin || !isVerifiedPrimaryAdminUser(user) || !isAdmin) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-xs text-amber-950 flex items-start gap-3">
        <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">Primary Bootstrapped Administrator Session Required</p>
          <p className="text-amber-900">
            Controlled Firestore migration, dry-run diffing, and reconciliation are strictly
            restricted to the verified primary administrator account. Ordinary learners and
            unauthenticated users cannot run transfers.
          </p>
        </div>
      </div>
    );
  }

  const isAutoRunning =
    autoRunnerState === 'running' ||
    autoRunnerState === 'cooling_down' ||
    autoRunnerState === 'pausing';
  const isBusyTransferOrReconcile = executingBatch || isAutoRunning || reconciling;

  const activeManifestForRun =
    manifest && dryRunReport && manifest.dryRunDigest === dryRunReport.dryRunDigest
      ? manifest
      : null;

  const alreadyDoneIds = new Set<string>([
    ...(activeManifestForRun?.writtenIds || []),
    ...(activeManifestForRun?.skippedConflictIds || []),
  ]);
  const pendingRemainingCount = dryRunReport
    ? dryRunReport.eligibleWrites.filter((w) => !alreadyDoneIds.has(w.id)).length
    : 0;

  const safeBatchSize = Math.min(MAX_MIGRATION_BATCH_SIZE, Math.max(1, Math.floor(batchSize)));
  const totalExpectedWrites =
    activeManifestForRun?.expectedWritesCount ??
    dryRunReport?.expectedFirestoreWrites ??
    manifest?.expectedWritesCount ??
    0;
  const totalTransferredCount =
    activeManifestForRun?.writtenIds.length ?? manifest?.writtenIds.length ?? 0;
  const displayRemainingCount = dryRunReport
    ? pendingRemainingCount
    : Math.max(0, totalExpectedWrites - totalTransferredCount);
  const progressPercentage =
    totalExpectedWrites > 0
      ? Math.min(100, (totalTransferredCount / totalExpectedWrites) * 100)
      : displayRemainingCount === 0 && totalTransferredCount > 0
        ? 100
        : 0;
  const latestBatchIndex =
    activeManifestForRun?.lastBatchIndex ?? manifest?.lastBatchIndex ?? 0;
  const activeBatchNumber =
    executingBatch || autoRunnerState === 'running' || autoRunnerState === 'pausing'
      ? latestBatchIndex + 1
      : latestBatchIndex;
  const estimatedRemainingBatches =
    displayRemainingCount > 0 ? Math.ceil(displayRemainingCount / safeBatchSize) : 0;

  const handleCheckRulesCompatibility = async (): Promise<FirestoreRulesProbeResult | null> => {
    setProbingRules(true);
    setErrorMsg(null);
    try {
      const probe = await probeFirestorePhase2GRulesCompatibility();
      setRulesProbe(probe);
      if (probe.permissionDeniedCollection) {
        setErrorMsg(
          `Firestore rules have not yet been deployed for: ${probe.permissionDeniedCollection}. Deploy /firestore.rules manually before starting live transfer.`
        );
      } else {
        setStatusMsg(
          'Firestore rule compatibility check passed for qbankMigrationRuns and qbankExpansionCheckpoints.'
        );
      }
      return probe;
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to probe Firestore rules.');
      return null;
    } finally {
      setProbingRules(false);
    }
  };

  const handleRunDryRun = async () => {
    if (!user || executionLockRef.current || isBusyTransferOrReconcile) return;
    executionLockRef.current = true;
    setRunningDryRun(true);
    setErrorMsg(null);
    setStatusMsg(null);
    setConfirmedByAdmin(false);
    setLastBatchOutcome(null);

    try {
      let targetManifest = manifest;
      if (manifest && manifest.status !== 'reconciled') {
        try {
          const remote = await loadMigrationRunFromFirestore(manifest.id);
          targetManifest = pickNewerManifest(manifest, remote);
        } catch {
          targetManifest = manifest;
        }
      } else if (!manifest) {
        try {
          targetManifest = await loadLatestMigrationRunFromFirestore();
        } catch {
          targetManifest = null;
        }
      }

      if (targetManifest) {
        saveLocalMigrationManifestMirror(targetManifest);
        setManifest(targetManifest);
      }

      const { srcJson, report, resumedDigestMatched } = await fetchSourcesAndBuildDryRun({
        scope: sourceScope,
        targetManifestToResume: targetManifest,
      });

      setSourceMeta(srcJson);
      setDryRunReport(report);

      if (resumedDigestMatched && targetManifest) {
        const done = new Set([
          ...targetManifest.writtenIds,
          ...targetManifest.skippedConflictIds,
        ]);
        const left = report.eligibleWrites.filter((w) => !done.has(w.id)).length;
        setStatusMsg(
          `Dry Run matched active checkpoint "${targetManifest.id}" (Digest: ${report.dryRunDigest}). Transferred: ${targetManifest.writtenIds.length} / ${report.expectedFirestoreWrites}; Remaining: ${left}; Existing conflicts preserved: ${report.conflictSkippedCount}.`
        );
      } else {
        setStatusMsg(
          `Dry Run complete (0 Firestore writes executed). Digest: ${report.dryRunDigest}. Eligible for create-if-absent transfer: ${report.expectedFirestoreWrites}; Existing Firestore conflicts preserved: ${report.conflictSkippedCount}.`
        );
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Dry Run failed.');
    } finally {
      executionLockRef.current = false;
      setRunningDryRun(false);
    }
  };

  const handleExecuteNextBatch = async () => {
    if (!user || !dryRunReport || executionLockRef.current || isBusyTransferOrReconcile) return;
    if (!confirmedByAdmin) {
      setErrorMsg('Confirm the Dry Run digest and review the counts before running a live batch.');
      return;
    }

    executionLockRef.current = true;
    setExecutingBatch(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const probe = await probeFirestorePhase2GRulesCompatibility();
      setRulesProbe(probe);
      if (probe.permissionDeniedCollection) {
        setErrorMsg(
          `Blocked before live write: Firestore rules are not deployed for ${probe.permissionDeniedCollection}. Deploy firestore.rules manually first.`
        );
        return;
      }

      const outcome = await executeControlledMigrationBatch({
        dryRunReport,
        existingManifest: activeManifestForRun,
        batchSize: safeBatchSize,
        confirmedByAdmin: true,
        dryRunDigestConfirmation: dryRunReport.dryRunDigest,
        reviewer: {
          uid: user.uid,
          email: user.email || '',
          emailVerified: Boolean(user.emailVerified),
          isAdminAuthorized: isAdmin,
        },
        stopOnUnexpectedConflict: true,
        onProgress: (updatedManifest) => {
          if (!unmountedRef.current) {
            setManifest(updatedManifest);
          }
        },
      });

      if (!unmountedRef.current) {
        setManifest(outcome.manifest);
        setLastBatchOutcome(outcome);
      }

      if (outcome.stoppedOnError) {
        setAutoRunnerState('error');
        setErrorMsg(
          `Batch paused cleanly after ${outcome.batchWrittenIds.length} write(s): ${outcome.stoppedOnError}`
        );
      } else {
        if (outcome.remainingCount === 0) {
          setAutoRunnerState('completed');
        }
        setStatusMsg(
          `Batch #${outcome.manifest.lastBatchIndex} committed (${outcome.batchWrittenIds.length} created, ${outcome.batchConflictIds.length} existing Firestore conflict(s) preserved). ${outcome.remainingCount} eligible question(s) remaining.`
        );
      }
    } catch (err) {
      setAutoRunnerState('error');
      setErrorMsg(err instanceof Error ? err.message : 'Migration batch failed.');
    } finally {
      executionLockRef.current = false;
      if (!unmountedRef.current) {
        setExecutingBatch(false);
      }
    }
  };

  const sleepWithPauseCheck = async (totalMs: number): Promise<boolean> => {
    const start = Date.now();
    while (!pauseRequestedRef.current && !unmountedRef.current) {
      const elapsed = Date.now() - start;
      const remainingMs = totalMs - elapsed;
      if (remainingMs <= 0) {
        if (!unmountedRef.current) setCooldownSecondsLeft(0);
        return true;
      }
      if (!unmountedRef.current) {
        setCooldownSecondsLeft(Math.ceil(remainingMs / 1000));
      }
      await new Promise((resolve) => setTimeout(resolve, Math.min(200, remainingMs)));
    }
    if (!unmountedRef.current) setCooldownSecondsLeft(0);
    return false;
  };

  const handlePauseAutoResume = () => {
    if (!isAutoRunning) return;
    pauseRequestedRef.current = true;
    setAutoRunnerState('pausing');
    setStatusMsg('Pause requested — halting cleanly after current operation & checkpoint...');
  };

  const handleAutoResumeRemainingBatches = async () => {
    if (!user || !dryRunReport || executionLockRef.current || isBusyTransferOrReconcile) return;
    if (!confirmedByAdmin) {
      setErrorMsg(
        'Confirm the Dry Run digest and review the counts before starting Auto-Resume.'
      );
      return;
    }
    if (pendingRemainingCount === 0) {
      setStatusMsg('All eligible batches are already transferred. Run Final Server Reconciliation.');
      setAutoRunnerState('completed');
      return;
    }

    executionLockRef.current = true;
    pauseRequestedRef.current = false;
    setExecutingBatch(true);
    setAutoRunnerState('running');
    setCooldownSecondsLeft(0);
    setAutoBatchesInSession(0);
    setErrorMsg(null);
    setStatusMsg('Verifying Firestore rules before resuming sequential batch transfer...');

    try {
      const probe = await probeFirestorePhase2GRulesCompatibility();
      if (unmountedRef.current) return;
      setRulesProbe(probe);
      if (probe.permissionDeniedCollection) {
        setAutoRunnerState('error');
        setErrorMsg(
          `Blocked before live write: Firestore rules are not deployed for ${probe.permissionDeniedCollection}. Deploy firestore.rules manually first.`
        );
        return;
      }

      // Sync freshest manifest from Firestore if one exists for this run before entering loop
      let currentManifest: MigrationRunManifest | null = activeManifestForRun;
      if (currentManifest?.id) {
        try {
          const remote = await loadMigrationRunFromFirestore(currentManifest.id);
          if (remote && remote.dryRunDigest === dryRunReport.dryRunDigest) {
            currentManifest = pickNewerManifest(currentManifest, remote);
            if (currentManifest) {
              saveLocalMigrationManifestMirror(currentManifest);
              if (!unmountedRef.current) setManifest(currentManifest);
            }
          }
        } catch {
          // Proceed safely with currentManifest if read-back skipped; batch transaction still checks exists()
        }
      }

      const reviewer = {
        uid: user.uid,
        email: user.email || '',
        emailVerified: Boolean(user.emailVerified),
        isAdminAuthorized: isAdmin,
      };

      let batchesCompletedNow = 0;

      while (!pauseRequestedRef.current && !unmountedRef.current) {
        const doneIds = new Set<string>([
          ...(currentManifest?.writtenIds || []),
          ...(currentManifest?.skippedConflictIds || []),
        ]);
        const remainingBeforeBatch = dryRunReport.eligibleWrites.filter(
          (w) => !doneIds.has(w.id)
        ).length;

        if (remainingBeforeBatch === 0) {
          if (!unmountedRef.current) {
            setAutoRunnerState('completed');
            setStatusMsg(
              'All eligible batches completed and verified from Firestore server. Run 3. Final Server Reconciliation.'
            );
          }
          break;
        }

        if (!unmountedRef.current) {
          setAutoRunnerState('running');
          setStatusMsg(
            `Transferring Batch #${(currentManifest?.lastBatchIndex ?? 0) + 1} (up to ${Math.min(
              safeBatchSize,
              remainingBeforeBatch
            )} question(s), ${remainingBeforeBatch} remaining)...`
          );
        }

        const outcome = await executeControlledMigrationBatch({
          dryRunReport,
          existingManifest: currentManifest,
          batchSize: safeBatchSize,
          confirmedByAdmin: true,
          dryRunDigestConfirmation: dryRunReport.dryRunDigest,
          reviewer,
          stopOnUnexpectedConflict: true,
          shouldPause: () => pauseRequestedRef.current || unmountedRef.current,
          onProgress: (updatedManifest) => {
            if (!unmountedRef.current) {
              setManifest(updatedManifest);
            }
          },
        });

        currentManifest = outcome.manifest;
        if (!unmountedRef.current) {
          setManifest(outcome.manifest);
          setLastBatchOutcome(outcome);
        }

        if (outcome.stoppedOnError) {
          if (!unmountedRef.current) {
            setAutoRunnerState('error');
            setErrorMsg(
              `Auto-transfer stopped automatically after ${outcome.batchWrittenIds.length} write(s) in Batch #${outcome.manifest.lastBatchIndex}: ${outcome.stoppedOnError}`
            );
          }
          break;
        }

        batchesCompletedNow += 1;
        if (!unmountedRef.current) {
          setAutoBatchesInSession(batchesCompletedNow);
        }

        if (outcome.pausedByUser || pauseRequestedRef.current || unmountedRef.current) {
          if (!unmountedRef.current) {
            setAutoRunnerState('paused');
            setStatusMsg(
              `Auto-transfer paused cleanly after Batch #${outcome.manifest.lastBatchIndex} (${outcome.manifest.writtenIds.length} transferred, ${outcome.remainingCount} remaining). Checkpoint saved.`
            );
          }
          break;
        }

        if (!outcome.hasRemainingBatches || outcome.remainingCount === 0) {
          if (!unmountedRef.current) {
            setAutoRunnerState('completed');
            setStatusMsg(
              `All ${outcome.manifest.writtenIds.length} eligible questions transferred and server-verified across ${outcome.manifest.lastBatchIndex} batch(es). Ready for 3. Run Final Server Reconciliation.`
            );
          }
          break;
        }

        if (!unmountedRef.current) {
          setAutoRunnerState('cooling_down');
          setStatusMsg(
            `Batch #${outcome.manifest.lastBatchIndex} verified & checkpointed (${outcome.manifest.writtenIds.length} transferred, ${outcome.remainingCount} remaining). Waiting 3s before next batch...`
          );
        }

        const completedCooldown = await sleepWithPauseCheck(AUTO_BATCH_COOLDOWN_MS);
        if (!completedCooldown) {
          if (!unmountedRef.current) {
            setAutoRunnerState('paused');
            setStatusMsg(
              `Auto-transfer paused cleanly during cooldown after Batch #${outcome.manifest.lastBatchIndex} (${outcome.manifest.writtenIds.length} transferred, ${outcome.remainingCount} remaining).`
            );
          }
          break;
        }
      }
    } catch (err) {
      if (!unmountedRef.current) {
        setAutoRunnerState('error');
        setErrorMsg(
          `Auto-transfer stopped cleanly on error: ${
            err instanceof Error ? err.message : 'Unexpected migration error.'
          }`
        );
      }
    } finally {
      executionLockRef.current = false;
      pauseRequestedRef.current = false;
      if (!unmountedRef.current) {
        setCooldownSecondsLeft(0);
        setExecutingBatch(false);
      }
    }
  };

  const handleResumeFromFirestoreCheckpoint = async () => {
    if (executionLockRef.current || isBusyTransferOrReconcile) return;
    executionLockRef.current = true;
    setHydratingCheckpoint(true);
    setErrorMsg(null);
    try {
      const remote = manifest?.id
        ? await loadMigrationRunFromFirestore(manifest.id)
        : await loadLatestMigrationRunFromFirestore();
      const target = pickNewerManifest(manifest, remote);
      if (!target) {
        setErrorMsg('No active migration run manifest found to resume.');
        return;
      }

      saveLocalMigrationManifestMirror(target);
      setManifest(target);
      setSourceScope(target.sourceScope);
      setBatchSize(Math.min(MAX_MIGRATION_BATCH_SIZE, Math.max(1, target.batchSize || 20)));

      const { srcJson, report, resumedDigestMatched } = await fetchSourcesAndBuildDryRun({
        scope: target.sourceScope,
        targetManifestToResume: target,
      });
      setSourceMeta(srcJson);
      setDryRunReport(report);

      const done = new Set([...target.writtenIds, ...target.skippedConflictIds]);
      const left = report.eligibleWrites.filter((w) => !done.has(w.id)).length;
      setStatusMsg(
        resumedDigestMatched
          ? `Loaded checkpoint "${target.id}" (${target.writtenIds.length} written, ${left} remaining, ${target.skippedConflictIds.length} existing conflicts preserved). Confirm Dry Run digest to resume.`
          : `Loaded checkpoint "${target.id}" (${target.writtenIds.length} written). Review Dry Run summary before resuming.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load remote migration run.');
    } finally {
      executionLockRef.current = false;
      setHydratingCheckpoint(false);
    }
  };

  const handleReconcile = async () => {
    if (!user || !manifest || !dryRunReport || executionLockRef.current || isBusyTransferOrReconcile) {
      return;
    }
    executionLockRef.current = true;
    setReconciling(true);
    setReconcileProgress({ checked: 0, total: manifest.writtenIds.length });
    setErrorMsg(null);
    try {
      const updated = await reconcileMigrationRun({
        manifest,
        dryRunReport,
        reviewer: {
          uid: user.uid,
          email: user.email || '',
          emailVerified: Boolean(user.emailVerified),
          isAdminAuthorized: isAdmin,
        },
        onProgress: (checked, total) => {
          if (!unmountedRef.current) {
            setReconcileProgress({ checked, total });
          }
        },
      });
      if (!unmountedRef.current) {
        setManifest(updated);
        if (updated.reconciledSummary?.passed) {
          setStatusMsg(
            `Reconciliation PASSED: ${updated.reconciledSummary.verifiedPresentOnServerCount}/${updated.reconciledSummary.totalWrittenInRun} transferred records verified on Firestore server, ${updated.reconciledSummary.totalConflictsSkipped} existing Firestore records preserved.`
          );
        } else {
          setErrorMsg(
            `Reconciliation flagged ${updated.reconciledSummary?.missingAfterTransferIds.length || 0} missing document(s).`
          );
        }
      }
    } catch (err) {
      if (!unmountedRef.current) {
        setErrorMsg(err instanceof Error ? err.message : 'Reconciliation failed.');
      }
    } finally {
      executionLockRef.current = false;
      if (!unmountedRef.current) {
        setReconcileProgress(null);
        setReconciling(false);
      }
    }
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#0B1F3A]" />
              <h2 className="text-base font-semibold text-[#0B1F3A]">
                Controlled Firestore Transfer &amp; Reconciliation (Phase 2G)
              </h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                <Lock className="w-3 h-3 text-teal-700" />
                Create-If-Absent Only · Max {MAX_MIGRATION_BATCH_SIZE}/Batch
              </span>
            </div>
            <p className="text-slate-600">
              Non-destructively transfers eligible curated, baseline, and local dynamic questions
              into Cloud Firestore <code>/questions</code> in sequential resumable batches. Existing
              Firestore documents, edits, and approvals are never overwritten.
            </p>
          </div>

          <button
            type="button"
            disabled={probingRules || isBusyTransferOrReconcile}
            onClick={handleCheckRulesCompatibility}
            className="inline-flex items-center gap-1.5 px-3 py-2 font-semibold text-[#0B1F3A] bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 disabled:opacity-50 whitespace-nowrap"
          >
            {probingRules ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
            )}
            Check Firestore Rule Compatibility
          </button>
        </div>

        {/* Undeployed Firestore Rules Banner */}
        {rulesProbe?.permissionDeniedCollection && (
          <div className="bg-rose-50 border border-rose-200 rounded-lg p-4 space-y-2 text-rose-950">
            <div className="flex items-center gap-2 font-semibold text-rose-900">
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-700" />
              <span>
                Manual Firestore Rules Deployment Required ({rulesProbe.permissionDeniedCollection})
              </span>
            </div>
            <p className="text-[11px]">
              Live batch transfer and durable migration checkpoints require the updated{' '}
              <code>/firestore.rules</code> to be published to Firebase. Live migration is blocked
              until deployment succeeds.
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-[11px] font-mono text-rose-900">
              {MANUAL_FIRESTORE_RULES_DEPLOY_STEPS.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        )}

        {statusMsg && (
          <div className="p-3 bg-teal-50 border border-teal-200 rounded-lg text-teal-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-teal-700" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-700" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Controls: Source Scope + Batch Size + Dry Run */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end bg-slate-50 border border-slate-200 rounded-lg p-4">
          <label className="space-y-1">
            <span className="font-semibold text-slate-700">Source Scope</span>
            <select
              value={sourceScope}
              disabled={isBusyTransferOrReconcile}
              onChange={(e) => {
                setSourceScope(e.target.value as MigrationSourceScope);
                setDryRunReport(null);
                setConfirmedByAdmin(false);
              }}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg disabled:opacity-60"
            >
              <option value="curated_and_baseline">
                Curated JSON + Baseline TS (ESENeph Bank)
              </option>
              <option value="local_dynamic_json">Local Dynamic JSON Store Only</option>
              <option value="all_eligible">
                All Local Sources (Audits &amp; Excludes Pathology)
              </option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-semibold text-slate-700">
              Batch Size (Max {MAX_MIGRATION_BATCH_SIZE})
            </span>
            <select
              value={safeBatchSize}
              disabled={isBusyTransferOrReconcile}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg disabled:opacity-60"
            >
              <option value={5}>5 questions / batch (ultra-conservative)</option>
              <option value={10}>10 questions / batch</option>
              <option value={20}>20 questions / batch (maximum allowed)</option>
            </select>
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={runningDryRun || hydratingCheckpoint || isBusyTransferOrReconcile}
              onClick={handleRunDryRun}
              className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-50"
            >
              {runningDryRun || hydratingCheckpoint ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <FileSearch className="w-3.5 h-3.5" />
              )}
              {hydratingCheckpoint
                ? 'Syncing Checkpoint...'
                : runningDryRun
                  ? 'Scanning Sources & Firestore...'
                  : '1. Run Migration Dry Run'}
            </button>

            {manifest && manifest.status !== 'reconciled' && (
              <button
                type="button"
                disabled={hydratingCheckpoint || isBusyTransferOrReconcile}
                onClick={handleResumeFromFirestoreCheckpoint}
                className="inline-flex items-center gap-1.5 px-3 py-2 font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Load Checkpoint
              </button>
            )}
          </div>
        </div>

        {/* Source File Inventory Snapshot */}
        {sourceMeta && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Baseline TS (`questions.ts`)</p>
              <p className="text-lg font-bold text-[#0B1F3A] tabular-nums">
                {sourceMeta.counts.baselineTs}
              </p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Curated JSON Bank</p>
              <p className="text-lg font-bold text-[#0B1F3A] tabular-nums">
                {sourceMeta.counts.curatedJson}
              </p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Local Dynamic JSON</p>
              <p className="text-lg font-bold text-[#0B1F3A] tabular-nums">
                {sourceMeta.counts.localDynamicJson}
              </p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-[11px] text-slate-500">Separate Renal Pathology TS</p>
              <p className="text-lg font-bold text-amber-800 tabular-nums">
                {sourceMeta.counts.pathologyTs}
              </p>
            </div>
          </div>
        )}

        {/* Live Transfer Progress Panel */}
        {(dryRunReport || manifest) && (
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#0B1F3A]">Live Batch Transfer Progress</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[11px] text-slate-700">
                  Batch #{activeBatchNumber}
                  {estimatedRemainingBatches > 0 ? ` (~${estimatedRemainingBatches} batch(es) left)` : ''}
                </span>
                {autoRunnerState === 'cooling_down' && (
                  <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-900 font-semibold text-[11px]">
                    Cooldown: {cooldownSecondsLeft}s
                  </span>
                )}
                {autoRunnerState === 'pausing' && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold text-[11px]">
                    Pausing cleanly...
                  </span>
                )}
                {autoRunnerState === 'paused' && (
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-semibold text-[11px]">
                    Paused
                  </span>
                )}
              </div>
              <span className="font-mono font-bold text-[#0B1F3A] tabular-nums">
                {progressPercentage.toFixed(1)}%
              </span>
            </div>

            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  autoRunnerState === 'error'
                    ? 'bg-red-600'
                    : autoRunnerState === 'paused'
                      ? 'bg-amber-500'
                      : 'bg-teal-600'
                }`}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
              <div className="p-2 bg-white border border-slate-200 rounded-lg">
                <p className="text-slate-500">Transferred</p>
                <p className="text-sm font-bold text-teal-800 tabular-nums">
                  {totalTransferredCount} / {totalExpectedWrites}
                </p>
              </div>
              <div className="p-2 bg-white border border-slate-200 rounded-lg">
                <p className="text-slate-500">Remaining</p>
                <p className="text-sm font-bold text-[#0B1F3A] tabular-nums">
                  {displayRemainingCount}
                </p>
              </div>
              <div className="p-2 bg-white border border-slate-200 rounded-lg">
                <p className="text-slate-500">Existing Preserved</p>
                <p className="text-sm font-bold text-sky-900 tabular-nums">
                  {activeManifestForRun?.skippedConflictIds.length ??
                    dryRunReport?.conflictSkippedCount ??
                    manifest?.skippedConflictIds.length ??
                    0}
                </p>
              </div>
              <div className="p-2 bg-white border border-slate-200 rounded-lg">
                <p className="text-slate-500">Current Batch #</p>
                <p className="text-sm font-bold text-[#0B1F3A] tabular-nums">
                  #{activeBatchNumber}
                  {autoBatchesInSession > 0 ? ` (+${autoBatchesInSession} this session)` : ''}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Dry Run Audit & Confirmation Panel */}
        {dryRunReport && (
          <div className="border border-slate-200 rounded-xl p-4 space-y-4 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-[#0B1F3A]">
                  Dry Run Report ({dryRunReport.dryRunDigest})
                </h3>
                <p className="text-[11px] text-slate-500">
                  Generated {dryRunReport.generatedAtIso.slice(0, 19).replace('T', ' ')} UTC ·
                  Zero Firestore writes performed
                </p>
              </div>
              <span className="px-2.5 py-1 rounded bg-teal-50 text-teal-800 border border-teal-200 font-mono text-[11px]">
                {pendingRemainingCount} pending transfer
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-[10px] text-slate-500">Selected Candidates</p>
                <p className="text-base font-bold text-[#0B1F3A] tabular-nums">
                  {dryRunReport.selectedCount}
                </p>
              </div>
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-[10px] text-emerald-800">Expected Firestore Writes</p>
                <p className="text-base font-bold text-emerald-900 tabular-nums">
                  {dryRunReport.expectedFirestoreWrites}
                </p>
              </div>
              <div className="p-2.5 bg-sky-50 border border-sky-200 rounded-lg">
                <p className="text-[10px] text-sky-800">Existing Conflicts Preserved</p>
                <p className="text-base font-bold text-sky-900 tabular-nums">
                  {dryRunReport.conflictSkippedCount}
                </p>
              </div>
              <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-[10px] text-amber-800">Incompatible Excluded</p>
                <p className="text-base font-bold text-amber-900 tabular-nums">
                  {dryRunReport.excludedIncompatibleCount}
                </p>
              </div>
              <div className="p-2.5 bg-orange-50 border border-orange-200 rounded-lg">
                <p className="text-[10px] text-orange-800">Normalized Unpublished</p>
                <p className="text-base font-bold text-orange-900 tabular-nums">
                  {dryRunReport.pendingNormalizedUnpublishedCount}
                </p>
              </div>
            </div>

            {dryRunReport.excludedIncompatible.length > 0 && (
              <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-lg space-y-1">
                <p className="font-semibold text-amber-900">
                  Excluded Schema-Incompatible Records ({dryRunReport.excludedIncompatible.length})
                </p>
                <p className="text-[11px] text-amber-900">
                  Example:{' '}
                  <code>{dryRunReport.excludedIncompatible[0].questionId}</code> —{' '}
                  {dryRunReport.excludedIncompatible[0].reason}
                </p>
              </div>
            )}

            {dryRunReport.conflicts.length > 0 && (
              <div className="p-3 bg-sky-50/70 border border-sky-200 rounded-lg space-y-1">
                <p className="font-semibold text-sky-900">
                  Existing Firestore Documents Detected ({dryRunReport.conflicts.length}) — Will Be
                  Preserved Untouched
                </p>
                <p className="text-[11px] text-sky-900 font-mono truncate">
                  Sample IDs:{' '}
                  {dryRunReport.conflicts
                    .slice(0, 6)
                    .map((c) => c.questionId)
                    .join(', ')}
                </p>
              </div>
            )}

            {/* Confirmation & Execution Controls */}
            <div className="pt-2 border-t border-slate-200 space-y-3">
              <label className="flex items-start gap-2 cursor-pointer text-slate-700">
                <input
                  type="checkbox"
                  checked={confirmedByAdmin}
                  disabled={isBusyTransferOrReconcile}
                  onChange={(e) => setConfirmedByAdmin(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300"
                />
                <span>
                  I confirm Dry Run digest <code className="font-mono">{dryRunReport.dryRunDigest}</code>{' '}
                  ({dryRunReport.expectedFirestoreWrites} expected new document writes,{' '}
                  {dryRunReport.conflictSkippedCount} existing Firestore records skipped unchanged,{' '}
                  {dryRunReport.pendingNormalizedUnpublishedCount} unapproved item(s) forced to{' '}
                  <code>published: false</code>).
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2">
                {/* Manual Single-Batch Transfer Control (Preserved) */}
                <button
                  type="button"
                  disabled={
                    isBusyTransferOrReconcile ||
                    !confirmedByAdmin ||
                    pendingRemainingCount === 0 ||
                    Boolean(rulesProbe?.permissionDeniedCollection)
                  }
                  onClick={handleExecuteNextBatch}
                  className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 disabled:opacity-45"
                >
                  {executingBatch && !isAutoRunning ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5" />
                  )}
                  {executingBatch && !isAutoRunning
                    ? 'Transferring Batch...'
                    : activeManifestForRun && activeManifestForRun.writtenIds.length > 0
                      ? `2. Resume Next Batch (Up to ${Math.min(safeBatchSize, pendingRemainingCount)})`
                      : `2. Transfer First Batch (Up to ${Math.min(safeBatchSize, pendingRemainingCount)})`}
                </button>

                {/* Sequential Auto-Resume / Pause / Resume Controls */}
                {!isAutoRunning ? (
                  <button
                    type="button"
                    disabled={
                      isBusyTransferOrReconcile ||
                      !confirmedByAdmin ||
                      pendingRemainingCount === 0 ||
                      Boolean(rulesProbe?.permissionDeniedCollection)
                    }
                    onClick={handleAutoResumeRemainingBatches}
                    className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-45"
                  >
                    <FastForward className="w-3.5 h-3.5" />
                    {autoRunnerState === 'paused'
                      ? `Resume Auto-Transfer (${pendingRemainingCount} Remaining)`
                      : `Auto-Resume All Remaining Batches (${pendingRemainingCount})`}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={autoRunnerState === 'pausing'}
                    onClick={handlePauseAutoResume}
                    className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-amber-950 bg-amber-100 border border-amber-300 rounded-lg hover:bg-amber-200 disabled:opacity-60"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    {autoRunnerState === 'pausing'
                      ? 'Pausing After Current Item...'
                      : 'Pause Auto-Transfer'}
                  </button>
                )}

                {activeManifestForRun && activeManifestForRun.writtenIds.length > 0 && (
                  <button
                    type="button"
                    disabled={reconciling || executingBatch || isAutoRunning}
                    onClick={handleReconcile}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 font-semibold rounded-lg disabled:opacity-45 ${
                      pendingRemainingCount === 0
                        ? 'text-white bg-emerald-700 hover:bg-emerald-800'
                        : 'text-[#0B1F3A] bg-white border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {reconciling ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <ShieldCheck
                        className={`w-3.5 h-3.5 ${
                          pendingRemainingCount === 0 ? 'text-white' : 'text-teal-700'
                        }`}
                      />
                    )}
                    {reconciling && reconcileProgress
                      ? `Verifying ${reconcileProgress.checked}/${reconcileProgress.total}...`
                      : '3. Run Final Server Reconciliation'}
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                Sequential auto-transfer processes max {safeBatchSize} questions per batch, verifies
                each document from Firestore server, checkpoints after every batch, waits 3 seconds
                between batches, and stops immediately on any permission error, quota limit,
                verification failure, or unexpected conflict.
              </p>
            </div>
          </div>
        )}

        {/* Active / Resumable Manifest & Reconciliation Summary */}
        {manifest && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-[#0B1F3A]">
                Migration Run Manifest: <code className="font-mono">{manifest.id}</code> (
                {manifest.status})
              </div>
              <span className="font-mono text-[11px] text-slate-600 tabular-nums">
                Written: {manifest.writtenIds.length} / Expected: {manifest.expectedWritesCount} ·
                Skipped Conflicts: {manifest.skippedConflictIds.length} · Batch #{manifest.lastBatchIndex}
              </span>
            </div>

            {manifest.lastErrorMessage && (
              <p className="text-[11px] text-red-800 font-medium">
                Last Stop Reason: {manifest.lastErrorMessage}
              </p>
            )}

            {lastBatchOutcome && lastBatchOutcome.batchWrittenIds.length > 0 && (
              <p className="text-[11px] text-emerald-800 font-mono">
                Last Batch Created: {lastBatchOutcome.batchWrittenIds.slice(0, 8).join(', ')}
                {lastBatchOutcome.batchWrittenIds.length > 8
                  ? ` (+${lastBatchOutcome.batchWrittenIds.length - 8} more)`
                  : ''}
              </p>
            )}

            {manifest.reconciledSummary && (
              <div
                className={`p-3 rounded-lg border text-[11px] ${
                  manifest.reconciledSummary.passed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-red-50 border-red-200 text-red-950'
                }`}
              >
                <p className="font-semibold">
                  Reconciliation {manifest.reconciledSummary.passed ? 'PASSED' : 'FLAGGED'} —{' '}
                  {manifest.reconciledSummary.verifiedPresentOnServerCount}/
                  {manifest.reconciledSummary.totalWrittenInRun} server docs verified
                </p>
                <p>
                  Conflicts Preserved: {manifest.reconciledSummary.totalConflictsSkipped} ·
                  Incompatible Excluded: {manifest.reconciledSummary.totalIncompatibleExcluded} ·
                  Missing After Transfer:{' '}
                  {manifest.reconciledSummary.missingAfterTransferIds.length}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

