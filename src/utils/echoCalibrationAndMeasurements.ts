import type {
  EchoAnnotation,
  EchoCalibratedRegionBounds,
  EchoCalibrationMetadata,
  EchoMeasurementTool,
  EchoMeasurementValue,
  EchoMediaAsset,
  EchoPoint2D,
} from '../types/echo';

export const CLINICAL_CALIBRATION_UNAVAILABLE_LABEL = 'Clinical calibration unavailable' as const;

export interface ViewportTransform {
  /** Rendered media width in CSS pixels at zoom = 1 */
  baseWidth: number;
  /** Rendered media height in CSS pixels at zoom = 1 */
  baseHeight: number;
  /** Original media intrinsic width in pixels */
  mediaWidth: number;
  /** Original media intrinsic height in pixels */
  mediaHeight: number;
  /** Current zoom scale factor (e.g. 1..4) */
  zoom: number;
  /** Pan offset in CSS pixels */
  panX: number;
  panY: number;
}

/**
 * Converts a pointer position relative to the viewport container into
 * original media pixel coordinates. Invariant under zoom, pan, and viewport resize.
 */
export function screenToMediaPoint(
  screenX: number,
  screenY: number,
  viewport: ViewportTransform
): EchoPoint2D {
  const safeZoom = viewport.zoom > 0 ? viewport.zoom : 1;
  const safeBaseW = viewport.baseWidth > 0 ? viewport.baseWidth : viewport.mediaWidth || 1;
  const safeBaseH = viewport.baseHeight > 0 ? viewport.baseHeight : viewport.mediaHeight || 1;

  const unpannedX = (screenX - viewport.panX) / safeZoom;
  const unpannedY = (screenY - viewport.panY) / safeZoom;

  const mediaX = (unpannedX / safeBaseW) * viewport.mediaWidth;
  const mediaY = (unpannedY / safeBaseH) * viewport.mediaHeight;

  return {
    x: clamp(mediaX, 0, viewport.mediaWidth),
    y: clamp(mediaY, 0, viewport.mediaHeight),
  };
}

/**
 * Converts original media pixel coordinates into current viewport CSS pixel coordinates.
 */
export function mediaToScreenPoint(
  point: EchoPoint2D,
  viewport: ViewportTransform
): EchoPoint2D {
  const safeMediaW = viewport.mediaWidth > 0 ? viewport.mediaWidth : 1;
  const safeMediaH = viewport.mediaHeight > 0 ? viewport.mediaHeight : 1;
  return {
    x: (point.x / safeMediaW) * viewport.baseWidth * viewport.zoom + viewport.panX,
    y: (point.y / safeMediaH) * viewport.baseHeight * viewport.zoom + viewport.panY,
  };
}

function clamp(v: number, min: number, max: number): number {
  if (!Number.isFinite(v)) return min;
  return Math.max(min, Math.min(max, v));
}

export function isPointInsideRegion(
  pt: EchoPoint2D,
  region: EchoCalibratedRegionBounds
): boolean {
  return (
    pt.x >= region.x &&
    pt.x <= region.x + region.width &&
    pt.y >= region.y &&
    pt.y <= region.y + region.height
  );
}

/**
 * Finds a single calibrated ultrasound region containing ALL supplied points.
 * Never assumes image-wide pixel spacing applies outside declared ultrasound regions.
 */
export function findCalibratedRegionForPoints(
  calibration: EchoCalibrationMetadata | undefined,
  points: EchoPoint2D[]
): EchoCalibratedRegionBounds | null {
  if (!calibration || calibration.verificationStatus !== 'verified' || points.length === 0) {
    return null;
  }
  for (const region of calibration.regions) {
    if (points.every((pt) => isPointInsideRegion(pt, region))) {
      return region;
    }
  }
  return null;
}

export interface EchoCalibrationToolCheck {
  allowed: boolean;
  requiresQuantitativeCalibration: boolean;
  reason?: string;
  matchedRegion?: EchoCalibratedRegionBounds;
}

export function isQuantitativeClinicalTool(tool: EchoMeasurementTool): boolean {
  return (
    tool === 'distance' ||
    tool === 'polygon' ||
    tool === 'area' ||
    tool === 'freehand' ||
    tool === 'endocardial_border' ||
    tool === 'time_interval' ||
    tool === 'velocity' ||
    tool === 'doppler_envelope'
  );
}

/**
 * Strictly enforces Section 9 calibration rules before permitting quantitative clinical calculations:
 * - Never assume display pixels equal millimetres
 * - Never derive velocity from image height without verified spectral Doppler scale + baseline
 * - Never derive time interval from image width without verified temporal calibration
 * - Never apply calibration outside its verified ultrasound region bounds
 */
export function validateEchoCalibrationForTool(
  calibration: EchoCalibrationMetadata | undefined,
  tool: EchoMeasurementTool,
  points?: EchoPoint2D[]
): EchoCalibrationToolCheck {
  const requiresQuantitativeCalibration = isQuantitativeClinicalTool(tool);

  if (!requiresQuantitativeCalibration) {
    return { allowed: true, requiresQuantitativeCalibration: false };
  }

  if (!calibration || calibration.verificationStatus !== 'verified') {
    return {
      allowed: false,
      requiresQuantitativeCalibration: true,
      reason: CLINICAL_CALIBRATION_UNAVAILABLE_LABEL,
    };
  }

  if (!Array.isArray(calibration.regions) || calibration.regions.length === 0) {
    return {
      allowed: false,
      requiresQuantitativeCalibration: true,
      reason: `${CLINICAL_CALIBRATION_UNAVAILABLE_LABEL} — no verified ultrasound calibration region defined.`,
    };
  }

  const candidateRegions =
    points && points.length > 0
      ? (() => {
          const found = findCalibratedRegionForPoints(calibration, points);
          return found ? [found] : [];
        })()
      : calibration.regions;

  if (candidateRegions.length === 0) {
    return {
      allowed: false,
      requiresQuantitativeCalibration: true,
      reason:
        'Measurement points fall outside the verified calibrated ultrasound region. Place all points inside the calibrated region.',
    };
  }

  if (
    tool === 'distance' ||
    tool === 'polygon' ||
    tool === 'area' ||
    tool === 'freehand' ||
    tool === 'endocardial_border'
  ) {
    const spatialRegion = candidateRegions.find(
      (r) =>
        typeof r.mmPerPixelX === 'number' &&
        r.mmPerPixelX > 0 &&
        typeof r.mmPerPixelY === 'number' &&
        r.mmPerPixelY > 0
    );
    if (!spatialRegion) {
      return {
        allowed: false,
        requiresQuantitativeCalibration: true,
        reason: `${CLINICAL_CALIBRATION_UNAVAILABLE_LABEL} — verified spatial pixel spacing (mm/px) is missing for this region.`,
      };
    }
    return {
      allowed: true,
      requiresQuantitativeCalibration: true,
      matchedRegion: spatialRegion,
    };
  }

  if (tool === 'time_interval') {
    const temporalRegion = candidateRegions.find(
      (r) => typeof r.msPerPixelX === 'number' && r.msPerPixelX > 0
    );
    if (!temporalRegion) {
      return {
        allowed: false,
        requiresQuantitativeCalibration: true,
        reason: `${CLINICAL_CALIBRATION_UNAVAILABLE_LABEL} — verified horizontal temporal calibration (ms/px) is missing for this region.`,
      };
    }
    return {
      allowed: true,
      requiresQuantitativeCalibration: true,
      matchedRegion: temporalRegion,
    };
  }

  if (tool === 'velocity') {
    const velRegion = candidateRegions.find(
      (r) =>
        typeof r.metersPerSecPerPixelY === 'number' &&
        r.metersPerSecPerPixelY > 0 &&
        typeof r.baselineY === 'number' &&
        Number.isFinite(r.baselineY)
    );
    if (!velRegion) {
      return {
        allowed: false,
        requiresQuantitativeCalibration: true,
        reason: `${CLINICAL_CALIBRATION_UNAVAILABLE_LABEL} — verified spectral Doppler velocity scale and zero baseline are required.`,
      };
    }
    return {
      allowed: true,
      requiresQuantitativeCalibration: true,
      matchedRegion: velRegion,
    };
  }

  if (tool === 'doppler_envelope') {
    const dopplerRegion = candidateRegions.find(
      (r) =>
        typeof r.msPerPixelX === 'number' &&
        r.msPerPixelX > 0 &&
        typeof r.metersPerSecPerPixelY === 'number' &&
        r.metersPerSecPerPixelY > 0 &&
        typeof r.baselineY === 'number' &&
        Number.isFinite(r.baselineY)
    );
    if (!dopplerRegion) {
      return {
        allowed: false,
        requiresQuantitativeCalibration: true,
        reason: `${CLINICAL_CALIBRATION_UNAVAILABLE_LABEL} — verified spectral Doppler velocity and temporal calibration are both required.`,
      };
    }
    return {
      allowed: true,
      requiresQuantitativeCalibration: true,
      matchedRegion: dopplerRegion,
    };
  }

  return { allowed: false, requiresQuantitativeCalibration: true, reason: CLINICAL_CALIBRATION_UNAVAILABLE_LABEL };
}

/**
 * Shoelace polygon area in pixel² (or scaled mm² when sx/sy provided).
 */
export function computePolygonArea(
  points: EchoPoint2D[],
  scaleX = 1,
  scaleY = 1
): number {
  if (points.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const p1 = points[i];
    const p2 = points[(i + 1) % points.length];
    sum += p1.x * scaleX * (p2.y * scaleY) - p2.x * scaleX * (p1.y * scaleY);
  }
  return Math.abs(sum) / 2;
}

/**
 * Computes angle in degrees at vertex p2 formed by segments p2->p1 and p2->p3.
 */
export function computeThreePointAngleDeg(
  p1: EchoPoint2D,
  vertex: EchoPoint2D,
  p3: EchoPoint2D,
  scaleX = 1,
  scaleY = 1
): number {
  const v1x = (p1.x - vertex.x) * scaleX;
  const v1y = (p1.y - vertex.y) * scaleY;
  const v2x = (p3.x - vertex.x) * scaleX;
  const v2y = (p3.y - vertex.y) * scaleY;
  const mag1 = Math.hypot(v1x, v1y);
  const mag2 = Math.hypot(v2x, v2y);
  if (mag1 === 0 || mag2 === 0) return 0;
  const cosTheta = clamp((v1x * v2x + v1y * v2y) / (mag1 * mag2), -1, 1);
  return (Math.acos(cosTheta) * 180) / Math.PI;
}

/**
 * Computes deterministic measurement values strictly from original media coordinates
 * and verified region-scoped calibration metadata.
 */
export function computeEchoMeasurementValue(params: {
  tool: EchoMeasurementTool;
  points: EchoPoint2D[];
  calibration?: EchoCalibrationMetadata;
  frameIndex?: number;
  timestampMs?: number;
}): EchoMeasurementValue {
  const { tool, points, calibration, frameIndex, timestampMs } = params;

  if (tool === 'point') {
    const pt = points[0] || { x: 0, y: 0 };
    return {
      calibrated: false,
      displayLabel: `Point (${Math.round(pt.x)}, ${Math.round(pt.y)} px)`,
    };
  }

  if (tool === 'ed_frame_marker' || tool === 'es_frame_marker') {
    const phaseLabel = tool === 'ed_frame_marker' ? 'End-diastole marker' : 'End-systole marker';
    const framePart = typeof frameIndex === 'number' ? `Frame ${frameIndex + 1} · ` : '';
    const timePart = typeof timestampMs === 'number' ? `${Math.round(timestampMs)} ms` : 'static';
    return {
      calibrated: true,
      displayLabel: `${phaseLabel} (${framePart}${timePart})`,
    };
  }

  if (tool === 'angle') {
    if (points.length < 3) {
      return { calibrated: false, displayLabel: 'Select 3 points (arm 1, vertex, arm 2)' };
    }
    const region = findCalibratedRegionForPoints(calibration, points);
    const sx = region?.mmPerPixelX && region.mmPerPixelX > 0 ? region.mmPerPixelX : 1;
    const sy = region?.mmPerPixelY && region.mmPerPixelY > 0 ? region.mmPerPixelY : 1;
    const angleDegrees = Number(computeThreePointAngleDeg(points[0], points[1], points[2], sx, sy).toFixed(1));
    return {
      calibrated: Boolean(region?.mmPerPixelX && region?.mmPerPixelY),
      angleDegrees,
      displayLabel: region?.mmPerPixelX
        ? `${angleDegrees.toFixed(1)}°`
        : `${angleDegrees.toFixed(1)}° (pixel aspect unverified)`,
    };
  }

  const check = validateEchoCalibrationForTool(calibration, tool, points);
  if (!check.allowed || !check.matchedRegion) {
    return {
      calibrated: false,
      displayLabel: CLINICAL_CALIBRATION_UNAVAILABLE_LABEL,
      calibrationNotice: check.reason || CLINICAL_CALIBRATION_UNAVAILABLE_LABEL,
    };
  }

  const region = check.matchedRegion;

  if (tool === 'distance') {
    if (points.length < 2) {
      return { calibrated: true, displayLabel: 'Select 2 points' };
    }
    const dxPx = points[1].x - points[0].x;
    const dyPx = points[1].y - points[0].y;
    const pixelLength = Number(Math.hypot(dxPx, dyPx).toFixed(2));
    const dxMm = dxPx * (region.mmPerPixelX || 0);
    const dyMm = dyPx * (region.mmPerPixelY || 0);
    const distanceMm = Number(Math.hypot(dxMm, dyMm).toFixed(1));
    const distanceCm = Number((distanceMm / 10).toFixed(2));
    return {
      calibrated: true,
      pixelLength,
      distanceMm,
      distanceCm,
      displayLabel: `${distanceMm.toFixed(1)} mm (${distanceCm.toFixed(2)} cm)`,
    };
  }

  if (tool === 'polygon' || tool === 'area' || tool === 'freehand' || tool === 'endocardial_border') {
    if (points.length < 3) {
      return { calibrated: true, displayLabel: 'Trace at least 3 points' };
    }
    const pixelArea = Number(computePolygonArea(points, 1, 1).toFixed(1));
    const areaMm2 = Number(
      computePolygonArea(points, region.mmPerPixelX || 0, region.mmPerPixelY || 0).toFixed(1)
    );
    const areaCm2 = Number((areaMm2 / 100).toFixed(2));
    return {
      calibrated: true,
      pixelArea,
      areaMm2,
      areaCm2,
      displayLabel: `${areaCm2.toFixed(2)} cm² (${Math.round(areaMm2)} mm²)`,
    };
  }

  if (tool === 'time_interval') {
    if (points.length < 2) {
      return { calibrated: true, displayLabel: 'Select 2 horizontal time points' };
    }
    const dxPx = Math.abs(points[1].x - points[0].x);
    const timeIntervalMs = Number((dxPx * (region.msPerPixelX || 0)).toFixed(1));
    return {
      calibrated: true,
      pixelLength: Number(dxPx.toFixed(2)),
      timeIntervalMs,
      displayLabel: `${Math.round(timeIntervalMs)} ms (${(timeIntervalMs / 1000).toFixed(3)} s)`,
    };
  }

  if (tool === 'velocity') {
    if (points.length < 1) {
      return { calibrated: true, displayLabel: 'Click spectral peak' };
    }
    const pt = points[0];
    const baselineY = region.baselineY!;
    const dyPx = Math.abs(pt.y - baselineY);
    const peakVelocityMs = Number((dyPx * (region.metersPerSecPerPixelY || 0)).toFixed(2));
    return {
      calibrated: true,
      pixelLength: Number(dyPx.toFixed(1)),
      peakVelocityMs,
      displayLabel: `${peakVelocityMs.toFixed(2)} m/s`,
    };
  }

  if (tool === 'doppler_envelope') {
    if (points.length < 2) {
      return { calibrated: true, displayLabel: 'Trace spectral envelope along baseline' };
    }
    const baselineY = region.baselineY!;
    const msPerPx = region.msPerPixelX!;
    const vPerPx = region.metersPerSecPerPixelY!;
    // Sort points left-to-right by x for deterministic integration of |v(t)| dt and 4·v(t)² dt
    const sorted = [...points].sort((a, b) => a.x - b.x);
    let maxVelocityMs = 0;
    let vtiMeters = 0;
    let integralFourVSquared = 0;
    for (let i = 0; i < sorted.length; i++) {
      const sv = (baselineY - sorted[i].y) * vPerPx;
      const v = Math.abs(sv);
      if (v > maxVelocityMs) maxVelocityMs = v;
      if (i > 0) {
        const prev = sorted[i - 1];
        const curr = sorted[i];
        const dtSec = ((curr.x - prev.x) * msPerPx) / 1000;
        const svPrev = (baselineY - prev.y) * vPerPx;
        const vPrev = Math.abs(svPrev);
        vtiMeters += 0.5 * (vPrev + v) * dtSec;
        // Exact analytical integral of 4·v(t)² for linear segment: (4·dt/3)·(sv0² + sv0·sv1 + sv1²)
        integralFourVSquared += (4 * dtSec * (svPrev * svPrev + svPrev * sv + sv * sv)) / 3;
      }
    }
    const durationSec = Math.abs(sorted[sorted.length - 1].x - sorted[0].x) * msPerPx / 1000;
    const peakVelocityMs = Number(maxVelocityMs.toFixed(2));
    const vtiCm = Number((vtiMeters * 100).toFixed(1));
    const durationMs = Math.round(durationSec * 1000);
    const peakGradientMmHg = Number((4 * maxVelocityMs * maxVelocityMs).toFixed(1));
    const meanGradientMmHg =
      durationSec > 0 ? Number((integralFourVSquared / durationSec).toFixed(1)) : 0;
    return {
      calibrated: true,
      peakVelocityMs,
      vtiCm,
      peakGradientMmHg,
      meanGradientMmHg,
      timeIntervalMs: durationMs,
      displayLabel: `Vmax ${peakVelocityMs.toFixed(2)} m/s · VTI ${vtiCm.toFixed(1)} cm · Peak ${peakGradientMmHg.toFixed(1)} / Mean ${meanGradientMmHg.toFixed(1)} mmHg`,
    };
  }

  return {
    calibrated: false,
    displayLabel: CLINICAL_CALIBRATION_UNAVAILABLE_LABEL,
  };
}

/**
 * Filters annotations for the currently displayed frame/time and learner submission state.
 * Answer-revealing annotations MUST be hidden when learnerMode is active and answerSubmitted is false.
 */
export function getVisibleEchoAnnotations(params: {
  annotations: EchoAnnotation[];
  asset: EchoMediaAsset;
  currentFrameIndex?: number;
  currentTimeMs: number;
  learnerMode: boolean;
  answerSubmitted: boolean;
  annotationsVisible: boolean;
}): EchoAnnotation[] {
  const {
    annotations,
    asset,
    currentFrameIndex,
    currentTimeMs,
    learnerMode,
    answerSubmitted,
    annotationsVisible,
  } = params;

  if (!annotationsVisible) return [];

  return annotations.filter((ann) => {
    if (ann.assetId !== asset.assetId) return false;
    if (learnerMode && !answerSubmitted && ann.revealsAnswer) {
      return false;
    }
    if (ann.persistence === 'persistent') {
      return true;
    }
    // Frame-specific / time-range annotation visibility
    if (
      asset.frameTimingMode === 'indexed_frames' &&
      typeof currentFrameIndex === 'number' &&
      typeof ann.startFrame === 'number' &&
      typeof ann.endFrame === 'number'
    ) {
      return currentFrameIndex >= ann.startFrame && currentFrameIndex <= ann.endFrame;
    }
    if (typeof ann.startTimeMs === 'number' && typeof ann.endTimeMs === 'number') {
      return currentTimeMs >= ann.startTimeMs && currentTimeMs <= ann.endTimeMs;
    }
    return true;
  });
}

/**
 * Deterministic playback stepping helper.
 * Strictly distinguishes verified indexed frame stepping from approximate browser video seeking.
 */
export function computeNextPlaybackStep(params: {
  asset: EchoMediaAsset;
  direction: 'prev' | 'next';
  currentFrameIndex: number;
  currentTimeSec: number;
  approximateSeekStepSec?: number;
}): {
  mode: 'indexed_frames' | 'approximate_video_seek' | 'static_image';
  nextFrameIndex: number;
  nextTimeSec: number;
} {
  const { asset, direction, currentFrameIndex, currentTimeSec, approximateSeekStepSec = 1 / 30 } =
    params;

  if (asset.frameTimingMode === 'static_image') {
    return { mode: 'static_image', nextFrameIndex: 0, nextTimeSec: 0 };
  }

  if (
    asset.frameTimingMode === 'indexed_frames' &&
    asset.indexedFrames &&
    asset.indexedFrames.length > 0
  ) {
    const count = asset.indexedFrames.length;
    const delta = direction === 'next' ? 1 : -1;
    const nextIdx = (currentFrameIndex + delta + count) % count;
    const nextMs = asset.indexedFrames[nextIdx]?.timestampMs ?? 0;
    return {
      mode: 'indexed_frames',
      nextFrameIndex: nextIdx,
      nextTimeSec: nextMs / 1000,
    };
  }

  // Approximate browser video seek (never claims verified frame accuracy without indexed metadata)
  const deltaSec = direction === 'next' ? approximateSeekStepSec : -approximateSeekStepSec;
  const maxDur = asset.durationSec > 0 ? asset.durationSec : Math.max(currentTimeSec, 0);
  const clamped = clamp(currentTimeSec + deltaSec, 0, maxDur);
  return {
    mode: 'approximate_video_seek',
    nextFrameIndex: currentFrameIndex,
    nextTimeSec: Number(clamped.toFixed(4)),
  };
}
