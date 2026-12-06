import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Crosshair,
  Eye,
  EyeOff,
  Grid3X3,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ECG_ANNOTATION_CATEGORY_LABELS,
  ECG_CALIPER_MEASUREMENT_LABELS,
  STANDARD_ECG_LEADS,
  type EcgAnnotation,
  type EcgCaliperMeasurementType,
  type EcgCaliperPoint,
  type EcgCaliperResult,
  type EcgGainSetting,
  type EcgLayoutMode,
  type EcgLeadName,
  type EcgPaperSpeed,
  type EcgViewerPreferences,
  type EcgWaveformPayload,
} from '../../types/ecg';
import {
  buildCalibrationPulseSvgPath,
  buildEcgLayoutPlan,
  buildLeadSegmentSvgPath,
  computeCaliperMeasurement,
  filterVisibleEcgAnnotations,
  getEcgGridMetrics,
  getSampleVoltageAtTimeSec,
} from '../../utils/ecgCalculations';
import {
  loadEcgViewerPreferences,
  saveEcgViewerPreferences,
} from '../../utils/ecgWaveformLoader';

export interface InteractiveEcgViewerProps {
  waveform: EcgWaveformPayload | null;
  loading?: boolean;
  errorMessage?: string | null;
  /** Optional specialist-validated fallback image (rendered ONLY if specialistValidatedImage is true) */
  fallbackImageUrl?: string;
  specialistValidatedImage?: boolean;
  annotations?: EcgAnnotation[];
  /** When true, hides ALL answer-revealing annotations until answerSubmitted === true */
  learnerMode?: boolean;
  answerSubmitted?: boolean;
  /** Optional dark-theme override; defaults to current document `.dark` state */
  isDarkTheme?: boolean;
  /** Callback when learner completes a caliper measurement (can prefill ECG Calculators) */
  onCaliperMeasured?: (result: EcgCaliperResult) => void;
  /** Optional external measurement type sync */
  initialMeasurementType?: EcgCaliperMeasurementType;
  /** Optional compact mobile toolbar toggle */
  defaultToolbarCollapsedOnMobile?: boolean;
}

const CALIPER_TYPES: EcgCaliperMeasurementType[] = [
  'rr_interval',
  'pr_interval',
  'qrs_duration',
  'qt_interval',
  'st_deviation',
  'p_wave_amplitude',
  'r_wave_amplitude',
  's_wave_depth',
  'peak_to_peak_voltage',
];

const ANNOTATION_COLORS: Record<EcgAnnotation['category'], string> = {
  p_wave: '#0284C7',
  flutter_wave: '#0369A1',
  qrs: '#0B1F3A',
  pvc: '#9333EA',
  av_dissociation: '#EA580C',
  st_segment: '#9F1239',
  st_elevation: '#DC2626',
  st_depression: '#E11D48',
  reciprocal_change: '#BE123C',
  pathological_q_wave: '#7F1D1D',
  t_wave: '#7C3AED',
  pr_interval: '#0F766E',
  qrs_duration: '#0D9488',
  qt_interval: '#B45309',
  bbb_morphology: '#C2410C',
  fascicular_block: '#D97706',
  voltage_measurement: '#1D4ED8',
  rhythm_abnormality: '#BE123C',
  ischaemic_change: '#DC2626',
  conduction_abnormality: '#C2410C',
  diagnostic_label: '#9F1239',
};

interface PanelGeometry {
  panelKey: string;
  lead: EcgLeadName;
  xMm: number;
  yMm: number;
  widthMm: number;
  heightMm: number;
  baselineYMm: number;
  startTimeSec: number;
  endTimeSec: number;
  isRhythmStrip: boolean;
  acquisitionModeLabel: string;
}

export const InteractiveEcgViewer: React.FC<InteractiveEcgViewerProps> = ({
  waveform,
  loading = false,
  errorMessage = null,
  fallbackImageUrl,
  specialistValidatedImage = false,
  annotations = [],
  learnerMode = true,
  answerSubmitted = false,
  isDarkTheme,
  onCaliperMeasured,
  initialMeasurementType = 'rr_interval',
  defaultToolbarCollapsedOnMobile = true,
}) => {
  const [prefs, setPrefs] = useState<EcgViewerPreferences>(() => loadEcgViewerPreferences());
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [displaySettingsOpen, setDisplaySettingsOpen] = useState(false);

  // Caliper interactive state
  const [caliperActive, setCaliperActive] = useState(false);
  const [measurementType, setMeasurementType] =
    useState<EcgCaliperMeasurementType>(initialMeasurementType);
  const [markerA, setMarkerA] = useState<EcgCaliperPoint | null>(null);
  const [markerB, setMarkerB] = useState<EcgCaliperPoint | null>(null);
  const [draggingMarker, setDraggingMarker] = useState<'A' | 'B' | null>(null);

  // Annotation toggle state (strictly gated when learnerMode && !answerSubmitted)
  const [annotationsEnabled, setAnnotationsEnabled] = useState(false);

  // Pointer & pinch tracking refs
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const isPanningRef = useRef(false);
  const panOriginRef = useRef<{ clientX: number; clientY: number; panX: number; panY: number }>({
    clientX: 0,
    clientY: 0,
    panX: 0,
    panY: 0,
  });
  const activeTouchesRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchBaselineRef = useRef<{ dist: number; zoom: number } | null>(null);

  // Detect theme cleanly if not explicitly provided
  const [detectedDark, setDetectedDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );

  useEffect(() => {
    if (typeof isDarkTheme === 'boolean') return;
    const check = () => setDetectedDark(document.documentElement.classList.contains('dark'));
    check();
    const obs = new MutationObserver(check);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, [isDarkTheme]);

  const dark = typeof isDarkTheme === 'boolean' ? isDarkTheme : detectedDark;

  const updatePrefs = useCallback((patch: Partial<EcgViewerPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      saveEcgViewerPreferences(next);
      return next;
    });
  }, []);

  // Reset calipers if waveform ID changes
  useEffect(() => {
    setMarkerA(null);
    setMarkerB(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [waveform?.id]);

  // Listen for ESC to close fallback fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen]);

  const gridMetrics = useMemo(
    () => getEcgGridMetrics(prefs.paperSpeed, prefs.gain),
    [prefs.paperSpeed, prefs.gain]
  );

  const layoutPlan = useMemo(
    () =>
      buildEcgLayoutPlan({
        mode: prefs.layout,
        durationSec: waveform?.durationSec || 10,
        rhythmLead: prefs.rhythmLead,
        singleLead: prefs.singleLead,
        simultaneousAcquisition: waveform?.simultaneousAcquisition !== false,
        availableLeads: waveform?.leadNames,
      }),
    [
      prefs.layout,
      prefs.rhythmLead,
      prefs.singleLead,
      waveform?.durationSec,
      waveform?.simultaneousAcquisition,
      waveform?.leadNames,
    ]
  );

  // Compute exact SVG canvas geometry in ECG millimetres (1 SVG unit = 1 mm)
  const geometry = useMemo(() => {
    const durationSec = waveform?.durationSec || 10;
    const calBlockMm = prefs.showCalibrationPulse ? gridMetrics.calibrationPulseWidthMm + 5 : 4;
    const marginLeftMm = 4;
    const marginRightMm = 4;
    const marginTopMm = 6;
    const marginBottomMm = 6;
    const colGapMm = 2;

    const rowHeightMm =
      prefs.layout === 'single'
        ? Math.max(40, prefs.gain * 3.5)
        : prefs.layout === '12x1'
        ? Math.max(22, prefs.gain * 2.2)
        : Math.max(26, prefs.gain * 2.5);

    const traceWidthFullMm = durationSec * prefs.paperSpeed;
    const totalTraceWidthMm =
      prefs.layout === '3x4'
        ? traceWidthFullMm + colGapMm * 3
        : prefs.layout === '6x2'
        ? traceWidthFullMm + colGapMm
        : traceWidthFullMm;

    const totalWidthMm = marginLeftMm + calBlockMm + totalTraceWidthMm + marginRightMm;
    const totalHeightMm = marginTopMm + layoutPlan.rows * rowHeightMm + marginBottomMm;

    const panels: PanelGeometry[] = layoutPlan.slots.map((slot) => {
      const segDuration = Math.max(0.5, slot.endTimeSec - slot.startTimeSec);
      const segWidthMm = segDuration * prefs.paperSpeed;

      let xMm = marginLeftMm + calBlockMm;
      if (!slot.isRhythmStrip && prefs.layout === '3x4') {
        const colW = (durationSec / 4) * prefs.paperSpeed;
        xMm = marginLeftMm + calBlockMm + slot.col * (colW + colGapMm);
      } else if (prefs.layout === '6x2') {
        const colW = (durationSec / 2) * prefs.paperSpeed;
        xMm = marginLeftMm + calBlockMm + slot.col * (colW + colGapMm);
      }

      const yMm = marginTopMm + slot.row * rowHeightMm;
      const baselineYMm = yMm + rowHeightMm * 0.56;

      return {
        panelKey: slot.panelKey,
        lead: slot.lead,
        xMm,
        yMm,
        widthMm: segWidthMm,
        heightMm: rowHeightMm,
        baselineYMm,
        startTimeSec: slot.startTimeSec,
        endTimeSec: slot.endTimeSec,
        isRhythmStrip: slot.isRhythmStrip,
        acquisitionModeLabel: slot.acquisitionModeLabel,
      };
    });

    const rowBaselines = Array.from({ length: layoutPlan.rows }, (_, rowIdx) => ({
      rowIdx,
      baselineYMm: marginTopMm + rowIdx * rowHeightMm + rowHeightMm * 0.56,
      originXMm: marginLeftMm,
    }));

    return {
      totalWidthMm,
      totalHeightMm,
      rowHeightMm,
      calBlockMm,
      marginLeftMm,
      panels,
      rowBaselines,
    };
  }, [
    gridMetrics.calibrationPulseWidthMm,
    layoutPlan.rows,
    layoutPlan.slots,
    prefs.gain,
    prefs.layout,
    prefs.paperSpeed,
    prefs.showCalibrationPulse,
    waveform?.durationSec,
  ]);

  // Precompute vector SVG paths from numerical samples
  const panelPaths = useMemo(() => {
    if (!waveform) return new Map<string, string>();
    const map = new Map<string, string>();
    for (const p of geometry.panels) {
      map.set(
        p.panelKey,
        buildLeadSegmentSvgPath({
          waveform,
          lead: p.lead,
          startTimeSec: p.startTimeSec,
          endTimeSec: p.endTimeSec,
          originXMm: p.xMm,
          baselineYMm: p.baselineYMm,
          paperSpeed: prefs.paperSpeed,
          gain: prefs.gain,
        })
      );
    }
    return map;
  }, [geometry.panels, prefs.gain, prefs.paperSpeed, waveform]);

  // Visible annotations (strictly suppressing answer-revealing annotations pre-submit in learner mode)
  const visibleAnnotations = useMemo(
    () =>
      filterVisibleEcgAnnotations({
        annotations,
        learnerMode,
        answerSubmitted,
        annotationsEnabled,
      }),
    [annotations, annotationsEnabled, answerSubmitted, learnerMode]
  );

  // Live caliper calculation directly from waveform time & voltage coordinates
  const caliperResult = useMemo<EcgCaliperResult | null>(() => {
    if (!markerA || !markerB) return null;
    return computeCaliperMeasurement(markerA, markerB, measurementType, prefs.paperSpeed, prefs.gain);
  }, [markerA, markerB, measurementType, prefs.paperSpeed, prefs.gain]);

  useEffect(() => {
    if (caliperResult && onCaliperMeasured) {
      onCaliperMeasured(caliperResult);
    }
  }, [caliperResult, onCaliperMeasured]);

  // Convert client pointer position to exact SVG ECG-mm coordinates and find matching lead/time/voltage
  const clientToWaveformPoint = useCallback(
    (clientX: number, clientY: number, lockPanelKey?: string): EcgCaliperPoint | null => {
      if (!svgRef.current || !waveform) return null;
      const svg = svgRef.current;
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const ctm = svg.getScreenCTM();
      if (!ctm) return null;
      const svgPt = pt.matrixTransform(ctm.inverse());

      let targetPanel = lockPanelKey
        ? geometry.panels.find((p) => p.panelKey === lockPanelKey)
        : geometry.panels.find(
            (p) =>
              svgPt.x >= p.xMm &&
              svgPt.x <= p.xMm + p.widthMm &&
              svgPt.y >= p.yMm &&
              svgPt.y <= p.yMm + p.heightMm
          );

      if (!targetPanel) {
        // Snap to nearest panel vertically if slightly outside bounds during drag
        targetPanel = geometry.panels.reduce((best, cur) => {
          const distCur =
            Math.abs(svgPt.y - cur.baselineYMm) +
            Math.max(0, cur.xMm - svgPt.x, svgPt.x - (cur.xMm + cur.widthMm));
          const distBest =
            Math.abs(svgPt.y - best.baselineYMm) +
            Math.max(0, best.xMm - svgPt.x, svgPt.x - (best.xMm + best.widthMm));
          return distCur < distBest ? cur : best;
        }, geometry.panels[0]);
      }

      if (!targetPanel) return null;

      const clampedX = Math.min(
        targetPanel.xMm + targetPanel.widthMm,
        Math.max(targetPanel.xMm, svgPt.x)
      );
      const timeSec =
        targetPanel.startTimeSec + (clampedX - targetPanel.xMm) / prefs.paperSpeed;
      const clampedTime = Math.min(
        targetPanel.endTimeSec,
        Math.max(targetPanel.startTimeSec, timeSec)
      );

      const voltageMv = getSampleVoltageAtTimeSec(
        waveform.leads[targetPanel.lead],
        clampedTime,
        waveform.samplingFrequencyHz,
        waveform.voltageUnits
      );

      return {
        lead: targetPanel.lead,
        panelKey: targetPanel.panelKey,
        timeSec: Math.round(clampedTime * 10000) / 10000,
        voltageMv: Math.round(voltageMv * 10000) / 10000,
      };
    },
    [geometry.panels, prefs.paperSpeed, waveform]
  );

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleClearCalipers = () => {
    setMarkerA(null);
    setMarkerB(null);
    setDraggingMarker(null);
  };

  const handleToggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      try {
        if (containerRef.current?.requestFullscreen) {
          void containerRef.current.requestFullscreen().catch(() => {});
        }
      } catch {
        // Fixed overlay fallback handles iframe & iOS Safari cleanly
      }
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          void document.exitFullscreen().catch(() => {});
        }
      } catch {
        // ignore
      }
    }
  };

  // Unified pointer handlers (Pan, Pinch-to-Zoom on mobile, and Digital Caliper click/drag)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    activeTouchesRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger mobile pinch-to-zoom
    if (activeTouchesRef.current.size === 2) {
      const pts = Array.from(activeTouchesRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchBaselineRef.current = { dist: Math.max(10, dist), zoom };
      isPanningRef.current = false;
      return;
    }

    if (caliperActive && waveform) {
      const pt = clientToWaveformPoint(e.clientX, e.clientY);
      if (!pt) return;
      if (!markerA || (markerA && markerB)) {
        setMarkerA(pt);
        setMarkerB(null);
      } else {
        setMarkerB({
          ...pt,
          lead: markerA.lead,
          panelKey: markerA.panelKey,
          voltageMv: getSampleVoltageAtTimeSec(
            waveform.leads[markerA.lead],
            pt.timeSec,
            waveform.samplingFrequencyHz,
            waveform.voltageUnits
          ),
        });
      }
      return;
    }

    // Pan viewport
    isPanningRef.current = true;
    panOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeTouchesRef.current.has(e.pointerId)) {
      activeTouchesRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Pinch zoom
    if (activeTouchesRef.current.size === 2 && pinchBaselineRef.current) {
      const pts = Array.from(activeTouchesRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const nextZoom = Math.min(
        4,
        Math.max(0.75, pinchBaselineRef.current.zoom * (dist / pinchBaselineRef.current.dist))
      );
      setZoom(Math.round(nextZoom * 100) / 100);
      return;
    }

    // Draggable caliper marker
    if (draggingMarker && waveform) {
      const lockPanel = draggingMarker === 'A' ? markerA?.panelKey : markerB?.panelKey;
      const pt = clientToWaveformPoint(e.clientX, e.clientY, lockPanel);
      if (!pt) return;
      if (draggingMarker === 'A') setMarkerA(pt);
      if (draggingMarker === 'B') setMarkerB(pt);
      return;
    }

    // Pan
    if (isPanningRef.current) {
      const dx = e.clientX - panOriginRef.current.clientX;
      const dy = e.clientY - panOriginRef.current.clientY;
      setPan({ x: panOriginRef.current.panX + dx, y: panOriginRef.current.panY + dy });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activeTouchesRef.current.delete(e.pointerId);
    if (activeTouchesRef.current.size < 2) {
      pinchBaselineRef.current = null;
    }
    isPanningRef.current = false;
    setDraggingMarker(null);
  };

  const handleWheelZoom = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setZoom((z) => Math.round(Math.min(4, Math.max(0.75, z * factor)) * 100) / 100);
  };

  // Map a caliper point to SVG coordinates
  const pointToSvgXY = (pt: EcgCaliperPoint | null): { x: number; y: number; panel: PanelGeometry } | null => {
    if (!pt) return null;
    const panel =
      geometry.panels.find((p) => p.panelKey === pt.panelKey) ||
      geometry.panels.find(
        (p) => p.lead === pt.lead && pt.timeSec >= p.startTimeSec && pt.timeSec <= p.endTimeSec
      );
    if (!panel) return null;
    const x = panel.xMm + (pt.timeSec - panel.startTimeSec) * prefs.paperSpeed;
    const y = panel.baselineYMm - pt.voltageMv * prefs.gain;
    return { x, y, panel };
  };

  const svgMarkerA = pointToSvgXY(markerA);
  const svgMarkerB = pointToSvgXY(markerB);

  // Theme colors for crisp medical ECG paper (Light) vs clinical dark monitor (Dark)
  const paperBg = dark ? '#081322' : '#FFFDFB';
  const minorGridStroke = dark ? '#162942' : '#F6CDD4';
  const majorGridStroke = dark ? '#294568' : '#E08E9E';
  const traceStroke = dark ? '#F8FAFC' : '#0B172A';
  const labelFill = dark ? '#CBD5E1' : '#0B1F3A';
  const subLabelFill = dark ? '#94A3B8' : '#64748B';
  const dividerStroke = dark ? '#334155' : '#94A3B8';

  const canToggleAnnotations = !learnerMode || answerSubmitted;

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-slate-50 dark:bg-[#07111F] p-3 sm:p-5 overflow-hidden'
          : 'rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] overflow-hidden'
      }
    >
      {/* Mandatory Simulated Test Fixture Banner (NEVER hidden when rendering simulated data) */}
      {waveform?.isSimulatedTestFixture && (
        <div
          role="status"
          className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-950 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200 flex items-center gap-2"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
          <span>
            {waveform.fixtureNotice ||
              'SIMULATED WAVEFORM — FOR SOFTWARE TESTING ONLY — NOT A VALIDATED CLINICAL ECG.'}
          </span>
        </div>
      )}

      {/* Top Instrument Calibration & Metadata Ribbon */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#0B172A] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="font-mono font-semibold text-[#0B1F3A] dark:text-slate-100">
            {waveform ? waveform.recordingCode : '12-Lead ECG Viewer'}
          </span>
          {waveform && (
            <>
              <span
                data-testid="ecg-provenance-label"
                className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                  waveform.isSimulatedTestFixture
                    ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200'
                    : 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                }`}
              >
                {waveform.isSimulatedTestFixture ? 'Simulated fixture' : 'Clinical recording'}
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                {prefs.paperSpeed} mm/s ({gridMetrics.msPerSmallSquare} ms/sm ·{' '}
                {gridMetrics.msPerLargeSquare} ms/lg)
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300">
                {prefs.gain} mm/mV ({gridMetrics.mvPerSmallSquare} mV/sm)
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                {waveform.samplingFrequencyHz} Hz · {waveform.durationSec.toFixed(1)} s
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-expanded={caliperActive}
            onClick={() => setCaliperActive((v) => !v)}
            className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
              caliperActive
                ? 'border-[#9F1239] bg-[#9F1239] text-white'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{caliperActive ? 'Measurements: On' : 'Measurements'}</span>
          </button>

          <button
            type="button"
            aria-expanded={displaySettingsOpen}
            onClick={() => setDisplaySettingsOpen((v) => !v)}
            className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239] ${
              displaySettingsOpen
                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-500 dark:bg-[#9F1239]'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Display settings</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Math.round((z - 0.25) * 100) / 100))}
              aria-label="Zoom out ECG"
              className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[40px] text-center font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(4, Math.round((z + 0.25) * 100) / 100))}
              aria-label="Zoom in ECG"
              className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Reset ECG zoom and view"
              title="Reset view"
              className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
            title={isFullscreen ? 'Exit full screen' : 'Open full screen'}
            className="min-h-[34px] inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Exit</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Full screen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Measurements Panel (Digital Calipers) */}
      {caliperActive && (
        <div className="border-b border-slate-200 dark:border-slate-800 bg-rose-50/40 dark:bg-[#0D1B30] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1F3A] dark:text-slate-200">
              <span>Caliper target</span>
              <select
                aria-label="Caliper measurement type"
                value={measurementType}
                onChange={(e) => setMeasurementType(e.target.value as EcgCaliperMeasurementType)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-[#0B1F3A] dark:text-slate-100"
              >
                {CALIPER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {ECG_CALIPER_MEASUREMENT_LABELS[t]}
                  </option>
                ))}
              </select>
            </label>
            {(markerA || markerB) && (
              <button
                type="button"
                onClick={handleClearCalipers}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear calipers</span>
              </button>
            )}
          </div>
          <span className="text-xs text-slate-600 dark:text-slate-400">
            Click two points on any lead to measure intervals or amplitudes.
          </span>
        </div>
      )}

      {/* Collapsible Display Settings Panel */}
      {displaySettingsOpen && (
        <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] px-3.5 py-3 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Layout Selector */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              {(
                [
                  { id: '3x4', label: '3×4 + Strip' },
                  { id: '6x2', label: '6×2' },
                  { id: '12x1', label: '12×1' },
                  { id: 'single', label: 'Single Lead' },
                ] as { id: EcgLayoutMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updatePrefs({ layout: opt.id })}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    prefs.layout === opt.id
                      ? 'bg-[#0B1F3A] text-white dark:bg-[#9F1239]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Lead selector for rhythm strip or single lead */}
            {(prefs.layout === '3x4' || prefs.layout === 'single') && (
              <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                <span>{prefs.layout === '3x4' ? 'Rhythm lead' : 'Lead'}</span>
                <select
                  value={prefs.layout === '3x4' ? prefs.rhythmLead : prefs.singleLead}
                  onChange={(e) => {
                    const val = e.target.value as EcgLeadName;
                    if (prefs.layout === '3x4') updatePrefs({ rhythmLead: val });
                    else updatePrefs({ singleLead: val });
                  }}
                  className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-mono text-[#0B1F3A] dark:text-slate-100"
                >
                  {STANDARD_ECG_LEADS.map((lead) => (
                    <option key={lead} value={lead}>
                      {lead}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {/* Paper Speed */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              {([25, 50] as EcgPaperSpeed[]).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => updatePrefs({ paperSpeed: spd })}
                  className={`rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    prefs.paperSpeed === spd
                      ? 'bg-white dark:bg-slate-800 text-[#0B1F3A] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {spd} mm/s
                </button>
              ))}
            </div>

            {/* Gain */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 p-1">
              {([5, 10, 20] as EcgGainSetting[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => updatePrefs({ gain: g })}
                  className={`rounded-md px-2 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    prefs.gain === g
                      ? 'bg-white dark:bg-slate-800 text-[#0B1F3A] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {g} mm/mV
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => updatePrefs({ showGrid: !prefs.showGrid })}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                prefs.showGrid
                  ? 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-white'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Grid: {prefs.showGrid ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => updatePrefs({ showCalibrationPulse: !prefs.showCalibrationPulse })}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                prefs.showCalibrationPulse
                  ? 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-white'
                  : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
              }`}
            >
              Cal pulse: {prefs.showCalibrationPulse ? 'On' : 'Off'}
            </button>

            {annotations.length > 0 && (
              <button
                type="button"
                disabled={!canToggleAnnotations}
                onClick={() => setAnnotationsEnabled((v) => !v)}
                title={
                  canToggleAnnotations
                    ? 'Toggle specialist ECG annotations'
                    : 'Answer-revealing annotations unlock after submission'
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap disabled:opacity-50 cursor-pointer ${
                  annotationsEnabled && canToggleAnnotations
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-500 dark:bg-rose-700'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {annotationsEnabled && canToggleAnnotations ? (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {!canToggleAnnotations
                    ? 'Annotations locked'
                    : annotationsEnabled
                    ? 'Hide annotations'
                    : 'Show annotations'}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Live Caliper Measurement Readout Ribbon */}
      {caliperActive && (
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#081322] px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Crosshair className="h-3.5 w-3.5 text-[#9F1239] dark:text-rose-400 shrink-0" />
            {!markerA ? (
              <span>Tap or click a waveform position to place Caliper Point A.</span>
            ) : !markerB ? (
              <span>
                Point A set on Lead <strong className="font-mono">{markerA.lead}</strong> at{' '}
                <strong className="font-mono tabular-nums">
                  {(markerA.timeSec * 1000).toFixed(0)} ms
                </strong>{' '}
                (
                <strong className="font-mono tabular-nums">
                  {markerA.voltageMv >= 0 ? '+' : ''}
                  {markerA.voltageMv.toFixed(2)} mV
                </strong>
                ). Select Point B on Lead {markerA.lead} or drag markers.
              </span>
            ) : (
              caliperResult && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums">
                  <span className="font-semibold text-[#0B1F3A] dark:text-white">
                    {ECG_CALIPER_MEASUREMENT_LABELS[caliperResult.measurementType]} ({caliperResult.lead})
                  </span>
                  <span>
                    Δt: <strong className="text-[#9F1239] dark:text-rose-400">{caliperResult.deltaTimeMs.toFixed(1)} ms</strong>{' '}
                    ({caliperResult.horizontalSmallSquares.toFixed(2)} sm /{' '}
                    {caliperResult.horizontalLargeSquares.toFixed(2)} lg sq)
                  </span>
                  <span>
                    ΔV:{' '}
                    <strong className="text-[#0B1F3A] dark:text-sky-300">
                      {caliperResult.signedVoltageMv >= 0 ? '+' : ''}
                      {caliperResult.signedVoltageMv.toFixed(3)} mV
                    </strong>{' '}
                    (|ΔV| {caliperResult.absVoltageMv.toFixed(3)} mV ·{' '}
                    {caliperResult.verticalSmallSquares.toFixed(2)} sm sq)
                  </span>
                  {caliperResult.calculatedHeartRateBpm !== null && (
                    <span>
                      HR:{' '}
                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {caliperResult.calculatedHeartRateBpm.toFixed(1)} bpm
                      </strong>
                    </span>
                  )}
                </div>
              )
            )}
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Derived from waveform time/voltage coordinates (not screen pixels)
          </span>
        </div>
      )}

      {/* Main Interactive ECG Viewport */}
      <div className={isFullscreen ? 'flex-1 min-h-0 flex flex-col' : ''}>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center text-sm text-slate-500 dark:text-slate-400">
            <Loader2 className="h-6 w-6 animate-spin text-[#9F1239] dark:text-rose-400 mb-3" />
            <p className="font-medium text-[#0B1F3A] dark:text-slate-200">
              Loading numerical 12-lead waveform asset...
            </p>
            <p className="text-xs mt-1">
              Lazy loading with bounded memory usage and zero AI API calls.
            </p>
          </div>
        ) : errorMessage ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <AlertTriangle className="h-6 w-6 text-[#9F1239] dark:text-rose-400 mb-2" />
            <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Waveform Recording Unavailable
            </p>
            <p className="mt-1 max-w-md text-xs text-slate-600 dark:text-slate-400">
              {errorMessage}
            </p>
          </div>
        ) : !waveform ? (
          fallbackImageUrl && specialistValidatedImage ? (
            <div className="p-4 bg-black/95 flex flex-col items-center">
              <img
                src={fallbackImageUrl}
                alt="Specialist-validated 12-lead ECG recording"
                referrerPolicy="no-referrer"
                className="max-h-[520px] w-full object-contain"
              />
              <p className="mt-2 text-[11px] text-slate-400">
                Validated fallback ECG image · Numerical waveform data not attached to this record.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-slate-50/60 dark:bg-[#081322]">
              <p className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                No ECG Waveform Loaded
              </p>
              <p className="mt-1.5 max-w-lg text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Select a verified clinical ECG case (once authentic datasets are integrated in Phase
                3B) or open a deterministic simulated software test fixture to evaluate calibration,
                layouts, and digital calipers.
              </p>
            </div>
          )
        ) : (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheelZoom}
            className={`relative overflow-auto select-none touch-none ${
              caliperActive ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
            } ${isFullscreen ? 'flex-1 min-h-0' : 'max-h-[680px]'}`}
            style={{ backgroundColor: paperBg }}
          >
            <div
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: '0 0',
                minWidth: prefs.layout === '3x4' || prefs.layout === '6x2' ? '780px' : '640px',
              }}
              className="w-full"
            >
              <svg
                ref={svgRef}
                role="img"
                aria-label={`Interactive 12-lead ECG viewer in ${prefs.layout} layout at ${prefs.paperSpeed} mm/s and ${prefs.gain} mm/mV`}
                viewBox={`0 0 ${geometry.totalWidthMm} ${geometry.totalHeightMm}`}
                className="w-full h-auto block"
              >
                <defs>
                  {/* 1 mm minor grid & 5 mm major grid pattern in exact ECG mm units */}
                  <pattern
                    id="ecg-minor-grid"
                    width="1"
                    height="1"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 1 0 L 0 0 0 1"
                      fill="none"
                      stroke={minorGridStroke}
                      strokeWidth="0.12"
                    />
                  </pattern>
                  <pattern
                    id="ecg-major-grid"
                    width="5"
                    height="5"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="5" height="5" fill="url(#ecg-minor-grid)" />
                    <path
                      d="M 5 0 L 0 0 0 5"
                      fill="none"
                      stroke={majorGridStroke}
                      strokeWidth="0.24"
                    />
                  </pattern>
                </defs>

                {/* Paper background & medical ECG grid */}
                <rect
                  x="0"
                  y="0"
                  width={geometry.totalWidthMm}
                  height={geometry.totalHeightMm}
                  fill={paperBg}
                />
                {prefs.showGrid && (
                  <rect
                    x="0"
                    y="0"
                    width={geometry.totalWidthMm}
                    height={geometry.totalHeightMm}
                    fill="url(#ecg-major-grid)"
                  />
                )}

                {/* Calibration Pulse at left of each row (1.0 mV × 200 ms) */}
                {prefs.showCalibrationPulse &&
                  geometry.rowBaselines.map((row) => (
                    <path
                      key={`cal_${row.rowIdx}`}
                      d={buildCalibrationPulseSvgPath({
                        originXMm: row.originXMm,
                        baselineYMm: row.baselineYMm,
                        paperSpeed: prefs.paperSpeed,
                        gain: prefs.gain,
                      })}
                      fill="none"
                      stroke={traceStroke}
                      strokeWidth="0.32"
                      strokeLinejoin="miter"
                    />
                  ))}

                {/* Sequential column boundaries & time window labels (for 3x4 and 6x2) */}
                {(layoutPlan.mode === '3x4' || layoutPlan.mode === '6x2') &&
                  Array.from({ length: layoutPlan.cols }, (_, colIdx) => {
                    const colPanel = geometry.panels.find(
                      (p) => !p.isRhythmStrip && p.panelKey.includes(`_${colIdx}_0_`)
                    );
                    if (!colPanel) return null;
                    return (
                      <g key={`col_hdr_${colIdx}`}>
                        {colIdx > 0 && (
                          <line
                            x1={colPanel.xMm - 1}
                            y1={4}
                            x2={colPanel.xMm - 1}
                            y2={
                              layoutPlan.mode === '3x4'
                                ? geometry.totalHeightMm - geometry.rowHeightMm - 6
                                : geometry.totalHeightMm - 4
                            }
                            stroke={dividerStroke}
                            strokeWidth="0.28"
                            strokeDasharray="1.2 1.2"
                          />
                        )}
                        <text
                          x={colPanel.xMm + 1}
                          y={4.2}
                          fill={subLabelFill}
                          fontSize="2.2"
                          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        >
                          {colPanel.startTimeSec.toFixed(1)}–{colPanel.endTimeSec.toFixed(1)} s
                        </text>
                      </g>
                    );
                  })}

                {/* Render each lead waveform trace, label, and optional annotations */}
                {geometry.panels.map((panel) => {
                  const d = panelPaths.get(panel.panelKey) || '';
                  const panelAnns = visibleAnnotations.filter(
                    (a) =>
                      (a.lead === panel.lead || a.lead === 'ALL') &&
                      a.startTimeSec >= panel.startTimeSec &&
                      a.startTimeSec <= panel.endTimeSec
                  );
                  const origLabel = waveform.originalLeadLabels?.[panel.lead];

                  return (
                    <g key={panel.panelKey}>
                      {panel.isRhythmStrip && layoutPlan.mode === '3x4' && (
                        <line
                          x1={geometry.marginLeftMm}
                          y1={panel.yMm}
                          x2={geometry.totalWidthMm - 4}
                          y2={panel.yMm}
                          stroke={dividerStroke}
                          strokeWidth="0.25"
                        />
                      )}

                      {prefs.showLeadLabels && (
                        <text
                          x={panel.xMm + 1.2}
                          y={panel.yMm + 4.2}
                          fill={labelFill}
                          fontSize="3.1"
                          fontWeight="700"
                          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                        >
                          {panel.lead}
                          {origLabel ? ` [${origLabel}]` : ''}
                          {panel.isRhythmStrip ? ' (Continuous Rhythm)' : ''}
                        </text>
                      )}

                      {/* Optional Annotations Layer */}
                      {panelAnns.map((ann) => {
                        const x1 =
                          panel.xMm + (ann.startTimeSec - panel.startTimeSec) * prefs.paperSpeed;
                        const x2 =
                          typeof ann.endTimeSec === 'number'
                            ? panel.xMm +
                              (Math.min(panel.endTimeSec, ann.endTimeSec) - panel.startTimeSec) *
                                prefs.paperSpeed
                            : x1;
                        const color = ANNOTATION_COLORS[ann.category] || '#9F1239';
                        return (
                          <g key={`${panel.panelKey}_${ann.id}`}>
                            {x2 > x1 ? (
                              <>
                                <rect
                                  x={x1}
                                  y={panel.yMm + 2}
                                  width={x2 - x1}
                                  height={panel.heightMm - 4}
                                  fill={color}
                                  fillOpacity="0.12"
                                  stroke={color}
                                  strokeWidth="0.25"
                                />
                                <text
                                  x={x1 + 0.8}
                                  y={panel.yMm + panel.heightMm - 2.2}
                                  fill={color}
                                  fontSize="2.1"
                                  fontWeight="600"
                                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                                >
                                  {ann.label}
                                </text>
                              </>
                            ) : (
                              <>
                                <line
                                  x1={x1}
                                  y1={panel.yMm + 3}
                                  x2={x1}
                                  y2={panel.yMm + panel.heightMm - 3}
                                  stroke={color}
                                  strokeWidth="0.3"
                                  strokeDasharray="1 0.8"
                                />
                                <text
                                  x={x1 + 1}
                                  y={panel.yMm + panel.heightMm - 2.2}
                                  fill={color}
                                  fontSize="2.1"
                                  fontWeight="600"
                                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                                >
                                  {ann.label}
                                </text>
                              </>
                            )}
                          </g>
                        );
                      })}

                      {/* Crisp Vector ECG Waveform Trace */}
                      {d && (
                        <path
                          d={d}
                          fill="none"
                          stroke={traceStroke}
                          strokeWidth="0.34"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Interactive Digital Caliper Overlay & Draggable Markers */}
                {caliperActive && svgMarkerA && (
                  <g>
                    {svgMarkerB && svgMarkerA.panel.panelKey === svgMarkerB.panel.panelKey && (
                      <>
                        <rect
                          x={Math.min(svgMarkerA.x, svgMarkerB.x)}
                          y={svgMarkerA.panel.yMm + 1}
                          width={Math.abs(svgMarkerB.x - svgMarkerA.x)}
                          height={svgMarkerA.panel.heightMm - 2}
                          fill="#9F1239"
                          fillOpacity="0.12"
                        />
                        <line
                          x1={svgMarkerA.x}
                          y1={svgMarkerA.y}
                          x2={svgMarkerB.x}
                          y2={svgMarkerB.y}
                          stroke="#9F1239"
                          strokeWidth="0.35"
                          strokeDasharray="1 0.8"
                        />
                      </>
                    )}

                    {/* Marker A vertical line & draggable handle */}
                    <line
                      x1={svgMarkerA.x}
                      y1={svgMarkerA.panel.yMm}
                      x2={svgMarkerA.x}
                      y2={svgMarkerA.panel.yMm + svgMarkerA.panel.heightMm}
                      stroke="#9F1239"
                      strokeWidth="0.4"
                    />
                    <circle
                      cx={svgMarkerA.x}
                      cy={svgMarkerA.y}
                      r="1.4"
                      fill="#9F1239"
                      stroke="#FFFFFF"
                      strokeWidth="0.35"
                      className="cursor-ew-resize"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        setDraggingMarker('A');
                      }}
                    />

                    {/* Marker B vertical line & draggable handle */}
                    {svgMarkerB && (
                      <>
                        <line
                          x1={svgMarkerB.x}
                          y1={svgMarkerB.panel.yMm}
                          x2={svgMarkerB.x}
                          y2={svgMarkerB.panel.yMm + svgMarkerB.panel.heightMm}
                          stroke="#0284C7"
                          strokeWidth="0.4"
                        />
                        <circle
                          cx={svgMarkerB.x}
                          cy={svgMarkerB.y}
                          r="1.4"
                          fill="#0284C7"
                          stroke="#FFFFFF"
                          strokeWidth="0.35"
                          className="cursor-ew-resize"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            setDraggingMarker('B');
                          }}
                        />
                      </>
                    )}
                  </g>
                )}
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Acquisition Clarification & Legend Strip */}
      <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0B172A] px-4 py-2 text-[11px] text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
        <span>{layoutPlan.acquisitionBanner}</span>
        {visibleAnnotations.length > 0 && (
          <span className="font-mono text-[10px] text-[#9F1239] dark:text-rose-400">
            {visibleAnnotations.length} annotation(s):{' '}
            {Array.from(
              new Set(visibleAnnotations.map((a) => ECG_ANNOTATION_CATEGORY_LABELS[a.category]))
            ).join(' · ')}
          </span>
        )}
      </div>
    </div>
  );
};
