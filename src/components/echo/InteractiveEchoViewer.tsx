import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  Check,
  Eye,
  EyeOff,
  Flag,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Redo2,
  Repeat,
  RotateCcw,
  Ruler,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Trash2,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ECHO_MODALITY_LABELS,
  ECHO_TEST_FIXTURE_BANNER,
  type EchoAnnotation,
  type EchoCardiacCycleMarker,
  type EchoDatasetReferenceMeasurements,
  type EchoMeasurementOverlay,
  type EchoMeasurementTool,
  type EchoMediaAsset,
  type EchoPoint2D,
  type EchoSegmentationContour,
  type EchoViewerAdjustments,
} from '../../types/echo';
import {
  CLINICAL_CALIBRATION_UNAVAILABLE_LABEL,
  computeEchoMeasurementValue,
  computeNextPlaybackStep,
  getVisibleEchoAnnotations,
  isQuantitativeClinicalTool,
  screenToMediaPoint,
  validateEchoCalibrationForTool,
} from '../../utils/echoCalibrationAndMeasurements';
import { echoMediaCache } from '../../utils/echoMediaCache';
import type { EchoCaliperHandoffPayload } from '../../types/echoMeasurements';

const PLAYBACK_SPEEDS = [0.25, 0.5, 0.75, 1, 1.5, 2] as const;

const TOOL_CATALOG: {
  id: EchoMeasurementTool;
  label: string;
  shortHint: string;
  multiPoint: boolean;
  fixedPoints?: number;
}[] = [
  { id: 'point', label: 'Point', shortHint: 'Click 1 point', multiPoint: false, fixedPoints: 1 },
  { id: 'distance', label: 'Distance', shortHint: 'Click 2 points', multiPoint: false, fixedPoints: 2 },
  { id: 'angle', label: 'Angle', shortHint: 'Click 3 points (arm-vertex-arm)', multiPoint: false, fixedPoints: 3 },
  { id: 'polygon', label: 'Polygon / Area', shortHint: 'Click 3+ pts, then Finish', multiPoint: true },
  { id: 'area', label: 'Area Trace', shortHint: 'Click 3+ pts, then Finish', multiPoint: true },
  { id: 'freehand', label: 'Freehand Trace', shortHint: 'Click 3+ pts, then Finish', multiPoint: true },
  { id: 'endocardial_border', label: 'Endocardial Border', shortHint: 'Click 3+ border pts, then Finish', multiPoint: true },
  { id: 'time_interval', label: 'Time Interval', shortHint: 'Click 2 horizontal points', multiPoint: false, fixedPoints: 2 },
  { id: 'velocity', label: 'Velocity', shortHint: 'Click 1 spectral peak', multiPoint: false, fixedPoints: 1 },
  { id: 'doppler_envelope', label: 'Doppler Envelope', shortHint: 'Click 3+ envelope pts, then Finish', multiPoint: true },
  { id: 'ed_frame_marker', label: 'Mark End-Diastole', shortHint: 'Marks active frame as ED', multiPoint: false, fixedPoints: 0 },
  { id: 'es_frame_marker', label: 'Mark End-Systole', shortHint: 'Marks active frame as ES', multiPoint: false, fixedPoints: 0 },
];

export interface InteractiveEchoViewerProps {
  assets: EchoMediaAsset[];
  annotations?: EchoAnnotation[];
  referenceMeasurements?: EchoMeasurementOverlay[];
  referenceCycleMarkers?: EchoCardiacCycleMarker[];
  datasetReferenceMeasurements?: EchoDatasetReferenceMeasurements;
  segmentationContours?: EchoSegmentationContour[];
  learnerMode?: boolean;
  answerSubmitted?: boolean;
  authToken?: string;
  caseIdForCacheScope?: string;
  onMeasurementsChange?: (measurements: EchoMeasurementOverlay[]) => void;
  onCycleMarkersChange?: (markers: EchoCardiacCycleMarker[]) => void;
  onSendMeasurementToCalculator?: (handoff: EchoCaliperHandoffPayload) => void;
}

type MultiViewMode = 'single' | 'dual' | 'quad';

function formatTimeSec(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00.00';
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, '0')}:${rem.toFixed(2).padStart(5, '0')}`;
}

export function InteractiveEchoViewer({
  assets,
  annotations = [],
  referenceMeasurements = [],
  referenceCycleMarkers = [],
  datasetReferenceMeasurements,
  segmentationContours = [],
  learnerMode = true,
  answerSubmitted = false,
  authToken,
  caseIdForCacheScope,
  onMeasurementsChange,
  onCycleMarkersChange,
  onSendMeasurementToCalculator,
}: InteractiveEchoViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const [selectedAssetIndex, setSelectedAssetIndex] = useState(0);
  const [viewMode, setViewMode] = useState<MultiViewMode>('single');
  const [syncClockPlayback, setSyncClockPlayback] = useState(false);

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [loopEnabled, setLoopEnabled] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Visual adjustments (strictly reversible, never mutates source)
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const panOriginRef = useRef<{ startX: number; startY: number; panX: number; panY: number } | null>(null);
  const [adjustments, setAdjustments] = useState<EchoViewerAdjustments>({
    brightness: 100,
    contrast: 100,
    grayscale: false,
  });
  const [showVisualControls, setShowVisualControls] = useState(false);
  const [showMeasurementsPanel, setShowMeasurementsPanel] = useState(false);

  // Measurement & overlay state
  const [activeTool, setActiveTool] = useState<EchoMeasurementTool | null>(null);
  const [draftPoints, setDraftPoints] = useState<EchoPoint2D[]>([]);
  const [measurements, setMeasurements] = useState<EchoMeasurementOverlay[]>([]);
  const [redoStack, setRedoStack] = useState<EchoMeasurementOverlay[]>([]);
  const [cycleMarkers, setCycleMarkers] = useState<EchoCardiacCycleMarker[]>([]);
  const [irregularRhythmNote, setIrregularRhythmNote] = useState('');
  const [showMeasurements, setShowMeasurements] = useState(true);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [showSpecialistReferences, setShowSpecialistReferences] = useState(false);
  const [toolFeedback, setToolFeedback] = useState<string | null>(null);

  // Media resolution & error state (bounded LRU cache + AbortController)
  const [resolvedUrls, setResolvedUrls] = useState<Record<string, string>>({});
  const [mediaErrors, setMediaErrors] = useState<Record<string, string>>({});
  const [loadingAssetIds, setLoadingAssetIds] = useState<Record<string, boolean>>({});

  const safeIndex = assets.length > 0 ? Math.min(selectedAssetIndex, assets.length - 1) : 0;
  const activeAsset: EchoMediaAsset | undefined = assets[safeIndex];

  // Reset active asset index & abort stale loads when case switches
  useEffect(() => {
    setSelectedAssetIndex(0);
    setCurrentFrameIndex(0);
    setCurrentTimeSec(0);
    setIsPlaying(false);
    setDraftPoints([]);
    setToolFeedback(null);
    return () => {
      echoMediaCache.abortAllLoads();
    };
  }, [caseIdForCacheScope]);

  // Determine which assets are visible in current layout
  const visibleAssets = useMemo(() => {
    if (assets.length === 0) return [];
    if (viewMode === 'single') return [assets[safeIndex]];
    if (viewMode === 'dual') {
      const pair = [assets[safeIndex]];
      const second = assets[(safeIndex + 1) % assets.length];
      if (second && second.assetId !== assets[safeIndex].assetId) pair.push(second);
      return pair;
    }
    return assets.slice(0, 4);
  }, [assets, safeIndex, viewMode]);

  // Resolve ONLY currently visible assets:
  // - Cine videos use short-lived single-asset HMAC streaming tickets for genuine native <video>
  //   HTTP Range (206 Partial Content) streaming (never downloading entire MP4s into Blob memory
  //   and never placing Firebase ID tokens into media URLs).
  // - Static images use the bounded LRU echoMediaCache.
  useEffect(() => {
    const controller = new AbortController();
    visibleAssets.forEach((asset) => {
      if (asset.mediaKind === 'indexed_frame_sequence') {
        return;
      }
      if (asset.mediaUrl.startsWith('data:')) {
        setResolvedUrls((prev) =>
          prev[asset.assetId] === asset.mediaUrl ? prev : { ...prev, [asset.assetId]: asset.mediaUrl }
        );
        return;
      }

      if (asset.mediaKind === 'cine_video' && asset.mediaUrl.startsWith('/api/cardiology/echo-assets/')) {
        setLoadingAssetIds((prev) => ({ ...prev, [asset.assetId]: true }));
        const headers: Record<string, string> = {};
        if (authToken) {
          headers.Authorization = `Bearer ${authToken}`;
        }
        fetch(`/api/cardiology/echo-assets/${encodeURIComponent(asset.assetId)}/stream-ticket`, {
          method: 'POST',
          headers,
          signal: controller.signal,
        })
          .then(async (res) => {
            const data = await res.json();
            if (!res.ok || !data.streamUrl) {
              throw new Error(data.error || `Streaming ticket denied (HTTP ${res.status}).`);
            }
            if (controller.signal.aborted) return;
            setResolvedUrls((prev) => ({ ...prev, [asset.assetId]: data.streamUrl }));
            setMediaErrors((prev) => {
              if (!prev[asset.assetId]) return prev;
              const next = { ...prev };
              delete next[asset.assetId];
              return next;
            });
          })
          .catch((err) => {
            if (controller.signal.aborted) return;
            setMediaErrors((prev) => ({
              ...prev,
              [asset.assetId]:
                err instanceof Error ? err.message : 'Unable to stream echocardiography video.',
            }));
          })
          .finally(() => {
            if (!controller.signal.aborted) {
              setLoadingAssetIds((prev) => ({ ...prev, [asset.assetId]: false }));
            }
          });
        return;
      }

      setLoadingAssetIds((prev) => ({ ...prev, [asset.assetId]: true }));
      echoMediaCache
        .loadAssetUrl(asset.assetId, asset.mediaUrl, {
          authToken,
          signal: controller.signal,
        })
        .then((url) => {
          if (controller.signal.aborted) return;
          setResolvedUrls((prev) => ({ ...prev, [asset.assetId]: url }));
          setMediaErrors((prev) => {
            if (!prev[asset.assetId]) return prev;
            const next = { ...prev };
            delete next[asset.assetId];
            return next;
          });
        })
        .catch((err) => {
          if (controller.signal.aborted) return;
          setMediaErrors((prev) => ({
            ...prev,
            [asset.assetId]:
              err instanceof Error ? err.message : 'Media asset could not be loaded.',
          }));
        })
        .finally(() => {
          if (!controller.signal.aborted) {
            setLoadingAssetIds((prev) => ({ ...prev, [asset.assetId]: false }));
          }
        });
    });

    return () => {
      controller.abort();
    };
  }, [visibleAssets, authToken]);

  // Sync duration when active asset changes
  useEffect(() => {
    if (!activeAsset) return;
    setCurrentFrameIndex(0);
    setCurrentTimeSec(0);
    setDurationSec(activeAsset.durationSec || 0);
    setIsPlaying(false);
    setDraftPoints([]);
    setToolFeedback(null);
  }, [activeAsset?.assetId]);

  // Indexed frame sequence playback loop (deterministic verified cadence)
  useEffect(() => {
    if (!activeAsset || activeAsset.mediaKind !== 'indexed_frame_sequence' || !isPlaying) {
      return;
    }
    const frames = activeAsset.indexedFrames || [];
    if (frames.length <= 1) return;

    const baseMsPerFrame = activeAsset.calibration.verifiedMsPerFrame || 50;
    const intervalMs = Math.max(12, Math.round(baseMsPerFrame / playbackSpeed));

    const timer = window.setInterval(() => {
      setCurrentFrameIndex((prev) => {
        const next = prev + 1;
        if (next >= frames.length) {
          if (!loopEnabled) {
            setIsPlaying(false);
            return prev;
          }
          setCurrentTimeSec((frames[0]?.timestampMs ?? 0) / 1000);
          return 0;
        }
        setCurrentTimeSec((frames[next]?.timestampMs ?? 0) / 1000);
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [activeAsset, isPlaying, playbackSpeed, loopEnabled]);

  // Keep HTML5 <video> elements synchronized with playback speed, loop, and play/pause
  useEffect(() => {
    visibleAssets.forEach((asset) => {
      const video = videoRefs.current[asset.assetId];
      if (!video) return;
      video.playbackRate = playbackSpeed;
      video.loop = loopEnabled;
      const shouldPlay =
        isPlaying && (asset.assetId === activeAsset?.assetId || syncClockPlayback);
      if (shouldPlay && video.paused) {
        video.play().catch(() => {
          // Autoplay/browser decode rejection handled gracefully
        });
      } else if (!shouldPlay && !video.paused) {
        video.pause();
      }
    });
  }, [visibleAssets, activeAsset?.assetId, isPlaying, playbackSpeed, loopEnabled, syncClockPlayback]);

  // Fullscreen listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlayPause = useCallback(() => {
    if (!activeAsset || activeAsset.mediaKind === 'static_image') return;
    setIsPlaying((prev) => !prev);
  }, [activeAsset]);

  const handleRestart = useCallback(() => {
    if (!activeAsset) return;
    setCurrentFrameIndex(0);
    setCurrentTimeSec(0);
    const targets = syncClockPlayback ? visibleAssets : [activeAsset];
    targets.forEach((a) => {
      const v = videoRefs.current[a.assetId];
      if (v) v.currentTime = 0;
    });
  }, [activeAsset, syncClockPlayback, visibleAssets]);

  const handleStepFrame = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeAsset || activeAsset.mediaKind === 'static_image') return;
      setIsPlaying(false);
      const step = computeNextPlaybackStep({
        asset: activeAsset,
        direction,
        currentFrameIndex,
        currentTimeSec,
      });
      setCurrentFrameIndex(step.nextFrameIndex);
      setCurrentTimeSec(step.nextTimeSec);
      const targets = syncClockPlayback ? visibleAssets : [activeAsset];
      targets.forEach((a) => {
        const v = videoRefs.current[a.assetId];
        if (v) v.currentTime = step.nextTimeSec;
      });
    },
    [activeAsset, currentFrameIndex, currentTimeSec, syncClockPlayback, visibleAssets]
  );

  const handleTimelineScrub = useCallback(
    (value: number) => {
      if (!activeAsset) return;
      if (activeAsset.mediaKind === 'indexed_frame_sequence' && activeAsset.indexedFrames?.length) {
        const idx = Math.max(0, Math.min(activeAsset.indexedFrames.length - 1, Math.round(value)));
        setCurrentFrameIndex(idx);
        setCurrentTimeSec((activeAsset.indexedFrames[idx]?.timestampMs ?? 0) / 1000);
        return;
      }
      setCurrentTimeSec(value);
      const targets = syncClockPlayback ? visibleAssets : [activeAsset];
      targets.forEach((a) => {
        const v = videoRefs.current[a.assetId];
        if (v) v.currentTime = value;
      });
    },
    [activeAsset, syncClockPlayback, visibleAssets]
  );

  const resetViewTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const resetVisualAdjustments = useCallback(() => {
    setAdjustments({ brightness: 100, contrast: 100, grayscale: false });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Keyboard shortcuts (Space, Left/Right, R, L, F, 0) when focus is not inside an input/textarea
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!activeAsset) return;
      if (e.code === 'Space') {
        if (activeAsset.mediaKind !== 'static_image') {
          e.preventDefault();
          togglePlayPause();
        }
      } else if (e.key === 'ArrowLeft') {
        if (activeAsset.mediaKind !== 'static_image') {
          e.preventDefault();
          handleStepFrame('prev');
        }
      } else if (e.key === 'ArrowRight') {
        if (activeAsset.mediaKind !== 'static_image') {
          e.preventDefault();
          handleStepFrame('next');
        }
      } else if (e.key.toLowerCase() === 'r') {
        handleRestart();
      } else if (e.key.toLowerCase() === 'l') {
        setLoopEnabled((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === '0') {
        resetViewTransform();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAsset, togglePlayPause, handleStepFrame, handleRestart, toggleFullscreen, resetViewTransform]);

  const commitMeasurement = useCallback(
    (tool: EchoMeasurementTool, points: EchoPoint2D[]) => {
      if (!activeAsset) return;
      const computed = computeEchoMeasurementValue({
        tool,
        points,
        calibration: activeAsset.calibration,
        frameIndex:
          activeAsset.frameTimingMode === 'indexed_frames' ? currentFrameIndex : undefined,
        timestampMs: Math.round(currentTimeSec * 1000),
      });

      if (isQuantitativeClinicalTool(tool) && !computed.calibrated) {
        setToolFeedback(computed.calibrationNotice || CLINICAL_CALIBRATION_UNAVAILABLE_LABEL);
        setDraftPoints([]);
        return;
      }

      const overlay: EchoMeasurementOverlay = {
        id: `meas_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
        assetId: activeAsset.assetId,
        tool,
        label: `${TOOL_CATALOG.find((t) => t.id === tool)?.label || tool} #${measurements.length + 1}`,
        points,
        frameIndex:
          activeAsset.frameTimingMode === 'indexed_frames' ? currentFrameIndex : undefined,
        timestampMs: Math.round(currentTimeSec * 1000),
        computed,
        authorRole: 'learner',
        createdAtIso: new Date().toISOString(),
      };

      const nextList = [...measurements, overlay];
      setMeasurements(nextList);
      setRedoStack([]);
      setDraftPoints([]);
      setToolFeedback(`Recorded: ${computed.displayLabel}`);
      onMeasurementsChange?.(nextList);
    },
    [activeAsset, currentFrameIndex, currentTimeSec, measurements, onMeasurementsChange]
  );

  const handleMarkCardiacCycle = useCallback(
    (phase: 'end_diastole' | 'end_systole') => {
      if (!activeAsset) return;
      const timestampMs = Math.round(currentTimeSec * 1000);
      const marker: EchoCardiacCycleMarker = {
        id: `cyc_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
        assetId: activeAsset.assetId,
        phase,
        label:
          phase === 'end_diastole'
            ? `Learner End-Diastole (${activeAsset.frameTimingMode === 'indexed_frames' ? `Frame ${currentFrameIndex + 1}` : `${timestampMs} ms`})`
            : `Learner End-Systole (${activeAsset.frameTimingMode === 'indexed_frames' ? `Frame ${currentFrameIndex + 1}` : `${timestampMs} ms`})`,
        frameIndex:
          activeAsset.frameTimingMode === 'indexed_frames' ? currentFrameIndex : undefined,
        timestampMs,
        irregularRhythmNote: irregularRhythmNote.trim() || undefined,
        authorRole: 'learner',
      };
      const next = [...cycleMarkers, marker];
      setCycleMarkers(next);
      setToolFeedback(`Marked ${marker.label}`);
      onCycleMarkersChange?.(next);
    },
    [activeAsset, currentFrameIndex, currentTimeSec, irregularRhythmNote, cycleMarkers, onCycleMarkersChange]
  );

  const handleSelectTool = (tool: EchoMeasurementTool) => {
    if (!activeAsset) return;
    if (tool === 'ed_frame_marker') {
      handleMarkCardiacCycle('end_diastole');
      return;
    }
    if (tool === 'es_frame_marker') {
      handleMarkCardiacCycle('end_systole');
      return;
    }
    if (activeTool === tool) {
      setActiveTool(null);
      setDraftPoints([]);
      setToolFeedback(null);
      return;
    }
    const calCheck = validateEchoCalibrationForTool(activeAsset.calibration, tool);
    if (!calCheck.allowed) {
      setActiveTool(null);
      setDraftPoints([]);
      setToolFeedback(calCheck.reason || CLINICAL_CALIBRATION_UNAVAILABLE_LABEL);
      return;
    }
    setActiveTool(tool);
    setDraftPoints([]);
    const spec = TOOL_CATALOG.find((t) => t.id === tool);
    setToolFeedback(spec ? `${spec.label} active: ${spec.shortHint}` : null);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activeAsset || !stageRef.current) return;

    // If no measurement tool is active and zoom > 1, allow drag panning
    if (!activeTool) {
      if (zoom > 1) {
        setIsPanning(true);
        panOriginRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          panX: pan.x,
          panY: pan.y,
        };
      }
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;

    const mediaPt = screenToMediaPoint(screenX, screenY, {
      baseWidth: rect.width,
      baseHeight: rect.height,
      mediaWidth: activeAsset.widthPx,
      mediaHeight: activeAsset.heightPx,
      zoom,
      panX: pan.x,
      panY: pan.y,
    });

    const spec = TOOL_CATALOG.find((t) => t.id === activeTool);
    if (!spec) return;

    const nextPoints = [...draftPoints, mediaPt];

    if (!spec.multiPoint && spec.fixedPoints && nextPoints.length >= spec.fixedPoints) {
      commitMeasurement(activeTool, nextPoints.slice(0, spec.fixedPoints));
    } else {
      setDraftPoints(nextPoints);
      setToolFeedback(
        `${spec.label}: ${nextPoints.length} point${nextPoints.length === 1 ? '' : 's'} placed${
          spec.multiPoint ? ' — click "Finish trace" when complete.' : ''
        }`
      );
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPanning || !panOriginRef.current) return;
    const dx = e.clientX - panOriginRef.current.startX;
    const dy = e.clientY - panOriginRef.current.startY;
    setPan({
      x: panOriginRef.current.panX + dx,
      y: panOriginRef.current.panY + dy,
    });
  };

  const handleStagePointerUp = () => {
    setIsPanning(false);
    panOriginRef.current = null;
  };

  const handleUndo = () => {
    if (measurements.length === 0) return;
    const last = measurements[measurements.length - 1];
    const next = measurements.slice(0, -1);
    setMeasurements(next);
    setRedoStack((prev) => [...prev, last]);
    onMeasurementsChange?.(next);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const restored = redoStack[redoStack.length - 1];
    const next = [...measurements, restored];
    setMeasurements(next);
    setRedoStack((prev) => prev.slice(0, -1));
    onMeasurementsChange?.(next);
  };

  const handleDeleteMeasurement = (id: string) => {
    const next = measurements.filter((m) => m.id !== id);
    setMeasurements(next);
    onMeasurementsChange?.(next);
  };

  const handleResetMeasurements = () => {
    setMeasurements([]);
    setRedoStack([]);
    setDraftPoints([]);
    setToolFeedback('All learner measurement overlays cleared.');
    onMeasurementsChange?.([]);
  };

  const handleHandoffToCalculator = (m: EchoMeasurementOverlay) => {
    if (!onSendMeasurementToCalculator || !activeAsset || !m.computed.calibrated) return;
    let value: number | undefined;
    let unit: EchoCaliperHandoffPayload['unit'] | undefined;

    if (typeof m.computed.distanceMm === 'number') {
      value = m.computed.distanceMm;
      unit = 'mm';
    } else if (typeof m.computed.areaCm2 === 'number') {
      value = m.computed.areaCm2;
      unit = 'cm2';
    } else if (typeof m.computed.vtiCm === 'number') {
      value = m.computed.vtiCm;
      unit = 'cm';
    } else if (typeof m.computed.peakVelocityMs === 'number') {
      value = m.computed.peakVelocityMs;
      unit = 'm/s';
    } else if (typeof m.computed.timeIntervalMs === 'number') {
      value = m.computed.timeIntervalMs;
      unit = 'ms';
    } else if (typeof m.computed.angleDegrees === 'number') {
      value = m.computed.angleDegrees;
      unit = 'deg';
    }
    if (value === undefined || !unit) return;

    const payload: EchoCaliperHandoffPayload = {
      handoffId: `handoff_${m.id}_${Date.now()}`,
      sourceCaseId: caseIdForCacheScope || activeAsset.assetId,
      sourceAssetId: activeAsset.assetId,
      imagingView: activeAsset.view,
      modality: activeAsset.modality,
      tool: m.tool,
      frameIndex: m.frameIndex,
      timestampMs: m.timestampMs,
      coordinatesPx: m.points,
      calibrationReference:
        activeAsset.calibration.calibrationSource || 'Verified region calibration',
      calibrationVerified: activeAsset.calibration.verificationStatus === 'verified',
      measurementOrigin:
        m.authorRole === 'specialist' ? 'specialist_confirmed' : 'learner_caliper',
      authorRole: m.authorRole,
      validationStatus: activeAsset.isSoftwareTestFixture
        ? 'software_fixture_verified'
        : m.authorRole === 'specialist'
        ? 'specialist_validated'
        : 'unvalidated_learner_trace',
      value,
      unit,
      secondaryMetrics: {
        peakVelocityMs: m.computed.peakVelocityMs,
        vtiCm: m.computed.vtiCm,
        peakGradientMmHg: m.computed.peakGradientMmHg,
        meanGradientMmHg: m.computed.meanGradientMmHg,
        timeIntervalMs: m.computed.timeIntervalMs,
        areaCm2: m.computed.areaCm2,
      },
      label: m.label,
      createdAtIso: new Date().toISOString(),
    };
    onSendMeasurementToCalculator(payload);
    setToolFeedback(`Sent "${m.label}" (${m.computed.displayLabel}) to Calculation Laboratory.`);
  };

  const adjustmentsActive =
    adjustments.brightness !== 100 || adjustments.contrast !== 100 || adjustments.grayscale;

  const isDopplerModality =
    activeAsset?.modality === 'Colour_Doppler' ||
    activeAsset?.modality === 'PW_Doppler' ||
    activeAsset?.modality === 'CW_Doppler' ||
    activeAsset?.modality === 'Tissue_Doppler';

  const visibleAnnotations = useMemo(() => {
    if (!activeAsset) return [];
    return getVisibleEchoAnnotations({
      annotations,
      asset: activeAsset,
      currentFrameIndex:
        activeAsset.frameTimingMode === 'indexed_frames' ? currentFrameIndex : undefined,
      currentTimeMs: Math.round(currentTimeSec * 1000),
      learnerMode,
      answerSubmitted,
      annotationsVisible: showAnnotations,
    });
  }, [
    activeAsset,
    annotations,
    currentFrameIndex,
    currentTimeSec,
    learnerMode,
    answerSubmitted,
    showAnnotations,
  ]);

  const activeAssetMeasurements = useMemo(() => {
    if (!activeAsset) return [];
    const learnerItems = measurements.filter((m) => m.assetId === activeAsset.assetId);
    const refItems =
      (!learnerMode || answerSubmitted) && showSpecialistReferences
        ? referenceMeasurements.filter((m) => m.assetId === activeAsset.assetId)
        : [];
    return [...learnerItems, ...refItems];
  }, [
    activeAsset,
    measurements,
    referenceMeasurements,
    learnerMode,
    answerSubmitted,
    showSpecialistReferences,
  ]);

  const activeAssetCycleMarkers = useMemo(() => {
    if (!activeAsset) return [];
    const learnerItems = cycleMarkers.filter((c) => c.assetId === activeAsset.assetId);
    const refItems =
      (!learnerMode || answerSubmitted) && showSpecialistReferences
        ? referenceCycleMarkers.filter((c) => c.assetId === activeAsset.assetId)
        : [];
    return [...learnerItems, ...refItems];
  }, [
    activeAsset,
    cycleMarkers,
    referenceCycleMarkers,
    learnerMode,
    answerSubmitted,
    showSpecialistReferences,
  ]);

  if (!activeAsset) {
    return (
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center">
        <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
          No echocardiography media loaded
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Select a verified clinical case once published or open a labelled Phase 4A software test fixture.
        </p>
      </div>
    );
  }

  const filterCss = `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%)${
    adjustments.grayscale ? ' grayscale(100%)' : ''
  }`;

  const isCalibrated = activeAsset.calibration.verificationStatus === 'verified';
  const showFixtureBanner = Boolean(activeAsset.isSoftwareTestFixture);

  return (
    <div
      ref={containerRef}
      className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
    >
      {/* Prominent Non-Clinical Software Test Fixture Disclosure Banner */}
      {showFixtureBanner && (
        <div
          role="status"
          className="bg-amber-50 dark:bg-amber-950/70 border-b border-amber-300 dark:border-amber-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-950 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>{ECHO_TEST_FIXTURE_BANNER}</span>
          </div>
          <span className="text-[11px] font-mono text-amber-800 dark:text-amber-300">
            Deterministic geometric software verification target
          </span>
        </div>
      )}

      {/* Top Metadata & Layout Strip (Zero-pill discipline) */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 dark:bg-[#091426]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white truncate">
              {activeAsset.neutralLabel}
            </p>
            <span
              data-testid="echo-provenance-label"
              className={`rounded border px-2 py-0.5 text-[11px] font-semibold shrink-0 ${
                showFixtureBanner
                  ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                  : 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              }`}
            >
              {showFixtureBanner ? 'Simulated fixture' : 'Clinical recording'}
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            {activeAsset.view} · {ECHO_MODALITY_LABELS[activeAsset.modality]}
            {activeAsset.mediaKind !== 'static_image' && (
              <>
                {' · '}
                <span className="font-mono tabular-nums text-[#0B1F3A] dark:text-slate-200">
                  {activeAsset.frameTimingMode === 'indexed_frames' && activeAsset.verifiedFrameCount
                    ? `Frame ${currentFrameIndex + 1}/${activeAsset.verifiedFrameCount}`
                    : `${formatTimeSec(currentTimeSec)} / ${formatTimeSec(durationSec)}`}
                </span>
              </>
            )}{' '}
            ·{' '}
            {isCalibrated ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                Calibrated ({activeAsset.calibration.regions.length} verified region
                {activeAsset.calibration.regions.length === 1 ? '' : 's'})
              </span>
            ) : (
              <span className="text-amber-700 dark:text-amber-400 font-semibold">
                Uncalibrated — {CLINICAL_CALIBRATION_UNAVAILABLE_LABEL}
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {assets.length > 1 && (
            <div className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-white dark:bg-[#0D1B30]">
              {(
                [
                  { id: 'single', label: '1-View' },
                  { id: 'dual', label: '2-View' },
                  ...(assets.length >= 3 ? [{ id: 'quad', label: '4-View' }] : []),
                ] as { id: MultiViewMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className={`px-2.5 min-h-[36px] text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === m.id
                      ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {viewMode !== 'single' && (
            <button
              type="button"
              onClick={() => setSyncClockPlayback((p) => !p)}
              className={`px-2.5 min-h-[36px] text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                syncClockPlayback
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] dark:bg-[#9F1239] dark:border-[#9F1239]'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 inline mr-1.5" aria-hidden="true" />
              {syncClockPlayback ? 'Clock-Aligned Sync: On' : 'Clock-Aligned Sync: Off'}
            </button>
          )}

          <button
            type="button"
            aria-expanded={showMeasurementsPanel}
            onClick={() => setShowMeasurementsPanel((v) => !v)}
            className={`px-2.5 min-h-[36px] text-xs font-medium rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
              showMeasurementsPanel || activeTool
                ? 'border-[#9F1239] text-[#9F1239] dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/30'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Ruler className="w-3.5 h-3.5 inline mr-1.5" aria-hidden="true" />
            Measurements{measurements.length > 0 ? ` (${measurements.length})` : ''}
          </button>

          <button
            type="button"
            aria-expanded={showVisualControls}
            onClick={() => setShowVisualControls((v) => !v)}
            className={`px-2.5 min-h-[36px] text-xs font-medium rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
              adjustmentsActive || showVisualControls
                ? 'border-[#9F1239] text-[#9F1239] dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/30'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 inline mr-1.5" aria-hidden="true" />
            Display settings{adjustmentsActive ? ' (Adjusted)' : ''}
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
            className="px-2.5 min-h-[36px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Multi-view physiological sync honesty notice */}
      {viewMode !== 'single' && syncClockPlayback && (
        <div className="px-4 py-1.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
          {visibleAssets.every((a) => a.physiologicallySynchronized)
            ? 'Validated ECG-gated physiological timing alignment active.'
            : 'Playback-clock alignment only — clips are NOT physiologically ECG-synchronized (no validated R-wave timing reference).'}
        </div>
      )}

      {/* Uncalibrated media safety notice */}
      {!isCalibrated && (
        <div className="px-4 py-2 bg-amber-50/80 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            <strong>{CLINICAL_CALIBRATION_UNAVAILABLE_LABEL}:</strong> Visual inspection, frame
            review, and qualitative point/annotation tools remain enabled. Quantitative clinical
            measurements (mm, cm, cm², ms, m/s, VTI) are disabled because verified physical
            calibration metadata is absent.
          </span>
        </div>
      )}

      {/* Visual adjustments warning for Doppler */}
      {adjustmentsActive && isDopplerModality && (
        <div className="px-4 py-1.5 bg-rose-50 dark:bg-rose-950/50 border-b border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 flex items-center justify-between gap-2">
          <span>
            Visual display adjustments active (Brightness {adjustments.brightness}% · Contrast{' '}
            {adjustments.contrast}%{adjustments.grayscale ? ' · Grayscale' : ''}) — may distort
            Colour/Spectral Doppler interpretation. Original media is unaltered.
          </span>
          <button
            type="button"
            onClick={resetVisualAdjustments}
            className="underline font-semibold whitespace-nowrap cursor-pointer"
          >
            Reset Display
          </button>
        </div>
      )}

      {/* Collapsible Visual Display Adjustments Panel */}
      {showVisualControls && (
        <div className="px-4 py-3 bg-slate-50 dark:bg-[#0A1629] border-b border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
          <label className="text-xs text-slate-700 dark:text-slate-300 flex flex-col gap-1">
            <span>
              Brightness:{' '}
              <span className="font-mono tabular-nums font-semibold">{adjustments.brightness}%</span>
            </span>
            <input
              type="range"
              min={50}
              max={150}
              step={5}
              value={adjustments.brightness}
              onChange={(e) =>
                setAdjustments((prev) => ({ ...prev, brightness: Number(e.target.value) }))
              }
              className="accent-[#9F1239]"
            />
          </label>
          <label className="text-xs text-slate-700 dark:text-slate-300 flex flex-col gap-1">
            <span>
              Contrast:{' '}
              <span className="font-mono tabular-nums font-semibold">{adjustments.contrast}%</span>
            </span>
            <input
              type="range"
              min={50}
              max={150}
              step={5}
              value={adjustments.contrast}
              onChange={(e) =>
                setAdjustments((prev) => ({ ...prev, contrast: Number(e.target.value) }))
              }
              className="accent-[#9F1239]"
            />
          </label>
          <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer min-h-[44px]">
            <input
              type="checkbox"
              checked={adjustments.grayscale}
              onChange={(e) =>
                setAdjustments((prev) => ({ ...prev, grayscale: e.target.checked }))
              }
              className="rounded border-slate-300 accent-[#9F1239]"
            />
            <span>Grayscale view (reversible)</span>
          </label>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={resetVisualAdjustments}
              className="px-3 min-h-[36px] text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Reset Display
            </button>
          </div>
        </div>
      )}

      {/* Main Viewport Stage (1-view, 2-view, or 4-view grid) */}
      <div
        className={`bg-[#050A14] p-3 grid gap-3 ${
          viewMode === 'single'
            ? 'grid-cols-1'
            : viewMode === 'dual'
            ? 'grid-cols-1 md:grid-cols-2'
            : 'grid-cols-1 md:grid-cols-2'
        }`}
      >
        {visibleAssets.map((asset) => {
          const isPrimary = asset.assetId === activeAsset.assetId;
          const errText = mediaErrors[asset.assetId];
          const isLoading = loadingAssetIds[asset.assetId];
          const resolvedUrl =
            asset.mediaKind === 'indexed_frame_sequence'
              ? asset.indexedFrames?.[
                  Math.min(currentFrameIndex, (asset.indexedFrames?.length || 1) - 1)
                ]?.dataUrl || asset.mediaUrl
              : resolvedUrls[asset.assetId] || asset.mediaUrl;

          return (
            <div
              key={asset.assetId}
              onClick={() => {
                if (!isPrimary) {
                  const idx = assets.findIndex((a) => a.assetId === asset.assetId);
                  if (idx >= 0) setSelectedAssetIndex(idx);
                }
              }}
              className={`relative rounded-lg overflow-hidden border ${
                isPrimary
                  ? 'border-sky-500/60'
                  : 'border-slate-800 hover:border-slate-600 cursor-pointer'
              } bg-black`}
            >
              {viewMode !== 'single' && (
                <div className="px-2.5 py-1 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-300">
                  <span className="truncate font-medium">{asset.neutralLabel}</span>
                  <span className="font-mono text-slate-400 shrink-0 ml-2">
                    {isPrimary ? 'Active' : 'Click to focus'}
                  </span>
                </div>
              )}

              <div
                ref={isPrimary ? stageRef : undefined}
                onPointerDown={isPrimary ? handleStagePointerDown : undefined}
                onPointerMove={isPrimary ? handleStagePointerMove : undefined}
                onPointerUp={isPrimary ? handleStagePointerUp : undefined}
                onPointerLeave={isPrimary ? handleStagePointerUp : undefined}
                className={`relative w-full aspect-[16/10] overflow-hidden select-none ${
                  isPrimary && activeTool
                    ? 'cursor-crosshair'
                    : isPrimary && zoom > 1
                    ? isPanning
                      ? 'cursor-grabbing'
                      : 'cursor-grab'
                    : ''
                }`}
              >
                {errText ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-rose-200 bg-slate-950">
                    <AlertTriangle className="w-6 h-6 text-rose-400 mb-2" />
                    <p className="text-xs font-semibold">Media asset unavailable</p>
                    <p className="text-[11px] text-slate-400 mt-1 max-w-md">{errText}</p>
                  </div>
                ) : isLoading ? (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400 bg-slate-950">
                    Loading echocardiography media...
                  </div>
                ) : (
                  <div
                    className="w-full h-full relative origin-top-left"
                    style={{
                      transform: isPrimary
                        ? `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
                        : undefined,
                    }}
                  >
                    {asset.mediaKind === 'cine_video' ? (
                      <video
                        ref={(el) => {
                          videoRefs.current[asset.assetId] = el;
                        }}
                        src={resolvedUrl}
                        playsInline
                        muted
                        loop={loopEnabled}
                        preload="metadata"
                        style={{ filter: filterCss }}
                        onLoadedMetadata={(e) => {
                          const dur = e.currentTarget.duration;
                          if (isPrimary && Number.isFinite(dur)) {
                            setDurationSec(dur);
                          }
                        }}
                        onTimeUpdate={(e) => {
                          if (isPrimary) {
                            setCurrentTimeSec(e.currentTarget.currentTime);
                          }
                        }}
                        onError={() => {
                          setMediaErrors((prev) => ({
                            ...prev,
                            [asset.assetId]:
                              'Browser could not decode this video format/codec. Verify H.264 MP4 or WebM encoding.',
                          }));
                        }}
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : (
                      <img
                        src={resolvedUrl}
                        alt={asset.neutralLabel}
                        draggable={false}
                        style={{ filter: filterCss }}
                        onError={() => {
                          setMediaErrors((prev) => ({
                            ...prev,
                            [asset.assetId]: 'Image failed to render or media file is missing.',
                          }));
                        }}
                        className="w-full h-full object-contain bg-black"
                      />
                    )}

                    {/* Original Media Coordinate-Space SVG Overlay Layer */}
                    {isPrimary && (
                      <svg
                        viewBox={`0 0 ${asset.widthPx} ${asset.heightPx}`}
                        preserveAspectRatio="xMidYMid meet"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                      >
                        {/* Verified calibration region indicator */}
                        {showMeasurements &&
                          asset.calibration.verificationStatus === 'verified' &&
                          asset.calibration.regions.map((region) => (
                            <rect
                              key={region.regionId}
                              x={region.x}
                              y={region.y}
                              width={region.width}
                              height={region.height}
                              fill="none"
                              stroke="#38bdf8"
                              strokeOpacity={0.35}
                              strokeWidth={1.5}
                              strokeDasharray="6 4"
                            />
                          ))}

                        {/* Phase 4B Protected Segmentation Contours (ONLY post-submission or authorised specialist review) */}
                        {(!learnerMode || answerSubmitted) &&
                          (showSpecialistReferences || !learnerMode) &&
                          segmentationContours
                            .filter((c) => c.assetId === asset.assetId)
                            .map((contour) => {
                              const ptsStr = contour.points.map((p) => `${p.x},${p.y}`).join(' ');
                              const strokeColor =
                                contour.structure === 'lv_endocardium'
                                  ? '#38bdf8'
                                  : contour.structure === 'lv_epicardium'
                                  ? '#a78bfa'
                                  : contour.structure === 'left_atrium'
                                  ? '#f472b6'
                                  : '#fb923c';
                              const anchor = contour.points[0] || { x: 16, y: 16 };
                              return (
                                <g key={contour.id}>
                                  <polygon
                                    points={ptsStr}
                                    fill={strokeColor}
                                    fillOpacity={0.14}
                                    stroke={strokeColor}
                                    strokeWidth={2}
                                    strokeDasharray={
                                      contour.provenance === 'automated_segmentation_unverified'
                                        ? '5 4'
                                        : undefined
                                    }
                                  />
                                  <text
                                    x={anchor.x + 6}
                                    y={Math.max(14, anchor.y - 6)}
                                    fill={strokeColor}
                                    fontSize={11}
                                    fontFamily="monospace"
                                    fontWeight="bold"
                                  >
                                    {contour.structure.replace(/_/g, ' ').toUpperCase()} ({contour.phase})
                                  </text>
                                </g>
                              );
                            })}

                        {/* Committed measurements */}
                        {showMeasurements &&
                          activeAssetMeasurements.map((m) => {
                            const stroke = m.authorRole === 'specialist' ? '#fbbf24' : '#34d399';
                            const ptsStr = m.points.map((p) => `${p.x},${p.y}`).join(' ');
                            const anchor = m.points[0] || { x: 20, y: 20 };
                            const isClosed =
                              m.tool === 'polygon' ||
                              m.tool === 'area' ||
                              m.tool === 'freehand' ||
                              m.tool === 'endocardial_border';

                            return (
                              <g key={m.id}>
                                {m.points.length >= 2 &&
                                  (isClosed ? (
                                    <polygon
                                      points={ptsStr}
                                      fill={stroke}
                                      fillOpacity={0.14}
                                      stroke={stroke}
                                      strokeWidth={2}
                                    />
                                  ) : (
                                    <polyline
                                      points={ptsStr}
                                      fill="none"
                                      stroke={stroke}
                                      strokeWidth={2}
                                    />
                                  ))}
                                {m.points.map((pt, idx) => (
                                  <circle
                                    key={idx}
                                    cx={pt.x}
                                    cy={pt.y}
                                    r={4}
                                    fill={stroke}
                                    stroke="#020617"
                                    strokeWidth={1}
                                  />
                                ))}
                                <text
                                  x={Math.min(asset.widthPx - 140, anchor.x + 8)}
                                  y={Math.max(18, anchor.y - 8)}
                                  fill={stroke}
                                  fontSize={12}
                                  fontFamily="monospace"
                                  fontWeight="bold"
                                >
                                  {m.computed.displayLabel}
                                </text>
                              </g>
                            );
                          })}

                        {/* Active in-progress draft measurement */}
                        {draftPoints.length > 0 && (
                          <g>
                            {draftPoints.length >= 2 && (
                              <polyline
                                points={draftPoints.map((p) => `${p.x},${p.y}`).join(' ')}
                                fill="none"
                                stroke="#f43f5e"
                                strokeWidth={2}
                                strokeDasharray="4 3"
                              />
                            )}
                            {draftPoints.map((pt, idx) => (
                              <circle key={idx} cx={pt.x} cy={pt.y} r={4.5} fill="#f43f5e" />
                            ))}
                          </g>
                        )}

                        {/* Visible Annotations (strictly filtered for pre-submit security & frame range) */}
                        {visibleAnnotations.map((ann) => (
                          <g key={ann.id}>
                            <circle
                              cx={ann.anchor.x}
                              cy={ann.anchor.y}
                              r={6}
                              fill={ann.revealsAnswer ? '#e11d48' : '#38bdf8'}
                              stroke="#ffffff"
                              strokeWidth={1.5}
                            />
                            <text
                              x={Math.min(asset.widthPx - 210, ann.anchor.x + 10)}
                              y={Math.max(20, ann.anchor.y + 4)}
                              fill="#f8fafc"
                              fontSize={11}
                              fontFamily="sans-serif"
                              fontWeight="600"
                            >
                              {ann.title}
                            </text>
                          </g>
                        ))}
                      </svg>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Multi-view Thumbnail Selector */}
      {assets.length > 1 && (
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#091426] border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
          {assets.map((asset, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={asset.assetId}
                type="button"
                onClick={() => setSelectedAssetIndex(idx)}
                className={`px-3 py-1.5 rounded-lg border text-left text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-[#0B1F3A] dark:border-[#9F1239]'
                    : 'bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="font-semibold">{idx + 1}.</span> {asset.neutralLabel}
              </button>
            );
          })}
        </div>
      )}

      {/* Playback Controls & Timeline Bar (Mobile-friendly min-h-[44px] targets) */}
      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlayPause}
              disabled={activeAsset.mediaKind === 'static_image'}
              className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold hover:bg-[#132E54] dark:hover:bg-[#BE123C] disabled:opacity-40 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleRestart}
              disabled={activeAsset.mediaKind === 'static_image'}
              aria-label="Restart echo clip"
              title="Restart clip (R)"
              className="px-2.5 min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStepFrame('prev')}
              disabled={activeAsset.mediaKind === 'static_image'}
              aria-label="Step back one frame"
              title={
                activeAsset.frameTimingMode === 'indexed_frames'
                  ? 'Previous verified frame (←)'
                  : 'Step back approximate video interval (←)'
              }
              className="px-2.5 min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <SkipBack className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStepFrame('next')}
              disabled={activeAsset.mediaKind === 'static_image'}
              aria-label="Step forward one frame"
              title={
                activeAsset.frameTimingMode === 'indexed_frames'
                  ? 'Next verified frame (→)'
                  : 'Step forward approximate video interval (→)'
              }
              className="px-2.5 min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <SkipForward className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLoopEnabled((p) => !p)}
              disabled={activeAsset.mediaKind === 'static_image'}
              title="Continuous loop (L)"
              className={`inline-flex items-center gap-1 px-2.5 min-h-[44px] rounded-lg border text-xs font-medium disabled:opacity-40 cursor-pointer ${
                loopEnabled
                  ? 'border-[#0B1F3A] bg-slate-100 text-[#0B1F3A] dark:border-rose-400 dark:bg-rose-950/40 dark:text-rose-200'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Loop</span>
            </button>

            <label className="inline-flex items-center gap-1.5 pl-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="sr-only">Playback speed</span>
              <select
                value={playbackSpeed}
                disabled={activeAsset.mediaKind === 'static_image'}
                onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
                className="min-h-[44px] px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs font-mono tabular-nums text-[#0B1F3A] dark:text-slate-100"
              >
                {PLAYBACK_SPEEDS.map((spd) => (
                  <option key={spd} value={spd}>
                    {spd}×
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Zoom & Pan Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
              aria-label="Zoom out"
              className="px-2.5 min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300 px-1">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(4, Number((z + 0.25).toFixed(2))))}
              aria-label="Zoom in"
              className="px-2.5 min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={resetViewTransform}
              className="px-2.5 min-h-[44px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Reset View
            </button>
          </div>
        </div>

        {/* Timeline Scrub + Honest Timing Readout */}
        {activeAsset.mediaKind !== 'static_image' && (
          <div className="space-y-1">
            <input
              type="range"
              aria-label="Cine timeline scrubber"
              min={0}
              max={
                activeAsset.mediaKind === 'indexed_frame_sequence'
                  ? Math.max(0, (activeAsset.indexedFrames?.length || 1) - 1)
                  : Math.max(0.01, durationSec)
              }
              step={activeAsset.mediaKind === 'indexed_frame_sequence' ? 1 : 0.01}
              value={
                activeAsset.mediaKind === 'indexed_frame_sequence'
                  ? currentFrameIndex
                  : currentTimeSec
              }
              onChange={(e) => handleTimelineScrub(Number(e.target.value))}
              className="w-full accent-[#9F1239] cursor-pointer"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400">
              <span className="font-mono tabular-nums">
                {formatTimeSec(currentTimeSec)} / {formatTimeSec(durationSec)}
                {activeAsset.frameTimingMode === 'indexed_frames' && activeAsset.verifiedFrameCount
                  ? ` · Frame ${currentFrameIndex + 1} / ${activeAsset.verifiedFrameCount} (verified indexed)`
                  : ' · Approximate browser video seek (frame count not assumed)'}
              </span>
              <span>
                Shortcuts: Space play/pause · ←/→ step · R restart · L loop · F fullscreen · 0 reset zoom
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Measurement Tools, Cardiac Cycle Markers & Overlay Visibility Bar */}
      {showMeasurementsPanel && (
      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#091426] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100">
            <Ruler className="w-4 h-4 text-[#9F1239] dark:text-rose-400" aria-hidden="true" />
            <span>Measurements &amp; Cycle Markers</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowMeasurements((s) => !s)}
              className="inline-flex items-center gap-1 px-2.5 min-h-[36px] text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {showMeasurements ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>Measurements ({measurements.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAnnotations((s) => !s)}
              className="inline-flex items-center gap-1 px-2.5 min-h-[36px] text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>Annotations ({visibleAnnotations.length})</span>
            </button>
            {(!learnerMode || answerSubmitted) &&
              (referenceMeasurements.length > 0 || referenceCycleMarkers.length > 0) && (
                <button
                  type="button"
                  onClick={() => setShowSpecialistReferences((s) => !s)}
                  className={`inline-flex items-center gap-1 px-2.5 min-h-[36px] text-xs font-medium rounded-lg border cursor-pointer ${
                    showSpecialistReferences
                      ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-200'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Specialist References</span>
                </button>
              )}
            <button
              type="button"
              onClick={handleUndo}
              disabled={measurements.length === 0}
              aria-label="Undo last measurement"
              className="px-2 min-h-[36px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              aria-label="Redo measurement"
              className="px-2 min-h-[36px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleResetMeasurements}
              disabled={measurements.length === 0 && draftPoints.length === 0}
              className="px-2.5 min-h-[36px] text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200 disabled:opacity-40 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* 12 Tool Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {TOOL_CATALOG.map((tool) => {
            const check = validateEchoCalibrationForTool(activeAsset.calibration, tool.id);
            const isActive = activeTool === tool.id;
            const disabledForUncalibrated = !check.allowed;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => handleSelectTool(tool.id)}
                title={disabledForUncalibrated ? check.reason : tool.shortHint}
                className={`px-2.5 min-h-[36px] rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#9F1239] text-white border-[#9F1239]'
                    : disabledForUncalibrated
                    ? 'bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-800 line-through'
                    : 'bg-white dark:bg-[#0D1B30] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#0B1F3A] dark:hover:border-slate-500'
                }`}
              >
                {tool.label}
              </button>
            );
          })}
        </div>

        {/* Finish Multi-Point Trace & Rhythm Note */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {activeTool && TOOL_CATALOG.find((t) => t.id === activeTool)?.multiPoint && (
              <button
                type="button"
                disabled={draftPoints.length < 3}
                onClick={() => commitMeasurement(activeTool, draftPoints)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-40 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Finish trace ({draftPoints.length} pts)</span>
              </button>
            )}
            {toolFeedback && (
              <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                {toolFeedback}
              </span>
            )}
          </div>
          <input
            type="text"
            value={irregularRhythmNote}
            onChange={(e) => setIrregularRhythmNote(e.target.value)}
            placeholder="Optional beat / irregular RR rhythm note for ED/ES markers..."
            className="w-full sm:w-72 px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-800 dark:text-slate-100"
          />
        </div>

        {/* Recorded Measurements & Cycle Markers List */}
        {(activeAssetMeasurements.length > 0 || activeAssetCycleMarkers.length > 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            {activeAssetMeasurements.length > 0 && (
              <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Recorded Overlays (Original Media Space)
                </p>
                {activeAssetMeasurements.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-2 text-xs py-1 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                        {m.label}
                      </span>
                      <span className="ml-2 font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {m.computed.displayLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {onSendMeasurementToCalculator && m.computed.calibrated && m.tool !== 'point' && (
                        <button
                          type="button"
                          onClick={() => handleHandoffToCalculator(m)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-[#0B1F3A] dark:text-sky-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                          title="Transfer this calibrated measurement with full provenance into Echo Calculation Laboratory"
                        >
                          <Calculator className="w-3 h-3" />
                          <span>Send to Lab</span>
                        </button>
                      )}
                      {m.authorRole === 'learner' && (
                        <button
                          type="button"
                          onClick={() => handleDeleteMeasurement(m.id)}
                          aria-label={`Delete ${m.label}`}
                          className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeAssetCycleMarkers.length > 0 && (
              <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                  Cardiac Cycle Markers (Manual Selection Only)
                </p>
                {activeAssetCycleMarkers.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-2 text-xs py-1 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
                  >
                    <div className="min-w-0">
                      <span className="font-medium text-[#0B1F3A] dark:text-slate-100">
                        {c.label}
                      </span>
                      {c.irregularRhythmNote && (
                        <span className="ml-2 text-slate-500 dark:text-slate-400">
                          · {c.irregularRhythmNote}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (typeof c.frameIndex === 'number') {
                          handleTimelineScrub(c.frameIndex);
                        } else {
                          handleTimelineScrub(c.timestampMs / 1000);
                        }
                      }}
                      className="text-[11px] font-medium text-[#9F1239] dark:text-rose-400 underline cursor-pointer shrink-0"
                    >
                      Jump
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Visible Annotation Details */}
        {visibleAnnotations.length > 0 && (
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Active Annotations ({visibleAnnotations.length})
            </p>
            {visibleAnnotations.map((ann) => (
              <div key={ann.id} className="text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold text-[#0B1F3A] dark:text-white">{ann.title}</span>{' '}
                <span className="text-slate-500 dark:text-slate-400">
                  · {ann.category} ·{' '}
                  {ann.persistence === 'persistent'
                    ? 'Persistent'
                    : typeof ann.startFrame === 'number'
                    ? `Frames ${ann.startFrame + 1}–${(ann.endFrame ?? ann.startFrame) + 1}`
                    : `${ann.startTimeMs ?? 0}–${ann.endTimeMs ?? 0} ms`}
                </span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {ann.description}
                </p>
              </div>
            ))}
          </div>
        )}
        {/* Phase 4B Dataset-Supplied Reference Values (strictly hidden pre-submission; distinct from calibrated viewer measurements) */}
        {(!learnerMode || answerSubmitted) && datasetReferenceMeasurements && (
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                Dataset-Supplied Clinical Reference Measurements (Distinct from Calibrated Viewer Calipers)
              </p>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Origin: {datasetReferenceMeasurements.sourceProvenance}
              </span>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-mono tabular-nums text-[#0B1F3A] dark:text-slate-100">
              {datasetReferenceMeasurements.lvefPercent !== undefined && (
                <span>Ref LVEF: {datasetReferenceMeasurements.lvefPercent.toFixed(1)}%</span>
              )}
              {datasetReferenceMeasurements.edvMl !== undefined && (
                <span>Ref EDV: {datasetReferenceMeasurements.edvMl.toFixed(1)} mL</span>
              )}
              {datasetReferenceMeasurements.esvMl !== undefined && (
                <span>Ref ESV: {datasetReferenceMeasurements.esvMl.toFixed(1)} mL</span>
              )}
              {datasetReferenceMeasurements.ivsdMm !== undefined && (
                <span>Ref IVSd: {datasetReferenceMeasurements.ivsdMm.toFixed(1)} mm</span>
              )}
              {datasetReferenceMeasurements.lviddMm !== undefined && (
                <span>Ref LVIDd: {datasetReferenceMeasurements.lviddMm.toFixed(1)} mm</span>
              )}
              {datasetReferenceMeasurements.lvpwdMm !== undefined && (
                <span>Ref LVPWd: {datasetReferenceMeasurements.lvpwdMm.toFixed(1)} mm</span>
              )}
            </div>
            {datasetReferenceMeasurements.clinicalNotes && (
              <p className="text-[11px] text-slate-600 dark:text-slate-400">
                {datasetReferenceMeasurements.clinicalNotes}
              </p>
            )}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
