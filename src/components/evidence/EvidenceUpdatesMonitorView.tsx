import React, { useState } from 'react';
import { AlertTriangle, ExternalLink, RefreshCw, ShieldAlert } from 'lucide-react';
import type {
  EvidenceMonitoringStatus,
  EvidenceUpdateEvent,
  EvidenceUpdateWorkflowStatus,
} from '../../types/evidenceMasterclass';

interface EvidenceUpdatesMonitorViewProps {
  monitoringStatus: EvidenceMonitoringStatus | null;
  events: EvidenceUpdateEvent[];
  isAdmin: boolean;
  onRefresh: () => Promise<void>;
  getAuthHeaders: () => Promise<Record<string, string>>;
}

const NEXT_STAGE_MAP: Record<EvidenceUpdateWorkflowStatus, EvidenceUpdateWorkflowStatus[]> = {
  Detected: ['Metadata Verified', 'Dismissed'],
  'Metadata Verified': ['Clinical Content Verified', 'Dismissed'],
  'Clinical Content Verified': ['Specialist Review', 'Dismissed'],
  'Specialist Review': ['Approved', 'Dismissed'],
  Approved: ['Applied', 'Dismissed'],
  Applied: [],
  Dismissed: [],
};

export const EvidenceUpdatesMonitorView: React.FC<EvidenceUpdatesMonitorViewProps> = ({
  monitoringStatus,
  events,
  isAdmin,
  onRefresh,
  getAuthHeaders,
}) => {
  const [checking, setChecking] = useState(false);
  const [checkMsg, setCheckMsg] = useState<string | null>(null);
  const [busyEventId, setBusyEventId] = useState<string | null>(null);

  const runManualCheck = async () => {
    setChecking(true);
    setCheckMsg(null);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch('/api/cardiology/evidence/updates/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Update check failed.');
      setCheckMsg(
        `Checked ${data.sourcesAttempted} official free public APIs (${data.sourcesSucceeded} succeeded): ${data.newEventsDetected} new event(s), ${data.deduplicatedSkipped} deduplicated.`
      );
      await onRefresh();
    } catch (err) {
      setCheckMsg(err instanceof Error ? err.message : 'Manual check failed.');
    } finally {
      setChecking(false);
    }
  };

  const transitionEvent = async (eventId: string, toStatus: EvidenceUpdateWorkflowStatus) => {
    setBusyEventId(eventId);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch(
        `/api/cardiology/evidence/updates/${encodeURIComponent(eventId)}/transition`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify({ toStatus }),
        }
      );
      if (resp.ok) {
        await onRefresh();
      }
    } finally {
      setBusyEventId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Honest Scheduler & Starter-Tier Status Banner */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Official-Source Evidence Update Monitoring & Change Review Queue
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {monitoringStatus?.schedulerStatusLabel ||
                'Manual administrator trigger active. External scheduler compatible, not configured in starter preview.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px] text-slate-500">
              <span>Scheduler Configured: {String(monitoringStatus?.schedulerConfigured ?? false)}</span>
              <span>Paid Cloud Scheduler: false</span>
              <span>
                Last Successful Check:{' '}
                {monitoringStatus?.lastSuccessfulCheckIso || 'None yet in current session'}
              </span>
              <span>Persistence: starter_tier_limited_preview</span>
            </div>
          </div>

          {isAdmin && (
            <button
              type="button"
              disabled={checking}
              onClick={runManualCheck}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`} />
              {checking ? 'Querying Official APIs...' : 'Run Manual Official-Source Check'}
            </button>
          )}
        </div>

        {checkMsg && (
          <p className="mt-3 rounded-lg bg-sky-50 px-3 py-2 text-xs text-sky-900 dark:bg-sky-950/40 dark:text-sky-200">
            {checkMsg}
          </p>
        )}

        {monitoringStatus && (
          <div className="mt-4 grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {monitoringStatus.sources.map((src) => (
              <div
                key={src.id}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-950"
              >
                <p className="font-semibold text-slate-800 dark:text-slate-200">{src.name}</p>
                <p className="mt-1 font-mono text-[11px] text-sky-700 dark:text-sky-400">
                  Allowlisted host: {src.allowedHost}
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{src.endpointDescription}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Events Queue */}
      <div className="space-y-3">
        {events.map((ev) => {
          const nextStatuses = NEXT_STAGE_MAP[ev.workflowStatus] || [];
          const isHighAlert = ev.category === 'retraction' || ev.category === 'correction';
          return (
            <div
              key={ev.id}
              className={`rounded-xl border p-4 shadow-sm ${
                isHighAlert
                  ? 'border-rose-300 bg-rose-50/50 dark:border-rose-900 dark:bg-rose-950/20'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {isHighAlert ? (
                      <ShieldAlert className="h-4 w-4 text-rose-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                    )}
                    <span className="font-mono font-semibold uppercase text-slate-700 dark:text-slate-300">
                      {ev.category.replace(/_/g, ' ')}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="font-semibold text-sky-700 dark:text-sky-400">
                      Stage: {ev.workflowStatus}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500">Auto-Applied: false</span>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {ev.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {ev.organizationOrJournal} {ev.publicationDate ? `· ${ev.publicationDate}` : ''}{' '}
                    {ev.doi ? `· DOI: ${ev.doi}` : ''}
                  </p>
                </div>
                <a
                  href={ev.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50 dark:border-slate-700 dark:text-sky-400"
                >
                  Source
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {ev.previousDocumentTitle && (
                <div className="mt-3 grid grid-cols-1 gap-2 text-xs md:grid-cols-2">
                  <div className="rounded bg-slate-50 p-2.5 dark:bg-slate-950">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">
                      Affected Prior Document
                    </p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                      {ev.previousDocumentTitle} ({ev.previousDocumentId})
                    </p>
                    {ev.affectedRecommendationSummary && (
                      <p className="mt-1 text-slate-500">{ev.affectedRecommendationSummary}</p>
                    )}
                  </div>
                  <div className="rounded bg-slate-50 p-2.5 dark:bg-slate-950">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">
                      Proposed Update & Flagged Downstream Impact
                    </p>
                    <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                      {ev.proposedNewRecommendationSummary ||
                        'Requires independent clinical review against official publication.'}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-amber-700 dark:text-amber-400">
                      Flagged: {ev.affectedQuestionIds.length} Qs · {ev.affectedCaseIds.length}{' '}
                      Cases · {ev.affectedAlgorithmIds.length} Algorithms ·{' '}
                      {ev.affectedFlashcardIds.length} Flashcards
                    </p>
                  </div>
                </div>
              )}

              {isAdmin && nextStatuses.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Change Review Action:
                  </span>
                  {nextStatuses.map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={busyEventId === ev.id}
                      onClick={() => transitionEvent(ev.id, st)}
                      className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Move to {st}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
