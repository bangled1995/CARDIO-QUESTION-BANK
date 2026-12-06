import React, { useMemo, useState } from 'react';
import { AlertTriangle, Calculator, ShieldCheck } from 'lucide-react';
import {
  calculateBayesianPostTestProbability,
  calculateDiagnosticAccuracy,
  calculateTreatmentEffects,
  guardAgainstHrToNntConversion,
} from '../../utils/clinicalEvidenceCalculations';
import { CONSTRUCTED_STAT_VISUAL_EXAMPLES } from '../../data/criticalAppraisalCurriculum';
import { CONSTRUCTED_STAT_VISUAL_DISCLAIMER } from '../../types/evidenceMasterclass';

export const TrialStatisticsLabView: React.FC = () => {
  const [intEvents, setIntEvents] = useState(150);
  const [intTotal, setIntTotal] = useState(1000);
  const [ctrlEvents, setCtrlEvents] = useState(200);
  const [ctrlTotal, setCtrlTotal] = useState(1000);
  const [intMonths, setIntMonths] = useState(24);
  const [ctrlMonths, setCtrlMonths] = useState(24);

  const [tp, setTp] = useState(90);
  const [fp, setFp] = useState(60);
  const [fn, setFn] = useState(10);
  const [tn, setTn] = useState(240);

  const [preTestPct, setPreTestPct] = useState(20);
  const [lrValue, setLrValue] = useState(4.5);
  const [demoHr, setDemoHr] = useState(0.74);

  const txResult = useMemo(
    () =>
      calculateTreatmentEffects({
        interventionEvents: intEvents,
        interventionTotal: intTotal,
        controlEvents: ctrlEvents,
        controlTotal: ctrlTotal,
        interventionFollowUpMonths: intMonths,
        controlFollowUpMonths: ctrlMonths,
      }),
    [intEvents, intTotal, ctrlEvents, ctrlTotal, intMonths, ctrlMonths]
  );

  const dxResult = useMemo(
    () =>
      calculateDiagnosticAccuracy({
        truePositives: tp,
        falsePositives: fp,
        falseNegatives: fn,
        trueNegatives: tn,
      }),
    [tp, fp, fn, tn]
  );

  const bayesResult = useMemo(
    () =>
      calculateBayesianPostTestProbability({
        preTestProbabilityPct: preTestPct,
        likelihoodRatio: lrValue,
      }),
    [preTestPct, lrValue]
  );

  const hrGuard = useMemo(() => guardAgainstHrToNntConversion(demoHr), [demoHr]);

  const applyPreset = (preset: 'benefit' | 'harm' | 'or_divergence' | 'followup_mismatch') => {
    if (preset === 'benefit') {
      setIntEvents(150);
      setIntTotal(1000);
      setCtrlEvents(200);
      setCtrlTotal(1000);
      setIntMonths(24);
      setCtrlMonths(24);
    } else if (preset === 'harm') {
      setIntEvents(45);
      setIntTotal(1000);
      setCtrlEvents(20);
      setCtrlTotal(1000);
      setIntMonths(12);
      setCtrlMonths(12);
    } else if (preset === 'or_divergence') {
      setIntEvents(80);
      setIntTotal(200);
      setCtrlEvents(120);
      setCtrlTotal(200);
      setIntMonths(24);
      setCtrlMonths(24);
    } else {
      setIntEvents(120);
      setIntTotal(1000);
      setCtrlEvents(180);
      setCtrlTotal(1000);
      setIntMonths(18);
      setCtrlMonths(36);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-200">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
          <span>
            <strong>Deterministic Clinical Statistics Engine (12 Calculations):</strong> Computes
            EER, CER, RR, RRR, ARR/ARI, NNT/NNH, Odds Ratios, 2×2 diagnostic metrics, Likelihood
            Ratios, and Bayesian post-test probabilities with zero-denominator guards, comparable
            follow-up checks, OR-vs-RR divergence alerts, and an explicit block against converting
            Hazard Ratio alone into NNT.
          </span>
        </div>
      </div>

      {/* 1. Treatment Effect Calculator */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-sky-600" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              1. Treatment Effect Calculator (CER, EER, RR, RRR, ARR/ARI, NNT/NNH, Odds Ratio)
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => applyPreset('benefit')}
              className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Preset: NNT = 20
            </button>
            <button
              type="button"
              onClick={() => applyPreset('harm')}
              className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Preset: Bleeding NNH = 40
            </button>
            <button
              type="button"
              onClick={() => applyPreset('or_divergence')}
              className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Preset: OR vs RR Divergence
            </button>
            <button
              type="button"
              onClick={() => applyPreset('followup_mismatch')}
              className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Preset: Unequal Follow-Up Guard
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <label className="block text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Intervention Events</span>
            <input
              type="number"
              min={0}
              value={intEvents}
              onChange={(e) => setIntEvents(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Intervention Total</span>
            <input
              type="number"
              min={0}
              value={intTotal}
              onChange={(e) => setIntTotal(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Control Events</span>
            <input
              type="number"
              min={0}
              value={ctrlEvents}
              onChange={(e) => setCtrlEvents(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Control Total</span>
            <input
              type="number"
              min={0}
              value={ctrlTotal}
              onChange={(e) => setCtrlTotal(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Int Follow-Up (mo)</span>
            <input
              type="number"
              min={1}
              value={intMonths}
              onChange={(e) => setIntMonths(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block text-xs">
            <span className="font-medium text-slate-600 dark:text-slate-400">Ctrl Follow-Up (mo)</span>
            <input
              type="number"
              min={1}
              value={ctrlMonths}
              onChange={(e) => setCtrlMonths(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
        </div>

        {txResult.valid ? (
          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">EER</p>
                <p className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {txResult.experimentalEventPct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">CER</p>
                <p className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {txResult.controlEventPct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">Relative Risk (RR)</p>
                <p className="font-mono text-lg font-bold text-sky-700 dark:text-sky-400">
                  {txResult.relativeRisk != null ? txResult.relativeRisk.toFixed(4) : 'N/A'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">RRR</p>
                <p className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {txResult.rrrPct != null ? `${txResult.rrrPct.toFixed(2)}%` : 'N/A'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">
                  {txResult.effectDirection === 'harm' ? 'ARI' : 'ARR'}
                </p>
                <p className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400">
                  {txResult.effectDirection === 'harm'
                    ? `${txResult.ariPct?.toFixed(2) ?? '0.00'}%`
                    : `${txResult.arrPct?.toFixed(2) ?? '0.00'}%`}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">
                  {txResult.nnt != null ? 'NNT' : txResult.nnh != null ? 'NNH' : 'NNT / NNH'}
                </p>
                <p className="font-mono text-lg font-bold text-indigo-700 dark:text-indigo-400">
                  {txResult.nnt != null
                    ? txResult.nnt
                    : txResult.nnh != null
                    ? txResult.nnh
                    : 'Withheld'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">Odds Ratio (OR)</p>
                <p className="font-mono text-lg font-bold text-amber-700 dark:text-amber-400">
                  {txResult.oddsRatio != null ? txResult.oddsRatio.toFixed(4) : 'N/A'}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Absolute Event-Rate Comparison (Interactive Input Data)
              </p>
              <div className="mt-2 space-y-2 text-xs">
                <div>
                  <div className="flex justify-between">
                    <span>Intervention Arm (EER)</span>
                    <span className="font-mono font-semibold">
                      {txResult.experimentalEventPct?.toFixed(2)}%
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full rounded bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2.5 rounded bg-sky-600"
                      style={{ width: `${Math.min(100, txResult.experimentalEventPct || 0)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between">
                    <span>Control Arm (CER)</span>
                    <span className="font-mono font-semibold">
                      {txResult.controlEventPct?.toFixed(2)}%
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full rounded bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-2.5 rounded bg-slate-500"
                      style={{ width: `${Math.min(100, txResult.controlEventPct || 0)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {txResult.warnings.length > 0 && (
              <div className="space-y-1.5">
                {txResult.warnings.map((w) => (
                  <div
                    key={w}
                    className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"
                  >
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200">
            {txResult.errors.join(' ')}
          </div>
        )}
      </div>

      {/* 2. Diagnostic Accuracy & 3. Bayesian Updater */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            2. Diagnostic Test 2×2 Matrix (Sens, Spec, PPV, NPV, LR+, LR−)
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="text-xs">
              <span className="text-slate-600 dark:text-slate-400">True Positives (TP)</span>
              <input
                type="number"
                min={0}
                value={tp}
                onChange={(e) => setTp(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="text-xs">
              <span className="text-slate-600 dark:text-slate-400">False Positives (FP)</span>
              <input
                type="number"
                min={0}
                value={fp}
                onChange={(e) => setFp(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="text-xs">
              <span className="text-slate-600 dark:text-slate-400">False Negatives (FN)</span>
              <input
                type="number"
                min={0}
                value={fn}
                onChange={(e) => setFn(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
            <label className="text-xs">
              <span className="text-slate-600 dark:text-slate-400">True Negatives (TN)</span>
              <input
                type="number"
                min={0}
                value={tn}
                onChange={(e) => setTn(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </label>
          </div>

          {dxResult.valid ? (
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">Sensitivity</p>
                <p className="font-mono text-base font-bold">
                  {dxResult.sensitivityPct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">Specificity</p>
                <p className="font-mono text-base font-bold">
                  {dxResult.specificityPct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">Prevalence</p>
                <p className="font-mono text-base font-bold">
                  {dxResult.prevalencePct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">PPV</p>
                <p className="font-mono text-base font-bold text-sky-700 dark:text-sky-400">
                  {dxResult.ppvPct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">NPV</p>
                <p className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">
                  {dxResult.npvPct?.toFixed(2)}%
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                <p className="text-[11px] text-slate-500">LR+ / LR−</p>
                <p className="font-mono text-sm font-bold">
                  {dxResult.lrPositive != null ? dxResult.lrPositive.toFixed(2) : '∞'} /{' '}
                  {dxResult.lrNegative != null ? dxResult.lrNegative.toFixed(3) : 'N/A'}
                </p>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-xs text-rose-700">{dxResult.errors.join(' ')}</p>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              3. Bayesian Pre-Test to Post-Test Probability Updater
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <label className="text-xs">
                <span className="text-slate-600 dark:text-slate-400">Pre-Test Probability (%)</span>
                <input
                  type="number"
                  min={0.1}
                  max={99.9}
                  step={0.5}
                  value={preTestPct}
                  onChange={(e) => setPreTestPct(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
              <label className="text-xs">
                <span className="text-slate-600 dark:text-slate-400">Likelihood Ratio (LR)</span>
                <input
                  type="number"
                  min={0.01}
                  step={0.1}
                  value={lrValue}
                  onChange={(e) => setLrValue(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </label>
            </div>
            {bayesResult.valid ? (
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                  <p className="text-[11px] text-slate-500">Pre-Test Odds</p>
                  <p className="font-mono text-base font-bold">
                    {bayesResult.preTestOdds?.toFixed(3)}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                  <p className="text-[11px] text-slate-500">Post-Test Odds</p>
                  <p className="font-mono text-base font-bold">
                    {bayesResult.postTestOdds?.toFixed(3)}
                  </p>
                </div>
                <div className="rounded-lg bg-sky-50 p-2.5 dark:bg-sky-950/40">
                  <p className="text-[11px] text-sky-700 dark:text-sky-300">Post-Test Probability</p>
                  <p className="font-mono text-base font-bold text-sky-900 dark:text-sky-200">
                    {bayesResult.postTestProbabilityPct?.toFixed(2)}%
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-xs text-rose-700">{bayesResult.errors.join(' ')}</p>
            )}
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Statistical Integrity Guard: Hazard Ratio ≠ Direct NNT
              </h4>
              <input
                type="number"
                step={0.01}
                value={demoHr}
                onChange={(e) => setDemoHr(Number(e.target.value))}
                className="w-20 rounded border border-amber-300 bg-white px-2 py-1 font-mono text-xs dark:border-amber-800 dark:bg-slate-900"
              />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
              {hrGuard.explanation}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Constructed Educational Statistical Visualisations */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
            {CONSTRUCTED_STAT_VISUAL_DISCLAIMER}
          </p>
          <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
            4. Educational Visual Diagrams: Forest Plot, Non-Inferiority Margin & Kaplan-Meier Curves
          </h3>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Forest Plot */}
          <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.forestPlotExample.title}
            </p>
            <svg viewBox="0 0 320 155" className="mt-2 w-full">
              <line x1="180" y1="15" x2="180" y2="135" stroke="#64748b" strokeDasharray="3 3" />
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.forestPlotExample.rows.map((row, idx) => {
                const y = 30 + idx * 28;
                const xScale = (hr: number) => 60 + hr * 120;
                return (
                  <g key={row.label}>
                    <text x="4" y={y + 3} fontSize="8.5" fill="currentColor">
                      {row.label.slice(0, 15)}
                    </text>
                    <line
                      x1={xScale(row.ciLow)}
                      y1={y}
                      x2={xScale(row.ciHigh)}
                      y2={y}
                      stroke={row.isSummary ? '#0284c7' : '#334155'}
                      strokeWidth={row.isSummary ? '2.5' : '1.8'}
                    />
                    <rect
                      x={xScale(row.pointEstimate) - 3.5}
                      y={y - 3.5}
                      width="7"
                      height="7"
                      fill={row.isSummary ? '#0284c7' : '#0f172a'}
                    />
                    <text x="272" y={y + 3} fontSize="8.5" fill="currentColor">
                      {row.pointEstimate.toFixed(2)}
                    </text>
                  </g>
                );
              })}
              <text x="167" y="148" fontSize="8.5" fill="#64748b">
                HR 1.0
              </text>
            </svg>
            <p className="mt-1 text-[11px] text-slate-500">
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.forestPlotExample.subtitle}
            </p>
          </div>

          {/* Non-Inferiority Margin */}
          <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.nonInferiorityExample.title}
            </p>
            <svg viewBox="0 0 320 155" className="mt-2 w-full">
              <line x1="150" y1="15" x2="150" y2="132" stroke="#64748b" strokeDasharray="3 3" />
              <line x1="215" y1="15" x2="215" y2="132" stroke="#dc2626" strokeWidth="1.8" />
              <text x="136" y="146" fontSize="8.5" fill="#64748b">
                HR 1.0
              </text>
              <text x="196" y="146" fontSize="8.5" fill="#dc2626">
                Δ = 1.25
              </text>
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.nonInferiorityExample.scenarios.map((sc, idx) => {
                const y = 30 + idx * 28;
                const xScale = (v: number) => 20 + (v - 0.5) * 260;
                const met = sc.high < CONSTRUCTED_STAT_VISUAL_EXAMPLES.nonInferiorityExample.margin;
                const color = met ? '#059669' : '#dc2626';
                return (
                  <g key={sc.label}>
                    <text x="4" y={y - 6} fontSize="8" fill="currentColor">
                      {sc.label}
                    </text>
                    <line
                      x1={xScale(sc.low)}
                      y1={y + 4}
                      x2={xScale(sc.high)}
                      y2={y + 4}
                      stroke={color}
                      strokeWidth="2.2"
                    />
                    <circle cx={xScale(sc.hr)} cy={y + 4} r="3.2" fill={color} />
                  </g>
                );
              })}
            </svg>
            <p className="mt-1 text-[11px] text-slate-500">
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.nonInferiorityExample.subtitle}
            </p>
          </div>

          {/* Kaplan-Meier Schematic */}
          <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.kaplanMeierSchematic.title}
            </p>
            <svg viewBox="0 0 320 155" className="mt-2 w-full">
              <line x1="36" y1="125" x2="300" y2="125" stroke="#94a3b8" />
              <line x1="36" y1="15" x2="36" y2="125" stroke="#94a3b8" />
              <polyline
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.2"
                points={CONSTRUCTED_STAT_VISUAL_EXAMPLES.kaplanMeierSchematic.points
                  .map(
                    (p) =>
                      `${36 + (p.month / 36) * 255},${125 - (p.interventionSurvivalPct / 100) * 105}`
                  )
                  .join(' ')}
              />
              <polyline
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="4 2"
                points={CONSTRUCTED_STAT_VISUAL_EXAMPLES.kaplanMeierSchematic.points
                  .map(
                    (p) =>
                      `${36 + (p.month / 36) * 255},${125 - (p.controlSurvivalPct / 100) * 105}`
                  )
                  .join(' ')}
              />
              <text x="198" y="34" fontSize="8.5" fill="#0284c7">
                — Intervention
              </text>
              <text x="198" y="48" fontSize="8.5" fill="#64748b">
                -- Control
              </text>
              <text x="145" y="144" fontSize="8.5" fill="#64748b">
                Follow-Up (Months 0–36)
              </text>
            </svg>
            <p className="mt-1 text-[11px] text-slate-500">
              {CONSTRUCTED_STAT_VISUAL_EXAMPLES.kaplanMeierSchematic.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
