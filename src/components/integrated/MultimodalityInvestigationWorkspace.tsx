import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Columns2,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Maximize2,
  Minimize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import type { CardiologyModuleId } from '../../types/cardiology';
import type { EcgWaveformPayload } from '../../types/ecg';
import type {
  IntegratedCalculatorLinkId,
  IntegratedCaseMode,
  IntegratedMediaModality,
  LearnerSafeMediaReference,
} from '../../types/integratedClinicalCases';
import {
  generateSchematicWaveform,
  type SchematicWaveformDataset,
  type SchematicWaveformId,
} from '../../utils/haemodynamicWaveforms';
import { InteractiveEcgViewer } from '../ecg/InteractiveEcgViewer';

interface MultimodalityInvestigationWorkspaceProps {
  mediaItems: LearnerSafeMediaReference[];
  mode: IntegratedCaseMode;
  recommendedCalculatorIds?: IntegratedCalculatorLinkId[];
}

interface LoadedMediaAssetState {
  status: 'idle' | 'loading' | 'ready' | 'unavailable';
  ecgPayload?: EcgWaveformPayload | null;
  streamUrl?: string;
  isVideo?: boolean;
  schematic?: SchematicWaveformDataset | null;
  error?: string;
}

const MODALITY_LABELS: Record<IntegratedMediaModality, string> = {
  ecg: '12-Lead ECG',
  echo: 'Echocardiography',
  angiography: 'Coronary Angiography',
  cmr: 'Cardiac MRI',
  ct: 'Cardiac CT',
  haemodynamics: 'Invasive Haemodynamics',
  haemodynamics_schematic: 'Educational Schematic Waveform',
};

const CALCULATOR_NAV_MAP: Record<
  IntegratedCalculatorLinkId,
  { label: string; moduleId: CardiologyModuleId }
> = {
  qtc: { label: 'ECG QTc Calculator', moduleId: 'ecg' },
  echo_ef_sv: { label: 'Echo EF & SV Lab', moduleId: 'echo' },
  echo_ava_doppler: { label: 'Echo AVA & Doppler Lab', moduleId: 'echo' },
  echo_regurgitant_fraction: { label: 'Echo Regurgitant Fraction Lab', moduleId: 'echo' },
  angio_ffr_ifr: { label: 'Angio FFR / iFR Lab', moduleId: 'angiography' },
  angio_stenosis_qca: { label: 'Angio QCA & SYNTAX Lab', moduleId: 'angiography' },
  ct_agatston_cadrads: { label: 'CT Agatston & CAD-RADS Lab', moduleId: 'ct' },
  cmr_ecv: { label: 'CMR ECV & T1/T2 Lab', moduleId: 'cmr' },
  haemo_co_fick_td: { label: 'Haemodynamics Fick & TD Lab', moduleId: 'haemodynamics' },
  haemo_pvr_svr: { label: 'Haemodynamics PVR & SVR Lab', moduleId: 'haemodynamics' },
  haemo_ph_classifier: { label: 'Pulmonary Hypertension Classifier', moduleId: 'haemodynamics' },
  haemo_shunt_qpqs: { label: 'Oximetry Shunt (Qp/Qs) Lab', moduleId: 'haemodynamics' },
  haemo_gorlin_valve: { label: 'Gorlin & Hakki Valve Area Lab', moduleId: 'haemodynamics' },
  haemo_constrictive_sai: { label: 'Constrictive Interdependence Lab', moduleId: 'haemodynamics' },
  haemo_shock_cpo_papi: { label: 'Cardiogenic Shock CPO & PAPi Lab', moduleId: 'haemodynamics' },
  haemo_exercise_slopes: { label: 'Exercise PAWP/CO Slope Lab', moduleId: 'haemodynamics' },
};

const SchematicPressureSvg: React.FC<{ dataset: SchematicWaveformDataset }> = ({ dataset }) => {
  const width = 640;
  const height = 220;
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const yMin = dataset.defaultYMinMmHg;
  const yMax = dataset.defaultYMaxMmHg;
  const spanY = Math.max(1, yMax - yMin);
  const maxT = dataset.durationSec || 3.6;

  const toX = (t: number) => padL + (t / maxT) * plotW;
  const toY = (v: number) => padT + plotH - ((v - yMin) / spanY) * plotH;

  return (
    <div className="space-y-2">
      <div className="rounded-lg border border-amber-300/70 bg-amber-50/70 dark:bg-amber-950/30 dark:border-amber-800 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
        {dataset.disclosure}
      </div>
      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-950 p-2">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[440px]">
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padT + frac * plotH;
            const val = Math.round(yMax - frac * spanY);
            return (
              <g key={frac}>
                <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#1e293b" strokeWidth="1" />
                <text
                  x={padL - 6}
                  y={y + 4}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="10"
                  className="tabular-nums"
                >
                  {val}
                </text>
              </g>
            );
          })}
          {dataset.channels.map((ch) => {
            const d = ch.samplesMmHg
              .map((val, idx) => {
                const x = toX(dataset.timeSec[idx] ?? 0).toFixed(1);
                const y = toY(val).toFixed(1);
                return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
              })
              .join(' ');
            return (
              <path
                key={ch.channel}
                d={d}
                fill="none"
                stroke={ch.color || '#38bdf8'}
                strokeWidth="2"
              />
            );
          })}
          <text x={padL} y={height - 6} fill="#94a3b8" fontSize="10">
            0.0 s (mmHg vs Time — {dataset.samplingRateHz} Hz schematic synthesis)
          </text>
          <text x={width - padR} y={height - 6} textAnchor="end" fill="#94a3b8" fontSize="10">
            {maxT.toFixed(1)} s
          </text>
        </svg>
        <div className="mt-2 flex flex-wrap gap-4 px-2 text-xs text-slate-300">
          {dataset.channels.map((ch) => (
            <span key={ch.channel} className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: ch.color || '#38bdf8' }}
              />
              {ch.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const MultimodalityInvestigationWorkspace: React.FC<
  MultimodalityInvestigationWorkspaceProps
> = ({ mediaItems, mode, recommendedCalculatorIds = [] }) => {
  const { user, setActiveModule } = useCardiology();
  const [selectedRefId, setSelectedRefId] = useState<string | null>(mediaItems[0]?.refId ?? null);
  const [compareRefId, setCompareRefId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [fullscreenRefId, setFullscreenRefId] = useState<string | null>(null);
  const [loadedMap, setLoadedMap] = useState<Record<string, LoadedMediaAssetState>>({});

  useEffect(() => {
    if (mediaItems.length === 0) {
      setSelectedRefId(null);
      return;
    }
    if (!selectedRefId || !mediaItems.some((m) => m.refId === selectedRefId)) {
      setSelectedRefId(mediaItems[0].refId);
    }
  }, [mediaItems, selectedRefId]);

  const loadMediaReference = useCallback(
    async (ref: LearnerSafeMediaReference) => {
      if (loadedMap[ref.refId]?.status === 'loading' || loadedMap[ref.refId]?.status === 'ready') {
        return;
      }

      if (ref.modality === 'haemodynamics_schematic') {
        try {
          const id = (ref.schematicWaveformId || ref.sourceAssetId) as SchematicWaveformId;
          const schematic = generateSchematicWaveform(id);
          setLoadedMap((prev) => ({
            ...prev,
            [ref.refId]: { status: 'ready', schematic },
          }));
        } catch {
          setLoadedMap((prev) => ({
            ...prev,
            [ref.refId]: {
              status: 'unavailable',
              error: 'Schematic pressure dataset unavailable.',
            },
          }));
        }
        return;
      }

      setLoadedMap((prev) => ({ ...prev, [ref.refId]: { status: 'loading' } }));

      try {
        const token = user ? await user.getIdToken() : null;
        const headers: Record<string, string> = {};
        if (token) headers.Authorization = `Bearer ${token}`;

        if (ref.modality === 'ecg') {
          const resp = await fetch(
            `/api/cardiology/ecg-assets/${encodeURIComponent(ref.sourceAssetId)}`,
            { headers }
          );
          if (!resp.ok) {
            throw new Error(
              `Protected ECG recording (${ref.sourceAssetId}) requires specialist-published access or authenticated Admin Preview (HTTP ${resp.status}).`
            );
          }
          const payload = (await resp.json()) as EcgWaveformPayload;
          setLoadedMap((prev) => ({
            ...prev,
            [ref.refId]: { status: 'ready', ecgPayload: payload },
          }));
          return;
        }

        if (ref.modality === 'echo') {
          const resp = await fetch(
            `/api/cardiology/echo-assets/${encodeURIComponent(ref.sourceAssetId)}/stream-ticket`,
            {
              method: 'POST',
              headers: { ...headers, 'Content-Type': 'application/json' },
              body: JSON.stringify({ caseId: ref.sourceCaseId }),
            }
          );
          const data = (await resp.json().catch(() => ({}))) as {
            ticket?: string;
            streamUrl?: string;
            error?: string;
          };
          if (!resp.ok || (!data.ticket && !data.streamUrl)) {
            throw new Error(
              data.error ||
                `Protected echocardiography cine loop (${ref.sourceAssetId}) requires published case status or Admin Preview (HTTP ${resp.status}).`
            );
          }
          const url =
            data.streamUrl ||
            `/api/cardiology/echo-assets/${encodeURIComponent(ref.sourceAssetId)}?ticket=${encodeURIComponent(data.ticket!)}`;
          setLoadedMap((prev) => ({
            ...prev,
            [ref.refId]: { status: 'ready', streamUrl: url, isVideo: true },
          }));
          return;
        }

        const routeMap: Record<
          'angiography' | 'cmr' | 'ct' | 'haemodynamics',
          { ticketPath: string; streamPrefix: string }
        > = {
          angiography: {
            ticketPath: `/api/cardiology/angio-cases/${encodeURIComponent(ref.sourceCaseId)}/stream-ticket`,
            streamPrefix: '/api/cardiology/angio-assets',
          },
          cmr: {
            ticketPath: `/api/cardiology/cmr-cases/${encodeURIComponent(ref.sourceCaseId)}/stream-ticket`,
            streamPrefix: '/api/cardiology/cmr-assets',
          },
          ct: {
            ticketPath: `/api/cardiology/ct-cases/${encodeURIComponent(ref.sourceCaseId)}/stream-ticket`,
            streamPrefix: '/api/cardiology/ct-assets',
          },
          haemodynamics: {
            ticketPath: `/api/cardiology/haemodynamics-cases/${encodeURIComponent(ref.sourceCaseId)}/stream-ticket`,
            streamPrefix: '/api/cardiology/haemodynamics-assets',
          },
        };

        const cfg = routeMap[ref.modality];
        const ticketResp = await fetch(cfg.ticketPath, {
          method: 'POST',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ assetId: ref.sourceAssetId }),
        });
        const ticketJson = (await ticketResp.json().catch(() => ({}))) as {
          ticket?: string;
          streamUrl?: string;
          mimeType?: string;
          error?: string;
        };
        if (!ticketResp.ok || (!ticketJson.ticket && !ticketJson.streamUrl)) {
          throw new Error(
            ticketJson.error ||
              `Protected ${MODALITY_LABELS[ref.modality]} media (${ref.sourceAssetId}) is currently unpublished or requires Admin Preview (HTTP ${ticketResp.status}).`
          );
        }
        const streamUrl =
          ticketJson.streamUrl ||
          `${cfg.streamPrefix}/${encodeURIComponent(ref.sourceAssetId)}/stream?ticket=${encodeURIComponent(ticketJson.ticket!)}`;
        const isVideo =
          typeof ticketJson.mimeType === 'string' && ticketJson.mimeType.startsWith('video/');

        setLoadedMap((prev) => ({
          ...prev,
          [ref.refId]: { status: 'ready', streamUrl, isVideo },
        }));
      } catch (err) {
        setLoadedMap((prev) => ({
          ...prev,
          [ref.refId]: {
            status: 'unavailable',
            error:
              err instanceof Error
                ? err.message
                : 'Unable to load referenced clinical media asset.',
          },
        }));
      }
    },
    [loadedMap, user]
  );

  const selectedRef = useMemo(
    () => mediaItems.find((m) => m.refId === selectedRefId) ?? null,
    [mediaItems, selectedRefId]
  );
  const compareRef = useMemo(
    () => mediaItems.find((m) => m.refId === compareRefId) ?? null,
    [mediaItems, compareRefId]
  );
  const fullscreenRef = useMemo(
    () => mediaItems.find((m) => m.refId === fullscreenRefId) ?? null,
    [mediaItems, fullscreenRefId]
  );

  useEffect(() => {
    if (selectedRef) {
      void loadMediaReference(selectedRef);
    }
  }, [selectedRef, loadMediaReference]);

  useEffect(() => {
    if (compareMode && compareRef) {
      void loadMediaReference(compareRef);
    }
  }, [compareMode, compareRef, loadMediaReference]);

  const renderMediaPanel = (ref: LearnerSafeMediaReference, isFullscreen = false) => {
    const state = loadedMap[ref.refId] ?? { status: 'idle' };

    return (
      <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {MODALITY_LABELS[ref.modality]} · Stage {ref.stageUnlocked}
            </p>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
              {ref.learnerSafeLabel}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
              Ref: {ref.sourceCaseId} / {ref.sourceAssetId} (zero binary duplication)
            </p>
          </div>
          {!isFullscreen && (
            <button
              type="button"
              onClick={() => setFullscreenRefId(ref.refId)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Fullscreen
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            {ref.modality === 'haemodynamics_schematic'
              ? 'Constructed Educational Schematic'
              : ref.samePatientVerified
                ? 'Source-Confirmed Same-Patient Asset'
                : 'Authentic Clinical Asset (Illustrative Composite Reference)'}
          </span>
          {ref.calibrationWarning && (
            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5" />
              {ref.calibrationWarning}
            </span>
          )}
        </div>

        {state.status === 'loading' && (
          <div className="flex items-center justify-center py-12 text-sm text-slate-500 gap-2">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading protected {MODALITY_LABELS[ref.modality]} stream...
          </div>
        )}

        {state.status === 'unavailable' && (
          <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-amber-200 space-y-2">
            <p className="font-semibold">Protected Modality Media Stream Notice</p>
            <p>{state.error}</p>
            <p className="text-amber-800/80 dark:text-amber-300/80">
              Underlying clinical media remains access-controlled until specialist publication. In
              Examination Mode, diagnostic interpretations remain strictly withheld.
            </p>
          </div>
        )}

        {state.status === 'ready' && ref.modality === 'ecg' && state.ecgPayload && (
          <InteractiveEcgViewer
            waveform={state.ecgPayload}
            learnerMode={mode === 'examination'}
            answerSubmitted={mode === 'admin_preview'}
            defaultToolbarCollapsedOnMobile
          />
        )}

        {state.status === 'ready' &&
          ref.modality === 'haemodynamics_schematic' &&
          state.schematic && <SchematicPressureSvg dataset={state.schematic} />}

        {state.status === 'ready' && state.streamUrl && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-950 overflow-hidden flex items-center justify-center">
            {state.isVideo ? (
              <video
                src={state.streamUrl}
                controls
                loop
                playsInline
                className="max-h-[460px] w-full object-contain"
              />
            ) : (
              <img
                src={state.streamUrl}
                alt={ref.learnerSafeLabel}
                className="max-h-[460px] w-full object-contain"
              />
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="h-4 w-4 text-slate-600 dark:text-slate-300" />
            Multimodality Investigation Workspace ({mediaItems.length} unlocked)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All clinical images, ECGs, cine loops, and waveforms stream directly from their source
            Cardiology modality collections without duplicating binary files.
          </p>
        </div>

        {mediaItems.length >= 2 && (
          <button
            type="button"
            onClick={() => {
              const next = !compareMode;
              setCompareMode(next);
              if (next && !compareRefId) {
                const other = mediaItems.find((m) => m.refId !== selectedRefId) ?? mediaItems[1];
                setCompareRefId(other?.refId ?? null);
              }
            }}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              compareMode
                ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            {compareMode ? 'Exit Side-by-Side Comparison' : 'Compare Two Modalities'}
          </button>
        )}
      </div>

      {mediaItems.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          No visual or waveform investigations are unlocked at this stage yet. Advance the case or
          order appropriate investigations to unlock modality assets.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            {mediaItems.map((item) => {
              const active = item.refId === selectedRefId;
              return (
                <button
                  key={item.refId}
                  type="button"
                  onClick={() => setSelectedRefId(item.refId)}
                  className={`min-h-[40px] rounded-md border px-3 py-1.5 text-left text-xs transition-colors ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-semibold block">{MODALITY_LABELS[item.modality]}</span>
                  <span className="opacity-75 text-[11px]">
                    Stage {item.stageUnlocked} · {item.learnerSafeLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {compareMode ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <label className="font-medium text-slate-700 dark:text-slate-300">
                  Comparison Panel:
                </label>
                <select
                  value={compareRefId ?? ''}
                  onChange={(e) => setCompareRefId(e.target.value)}
                  className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100"
                >
                  {mediaItems.map((m) => (
                    <option key={m.refId} value={m.refId}>
                      {MODALITY_LABELS[m.modality]} — {m.learnerSafeLabel}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {selectedRef && renderMediaPanel(selectedRef)}
                {compareRef && renderMediaPanel(compareRef)}
              </div>
            </div>
          ) : (
            selectedRef && renderMediaPanel(selectedRef)
          )}
        </>
      )}

      {recommendedCalculatorIds.length > 0 && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5" />
            Linked Cardiology Quantification & Haemodynamic Laboratories
          </p>
          <div className="flex flex-wrap gap-2">
            {recommendedCalculatorIds.map((calcId) => {
              const cfg = CALCULATOR_NAV_MAP[calcId];
              if (!cfg) return null;
              return (
                <button
                  key={calcId}
                  type="button"
                  onClick={() => setActiveModule(cfg.moduleId)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {cfg.label}
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {fullscreenRef && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 p-4 sm:p-6 overflow-y-auto flex flex-col">
          <div className="flex items-center justify-between pb-3 text-white">
            <span className="text-sm font-semibold">
              {MODALITY_LABELS[fullscreenRef.modality]} — {fullscreenRef.learnerSafeLabel}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenRefId(null)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              Close Fullscreen
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex-1 max-w-6xl mx-auto w-full">
            {renderMediaPanel(fullscreenRef, true)}
          </div>
        </div>
      )}
    </div>
  );
};
