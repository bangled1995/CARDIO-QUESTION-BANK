import {
  ECHO_TEST_FIXTURE_BANNER,
  type EchoAnnotation,
  type EchoCardiacCycleMarker,
  type EchoMediaAsset,
  type EchoMeasurementOverlay,
} from '../types/echo';

/**
 * Cardiology Masterclass — Phase 4A Deterministic Non-Clinical Software Test Fixtures
 *
 * STRICT ANTI-FABRICATION RULE:
 * These assets NEVER imitate clinical ultrasound anatomy, cardiac chambers, valves,
 * ventricular dysfunction, or clinical Doppler waveforms. They are purely geometric
 * calibration targets, coordinate grids, moving geometric markers, and known-area
 * polygons used solely to verify software playback, coordinate-space overlays,
 * calibration enforcement, and uncalibrated-blocking safeguards.
 */

function toSvgDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

function buildCalibratedGeometrySvg(): string {
  // 800 x 500 coordinate grid:
  // Calibrated 2D test region: x=100..700, y=70..430, scale = 0.20 mm/px (100 px = 20.0 mm)
  // Known marker pair A(200, 150) -> B(450, 150) = 250 px = 50.0 mm (5.00 cm)
  // Known right angle: P1(200, 220) - Vertex(200, 340) - P3(360, 340) = 90.0 deg
  // Known rectangle polygon: (480, 210)-(680, 210)-(680, 310)-(480, 310) = 200x100 px = 40x20 mm = 8.00 cm2
  const gridLines: string[] = [];
  for (let x = 100; x <= 700; x += 50) {
    gridLines.push(
      `<line x1="${x}" y1="70" x2="${x}" y2="430" stroke="#1e293b" stroke-width="${x % 100 === 0 ? 1.2 : 0.6}" />`
    );
  }
  for (let y = 70; y <= 430; y += 50) {
    gridLines.push(
      `<line x1="100" y1="${y}" x2="700" y2="${y}" stroke="#1e293b" stroke-width="${(y - 70) % 100 === 0 ? 1.2 : 0.6}" />`
    );
  }
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#090f1a" />
  <rect x="100" y="70" width="600" height="360" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="6 4" />
  ${gridLines.join('\n  ')}
  <text x="18" y="28" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">${ECHO_TEST_FIXTURE_BANNER}</text>
  <text x="18" y="48" fill="#94a3b8" font-family="monospace" font-size="11">CALIBRATED 2D GEOMETRIC TARGET · REGION [100..700, 70..430] · 100 px = 20.0 mm (0.20 mm/px)</text>

  <!-- Known Distance Target: 250 px = 50.0 mm -->
  <line x1="200" y1="150" x2="450" y2="150" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 3" />
  <circle cx="200" cy="150" r="5" fill="#38bdf8" />
  <circle cx="450" cy="150" r="5" fill="#38bdf8" />
  <text x="200" y="136" fill="#e2e8f0" font-family="monospace" font-size="11">A (200,150) — 250 px = 50.0 mm — B (450,150)</text>

  <!-- Known 90-degree Angle Target -->
  <polyline points="200,220 200,340 360,340" fill="none" stroke="#34d399" stroke-width="2" />
  <circle cx="200" cy="220" r="4" fill="#34d399" />
  <circle cx="200" cy="340" r="4" fill="#34d399" />
  <circle cx="360" cy="340" r="4" fill="#34d399" />
  <text x="212" y="330" fill="#a7f3d0" font-family="monospace" font-size="11">90.0° target vertex (200,340)</text>

  <!-- Known Area Rectangle: 200 x 100 px = 40 x 20 mm = 8.00 cm² -->
  <rect x="480" y="210" width="200" height="100" fill="#38bdf822" stroke="#f472b6" stroke-width="2" />
  <text x="490" y="255" fill="#fbcfe8" font-family="monospace" font-size="11">200 × 100 px</text>
  <text x="490" y="273" fill="#fbcfe8" font-family="monospace" font-size="11">40 × 20 mm = 8.00 cm²</text>

  <!-- Scale bar outside markers -->
  <line x1="100" y1="462" x2="200" y2="462" stroke="#e2e8f0" stroke-width="2" />
  <line x1="100" y1="456" x2="100" y2="468" stroke="#e2e8f0" stroke-width="2" />
  <line x1="200" y1="456" x2="200" y2="468" stroke="#e2e8f0" stroke-width="2" />
  <text x="210" y="466" fill="#cbd5e1" font-family="monospace" font-size="11">100 px = 20.0 mm (2.00 cm) · Outside dashed box = uncalibrated margin</text>
</svg>`;
}

function buildMovingSequenceFrames(frameCount = 24): {
  frameIndex: number;
  timestampMs: number;
  dataUrl: string;
}[] {
  const frames: { frameIndex: number; timestampMs: number; dataUrl: string }[] = [];
  const msPerFrame = 50; // 20 fps deterministic indexed cadence, total 1200 ms cycle
  for (let i = 0; i < frameCount; i++) {
    const phase = (i / frameCount) * Math.PI * 2;
    // Radius oscillates smoothly between 90 px (frame 0: maximum / ED test state) and 50 px (frame 12: minimum / ES test state)
    const radius = Math.round(70 + 20 * Math.cos(phase));
    const markerX = Math.round(160 + (i / (frameCount - 1)) * 480);
    const timestampMs = i * msPerFrame;
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#090f1a" />
  <rect x="80" y="65" width="640" height="350" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="6 4" />
  <text x="18" y="28" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">${ECHO_TEST_FIXTURE_BANNER}</text>
  <text x="18" y="48" fill="#94a3b8" font-family="monospace" font-size="11">INDEXED FRAME SEQUENCE · FRAME ${String(i + 1).padStart(2, '0')}/${frameCount} · t=${timestampMs} ms · 0.25 mm/px</text>

  <!-- Coordinate crosshair -->
  <line x1="400" y1="65" x2="400" y2="415" stroke="#1e293b" stroke-width="1" />
  <line x1="80" y1="230" x2="720" y2="230" stroke="#1e293b" stroke-width="1" />

  <!-- Oscillating geometric circle (pure test target, NOT anatomy) -->
  <circle cx="400" cy="230" r="${radius}" fill="#0284c725" stroke="#38bdf8" stroke-width="2.5" />
  <line x1="${400 - radius}" y1="230" x2="${400 + radius}" y2="230" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 3" />
  <text x="400" y="224" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="12">GEOMETRIC TARGET</text>
  <text x="400" y="244" text-anchor="middle" fill="#a7f3d0" font-family="monospace" font-size="11">Diameter = ${radius * 2} px (${(radius * 2 * 0.25).toFixed(1)} mm)</text>

  <!-- Deterministic frame progress track -->
  <line x1="160" y1="382" x2="640" y2="382" stroke="#334155" stroke-width="3" />
  <circle cx="${markerX}" cy="382" r="7" fill="#fbbf24" />
  <text x="160" y="404" fill="#94a3b8" font-family="monospace" font-size="10">Frame 0: Max diameter (180 px = 45.0 mm) · Frame 12: Min diameter (100 px = 25.0 mm)</text>
  <text x="80" y="458" fill="#cbd5e1" font-family="monospace" font-size="11">Verified indexed frames (${msPerFrame} ms/frame) — supports exact single-frame stepping &amp; cycle marker testing</text>
</svg>`;
    frames.push({
      frameIndex: i,
      timestampMs,
      dataUrl: toSvgDataUrl(svg),
    });
  }
  return frames;
}

function buildCalibratedSpectralGridSvg(): string {
  // 800 x 500 spectral coordinate test fixture (pure geometric trapezoid on calibrated time/velocity axes, NOT clinical Doppler)
  // Calibrated spectral region: x=100..700 (600 px = 1200 ms -> 2.0 ms/px)
  // y=80..420 (baseline y=140, 100 px = 1.00 m/s -> 0.01 m/s per px downward)
  // Known synthetic triangle/trapezoid peak at y=340 (200 px below baseline = 2.00 m/s) over width 150 px (300 ms)
  const vLines: string[] = [];
  for (let x = 100; x <= 700; x += 50) {
    vLines.push(`<line x1="${x}" y1="80" x2="${x}" y2="420" stroke="#1e293b" stroke-width="1" />`);
  }
  const hLines: string[] = [];
  for (let y = 90; y <= 390; y += 50) {
    hLines.push(`<line x1="100" y1="${y}" x2="700" y2="${y}" stroke="#1e293b" stroke-width="1" />`);
  }
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#090f1a" />
  <rect x="100" y="80" width="600" height="340" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="6 4" />
  ${vLines.join('\n  ')}
  ${hLines.join('\n  ')}
  <text x="18" y="28" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">${ECHO_TEST_FIXTURE_BANNER}</text>
  <text x="18" y="48" fill="#94a3b8" font-family="monospace" font-size="11">CALIBRATED SYNTHETIC TIME-VELOCITY GRID · X: 2.0 ms/px (50 px = 100 ms) · Y: 0.01 m/s per px (100 px = 1.00 m/s)</text>

  <!-- Zero velocity baseline at y=140 -->
  <line x1="100" y1="140" x2="700" y2="140" stroke="#f8fafc" stroke-width="2" />
  <text x="42" y="144" fill="#f8fafc" font-family="monospace" font-size="11">0.0 m/s</text>
  <text x="42" y="244" fill="#cbd5e1" font-family="monospace" font-size="11">-1.0 m/s</text>
  <text x="42" y="344" fill="#cbd5e1" font-family="monospace" font-size="11">-2.0 m/s</text>
  <text x="42" y="94" fill="#cbd5e1" font-family="monospace" font-size="11">+0.5 m/s</text>

  <!-- Pure geometric triangular test envelope (base 200..350 = 150 px = 300 ms, apex at y=340 = 2.00 m/s) -->
  <polygon points="200,140 275,340 350,140" fill="#38bdf833" stroke="#38bdf8" stroke-width="2.5" />
  <circle cx="275" cy="340" r="5" fill="#f43f5e" />
  <text x="370" y="344" fill="#fda4af" font-family="monospace" font-size="11">Geometric peak (275,340): Δy=200 px → 2.00 m/s</text>
  <text x="200" y="128" fill="#a7f3d0" font-family="monospace" font-size="11">Base width: 150 px → 300 ms · Triangle VTI = 0.5 × 200 cm/s × 0.30 s = 30.0 cm</text>

  <!-- Time ticks -->
  <text x="100" y="440" fill="#94a3b8" font-family="monospace" font-size="10">0 ms</text>
  <text x="200" y="440" fill="#94a3b8" font-family="monospace" font-size="10">200 ms</text>
  <text x="300" y="440" fill="#94a3b8" font-family="monospace" font-size="10">400 ms</text>
  <text x="400" y="440" fill="#94a3b8" font-family="monospace" font-size="10">600 ms</text>
  <text x="500" y="440" fill="#94a3b8" font-family="monospace" font-size="10">800 ms</text>
  <text x="600" y="440" fill="#94a3b8" font-family="monospace" font-size="10">1000 ms</text>
  <text x="680" y="440" fill="#94a3b8" font-family="monospace" font-size="10">1200 ms</text>
</svg>`;
}

function buildUncalibratedGeometrySvg(): string {
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#090f1a" />
  <rect x="80" y="70" width="640" height="350" fill="#111827" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="8 6" />
  <text x="18" y="28" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">${ECHO_TEST_FIXTURE_BANNER}</text>
  <text x="18" y="48" fill="#fca5a5" font-family="monospace" font-size="11">UNCALIBRATED TEST TARGET · NO VERIFIED SPATIAL / TEMPORAL / VELOCITY CALIBRATION</text>
  <rect x="220" y="150" width="360" height="180" fill="#f59e0b18" stroke="#f59e0b" stroke-width="2" />
  <text x="400" y="232" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="14" font-weight="bold">Clinical calibration unavailable</text>
  <text x="400" y="256" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="11">Visual inspection &amp; qualitative annotations permitted; quantitative clinical units blocked.</text>
</svg>`;
}

export interface EchoSoftwareTestFixtureSet {
  id: string;
  name: string;
  purpose: string;
  banner: typeof ECHO_TEST_FIXTURE_BANNER;
  assets: EchoMediaAsset[];
  referenceMeasurements: EchoMeasurementOverlay[];
  referenceCycleMarkers: EchoCardiacCycleMarker[];
  sampleAnnotations: EchoAnnotation[];
}

const MOVING_SEQUENCE_FRAMES = buildMovingSequenceFrames(24);

export const ECHO_SOFTWARE_TEST_FIXTURES: readonly EchoSoftwareTestFixtureSet[] = [
  {
    id: 'fixture-calibrated-2d-geometry',
    name: 'Test Fixture 1 · Calibrated 2D Distance, Angle & Area Grid',
    purpose:
      'Verifies zoom/pan-invariant pixel-space measurements, calibrated distance (50.0 mm), right-angle accuracy (90.0°), and polygon area (8.00 cm²) inside a verified 2D region while rejecting out-of-region measurements.',
    banner: ECHO_TEST_FIXTURE_BANNER,
    assets: [
      {
        assetId: 'fixture_2d_calibrated_grid',
        opaqueFilename: 'fixture_2d_calibrated_grid.svg',
        neutralLabel: 'Fixture A · Calibrated 2D Geometric Grid (0.20 mm/px)',
        mediaKind: 'static_image',
        mimeType: 'image/svg+xml',
        mediaUrl: toSvgDataUrl(buildCalibratedGeometrySvg()),
        view: 'Other / Custom',
        modality: '2D_TTE',
        widthPx: 800,
        heightPx: 500,
        durationSec: 0,
        frameTimingMode: 'static_image',
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'verified',
          regions: [
            {
              regionId: 'region_2d_grid',
              label: 'Verified 2D Geometric Calibration Box',
              regionType: 'test_grid',
              x: 100,
              y: 70,
              width: 600,
              height: 360,
              mmPerPixelX: 0.2,
              mmPerPixelY: 0.2,
            },
          ],
          spatialUnit: 'mm',
          calibrationSource: 'Deterministic SVG coordinate fixture (100 px = 20.0 mm)',
          verifiedBy: 'Phase 4A Software Verification Suite',
          verifiedAtIso: '2026-11-30T00:00:00Z',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
    ],
    referenceMeasurements: [
      {
        id: 'ref-dist-50mm',
        assetId: 'fixture_2d_calibrated_grid',
        tool: 'distance',
        label: 'Reference Distance A–B (50.0 mm)',
        points: [
          { x: 200, y: 150 },
          { x: 450, y: 150 },
        ],
        computed: {
          calibrated: true,
          pixelLength: 250,
          distanceMm: 50.0,
          distanceCm: 5.0,
          displayLabel: '50.0 mm (5.00 cm)',
        },
        authorRole: 'specialist',
        revealsAnswer: true,
        createdAtIso: '2026-11-30T00:00:00Z',
      },
      {
        id: 'ref-area-8cm2',
        assetId: 'fixture_2d_calibrated_grid',
        tool: 'polygon',
        label: 'Reference Polygon Area (8.00 cm²)',
        points: [
          { x: 480, y: 210 },
          { x: 680, y: 210 },
          { x: 680, y: 310 },
          { x: 480, y: 310 },
        ],
        computed: {
          calibrated: true,
          pixelArea: 20000,
          areaMm2: 800,
          areaCm2: 8.0,
          displayLabel: '8.00 cm² (800 mm²)',
        },
        authorRole: 'specialist',
        revealsAnswer: true,
        createdAtIso: '2026-11-30T00:00:00Z',
      },
    ],
    referenceCycleMarkers: [],
    sampleAnnotations: [
      {
        id: 'ann-fixture-public',
        assetId: 'fixture_2d_calibrated_grid',
        view: 'Other / Custom',
        category: 'Artefact / pitfall',
        title: 'Calibration region boundary (non-spoiler)',
        description:
          'Points placed outside the dashed cyan box are deliberately outside the verified region and must block calibrated clinical units.',
        anchor: { x: 100, y: 70 },
        shapeType: 'pin',
        persistence: 'persistent',
        revealsAnswer: false,
      },
      {
        id: 'ann-fixture-protected',
        assetId: 'fixture_2d_calibrated_grid',
        view: 'Other / Custom',
        category: 'Chamber wall / border',
        title: 'Protected specialist reference note (hidden pre-submit)',
        description: 'Known 8.00 cm² test rectangle verified at 0.20 mm/px.',
        anchor: { x: 580, y: 260 },
        shapeType: 'pin',
        persistence: 'persistent',
        revealsAnswer: true,
      },
    ],
  },
  {
    id: 'fixture-indexed-cine-sequence',
    name: 'Test Fixture 2 · Time-Indexed Moving Geometric Frame Sequence (24 Frames)',
    purpose:
      'Verifies cine playback, loop, playback speeds (0.25×–2×), verified frame-accurate stepping, ED/ES cycle markers, frame-range annotations, and multi-view playback-clock alignment.',
    banner: ECHO_TEST_FIXTURE_BANNER,
    assets: [
      {
        assetId: 'fixture_indexed_sequence_a',
        opaqueFilename: 'fixture_indexed_sequence_a.seq',
        neutralLabel: 'Fixture B1 · Indexed Moving Target (24 frames, 50 ms/frame)',
        mediaKind: 'indexed_frame_sequence',
        mimeType: 'image/svg+xml',
        mediaUrl: MOVING_SEQUENCE_FRAMES[0].dataUrl,
        indexedFrames: MOVING_SEQUENCE_FRAMES,
        view: 'Other / Custom',
        modality: '2D_TTE',
        widthPx: 800,
        heightPx: 500,
        durationSec: 1.2,
        frameTimingMode: 'indexed_frames',
        verifiedFrameCount: 24,
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'verified',
          regions: [
            {
              regionId: 'region_seq_a',
              label: 'Verified Sequence Calibration Box',
              regionType: 'test_grid',
              x: 80,
              y: 65,
              width: 640,
              height: 350,
              mmPerPixelX: 0.25,
              mmPerPixelY: 0.25,
            },
          ],
          verifiedMsPerFrame: 50,
          spatialUnit: 'mm',
          temporalUnit: 'ms',
          calibrationSource: 'Deterministic 24-frame sequence (50 ms/frame, 0.25 mm/px)',
          verifiedBy: 'Phase 4A Software Verification Suite',
          verifiedAtIso: '2026-11-30T00:00:00Z',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
      {
        assetId: 'fixture_indexed_sequence_b',
        opaqueFilename: 'fixture_indexed_sequence_b.seq',
        neutralLabel: 'Fixture B2 · Companion Indexed Target (Multi-View Test)',
        mediaKind: 'indexed_frame_sequence',
        mimeType: 'image/svg+xml',
        mediaUrl: MOVING_SEQUENCE_FRAMES[6].dataUrl,
        indexedFrames: MOVING_SEQUENCE_FRAMES,
        view: 'Other / Custom',
        modality: '2D_TTE',
        widthPx: 800,
        heightPx: 500,
        durationSec: 1.2,
        frameTimingMode: 'indexed_frames',
        verifiedFrameCount: 24,
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'verified',
          regions: [
            {
              regionId: 'region_seq_b',
              label: 'Verified Sequence Calibration Box',
              regionType: 'test_grid',
              x: 80,
              y: 65,
              width: 640,
              height: 350,
              mmPerPixelX: 0.25,
              mmPerPixelY: 0.25,
            },
          ],
          verifiedMsPerFrame: 50,
          spatialUnit: 'mm',
          temporalUnit: 'ms',
          calibrationSource: 'Deterministic 24-frame companion sequence (non-ECG-gated)',
          verifiedBy: 'Phase 4A Software Verification Suite',
          verifiedAtIso: '2026-11-30T00:00:00Z',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
    ],
    referenceMeasurements: [],
    referenceCycleMarkers: [
      {
        id: 'ref-ed-frame-0',
        assetId: 'fixture_indexed_sequence_a',
        phase: 'end_diastole',
        label: 'Reference Max-Diameter Frame (Frame 1 / 0 ms)',
        frameIndex: 0,
        timestampMs: 0,
        beatNumber: 1,
        authorRole: 'specialist',
        revealsAnswer: true,
      },
      {
        id: 'ref-es-frame-12',
        assetId: 'fixture_indexed_sequence_a',
        phase: 'end_systole',
        label: 'Reference Min-Diameter Frame (Frame 13 / 600 ms)',
        frameIndex: 12,
        timestampMs: 600,
        beatNumber: 1,
        authorRole: 'specialist',
        revealsAnswer: true,
      },
    ],
    sampleAnnotations: [
      {
        id: 'ann-seq-frame-specific',
        assetId: 'fixture_indexed_sequence_a',
        view: 'Other / Custom',
        category: 'Chamber wall / border',
        title: 'Frame-specific marker (Frames 11–15 only)',
        description:
          'Demonstrates frame-range annotation visibility: appears strictly during frames 11–15 (minimum target diameter).',
        anchor: { x: 400, y: 180 },
        shapeType: 'pin',
        persistence: 'frame_range',
        startFrame: 10,
        endFrame: 14,
        revealsAnswer: false,
      },
    ],
  },
  {
    id: 'fixture-calibrated-spectral-grid',
    name: 'Test Fixture 3 · Calibrated Synthetic Time-Velocity Spectral Grid',
    purpose:
      'Verifies region-scoped temporal interval (300 ms), velocity (2.00 m/s), and Doppler envelope trace (30.0 cm VTI) measurements using explicit verified spectral Doppler scales.',
    banner: ECHO_TEST_FIXTURE_BANNER,
    assets: [
      {
        assetId: 'fixture_spectral_grid_calibrated',
        opaqueFilename: 'fixture_spectral_grid_calibrated.svg',
        neutralLabel: 'Fixture C · Calibrated Synthetic Spectral Grid (2.0 ms/px, 0.01 m/s/px)',
        mediaKind: 'static_image',
        mimeType: 'image/svg+xml',
        mediaUrl: toSvgDataUrl(buildCalibratedSpectralGridSvg()),
        view: 'Spectral Doppler recording',
        modality: 'CW_Doppler',
        widthPx: 800,
        heightPx: 500,
        durationSec: 0,
        frameTimingMode: 'static_image',
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'verified',
          regions: [
            {
              regionId: 'region_spectral_grid',
              label: 'Verified Spectral Time-Velocity Region',
              regionType: 'spectral_doppler',
              x: 100,
              y: 80,
              width: 600,
              height: 340,
              msPerPixelX: 2.0,
              metersPerSecPerPixelY: 0.01,
              baselineY: 140,
            },
          ],
          temporalUnit: 'ms',
          velocityUnit: 'm/s',
          calibrationSource: 'Deterministic spectral test grid (baseline y=140, 100 px = 1.00 m/s, 50 px = 100 ms)',
          verifiedBy: 'Phase 4A Software Verification Suite',
          verifiedAtIso: '2026-11-30T00:00:00Z',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
    ],
    referenceMeasurements: [
      {
        id: 'ref-spectral-velocity',
        assetId: 'fixture_spectral_grid_calibrated',
        tool: 'velocity',
        label: 'Reference Peak Velocity (2.00 m/s)',
        points: [{ x: 275, y: 340 }],
        computed: {
          calibrated: true,
          peakVelocityMs: 2.0,
          displayLabel: '2.00 m/s (Δy = 200 px from baseline)',
        },
        authorRole: 'specialist',
        revealsAnswer: true,
        createdAtIso: '2026-11-30T00:00:00Z',
      },
    ],
    referenceCycleMarkers: [],
    sampleAnnotations: [],
  },
  {
    id: 'fixture-uncalibrated-safeguard',
    name: 'Test Fixture 4 · Uncalibrated Media Safeguard Verification',
    purpose:
      'Verifies that uncalibrated media permits visual inspection and qualitative annotations while strictly blocking quantitative clinical measurements and displaying "Clinical calibration unavailable".',
    banner: ECHO_TEST_FIXTURE_BANNER,
    assets: [
      {
        assetId: 'fixture_uncalibrated_target',
        opaqueFilename: 'fixture_uncalibrated_target.svg',
        neutralLabel: 'Fixture D · Uncalibrated Geometric Target (Quantitative Tools Blocked)',
        mediaKind: 'static_image',
        mimeType: 'image/svg+xml',
        mediaUrl: toSvgDataUrl(buildUncalibratedGeometrySvg()),
        view: 'Other / Custom',
        modality: '2D_TTE',
        widthPx: 800,
        heightPx: 500,
        durationSec: 0,
        frameTimingMode: 'static_image',
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'unavailable',
          regions: [],
          calibrationSource: 'Intentionally uncalibrated test fixture',
          notes: 'Demonstrates mandatory quantitative measurement lockout.',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
    ],
    referenceMeasurements: [],
    referenceCycleMarkers: [],
    sampleAnnotations: [
      {
        id: 'ann-uncalibrated-qualitative',
        assetId: 'fixture_uncalibrated_target',
        view: 'Other / Custom',
        category: 'Artefact / pitfall',
        title: 'Qualitative visual annotation permitted',
        description:
          'Even without physical calibration, qualitative point annotations and visual inspection remain functional while mm/cm/cm²/ms/m/s clinical calculations stay locked.',
        anchor: { x: 400, y: 150 },
        shapeType: 'pin',
        persistence: 'persistent',
        revealsAnswer: false,
      },
    ],
  },
  {
    id: 'fixture-biplane-disks-math',
    name: 'Test Fixture 5 · Paired Calibrated Geometric Ellipses (Simpson Biplane Disk Math)',
    purpose:
      'Purely geometric paired calibrated ellipses (Plane A & Plane B at 0.20 mm/px, ED 5.0×5.0×8.0 cm → exact 104.72 mL; ES 3.6×3.6×6.6 cm → exact 44.79 mL; exact LVEF 57.2%) verifying N-disk orthogonal chord summation without imitating cardiac anatomy.',
    banner: ECHO_TEST_FIXTURE_BANNER,
    assets: [
      {
        assetId: 'fixture_biplane_plane_a',
        opaqueFilename: 'fixture_biplane_plane_a.svg',
        neutralLabel: 'Fixture E1 · Calibrated Geometric Ellipse Plane A (0.20 mm/px)',
        mediaKind: 'static_image',
        mimeType: 'image/svg+xml',
        mediaUrl: toSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#090f1a" />
  <rect x="80" y="60" width="640" height="390" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="6 4" />
  <text x="18" y="28" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">${ECHO_TEST_FIXTURE_BANNER}</text>
  <text x="18" y="46" fill="#94a3b8" font-family="monospace" font-size="11">PAIRED GEOMETRIC ELLIPSE PLANE A (0.20 mm/px) · ED: width=250px (5.0cm), L=400px (8.0cm) · ES: width=180px (3.6cm), L=330px (6.6cm)</text>
  <ellipse cx="260" cy="255" rx="125" ry="200" fill="#38bdf822" stroke="#38bdf8" stroke-width="2" />
  <line x1="260" y1="55" x2="260" y2="455" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 4" />
  <text x="260" y="250" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="11">ED Geometric Ellipse A</text>
  <text x="260" y="268" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="10">a=5.00 cm · L=8.00 cm</text>
  <ellipse cx="560" cy="255" rx="90" ry="165" fill="#f472b622" stroke="#f472b6" stroke-width="2" />
  <text x="560" y="250" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="11">ES Geometric Ellipse A</text>
  <text x="560" y="268" text-anchor="middle" fill="#fbcfe8" font-family="monospace" font-size="10">a=3.60 cm · L=6.60 cm</text>
</svg>`),
        view: 'Apical 4-chamber (A4C)',
        modality: '2D_TTE',
        widthPx: 800,
        heightPx: 500,
        durationSec: 0,
        frameTimingMode: 'static_image',
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'verified',
          regions: [
            {
              regionId: 'region_biplane_a',
              label: 'Verified Biplane Geometry Plane A',
              regionType: 'test_grid',
              x: 80,
              y: 60,
              width: 640,
              height: 390,
              mmPerPixelX: 0.2,
              mmPerPixelY: 0.2,
            },
          ],
          spatialUnit: 'mm',
          calibrationSource: 'Deterministic SVG geometric ellipse fixture Plane A (0.20 mm/px)',
          verifiedBy: 'Phase 4C Software Verification Suite',
          verifiedAtIso: '2026-11-30T00:00:00Z',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
      {
        assetId: 'fixture_biplane_plane_b',
        opaqueFilename: 'fixture_biplane_plane_b.svg',
        neutralLabel: 'Fixture E2 · Calibrated Geometric Ellipse Plane B (0.20 mm/px)',
        mediaKind: 'static_image',
        mimeType: 'image/svg+xml',
        mediaUrl: toSvgDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#090f1a" />
  <rect x="80" y="60" width="640" height="390" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="6 4" />
  <text x="18" y="28" fill="#fbbf24" font-family="monospace" font-size="13" font-weight="bold">${ECHO_TEST_FIXTURE_BANNER}</text>
  <text x="18" y="46" fill="#94a3b8" font-family="monospace" font-size="11">PAIRED GEOMETRIC ELLIPSE PLANE B (0.20 mm/px) · EXACT PROLATE SPHEROID: EDV=104.72 mL · ESV=44.79 mL · LVEF=57.2%</text>
  <ellipse cx="260" cy="255" rx="125" ry="200" fill="#34d39922" stroke="#34d399" stroke-width="2" />
  <text x="260" y="250" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="11">ED Geometric Ellipse B</text>
  <text x="260" y="268" text-anchor="middle" fill="#a7f3d0" font-family="monospace" font-size="10">b=5.00 cm · L=8.00 cm</text>
  <ellipse cx="560" cy="255" rx="90" ry="165" fill="#fbbf2422" stroke="#fbbf24" stroke-width="2" />
  <text x="560" y="250" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="11">ES Geometric Ellipse B</text>
  <text x="560" y="268" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="10">b=3.60 cm · L=6.60 cm</text>
</svg>`),
        view: 'Apical 2-chamber (A2C)',
        modality: '2D_TTE',
        widthPx: 800,
        heightPx: 500,
        durationSec: 0,
        frameTimingMode: 'static_image',
        variableFrameRatePossible: false,
        calibration: {
          verificationStatus: 'verified',
          regions: [
            {
              regionId: 'region_biplane_b',
              label: 'Verified Biplane Geometry Plane B',
              regionType: 'test_grid',
              x: 80,
              y: 60,
              width: 640,
              height: 390,
              mmPerPixelX: 0.2,
              mmPerPixelY: 0.2,
            },
          ],
          spatialUnit: 'mm',
          calibrationSource: 'Deterministic SVG geometric ellipse fixture Plane B (0.20 mm/px)',
          verifiedBy: 'Phase 4C Software Verification Suite',
          verifiedAtIso: '2026-11-30T00:00:00Z',
        },
        hasBurnedInDiagnosticLabel: false,
        physiologicallySynchronized: false,
        ecgTimingReferenceAvailable: false,
        isSoftwareTestFixture: true,
        softwareFixtureNotice: ECHO_TEST_FIXTURE_BANNER,
      },
    ],
    referenceMeasurements: [],
    referenceCycleMarkers: [],
    sampleAnnotations: [],
  },
];

/**
 * Generates deterministic high-resolution geometric ellipse points in pixel space
 * purely for software testing of Simpson's biplane N-disk orthogonal chord summation.
 */
export function buildGeometricEllipseContourPx(params: {
  centerX: number;
  centerY: number;
  radiusXPx: number;
  radiusYPx: number;
  sampleCount?: number;
}): {
  points: { x: number; y: number }[];
  apexPointPx: { x: number; y: number };
  annulusPoint1Px: { x: number; y: number };
  annulusPoint2Px: { x: number; y: number };
} {
  const n = params.sampleCount ?? 72;
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const theta = (i / n) * Math.PI * 2;
    points.push({
      x: params.centerX + params.radiusXPx * Math.cos(theta),
      y: params.centerY + params.radiusYPx * Math.sin(theta),
    });
  }
  return {
    points,
    apexPointPx: { x: params.centerX, y: params.centerY - params.radiusYPx },
    annulusPoint1Px: { x: params.centerX - 10, y: params.centerY + params.radiusYPx },
    annulusPoint2Px: { x: params.centerX + 10, y: params.centerY + params.radiusYPx },
  };
}

