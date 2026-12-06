import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, HeartPulse, Plus, Trash2 } from 'lucide-react';
import { MCS_PHYSIOLOGY_MODULES } from '../../data/haemodynamicsCurriculum';
import {
  calculateCardiogenicShockMetrics,
  calculateExerciseHaemodynamics,
  calculateSystolicAreaIndex,
  type ExerciseHaemoPoint,
} from '../../utils/haemodynamicCalculations';

interface HaemodynamicPericardialShockLabProps {
  mode: 'pericardial' | 'shock' | 'exercise';
}

export const HaemodynamicPericardialShockLab: React.FC<HaemodynamicPericardialShockLabProps> = ({
  mode,
}) => {
  // === Constrictive SAI State ===
  const [rvInsp, setRvInsp] = useState(14.5);
  const [lvInsp, setLvInsp] = useState(31.0);
  const [rvExp, setRvExp] = useState(10.5);
  const [lvExp, setLvExp] = useState(36.0);
  const [dualConfirmed, setDualConfirmed] = useState(true);

  // === Cardiogenic Shock State ===
  const [map, setMap] = useState(60);
  const [pasp, setPasp] = useState(38);
  const [padp, setPadp] = useState(24);
  const [rap, setRap] = useState(17);
  const [pawp, setPawp] = useState(25);
  const [co, setCo] = useState(3.2);
  const [bsa, setBsa] = useState(1.9);
  const [svo2, setSvo2] = useState(52);

  // === Exercise Haemodynamics & HFpEF State ===
  const [position, setPosition] = useState<'supine' | 'upright'>('supine');
  const [points, setPoints] = useState<ExerciseHaemoPoint[]>([
    { stageLabel: 'Rest', coLMin: 4.8, mpapMmHg: 18, pawpMmHg: 12 },
    { stageLabel: '25 W', coLMin: 7.2, mpapMmHg: 29, pawpMmHg: 20 },
    { stageLabel: '50 W (Peak)', coLMin: 9.8, mpapMmHg: 41, pawpMmHg: 28 },
  ]);
  const [fluidPawp, setFluidPawp] = useState<string>('21');

  const saiEval = useMemo(() => {
    try {
      const result = calculateSystolicAreaIndex({
        rvSystolicAreaInspiration: rvInsp,
        lvSystolicAreaInspiration: lvInsp,
        rvSystolicAreaExpiration: rvExp,
        lvSystolicAreaExpiration: lvExp,
        simultaneousDualTransducerConfirmed: dualConfirmed,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid SAI inputs.', result: null };
    }
  }, [rvInsp, lvInsp, rvExp, lvExp, dualConfirmed]);

  const shockEval = useMemo(() => {
    try {
      const result = calculateCardiogenicShockMetrics({
        mapMmHg: map,
        paspMmHg: pasp,
        padpMmHg: padp,
        rapMmHg: rap,
        pawpMmHg: pawp,
        cardiacOutputLMin: co,
        bsaM2: bsa,
        svo2Pct: svo2,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid shock inputs.', result: null };
    }
  }, [map, pasp, padp, rap, pawp, co, bsa, svo2]);

  const exEval = useMemo(() => {
    try {
      const parsedFluid = fluidPawp.trim() === '' ? null : Number(fluidPawp);
      const result = calculateExerciseHaemodynamics({
        position,
        points,
        fluidChallengePawpMmHg: parsedFluid,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid exercise stages.', result: null };
    }
  }, [position, points, fluidPawp]);

  if (mode === 'pericardial') {
    return (
      <div className="space-y-6">
        {/* Systolic Area Index Calculator */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Talreja et al., JACC 2008 · Cut-Off &gt; 1.1
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Constrictive Pericarditis — Systolic Area Index (SAI) Calculator
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Quantifies enhanced respiratory ventricular interdependence from simultaneous high-fidelity RV and LV pressure-time areas during inspiration vs expiration.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5 text-xs">
            <label className="block"><span className="text-slate-500">RV Area (Insp)</span><input type="number" step="0.5" value={rvInsp} onChange={(e) => setRvInsp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">LV Area (Insp)</span><input type="number" step="0.5" value={lvInsp} onChange={(e) => setLvInsp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">RV Area (Exp)</span><input type="number" step="0.5" value={rvExp} onChange={(e) => setRvExp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">LV Area (Exp)</span><input type="number" step="0.5" value={lvExp} onChange={(e) => setLvExp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 cursor-pointer dark:border-slate-800 dark:bg-slate-900">
              <input type="checkbox" checked={dualConfirmed} onChange={(e) => setDualConfirmed(e.target.checked)} className="h-4 w-4 accent-[#0B1F3A]" />
              <span className="font-semibold">Simultaneous RV+LV verified</span>
            </label>
          </div>

          {saiEval.error ? (
            <p className="mt-3 text-xs font-medium text-[#9F1239]">{saiEval.error}</p>
          ) : saiEval.result && (
            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Inspiration RV/LV Ratio</div>
                  <div className="mt-1 font-mono text-sm font-bold">{saiEval.result.inspirationRvLvRatio.toFixed(3)}</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="text-[10px] uppercase text-slate-500">Expiration RV/LV Ratio</div>
                  <div className="mt-1 font-mono text-sm font-bold">{saiEval.result.expirationRvLvRatio.toFixed(3)}</div>
                </div>
                <div className={`rounded-lg border p-3 ${saiEval.result.suggestsConstriction ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'}`}>
                  <div className="text-[10px] uppercase text-slate-500">Systolic Area Index (SAI)</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
                    {saiEval.result.systolicAreaIndex.toFixed(2)} {saiEval.result.suggestsConstriction ? '(>1.1)' : '(≤1.1)'}
                  </div>
                </div>
              </div>
              <div className="font-medium text-slate-800 dark:text-slate-200">{saiEval.result.interpretation}</div>
              <ul className="space-y-1 text-[11px] text-amber-800 dark:text-amber-300">
                {saiEval.result.caveats.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Constriction vs Restriction vs Tamponade Comparison Matrix */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] overflow-x-auto">
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            Constrictive Pericarditis vs Restrictive Cardiomyopathy vs Cardiac Tamponade
          </h3>
          <table className="mt-3 w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Feature</th>
                <th className="py-2 pr-3">Constrictive Pericarditis</th>
                <th className="py-2 pr-3">Restrictive Cardiomyopathy</th>
                <th className="py-2">Cardiac Tamponade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <td className="py-2 pr-3 font-semibold">RA Waveform</td>
                <td className="py-2 pr-3">Steep x &amp; steep y descents (&ldquo;M/W&rdquo;); Kussmaul sign</td>
                <td className="py-2 pr-3">Prominent a/v &amp; y descent; usually normal respiratory fall</td>
                <td className="py-2 font-semibold text-[#9F1239] dark:text-rose-400">Preserved x descent, ATTENUATED / ABSENT y descent</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Ventricular Diastole</td>
                <td className="py-2 pr-3">Dip-and-plateau; LVEDP ≈ RVEDP (within 5 mmHg)</td>
                <td className="py-2 pr-3">Dip-and-plateau; LVEDP &gt; RVEDP by &gt;5 mmHg</td>
                <td className="py-2">Diastolic equalisation across chambers (no sharp dip)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">RVSP / PASP</td>
                <td className="py-2 pr-3">Typically &lt;50 mmHg; RVEDP &gt;1/3 RVSP</td>
                <td className="py-2 pr-3">Often &gt;50 mmHg; RVEDP &lt;1/3 RVSP</td>
                <td className="py-2">Normal / mildly elevated</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Respiratory RV–LV Interaction</td>
                <td className="py-2 pr-3 font-semibold text-emerald-700 dark:text-emerald-400">DISCORDANT (Insp: RV↑, LV↓; SAI &gt;1.1)</td>
                <td className="py-2 pr-3">CONCORDANT (Insp: RV↓, LV↓; SAI ≤1.1)</td>
                <td className="py-2">Pulsus paradoxus (&gt;10 mmHg inspiratory SBP drop)</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Effusive-Constrictive</td>
                <td className="py-2 pr-3" colSpan={3}>
                  Defined haemodynamically when pericardiocentesis normalises intrapericardial pressure (&lt;0–2 mmHg), yet mean RAP fails to fall by ≥50% or remains &gt;10 mmHg with persistent constrictive dip-and-plateau/y-descent physiology (Sagristà-Sauleda et al., NEJM 2004).
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    );
  }

  if (mode === 'shock') {
    return (
      <div className="space-y-6">
        {/* Cardiogenic Shock Haemodynamic Calculator */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center gap-2">
            <HeartPulse className="h-4 w-4 text-[#9F1239]" />
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Cardiogenic Shock Haemodynamic Phenotyping Engine (CPO, CPI, PAPi, RAP/PAWP, Forrester)
            </h3>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8 text-xs">
            <label className="block"><span className="text-slate-500">MAP</span><input type="number" value={map} onChange={(e) => setMap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PASP</span><input type="number" value={pasp} onChange={(e) => setPasp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PADP</span><input type="number" value={padp} onChange={(e) => setPadp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">RAP</span><input type="number" value={rap} onChange={(e) => setRap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">PAWP</span><input type="number" value={pawp} onChange={(e) => setPawp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">CO (L/min)</span><input type="number" step="0.1" value={co} onChange={(e) => setCo(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">BSA (m²)</span><input type="number" step="0.05" value={bsa} onChange={(e) => setBsa(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            <label className="block"><span className="text-slate-500">SvO2 (%)</span><input type="number" value={svo2} onChange={(e) => setSvo2(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
          </div>

          {shockEval.error ? (
            <p className="mt-3 text-xs text-[#9F1239]">{shockEval.error}</p>
          ) : shockEval.result && (
            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { k: 'CPO (MAP×CO/451)', v: `${shockEval.result.cpoWatts.toFixed(2)} W`, alert: shockEval.result.cpoWatts < 0.6 },
                  { k: 'CPI', v: `${shockEval.result.cpiWattsPerM2.toFixed(2)} W/m²`, alert: shockEval.result.cpiWattsPerM2 < 0.32 },
                  { k: 'Cardiac Index', v: `${shockEval.result.cardiacIndexLMinM2.toFixed(2)} L/min/m²`, alert: shockEval.result.cardiacIndexLMinM2 < 2.2 },
                  { k: 'PAPi ((PASP−PADP)/RAP)', v: shockEval.result.papi.toFixed(2), alert: shockEval.result.papi < 0.9 },
                  { k: 'RAP / PAWP', v: shockEval.result.rapPawpRatio.toFixed(2), alert: shockEval.result.rapPawpRatio > 0.63 },
                  { k: 'Forrester Profile', v: shockEval.result.forresterProfile, alert: shockEval.result.forresterProfile === 'Cold & Wet' },
                ].map((m) => (
                  <div
                    key={m.k}
                    className={`rounded-lg border p-3 ${
                      m.alert
                        ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <div className="text-[10px] font-semibold uppercase text-slate-500">{m.k}</div>
                    <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">{m.v}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                <div className="font-semibold text-[#0B1F3A] dark:text-white">
                  {shockEval.result.predominantPhenotypeEducational}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-500">
                  SVR: {shockEval.result.svrWu.toFixed(1)} WU ({Math.round(shockEval.result.svrDynSecCm5)} dyn·s·cm⁻⁵)
                </div>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-[11px] text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200 space-y-1">
                {shockEval.result.caveats.map((c) => (
                  <div key={c} className="flex items-start gap-1.5">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* MCS Physiology Cards */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {MCS_PHYSIOLOGY_MODULES.map((dev) => (
            <article
              key={dev.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] space-y-2.5 text-xs"
            >
              <h4 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                {dev.deviceName}
              </h4>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Mechanism:</strong> {dev.mechanism}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>LV Unloading:</strong> {dev.lvUnloadingEffect}
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                <strong>Pulsatility &amp; Afterload:</strong> {dev.afterloadAndPulsatility}
              </p>
              <div className="rounded-lg border border-rose-200 bg-rose-50/60 p-3 dark:border-rose-900/60 dark:bg-rose-950/30">
                <div className="font-semibold text-[#9F1239] dark:text-rose-400">
                  Haemodynamic Monitoring Pitfalls
                </div>
                <ul className="mt-1 space-y-1 text-[11px] text-slate-700 dark:text-slate-300">
                  {dev.haemodynamicMonitoringPitfalls.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
      </div>
    );
  }

  // EXERCISE HAEMODYNAMICS & HFpEF MODE
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              2022 ESC/ERS PH · Borlaug / Ho / ERS Exercise Statement
            </div>
            <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Exercise Haemodynamics, Multipoint Pressure-Flow Slopes &amp; Occult HFpEF Laboratory
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value as 'supine' | 'upright')}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="supine">Supine Cycle Ergometer (Peak PAWP ≥25)</option>
              <option value="upright">Upright Cycle Ergometer (Peak PAWP ≥20)</option>
            </select>
            <button
              type="button"
              onClick={() =>
                setPoints((prev) => [
                  ...prev,
                  { stageLabel: `Stage ${prev.length}`, coLMin: 11.5, mpapMmHg: 46, pawpMmHg: 31 },
                ])
              }
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-[#0B1F3A] px-3 py-1.5 font-semibold text-white dark:bg-rose-700 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Stage</span>
            </button>
          </div>
        </div>

        {/* Editable Exercise Stages */}
        <div className="mt-4 space-y-2">
          {points.map((pt, idx) => (
            <div
              key={idx}
              className="grid grid-cols-2 gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs sm:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <input
                type="text"
                value={pt.stageLabel}
                onChange={(e) =>
                  setPoints((prev) =>
                    prev.map((p, i) => (i === idx ? { ...p, stageLabel: e.target.value } : p))
                  )
                }
                className="rounded border border-slate-300 bg-white px-2 py-1.5 font-medium dark:border-slate-700 dark:bg-slate-900"
              />
              <label className="flex items-center gap-1.5">
                <span className="text-slate-500">CO</span>
                <input
                  type="number"
                  step="0.1"
                  value={pt.coLMin}
                  onChange={(e) =>
                    setPoints((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, coLMin: Number(e.target.value) } : p))
                    )
                  }
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <span className="text-slate-500">mPAP</span>
                <input
                  type="number"
                  step="0.5"
                  value={pt.mpapMmHg}
                  onChange={(e) =>
                    setPoints((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, mpapMmHg: Number(e.target.value) } : p))
                    )
                  }
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
              <label className="flex items-center gap-1.5">
                <span className="text-slate-500">PAWP</span>
                <input
                  type="number"
                  step="0.5"
                  value={pt.pawpMmHg}
                  onChange={(e) =>
                    setPoints((prev) =>
                      prev.map((p, i) => (i === idx ? { ...p, pawpMmHg: Number(e.target.value) } : p))
                    )
                  }
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  disabled={points.length <= 2}
                  onClick={() => setPoints((prev) => prev.filter((_, i) => i !== idx))}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded border border-slate-300 px-2.5 text-slate-600 hover:bg-rose-50 hover:text-[#9F1239] disabled:opacity-40 dark:border-slate-700 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Optional Fluid Challenge PAWP */}
        <div className="mt-3 max-w-sm text-xs">
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">
              Optional Rapid Saline Fluid Challenge (500 mL / 5–10 min) Post-Bolus PAWP (mmHg, abnormal &gt;18):
            </span>
            <input
              type="text"
              value={fluidPawp}
              onChange={(e) => setFluidPawp(e.target.value)}
              placeholder="Leave blank if not performed"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900"
            />
          </label>
        </div>

        {exEval.error ? (
          <p className="mt-3 text-xs text-[#9F1239]">{exEval.error}</p>
        ) : exEval.result && (
          <div className="mt-4 space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className={`rounded-lg border p-3 ${exEval.result.exercisePhAbnormal ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'}`}>
                <div className="text-[10px] uppercase text-slate-500">mPAP / CO Slope (&gt;3.0)</div>
                <div className="mt-1 font-mono text-base font-bold text-[#0B1F3A] dark:text-white">
                  {exEval.result.mpapCoSlope.toFixed(2)} mmHg/L/min
                </div>
              </div>
              <div className={`rounded-lg border p-3 ${exEval.result.exerciseLeftHeartAbnormal ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'}`}>
                <div className="text-[10px] uppercase text-slate-500">PAWP / CO Slope (&gt;2.0)</div>
                <div className="mt-1 font-mono text-base font-bold text-[#0B1F3A] dark:text-white">
                  {exEval.result.pawpCoSlope.toFixed(2)} mmHg/L/min
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="text-[10px] uppercase text-slate-500">
                  Peak PAWP ({position} ≥{exEval.result.peakPawpThresholdMmHg})
                </div>
                <div className="mt-1 font-mono text-base font-bold text-[#0B1F3A] dark:text-white">
                  {exEval.result.peakExercisePawpMmHg.toFixed(1)} mmHg
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/50">
                <div className="text-[10px] uppercase text-slate-500">Fluid Challenge (&gt;18)</div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {exEval.result.fluidChallengeAbnormal === null
                    ? 'Not performed'
                    : exEval.result.fluidChallengeAbnormal
                      ? 'ABNORMAL (>18 mmHg)'
                      : 'Normal (≤18 mmHg)'}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1F3A] dark:text-rose-400" />
              <div>
                <div className="font-semibold text-[#0B1F3A] dark:text-white">{exEval.result.summary}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-500">
                  Calculation mode: {exEval.result.method}
                </div>
              </div>
            </div>

            <ul className="space-y-1 text-[11px] text-amber-800 dark:text-amber-300">
              {exEval.result.caveats.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
};
