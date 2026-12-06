import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import {
  calculateGorlinAorticValveArea,
  calculateGorlinMitralValveArea,
  calculateShuntOximetry,
} from '../../utils/haemodynamicCalculations';

interface HaemodynamicShuntValveLabProps {
  mode: 'shunt' | 'valve';
}

export const HaemodynamicShuntValveLab: React.FC<HaemodynamicShuntValveLabProps> = ({ mode }) => {
  // === Shunt Oximetry State ===
  const [vo2, setVo2] = useState(240);
  const [hb, setHb] = useState(14.0);
  const [svc, setSvc] = useState(68);
  const [ivc, setIvc] = useState(72);
  const [ra, setRa] = useState(81);
  const [rv, setRv] = useState(82);
  const [pa, setPa] = useState(82);
  const [sao2, setSao2] = useState(98);
  const [pvo2Sat, setPvo2Sat] = useState(98);
  const [pao2, setPao2] = useState(95);
  const [pvo2, setPvo2] = useState(95);
  const [pmvo2, setPmvo2] = useState(38);
  const [ppao2, setPpao2] = useState(46);
  const [highFiO2, setHighFiO2] = useState(false);

  // === Gorlin Aortic Valve State ===
  const [asCo, setAsCo] = useState(4.8);
  const [asHr, setAsHr] = useState(72);
  const [asSep, setAsSep] = useState(0.32);
  const [asGrad, setAsGrad] = useState(49);
  const [asGradType, setAsGradType] = useState<'mean_systolic_gradient' | 'peak_to_peak_gradient'>(
    'mean_systolic_gradient'
  );

  // === Gorlin Mitral Valve State ===
  const [msCo, setMsCo] = useState(4.2);
  const [msHr, setMsHr] = useState(80);
  const [msDfp, setMsDfp] = useState(0.42);
  const [msGrad, setMsGrad] = useState(14);
  const [msPawpSurrogate, setMsPawpSurrogate] = useState(true);

  const shuntEval = useMemo(() => {
    try {
      const result = calculateShuntOximetry({
        vo2MlPerMin: vo2,
        haemoglobinGDl: hb,
        svcSatPct: svc,
        ivcSatPct: ivc,
        raSatPct: ra,
        rvSatPct: rv,
        paSatPct: pa,
        saO2Pct: sao2,
        pvO2SatPct: pvo2Sat,
        pao2MmHg: pao2,
        pvo2MmHg: pvo2,
        pmvo2MmHg: pmvo2,
        ppao2MmHg: ppao2,
        highInspiredOxygenFiO2: highFiO2,
        includeSaturationApproximation: true,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid oximetry inputs.', result: null };
    }
  }, [vo2, hb, svc, ivc, ra, rv, pa, sao2, pvo2Sat, pao2, pvo2, pmvo2, ppao2, highFiO2]);

  const aorticEval = useMemo(() => {
    try {
      const result = calculateGorlinAorticValveArea({
        cardiacOutputLMin: asCo,
        heartRateBpm: asHr,
        systolicEjectionPeriodSecPerBeat: asSep,
        meanSystolicGradientMmHg: asGrad,
        gradientType: asGradType,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid aortic Gorlin inputs.', result: null };
    }
  }, [asCo, asHr, asSep, asGrad, asGradType]);

  const mitralEval = useMemo(() => {
    try {
      const result = calculateGorlinMitralValveArea({
        cardiacOutputLMin: msCo,
        heartRateBpm: msHr,
        diastolicFillingPeriodSecPerBeat: msDfp,
        meanTransmitralGradientMmHg: msGrad,
        usedPawpSurrogate: msPawpSurrogate,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid mitral Gorlin inputs.', result: null };
    }
  }, [msCo, msHr, msDfp, msGrad, msPawpSurrogate]);

  if (mode === 'shunt') {
    return (
      <div className="space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Intracardiac Shunt &amp; Oximetry Step-Up Laboratory (Flamm Mixed Venous + Full O2 Content Qp:Qs)
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Computes Flamm mixed venous saturation <span className="font-mono">(3×SVC + IVC)/4</span>, chamber step-ups (SVC→RA ≥7%, RA→RV ≥5%, RV→PA ≥5%), and full oxygen-content Qp:Qs. Automatically blocks saturation-only shortcuts under high FiO2 (&gt;30%).
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6 text-xs">
            <label className="block"><span className="text-slate-500">SVC Sat (%)</span><input type="number" value={svc} onChange={(e) => setSvc(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">IVC Sat (%)</span><input type="number" value={ivc} onChange={(e) => setIvc(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">RA Sat (%)</span><input type="number" value={ra} onChange={(e) => setRa(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">RV Sat (%)</span><input type="number" value={rv} onChange={(e) => setRv(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PA Sat (%)</span><input type="number" value={pa} onChange={(e) => setPa(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">SaO2 (%)</span><input type="number" value={sao2} onChange={(e) => setSao2(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PV Sat (%)</span><input type="number" value={pvo2Sat} onChange={(e) => setPvo2Sat(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PaO2 (mmHg)</span><input type="number" value={pao2} onChange={(e) => setPao2(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PV PO2 (mmHg)</span><input type="number" value={pvo2} onChange={(e) => setPvo2(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PA PO2 (mmHg)</span><input type="number" value={ppao2} onChange={(e) => setPpao2(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">Hb (g/dL)</span><input type="number" step="0.1" value={hb} onChange={(e) => setHb(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">VO2 (mL/min)</span><input type="number" value={vo2} onChange={(e) => setVo2(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-[#0B1F3A] dark:text-slate-200">
              <input
                type="checkbox"
                checked={highFiO2}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setHighFiO2(checked);
                  if (checked) {
                    setPao2(480);
                    setPvo2(480);
                    setPmvo2(42);
                  } else {
                    setPao2(95);
                    setPvo2(95);
                    setPmvo2(38);
                  }
                }}
                className="h-4 w-4 accent-[#9F1239]"
              />
              <span>High Inspired Oxygen (FiO2 &gt;30% / 100% O2 Challenge)</span>
            </label>
          </div>

          {shuntEval.error ? (
            <p className="mt-3 text-xs text-[#9F1239]">{shuntEval.error}</p>
          ) : shuntEval.result && (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Flamm MvO2</div>
                  <div className="mt-1 font-mono text-sm font-bold">{shuntEval.result.mixedVenousFlammSatPct.toFixed(1)}%</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Pulmonary Flow (Qp)</div>
                  <div className="mt-1 font-mono text-sm font-bold">{shuntEval.result.qpLMin.toFixed(2)} L/min</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Systemic Flow (Qs)</div>
                  <div className="mt-1 font-mono text-sm font-bold">{shuntEval.result.qsLMin.toFixed(2)} L/min</div>
                </div>
                <div className="rounded-lg border border-[#0B1F3A] bg-[#0B1F3A]/5 p-3 dark:border-rose-700 dark:bg-rose-950/30">
                  <div className="text-[10px] font-semibold uppercase text-[#9F1239] dark:text-rose-400">
                    Full O2-Content Qp:Qs
                  </div>
                  <div className="mt-1 font-mono text-base font-bold text-[#0B1F3A] dark:text-white">
                    {shuntEval.result.qpQsContentRatio.toFixed(2)} : 1
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Sat-Only Shortcut</div>
                  <div className="mt-1 font-mono text-sm font-bold">
                    {shuntEval.result.saturationApproximationPermitted && shuntEval.result.qpQsSaturationApproximation != null ? (
                      `${shuntEval.result.qpQsSaturationApproximation.toFixed(2)} : 1`
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#9F1239] dark:text-rose-400">
                        <Lock className="h-3.5 w-3.5" /> LOCKED
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Step-up Table */}
              <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 text-xs">
                {shuntEval.result.stepUps.map((st) => (
                  <div
                    key={st.transition}
                    className={`rounded-lg border p-3 ${
                      st.significant
                        ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <div className="font-semibold text-[#0B1F3A] dark:text-white">{st.transition}</div>
                    <div className="mt-1 font-mono text-xs">
                      Δ = {st.deltaPct >= 0 ? `+${st.deltaPct.toFixed(1)}%` : `${st.deltaPct.toFixed(1)}%`} (Threshold ≥{st.thresholdPct}%)
                    </div>
                    <div className={`mt-0.5 text-[11px] font-semibold ${st.significant ? 'text-[#9F1239] dark:text-rose-400' : 'text-slate-500'}`}>
                      {st.significant ? 'SIGNIFICANT STEP-UP' : 'Below threshold'}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50">
                <div className="font-semibold text-[#0B1F3A] dark:text-white">{shuntEval.result.shuntSummary}</div>
                <ul className="mt-1.5 space-y-1 text-[11px] text-amber-800 dark:text-amber-300">
                  {shuntEval.result.warnings.map((w) => (
                    <li key={w}>• {w}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  // VALVULAR HAEMODYNAMICS MODE (GORLIN AVA / HAKKI / GORLIN MVA / HOCM)
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Gorlin Aortic Valve Area */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Aortic Stenosis · Constant = 44.3
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Gorlin Aortic Valve Area &amp; Hakki Approximation
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <label className="block"><span className="text-slate-500">Cardiac Output (L/min)</span><input type="number" step="0.1" value={asCo} onChange={(e) => setAsCo(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">Heart Rate (bpm)</span><input type="number" value={asHr} onChange={(e) => setAsHr(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">SEP (sec/beat)</span><input type="number" step="0.01" value={asSep} onChange={(e) => setAsSep(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">Gradient (mmHg)</span><input type="number" value={asGrad} onChange={(e) => setAsGrad(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block col-span-2">
              <span className="text-slate-500">Gradient Type (Safety Guardrail)</span>
              <select
                value={asGradType}
                onChange={(e) => setAsGradType(e.target.value as 'mean_systolic_gradient' | 'peak_to_peak_gradient')}
                className="mt-0.5 w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="mean_systolic_gradient">Integrated Mean Systolic Gradient (Valid)</option>
                <option value="peak_to_peak_gradient">Peak-to-Peak Gradient (Invalid — Test Rejection)</option>
              </select>
            </label>
          </div>

          {aorticEval.error ? (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{aorticEval.error}</span>
            </div>
          ) : aorticEval.result && (
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-[#0B1F3A] bg-[#0B1F3A]/5 p-3 dark:border-rose-700 dark:bg-rose-950/30">
                  <div className="text-[10px] uppercase text-slate-500">Gorlin AVA</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
                    {aorticEval.result.gorlinValveAreaCm2.toFixed(2)} cm²
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Hakki Estimate</div>
                  <div className="mt-1 font-mono text-lg font-bold text-slate-700 dark:text-slate-200">
                    {aorticEval.result.hakkiEstimateCm2?.toFixed(2)} cm²
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 font-semibold text-[#0B1F3A] dark:text-white">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                <span>{aorticEval.result.severityEducationalBand}</span>
              </div>
              <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                {aorticEval.result.caveats.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Gorlin Mitral Valve Area */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Mitral Stenosis · Constant = 37.7 (44.3 × 0.85)
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Gorlin Mitral Valve Area Calculator
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
            <label className="block"><span className="text-slate-500">Cardiac Output (L/min)</span><input type="number" step="0.1" value={msCo} onChange={(e) => setMsCo(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">Heart Rate (bpm)</span><input type="number" value={msHr} onChange={(e) => setMsHr(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">DFP (sec/beat)</span><input type="number" step="0.01" value={msDfp} onChange={(e) => setMsDfp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">Mean Transmitral ΔP</span><input type="number" step="0.5" value={msGrad} onChange={(e) => setMsGrad(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="col-span-2 flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={msPawpSurrogate} onChange={(e) => setMsPawpSurrogate(e.target.checked)} className="h-4 w-4 accent-[#9F1239]" />
              <span>Used PAWP as surrogate for direct LA pressure</span>
            </label>
          </div>

          {mitralEval.error ? (
            <p className="mt-3 text-xs text-[#9F1239]">{mitralEval.error}</p>
          ) : mitralEval.result && (
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="rounded-lg border border-[#0B1F3A] bg-[#0B1F3A]/5 p-3 dark:border-rose-700 dark:bg-rose-950/30">
                <div className="text-[10px] uppercase text-slate-500">Gorlin MVA (K = 37.7)</div>
                <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
                  {mitralEval.result.gorlinValveAreaCm2.toFixed(2)} cm²
                </div>
              </div>
              <div className="font-semibold text-[#0B1F3A] dark:text-white">
                {mitralEval.result.severityEducationalBand}
              </div>
              <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                {mitralEval.result.caveats.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      {/* Fixed AS vs Dynamic HOCM Comparison */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
          Fixed Valvular Aortic Stenosis vs Dynamic Subaortic Obstruction (HOCM)
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Haemodynamic Feature</th>
                <th className="py-2 pr-3">Fixed Valvular Aortic Stenosis</th>
                <th className="py-2">Dynamic LVOT Obstruction (HOCM)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <td className="py-2 pr-3 font-semibold">Aortic Waveform Contour</td>
                <td className="py-2 pr-3">Pulsus parvus et tardus (slow delayed upstroke, anacrotic notch)</td>
                <td className="py-2">Spike-and-dome (rapid early ejection spike before SAM, mid-systolic dip)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Post-PVC Beat (BBM Sign)</td>
                <td className="py-2 pr-3">LV–Ao gradient rises AND aortic pulse pressure INCREASES</td>
                <td className="py-2 font-semibold text-[#9F1239] dark:text-rose-400">
                  LV–Ao gradient surges AND aortic pulse pressure PARADOXICALLY FALLS
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Pullback Transition Site</td>
                <td className="py-2 pr-3">Gradient disappears precisely across the aortic valve plane</td>
                <td className="py-2">Gradient disappears WITHIN LV cavity (apex → subaortic outflow tract)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Valsalva / Nitroglycerin</td>
                <td className="py-2 pr-3">Gradient decreases (lower preload/stroke volume)</td>
                <td className="py-2">Gradient INCREASES dramatically (smaller LV cavity worsens SAM)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
