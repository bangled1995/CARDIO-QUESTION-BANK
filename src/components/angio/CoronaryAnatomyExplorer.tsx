import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  GitBranch,
  HelpCircle,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  CORONARY_ANATOMY_SEGMENTS,
  CORONARY_ANATOMY_VARIANTS,
  type CoronaryAnatomySegment,
} from '../../data/angioCurriculum';
import {
  ANGIO_SCHEMATIC_ANATOMY_BANNER,
  type CoronaryDominance,
} from '../../types/angiography';

const DOMINANCE_OPTIONS: { id: CoronaryDominance; label: string; prevalence: string }[] = [
  { id: 'right', label: 'Right-Dominant', prevalence: '~80–85%' },
  { id: 'left', label: 'Left-Dominant', prevalence: '~8–10%' },
  { id: 'codominant', label: 'Co-Dominant', prevalence: '~7–8%' },
];

export const CoronaryAnatomyExplorer: React.FC = () => {
  const [dominance, setDominance] = useState<CoronaryDominance>('right');
  const [selectedId, setSelectedId] = useState<string>('lad_prox');
  const [hideLabels, setHideLabels] = useState(false);
  const [quizActive, setQuizActive] = useState(false);
  const [quizTargetId, setQuizTargetId] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<{ correct: boolean; pickedName: string } | null>(
    null
  );
  const [quizScore, setQuizScore] = useState({ correct: 0, attempts: 0 });

  const visibleSegments = useMemo(
    () =>
      CORONARY_ANATOMY_SEGMENTS.filter(
        (seg) => !seg.dominanceVisible || seg.dominanceVisible.includes(dominance)
      ),
    [dominance]
  );

  const selectedSegment: CoronaryAnatomySegment = useMemo(() => {
    return (
      visibleSegments.find((s) => s.id === selectedId) ||
      visibleSegments[0]
    );
  }, [visibleSegments, selectedId]);

  const quizTargetSegment = useMemo(
    () => visibleSegments.find((s) => s.id === quizTargetId) || null,
    [visibleSegments, quizTargetId]
  );

  const startNewQuizPrompt = () => {
    const pool = visibleSegments.filter((s) => s.id !== quizTargetId);
    const pick = pool[Math.floor(Math.random() * pool.length)] || visibleSegments[0];
    setQuizActive(true);
    setHideLabels(true);
    setQuizTargetId(pick.id);
    setQuizResult(null);
  };

  const handleSegmentClick = (seg: CoronaryAnatomySegment) => {
    if (quizActive && quizTargetId) {
      const isCorrect = seg.id === quizTargetId;
      setQuizResult({ correct: isCorrect, pickedName: `${seg.shortLabel} (${seg.name})` });
      setQuizScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        attempts: prev.attempts + 1,
      }));
      setSelectedId(seg.id);
      return;
    }
    setSelectedId(seg.id);
  };

  return (
    <div className="space-y-6">
      {/* Mandatory Schematic Banner */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900">
          <div className="font-bold tracking-wide uppercase">{ANGIO_SCHEMATIC_ANATOMY_BANNER}</div>
          <p className="mt-0.5 text-amber-800">
            Interactive vector coronary tree for branch identification, myocardial territory mapping,
            and dominance study. Always verify individual patient anatomy across orthogonal clinical projections.
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
            Dominance:
          </span>
          {DOMINANCE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDominance(opt.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
                dominance === opt.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {opt.label} <span className="opacity-75 font-normal">({opt.prevalence})</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHideLabels((v) => !v)}
            className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center gap-1.5"
          >
            {hideLabels ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {hideLabels ? 'Show Labels' : 'Hide Labels (Self-Test)'}
          </button>

          {!quizActive ? (
            <button
              type="button"
              onClick={startNewQuizPrompt}
              className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-rose-700 hover:bg-rose-800 text-white flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4" />
              Branch Identification Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuizActive(false);
                setQuizTargetId(null);
                setQuizResult(null);
                setHideLabels(false);
              }}
              className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Exit Quiz
            </button>
          )}
        </div>
      </div>

      {/* Quiz Prompt Banner */}
      {quizActive && quizTargetSegment && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Coronary Branch Identification Challenge ({quizScore.correct}/{quizScore.attempts} correct)
            </div>
            <p className="text-sm font-semibold text-slate-900 mt-1">
              Click on the schematic vessel representing:{' '}
              <span className="text-rose-800 underline decoration-rose-300">
                {quizTargetSegment.name}
              </span>
            </p>
            {quizResult && (
              <div
                className={`mt-2 text-xs font-semibold flex items-center gap-1.5 ${
                  quizResult.correct ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {quizResult.correct ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Correct! You identified {quizResult.pickedName}.
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4" />
                    You clicked {quizResult.pickedName}. Try again or advance to the next vessel.
                  </>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={startNewQuizPrompt}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
          >
            Next Branch
          </button>
        </div>
      )}

      {/* Main Split: Interactive SVG Tree + Branch Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-slate-950 rounded-xl border border-slate-800 p-4 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Interactive Coronary Tree · {dominance.toUpperCase()} DOMINANCE
            </span>
            <span
              data-testid="angio-anatomy-provenance-label"
              className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-700/70 text-[11px] text-amber-200 font-semibold"
            >
              Schematic
            </span>
          </div>

          <svg
            viewBox="0 0 460 350"
            className="w-full h-auto max-h-[420px] select-none"
            role="img"
            aria-label="Schematic coronary arterial tree diagram"
          >
            {/* Subtle heart silhouette & aortic root */}
            <path
              d="M 225 48 C 150 40, 88 108, 108 195 C 125 270, 185 322, 232 332 C 282 322, 355 268, 368 188 C 382 105, 315 44, 225 48 Z"
              fill="rgba(30, 41, 59, 0.45)"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {/* Aortic root ring */}
            <ellipse
              cx="230"
              cy="64"
              rx="34"
              ry="16"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="#64748b"
              strokeWidth="2"
            />
            <text
              x="230"
              y="67"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10"
              fontWeight="600"
            >
              Aortic Root
            </text>

            {/* Coronary Segments */}
            {visibleSegments.map((seg) => {
              const isSelected = selectedSegment.id === seg.id && !quizActive;
              const isQuizCorrectReveal =
                quizActive && quizResult?.correct && quizTargetId === seg.id;
              const strokeColor = isQuizCorrectReveal
                ? '#34d399'
                : isSelected
                ? '#fb7185'
                : seg.parentSystem === 'RCA'
                ? '#38bdf8'
                : seg.parentSystem === 'LCx'
                ? '#a78bfa'
                : seg.parentSystem === 'LMCA'
                ? '#facc15'
                : '#f43f5e';

              return (
                <g
                  key={seg.id}
                  onClick={() => handleSegmentClick(seg)}
                  className="cursor-pointer group"
                >
                  {/* Invisible wide hit-target for effortless mouse/touch selection */}
                  <path
                    d={seg.svgPath}
                    fill="none"
                    stroke="transparent"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  {/* Visible vessel path */}
                  <path
                    d={seg.svgPath}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isSelected || isQuizCorrectReveal ? 6.5 : 4.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-150"
                  />
                  {!hideLabels && (
                    <g>
                      <rect
                        x={seg.labelX - 24}
                        y={seg.labelY - 10}
                        width={48}
                        height={16}
                        rx={4}
                        fill={isSelected ? '#be123c' : 'rgba(15, 23, 42, 0.88)'}
                        stroke={isSelected ? '#fda4af' : 'rgba(148, 163, 184, 0.45)'}
                        strokeWidth="1"
                      />
                      <text
                        x={seg.labelX}
                        y={seg.labelY + 1}
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="9"
                        fontWeight="700"
                      >
                        {seg.shortLabel}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap gap-4 text-[11px] text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-yellow-400 inline-block" /> LMCA
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-rose-500 inline-block" /> LAD &amp; Diagonals/Septals
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-violet-400 inline-block" /> LCx &amp; Obtuse Marginals
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-1.5 rounded bg-sky-400 inline-block" /> RCA &amp; Distal Branches
            </span>
          </div>
        </div>

        {/* Segment Inspector */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700">
                {selectedSegment.parentSystem} Territory
              </span>
              <span className="text-xs font-mono text-slate-500">{selectedSegment.shortLabel}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedSegment.name}</h3>

            <div className="mt-4 space-y-3 text-sm">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Myocardial Supply Territory
                </div>
                <p className="text-slate-800 mt-1 text-xs leading-relaxed">
                  {selectedSegment.myocardialTerritory}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Best Angiographic Projections
                </div>
                <p className="text-slate-800 mt-1 text-xs leading-relaxed">
                  {selectedSegment.bestProjections.join(' · ')}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-rose-50/60 border border-rose-200">
                <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Clinical &amp; Interventional Relevance
                </div>
                <p className="text-slate-800 mt-1 text-xs leading-relaxed">
                  {selectedSegment.clinicalNotes}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Quick Branch Selector
            </div>
            <div className="flex flex-wrap gap-1.5">
              {visibleSegments.map((seg) => (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => handleSegmentClick(seg)}
                  className={`px-2.5 py-1.5 rounded text-xs font-medium border transition ${
                    selectedSegment.id === seg.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {seg.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Coronary Anatomical Variants & Anomalies */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <GitBranch className="w-5 h-5 text-rose-700" />
          <h3 className="text-base font-bold text-slate-900">
            High-Yield Coronary Anatomical Variants &amp; Congenital Anomalies
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CORONARY_ANATOMY_VARIANTS.map((v) => (
            <div
              key={v.id}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">{v.name}</h4>
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                  Prevalence: {v.prevalence}
                </div>
                <p className="text-xs text-slate-700 mt-2 leading-relaxed">
                  {v.angiographicClue}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200 text-xs text-slate-800 flex items-start gap-1.5">
                <Info className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                <span>{v.clinicalSignificance}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
