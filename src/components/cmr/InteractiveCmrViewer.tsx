import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Columns2,
  Eye,
  EyeOff,
  Grid2x2,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Square,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type {
  CardiologyCmrLearnerCaseDoc,
  CmrAnnotation,
  CmrMediaAsset,
  CmrOverlayPoint,
} from '../../types/cmr';
import { CMR_CALIBRATION_LOCKOUT_BANNER } from '../../types/cmr';
import {
  transformCmrSourcePointToViewport,
  transformCmrViewportPointToSource,
} from '../../utils/cmrGovernance';

interface InteractiveCmrViewerProps {
  caseDoc: CardiologyCmrLearnerCaseDoc;
  annotations?: CmrAnnotation[];
  authToken?: string | null;
  authoringMode?: boolean;
  onAddPointAnnotation?: (assetId: string, pointPx: CmrOverlayPoint, asset: CmrMediaAsset) => void;
}

type LayoutMode = 'single' | 'side_by_side' | 'quad';

export const InteractiveCmrViewer: React.FC<InteractiveCmrViewerProps> = ({
  caseDoc,
  annotations = [],
  authToken = null,
  authoringMode = false,
  onAddPointAnnotation,
}) => {
  const [selectedAssetId, setSelectedAssetId] = useState<string>(
    caseDoc.mediaAssets[0]?.assetId || ''
  );
  const [secondaryAssetId, setSecondaryAssetId] = useState<string>(
    caseDoc.mediaAssets[1]?.assetId || caseDoc.mediaAssets[0]?.assetId || ''
  );
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(
    caseDoc.mediaAssets.length > 1 ? 'side_by_side' : 'single'
  );
  const [streamUrls, setStreamUrls] = useState<Record<string, string>>({});
  const [ticketErrors, setTicketErrors] = useState<Record<string, string>>({});

  // Viewer optical controls
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [contrastPct, setContrastPct] = useState(100);
  const [brightnessPct, setBrightnessPct] = useState(100);
  const [invertGrayscale, setInvertGrayscale] = useState(false);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [frameIndexDisplay, setFrameIndexDisplay] = useState(0);

  const primaryVideoRef = useRef<HTMLVideoElement | null>(null);
  const secondaryVideoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedAssetId(caseDoc.mediaAssets[0]?.assetId || '');
    setSecondaryAssetId(caseDoc.mediaAssets[1]?.assetId || caseDoc.mediaAssets[0]?.assetId || '');
    setLayoutMode(caseDoc.mediaAssets.length > 1 ? 'side_by_side' : 'single');
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setContrastPct(100);
    setBrightnessPct(100);
    setInvertGrayscale(false);
  }, [caseDoc.id, caseDoc.mediaAssets]);

  // Request short-lived HMAC streaming tickets for all assets in the selected case
  useEffect(() => {
    let cancelled = false;
    async function loadTickets() {
      const nextUrls: Record<string, string> = {};
      const nextErrors: Record<string, string> = {};
      for (const asset of caseDoc.mediaAssets) {
        try {
          const headers: Record<string, string> = { 'Content-Type': 'application/json' };
          if (authToken) headers.Authorization = `Bearer ${authToken}`;
          const res = await fetch(
            `/api/cardiology/cmr-cases/${encodeURIComponent(caseDoc.id)}/stream-ticket`,
            {
              method: 'POST',
              headers,
              body: JSON.stringify({ assetId: asset.assetId }),
            }
          );
          const data = (await res.json()) as { streamUrl?: string; error?: string };
          if (!res.ok || !data.streamUrl) {
            nextErrors[asset.assetId] =
              data.error || `Protected media blocked (HTTP ${res.status}).`;
          } else {
            nextUrls[asset.assetId] = data.streamUrl;
          }
        } catch (err) {
          nextErrors[asset.assetId] =
            err instanceof Error ? err.message : 'Unable to request CMR streaming ticket.';
        }
      }
      if (!cancelled) {
        setStreamUrls(nextUrls);
        setTicketErrors(nextErrors);
      }
    }
    if (caseDoc.mediaAssets.length > 0) {
      loadTickets();
    }
    return () => {
      cancelled = true;
    };
  }, [caseDoc.id, caseDoc.mediaAssets, authToken]);

  // Sync playback rate across videos
  useEffect(() => {
    if (primaryVideoRef.current) primaryVideoRef.current.playbackRate = playbackRate;
    if (secondaryVideoRef.current) secondaryVideoRef.current.playbackRate = playbackRate;
  }, [playbackRate, layoutMode, selectedAssetId, secondaryAssetId]);

  const primaryAsset = useMemo(
    () => caseDoc.mediaAssets.find((a) => a.assetId === selectedAssetId) || caseDoc.mediaAssets[0],
    [caseDoc.mediaAssets, selectedAssetId]
  );

  const secondaryAsset = useMemo(
    () =>
      caseDoc.mediaAssets.find((a) => a.assetId === secondaryAssetId) ||
      caseDoc.mediaAssets[1] ||
      caseDoc.mediaAssets[0],
    [caseDoc.mediaAssets, secondaryAssetId]
  );

  const togglePlay = () => {
    const videos = [primaryVideoRef.current, secondaryVideoRef.current].filter(
      Boolean
    ) as HTMLVideoElement[];
    if (isPlaying) {
      videos.forEach((v) => v.pause());
      setIsPlaying(false);
    } else {
      videos.forEach((v) => {
        v.play().catch(() => {});
      });
      setIsPlaying(true);
    }
  };

  const stepFrame = (direction: -1 | 1) => {
    const fps = primaryAsset?.fps || 25;
    const delta = direction * (1 / fps);
    [primaryVideoRef.current, secondaryVideoRef.current].forEach((v) => {
      if (!v) return;
      v.pause();
      const nextTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + delta));
      v.currentTime = nextTime;
      setFrameIndexDisplay(Math.round(nextTime * fps));
    });
    setIsPlaying(false);
  };

  const resetOpticalControls = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setContrastPct(100);
    setBrightnessPct(100);
    setInvertGrayscale(false);
    setPlaybackRate(1);
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>, asset: CmrMediaAsset) => {
    if (!authoringMode || !onAddPointAnnotation || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const vx = e.clientX - rect.left;
    const vy = e.clientY - rect.top;
    const srcPt = transformCmrViewportPointToSource({
      viewportX: vx,
      viewportY: vy,
      sourceWidthPx: asset.convertedWidth || 512,
      sourceHeightPx: asset.convertedHeight || 512,
      displayWidthPx: rect.width,
      displayHeightPx: rect.height,
      zoom,
      panX: pan.x,
      panY: pan.y,
    });
    onAddPointAnnotation(asset.assetId, srcPt, asset);
  };

  const filterCss = `contrast(${contrastPct}%) brightness(${brightnessPct}%)${
    invertGrayscale ? ' invert(1)' : ''
  }`;

  const renderPanel = (
    asset: CmrMediaAsset | undefined,
    panelIdx: number,
    videoRef?: React.RefObject<HTMLVideoElement | null>
  ) => {
    if (!asset) {
      return (
        <div className="h-72 rounded-lg border border-dashed border-slate-700 bg-slate-950 flex items-center justify-center text-xs text-slate-400 p-4 text-center">
          No additional CMR sequence attached to this case for panel {panelIdx + 1}.
        </div>
      );
    }

    const url = streamUrls[asset.assetId];
    const err = ticketErrors[asset.assetId];
    const assetAnnotations = annotations.filter((a) => a.assetId === asset.assetId);

    return (
      <div className="rounded-lg border border-slate-800 bg-slate-950 overflow-hidden flex flex-col">
        <div className="px-3 py-2 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-medium text-slate-100">
            {asset.viewLabel}
            <span className="text-sky-400 ml-2 font-mono">{asset.sequenceCode}</span>
          </div>
          <div className="text-slate-400 font-mono tabular-nums">
            {asset.imagingPlane} · {asset.fieldStrengthTesla ? `${asset.fieldStrengthTesla}T` : 'Field unspecified'}
            {asset.isCardiacCycleCine ? ' · Cine' : ' · Static Frame'}
          </div>
        </div>

        <div
          ref={panelIdx === 0 ? stageRef : undefined}
          onClick={(e) => handleStageClick(e, asset)}
          className={`relative h-80 sm:h-96 bg-black overflow-hidden flex items-center justify-center select-none ${
            authoringMode ? 'cursor-crosshair' : ''
          }`}
        >
          {err ? (
            <div className="p-5 text-center max-w-sm space-y-2">
              <AlertTriangle className="w-6 h-6 text-amber-400 mx-auto" />
              <p className="text-xs text-amber-200">{err}</p>
            </div>
          ) : !url ? (
            <div className="text-xs text-slate-400">Authorising protected CMR stream...</div>
          ) : asset.mediaKind === 'video' ? (
            <video
              ref={videoRef}
              src={url}
              autoPlay
              loop
              muted
              playsInline
              onTimeUpdate={(e) => {
                if (panelIdx === 0) {
                  const fps = asset.fps || 25;
                  setFrameIndexDisplay(Math.round(e.currentTarget.currentTime * fps));
                }
              }}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                filter: filterCss,
              }}
              className="max-h-full max-w-full object-contain transition-transform duration-75"
            />
          ) : (
            <img
              src={url}
              alt={asset.viewLabel}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                filter: filterCss,
              }}
              className="max-h-full max-w-full object-contain transition-transform duration-75"
            />
          )}

          {/* Original-coordinate SVG Annotation Overlay */}
          {showAnnotations && assetAnnotations.length > 0 && (
            <svg
              viewBox="0 0 400 320"
              className="pointer-events-none absolute inset-0 w-full h-full"
            >
              {assetAnnotations.map((ann) => {
                const pts = ann.pointsPx.map((p) =>
                  transformCmrSourcePointToViewport({
                    pointPx: p,
                    sourceWidthPx: ann.sourceWidthPx || asset.convertedWidth || 512,
                    sourceHeightPx: ann.sourceHeightPx || asset.convertedHeight || 512,
                    displayWidthPx: 400,
                    displayHeightPx: 320,
                    zoom,
                    panX: pan.x,
                    panY: pan.y,
                  })
                );
                if (!pts.length) return null;
                return (
                  <g key={ann.id}>
                    {pts.length > 1 && (
                      <polyline
                        points={pts.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2"
                      />
                    )}
                    <circle cx={pts[0].x} cy={pts[0].y} r="5" fill="#f59e0b" stroke="#090d16" strokeWidth="1.5" />
                    <text
                      x={pts[0].x + 8}
                      y={pts[0].y - 6}
                      fill="#fef08a"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {ann.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          {/* Anatomical slice vs cardiac-cycle frame indicator */}
          <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between text-[11px] font-mono text-slate-300 bg-slate-950/80 px-2.5 py-1 rounded">
            <span>Slice: {asset.anatomicalSlicePosition}</span>
            <span className="tabular-nums">
              {asset.isCardiacCycleCine
                ? `Cardiac Frame ~${frameIndexDisplay}${asset.frameCount ? ` / ${asset.frameCount}` : ''}`
                : 'Static Single Frame (Not a Cine)'}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-100 p-4 space-y-4">
      {/* Calibration Honesty Banner */}
      {!caseDoc.hasVerifiedSpatialCalibration && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/50 px-3.5 py-2.5 text-xs text-amber-200 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold tracking-wide text-amber-100">
              {CMR_CALIBRATION_LOCKOUT_BANNER}
            </div>
            <div className="text-amber-200/90 mt-0.5">
              Absolute millimetre calipers, calibrated volumetry, and quantitative mapping extraction are locked for this asset because verified DICOM/NIfTI physical spacing metadata is absent. Native DICOM/NIfTI rendering is not supported; browser playback uses converted H.264 MP4 / PNG / JPEG teaching files.
            </div>
          </div>
        </div>
      )}

      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="min-h-10 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => stepFrame(-1)}
            className="min-h-10 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1"
            title="Previous cardiac frame"
          >
            <SkipBack className="w-3.5 h-3.5" />
            -1f
          </button>
          <button
            type="button"
            onClick={() => stepFrame(1)}
            className="min-h-10 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1"
            title="Next cardiac frame"
          >
            +1f
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <select
            aria-label="Playback speed"
            value={playbackRate}
            onChange={(e) => setPlaybackRate(Number(e.target.value))}
            className="min-h-10 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-100 px-2.5 tabular-nums"
          >
            <option value={0.25}>0.25×</option>
            <option value={0.5}>0.5×</option>
            <option value={0.75}>0.75×</option>
            <option value={1}>1.0×</option>
            <option value={1.5}>1.5×</option>
          </select>

          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))))}
            className="min-h-10 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
            className="min-h-10 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setInvertGrayscale((v) => !v)}
            className={`min-h-10 px-2.5 py-1.5 rounded-lg text-xs border ${
              invertGrayscale
                ? 'bg-sky-700 border-sky-500 text-white'
                : 'bg-slate-800 border-slate-700 text-slate-200'
            }`}
          >
            Invert
          </button>
          <button
            type="button"
            onClick={() => setShowAnnotations((v) => !v)}
            className="min-h-10 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1"
          >
            {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            Overlays
          </button>
          <button
            type="button"
            onClick={resetOpticalControls}
            className="min-h-10 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Layout Selector */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLayoutMode('single')}
            className={`min-h-10 px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-1 ${
              layoutMode === 'single' ? 'bg-sky-700 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Square className="w-3.5 h-3.5" />
            1-Up
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('side_by_side')}
            className={`min-h-10 px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-1 ${
              layoutMode === 'side_by_side' ? 'bg-sky-700 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
            2-Up
          </button>
          <button
            type="button"
            onClick={() => setLayoutMode('quad')}
            className={`min-h-10 px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-1 ${
              layoutMode === 'quad' ? 'bg-sky-700 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <Grid2x2 className="w-3.5 h-3.5" />
            4-Panel
          </button>
        </div>
      </div>

      {/* Window / Level Sliders & Asset Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <label className="flex flex-col gap-1 text-slate-300">
          <span>Active Acquisition ({caseDoc.mediaAssets.length} available)</span>
          <select
            value={selectedAssetId}
            onChange={(e) => setSelectedAssetId(e.target.value)}
            className="min-h-10 rounded-lg bg-slate-900 border border-slate-700 px-2.5 text-slate-100"
          >
            {caseDoc.mediaAssets.map((a) => (
              <option key={a.assetId} value={a.assetId}>
                {a.viewLabel} ({a.sequenceCode} · {a.imagingPlane})
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-slate-300">
          <span className="tabular-nums">Window Contrast: {contrastPct}%</span>
          <input
            type="range"
            min={50}
            max={200}
            value={contrastPct}
            onChange={(e) => setContrastPct(Number(e.target.value))}
            className="accent-sky-500 h-8"
          />
        </label>
        <label className="flex flex-col gap-1 text-slate-300">
          <span className="tabular-nums">Level Brightness: {brightnessPct}%</span>
          <input
            type="range"
            min={50}
            max={180}
            value={brightnessPct}
            onChange={(e) => setBrightnessPct(Number(e.target.value))}
            className="accent-sky-500 h-8"
          />
        </label>
      </div>

      {/* Viewport Panels */}
      {layoutMode === 'single' && renderPanel(primaryAsset, 0, primaryVideoRef)}

      {layoutMode === 'side_by_side' && (
        <div className="space-y-2">
          {!caseDoc.samePatientMultiSequenceConfirmed && caseDoc.mediaAssets.length > 1 && (
            <div className="text-xs text-amber-300 bg-amber-950/60 border border-amber-700/50 rounded px-3 py-1.5">
              Same-patient multi-sequence linkage is NOT confirmed for this case — treat panels as independent teaching views.
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {renderPanel(primaryAsset, 0, primaryVideoRef)}
            {renderPanel(secondaryAsset, 1, secondaryVideoRef)}
          </div>
        </div>
      )}

      {layoutMode === 'quad' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <React.Fragment key={i}>
              {renderPanel(
                caseDoc.mediaAssets[i],
                i,
                i === 0 ? primaryVideoRef : i === 1 ? secondaryVideoRef : undefined
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Metadata & Provenance Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 border-t border-slate-800 pt-2.5">
        <span className="flex items-center gap-1.5">
          <Maximize2 className="w-3 h-3 text-slate-500" />
          Zoom: {Math.round(zoom * 100)}% · Same-patient multi-sequence confirmed:{' '}
          {caseDoc.samePatientMultiSequenceConfirmed ? 'Yes' : 'Single view / unlinked'}
        </span>
        <span>{caseDoc.preSubmissionLicenceNote}</span>
      </div>
    </div>
  );
};
