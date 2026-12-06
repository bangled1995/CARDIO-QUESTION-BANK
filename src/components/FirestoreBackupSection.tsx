import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Download,
  Lock,
  RefreshCw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import {
  isVerifiedPrimaryAdminUser,
  runClientFirestoreBackup,
  TOP_LEVEL_BACKUP_COLLECTIONS,
  USER_BACKUP_SUBCOLLECTIONS,
  type BackupProgressSnapshot,
  type ClientFirestoreBackupOutput,
} from '../utils/firestoreClientBackup';

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function FirestoreBackupSection() {
  const { user, isBootstrappedAdmin } = useStudy();
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<BackupProgressSnapshot | null>(null);
  const [result, setResult] = useState<ClientFirestoreBackupOutput | null>(null);
  const [fatalError, setFatalError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Strictly unavailable to ordinary learners, signed-out guests, and delegated admins
  if (!isBootstrappedAdmin || !isVerifiedPrimaryAdminUser(user)) {
    return null;
  }

  const handleStartBackup = async () => {
    if (running) return;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setRunning(true);
    setFatalError(null);
    setResult(null);
    setProgress({
      phase: 'initializing',
      currentCollection: null,
      completedTargets: 0,
      totalTargets: TOP_LEVEL_BACKUP_COLLECTIONS.length,
      recordsExported: 0,
      errors: [],
      cancelled: false,
    });

    try {
      const output = await runClientFirestoreBackup({
        signal: controller.signal,
        onProgress: (snap) => setProgress(snap),
      });
      setResult(output);

      if (!output.manifest.cancelled && output.archiveBlob) {
        triggerBlobDownload(output.archiveBlob, output.archiveFilename);
      }
    } catch (err) {
      setFatalError(err instanceof Error ? err.message : 'Failed to run Firestore backup.');
    } finally {
      abortControllerRef.current = null;
      setRunning(false);
    }
  };

  const handleCancelBackup = () => {
    abortControllerRef.current?.abort();
  };

  const pct =
    progress && progress.totalTargets > 0
      ? Math.min(100, Math.round((progress.completedTargets / progress.totalTargets) * 100))
      : 0;

  return (
    <section
      aria-labelledby="backup-firestore-heading"
      className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 text-xs"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Archive className="w-4 h-4 text-[#0B1F3A] shrink-0" />
            <h2 id="backup-firestore-heading" className="text-sm font-semibold text-[#0B1F3A]">
              Backup Firestore Data
            </h2>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
              <Lock className="w-3 h-3 text-teal-700" />
              Primary Admin Only
            </span>
          </div>
          <p className="text-xs text-slate-600">
            Download a read-only <code>.zip</code> archive directly in your browser covering all{' '}
            {TOP_LEVEL_BACKUP_COLLECTIONS.length} top-level collections and{' '}
            {USER_BACKUP_SUBCOLLECTIONS.length} user subcollections for discovered users, with{' '}
            <code>export-manifest.json</code> and <code>SHA256SUMS.txt</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={running}
            onClick={handleStartBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-lg hover:bg-[#14335c] disabled:opacity-50 whitespace-nowrap"
          >
            {running ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            {running ? 'Exporting Backup...' : 'Download Firestore Backup (.zip)'}
          </button>

          {running && (
            <button
              type="button"
              onClick={handleCancelBackup}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 whitespace-nowrap"
            >
              <XCircle className="w-3.5 h-3.5" />
              Cancel Export
            </button>
          )}
        </div>
      </div>

      {/* Security, Privacy & Coverage Limitations Disclosure */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-3 space-y-1 text-[11px] text-amber-950">
        <div className="flex items-center gap-1.5 font-semibold text-amber-900">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-amber-700" />
          <span>Security &amp; Export Scope Disclosures</span>
        </div>
        <ul className="list-disc pl-4 space-y-0.5 text-amber-900">
          <li>
            <strong>Sensitive data warning:</strong> Exports may contain user profiles, study activity, and examination histories. Store the archive securely.
          </li>
          <li>
            <strong>Browser-local only:</strong> Archive generation runs purely in your browser and saves directly to your device—never uploaded to third parties or written to the app server.
          </li>
          <li>
            <strong>Scope limits:</strong> Unknown subcollections, orphaned subcollections (without a parent <code>/users/{'{uid}'}</code> document), and Firebase Storage binary files are <strong>not</strong> covered by this client-based export.
          </li>
        </ul>
      </div>

      {/* Live Progress & Completion Status */}
      {progress && (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-semibold text-[#0B1F3A] flex items-center gap-2">
              {progress.phase === 'complete' ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="text-emerald-900">
                    Backup Complete — All required collections verified
                  </span>
                </>
              ) : progress.phase === 'incomplete' ? (
                <>
                  <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                  <span className="text-red-900">
                    Export Incomplete — {progress.errors.length} collection error(s) detected
                  </span>
                </>
              ) : progress.phase === 'cancelled' ? (
                <>
                  <XCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span className="text-amber-900">
                    Export Cancelled — No Firestore records were modified
                  </span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-teal-700 animate-spin shrink-0" />
                  <span>
                    {progress.phase === 'packaging'
                      ? 'Building SHA-256 checksums & ZIP archive...'
                      : `Reading sequentially: ${progress.currentCollection || 'starting...'}`}
                  </span>
                </>
              )}
            </div>

            <div className="font-mono text-[11px] text-slate-600 tabular-nums">
              {progress.completedTargets}/{progress.totalTargets} targets · {progress.recordsExported}{' '}
              records exported
            </div>
          </div>

          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${
                progress.phase === 'incomplete'
                  ? 'bg-red-600'
                  : progress.phase === 'cancelled'
                    ? 'bg-amber-500'
                    : 'bg-teal-700'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>

          {progress.errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded p-2.5 space-y-1 text-[11px] text-red-900">
              <p className="font-semibold">Collection Errors:</p>
              <ul className="list-disc pl-4 space-y-0.5 font-mono">
                {progress.errors.map((err, i) => (
                  <li key={`${err.collectionPath}-${i}`}>
                    {err.collectionPath} [{err.code}]: {err.message}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result && result.archiveBlob && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200">
              <span className="text-[11px] text-slate-600">
                Archive: <code className="font-mono">{result.archiveFilename}</code> (
                {result.manifest.summary.totalDocumentsExported} docs across{' '}
                {result.manifest.summary.totalTargetsExported} exported target(s) ·{' '}
                <strong>
                  {result.manifest.backupComplete ? 'Complete' : 'Incomplete'}
                </strong>
                )
              </span>
              <button
                type="button"
                onClick={() => triggerBlobDownload(result.archiveBlob!, result.archiveFilename)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#0B1F3A] bg-white border border-slate-300 rounded hover:bg-slate-100"
              >
                <Download className="w-3 h-3" />
                {result.manifest.backupComplete
                  ? 'Save Archive Again'
                  : 'Download Incomplete Archive'}
              </button>
            </div>
          )}
        </div>
      )}

      {fatalError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
          Backup failed: {fatalError}
        </div>
      )}
    </section>
  );
}
