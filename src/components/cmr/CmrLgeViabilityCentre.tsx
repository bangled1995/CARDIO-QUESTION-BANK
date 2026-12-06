import React, { useMemo, useState } from 'react';
import { BookOpen, Target } from 'lucide-react';
import {
  AHA_17_SEGMENTS,
  CMR_LGE_PATTERNS,
  type Aha17SegmentDefinition,
  type LgeTransmuralityGrade,
} from '../../data/cmrCurriculum';
import { CMR_SCHEMATIC_ANATOMY_BANNER } from '../../types/cmr';

const TRANSMURALITY_CYCLE: LgeTransmuralityGrade[] = ['0%', '1-25%', '26-50%', '51-75%', '76-100%'];

const GRADE_FILL: Record<LgeTransmuralityGrade, string> = {
  '0%': '#1e293b',
  '1-25%': '#38bdf8',
  '26-50%': '#0284c7',
  '51-75%': '#f59e0b',
  '76-100%': '#dc2626',
};

function describeArcWedge(seg: Aha17SegmentDefinition, cx: number, cy: number): string {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const a1 = toRad(seg.startAngleDeg);
  const a2 = toRad(seg.endAngleDeg);
  const x1o = cx + seg.outerRadius * Math.cos(a1);
  const y1o = cy + seg.outerRadius * Math.sin(a1);
  const x2o = cx + seg.outerRadius * Math.cos(a2);
  const y2o = cy + seg.outerRadius * Math.sin(a2);
  const x2i = cx + seg.innerRadius * Math.cos(a2);
  const y2i = cy + seg.innerRadius * Math.sin(a2);
  const x1i = cx + seg.innerRadius * Math.cos(a1);
  const y1i = cy + seg.innerRadius * Math.sin(a1);
  return `M ${x1o} ${y1o} A ${seg.outerRadius} ${seg.outerRadius} 0 0 1 ${x2o} ${y2o} L ${x2i} ${y2i} A ${seg.innerRadius} ${seg.innerRadius} 0 0 0 ${x1i} ${y1i} Z`;
}

function getLabelPosition(seg: Aha17SegmentDefinition, cx: number, cy: number): { x: number; y: number } {
  if (seg.segmentNumber === 17) return { x: cx, y: cy + 4 };
  const midRad = (((seg.startAngleDeg + seg.endAngleDeg) / 2) * Math.PI) / 180;
  const midR = (seg.innerRadius + seg.outerRadius) / 2;
  return {
    x: cx + midR * Math.cos(midRad),
    y: cy + midR * Math.sin(midRad) + 4,
  };
}

export const CmrLgeViabilityCentre: React.FC = () => {
  const [selectedPatternId, setSelectedPatternId] = useState(CMR_LGE_PATTERNS[0].id);
  const [segmentGrades, setSegmentGrades] = useState<Record<number, LgeTransmuralityGrade>>(() => {
    const initial: Record<number, LgeTransmuralityGrade> = {};
    for (const seg of AHA_17_SEGMENTS) {
      initial[seg.segmentNumber] = CMR_LGE_PATTERNS[0].presetSegments[seg.segmentNumber] || '0%';
    }
    return initial;
  });
  const [activeSegmentNum, setActiveSegmentNum] = useState<number>(1);

  const selectedPattern =
    CMR_LGE_PATTERNS.find((p) => p.id === selectedPatternId) || CMR_LGE_PATTERNS[0];

  const applyPattern = (patternId: string) => {
    setSelectedPatternId(patternId);
    const pat = CMR_LGE_PATTERNS.find((p) => p.id === patternId);
    if (!pat) return;
    const next: Record<number, LgeTransmuralityGrade> = {};
    for (const seg of AHA_17_SEGMENTS) {
      next[seg.segmentNumber] = pat.presetSegments[seg.segmentNumber] || '0%';
    }
    setSegmentGrades(next);
  };

  const cycleSegmentGrade = (segNum: number) => {
    setActiveSegmentNum(segNum);
    setSegmentGrades((prev) => {
      const current = prev[segNum] || '0%';
      const nextIdx = (TRANSMURALITY_CYCLE.indexOf(current) + 1) % TRANSMURALITY_CYCLE.length;
      return { ...prev, [segNum]: TRANSMURALITY_CYCLE[nextIdx] };
    });
  };

  const summary = useMemo(() => {
    let affected = 0;
    let viableAffected = 0;
    let nonViableTransmural = 0;
    for (const seg of AHA_17_SEGMENTS) {
      const g = segmentGrades[seg.segmentNumber] || '0%';
      if (g !== '0%') {
        affected++;
        if (g === '1-25%' || g === '26-50%') viableAffected++;
        else nonViableTransmural++;
      }
    }
    return { affected, viableAffected, nonViableTransmural };
  }, [segmentGrades]);

  const activeSegment =
    AHA_17_SEGMENTS.find((s) => s.segmentNumber === activeSegmentNum) || AHA_17_SEGMENTS[0];

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-950">
        {CMR_SCHEMATIC_ANATOMY_BANNER} — Interactive AHA 17-Segment LGE Transmurality & Territory Mapper.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Interactive AHA 17-Segment Bull's-Eye */}
        <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-sky-700" />
                AHA 17-Segment LGE Bull&apos;s-Eye
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Click any segment to cycle transmurality (0% → 1–25% → 26–50% → 51–75% → 76–100%).
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 320 320"
              className="w-full max-w-[300px] h-auto"
              role="img"
              aria-label="Interactive AHA 17-segment myocardial bull's-eye map"
            >
              <rect width="320" height="320" rx="12" fill="#090d16" />
              <text x="160" y="18" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">
                ANTERIOR (LAD)
              </text>
              <text x="160" y="311" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">
                INFERIOR (RCA)
              </text>
              <text x="12" y="164" fill="#94a3b8" fontSize="10" fontWeight="600">
                SEPT
              </text>
              <text x="278" y="164" fill="#94a3b8" fontSize="10" fontWeight="600">
                LAT
              </text>

              {AHA_17_SEGMENTS.map((seg) => {
                const grade = segmentGrades[seg.segmentNumber] || '0%';
                const fill = GRADE_FILL[grade];
                const isSelected = seg.segmentNumber === activeSegmentNum;
                const pos = getLabelPosition(seg, 160, 160);

                if (seg.segmentNumber === 17) {
                  return (
                    <g
                      key={seg.segmentNumber}
                      onClick={() => cycleSegmentGrade(17)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx="160"
                        cy="160"
                        r={seg.outerRadius}
                        fill={fill}
                        stroke={isSelected ? '#ffffff' : '#475569'}
                        strokeWidth={isSelected ? 2.5 : 1.2}
                      />
                      <text
                        x={pos.x}
                        y={pos.y}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="11"
                        fontWeight="700"
                      >
                        17
                      </text>
                    </g>
                  );
                }

                return (
                  <g
                    key={seg.segmentNumber}
                    onClick={() => cycleSegmentGrade(seg.segmentNumber)}
                    className="cursor-pointer"
                  >
                    <path
                      d={describeArcWedge(seg, 160, 160)}
                      fill={fill}
                      stroke={isSelected ? '#ffffff' : '#475569'}
                      strokeWidth={isSelected ? 2.5 : 1.2}
                    />
                    <text
                      x={pos.x}
                      y={pos.y}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {seg.segmentNumber}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div className="flex flex-wrap justify-center gap-3 mt-3 text-[11px] text-slate-700">
              {TRANSMURALITY_CYCLE.map((g) => (
                <span key={g} className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-3 h-3 rounded-xs border border-slate-400"
                    style={{ backgroundColor: GRADE_FILL[g] }}
                  />
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1">
            <div className="font-semibold text-slate-900">
              Segment {activeSegment.segmentNumber}: {activeSegment.name} ({activeSegment.level})
            </div>
            <div className="text-slate-700">
              Typical Territory: <span className="font-semibold">{activeSegment.typicalTerritory}</span> · Assigned Transmurality:{' '}
              <span className="font-semibold">{segmentGrades[activeSegment.segmentNumber]}</span>
            </div>
            <div className="text-slate-600 tabular-nums pt-1 border-t border-slate-200">
              Affected segments: {summary.affected}/17 · ≤50% transmurality (higher recovery likelihood): {summary.viableAffected} · &gt;50% transmurality (non-viable scar): {summary.nonViableTransmural}
            </div>
          </div>
        </div>

        {/* LGE Pattern Library & Viability Evidence */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Ischaemic vs Non-Ischaemic LGE Pattern Explorer ({CMR_LGE_PATTERNS.length} Archetypes)
            </h3>
            <select
              aria-label="Select LGE pattern"
              value={selectedPatternId}
              onChange={(e) => applyPattern(e.target.value)}
              className="w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
            >
              {CMR_LGE_PATTERNS.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.classification}] {p.patternName}
                </option>
              ))}
            </select>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold text-slate-800">Distribution: </span>
                <span className="text-slate-700">{selectedPattern.distribution}</span>
              </div>
              <div>
                <span className="font-semibold text-slate-800">Key diagnoses: </span>
                <span className="text-slate-700">{selectedPattern.keyDiagnoses.join(' · ')}</span>
              </div>
              <p className="text-xs text-slate-800 bg-sky-50 border-l-2 border-sky-700 px-3 py-2 leading-relaxed">
                {selectedPattern.prognosticAndClinicalNotes}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-700" />
              Myocardial Viability, Scar Burden & Modern Trial Nuance
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-xs text-slate-700 leading-relaxed">
              <li>
                <span className="font-semibold text-slate-900">Kim et al. (NEJM 2000):</span> Inverse relationship between LGE transmurality and segmental contractile recovery after revascularisation (0% ≈ 78%, 1–25% ≈ 59%, 26–50% ≈ 42%, 51–75% ≈ 10%, &gt;75% ≈ 2%).
              </li>
              <li>
                <span className="font-semibold text-slate-900">REVIVED-BCIS2 CMR Analysis (Perera et al., JAMA Cardiology 2023):</span> Total LGE scar burden strongly predicted all-cause death, HF hospitalisation, and lack of LV recovery—however, extent of dysfunctional viable myocardium did NOT identify patients deriving mortality benefit from PCI over optimal GDMT.
              </li>
              <li>
                <span className="font-semibold text-slate-900">Microvascular Obstruction (MVO) & Thrombus:</span> Persistent dark intramyocardial core within bright infarct scar indicates no-reflow MVO (high adverse remodelling risk); long-TI EGE cleanly distinguishes intracavitary apical thrombus.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
