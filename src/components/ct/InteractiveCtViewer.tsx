import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Lock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import { CT_DISPLAY_WINDOW_PRESETS } from '../../data/ctCurriculum';
import {
  CT_CALIBRATION_LOCKOUT_BANNER,
  type CardiologyCtLearnerCaseDoc,
  type CtDisplayWindowPreset,
} from '../../types/ct';
import { transformCtSourcePointToViewport } from '../../utils/ctGovernance';

interface InteractiveCtViewerProps {
  caseDoc: CardiologyCtLearnerCaseDoc;
  adminAuthToken?: string | null;
  isAdminPreview?: boolean;
}

interface SavedCtViewerPrefs {
  windowPreset: CtDisplayWindowPreset;
  zoom: number;
  showAnnotations: boolean;
}

function loadViewerPrefs(): SavedCtViewerPrefs {
  try {
    const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.ctViewerSettings);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedCtViewerPrefs>;
      return {
        windowPreset: parsed.windowPreset || 'coronary_cta',
        zoom: typeof parsed.zoom === 'number' ? Math.min(3, Math.max(0.75, parsed.zoom)) : 1,
        showAnnotations: parsed.showAnnotations !== false,
      };
    }
  } catch {
    // ignore storage read errors
  }
  return { windowPreset: 'coronary_cta', zoom: 1, showAnnotations: true };
}

export const InteractiveCtViewer: React.FC<InteractiveCtViewerProps> = ({
  caseDoc,
  adminAuthToken,
  isAdminPreview = false,
}) => {
  const initialPrefs = useMemo(() => loadViewerPrefs(), []);
  const [activeAssetIndex, setActiveAssetIndex] = useState<number>(0);
  const [windowPreset, setWindowPreset] = useState<CtDisplayWindowPreset>(initialPrefs.windowPreset);
  const [zoom, setZoom] = useState<number>(initialPrefs.zoom);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOrigin, setDragOrigin] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showAnnotations, setShowAnnotations] = useState<boolean>(initialPrefs.showAnnotations);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [streamError, setStreamError] = useState<string | null>(null);
  const [loadingStream, setLoadingStream] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeAsset = caseDoc.mediaAssets[activeAssetIndex] || caseDoc.mediaAssets[0];

  useEffect(() => {
    setActiveAssetIndex(0);
    setPan({ x: 0, y: 0 });
  }, [caseDoc.id]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.ctViewerSettings,
        JSON.stringify({ windowPreset, zoom, showAnnotations })
      );
    } catch {
      // ignore storage write errors
    }
  }, [windowPreset, zoom, showAnnotations]);

  useEffect(() => {
    if (!activeAsset) return;
    let cancelled = false;
    setLoadingStream(true);
    setStreamError(null);
    setStreamUrl(null);

    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (adminAuthToken) {
      headers.Authorization = `Bearer ${adminAuthToken}`;
    }

    fetch(`/api/cardiology/ct-cases/${encodeURIComponent(caseDoc.id)}/stream-ticket`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ assetId: activeAsset.assetId }),
    })
      .then(async (res) => {
        const data = (await res.json()) as { streamUrl?: string; error?: string };
        if (!res.ok || !data.streamUrl) {
          throw new Error(data.error || `Unable to stream CT asset (HTTP ${res.status}).`);
        }
        if (!cancelled) {
          setStreamUrl(data.streamUrl);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setStreamError(err instanceof Error ? err.message : 'Protected CT stream unavailable.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingStream(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeAsset?.assetId, caseDoc.id, adminAuthToken]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, streamUrl]);

  const activeWindowSpec = useMemo(
    () => CT_DISPLAY_WINDOW_PRESETS.find((w) => w.id === windowPreset) || CT_DISPLAY_WINDOW_PRESETS[0],
    [windowPreset]
  );

  const visibleAnnotations = useMemo(() => {
    if (!showAnnotations || !activeAsset) return [];
    return caseDoc.nonSpoilerAnnotations.filter((a) => a.assetId === activeAsset.assetId);
  }, [showAnnotations, caseDoc.nonSpoilerAnnotations, activeAsset]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const resetViewport = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setWindowPreset('coronary_cta');
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
      {/* Header & Asset Switcher */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
              {caseDoc.caseCode}
            </span>
            {isAdminPreview && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200">
                Admin Preview (Unpublished Draft)
              </span>
            )}
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
            {caseDoc.learnerSafeTitle}
          </h3>
        </div>

        {caseDoc.mediaAssets.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {caseDoc.mediaAssets.map((asset, idx) => (
              <button
                key={asset.assetId}
                type="button"
                onClick={() => {
                  setActiveAssetIndex(idx);
                  setPan({ x: 0, y: 0 });
                }}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  idx === activeAssetIndex
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {asset.viewLabel}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Calibration Lockout Disclosure */}
      {!caseDoc.hasVerifiedSpatialHuCalibration && (
        <div className="px-4 py-2 bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-800/60 flex items-center gap-2 text-xs font-medium text-amber-900 dark:text-amber-200">
          <Lock className="w-3.5 h-3.5 shrink-0" />
          <span>
            {CT_CALIBRATION_LOCKOUT_BANNER} Pixel calliper and quantitative HU density ROI tools are intentionally locked out on uncalibrated educational media.
          </span>
        </div>
      )}

      {/* Toolbar */}
      <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {CT_DISPLAY_WINDOW_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setWindowPreset(preset.id)}
              className={`px-2.5 py-1 rounded border font-medium transition-colors ${
                windowPreset === preset.id
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              title={preset.clinicalPurpose}
            >
              {preset.label.split(' (')[0]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, Math.round((z - 0.25) * 100) / 100))}
            className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Zoom out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="tabular-nums font-mono text-slate-600 dark:text-slate-300 w-11 text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3, Math.round((z + 0.25) * 100) / 100))}
            className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Zoom in"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setShowAnnotations((s) => !s)}
            className="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1"
          >
            {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Markers</span>
          </button>
          <button
            type="button"
            onClick={resetViewport}
            className="p-1.5 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="Reset zoom, pan & window"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Protected Canvas / Viewport */}
      <div
        className="relative bg-black min-h-[340px] max-h-[520px] flex items-center justify-center overflow-hidden select-none"
        onMouseDown={(e) => {
          if (zoom <= 1) return;
          setIsDragging(true);
          setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }}
        onMouseMove={(e) => {
          if (!isDragging) return;
          setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
        }}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {loadingStream && (
          <div className="text-xs text-slate-300">Authorising protected Cardiac CT stream...</div>
        )}
        {streamError && (
          <div className="p-6 text-center max-w-md space-y-2">
            <AlertTriangle className="w-6 h-6 text-amber-400 mx-auto" />
            <div className="text-sm font-medium text-white">Protected Clinical CT Stream Blocked</div>
            <p className="text-xs text-slate-300">{streamError}</p>
          </div>
        )}
        {!loadingStream && !streamError && streamUrl && activeAsset && (
          <div
            className="relative"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              filter: activeWindowSpec.displayFilterCss,
              transition: isDragging ? 'none' : 'transform 120ms ease-out',
            }}
          >
            {activeAsset.mediaKind === 'video' ? (
              <video
                ref={videoRef}
                src={streamUrl}
                autoPlay
                loop
                muted
                playsInline
                controls={false}
                className="max-h-[480px] w-auto object-contain"
              />
            ) : (
              <img
                src={streamUrl}
                alt={caseDoc.learnerSafeTitle}
                draggable={false}
                className="max-h-[480px] w-auto object-contain"
              />
            )}

            {visibleAnnotations.length > 0 && (
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox={`0 0 ${activeAsset.convertedWidth || 512} ${activeAsset.convertedHeight || 512}`}
              >
                {visibleAnnotations.map((ann) =>
                  ann.pointsPx.map((pt, i) => {
                    const mapped = transformCtSourcePointToViewport({
                      pointPx: pt,
                      sourceWidthPx: ann.sourceWidthPx || activeAsset.convertedWidth || 512,
                      sourceHeightPx: ann.sourceHeightPx || activeAsset.convertedHeight || 512,
                      displayWidthPx: activeAsset.convertedWidth || 512,
                      displayHeightPx: activeAsset.convertedHeight || 512,
                    });
                    return (
                      <g key={`${ann.id}-${i}`}>
                        <circle cx={mapped.x} cy={mapped.y} r="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="2" />
                        <text x={mapped.x + 10} y={mapped.y + 4} fill="#f8fafc" fontSize="13" fontWeight="600">
                          {ann.label}
                        </text>
                      </g>
                    );
                  })
                )}
              </svg>
            )}
          </div>
        )}

        {/* Cine playback bar for 4D CT loops */}
        {activeAsset?.mediaKind === 'video' && streamUrl && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate-950/85 border border-slate-700 rounded-lg px-3 py-1.5 flex items-center gap-3 text-xs text-slate-100">
            <button type="button" onClick={togglePlay} className="flex items-center gap-1 font-medium">
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <div className="flex items-center gap-1">
              {[0.5, 1, 1.5].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setPlaybackRate(r)}
                  className={`px-1.5 py-0.5 rounded text-[11px] tabular-nums ${
                    playbackRate === r ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {r}x
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Metadata & Honest Licence Footer */}
      <div className="px-4 py-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-slate-600 dark:text-slate-400">
          <span>
            <strong>View:</strong> {activeAsset?.reconstructionView} •{' '}
            <strong>Protocol:</strong> {activeAsset?.acquisitionMode} •{' '}
            <strong>Region:</strong> {activeAsset?.anatomicalRegion}
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Protected Opaque Stream (120s Ticket)
          </span>
        </div>
        <p className="text-slate-700 dark:text-slate-300">{caseDoc.clinicalContext}</p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          <strong>Disclosure:</strong> {caseDoc.scenarioDisclosure} • {caseDoc.preSubmissionLicenceNote}
        </p>
      </div>
    </div>
  );
};
