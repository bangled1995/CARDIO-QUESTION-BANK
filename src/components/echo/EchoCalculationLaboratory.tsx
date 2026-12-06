import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Layers,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { buildGeometricEllipseContourPx } from '../../data/echoTestFixtures';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import { ECHO_TEST_FIXTURE_BANNER } from '../../types/echo';
import type {
  EchoCalculationDomainId,
  EchoCalculationFlashcard,
  EchoCalculationResult,
  EchoCaliperHandoffPayload,
  EchoSavedCalculationRecord,
  LvSegmentWallMotionScore,
} from '../../types/echoMeasurements';
import {
  ASE_17_LV_SEGMENTS,
  assessDiastolicFunction,
  calculateFractionalShortening,
  calculateLinearLvMassAndGeometry,
  calculateLongitudinalStrainAndGls,
  calculateLvefAndStrokeVolume,
  calculateMostellerBsaAndChamberIndexing,
  calculatePulmonaryPressureAndRightHeart,
  calculateRvFunctionAndCoupling,
  calculateSimpsonsBiplaneMethodOfDisks,
  calculateWallMotionScoreIndex,
  type DiastolicSpecialPathway,
} from '../../utils/echoCalculations';
import {
  calculateAorticStenosisHaemodynamics,
  calculateBernoulliGradient,
  calculateLvotStrokeVolumeAndCardiacOutput,
  calculateMitralStenosisHaemodynamics,
  calculateValvularRegurgitationHaemodynamics,
  integrateCalibratedDopplerEnvelope,
  type RegurgitationLesionType,
} from '../../utils/echoDopplerCalculations';

const DOMAIN_TABS: { id: EchoCalculationDomainId; label: string }[] = [
  { id: 'lv-function', label: '1. LV Function' },
  { id: 'chamber-quantification', label: '2. Chambers & BSA' },
  { id: 'rv-function', label: '3. RV & Coupling' },
  { id: 'doppler-haemodynamics', label: '4. Doppler & SV/CO' },
  { id: 'aortic-stenosis', label: '5. Aortic Stenosis' },
  { id: 'mitral-stenosis', label: '6. Mitral Stenosis' },
  { id: 'valvular-regurgitation', label: '7. Regurgitation (PISA)' },
  { id: 'pulmonary-pressure', label: '8. Pulmonary Pressure' },
  { id: 'diastolic-function', label: '9. Diastolic Function' },
  { id: 'advanced-strain', label: '10. WMSI & Strain' },
];

function parseOptionalNumber(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

export interface EchoCalculationLaboratoryProps {
  incomingHandoffs?: EchoCaliperHandoffPayload[];
  onDismissHandoff?: (handoffId: string) => void;
}

interface CalcResultPanelProps {
  result: EchoCalculationResult<object>;
  isConstructedExample: boolean;
  onSaveCalculation: () => void;
  onCreateFlashcard: () => void;
}

function CalculationResultPanel({
  result,
  isConstructedExample,
  onSaveCalculation,
  onCreateFlashcard,
}: CalcResultPanelProps) {
  const blockingIssues = result.issues.filter(
    (i) => i.severity === 'impossible_input' || i.severity === 'missing_required'
  );
  const warningIssues = result.issues.filter(
    (i) => i.severity === 'assumption_violation' || i.severity === 'clinical_unusual_warning'
  );

  return (
    <div className="bg-slate-50/80 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#0B1F3A] dark:text-white">{result.calculatorName}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            {result.clinicalIndication}
            {isConstructedExample ? ' · Constructed Educational Example' : ' · Active Input Values'}
          </p>
        </div>
        {result.valid && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onSaveCalculation}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span>Save Calculation</span>
            </button>
            <button
              type="button"
              onClick={onCreateFlashcard}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-xs font-medium text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#9F1239] dark:text-rose-400" />
              <span>Create Flashcard</span>
            </button>
          </div>
        )}
      </div>

      {/* Formula Display */}
      <div className="px-3 py-2 rounded-lg bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800">
        <p className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400 font-semibold">
          Equation
        </p>
        <p className="text-xs font-mono text-[#0B1F3A] dark:text-sky-300 mt-0.5 break-words">
          {result.formulaText}
        </p>
      </div>

      {/* Blocking Errors */}
      {blockingIssues.length > 0 && (
        <div
          role="alert"
          className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 space-y-1 text-xs text-rose-900 dark:text-rose-200"
        >
          <p className="font-semibold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Calculation Blocked — Invalid or Missing Required Input</span>
          </p>
          {blockingIssues.map((iss, idx) => (
            <p key={`${iss.code}_${idx}`}>• {iss.message}</p>
          ))}
        </div>
      )}

      {/* Non-Blocking Clinical / Assumption Warnings */}
      {warningIssues.length > 0 && (
        <div className="p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/70 space-y-1 text-xs text-amber-950 dark:text-amber-200">
          <p className="font-semibold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <span>Clinical &amp; Methodological Caveats</span>
          </p>
          {warningIssues.map((iss, idx) => (
            <p key={`${iss.code}_${idx}`}>• {iss.message}</p>
          ))}
        </div>
      )}

      {/* Computed Numerical Metrics */}
      {result.valid && result.displayMetrics.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {result.displayMetrics.map((m) => (
            <div
              key={m.key}
              className="p-3 rounded-lg bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 space-y-0.5"
            >
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{m.label}</p>
              <p className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A] dark:text-white">
                {m.valueDisplay}{' '}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                  {m.unit}
                </span>
              </p>
              {m.referenceRange && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Ref: {m.referenceRange}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Guideline-Attributed Clinical Classification (ONLY when valid) */}
      {result.valid && result.classification && (
        <div className="p-3.5 rounded-lg bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  result.classification.severityTier === 'normal'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : result.classification.severityTier === 'severe'
                    ? 'text-[#9F1239] dark:text-rose-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              />
              <span>{result.classification.categoryLabel}</span>
            </p>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {result.classification.guidelineCitation}
            </span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            {result.classification.summary}
          </p>
          {result.classification.requiresMultiparametricConfirmation && (
            <p className="text-[11px] text-amber-800 dark:text-amber-300">
              ▲ Multiparametric integration mandatory — never base clinical decisions on one isolated measurement.
            </p>
          )}
          {result.classification.caveats.length > 0 && (
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400 pt-1">
              {result.classification.caveats.map((c, idx) => (
                <li key={idx}>{c}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Step-by-Step Derivation */}
      {result.valid && result.steps.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Step-by-Step Derivation
          </p>
          <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-lg divide-y divide-slate-100 dark:divide-slate-800">
            {result.steps.map((step, idx) => (
              <div
                key={`${step.label}_${idx}`}
                className="px-3 py-2 flex flex-wrap items-baseline justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {idx + 1}. {step.label}:
                  </span>{' '}
                  <span className="font-mono text-slate-600 dark:text-slate-400">
                    {step.expression}
                  </span>
                </div>
                <span className="font-mono tabular-nums font-semibold text-[#0B1F3A] dark:text-sky-300 shrink-0">
                  {step.valueDisplay}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Limitations & Source Guidelines */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
        <div className="p-3 rounded-lg bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 space-y-1">
          <p className="font-semibold text-[#0B1F3A] dark:text-slate-100">
            Assumptions &amp; Clinical Limitations
          </p>
          <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
            {result.limitations.slice(0, 4).map((lim, i) => (
              <li key={i}>{lim}</li>
            ))}
          </ul>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 space-y-1">
          <p className="font-semibold text-[#0B1F3A] dark:text-slate-100">
            Verified Guideline Sources
          </p>
          {result.guidelineReferences.map((g, i) => (
            <p key={`${g.guidelineId}_${i}`} className="text-slate-600 dark:text-slate-400">
              <span
                className={
                  g.status === 'Current'
                    ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                    : 'text-amber-700 dark:text-amber-400 font-semibold'
                }
              >
                [{g.status}]
              </span>{' '}
              {g.organization} ({g.year}) · {g.sectionOrTable} ·{' '}
              <span className="font-mono">DOI: {g.doi}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 17-Segment AHA / ASE-EACVI Left Ventricular Bull's-Eye SVG
 * Click any segment to cycle: 1 Normal → 2 Hypokinetic → 3 Akinetic → 4 Dyskinetic → Not Assessable
 */
function Lv17SegmentBullsEye({
  scores,
  onToggleSegment,
}: {
  scores: Record<number, LvSegmentWallMotionScore>;
  onToggleSegment: (segNum: number) => void;
}) {
  const colorForScore = (s: LvSegmentWallMotionScore) => {
    if (s === 1) return { fill: '#10b981', text: '#ffffff' };
    if (s === 2) return { fill: '#f59e0b', text: '#0f172a' };
    if (s === 3) return { fill: '#ef4444', text: '#ffffff' };
    if (s === 4) return { fill: '#7f1d1d', text: '#ffffff' };
    return { fill: '#64748b', text: '#ffffff' };
  };

  const arcPath = (cx: number, cy: number, rInner: number, rOuter: number, startDeg: number, endDeg: number) => {
    const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
    const x1 = cx + rOuter * Math.cos(toRad(startDeg));
    const y1 = cy + rOuter * Math.sin(toRad(startDeg));
    const x2 = cx + rOuter * Math.cos(toRad(endDeg));
    const y2 = cy + rOuter * Math.sin(toRad(endDeg));
    const x3 = cx + rInner * Math.cos(toRad(endDeg));
    const y3 = cy + rInner * Math.sin(toRad(endDeg));
    const x4 = cx + rInner * Math.cos(toRad(startDeg));
    const y4 = cy + rInner * Math.sin(toRad(startDeg));
    return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 0 0 ${x4} ${y4} Z`;
  };

  const labelPos = (cx: number, cy: number, rMid: number, midDeg: number) => {
    const rad = ((midDeg - 90) * Math.PI) / 180;
    return { x: cx + rMid * Math.cos(rad), y: cy + rMid * Math.sin(rad) };
  };

  const cx = 150;
  const cy = 150;

  // Standard 60-degree rings for Basal (1-6) and Mid (7-12): Anterior centered at 0° (-30..30), then counter-clockwise
  // Standard bull's eye layout: Anterior top (0°), Anteroseptal 300°, Inferoseptal 240°, Inferior 180°, Inferolateral 120°, Anterolateral 60°
  const ring6Angles: { num: number; start: number; end: number }[] = [
    { num: 1, start: -30, end: 30 },
    { num: 2, start: 270, end: 330 },
    { num: 3, start: 210, end: 270 },
    { num: 4, start: 150, end: 210 },
    { num: 5, start: 90, end: 150 },
    { num: 6, start: 30, end: 90 },
  ];

  const ring4Angles: { num: number; start: number; end: number }[] = [
    { num: 13, start: -45, end: 45 },
    { num: 14, start: 225, end: 315 },
    { num: 15, start: 135, end: 225 },
    { num: 16, start: 45, end: 135 },
  ];

  const apexColor = colorForScore(scores[17] ?? 1);

  return (
    <div className="flex flex-col items-center gap-2">
      <svg viewBox="0 0 300 300" className="w-64 h-64 select-none" role="img" aria-label="Interactive 17-segment LV bull's-eye diagram">
        {/* Basal Ring (Segments 1-6) */}
        {ring6Angles.map(({ num, start, end }) => {
          const score = scores[num] ?? 1;
          const c = colorForScore(score);
          const pos = labelPos(cx, cy, 118, (start + end) / 2);
          return (
            <g key={num} onClick={() => onToggleSegment(num)} className="cursor-pointer">
              <path
                d={arcPath(cx, cy, 98, 138, start, end)}
                fill={c.fill}
                stroke="#0f172a"
                strokeWidth={1.5}
              />
              <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill={c.text} fontSize={11} fontWeight="bold" fontFamily="monospace">
                {num}:{score === 'not_assessable' ? 'NA' : score}
              </text>
            </g>
          );
        })}

        {/* Mid Ring (Segments 7-12) */}
        {ring6Angles.map(({ num, start, end }) => {
          const seg = num + 6;
          const score = scores[seg] ?? 1;
          const c = colorForScore(score);
          const pos = labelPos(cx, cy, 79, (start + end) / 2);
          return (
            <g key={seg} onClick={() => onToggleSegment(seg)} className="cursor-pointer">
              <path
                d={arcPath(cx, cy, 60, 98, start, end)}
                fill={c.fill}
                stroke="#0f172a"
                strokeWidth={1.5}
              />
              <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill={c.text} fontSize={10.5} fontWeight="bold" fontFamily="monospace">
                {seg}:{score === 'not_assessable' ? 'NA' : score}
              </text>
            </g>
          );
        })}

        {/* Apical Ring (Segments 13-16) */}
        {ring4Angles.map(({ num, start, end }) => {
          const score = scores[num] ?? 1;
          const c = colorForScore(score);
          const pos = labelPos(cx, cy, 44, (start + end) / 2);
          return (
            <g key={num} onClick={() => onToggleSegment(num)} className="cursor-pointer">
              <path
                d={arcPath(cx, cy, 26, 60, start, end)}
                fill={c.fill}
                stroke="#0f172a"
                strokeWidth={1.5}
              />
              <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill={c.text} fontSize={10} fontWeight="bold" fontFamily="monospace">
                {num}:{score === 'not_assessable' ? 'NA' : score}
              </text>
            </g>
          );
        })}

        {/* Apical Cap (Segment 17) */}
        <g onClick={() => onToggleSegment(17)} className="cursor-pointer">
          <circle cx={cx} cy={cy} r={26} fill={apexColor.fill} stroke="#0f172a" strokeWidth={1.5} />
          <text x={cx} y={cy + 4} textAnchor="middle" fill={apexColor.text} fontSize={10.5} fontWeight="bold" fontFamily="monospace">
            17:{scores[17] === 'not_assessable' ? 'NA' : scores[17] ?? 1}
          </text>
        </g>

        {/* Orientation Labels */}
        <text x={150} y={10} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight="bold">ANT</text>
        <text x={150} y={297} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight="bold">INF</text>
        <text x={12} y={154} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight="bold">SEP</text>
        <text x={288} y={154} textAnchor="middle" fill="#64748b" fontSize={10} fontWeight="bold">LAT</text>
      </svg>
      <p className="text-[11px] text-slate-600 dark:text-slate-400 text-center">
        Click any segment to cycle: <span className="font-mono text-emerald-700 dark:text-emerald-400">1 Normal</span> ·{' '}
        <span className="font-mono text-amber-700 dark:text-amber-400">2 Hypo</span> ·{' '}
        <span className="font-mono text-rose-700 dark:text-rose-400">3 Akin</span> ·{' '}
        <span className="font-mono text-red-900 dark:text-red-300">4 Dyskin</span> ·{' '}
        <span className="font-mono text-slate-500">NA Excluded</span>
      </p>
    </div>
  );
}

export function EchoCalculationLaboratory({
  incomingHandoffs = [],
  onDismissHandoff,
}: EchoCalculationLaboratoryProps) {
  const [activeDomain, setActiveDomain] = useState<EchoCalculationDomainId>('lv-function');
  const [constructedFlag, setConstructedFlag] = useState<Record<string, boolean>>({});
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const [showSavedDrawer, setShowSavedDrawer] = useState(false);

  // Persisted saved calculations & flashcards in isolated cm_* storage
  const [savedCalculations, setSavedCalculations] = useState<EchoSavedCalculationRecord[]>(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoSavedCalculations);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [flashcards, setFlashcards] = useState<EchoCalculationFlashcard[]>(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoMeasurementFlashcards);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.echoSavedCalculations,
        JSON.stringify(savedCalculations)
      );
    } catch {
      // ignore quota error
    }
  }, [savedCalculations]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.echoMeasurementFlashcards,
        JSON.stringify(flashcards)
      );
    } catch {
      // ignore quota error
    }
  }, [flashcards]);

  // ---- Domain 1: LV Function state ----
  const [edvMl, setEdvMl] = useState('140');
  const [esvMl, setEsvMl] = useState('56');
  const [lvBsaM2, setLvBsaM2] = useState('1.90');
  const [lvSex, setLvSex] = useState<'male' | 'female'>('male');
  const [fsLviddMm, setFsLviddMm] = useState('50');
  const [fsLvidsMm, setFsLvidsMm] = useState('32');
  const [showSimpsonsFixtureDemo, setShowSimpsonsFixtureDemo] = useState(false);

  // ---- Domain 2: Chambers & BSA ----
  const [heightCm, setHeightCm] = useState('175');
  const [weightKg, setWeightKg] = useState('76');
  const [chamberSex, setChamberSex] = useState<'male' | 'female'>('male');
  const [laVolMl, setLaVolMl] = useState('68');
  const [raVolMl, setRaVolMl] = useState('46');
  const [massLviddMm, setMassLviddMm] = useState('50');
  const [massIvsdMm, setMassIvsdMm] = useState('12');
  const [massPwtdMm, setMassPwtdMm] = useState('11');

  // ---- Domain 3: RV Function ----
  const [rvEdaCm2, setRvEdaCm2] = useState('22');
  const [rvEsaCm2, setRvEsaCm2] = useState('13');
  const [tapseMm, setTapseMm] = useState('19');
  const [rvSPrimeCmS, setRvSPrimeCmS] = useState('11.5');
  const [rvPaspMmHg, setRvPaspMmHg] = useState('32');
  const [rvBasalMm, setRvBasalMm] = useState('38');
  const [rvFreeWallStrain, setRvFreeWallStrain] = useState('-23');

  // ---- Domain 4: Doppler & SV/CO ----
  const [bernV2, setBernV2] = useState('4.2');
  const [bernV1, setBernV1] = useState('1.1');
  const [bernExpanded, setBernExpanded] = useState(false);
  const [lvotDiamMm, setLvotDiamMm] = useState('21');
  const [lvotVtiCm, setLvotVtiCm] = useState('20');
  const [hrBpm, setHrBpm] = useState('70');
  const [coBsaM2, setCoBsaM2] = useState('1.90');
  const [coRhythm, setCoRhythm] = useState<'sinus' | 'atrial_fibrillation'>('sinus');
  const [coArOrVsd, setCoArOrVsd] = useState(false);

  // ---- Domain 5: Aortic Stenosis ----
  const [asLvotDiamMm, setAsLvotDiamMm] = useState('20');
  const [asLvotVtiCm, setAsLvotVtiCm] = useState('18');
  const [asAvVtiCm, setAsAvVtiCm] = useState('84');
  const [asAvVmaxMs, setAsAvVmaxMs] = useState('4.3');
  const [asAvMeanGrad, setAsAvMeanGrad] = useState('46');
  const [asLvotVmaxMs, setAsLvotVmaxMs] = useState('1.0');
  const [asBsaM2, setAsBsaM2] = useState('1.85');
  const [asLvefPct, setAsLvefPct] = useState('58');
  const [asAscAoMm, setAsAscAoMm] = useState('34');

  // ---- Domain 6: Mitral Stenosis ----
  const [msPhtMs, setMsPhtMs] = useState('180');
  const [msPlanimetryCm2, setMsPlanimetryCm2] = useState('1.2');
  const [msLvotSvMl, setMsLvotSvMl] = useState('68');
  const [msMvVtiCm, setMsMvVtiCm] = useState('58');
  const [msMeanGrad, setMsMeanGrad] = useState('9');
  const [msHrBpm, setMsHrBpm] = useState('72');
  const [msRhythm, setMsRhythm] = useState<'sinus' | 'atrial_fibrillation'>('sinus');
  const [msAetiology, setMsAetiology] = useState<'native_rheumatic' | 'degenerative_mac' | 'prosthetic_valve'>('native_rheumatic');
  const [msArPresent, setMsArPresent] = useState(false);
  const [msMrPresent, setMsMrPresent] = useState(false);

  // ---- Domain 7: Valvular Regurgitation (PISA) ----
  const [regLesion, setRegLesion] = useState<RegurgitationLesionType>('primary_mr');
  const [pisaRadius, setPisaRadius] = useState('9.5');
  const [pisaRadiusUnit, setPisaRadiusUnit] = useState<'mm' | 'cm'>('mm');
  const [aliasingVel, setAliasingVel] = useState('38');
  const [aliasingUnit, setAliasingUnit] = useState<'cm/s' | 'm/s'>('cm/s');
  const [regVmaxMs, setRegVmaxMs] = useState('5.0');
  const [regVtiCm, setRegVtiCm] = useState('155');
  const [regTotalSvMl, setRegTotalSvMl] = useState('125');
  const [regFwdSvMl, setRegFwdSvMl] = useState('60');
  const [regVcMm, setRegVcMm] = useState('7.2');
  const [regEccentric, setRegEccentric] = useState(false);
  const [regNonHolosystolic, setRegNonHolosystolic] = useState(false);

  // ---- Domain 8: Pulmonary Pressure ----
  const [phTrVmax, setPhTrVmax] = useState('3.2');
  const [phIvcMm, setPhIvcMm] = useState('22');
  const [phIvcCollapse, setPhIvcCollapse] = useState(false);
  const [phVentilated, setPhVentilated] = useState(false);
  const [phRvotObstr, setPhRvotObstr] = useState(false);
  const [phSevereTr, setPhSevereTr] = useState(false);
  const [phAdditionalCategories, setPhAdditionalCategories] = useState('2');

  // ---- Domain 9: Diastolic Function ----
  const [diasGuideline, setDiasGuideline] = useState<'ase_2025' | 'ase_eacvi_2016_historical'>('ase_2025');
  const [diasPathway, setDiasPathway] = useState<DiastolicSpecialPathway>('standard_sinus');
  const [diasLvef, setDiasLvef] = useState('60');
  const [diasAge, setDiasAge] = useState('66');
  const [diasKnownMyoDisease, setDiasKnownMyoDisease] = useState(false);
  const [diasMitralE, setDiasMitralE] = useState('95');
  const [diasMitralEUnit, setDiasMitralEUnit] = useState<'cm/s' | 'm/s'>('cm/s');
  const [diasMitralA, setDiasMitralA] = useState('72');
  const [diasSeptalEp, setDiasSeptalEp] = useState('6.0');
  const [diasLateralEp, setDiasLateralEp] = useState('7.5');
  const [diasLavi, setDiasLavi] = useState('39');
  const [diasTrVmax, setDiasTrVmax] = useState('3.0');
  const [diasLars, setDiasLars] = useState('16');
  const [diasDecelTime, setDiasDecelTime] = useState('185');

  // ---- Domain 10: WMSI & Strain ----
  const [wmsiModel, setWmsiModel] = useState<'17_segment' | '16_segment'>('17_segment');
  const [segmentScores, setSegmentScores] = useState<Record<number, LvSegmentWallMotionScore>>(() => {
    const init: Record<number, LvSegmentWallMotionScore> = {};
    for (let i = 1; i <= 17; i++) init[i] = 1;
    return init;
  });
  const [manualGls, setManualGls] = useState('-19.2');
  const [baselineGls, setBaselineGls] = useState('-21.0');
  const [strainEdLen, setStrainEdLen] = useState('');
  const [strainEsLen, setStrainEsLen] = useState('');

  // ---- Live Calculation Results ----
  const lvefResult = useMemo(
    () =>
      calculateLvefAndStrokeVolume({
        edvMl: parseOptionalNumber(edvMl),
        esvMl: parseOptionalNumber(esvMl),
        bsaM2: parseOptionalNumber(lvBsaM2),
        sex: lvSex,
      }),
    [edvMl, esvMl, lvBsaM2, lvSex]
  );

  const fsResult = useMemo(
    () =>
      calculateFractionalShortening({
        lviddMm: parseOptionalNumber(fsLviddMm),
        lvidsMm: parseOptionalNumber(fsLvidsMm),
      }),
    [fsLviddMm, fsLvidsMm]
  );

  const simpsonsFixtureResult = useMemo(() => {
    if (!showSimpsonsFixtureDemo) return null;
    const edGeom = buildGeometricEllipseContourPx({
      centerX: 260,
      centerY: 255,
      radiusXPx: 125,
      radiusYPx: 200,
    });
    const esGeom = buildGeometricEllipseContourPx({
      centerX: 560,
      centerY: 255,
      radiusXPx: 90,
      radiusYPx: 165,
    });
    return calculateSimpsonsBiplaneMethodOfDisks({
      samePatientConfirmed: true,
      diskCount: 20,
      sex: lvSex,
      edA4c: {
        assetId: 'fixture_biplane_plane_a',
        patientLinkageId: 'software_fixture_ellipsoid',
        view: 'Apical 4-chamber (A4C)',
        phase: 'end_diastole',
        calibrationVerified: true,
        mmPerPixelX: 0.2,
        mmPerPixelY: 0.2,
        endocardialPointsPx: edGeom.points,
        apexPointPx: edGeom.apexPointPx,
        annulusPoint1Px: edGeom.annulusPoint1Px,
        annulusPoint2Px: edGeom.annulusPoint2Px,
      },
      edA2c: {
        assetId: 'fixture_biplane_plane_b',
        patientLinkageId: 'software_fixture_ellipsoid',
        view: 'Apical 2-chamber (A2C)',
        phase: 'end_diastole',
        calibrationVerified: true,
        mmPerPixelX: 0.2,
        mmPerPixelY: 0.2,
        endocardialPointsPx: edGeom.points,
        apexPointPx: edGeom.apexPointPx,
        annulusPoint1Px: edGeom.annulusPoint1Px,
        annulusPoint2Px: edGeom.annulusPoint2Px,
      },
      esA4c: {
        assetId: 'fixture_biplane_plane_a',
        patientLinkageId: 'software_fixture_ellipsoid',
        view: 'Apical 4-chamber (A4C)',
        phase: 'end_systole',
        calibrationVerified: true,
        mmPerPixelX: 0.2,
        mmPerPixelY: 0.2,
        endocardialPointsPx: esGeom.points,
        apexPointPx: esGeom.apexPointPx,
        annulusPoint1Px: esGeom.annulusPoint1Px,
        annulusPoint2Px: esGeom.annulusPoint2Px,
      },
      esA2c: {
        assetId: 'fixture_biplane_plane_b',
        patientLinkageId: 'software_fixture_ellipsoid',
        view: 'Apical 2-chamber (A2C)',
        phase: 'end_systole',
        calibrationVerified: true,
        mmPerPixelX: 0.2,
        mmPerPixelY: 0.2,
        endocardialPointsPx: esGeom.points,
        apexPointPx: esGeom.apexPointPx,
        annulusPoint1Px: esGeom.annulusPoint1Px,
        annulusPoint2Px: esGeom.annulusPoint2Px,
      },
    });
  }, [showSimpsonsFixtureDemo, lvSex]);

  const bsaResult = useMemo(
    () =>
      calculateMostellerBsaAndChamberIndexing({
        heightCm: parseOptionalNumber(heightCm),
        weightKg: parseOptionalNumber(weightKg),
        sex: chamberSex,
        lvedvMl: parseOptionalNumber(edvMl),
        lvesvMl: parseOptionalNumber(esvMl),
        laVolumeMl: parseOptionalNumber(laVolMl),
        raVolumeMl: parseOptionalNumber(raVolMl),
      }),
    [heightCm, weightKg, chamberSex, edvMl, esvMl, laVolMl, raVolMl]
  );

  const lvMassResult = useMemo(
    () =>
      calculateLinearLvMassAndGeometry({
        lviddMm: parseOptionalNumber(massLviddMm),
        ivsdMm: parseOptionalNumber(massIvsdMm),
        pwtdMm: parseOptionalNumber(massPwtdMm),
        bsaM2: bsaResult.metrics?.bsaM2 ?? null,
        sex: chamberSex,
      }),
    [massLviddMm, massIvsdMm, massPwtdMm, bsaResult.metrics?.bsaM2, chamberSex]
  );

  const rvResult = useMemo(
    () =>
      calculateRvFunctionAndCoupling({
        rvEdaCm2: parseOptionalNumber(rvEdaCm2),
        rvEsaCm2: parseOptionalNumber(rvEsaCm2),
        tapseMm: parseOptionalNumber(tapseMm),
        rvSPrimeCmS: parseOptionalNumber(rvSPrimeCmS),
        paspMmHg: parseOptionalNumber(rvPaspMmHg),
        rvBasalMm: parseOptionalNumber(rvBasalMm),
        rvFreeWallStrainPercent: parseOptionalNumber(rvFreeWallStrain),
      }),
    [rvEdaCm2, rvEsaCm2, tapseMm, rvSPrimeCmS, rvPaspMmHg, rvBasalMm, rvFreeWallStrain]
  );

  const bernoulliResult = useMemo(
    () =>
      calculateBernoulliGradient({
        distalVelocityMs: parseOptionalNumber(bernV2),
        proximalVelocityMs: parseOptionalNumber(bernV1),
        useExpandedCorrection: bernExpanded,
      }),
    [bernV2, bernV1, bernExpanded]
  );

  const lvotCoResult = useMemo(
    () =>
      calculateLvotStrokeVolumeAndCardiacOutput({
        lvotDiameterMm: parseOptionalNumber(lvotDiamMm),
        lvotVtiCm: parseOptionalNumber(lvotVtiCm),
        heartRateBpm: parseOptionalNumber(hrBpm),
        bsaM2: parseOptionalNumber(coBsaM2),
        rhythm: coRhythm,
        significantArOrVsdPresent: coArOrVsd,
      }),
    [lvotDiamMm, lvotVtiCm, hrBpm, coBsaM2, coRhythm, coArOrVsd]
  );

  const spectralFixtureEnvelopeResult = useMemo(
    () =>
      integrateCalibratedDopplerEnvelope({
        calibrationVerified: true,
        calibratedRegion: {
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
        beatsPointsPx: [
          [
            { x: 200, y: 140 },
            { x: 275, y: 340 },
            { x: 350, y: 140 },
          ],
        ],
      }),
    []
  );

  const asResult = useMemo(
    () =>
      calculateAorticStenosisHaemodynamics({
        lvotDiameterMm: parseOptionalNumber(asLvotDiamMm),
        lvotVtiCm: parseOptionalNumber(asLvotVtiCm),
        avVtiCm: parseOptionalNumber(asAvVtiCm),
        avPeakVelocityMs: parseOptionalNumber(asAvVmaxMs),
        avMeanGradientMmHg: parseOptionalNumber(asAvMeanGrad),
        lvotPeakVelocityMs: parseOptionalNumber(asLvotVmaxMs),
        bsaM2: parseOptionalNumber(asBsaM2),
        lvefPercent: parseOptionalNumber(asLvefPct),
        ascendingAortaMm: parseOptionalNumber(asAscAoMm),
      }),
    [asLvotDiamMm, asLvotVtiCm, asAvVtiCm, asAvVmaxMs, asAvMeanGrad, asLvotVmaxMs, asBsaM2, asLvefPct, asAscAoMm]
  );

  const msResult = useMemo(
    () =>
      calculateMitralStenosisHaemodynamics({
        phtMs: parseOptionalNumber(msPhtMs),
        planimetryAreaCm2: parseOptionalNumber(msPlanimetryCm2),
        lvotStrokeVolumeMl: parseOptionalNumber(msLvotSvMl),
        mitralVtiCm: parseOptionalNumber(msMvVtiCm),
        meanTransmitralGradientMmHg: parseOptionalNumber(msMeanGrad),
        heartRateBpm: parseOptionalNumber(msHrBpm),
        rhythm: msRhythm,
        aetiology: msAetiology,
        significantArPresent: msArPresent,
        significantMrPresent: msMrPresent,
      }),
    [msPhtMs, msPlanimetryCm2, msLvotSvMl, msMvVtiCm, msMeanGrad, msHrBpm, msRhythm, msAetiology, msArPresent, msMrPresent]
  );

  const regResult = useMemo(
    () =>
      calculateValvularRegurgitationHaemodynamics({
        lesion: regLesion,
        pisaRadiusCm: parseOptionalNumber(pisaRadius),
        pisaRadiusUnit,
        aliasingVelocityCmS: parseOptionalNumber(aliasingVel),
        aliasingVelocityUnit: aliasingUnit,
        peakRegurgVelocityMs: parseOptionalNumber(regVmaxMs),
        regurgVtiCm: parseOptionalNumber(regVtiCm),
        totalStrokeVolumeMl: parseOptionalNumber(regTotalSvMl),
        forwardStrokeVolumeMl: parseOptionalNumber(regFwdSvMl),
        venaContractaMm: parseOptionalNumber(regVcMm),
        eccentricOrMultipleJets: regEccentric,
        nonHolosystolicOrDynamic: regNonHolosystolic,
      }),
    [
      regLesion,
      pisaRadius,
      pisaRadiusUnit,
      aliasingVel,
      aliasingUnit,
      regVmaxMs,
      regVtiCm,
      regTotalSvMl,
      regFwdSvMl,
      regVcMm,
      regEccentric,
      regNonHolosystolic,
    ]
  );

  const phResult = useMemo(
    () =>
      calculatePulmonaryPressureAndRightHeart({
        trPeakVelocityMs: parseOptionalNumber(phTrVmax),
        ivcDiameterMm: parseOptionalNumber(phIvcMm),
        ivcInspiratoryCollapseOver50: phIvcCollapse,
        mechanicallyVentilated: phVentilated,
        rvotOrPvObstructionPresent: phRvotObstr,
        severeTrPresent: phSevereTr,
        additionalPhEchoSignCategoriesCount: Number(phAdditionalCategories) || 0,
      }),
    [phTrVmax, phIvcMm, phIvcCollapse, phVentilated, phRvotObstr, phSevereTr, phAdditionalCategories]
  );

  const diastolicResult = useMemo(
    () =>
      assessDiastolicFunction({
        guidelineVersion: diasGuideline,
        pathway: diasPathway,
        lvefPercent: parseOptionalNumber(diasLvef),
        knownMyocardialDisease: diasKnownMyoDisease,
        patientAgeYears: parseOptionalNumber(diasAge),
        mitralE: parseOptionalNumber(diasMitralE),
        mitralEUnit: diasMitralEUnit,
        mitralA: parseOptionalNumber(diasMitralA),
        mitralAUnit: diasMitralEUnit,
        septalEPrimeCmS: parseOptionalNumber(diasSeptalEp),
        lateralEPrimeCmS: parseOptionalNumber(diasLateralEp),
        laviMlM2: parseOptionalNumber(diasLavi),
        trVelocityMs: parseOptionalNumber(diasTrVmax),
        larsPercent: parseOptionalNumber(diasLars),
        mitralDecelTimeMs: parseOptionalNumber(diasDecelTime),
      }),
    [
      diasGuideline,
      diasPathway,
      diasLvef,
      diasKnownMyoDisease,
      diasAge,
      diasMitralE,
      diasMitralEUnit,
      diasMitralA,
      diasSeptalEp,
      diasLateralEp,
      diasLavi,
      diasTrVmax,
      diasLars,
      diasDecelTime,
    ]
  );

  const wmsiResult = useMemo(
    () =>
      calculateWallMotionScoreIndex({
        model: wmsiModel,
        scores: segmentScores,
      }),
    [wmsiModel, segmentScores]
  );

  const glsResult = useMemo(
    () =>
      calculateLongitudinalStrainAndGls({
        manualGlsPercent: parseOptionalNumber(manualGls),
        baselineGlsPercent: parseOptionalNumber(baselineGls),
        endDiastolicLengthMm: parseOptionalNumber(strainEdLen),
        endSystolicLengthMm: parseOptionalNumber(strainEsLen),
      }),
    [manualGls, baselineGls, strainEdLen, strainEsLen]
  );

  const saveCalculation = (
    res: EchoCalculationResult<object>,
    inputsSummary: Record<string, string | number | boolean>
  ) => {
    const rec: EchoSavedCalculationRecord = {
      id: `calc_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
      savedAtIso: new Date().toISOString(),
      calculatorId: res.calculatorId,
      calculatorName: res.calculatorName,
      domain: res.domain,
      isConstructedExample: Boolean(constructedFlag[res.domain]),
      inputsSummary,
      resultSummary: res.displayMetrics.map((m) => `${m.label}: ${m.valueDisplay} ${m.unit}`).join(' · '),
      classificationLabel: res.classification?.categoryLabel,
      formulaText: res.formulaText,
      guidelineIds: res.guidelineReferences.map((g) => g.guidelineId),
    };
    setSavedCalculations((prev) => [rec, ...prev].slice(0, 50));
    setFeedbackToast(`Saved "${res.calculatorName}" to Cardiology Calculation Log (cm_* storage).`);
  };

  const createFlashcard = (res: EchoCalculationResult<object>) => {
    const primaryGuideline = res.guidelineReferences[0];
    const card: EchoCalculationFlashcard = {
      id: `fc_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
      createdAtIso: new Date().toISOString(),
      domain: res.domain,
      front: `${res.calculatorName}: State the equation, key clinical thresholds, and main pitfall.`,
      back: `${res.formulaText}. ${res.classification?.summary || res.displayMetrics.map((m) => `${m.label} ${m.valueDisplay} ${m.unit}`).join('; ')}. Pitfall: ${res.limitations[0] || 'Always interpret multiparametrically.'}`,
      formula: res.formulaText,
      guidelineCitation: primaryGuideline
        ? `${primaryGuideline.organization} (${primaryGuideline.year}) DOI: ${primaryGuideline.doi}`
        : 'Verified Cardiology Guideline Registry',
    };
    setFlashcards((prev) => [card, ...prev].slice(0, 50));
    setFeedbackToast(`Created study flashcard for "${res.calculatorName}" (${flashcards.length + 1} saved).`);
  };

  const applyCaliperHandoff = (handoff: EchoCaliperHandoffPayload, targetField: string) => {
    const valStr = handoff.value.toFixed(handoff.unit === 'mm' ? 1 : 2);
    switch (targetField) {
      case 'lvot_diam':
        setLvotDiamMm(valStr);
        setAsLvotDiamMm(valStr);
        setActiveDomain('doppler-haemodynamics');
        break;
      case 'lvidd':
        setMassLviddMm(valStr);
        setFsLviddMm(valStr);
        setActiveDomain('chamber-quantification');
        break;
      case 'rv_eda':
        setRvEdaCm2(valStr);
        setActiveDomain('rv-function');
        break;
      case 'bern_v2':
        setBernV2(valStr);
        setActiveDomain('doppler-haemodynamics');
        break;
      case 'as_vmax':
        setAsAvVmaxMs(valStr);
        if (typeof handoff.secondaryMetrics?.vtiCm === 'number') {
          setAsAvVtiCm(handoff.secondaryMetrics.vtiCm.toFixed(1));
        }
        if (typeof handoff.secondaryMetrics?.meanGradientMmHg === 'number') {
          setAsAvMeanGrad(handoff.secondaryMetrics.meanGradientMmHg.toFixed(1));
        }
        setActiveDomain('aortic-stenosis');
        break;
      case 'tr_vmax':
        setPhTrVmax(valStr);
        setActiveDomain('pulmonary-pressure');
        break;
      case 'lvot_vti':
        setLvotVtiCm(
          typeof handoff.secondaryMetrics?.vtiCm === 'number'
            ? handoff.secondaryMetrics.vtiCm.toFixed(1)
            : valStr
        );
        setActiveDomain('doppler-haemodynamics');
        break;
      case 'ms_pht':
        setMsPhtMs(valStr);
        setActiveDomain('mitral-stenosis');
        break;
      default:
        break;
    }
    setFeedbackToast(
      `Populated ${targetField} from ${handoff.label} (${handoff.measurementOrigin}, ${handoff.calibrationReference}).`
    );
  };

  const cycleSegmentScore = (segNum: number) => {
    const order: LvSegmentWallMotionScore[] = [1, 2, 3, 4, 'not_assessable'];
    setSegmentScores((prev) => {
      const current = prev[segNum] ?? 1;
      const next = order[(order.indexOf(current) + 1) % order.length];
      return { ...prev, [segNum]: next };
    });
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#9F1239] dark:text-rose-400" />
              <span>Echocardiography Calculation &amp; Haemodynamic Laboratory</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              10 deterministic, guideline-verified calculation domains · Full IEEE-754 internal
              precision · Zero AI estimation · Verified 2025 ASE &amp; 2025 ESC/EACTS cut-offs
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSavedDrawer((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#9F1239] dark:text-rose-400" />
            <span>
              Saved Log ({savedCalculations.length}) · Flashcards ({flashcards.length})
            </span>
          </button>
        </div>

        {feedbackToast && (
          <div className="px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 flex items-center justify-between gap-2 text-xs text-emerald-900 dark:text-emerald-200">
            <span>{feedbackToast}</span>
            <button
              type="button"
              onClick={() => setFeedbackToast(null)}
              className="text-[11px] underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Incoming Caliper Handoff Tray from InteractiveEchoViewer */}
        {incomingHandoffs.length > 0 && (
          <div className="p-3.5 rounded-lg bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 space-y-2">
            <p className="text-xs font-semibold text-[#0B1F3A] dark:text-sky-200">
              Calibrated Viewer Caliper Transfers ({incomingHandoffs.length}) — Choose Target Field
              (Never Silently Overwrites)
            </p>
            <div className="space-y-2">
              {incomingHandoffs.map((h) => (
                <div
                  key={h.handoffId}
                  className="p-2.5 rounded-lg bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0B1F3A] dark:text-white">
                      {h.label}:{' '}
                      <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {h.value.toFixed(2)} {h.unit}
                      </span>
                      {typeof h.secondaryMetrics?.meanGradientMmHg === 'number' && (
                        <span className="ml-2 font-mono text-sky-700 dark:text-sky-300">
                          (Mean ΔP {h.secondaryMetrics.meanGradientMmHg.toFixed(1)} mmHg)
                        </span>
                      )}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Origin: {h.measurementOrigin} · Status: {h.validationStatus} · View:{' '}
                      {h.imagingView} · {h.calibrationReference}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {h.unit === 'mm' && (
                      <>
                        <button
                          type="button"
                          onClick={() => applyCaliperHandoff(h, 'lvot_diam')}
                          className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          → LVOT Ø
                        </button>
                        <button
                          type="button"
                          onClick={() => applyCaliperHandoff(h, 'lvidd')}
                          className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          → LVIDd
                        </button>
                      </>
                    )}
                    {h.unit === 'cm2' && (
                      <button
                        type="button"
                        onClick={() => applyCaliperHandoff(h, 'rv_eda')}
                        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        → RV EDA
                      </button>
                    )}
                    {(h.unit === 'm/s' || h.unit === 'cm') && (
                      <>
                        <button
                          type="button"
                          onClick={() => applyCaliperHandoff(h, 'as_vmax')}
                          className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          → AS Jet / VTI
                        </button>
                        <button
                          type="button"
                          onClick={() => applyCaliperHandoff(h, 'lvot_vti')}
                          className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          → LVOT VTI
                        </button>
                        <button
                          type="button"
                          onClick={() => applyCaliperHandoff(h, 'tr_vmax')}
                          className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        >
                          → TR Vmax
                        </button>
                      </>
                    )}
                    {h.unit === 'ms' && (
                      <button
                        type="button"
                        onClick={() => applyCaliperHandoff(h, 'ms_pht')}
                        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        → Mitral PHT
                      </button>
                    )}
                    {onDismissHandoff && (
                      <button
                        type="button"
                        onClick={() => onDismissHandoff(h.handoffId)}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                        aria-label="Dismiss transfer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Saved Calculations & Flashcards Drawer */}
        {showSavedDrawer && (
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                  Saved Calculations ({savedCalculations.length})
                </p>
                {savedCalculations.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSavedCalculations([])}
                    className="text-[11px] text-rose-700 dark:text-rose-400 underline cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>
              {savedCalculations.length === 0 ? (
                <p className="text-xs text-slate-500">No calculations saved yet.</p>
              ) : (
                <div className="space-y-1.5 max-h-56 overflow-y-auto">
                  {savedCalculations.map((c) => (
                    <div
                      key={c.id}
                      className="p-2.5 rounded bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 text-xs space-y-0.5"
                    >
                      <p className="font-semibold text-[#0B1F3A] dark:text-white">
                        {c.calculatorName}{' '}
                        {c.isConstructedExample && (
                          <span className="font-normal text-amber-700 dark:text-amber-400">
                            · Constructed Example
                          </span>
                        )}
                      </p>
                      <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                        {c.resultSummary}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                  Generated Measurement Flashcards ({flashcards.length})
                </p>
                {flashcards.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setFlashcards([])}
                    className="text-[11px] text-rose-700 dark:text-rose-400 underline cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>
              {flashcards.length === 0 ? (
                <p className="text-xs text-slate-500">No flashcards created yet.</p>
              ) : (
                <div className="space-y-1.5 max-h-56 overflow-y-auto">
                  {flashcards.map((fc) => (
                    <div
                      key={fc.id}
                      className="p-2.5 rounded bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 text-xs space-y-0.5"
                    >
                      <p className="font-semibold text-[#0B1F3A] dark:text-white">{fc.front}</p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">{fc.back}</p>
                      <p className="text-[10px] font-mono text-slate-500">{fc.guidelineCitation}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 10-Domain Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {DOMAIN_TABS.map((tab) => {
            const active = activeDomain === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDomain(tab.id)}
                className={`px-3 min-h-[38px] rounded-lg text-xs font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white border-[#0B1F3A] dark:border-[#9F1239]'
                    : 'bg-slate-50 dark:bg-[#091426] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* DOMAIN 1: LV FUNCTION */}
      {activeDomain === 'lv-function' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                LV Systolic Function — LVEF, Stroke Volume, Fractional Shortening &amp; Biplane Disks
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                ASE/EACVI 2015 chamber quantification · Modified Simpson&apos;s biplane method of disks preferred
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setEdvMl('215');
                  setEsvMl('148');
                  setLvBsaM2('1.95');
                  setLvSex('male');
                  setConstructedFlag((p) => ({ ...p, 'lv-function': true }));
                }}
                className="inline-flex items-center gap-1 px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#9F1239]" />
                <span>Constructed Example (HFrEF)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEdvMl('');
                  setEsvMl('');
                  setLvBsaM2('');
                  setConstructedFlag((p) => ({ ...p, 'lv-function': false }));
                }}
                className="inline-flex items-center gap-1 px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">LV EDV (mL) *</span>
              <input
                type="number"
                step="0.1"
                value={edvMl}
                onChange={(e) => setEdvMl(e.target.value)}
                className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
              />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">LV ESV (mL) *</span>
              <input
                type="number"
                step="0.1"
                value={esvMl}
                onChange={(e) => setEsvMl(e.target.value)}
                className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
              />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">BSA (m², optional)</span>
              <input
                type="number"
                step="0.01"
                value={lvBsaM2}
                onChange={(e) => setLvBsaM2(e.target.value)}
                className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
              />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Sex (ASE Cut-offs)</span>
              <select
                value={lvSex}
                onChange={(e) => setLvSex(e.target.value as 'male' | 'female')}
                className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
              >
                <option value="male">Male (Normal LVEF ≥52%)</option>
                <option value="female">Female (Normal LVEF ≥54%)</option>
              </select>
            </label>
          </div>

          <CalculationResultPanel
            result={lvefResult}
            isConstructedExample={Boolean(constructedFlag['lv-function'])}
            onSaveCalculation={() =>
              saveCalculation(lvefResult, { edvMl, esvMl, lvBsaM2, lvSex })
            }
            onCreateFlashcard={() => createFlashcard(lvefResult)}
          />

          {/* Linear Fractional Shortening */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              Linear Fractional Shortening (FS%) — Secondary Educational Check Only
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md">
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">LVIDd (mm)</span>
                <input
                  type="number"
                  step="0.1"
                  value={fsLviddMm}
                  onChange={(e) => setFsLviddMm(e.target.value)}
                  className="w-full min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
                />
              </label>
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">LVIDs (mm)</span>
                <input
                  type="number"
                  step="0.1"
                  value={fsLvidsMm}
                  onChange={(e) => setFsLvidsMm(e.target.value)}
                  className="w-full min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs"
                />
              </label>
            </div>
            <CalculationResultPanel
              result={fsResult}
              isConstructedExample={false}
              onSaveCalculation={() => saveCalculation(fsResult, { fsLviddMm, fsLvidsMm })}
              onCreateFlashcard={() => createFlashcard(fsResult)}
            />
          </div>

          {/* Simpson's Biplane N-Disk Orthogonal Summation Software Verification */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                  Modified Simpson&apos;s Biplane Method of Disks (20-Disk Orthogonal Chord Summation)
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Requires paired, calibrated, same-patient A4C &amp; A2C contours (0/19 authentic
                  pilot cases currently qualify). Verify the exact 20-disk engine using Test Fixture 5.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSimpsonsFixtureDemo((s) => !s)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold cursor-pointer"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                <span>
                  {showSimpsonsFixtureDemo
                    ? 'Hide Fixture 5 Biplane Calculation'
                    : 'Run 20-Disk Biplane Verification (Test Fixture 5)'}
                </span>
              </button>
            </div>
            {simpsonsFixtureResult && (
              <div className="space-y-2">
                <p className="text-[11px] font-mono font-semibold text-amber-800 dark:text-amber-300">
                  {ECHO_TEST_FIXTURE_BANNER} — Paired geometric prolate spheroids (exact analytical EDV = 104.72 mL, ESV = 44.79 mL, LVEF = 57.2%).
                </p>
                <CalculationResultPanel
                  result={simpsonsFixtureResult}
                  isConstructedExample={true}
                  onSaveCalculation={() =>
                    saveCalculation(simpsonsFixtureResult, {
                      fixture: 'fixture-biplane-disks-math',
                      disks: 20,
                    })
                  }
                  onCreateFlashcard={() => createFlashcard(simpsonsFixtureResult)}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* DOMAIN 2: CHAMBERS & BSA */}
      {activeDomain === 'chamber-quantification' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Mosteller BSA, Chamber Volume Indexing &amp; Linear Devereux LV Mass / Geometry
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Automatic mm → cm conversion before cubing · Sex-specific 4-pattern LV geometry (ASE/EACVI 2015)
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setHeightCm('172');
                setWeightKg('82');
                setChamberSex('male');
                setMassLviddMm('48');
                setMassIvsdMm('15');
                setMassPwtdMm('13');
                setLaVolMl('84');
                setConstructedFlag((p) => ({ ...p, 'chamber-quantification': true }));
              }}
              className="inline-flex items-center gap-1 px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#9F1239]" />
              <span>Constructed Example (Concentric LVH)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Height (cm) *</span>
              <input type="number" step="0.5" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Weight (kg) *</span>
              <input type="number" step="0.5" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">LA Volume (mL)</span>
              <input type="number" step="1" value={laVolMl} onChange={(e) => setLaVolMl(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">RA Volume (mL)</span>
              <input type="number" step="1" value={raVolMl} onChange={(e) => setRaVolMl(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">LVIDd (mm) *</span>
              <input type="number" step="0.5" value={massLviddMm} onChange={(e) => setMassLviddMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">IVSd (mm) *</span>
              <input type="number" step="0.5" value={massIvsdMm} onChange={(e) => setMassIvsdMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">PWTd (mm) *</span>
              <input type="number" step="0.5" value={massPwtdMm} onChange={(e) => setMassPwtdMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Sex</span>
              <select value={chamberSex} onChange={(e) => setChamberSex(e.target.value as 'male' | 'female')} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                <option value="male">Male (LVMI &gt;115 g/m²)</option>
                <option value="female">Female (LVMI &gt;95 g/m²)</option>
              </select>
            </label>
          </div>

          <CalculationResultPanel
            result={bsaResult}
            isConstructedExample={Boolean(constructedFlag['chamber-quantification'])}
            onSaveCalculation={() => saveCalculation(bsaResult, { heightCm, weightKg, laVolMl, raVolMl })}
            onCreateFlashcard={() => createFlashcard(bsaResult)}
          />
          <CalculationResultPanel
            result={lvMassResult}
            isConstructedExample={Boolean(constructedFlag['chamber-quantification'])}
            onSaveCalculation={() =>
              saveCalculation(lvMassResult, { massLviddMm, massIvsdMm, massPwtdMm, chamberSex })
            }
            onCreateFlashcard={() => createFlashcard(lvMassResult)}
          />
        </div>
      )}

      {/* DOMAIN 3: RV FUNCTION & COUPLING */}
      {activeDomain === 'rv-function' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Right Ventricular Systolic Function &amp; RV–PA Coupling (2025 ASE Right Heart Update)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Multiparametric RV FAC, TAPSE, S′, TAPSE/PASP coupling, basal RV diameter &amp; free-wall strain
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setRvEdaCm2('29');
                setRvEsaCm2('21');
                setTapseMm('13');
                setRvSPrimeCmS('8.2');
                setRvPaspMmHg('58');
                setRvBasalMm('47');
                setRvFreeWallStrain('-14');
                setConstructedFlag((p) => ({ ...p, 'rv-function': true }));
              }}
              className="inline-flex items-center gap-1 px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#9F1239]" />
              <span>Constructed Example (RV–PA Uncoupling)</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">RV EDA (cm²)</span>
              <input type="number" step="0.1" value={rvEdaCm2} onChange={(e) => setRvEdaCm2(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">RV ESA (cm²)</span>
              <input type="number" step="0.1" value={rvEsaCm2} onChange={(e) => setRvEsaCm2(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">TAPSE (mm)</span>
              <input type="number" step="0.5" value={tapseMm} onChange={(e) => setTapseMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Tricuspid TDI S′ (cm/s)</span>
              <input type="number" step="0.1" value={rvSPrimeCmS} onChange={(e) => setRvSPrimeCmS(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Estimated PASP (mmHg)</span>
              <input type="number" step="1" value={rvPaspMmHg} onChange={(e) => setRvPaspMmHg(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">RV Basal Diameter RVD1 (mm)</span>
              <input type="number" step="1" value={rvBasalMm} onChange={(e) => setRvBasalMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">RV Free-Wall Strain (%)</span>
              <input type="number" step="0.5" value={rvFreeWallStrain} onChange={(e) => setRvFreeWallStrain(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
          </div>
          <CalculationResultPanel
            result={rvResult}
            isConstructedExample={Boolean(constructedFlag['rv-function'])}
            onSaveCalculation={() =>
              saveCalculation(rvResult, { rvEdaCm2, rvEsaCm2, tapseMm, rvSPrimeCmS, rvPaspMmHg })
            }
            onCreateFlashcard={() => createFlashcard(rvResult)}
          />
        </div>
      )}

      {/* DOMAIN 4: DOPPLER & SV/CO */}
      {activeDomain === 'doppler-haemodynamics' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              Bernoulli Pressure Gradients, LVOT Stroke Volume / Cardiac Output &amp; Spectral Envelope Integration
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Exact piecewise-quadratic time-averaged Mean ΔP = (1/T)∫4v(t)²dt · Never 4×Vmean² · LVOT +1 mm squared error audit
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Distal Velocity V₂ (m/s) *</span>
              <input type="number" step="0.05" value={bernV2} onChange={(e) => setBernV2(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Proximal Velocity V₁ (m/s)</span>
              <input type="number" step="0.05" value={bernV1} onChange={(e) => setBernV1(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
            </label>
            <label className="inline-flex items-center gap-2 text-xs min-h-[38px] cursor-pointer">
              <input type="checkbox" checked={bernExpanded} onChange={(e) => setBernExpanded(e.target.checked)} className="accent-[#9F1239]" />
              <span>Use Expanded Bernoulli 4(V₂² − V₁²)</span>
            </label>
          </div>
          <CalculationResultPanel
            result={bernoulliResult}
            isConstructedExample={false}
            onSaveCalculation={() => saveCalculation(bernoulliResult, { bernV2, bernV1, bernExpanded })}
            onCreateFlashcard={() => createFlashcard(bernoulliResult)}
          />

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              LVOT Forward Stroke Volume, Cardiac Output, Cardiac Index &amp; SVI
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">LVOT Diameter (mm) *</span>
                <input type="number" step="0.5" value={lvotDiamMm} onChange={(e) => setLvotDiamMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
              </label>
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">LVOT VTI (cm) *</span>
                <input type="number" step="0.5" value={lvotVtiCm} onChange={(e) => setLvotVtiCm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
              </label>
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Heart Rate (bpm)</span>
                <input type="number" step="1" value={hrBpm} onChange={(e) => setHrBpm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
              </label>
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">BSA (m²)</span>
                <input type="number" step="0.01" value={coBsaM2} onChange={(e) => setCoBsaM2(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
              </label>
              <label className="text-xs space-y-1">
                <span className="font-medium text-slate-700 dark:text-slate-300">Rhythm</span>
                <select value={coRhythm} onChange={(e) => setCoRhythm(e.target.value as 'sinus' | 'atrial_fibrillation')} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                  <option value="sinus">Sinus Rhythm (average 3 beats)</option>
                  <option value="atrial_fibrillation">Atrial Fibrillation (average ≥5 beats)</option>
                </select>
              </label>
              <label className="inline-flex items-center gap-2 text-xs min-h-[38px] sm:col-span-2 cursor-pointer">
                <input type="checkbox" checked={coArOrVsd} onChange={(e) => setCoArOrVsd(e.target.checked)} className="accent-[#9F1239]" />
                <span>Significant Aortic Regurgitation or VSD present (LVOT ≠ systemic net forward SV)</span>
              </label>
            </div>
            <CalculationResultPanel
              result={lvotCoResult}
              isConstructedExample={false}
              onSaveCalculation={() =>
                saveCalculation(lvotCoResult, { lvotDiamMm, lvotVtiCm, hrBpm, coBsaM2, coRhythm })
              }
              onCreateFlashcard={() => createFlashcard(lvotCoResult)}
            />
          </div>

          {/* Spectral Envelope Mean Gradient Proof using Fixture 3 */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              Calibrated Spectral Envelope Integrator Verification (Test Fixture 3 — Triangular 300 ms, 2.00 m/s Peak)
            </p>
            <p className="text-[11px] font-mono text-amber-800 dark:text-amber-300">
              {ECHO_TEST_FIXTURE_BANNER} — Proves true time-averaged Mean ΔP = 5.3 mmHg vs erroneous 4×Vmean² = 4.0 mmHg (25% underestimation).
            </p>
            <CalculationResultPanel
              result={spectralFixtureEnvelopeResult}
              isConstructedExample={true}
              onSaveCalculation={() =>
                saveCalculation(spectralFixtureEnvelopeResult, { fixture: 'fixture-calibrated-spectral-grid' })
              }
              onCreateFlashcard={() => createFlashcard(spectralFixtureEnvelopeResult)}
            />
          </div>
        </div>
      )}

      {/* DOMAIN 5: AORTIC STENOSIS */}
      {activeDomain === 'aortic-stenosis' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Aortic Stenosis — Continuity AVA, DVI &amp; Integrated Low-Flow / Low-Gradient Pathways
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                2017 EACVI/ASE &amp; 2025 ESC/EACTS VHD · Never diagnoses severe AS from AVA alone without Vmax, Mean ΔP, SVI &amp; LVEF
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setAsLvotDiamMm('20');
                  setAsLvotVtiCm('14');
                  setAsAvVtiCm('62');
                  setAsAvVmaxMs('3.2');
                  setAsAvMeanGrad('26');
                  setAsLvotVmaxMs('0.8');
                  setAsBsaM2('1.90');
                  setAsLvefPct('32');
                  setConstructedFlag((p) => ({ ...p, 'aortic-stenosis': true }));
                }}
                className="px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                Classical LF-LG Example
              </button>
              <button
                type="button"
                onClick={() => {
                  setAsLvotDiamMm('19');
                  setAsLvotVtiCm('16');
                  setAsAvVtiCm('64');
                  setAsAvVmaxMs('3.4');
                  setAsAvMeanGrad('31');
                  setAsLvotVmaxMs('0.85');
                  setAsBsaM2('1.80');
                  setAsLvefPct('60');
                  setConstructedFlag((p) => ({ ...p, 'aortic-stenosis': true }));
                }}
                className="px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                Paradoxical LF-LG Example
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="text-xs space-y-1"><span className="font-medium">LVOT Diameter (mm) *</span><input type="number" step="0.5" value={asLvotDiamMm} onChange={(e) => setAsLvotDiamMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">LVOT VTI (cm) *</span><input type="number" step="0.5" value={asLvotVtiCm} onChange={(e) => setAsLvotVtiCm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">AV Jet VTI (cm) *</span><input type="number" step="1" value={asAvVtiCm} onChange={(e) => setAsAvVtiCm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">AV Peak Vmax (m/s)</span><input type="number" step="0.1" value={asAvVmaxMs} onChange={(e) => setAsAvVmaxMs(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">AV Mean ΔP (mmHg)</span><input type="number" step="1" value={asAvMeanGrad} onChange={(e) => setAsAvMeanGrad(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">LVOT Peak V1 (m/s)</span><input type="number" step="0.05" value={asLvotVmaxMs} onChange={(e) => setAsLvotVmaxMs(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">BSA (m²)</span><input type="number" step="0.01" value={asBsaM2} onChange={(e) => setAsBsaM2(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">LVEF (%)</span><input type="number" step="1" value={asLvefPct} onChange={(e) => setAsLvefPct(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Ascending Aorta (mm, pressure recovery)</span><input type="number" step="1" value={asAscAoMm} onChange={(e) => setAsAscAoMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
          </div>
          <CalculationResultPanel
            result={asResult}
            isConstructedExample={Boolean(constructedFlag['aortic-stenosis'])}
            onSaveCalculation={() =>
              saveCalculation(asResult, { asLvotDiamMm, asLvotVtiCm, asAvVtiCm, asAvVmaxMs, asAvMeanGrad, asLvefPct })
            }
            onCreateFlashcard={() => createFlashcard(asResult)}
          />
        </div>
      )}

      {/* DOMAIN 6: MITRAL STENOSIS */}
      {activeDomain === 'mitral-stenosis' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Mitral Stenosis — 220/PHT, Direct Planimetry &amp; Continuity MVA
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Explicitly separates native rheumatic MS from degenerative MAC and prosthetic mitral valves
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1"><span className="font-medium">Pressure Half-Time PHT (ms)</span><input type="number" step="5" value={msPhtMs} onChange={(e) => setMsPhtMs(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Direct Planimetry MVA (cm²)</span><input type="number" step="0.05" value={msPlanimetryCm2} onChange={(e) => setMsPlanimetryCm2(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">LVOT Stroke Volume (mL)</span><input type="number" step="1" value={msLvotSvMl} onChange={(e) => setMsLvotSvMl(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Mitral Diastolic VTI (cm)</span><input type="number" step="1" value={msMvVtiCm} onChange={(e) => setMsMvVtiCm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Mean Transmitral ΔP (mmHg)</span><input type="number" step="0.5" value={msMeanGrad} onChange={(e) => setMsMeanGrad(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Heart Rate (bpm)</span><input type="number" step="1" value={msHrBpm} onChange={(e) => setMsHrBpm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1">
              <span className="font-medium">Valve Aetiology</span>
              <select value={msAetiology} onChange={(e) => setMsAetiology(e.target.value as 'native_rheumatic' | 'degenerative_mac' | 'prosthetic_valve')} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                <option value="native_rheumatic">Native Rheumatic MS</option>
                <option value="degenerative_mac">Degenerative Calcific MAC</option>
                <option value="prosthetic_valve">Prosthetic Mitral Valve (2024 ASE)</option>
              </select>
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium">Rhythm</span>
              <select value={msRhythm} onChange={(e) => setMsRhythm(e.target.value as 'sinus' | 'atrial_fibrillation')} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                <option value="sinus">Sinus Rhythm</option>
                <option value="atrial_fibrillation">Atrial Fibrillation</option>
              </select>
            </label>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={msArPresent} onChange={(e) => setMsArPresent(e.target.checked)} className="accent-[#9F1239]" />
              <span>Significant Aortic Regurgitation present (invalidates PHT &amp; Continuity)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={msMrPresent} onChange={(e) => setMsMrPresent(e.target.checked)} className="accent-[#9F1239]" />
              <span>Significant Mitral Regurgitation present (invalidates Continuity)</span>
            </label>
          </div>
          <CalculationResultPanel
            result={msResult}
            isConstructedExample={false}
            onSaveCalculation={() => saveCalculation(msResult, { msPhtMs, msPlanimetryCm2, msMeanGrad, msAetiology })}
            onCreateFlashcard={() => createFlashcard(msResult)}
          />
        </div>
      )}

      {/* DOMAIN 7: VALVULAR REGURGITATION (PISA) */}
      {activeDomain === 'valvular-regurgitation' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              Valvular Regurgitation — PISA Flow Rate, EROA, RVol &amp; Regurgitant Fraction
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              2017 ASE Native Regurgitation &amp; 2025 ESC/EACTS VHD · Lesion- and mechanism-specific grading (Primary MR vs Secondary MR vs AR vs TR)
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1">
              <span className="font-medium">Lesion &amp; Mechanism *</span>
              <select value={regLesion} onChange={(e) => setRegLesion(e.target.value as RegurgitationLesionType)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                <option value="primary_mr">Primary (Organic) MR</option>
                <option value="secondary_mr">Secondary (Functional) MR</option>
                <option value="aortic_regurgitation">Aortic Regurgitation (AR)</option>
                <option value="tricuspid_regurgitation">Tricuspid Regurgitation (TR)</option>
              </select>
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium">PISA Radius r ({pisaRadiusUnit})</span>
              <div className="flex gap-1">
                <input type="number" step="0.1" value={pisaRadius} onChange={(e) => setPisaRadius(e.target.value)} className="flex-1 min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
                <select value={pisaRadiusUnit} onChange={(e) => setPisaRadiusUnit(e.target.value as 'mm' | 'cm')} className="min-h-[38px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                  <option value="mm">mm</option>
                  <option value="cm">cm</option>
                </select>
              </div>
            </label>
            <label className="text-xs space-y-1">
              <span className="font-medium">Aliasing Velocity Va ({aliasingUnit})</span>
              <div className="flex gap-1">
                <input type="number" step="1" value={aliasingVel} onChange={(e) => setAliasingVel(e.target.value)} className="flex-1 min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
                <select value={aliasingUnit} onChange={(e) => setAliasingUnit(e.target.value as 'cm/s' | 'm/s')} className="min-h-[38px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                  <option value="cm/s">cm/s</option>
                  <option value="m/s">m/s</option>
                </select>
              </div>
            </label>
            <label className="text-xs space-y-1"><span className="font-medium">Peak Regurg Velocity (m/s)</span><input type="number" step="0.1" value={regVmaxMs} onChange={(e) => setRegVmaxMs(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Regurg Jet VTI (cm)</span><input type="number" step="1" value={regVtiCm} onChange={(e) => setRegVtiCm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Total SV (mL, for RF/Vol)</span><input type="number" step="1" value={regTotalSvMl} onChange={(e) => setRegTotalSvMl(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Forward SV (mL, optional)</span><input type="number" step="1" value={regFwdSvMl} onChange={(e) => setRegFwdSvMl(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Vena Contracta (mm)</span><input type="number" step="0.1" value={regVcMm} onChange={(e) => setRegVcMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={regEccentric} onChange={(e) => setRegEccentric(e.target.checked)} className="accent-[#9F1239]" />
              <span>Eccentric / wall-impinging / multiple jets (non-hemispheric PISA caveat)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={regNonHolosystolic} onChange={(e) => setRegNonHolosystolic(e.target.checked)} className="accent-[#9F1239]" />
              <span>Non-holosystolic / dynamic jet (late-systolic MVP overestimation warning)</span>
            </label>
          </div>
          <CalculationResultPanel
            result={regResult}
            isConstructedExample={false}
            onSaveCalculation={() =>
              saveCalculation(regResult, { regLesion, pisaRadius, pisaRadiusUnit, aliasingVel, regVmaxMs, regVtiCm })
            }
            onCreateFlashcard={() => createFlashcard(regResult)}
          />
        </div>
      )}

      {/* DOMAIN 8: PULMONARY PRESSURE */}
      {activeDomain === 'pulmonary-pressure' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div>
            <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
              Pulmonary Pressure Estimation — RVSP, PASP, IVC RAP &amp; 2022 ESC/ERS PH Probability
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Separates RVSP from PASP when RVOT/PV obstruction exists · Never diagnoses PH from echocardiography alone (RHC confirms)
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1"><span className="font-medium">TR Peak Velocity (m/s) *</span><input type="number" step="0.05" value={phTrVmax} onChange={(e) => setPhTrVmax(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">IVC Diameter (mm)</span><input type="number" step="1" value={phIvcMm} onChange={(e) => setPhIvcMm(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1">
              <span className="font-medium">Additional ESC/ERS PH Sign Categories (0–3)</span>
              <select value={phAdditionalCategories} onChange={(e) => setPhAdditionalCategories(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                <option value="0">0 categories (Ventricles / PA / IVC-RA)</option>
                <option value="1">1 category</option>
                <option value="2">2 categories (upgrades probability)</option>
                <option value="3">3 categories</option>
              </select>
            </label>
            <label className="inline-flex items-center gap-2 text-xs min-h-[38px] cursor-pointer">
              <input type="checkbox" checked={phIvcCollapse} onChange={(e) => setPhIvcCollapse(e.target.checked)} className="accent-[#9F1239]" />
              <span>IVC inspiratory collapse &gt;50%</span>
            </label>
          </div>
          <div className="flex flex-wrap gap-4 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={phRvotObstr} onChange={(e) => setPhRvotObstr(e.target.checked)} className="accent-[#9F1239]" />
              <span>RVOT / Pulmonary Valve obstruction present (blocks RVSP = PASP)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={phVentilated} onChange={(e) => setPhVentilated(e.target.checked)} className="accent-[#9F1239]" />
              <span>Positive-pressure mechanical ventilation (IVC RAP less reliable)</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={phSevereTr} onChange={(e) => setPhSevereTr(e.target.checked)} className="accent-[#9F1239]" />
              <span>Severe laminar TR (underestimates RV–RA gradient)</span>
            </label>
          </div>
          <CalculationResultPanel
            result={phResult}
            isConstructedExample={false}
            onSaveCalculation={() => saveCalculation(phResult, { phTrVmax, phIvcMm, phIvcCollapse, phRvotObstr })}
            onCreateFlashcard={() => createFlashcard(phResult)}
          />
        </div>
      )}

      {/* DOMAIN 9: DIASTOLIC FUNCTION (2025 ASE vs 2016 HISTORICAL) */}
      {activeDomain === 'diastolic-function' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                LV Diastolic Function &amp; Filling Pressures — Guideline-Versioned Engine
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Primary default: 2025 ASE Update (DOI 10.1016/j.echo.2025.03.011, with LARS ≤18% &amp; age-tiered e′) · Historical toggle: 2016 ASE/EACVI
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden">
              <button
                type="button"
                onClick={() => setDiasGuideline('ase_2025')}
                className={`px-3 min-h-[36px] text-xs font-semibold cursor-pointer ${
                  diasGuideline === 'ase_2025'
                    ? 'bg-[#0B1F3A] dark:bg-[#9F1239] text-white'
                    : 'bg-white dark:bg-[#091426] text-slate-700 dark:text-slate-300'
                }`}
              >
                2025 ASE (Current)
              </button>
              <button
                type="button"
                onClick={() => setDiasGuideline('ase_eacvi_2016_historical')}
                className={`px-3 min-h-[36px] text-xs font-semibold cursor-pointer ${
                  diasGuideline === 'ase_eacvi_2016_historical'
                    ? 'bg-amber-700 text-white'
                    : 'bg-white dark:bg-[#091426] text-slate-700 dark:text-slate-300'
                }`}
              >
                2016 ASE/EACVI (Superseded)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="text-xs space-y-1 sm:col-span-2">
              <span className="font-medium">Clinical Pathway</span>
              <select value={diasPathway} onChange={(e) => setDiasPathway(e.target.value as DiastolicSpecialPathway)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                <option value="standard_sinus">Standard Sinus Rhythm (Preserved / Reduced LVEF)</option>
                <option value="atrial_fibrillation">Atrial Fibrillation Pathway</option>
                <option value="mitral_valve_disease_or_mac">Significant Mitral Valve Disease / MAC</option>
                <option value="prosthetic_mitral_valve">Prosthetic Mitral Valve</option>
                <option value="hypertrophic_cardiomyopathy">Hypertrophic Cardiomyopathy (HCM)</option>
                <option value="constrictive_pericarditis">Constrictive Pericarditis (Annulus Reversus)</option>
              </select>
            </label>
            <label className="text-xs space-y-1"><span className="font-medium">LVEF (%)</span><input type="number" step="1" value={diasLvef} onChange={(e) => setDiasLvef(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Patient Age (years)</span><input type="number" step="1" value={diasAge} onChange={(e) => setDiasAge(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1">
              <span className="font-medium">Mitral E ({diasMitralEUnit})</span>
              <div className="flex gap-1">
                <input type="number" step="1" value={diasMitralE} onChange={(e) => setDiasMitralE(e.target.value)} className="flex-1 min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" />
                <select value={diasMitralEUnit} onChange={(e) => setDiasMitralEUnit(e.target.value as 'cm/s' | 'm/s')} className="min-h-[38px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs">
                  <option value="cm/s">cm/s</option>
                  <option value="m/s">m/s</option>
                </select>
              </div>
            </label>
            <label className="text-xs space-y-1"><span className="font-medium">Mitral A ({diasMitralEUnit})</span><input type="number" step="1" value={diasMitralA} onChange={(e) => setDiasMitralA(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Septal e′ (cm/s)</span><input type="number" step="0.1" value={diasSeptalEp} onChange={(e) => setDiasSeptalEp(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Lateral e′ (cm/s)</span><input type="number" step="0.1" value={diasLateralEp} onChange={(e) => setDiasLateralEp(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">LAVI (mL/m²)</span><input type="number" step="0.5" value={diasLavi} onChange={(e) => setDiasLavi(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">TR Velocity (m/s)</span><input type="number" step="0.05" value={diasTrVmax} onChange={(e) => setDiasTrVmax(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">LA Reservoir Strain LARS (%) — 2025 ASE</span><input type="number" step="0.5" value={diasLars} onChange={(e) => setDiasLars(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            <label className="text-xs space-y-1"><span className="font-medium">Mitral Decel Time (ms)</span><input type="number" step="5" value={diasDecelTime} onChange={(e) => setDiasDecelTime(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
          </div>
          <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
            <input type="checkbox" checked={diasKnownMyoDisease} onChange={(e) => setDiasKnownMyoDisease(e.target.checked)} className="accent-[#9F1239]" />
            <span>Known myocardial disease despite preserved LVEF (e.g. LVH, amyloid, ischaemia)</span>
          </label>
          <CalculationResultPanel
            result={diastolicResult}
            isConstructedExample={false}
            onSaveCalculation={() =>
              saveCalculation(diastolicResult, { diasGuideline, diasPathway, diasLvef, diasMitralE, diasSeptalEp, diasLateralEp, diasLavi, diasLars })
            }
            onCreateFlashcard={() => createFlashcard(diastolicResult)}
          />
        </div>
      )}

      {/* DOMAIN 10: WMSI & STRAIN */}
      {activeDomain === 'advanced-strain' && (
        <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A] dark:text-white">
                Regional Wall Motion Score Index (16/17-Segment Bull&apos;s-Eye) &amp; Longitudinal Strain / GLS
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Unassessable segments excluded from denominator · Explicit non-speckle-tracking disclosure for GLS inputs
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={wmsiModel}
                onChange={(e) => setWmsiModel(e.target.value as '17_segment' | '16_segment')}
                className="min-h-[34px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
              >
                <option value="17_segment">17-Segment AHA/ASE Model</option>
                <option value="16_segment">16-Segment Echo Model (Excludes Apical Cap)</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  const lad: Record<number, LvSegmentWallMotionScore> = {};
                  for (let i = 1; i <= 17; i++) lad[i] = 1;
                  lad[7] = 2;
                  lad[8] = 3;
                  lad[13] = 3;
                  lad[14] = 3;
                  lad[17] = 4;
                  setSegmentScores(lad);
                }}
                className="px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                Constructed LAD Territory Example
              </button>
              <button
                type="button"
                onClick={() => {
                  const reset: Record<number, LvSegmentWallMotionScore> = {};
                  for (let i = 1; i <= 17; i++) reset[i] = 1;
                  setSegmentScores(reset);
                }}
                className="px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                All Normal (1.0)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 flex flex-col items-center">
              <Lv17SegmentBullsEye scores={segmentScores} onToggleSegment={cycleSegmentScore} />
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-80 overflow-y-auto pr-1">
              {ASE_17_LV_SEGMENTS.filter((s) => wmsiModel === '17_segment' || s.segmentNumber <= 16).map((seg) => (
                <div
                  key={seg.segmentNumber}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-xs bg-slate-50/50 dark:bg-[#091426]"
                >
                  <span className="truncate text-slate-700 dark:text-slate-200">
                    <span className="font-mono font-semibold">{seg.segmentNumber}.</span> {seg.name}{' '}
                    <span className="text-[10px] text-slate-500">({seg.typicalCoronaryTerritory})</span>
                  </span>
                  <select
                    value={String(segmentScores[seg.segmentNumber] ?? 1)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSegmentScores((prev) => ({
                        ...prev,
                        [seg.segmentNumber]:
                          val === 'not_assessable' ? 'not_assessable' : (Number(val) as 1 | 2 | 3 | 4),
                      }));
                    }}
                    className="px-1.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-mono text-[11px]"
                  >
                    <option value="1">1 Normal</option>
                    <option value="2">2 Hypo</option>
                    <option value="3">3 Akinetic</option>
                    <option value="4">4 Dyskinetic</option>
                    <option value="not_assessable">Not Assessable</option>
                  </select>
                </div>
              ))}
            </div>
          </div>

          <CalculationResultPanel
            result={wmsiResult}
            isConstructedExample={false}
            onSaveCalculation={() => saveCalculation(wmsiResult, { wmsiModel })}
            onCreateFlashcard={() => createFlashcard(wmsiResult)}
          />

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              Global Longitudinal Strain (GLS) &amp; Length-Based Lagrangian Strain (Manual / Reference Entry — NOT Automated Speckle Tracking)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <label className="text-xs space-y-1"><span className="font-medium">Current GLS (%) — negative</span><input type="number" step="0.1" value={manualGls} onChange={(e) => setManualGls(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
              <label className="text-xs space-y-1"><span className="font-medium">Baseline GLS (%, cardio-oncology)</span><input type="number" step="0.1" value={baselineGls} onChange={(e) => setBaselineGls(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
              <label className="text-xs space-y-1"><span className="font-medium">End-Diastolic Length Ld (mm, opt.)</span><input type="number" step="0.5" value={strainEdLen} onChange={(e) => setStrainEdLen(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
              <label className="text-xs space-y-1"><span className="font-medium">End-Systolic Length Ls (mm, opt.)</span><input type="number" step="0.5" value={strainEsLen} onChange={(e) => setStrainEsLen(e.target.value)} className="w-full min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono text-xs" /></label>
            </div>
            <CalculationResultPanel
              result={glsResult}
              isConstructedExample={false}
              onSaveCalculation={() => saveCalculation(glsResult, { manualGls, baselineGls, strainEdLen, strainEsLen })}
              onCreateFlashcard={() => createFlashcard(glsResult)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
