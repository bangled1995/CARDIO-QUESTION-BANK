import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Columns2,
  Contrast,
  Info,
  Maximize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { AngioAnnotation, AngioMediaAsset } from '../../types/angiography';
import {
  filterNonSpoilerAngioAnnotations,
  projectNormalizedAngioCoord,
} from '../../utils/angioGovernance';

interface InteractiveAngioViewerProps {
  caseId: string;
  assets: AngioMediaAsset[];
  annotations?: AngioAnnotation[];
  showDiagnosticAnnotations?: boolean;
  authToken?: string;
  title?: string;
  onSelectCoordForAdmin?: (coord: { xNorm: number; yNorm: number; assetId: string; currentTimeSec: number }) => void;
}

const SPEED_OPTIONS = [0.25, 0.5, 0.75, 1, 1.5, 2] as const;

export const InteractiveAngioViewer: React.FC<InteractiveAngioViewerProps> = ({
  caseId,
  assets,
  annotations = [],
  showDiagnosticAnnotations = false,
  authToken,
  title,
  onSelectCoordForAdmin,
}) => {
  const [activeAssetIdx, setActiveAssetIdx] = useState(0);
  const [compareMode, setCompareMode] = useState(false);
  const [compareRightIdx, setCompareRightIdx] = useState(1);

  const [streamUrls, setStreamUrls] = useState<Record<string, string>>({});
  const [streamError, setStreamError] = useState<string | null>(null);
  const [loadingStream, setLoadingStream] = useState(false);

  // Playback & visual adjustments
  const [isPlaying, setIsPlaying] = useState(false);
  const [loop, setLoop] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [grayscale, setGrayscale] = useState(false);
  const [showDisplaySettings, setShowDisplaySettings] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaSurfaceRef = useRef<HTMLDivElement | null>(null);

  const activeAsset = assets[activeAssetIdx] || assets[0];
  const compareRightAsset = assets[compareRightIdx] || assets[1] || assets[0];

  useEffect(() => {
    setActiveAssetIdx(0);
    setCompareRightIdx(assets.length > 1 ? 1 : 0);
    setCompareMode(assets.length > 1 && assets.some((a) => a.stageTag === 'post_pci'));
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCurrentTime(0);
    setIsPlaying(false);
  }, [caseId, assets]);

  // Fetch short-lived HMAC streaming tickets for visible assets
  useEffect(() => {
    let cancelled = false;
    const fetchTickets = async () => {
      if (!assets.length) return;
      setLoadingStream(true);
      setStreamError(null);
      try {
        const nextMap: Record<string, string> = {};
        for (const asset of assets) {
          const headers: Record<string, string> = { 'Content-Type': 'application/json' };
          if (authToken) headers.Authorization = `Bearer ${authToken}`;
          const res = await fetch(`/api/cardiology/angio-cases/${encodeURIComponent(caseId)}/stream-ticket`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ assetId: asset.assetId }),
          });
          if (!res.ok) {
            const errBody = (await res.json().catch(() => ({}))) as { error?: string };
            throw new Error(errBody.error || `Protected media access denied (HTTP ${res.status}).`);
          }
          const data = (await res.json()) as { streamUrl: string };
          nextMap[asset.assetId] = data.streamUrl;
        }
        if (!cancelled) setStreamUrls(nextMap);
      } catch (err) {
        if (!cancelled) {
          setStreamError(err instanceof Error ? err.message : 'Unable to stream clinical angiography asset.');
        }
      } finally {
        if (!cancelled) setLoadingStream(false);
      }
    };
    void fetchTickets();
    return () => {
      cancelled = true;
    };
  }, [caseId, assets, authToken]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed]);

  const togglePlay = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  }, []);

  const stepFrame = useCallback(
    (deltaFrames: number) => {
      const vid = videoRef.current;
      if (!vid) return;
      vid.pause();
      setIsPlaying(false);
      const fps = activeAsset?.fps && activeAsset.fps > 0 ? activeAsset.fps : 15;
      const stepSec = deltaFrames / fps;
      const target = Math.max(0, Math.min(vid.duration || duration || 0, vid.currentTime + stepSec));
      vid.currentTime = target;
      setCurrentTime(target);
    },
    [activeAsset?.fps, duration]
  );

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setBrightness(100);
    setContrast(100);
    setGrayscale(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
    }
  }, []);

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void containerRef.current.requestFullscreen();
    }
  };

  // Keyboard shortcuts when viewer is focused
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.code === 'ArrowRight') {
      e.preventDefault();
      stepFrame(1);
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      stepFrame(-1);
    } else if (e.key === 'l' || e.key === 'L') {
      setLoop((v) => !v);
    } else if (e.key === 'r' || e.key === 'R') {
      resetView();
    } else if (e.key === '+' || e.key === '=') {
      setZoom((z) => Math.min(4, Number((z + 0.25).toFixed(2))));
    } else if (e.key === '-') {
      setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
    } else if (e.key === 'f' || e.key === 'F') {
      handleFullscreen();
    }
  };

  const visibleAnnotations = useMemo(() => {
    const base = showDiagnosticAnnotations
      ? annotations
      : filterNonSpoilerAngioAnnotations(annotations);
    return base.filter((ann) => {
      if (ann.assetId !== activeAsset?.assetId) return false;
      if (ann.startTimeSec !== undefined && currentTime < ann.startTimeSec) return false;
      if (ann.endTimeSec !== undefined && currentTime > ann.endTimeSec) return false;
      return true;
    });
  }, [annotations, showDiagnosticAnnotations, activeAsset?.assetId, currentTime]);

  const filterCss = `brightness(${brightness}%) contrast(${contrast}%)${grayscale ? ' grayscale(100%)' : ''}`;

  const handleSurfaceClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSelectCoordForAdmin || !activeAsset || !mediaSurfaceRef.current) return;
    const rect = mediaSurfaceRef.current.getBoundingClientRect();
    const xNorm = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const yNorm = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    onSelectCoordForAdmin({
      xNorm: Number(xNorm.toFixed(4)),
      yNorm: Number(yNorm.toFixed(4)),
      assetId: activeAsset.assetId,
      currentTimeSec: Number(currentTime.toFixed(2)),
    });
  };

  const renderMediaPane = (asset: AngioMediaAsset, isPrimary: boolean) => {
    const url = streamUrls[asset.assetId];
    return (
      <div className="relative bg-black rounded-lg overflow-hidden border border-slate-800 flex flex-col">
        <div className="px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
          <div className="flex items-center gap-2">
            <span
              data-testid="angio-provenance-label"
              className="px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-700/70 text-[10px] font-semibold text-emerald-200"
            >
              Clinical recording
            </span>
            <span className="font-semibold text-white">{asset.viewLabel}</span>
          </div>
          <span className="font-mono text-slate-400">
            {asset.projectionCode.replace('_', ' ')} · {asset.mediaKind === 'video' ? 'Cine Loop' : 'Static Frame'}
          </span>
        </div>

        <div
          ref={isPrimary ? mediaSurfaceRef : undefined}
          className="relative aspect-square max-h-[460px] w-full flex items-center justify-center overflow-hidden bg-black select-none cursor-grab active:cursor-grabbing"
          onClick={isPrimary ? handleSurfaceClick : undefined}
          onMouseDown={(e) => {
            if (zoom <= 1) return;
            setDragging(true);
            dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
          }}
          onMouseMove={(e) => {
            if (!dragging) return;
            setPan({
              x: dragStartRef.current.panX + (e.clientX - dragStartRef.current.x),
              y: dragStartRef.current.panY + (e.clientY - dragStartRef.current.y),
            });
          }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
        >
          {loadingStream && !url ? (
            <div className="text-xs text-slate-400">Authenticating protected clinical media stream...</div>
          ) : streamError ? (
            <div className="p-4 text-center text-xs text-amber-300 max-w-sm">
              <AlertTriangle className="w-5 h-5 mx-auto mb-1.5" />
              {streamError}
            </div>
          ) : url ? (
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              {asset.mediaKind === 'video' ? (
                <video
                  ref={isPrimary ? videoRef : undefined}
                  src={url}
                  loop={loop}
                  muted
                  playsInline
                  controls={!isPrimary}
                  style={{ filter: filterCss }}
                  onTimeUpdate={(e) => isPrimary && setCurrentTime(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) => {
                    if (isPrimary) {
                      setDuration(e.currentTarget.duration || asset.durationSec || 0);
                      e.currentTarget.playbackRate = speed;
                    }
                  }}
                  onPlay={() => isPrimary && setIsPlaying(true)}
                  onPause={() => isPrimary && setIsPlaying(false)}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <img
                  src={url}
                  alt={asset.viewLabel}
                  style={{ filter: filterCss }}
                  className="max-h-full max-w-full object-contain pointer-events-none"
                  draggable={false}
                />
              )}

              {/* Normalized [0..1] Annotation Overlay SVG */}
              {isPrimary && visibleAnnotations.length > 0 && (
                <svg
                  viewBox="0 0 1000 1000"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                >
                  {visibleAnnotations.map((ann) => {
                    const p = projectNormalizedAngioCoord(ann.xNorm, ann.yNorm, 1000, 1000);
                    const p2 =
                      ann.x2Norm !== undefined && ann.y2Norm !== undefined
                        ? projectNormalizedAngioCoord(ann.x2Norm, ann.y2Norm, 1000, 1000)
                        : null;
                    const color = ann.color || '#f43f5e';
                    return (
                      <g key={ann.id}>
                        {ann.kind === 'region_box' && p2 ? (
                          <rect
                            x={Math.min(p.x, p2.x)}
                            y={Math.min(p.y, p2.y)}
                            width={Math.abs(p2.x - p.x)}
                            height={Math.abs(p2.y - p.y)}
                            fill="rgba(244,63,94,0.12)"
                            stroke={color}
                            strokeWidth="4"
                          />
                        ) : p2 ? (
                          <line
                            x1={p.x}
                            y1={p.y}
                            x2={p2.x}
                            y2={p2.y}
                            stroke={color}
                            strokeWidth="4"
                          />
                        ) : (
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="16"
                            fill="rgba(244,63,94,0.22)"
                            stroke={color}
                            strokeWidth="4"
                          />
                        )}
                        <rect
                          x={Math.min(820, p.x + 14)}
                          y={Math.max(12, p.y - 24)}
                          width={Math.max(90, ann.label.length * 10 + 18)}
                          height={28}
                          rx={6}
                          fill="rgba(15,23,42,0.88)"
                          stroke={color}
                          strokeWidth="2"
                        />
                        <text
                          x={Math.min(820, p.x + 22)}
                          y={Math.max(30, p.y - 6)}
                          fill="#ffffff"
                          fontSize="16"
                          fontWeight="700"
                        >
                          {ann.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>
          ) : null}
        </div>
      </div>
    );
  };

  if (!activeAsset) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
        No clinical angiography media assets attached to this case.
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="bg-slate-950 rounded-xl border border-slate-800 p-4 text-slate-100 space-y-3 focus:outline-none focus:ring-2 focus:ring-rose-500"
    >
      {/* Top Bar — Projection & Calibration State Always Visible */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-white">
            {title || 'Coronary Angiography Viewer'} ·{' '}
            <span className="font-mono text-rose-300">
              {activeAsset.viewLabel} ({activeAsset.projectionCode.replace('_', ' ')})
            </span>
          </div>
          <div className="text-[11px] text-slate-400">
            {activeAsset.calibrationStatus === 'verified'
              ? `Calibrated (${activeAsset.mmPerPixel} mm/px)`
              : 'Uncalibrated clinical media — qualitative visual assessment only'}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {assets.length > 1 && (
            <>
              {assets.map((a, idx) => (
                <button
                  key={a.assetId}
                  type="button"
                  onClick={() => {
                    setActiveAssetIdx(idx);
                    setCompareMode(false);
                  }}
                  className={`min-h-[36px] px-2.5 py-1 rounded text-xs font-semibold border transition ${
                    !compareMode && activeAssetIdx === idx
                      ? 'bg-rose-600 border-rose-500 text-white'
                      : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {a.stageTag === 'pre_pci'
                    ? 'Pre-PCI'
                    : a.stageTag === 'post_pci'
                    ? 'Post-PCI'
                    : `View ${idx + 1}`}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCompareMode((v) => !v)}
                className={`min-h-[36px] px-2.5 py-1 rounded text-xs font-semibold border flex items-center gap-1 ${
                  compareMode
                    ? 'bg-sky-600 border-sky-500 text-white'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                Side-by-Side
              </button>
            </>
          )}
        </div>
      </div>

      {/* Media Viewport(s) */}
      <div className={compareMode && assets.length > 1 ? 'grid grid-cols-1 md:grid-cols-2 gap-3' : ''}>
        {renderMediaPane(activeAsset, true)}
        {compareMode && assets.length > 1 && renderMediaPane(compareRightAsset, false)}
      </div>

      {/* Video Transport Controls */}
      {activeAsset.mediaKind === 'video' && (
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-300 w-12">
              {currentTime.toFixed(2)}s
            </span>
            <input
              type="range"
              min={0}
              max={duration || activeAsset.durationSec || 5}
              step={0.04}
              value={currentTime}
              onChange={(e) => {
                const t = Number(e.target.value);
                setCurrentTime(t);
                if (videoRef.current) videoRef.current.currentTime = t;
              }}
              className="flex-1 accent-rose-500 h-2 cursor-pointer"
              aria-label="Cine loop timeline scrubber"
            />
            <span className="text-[11px] font-mono text-slate-400 w-12 text-right">
              {(duration || activeAsset.durationSec || 0).toFixed(2)}s
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                className="min-h-[44px] min-w-[44px] px-3.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                title="Play / Pause (Space)"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => stepFrame(-1)}
                aria-label="Step back one frame"
                className="min-h-[44px] min-w-[44px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                title="Step Back 1 Frame (Left Arrow)"
              >
                <SkipBack className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepFrame(1)}
                aria-label="Step forward one frame"
                className="min-h-[44px] min-w-[44px] px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                title="Step Forward 1 Frame (Right Arrow)"
              >
                <SkipForward className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setLoop((v) => !v)}
                className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold border flex items-center gap-1 ${
                  loop
                    ? 'bg-slate-800 border-emerald-500/60 text-emerald-300'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
                title="Toggle Loop (L)"
              >
                <Repeat className="w-3.5 h-3.5" aria-hidden="true" /> Loop
              </button>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            Approximate seek disclosure: browser HTML5 video scrubbing uses keyframe-approximate timing (~1/{Math.round(activeAsset.fps || 15)}s steps) rather than DICOM cine frame-accurate counters.
          </div>
        </div>
      )}

      {/* Short Primary Zoom & Display Settings Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Zoom out angiography"
              className="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="Zoom Out (-)"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-mono w-12 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(4, Number((z + 0.25).toFixed(2))))}
              aria-label="Zoom in angiography"
              className="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="Zoom In (+)"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={resetView}
              className="min-h-[40px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="Reset View (R)"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Reset
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-expanded={showDisplaySettings}
              onClick={() => setShowDisplaySettings((v) => !v)}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold border inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                showDisplaySettings || brightness !== 100 || contrast !== 100 || grayscale
                  ? 'bg-rose-600/20 border-rose-500 text-rose-200'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Display settings</span>
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Toggle angiography full screen"
              className="min-h-[40px] min-w-[40px] rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="Fullscreen (F)"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Collapsible Display Settings (Speed, Grayscale, Brightness, Contrast) */}
        {showDisplaySettings && (
          <div className="border-t border-slate-800 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {activeAsset.mediaKind === 'video' && (
                <div className="flex items-center gap-1">
                  <span className="text-slate-400 mr-1">Speed:</span>
                  {SPEED_OPTIONS.map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpeed(sp)}
                      className={`min-h-[32px] px-2 rounded text-[11px] font-mono font-semibold ${
                        speed === sp
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => setGrayscale((v) => !v)}
                className={`min-h-[32px] px-3 rounded-lg text-xs font-semibold border ${
                  grayscale
                    ? 'bg-slate-700 border-slate-400 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                Grayscale: {grayscale ? 'On' : 'Off'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-1.5 text-slate-300">
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Brightness {brightness}%</span>
                <input
                  type="range"
                  min={50}
                  max={160}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-20 accent-amber-400"
                  aria-label="Brightness adjustment"
                />
              </label>
              <label className="flex items-center gap-1.5 text-slate-300">
                <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contrast {contrast}%</span>
                <input
                  type="range"
                  min={50}
                  max={180}
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-20 accent-sky-400"
                  aria-label="Contrast adjustment"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Keyboard Shortcuts Footer */}
      <div className="text-[11px] text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
        <span>Shortcuts (click viewer first):</span>
        <span><kbd className="px-1 bg-slate-800 rounded">Space</kbd> Play/Pause</span>
        <span><kbd className="px-1 bg-slate-800 rounded">←/→</kbd> Step</span>
        <span><kbd className="px-1 bg-slate-800 rounded">L</kbd> Loop</span>
        <span><kbd className="px-1 bg-slate-800 rounded">+/-</kbd> Zoom</span>
        <span><kbd className="px-1 bg-slate-800 rounded">R</kbd> Reset</span>
        <span><kbd className="px-1 bg-slate-800 rounded">F</kbd> Fullscreen</span>
      </div>
    </div>
  );
};
