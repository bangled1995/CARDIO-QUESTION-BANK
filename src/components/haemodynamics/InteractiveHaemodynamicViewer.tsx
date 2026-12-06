import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Eye,
  EyeOff,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sliders,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCardiology } from '../../context/CardiologyContext';
import {
  HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE,
  type HaemodynamicClinicalCase,
  type HaemodynamicLearnerSafeCase,
  type HaemodynamicPressureChannel,
} from '../../types/haemodynamics';
import {
  integrateMeanPressure,
} from '../../utils/haemodynamicCalculations';
import {
  generateSchematicWaveform,
  SCHEMATIC_WAVEFORM_CATALOG,
  type SchematicWaveformId,
} from '../../utils/haemodynamicWaveforms';

type ViewerMode = 'schematic' | 'clinical_media';
type SweepSpeedMmSec = 12.5 | 25 | 50 | 100;
type PressureScalePreset = 'auto' | '0-40' | '0-100' | '0-200' | '0-250';

interface InteractiveHaemodynamicViewerProps {
  initialMode?: ViewerMode;
  initialSchematicId?: SchematicWaveformId;
  clinicalCase?: HaemodynamicLearnerSafeCase | HaemodynamicClinicalCase | null;
  isAdminPreview?: boolean;
  compact?: boolean;
}

export const InteractiveHaemodynamicViewer: React.FC<InteractiveHaemodynamicViewerProps> = ({
  initialMode = 'schematic',
  initialSchematicId = 'normal_rhc_series',
  clinicalCase = null,
  isAdminPreview = false,
  compact = false,
}) => {
  const { user } = useCardiology();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [mode, setMode] = useState<ViewerMode>(clinicalCase ? 'clinical_media' : initialMode);
  const [schematicId, setSchematicId] = useState<SchematicWaveformId>(initialSchematicId);

  // Schematic viewer controls
  const [heartRateBpm, setHeartRateBpm] = useState<number>(72);
  const [pressureShiftMmHg, setPressureShiftMmHg] = useState<number>(0);
  const [respSwingFactor, setRespSwingFactor] = useState<number>(1.0);
  const [sweepSpeed, setSweepSpeed] = useState<SweepSpeedMmSec>(25);
  const [scalePreset, setScalePreset] = useState<PressureScalePreset>('auto');
  const [showEcg, setShowEcg] = useState(true);
  const [showResp, setShowResp] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  const [panStartSec, setPanStartSec] = useState(0);
  const [hiddenChannels, setHiddenChannels] = useState<Set<HaemodynamicPressureChannel>>(
    () => new Set()
  );

  // Interactive time/pressure cursors for calibrated schematic numerical data
  const [cursorASec, setCursorASec] = useState<number>(0.65);
  const [cursorBSec, setCursorBSec] = useState<number>(1.48);
  const [activeCursor, setActiveCursor] = useState<'A' | 'B'>('A');
  const [primaryMeasureChannel, setPrimaryMeasureChannel] = useState<HaemodynamicPressureChannel | ''>('');
  const [secondaryMeasureChannel, setSecondaryMeasureChannel] = useState<HaemodynamicPressureChannel | ''>('');

  // Authenticated clinical media state
  const [selectedAssetIdx, setSelectedAssetIdx] = useState(0);
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [streamLoading, setStreamLoading] = useState(false);
  const [mediaZoom, setMediaZoom] = useState(1);
  const [mediaBrightness, setMediaBrightness] = useState(100);
  const [mediaContrast, setMediaContrast] = useState(100);
  const [mediaInvert, setMediaInvert] = useState(false);

  useEffect(() => {
    if (clinicalCase) {
      setMode('clinical_media');
      setSelectedAssetIdx(0);
      setMediaZoom(1);
    }
  }, [clinicalCase]);

  useEffect(() => {
    const catalogItem = SCHEMATIC_WAVEFORM_CATALOG.find((c) => c.id === schematicId);
    if (catalogItem) {
      setHeartRateBpm(catalogItem.defaultHeartRateBpm);
      setPressureShiftMmHg(0);
      setRespSwingFactor(1.0);
      setHiddenChannels(new Set());
      setPrimaryMeasureChannel(catalogItem.channels[0] ?? '');
      setSecondaryMeasureChannel(catalogItem.channels[1] ?? '');
      setPanStartSec(0);
    }
  }, [schematicId]);

  const dataset = useMemo(
    () =>
      generateSchematicWaveform(schematicId, {
        heartRateBpm,
        pressureShiftMmHg,
        respiratorySwingFactor: respSwingFactor,
      }),
    [schematicId, heartRateBpm, pressureShiftMmHg, respSwingFactor]
  );

  // Visible time window based on sweep speed
  // At 25 mm/s -> 4.0s full width; 50 mm/s -> 2.0s; 100 mm/s -> 1.0s; 12.5 mm/s -> 4.0s compressed
  const windowDurationSec = useMemo(() => {
    if (sweepSpeed === 100) return 1.0;
    if (sweepSpeed === 50) return 2.0;
    return dataset.durationSec;
  }, [sweepSpeed, dataset.durationSec]);

  const maxPanSec = Math.max(0, dataset.durationSec - windowDurationSec);
  const effectivePanSec = Math.min(panStartSec, maxPanSec);
  const windowEndSec = effectivePanSec + windowDurationSec;

  const { yMin, yMax } = useMemo(() => {
    switch (scalePreset) {
      case '0-40':
        return { yMin: 0, yMax: 40 };
      case '0-100':
        return { yMin: 0, yMax: 100 };
      case '0-200':
        return { yMin: 0, yMax: 200 };
      case '0-250':
        return { yMin: 0, yMax: 250 };
      default:
        return { yMin: dataset.defaultYMinMmHg, yMax: dataset.defaultYMaxMmHg };
    }
  }, [scalePreset, dataset]);

  const visibleChannels = useMemo(
    () => dataset.channels.filter((c) => !hiddenChannels.has(c.channel)),
    [dataset.channels, hiddenChannels]
  );

  const toggleChannel = (ch: HaemodynamicPressureChannel) => {
    setHiddenChannels((prev) => {
      const next = new Set(prev);
      if (next.has(ch)) next.delete(ch);
      else next.add(ch);
      return next;
    });
  };

  // Compute numerical statistics between Cursor A and Cursor B on schematic data
  const measurementSummary = useMemo(() => {
    const t0 = Math.min(cursorASec, cursorBSec);
    const t1 = Math.max(cursorASec, cursorBSec);
    const idx0 = Math.max(0, Math.round(t0 * dataset.samplingRateHz));
    const idx1 = Math.min(dataset.timeSec.length - 1, Math.round(t1 * dataset.samplingRateHz));
    const dtMs = Math.round((t1 - t0) * 1000);

    const primarySeries = dataset.channels.find((c) => c.channel === primaryMeasureChannel) ?? dataset.channels[0];
    const secondarySeries = dataset.channels.find((c) => c.channel === secondaryMeasureChannel) ?? null;

    if (!primarySeries || idx1 - idx0 < 2) {
      return {
        dtMs,
        primaryLabel: primarySeries?.label ?? 'None',
        primaryStats: null,
        secondaryLabel: secondarySeries?.label ?? null,
        secondaryStats: null,
        meanGradientMmHg: null as number | null,
        peakToPeakDiffMmHg: null as number | null,
        pointAVal: primarySeries ? primarySeries.samplesMmHg[idx0] : null,
        pointBVal: primarySeries ? primarySeries.samplesMmHg[idx1] : null,
      };
    }

    const pSlice = primarySeries.samplesMmHg.slice(idx0, idx1 + 1);
    const primaryStats = integrateMeanPressure(pSlice, 1 / dataset.samplingRateHz);

    let secondaryStats: ReturnType<typeof integrateMeanPressure> | null = null;
    let meanGradientMmHg: number | null = null;
    let peakToPeakDiffMmHg: number | null = null;
    if (secondarySeries && secondarySeries.channel !== primarySeries.channel) {
      const sSlice = secondarySeries.samplesMmHg.slice(idx0, idx1 + 1);
      secondaryStats = integrateMeanPressure(sSlice, 1 / dataset.samplingRateHz);
      meanGradientMmHg = primaryStats.meanMmHg - secondaryStats.meanMmHg;
      peakToPeakDiffMmHg = primaryStats.peakMmHg - secondaryStats.peakMmHg;
    }

    return {
      dtMs,
      primaryLabel: primarySeries.label,
      primaryStats,
      secondaryLabel: secondarySeries?.label ?? null,
      secondaryStats,
      meanGradientMmHg,
      peakToPeakDiffMmHg,
      pointAVal: primarySeries.samplesMmHg[idx0],
      pointBVal: primarySeries.samplesMmHg[idx1],
    };
  }, [cursorASec, cursorBSec, dataset, primaryMeasureChannel, secondaryMeasureChannel]);

  // Authenticated media ticket loader
  const currentAsset = clinicalCase?.mediaAssets[selectedAssetIdx] ?? null;
  const loadStreamTicket = useCallback(async () => {
    if (!clinicalCase || !currentAsset) {
      setStreamUrl(null);
      return;
    }
    setStreamLoading(true);
    setStreamError(null);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (user) {
        const token = await user.getIdToken();
        headers.Authorization = `Bearer ${token}`;
      }
      const resp = await fetch(
        `/api/cardiology/haemodynamics-cases/${encodeURIComponent(clinicalCase.id)}/stream-ticket`,
        {
          method: 'POST',
          headers,
          body: JSON.stringify({
            assetId: currentAsset.assetId,
            adminPreview: isAdminPreview,
          }),
        }
      );
      const data = (await resp.json()) as { streamUrl?: string; error?: string };
      if (!resp.ok || !data.streamUrl) {
        throw new Error(data.error || `Protected media request failed (HTTP ${resp.status}).`);
      }
      setStreamUrl(data.streamUrl);
    } catch (err) {
      setStreamUrl(null);
      setStreamError(
        err instanceof Error ? err.message : 'Unable to obtain protected haemodynamic media ticket.'
      );
    } finally {
      setStreamLoading(false);
    }
  }, [clinicalCase, currentAsset, isAdminPreview, user]);

  useEffect(() => {
    if (mode === 'clinical_media' && clinicalCase && currentAsset) {
      void loadStreamTicket();
    }
  }, [mode, clinicalCase, currentAsset, loadStreamTicket]);

  const handleToggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  // SVG chart dimensions
  const svgW = 860;
  const pressureH = compact ? 250 : 300;
  const ecgH = showEcg ? 58 : 0;
  const respH = showResp ? 46 : 0;
  const padL = 56;
  const padR = 20;
  const padT = 18;
  const plotW = svgW - padL - padR;
  const totalH = padT + pressureH + ecgH + respH + 28;

  const timeToX = (t: number) => padL + ((t - effectivePanSec) / windowDurationSec) * plotW;
  const pressureToY = (p: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, p));
    return padT + pressureH - ((clamped - yMin) / (yMax - yMin)) * pressureH;
  };

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * svgW;
    const t = effectivePanSec + ((clickX - padL) / plotW) * windowDurationSec;
    const clampedT = Number(Math.max(0, Math.min(dataset.durationSec, t)).toFixed(2));
    if (activeCursor === 'A') {
      setCursorASec(clampedT);
      setActiveCursor('B');
    } else {
      setCursorBSec(clampedT);
      setActiveCursor('A');
    }
  };

  const buildPolylinePoints = (samples: number[], mapY: (val: number) => number) => {
    const pts: string[] = [];
    for (let i = 0; i < dataset.timeSec.length; i++) {
      const t = dataset.timeSec[i];
      if (t < effectivePanSec - 0.02 || t > windowEndSec + 0.02) continue;
      pts.push(`${timeToX(t).toFixed(1)},${mapY(samples[i]).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const yTicks = useMemo(() => {
    const steps = 5;
    const out: number[] = [];
    for (let i = 0; i <= steps; i++) {
      out.push(Math.round(yMin + ((yMax - yMin) * i) / steps));
    }
    return out;
  }, [yMin, yMax]);

  const isQualitativeOnlyClinicalAsset =
    currentAsset != null &&
    (currentAsset.calibrationStatus === 'uncalibrated_qualitative_only' ||
      !currentAsset.pressureCalibrationVerified);

  return (
    <div
      ref={containerRef}
      className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1628] overflow-hidden"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('schematic')}
            className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'schematic'
                ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Schematic Pressure Laboratory (13 Models)
          </button>
          {clinicalCase && (
            <button
              type="button"
              onClick={() => setMode('clinical_media')}
              className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'clinical_media'
                  ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              Clinical Media ({clinicalCase.caseCode})
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => void handleToggleFullscreen()}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* MODE 1: DETERMINISTIC EDUCATIONAL SCHEMATIC WAVEFORMS               */}
      {/* =================================================================== */}
      {mode === 'schematic' && (
        <div className="p-4 space-y-4">
          {/* Permanent Schematic Disclosure Banner */}
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wide">
                {HAEMO_SCHEMATIC_WAVEFORM_DISCLOSURE}
              </span>
              <p className="mt-0.5 text-[11px] opacity-90">
                Deterministic 100 Hz mathematical teaching waveforms for haemodynamic physiology,
                cursor integration, and waveform recognition. Strictly excluded from authentic clinical case counts.
              </p>
            </div>
          </div>

          {/* Scenario Selector + Sweep & Scale Controls */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <label className="block lg:col-span-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Haemodynamic Teaching Tracing
              </span>
              <select
                value={schematicId}
                onChange={(e) => setSchematicId(e.target.value as SchematicWaveformId)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {SCHEMATIC_WAVEFORM_CATALOG.map((item) => (
                  <option key={item.id} value={item.id}>
                    [{item.category}] {item.title}
                  </option>
                ))}
              </select>
            </label>

            <div className="lg:col-span-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Sweep Speed
              </span>
              <div className="mt-1 grid grid-cols-4 gap-1">
                {([12.5, 25, 50, 100] as SweepSpeedMmSec[]).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => {
                      setSweepSpeed(spd);
                      setPanStartSec(0);
                    }}
                    className={`min-h-[44px] rounded-lg border text-[11px] font-mono font-semibold cursor-pointer ${
                      sweepSpeed === spd
                        ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-600 dark:bg-rose-700'
                        : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {spd}
                  </button>
                ))}
              </div>
            </div>

            <label className="block lg:col-span-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Scale (mmHg)
              </span>
              <select
                value={scalePreset}
                onChange={(e) => setScalePreset(e.target.value as PressureScalePreset)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="auto">Auto ({dataset.defaultYMinMmHg}–{dataset.defaultYMaxMmHg})</option>
                <option value="0-40">0–40 mmHg</option>
                <option value="0-100">0–100 mmHg</option>
                <option value="0-200">0–200 mmHg</option>
                <option value="0-250">0–250 mmHg</option>
              </select>
            </label>

            <div className="flex items-end gap-1.5 lg:col-span-2">
              <button
                type="button"
                onClick={() => setShowEcg((v) => !v)}
                className={`min-h-[44px] flex-1 rounded-lg border px-2 text-[11px] font-semibold cursor-pointer ${
                  showEcg
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                ECG
              </button>
              <button
                type="button"
                onClick={() => setShowResp((v) => !v)}
                className={`min-h-[44px] flex-1 rounded-lg border px-2 text-[11px] font-semibold cursor-pointer ${
                  showResp
                    ? 'border-sky-600 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-300'
                    : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                Resp
              </button>
              <button
                type="button"
                onClick={() => setShowMarkers((v) => !v)}
                className={`min-h-[44px] flex-1 rounded-lg border px-2 text-[11px] font-semibold cursor-pointer ${
                  showMarkers
                    ? 'border-amber-600 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900'
                }`}
              >
                Notes
              </button>
            </div>
          </div>

          {/* Channel Visibility Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Channels:
            </span>
            {dataset.channels.map((ch) => {
              const visible = !hiddenChannels.has(ch.channel);
              return (
                <button
                  key={ch.channel}
                  type="button"
                  onClick={() => toggleChannel(ch.channel)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-opacity cursor-pointer ${
                    visible
                      ? 'border-slate-300 bg-white text-[#0B1F3A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                      : 'border-dashed border-slate-300 bg-slate-50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-950'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: ch.color }}
                  />
                  <span>{ch.label}</span>
                  {visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
              );
            })}
          </div>

          {/* Cath-Lab Polygraph SVG Canvas */}
          <div className="rounded-xl border border-slate-800 bg-[#06101F] p-2 overflow-x-auto">
            <svg
              viewBox={`0 0 ${svgW} ${totalH}`}
              className="w-full min-w-[640px] select-none cursor-crosshair"
              onClick={handleSvgClick}
              role="img"
              aria-label={`Schematic pressure tracing: ${dataset.title}`}
            >
              {/* Pressure Grid Background */}
              <rect
                x={padL}
                y={padT}
                width={plotW}
                height={pressureH}
                fill="#071426"
                stroke="#1E3A5F"
                strokeWidth="1"
              />

              {/* Horizontal Pressure Gridlines */}
              {yTicks.map((val) => {
                const y = pressureToY(val);
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={padL + plotW}
                      y2={y}
                      stroke="#132A47"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {val}
                    </text>
                  </g>
                );
              })}

              {/* Vertical Time Gridlines (every 0.2 s) */}
              {Array.from({ length: Math.ceil(windowDurationSec / 0.2) + 1 }).map((_, idx) => {
                const t = Number((effectivePanSec + idx * 0.2).toFixed(2));
                if (t > windowEndSec + 0.001) return null;
                const x = timeToX(t);
                const isMajor = Math.abs((t * 10) % 10) < 0.01;
                return (
                  <g key={idx}>
                    <line
                      x1={x}
                      y1={padT}
                      x2={x}
                      y2={padT + pressureH + ecgH + respH}
                      stroke={isMajor ? '#1E3A5F' : '#0F223B'}
                      strokeWidth={isMajor ? 1 : 0.6}
                    />
                    {isMajor && (
                      <text
                        x={x}
                        y={totalH - 6}
                        textAnchor="middle"
                        fill="#94A3B8"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {t.toFixed(1)}s
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Cursor Selection Shaded Band */}
              {(() => {
                const xA = timeToX(Math.max(effectivePanSec, Math.min(windowEndSec, cursorASec)));
                const xB = timeToX(Math.max(effectivePanSec, Math.min(windowEndSec, cursorBSec)));
                return (
                  <g>
                    <rect
                      x={Math.min(xA, xB)}
                      y={padT}
                      width={Math.abs(xB - xA)}
                      height={pressureH}
                      fill="#38BDF8"
                      fillOpacity="0.10"
                    />
                    <line x1={xA} y1={padT} x2={xA} y2={padT + pressureH + ecgH + respH} stroke="#38BDF8" strokeWidth="1.3" strokeDasharray="4 2" />
                    <text x={xA + 4} y={padT + 12} fill="#38BDF8" fontSize="10" fontFamily="monospace">A</text>
                    <line x1={xB} y1={padT} x2={xB} y2={padT + pressureH + ecgH + respH} stroke="#F43F5E" strokeWidth="1.3" strokeDasharray="4 2" />
                    <text x={xB + 4} y={padT + 12} fill="#F43F5E" fontSize="10" fontFamily="monospace">B</text>
                  </g>
                );
              })()}

              {/* Pressure Channel Polylines */}
              {visibleChannels.map((ch) => (
                <polyline
                  key={ch.channel}
                  fill="none"
                  stroke={ch.color}
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                  points={buildPolylinePoints(ch.samplesMmHg, pressureToY)}
                />
              ))}

              {/* Clinical Marker Annotations */}
              {showMarkers &&
                dataset.markers
                  .filter((m) => m.timeSec >= effectivePanSec && m.timeSec <= windowEndSec)
                  .map((m, idx) => {
                    const x = timeToX(m.timeSec);
                    return (
                      <g key={`${m.label}_${idx}`}>
                        <line
                          x1={x}
                          y1={padT}
                          x2={x}
                          y2={padT + 26 + idx * 16}
                          stroke="#FBBF24"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                        <rect
                          x={Math.min(x - 4, svgW - 180)}
                          y={padT + 16 + idx * 16}
                          width={172}
                          height={15}
                          rx={3}
                          fill="#0B1F3A"
                          fillOpacity="0.88"
                          stroke="#FBBF24"
                          strokeWidth="0.7"
                        />
                        <text
                          x={Math.min(x + 2, svgW - 174)}
                          y={padT + 27 + idx * 16}
                          fill="#FDE68A"
                          fontSize="9.5"
                          fontFamily="sans-serif"
                        >
                          {m.label}
                        </text>
                      </g>
                    );
                  })}

              {/* ECG Reference Strip */}
              {showEcg && (
                <g>
                  <rect
                    x={padL}
                    y={padT + pressureH + 4}
                    width={plotW}
                    height={ecgH - 6}
                    fill="#04111E"
                    stroke="#132A47"
                  />
                  <text
                    x={padL - 8}
                    y={padT + pressureH + ecgH / 2 + 3}
                    textAnchor="end"
                    fill="#34D399"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    ECG
                  </text>
                  <polyline
                    fill="none"
                    stroke="#34D399"
                    strokeWidth="1.6"
                    points={buildPolylinePoints(
                      dataset.ecgMv,
                      (mv) => padT + pressureH + ecgH - 14 - ((mv + 0.35) / 1.65) * (ecgH - 16)
                    )}
                  />
                </g>
              )}

              {/* Respiratory Reference Strip */}
              {showResp && (
                <g>
                  <rect
                    x={padL}
                    y={padT + pressureH + ecgH + 4}
                    width={plotW}
                    height={respH - 6}
                    fill="#04111E"
                    stroke="#132A47"
                  />
                  <text
                    x={padL - 8}
                    y={padT + pressureH + ecgH + respH / 2 + 3}
                    textAnchor="end"
                    fill="#38BDF8"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    RESP
                  </text>
                  <polyline
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    points={buildPolylinePoints(
                      dataset.respirationSignal,
                      (r) => padT + pressureH + ecgH + respH / 2 - r * ((respH - 16) / 2)
                    )}
                  />
                  <text
                    x={padL + 6}
                    y={padT + pressureH + ecgH + 15}
                    fill="#7DD3FC"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    ↑ Insp / ↓ Exp (End-Exp at trough)
                  </text>
                </g>
              )}

              {/* Y-Axis Unit Label */}
              <text
                x={14}
                y={padT + pressureH / 2}
                transform={`rotate(-90 14 ${padT + pressureH / 2})`}
                textAnchor="middle"
                fill="#94A3B8"
                fontSize="10"
                fontFamily="monospace"
              >
                mmHg
              </text>
            </svg>
          </div>

          {/* Pan & Educational Parameter Sliders */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50 md:grid-cols-4">
            <label className="block text-xs">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Heart Rate</span>
                <span className="font-mono">{heartRateBpm} bpm</span>
              </div>
              <input
                type="range"
                min={45}
                max={140}
                value={heartRateBpm}
                onChange={(e) => setHeartRateBpm(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#9F1239]"
              />
            </label>
            <label className="block text-xs">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Pressure Offset</span>
                <span className="font-mono">{pressureShiftMmHg >= 0 ? `+${pressureShiftMmHg}` : pressureShiftMmHg} mmHg</span>
              </div>
              <input
                type="range"
                min={-15}
                max={30}
                value={pressureShiftMmHg}
                onChange={(e) => setPressureShiftMmHg(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#9F1239]"
              />
            </label>
            <label className="block text-xs">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Respiratory Swing</span>
                <span className="font-mono">{respSwingFactor.toFixed(1)}×</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.0}
                step={0.1}
                value={respSwingFactor}
                onChange={(e) => setRespSwingFactor(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#9F1239]"
              />
            </label>
            <label className="block text-xs">
              <div className="flex justify-between font-medium text-slate-700 dark:text-slate-300">
                <span>Time Pan</span>
                <span className="font-mono">{effectivePanSec.toFixed(2)}s</span>
              </div>
              <input
                type="range"
                min={0}
                max={Math.max(0.01, maxPanSec)}
                step={0.05}
                disabled={maxPanSec === 0}
                value={effectivePanSec}
                onChange={(e) => setPanStartSec(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#0B1F3A] disabled:opacity-40"
              />
            </label>
          </div>

          {/* Cursor Integration & Simultaneous Gradient Readout */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1B30] lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-white">
                <Sliders className="h-3.5 w-3.5 text-[#9F1239]" />
                <span>Interactive Calipers (Click Tracing to Place A / B)</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <label className="block">
                  <span className="text-[11px] text-slate-500">Primary Channel</span>
                  <select
                    value={primaryMeasureChannel}
                    onChange={(e) => setPrimaryMeasureChannel(e.target.value as HaemodynamicPressureChannel)}
                    className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    {dataset.channels.map((c) => (
                      <option key={c.channel} value={c.channel}>
                        {c.channel}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[11px] text-slate-500">Compare Channel</span>
                  <select
                    value={secondaryMeasureChannel}
                    onChange={(e) => setSecondaryMeasureChannel(e.target.value as HaemodynamicPressureChannel | '')}
                    className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option value="">None</option>
                    {dataset.channels.map((c) => (
                      <option key={c.channel} value={c.channel}>
                        {c.channel}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Cursor A: {cursorASec.toFixed(2)}s · Cursor B: {cursorBSec.toFixed(2)}s · Δt = {measurementSummary.dtMs} ms
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-8">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Peak / Trough
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {measurementSummary.primaryStats
                    ? `${measurementSummary.primaryStats.peakMmHg.toFixed(1)} / ${measurementSummary.primaryStats.troughMmHg.toFixed(1)}`
                    : '—'}
                </div>
                <div className="text-[10px] text-slate-500">mmHg ({primaryMeasureChannel || '—'})</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Integrated Mean
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {measurementSummary.primaryStats
                    ? `${measurementSummary.primaryStats.meanMmHg.toFixed(1)} mmHg`
                    : '—'}
                </div>
                <div className="text-[10px] text-slate-500">Trapezoidal A→B</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Pulse Pressure
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {measurementSummary.primaryStats
                    ? `${measurementSummary.primaryStats.pulsePressureMmHg.toFixed(1)} mmHg`
                    : '—'}
                </div>
                <div className="text-[10px] text-slate-500">Peak − Trough</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Mean Gradient
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-[#9F1239] dark:text-rose-400">
                  {measurementSummary.meanGradientMmHg != null
                    ? `${measurementSummary.meanGradientMmHg.toFixed(1)} mmHg`
                    : 'Select 2nd ch'}
                </div>
                <div className="text-[10px] text-slate-500">
                  {measurementSummary.peakToPeakDiffMmHg != null
                    ? `Peak-to-peak: ${measurementSummary.peakToPeakDiffMmHg.toFixed(1)}`
                    : 'Simultaneous Δ'}
                </div>
              </div>
            </div>
          </div>

          {/* Teaching Highlights */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/40">
            <h4 className="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-white">
              Waveform Physiology Summary — {dataset.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {dataset.teachingSummary}
            </p>
            <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-xs text-slate-600 dark:text-slate-300 md:grid-cols-3">
              {dataset.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 dark:border-slate-800 dark:bg-[#0D1B30]"
                >
                  <Activity className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9F1239]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 2: AUTHENTIC PROTECTED CLINICAL MEDIA VIEWER                   */}
      {/* =================================================================== */}
      {mode === 'clinical_media' && clinicalCase && (
        <div className="p-4 space-y-4">
          {/* Mandatory Calibration Safety Lockout Banner */}
          {isQualitativeOnlyClinicalAsset && (
            <div className="flex items-start gap-2.5 rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#9F1239] dark:text-rose-400" />
              <div>
                <div className="font-semibold">
                  Qualitative Waveform Assessment Only — Uncalibrated Clinical Image
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed">
                  Digital pressure (mmHg) and time (ms) measurement cursors are intentionally disabled
                  because pixel-to-mmHg/ms calibration has not been verified for this static recording.
                  Evaluate morphology, simultaneous channel relationships, and clinical context qualitatively.
                </p>
              </div>
            </div>
          )}

          {/* Asset Switcher (for multi-asset same-patient cases) */}
          {clinicalCase.mediaAssets.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {clinicalCase.mediaAssets.map((asset, idx) => (
                <button
                  key={asset.assetId}
                  type="button"
                  onClick={() => setSelectedAssetIdx(idx)}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    selectedAssetIdx === idx
                      ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                      : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  Recording {idx + 1}: {asset.viewLabel}
                </button>
              ))}
            </div>
          )}

          {/* Media Display Controls */}
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <button
              type="button"
              onClick={() => setMediaZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              className="inline-flex min-h-[38px] items-center gap-1 rounded border border-slate-300 bg-white px-2.5 dark:border-slate-700 dark:bg-slate-900 cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-xs">{Math.round(mediaZoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setMediaZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
              className="inline-flex min-h-[38px] items-center gap-1 rounded border border-slate-300 bg-white px-2.5 dark:border-slate-700 dark:bg-slate-900 cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <label className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-500">Contrast</span>
              <input
                type="range"
                min={60}
                max={160}
                value={mediaContrast}
                onChange={(e) => setMediaContrast(Number(e.target.value))}
                className="w-20 accent-[#0B1F3A]"
              />
            </label>
            <label className="flex items-center gap-1.5">
              <span className="text-[11px] text-slate-500">Brightness</span>
              <input
                type="range"
                min={60}
                max={150}
                value={mediaBrightness}
                onChange={(e) => setMediaBrightness(Number(e.target.value))}
                className="w-20 accent-[#0B1F3A]"
              />
            </label>
            <button
              type="button"
              onClick={() => setMediaInvert((v) => !v)}
              className={`min-h-[38px] rounded border px-2.5 text-xs font-semibold cursor-pointer ${
                mediaInvert
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              Invert
            </button>
            <button
              type="button"
              onClick={() => {
                setMediaZoom(1);
                setMediaContrast(100);
                setMediaBrightness(100);
                setMediaInvert(false);
              }}
              className="inline-flex min-h-[38px] items-center gap-1 rounded border border-slate-300 bg-white px-2.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Protected Media Frame */}
          <div className="relative flex min-h-[320px] items-center justify-center overflow-auto rounded-xl border border-slate-800 bg-[#050C17] p-4">
            {streamLoading ? (
              <div className="text-xs text-slate-300">Requesting protected HMAC stream ticket...</div>
            ) : streamError ? (
              <div className="max-w-md text-center space-y-2">
                <Lock className="mx-auto h-6 w-6 text-rose-400" />
                <p className="text-xs text-rose-300">{streamError}</p>
              </div>
            ) : streamUrl && currentAsset ? (
              currentAsset.mediaKind === 'video' ? (
                <video
                  src={streamUrl}
                  controls
                  className="max-h-[480px] rounded"
                  style={{
                    transform: `scale(${mediaZoom})`,
                    filter: `brightness(${mediaBrightness}%) contrast(${mediaContrast}%) ${mediaInvert ? 'invert(1)' : ''}`,
                  }}
                />
              ) : (
                <img
                  src={streamUrl}
                  alt={currentAsset.viewLabel}
                  className="max-h-[520px] w-auto object-contain transition-transform"
                  style={{
                    transform: `scale(${mediaZoom})`,
                    transformOrigin: 'center center',
                    filter: `brightness(${mediaBrightness}%) contrast(${mediaContrast}%) ${mediaInvert ? 'invert(1)' : ''}`,
                  }}
                />
              )
            ) : (
              <div className="text-xs text-slate-400">No media asset selected.</div>
            )}
          </div>

          {/* Asset Metadata Bar */}
          {currentAsset && (
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] dark:border-slate-800 dark:bg-slate-900/50 md:grid-cols-4">
              <div>
                <span className="text-slate-500">Channels:</span>{' '}
                <span className="font-mono font-semibold text-[#0B1F3A] dark:text-slate-200">
                  {currentAsset.pressureChannels.join(', ')}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Simultaneous:</span>{' '}
                <span className="font-semibold">
                  {currentAsset.simultaneousAcquisition ? 'Yes' : 'Single / Sequential'}
                </span>
              </div>
              <div>
                <span className="text-slate-500">ECG / Resp Ref:</span>{' '}
                <span className="font-semibold">
                  {currentAsset.ecgReferenceAvailable ? 'ECG Yes' : 'ECG No'} ·{' '}
                  {currentAsset.respiratoryReferenceAvailable ? 'Resp Yes' : 'Resp No'}
                </span>
              </div>
              <div>
                <span className="text-slate-500">Calibration:</span>{' '}
                <span className="font-mono font-semibold text-[#9F1239] dark:text-rose-400">
                  {currentAsset.calibrationStatus}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
