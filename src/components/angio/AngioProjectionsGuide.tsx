import React, { useMemo, useState } from 'react';
import { AlertCircle, Compass, Eye, Sliders } from 'lucide-react';
import { ANGIO_STANDARD_PROJECTIONS } from '../../data/angioCurriculum';
import { ANGIO_SCHEMATIC_PROJECTION_BANNER } from '../../types/angiography';

export const AngioProjectionsGuide: React.FC = () => {
  const [selectedCode, setSelectedCode] = useState(ANGIO_STANDARD_PROJECTIONS[0].code);
  const [laoRaoDeg, setLaoRaoDeg] = useState<number>(45); // positive = LAO, negative = RAO
  const [cranCaudDeg, setCranCaudDeg] = useState<number>(-30); // positive = Cranial, negative = Caudal

  const selectedProjection = useMemo(
    () =>
      ANGIO_STANDARD_PROJECTIONS.find((p) => p.code === selectedCode) ||
      ANGIO_STANDARD_PROJECTIONS[0],
    [selectedCode]
  );

  // Find closest standard projection to current C-arm slider position
  const nearestProjection = useMemo(() => {
    let best = ANGIO_STANDARD_PROJECTIONS[0];
    let bestDist = Infinity;
    for (const p of ANGIO_STANDARD_PROJECTIONS) {
      const d = Math.hypot(p.laoRaoDeg - laoRaoDeg, p.cranialCaudalDeg - cranCaudDeg);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
    return { projection: best, distanceDeg: Math.round(bestDist) };
  }, [laoRaoDeg, cranCaudDeg]);

  const applyPreset = (code: typeof selectedCode) => {
    const p = ANGIO_STANDARD_PROJECTIONS.find((item) => item.code === code);
    if (!p) return;
    setSelectedCode(code);
    setLaoRaoDeg(p.laoRaoDeg);
    setCranCaudDeg(p.cranialCaudalDeg);
  };

  // Schematic perspective transform for C-arm visualisation
  const horizontalScale = Math.max(0.45, Math.cos((laoRaoDeg * Math.PI) / 180));
  const skewX = (laoRaoDeg / 60) * 18;
  const verticalShift = (cranCaudDeg / 40) * 24;
  const rotateDeg = (laoRaoDeg / 60) * 14 - (cranCaudDeg / 40) * 10;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900">
          <div className="font-bold tracking-wide uppercase">
            {ANGIO_SCHEMATIC_PROJECTION_BANNER}
          </div>
          <p className="mt-0.5 text-amber-800">
            Schematic C-arm fluoroscopic angulation simulator showing how LAO/RAO and Cranial/Caudal
            tilts separate overlapping segments and expose foreshortened bifurcations.
          </p>
        </div>
      </div>

      {/* Interactive C-Arm Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-slate-950 rounded-xl border border-slate-800 p-5 text-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-bold uppercase tracking-wider">
                C-Arm Perspective
              </span>
              <span
                data-testid="angio-projections-provenance-label"
                className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-700/70 text-[10px] font-semibold text-amber-200"
              >
                Schematic
              </span>
            </div>
            <span className="text-xs font-mono text-amber-300">
              {laoRaoDeg === 0 ? 'AP 0°' : laoRaoDeg > 0 ? `LAO ${laoRaoDeg}°` : `RAO ${Math.abs(laoRaoDeg)}°`}{' '}
              /{' '}
              {cranCaudDeg === 0
                ? '0°'
                : cranCaudDeg > 0
                ? `CRAN ${cranCaudDeg}°`
                : `CAUD ${Math.abs(cranCaudDeg)}°`}
            </span>
          </div>

          {/* Fluoroscopic circular field-of-view schematic */}
          <div className="flex justify-center my-2">
            <svg
              viewBox="0 0 320 260"
              className="w-full max-w-[340px] h-auto"
              role="img"
              aria-label="Schematic C-arm projection preview"
            >
              <circle
                cx="160"
                cy="130"
                r="118"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="2"
              />
              {/* Spine reference marker shifts laterally with LAO/RAO */}
              <rect
                x={152 - laoRaoDeg * 1.1}
                y="24"
                width="16"
                height="212"
                rx="6"
                fill="rgba(148, 163, 184, 0.14)"
                stroke="rgba(148, 163, 184, 0.35)"
                strokeDasharray="4 4"
              />
              <text
                x={160 - laoRaoDeg * 1.1}
                y="38"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="8"
              >
                SPINE
              </text>

              {/* Diaphragm curve rises in cranial views */}
              <path
                d={`M 55 ${215 - cranCaudDeg * 0.7} Q 160 ${185 - cranCaudDeg * 0.9} 265 ${215 - cranCaudDeg * 0.7}`}
                fill="none"
                stroke="rgba(148, 163, 184, 0.3)"
                strokeWidth="2"
                strokeDasharray="5 3"
              />

              {/* Transformed coronary tree schematic */}
              <g
                transform={`translate(160, ${125 + verticalShift * 0.4}) rotate(${rotateDeg}) scale(${horizontalScale}, 1) skewX(${skewX}) translate(-160, -125)`}
              >
                {/* LMCA */}
                <path d="M 162 72 L 182 88" stroke="#facc15" strokeWidth="5" strokeLinecap="round" fill="none" />
                {/* LAD */}
                <path d="M 182 88 Q 204 128 192 204" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" fill="none" />
                {/* D1 */}
                <path d="M 192 114 Q 224 128 242 152" stroke="#fb7185" strokeWidth="2.8" strokeLinecap="round" fill="none" />
                {/* LCx */}
                <path d="M 182 88 Q 144 106 122 158" stroke="#a78bfa" strokeWidth="3.8" strokeLinecap="round" fill="none" />
                {/* OM1 */}
                <path d="M 148 112 Q 134 150 132 184" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                {/* RCA */}
                <path d="M 152 76 Q 108 112 116 172 Q 138 196 176 202" stroke="#38bdf8" strokeWidth="3.8" strokeLinecap="round" fill="none" />
              </g>
            </svg>
          </div>

          {/* Sliders */}
          <div className="space-y-3 mt-3 pt-3 border-t border-slate-800">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">RAO 60°</span>
                <span className="font-semibold text-white">Horizontal Obliquity (RAO ↔ LAO)</span>
                <span className="text-slate-400">LAO 60°</span>
              </div>
              <input
                type="range"
                min={-60}
                max={60}
                step={5}
                value={laoRaoDeg}
                onChange={(e) => setLaoRaoDeg(Number(e.target.value))}
                className="w-full accent-rose-500 h-2 cursor-pointer"
                aria-label="RAO to LAO angle slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Caudal 40°</span>
                <span className="font-semibold text-white">Sagittal Tilt (Caudal ↔ Cranial)</span>
                <span className="text-slate-400">Cranial 40°</span>
              </div>
              <input
                type="range"
                min={-40}
                max={40}
                step={5}
                value={cranCaudDeg}
                onChange={(e) => setCranCaudDeg(Number(e.target.value))}
                className="w-full accent-sky-400 h-2 cursor-pointer"
                aria-label="Caudal to Cranial angle slider"
              />
            </div>
          </div>

          <div className="mt-3 p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs">
            <div className="text-slate-400">Nearest Standard Clinical View:</div>
            <div className="font-bold text-white mt-0.5">
              {nearestProjection.projection.name} ({nearestProjection.projection.typicalAngles})
              <span className="ml-2 font-mono text-[11px] text-amber-300">
                Δ{nearestProjection.distanceDeg}°
              </span>
            </div>
            <p className="text-slate-300 mt-1">
              Best visualised: {nearestProjection.projection.bestVisualisedStructures.join(', ')}.
            </p>
          </div>
        </div>

        {/* Selected Projection Detail Card */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                <Eye className="w-4 h-4" /> Projection Clinical Guide
              </span>
              <span className="text-xs font-mono bg-slate-100 text-slate-800 px-2.5 py-1 rounded">
                {selectedProjection.typicalAngles}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-2">{selectedProjection.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{selectedProjection.shortName}</p>

            <div className="mt-4 space-y-3">
              <div className="p-3.5 rounded-lg bg-emerald-50/70 border border-emerald-200">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                  Best Visualised Structures
                </div>
                <ul className="mt-1.5 space-y-1 text-xs text-emerald-950 list-disc list-inside">
                  {selectedProjection.bestVisualisedStructures.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-lg bg-amber-50/70 border border-amber-200">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
                  Overlap &amp; Foreshortening Limitations
                </div>
                <p className="mt-1 text-xs text-amber-950 leading-relaxed">
                  {selectedProjection.overlapAndForeshorteningNotes}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  Catheterisation Laboratory Tip
                </div>
                <p className="mt-1 text-xs text-slate-800 leading-relaxed">
                  {selectedProjection.clinicalTip}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" />
            Select any of the 10 standard projections below to load its angles into the schematic C-arm simulator.
          </div>
        </div>
      </div>

      {/* All 10 Standard Projections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
        {ANGIO_STANDARD_PROJECTIONS.map((proj) => {
          const active = proj.code === selectedCode;
          return (
            <button
              key={proj.code}
              type="button"
              onClick={() => applyPreset(proj.code)}
              className={`text-left p-3.5 rounded-xl border transition min-h-[88px] ${
                active
                  ? 'border-rose-600 bg-rose-50/70 ring-1 ring-rose-500'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="text-xs font-bold text-slate-900">{proj.shortName}</div>
              <div className="text-[11px] font-mono text-rose-700 mt-0.5">{proj.typicalAngles}</div>
              <div className="text-[11px] text-slate-600 mt-1.5 line-clamp-2">
                {proj.bestVisualisedStructures[0]}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
