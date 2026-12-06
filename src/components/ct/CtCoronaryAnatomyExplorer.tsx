import React, { useMemo, useState } from 'react';
import { AlertCircle, Compass, GitBranch } from 'lucide-react';
import {
  CORONARY_ANOMALIES_REFERENCE,
  SCCT_18_CORONARY_SEGMENTS,
} from '../../data/ctCurriculum';
import { CT_SCHEMATIC_ANATOMY_BANNER } from '../../types/ct';

const VESSEL_COLORS: Record<string, string> = {
  LM: '#e11d48',
  LAD: '#0284c7',
  LCx: '#7c3aed',
  RCA: '#d97706',
  Ramus: '#059669',
};

export const CtCoronaryAnatomyExplorer: React.FC = () => {
  const [selectedSegNum, setSelectedSegNum] = useState<number>(5);
  const [dominance, setDominance] = useState<'right' | 'left' | 'codominant'>('right');
  const [vesselFilter, setVesselFilter] = useState<'ALL' | 'LM' | 'LAD' | 'LCx' | 'RCA' | 'Ramus'>('ALL');

  const selectedSegment = useMemo(
    () =>
      SCCT_18_CORONARY_SEGMENTS.find((s) => s.segmentNumber === selectedSegNum) ||
      SCCT_18_CORONARY_SEGMENTS[4],
    [selectedSegNum]
  );

  const visibleSegments = useMemo(
    () =>
      vesselFilter === 'ALL'
        ? SCCT_18_CORONARY_SEGMENTS
        : SCCT_18_CORONARY_SEGMENTS.filter((s) => s.vessel === vesselFilter),
    [vesselFilter]
  );

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg px-4 py-2.5 flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
        <AlertCircle className="w-4 h-4 shrink-0" />
        <span>{CT_SCHEMATIC_ANATOMY_BANNER}</span>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Compass className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              Interactive 18-Segment SCCT Coronary Anatomy Explorer
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any segment on the schematic coronary tree (SCCT 2014 modified 18-segment model) to inspect landmarks, dominance rules, and reporting pearls.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Dominance:</span>
            {(['right', 'left', 'codominant'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDominance(d)}
                className={`px-2.5 py-1.5 rounded-md border font-medium transition-colors ${
                  dominance === d
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {d === 'right' ? 'Right (~85%)' : d === 'left' ? 'Left (~8–10%)' : 'Co-dominant (~5–7%)'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive SVG schematic */}
          <div className="lg:col-span-6 bg-slate-950 rounded-xl p-4 border border-slate-800">
            <svg viewBox="0 0 420 340" className="w-full h-auto" role="img" aria-label="18-segment SCCT coronary tree schematic">
              {/* Aortic root ring */}
              <circle cx="170" cy="78" r="28" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
              <text x="170" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="600">
                Ao Root
              </text>

              {/* RCA path */}
              <path
                d="M 142 86 C 110 98, 86 135, 82 175 C 78 215, 95 238, 108 246 L 168 278"
                fill="none"
                stroke={VESSEL_COLORS.RCA}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity={dominance === 'left' ? 0.55 : 0.95}
              />
              {dominance !== 'left' && (
                <path
                  d="M 108 246 L 128 286"
                  fill="none"
                  stroke={VESSEL_COLORS.RCA}
                  strokeWidth="3"
                  strokeDasharray="4 2"
                />
              )}

              {/* LM */}
              <path
                d="M 196 86 L 230 102"
                fill="none"
                stroke={VESSEL_COLORS.LM}
                strokeWidth="5.5"
                strokeLinecap="round"
              />

              {/* LAD + Diagonals */}
              <path
                d="M 230 102 C 254 128, 266 164, 266 196 C 266 232, 264 252, 260 272"
                fill="none"
                stroke={VESSEL_COLORS.LAD}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path d="M 256 144 L 306 168" fill="none" stroke={VESSEL_COLORS.LAD} strokeWidth="3" />
              <path d="M 265 202 L 302 224" fill="none" stroke={VESSEL_COLORS.LAD} strokeWidth="2.8" />

              {/* Ramus */}
              <path
                d="M 230 102 L 294 128"
                fill="none"
                stroke={VESSEL_COLORS.Ramus}
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />

              {/* LCx + OMs */}
              <path
                d="M 230 102 C 276 96, 318 128, 332 198 C 336 226, 326 254, 306 276"
                fill="none"
                stroke={VESSEL_COLORS.LCx}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <path d="M 312 136 L 344 148" fill="none" stroke={VESSEL_COLORS.LCx} strokeWidth="3" />
              <path d="M 332 204 L 350 238" fill="none" stroke={VESSEL_COLORS.LCx} strokeWidth="2.8" />
              {dominance !== 'right' && (
                <>
                  <path d="M 306 276 L 288 284" fill="none" stroke={VESSEL_COLORS.LCx} strokeWidth="3" strokeDasharray="4 2" />
                  <path d="M 306 276 L 324 274" fill="none" stroke={VESSEL_COLORS.LCx} strokeWidth="2.8" strokeDasharray="4 2" />
                </>
              )}

              {/* Clickable Segment Nodes */}
              {SCCT_18_CORONARY_SEGMENTS.map((seg) => {
                const isSelected = seg.segmentNumber === selectedSegNum;
                const dimmed = vesselFilter !== 'ALL' && seg.vessel !== vesselFilter;
                return (
                  <g
                    key={seg.segmentNumber}
                    onClick={() => setSelectedSegNum(seg.segmentNumber)}
                    style={{ cursor: 'pointer' }}
                    opacity={dimmed ? 0.25 : 1}
                  >
                    <circle
                      cx={seg.svgX}
                      cy={seg.svgY}
                      r={isSelected ? 14 : 11}
                      fill={isSelected ? '#ffffff' : VESSEL_COLORS[seg.vessel]}
                      stroke={isSelected ? VESSEL_COLORS[seg.vessel] : '#0f172a'}
                      strokeWidth={isSelected ? 3 : 1.5}
                    />
                    <text
                      x={seg.svgX}
                      y={seg.svgY + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#0f172a' : '#ffffff'}
                      fontSize="10"
                      fontWeight="700"
                    >
                      {seg.segmentNumber}
                    </text>
                  </g>
                );
              })}

              <text x="14" y="324" fill="#94a3b8" fontSize="10">
                Schematic SCCT 18-Segment Tree • Active dominance: {dominance.toUpperCase()}
              </text>
            </svg>
          </div>

          {/* Segment Detail + Filter Table */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  SCCT Segment {selectedSegment.segmentNumber} ({selectedSegment.code})
                </span>
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Territory: {selectedSegment.vessel}
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {selectedSegment.name}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong>Anatomical Landmarks:</strong> {selectedSegment.anatomicalLandmarks}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                <strong>CT Reporting Significance:</strong> {selectedSegment.clinicalSignificance}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'LM', 'LAD', 'LCx', 'RCA', 'Ramus'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVesselFilter(v)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                    vesselFilter === v
                      ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="max-h-56 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-lg divide-y divide-slate-200 dark:divide-slate-800">
              {visibleSegments.map((seg) => (
                <button
                  key={seg.segmentNumber}
                  type="button"
                  onClick={() => setSelectedSegNum(seg.segmentNumber)}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 transition-colors ${
                    seg.segmentNumber === selectedSegNum
                      ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-100 font-semibold'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <span>
                    <span className="tabular-nums font-semibold mr-2">#{seg.segmentNumber}</span>
                    {seg.name}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">{seg.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Coronary Anomalies & Bypass Grafts */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-4">
          <GitBranch className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          High-Yield Coronary Anomalies, Myocardial Bridging & Bypass Grafts on CT
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CORONARY_ANOMALIES_REFERENCE.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {item.name}
                </h4>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                    item.riskLevel.startsWith('High')
                      ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200'
                      : item.riskLevel.startsWith('Moderate')
                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200'
                      : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200'
                  }`}
                >
                  {item.riskLevel}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Course:</strong> {item.courseType}
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Key CT Features:</strong> {item.highRiskCtFeatures}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Clinical Action:</strong> {item.clinicalAction}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
