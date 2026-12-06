import React, { useMemo, useState } from 'react';
import { AlertTriangle, Calculator, CheckCircle2, Lock, ShieldAlert } from 'lucide-react';
import {
  calculateFickCardiacOutput,
  calculateMostellerBsa,
  calculateVascularResistances,
  interpretThermodilutionCo,
  type FickVo2Method,
} from '../../utils/haemodynamicCalculations';
import {
  assessAcuteVasoreactivity,
  classifyPulmonaryHaemodynamics,
  type VasoreactivityAgent,
  type VasoreactivityPatientGroup,
} from '../../utils/pulmonaryHaemodynamicClassification';

interface HaemodynamicCardiacOutputPhLabProps {
  mode: 'co_resistance' | 'ph_classification';
}

export const HaemodynamicCardiacOutputPhLab: React.FC<HaemodynamicCardiacOutputPhLabProps> = ({
  mode,
}) => {
  // === Cardiac Output & Resistance State ===
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(80);
  const [vo2Method, setVo2Method] = useState<FickVo2Method>('direct_measured');
  const [vo2MlMin, setVo2MlMin] = useState(250);
  const [vo2Note, setVo2Note] = useState('Indirect calorimetry (metabolic cart direct VO2)');
  const [hb, setHb] = useState(14.0);
  const [sao2, setSao2] = useState(98);
  const [pao2, setPao2] = useState(95);
  const [svo2, setSvo2] = useState(70);
  const [pvo2, setPvo2] = useState(38);
  const [hr, setHr] = useState(75);

  // Thermodilution boluses
  const [tdInput, setTdInput] = useState('4.4, 4.6, 4.5');
  const [tdSevereTr, setTdSevereTr] = useState(false);
  const [tdShunt, setTdShunt] = useState(false);

  // Vascular resistance pressures
  const [pasp, setPasp] = useState(58);
  const [padp, setPadp] = useState(24);
  const [mpap, setMpap] = useState(36);
  const [pawp, setPawp] = useState(11);
  const [map, setMap] = useState(86);
  const [rap, setRap] = useState(8);

  // === PH Classification & Vasoreactivity State ===
  const [phMpap, setPhMpap] = useState(38);
  const [phPawp, setPhPawp] = useState(11);
  const [phPvr, setPhPvr] = useState(6.2);
  const [phWedgeConfirmed, setPhWedgeConfirmed] = useState(false);

  // Vasoreactivity state
  const [vrGroup, setVrGroup] = useState<VasoreactivityPatientGroup>('Idiopathic PAH (IPAH)');
  const [vrAgent, setVrAgent] = useState<VasoreactivityAgent>('Inhaled nitric oxide (10–20 ppm)');
  const [vrBaseMpap, setVrBaseMpap] = useState(52);
  const [vrPostMpap, setVrPostMpap] = useState(36);
  const [vrBaseCo, setVrBaseCo] = useState(4.1);
  const [vrPostCo, setVrPostCo] = useState(4.5);
  const [vrBasePawp, setVrBasePawp] = useState(10);

  const bsa = useMemo(() => {
    try {
      return calculateMostellerBsa(heightCm, weightKg);
    } catch {
      return null;
    }
  }, [heightCm, weightKg]);

  const fickEval = useMemo(() => {
    if (!bsa) return { error: 'Enter valid height (40–250 cm) and weight (5–350 kg).', result: null };
    try {
      const result = calculateFickCardiacOutput({
        vo2Method,
        vo2MlPerMin: vo2MlMin,
        vo2AssumptionNote: vo2Note,
        haemoglobinGDl: hb,
        sao2Pct: sao2,
        pao2MmHg: pao2,
        svo2Pct: svo2,
        pvo2MmHg: pvo2,
        heartRateBpm: hr,
        bsaM2: bsa,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid Fick inputs.', result: null };
    }
  }, [bsa, vo2Method, vo2MlMin, vo2Note, hb, sao2, pao2, svo2, pvo2, hr]);

  const tdEval = useMemo(() => {
    if (!bsa) return { error: 'Valid BSA required.', result: null };
    try {
      const vals = tdInput
        .split(',')
        .map((s) => Number(s.trim()))
        .filter((v) => Number.isFinite(v));
      const result = interpretThermodilutionCo({
        measurementsLMin: vals,
        heartRateBpm: hr,
        bsaM2: bsa,
        significantTricuspidRegurgitation: tdSevereTr,
        intracardiacShuntSuspected: tdShunt,
        lowOutputStateSuspected: false,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid bolus list.', result: null };
    }
  }, [bsa, tdInput, hr, tdSevereTr, tdShunt]);

  const resEval = useMemo(() => {
    const flow = fickEval.result?.cardiacOutputLMin ?? 4.5;
    if (!bsa) return { error: 'Valid BSA required.', result: null };
    try {
      const result = calculateVascularResistances({
        paspMmHg: pasp,
        padpMmHg: padp,
        mpapMmHg: mpap,
        pawpMmHg: pawp,
        mapMmHg: map,
        rapMmHg: rap,
        pulmonaryBloodFlowLMin: flow,
        systemicBloodFlowLMin: flow,
        heartRateBpm: hr,
        bsaM2: bsa,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid pressure inputs.', result: null };
    }
  }, [fickEval.result, bsa, pasp, padp, mpap, pawp, map, rap, hr]);

  const phEval = useMemo(() => {
    try {
      const result = classifyPulmonaryHaemodynamics({
        mpapMmHg: phMpap,
        pawpMmHg: phPawp,
        pvrWu: phPvr,
        wedgeValidityConfirmed: phWedgeConfirmed,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid PH inputs.', result: null };
    }
  }, [phMpap, phPawp, phPvr, phWedgeConfirmed]);

  const vrEval = useMemo(() => {
    try {
      const result = assessAcuteVasoreactivity({
        patientGroup: vrGroup,
        agent: vrAgent,
        baselineMpapMmHg: vrBaseMpap,
        postMpapMmHg: vrPostMpap,
        baselineCoLMin: vrBaseCo,
        postCoLMin: vrPostCo,
        baselinePawpMmHg: vrBasePawp,
      });
      return { error: null, result };
    } catch (err) {
      return { error: err instanceof Error ? err.message : 'Invalid vasoreactivity inputs.', result: null };
    }
  }, [vrGroup, vrAgent, vrBaseMpap, vrPostMpap, vrBaseCo, vrPostCo, vrBasePawp]);

  if (mode === 'co_resistance') {
    return (
      <div className="space-y-6">
        {/* Fick Cardiac Output Engine */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-[#9F1239]" />
              <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                Deterministic Direct vs Estimated Fick Cardiac Output &amp; Oxygen Transport Engine
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500">
              Mosteller BSA: {bsa ? `${bsa.toFixed(2)} m²` : '—'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 text-xs">
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">Height (cm)</span>
              <input type="number" value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">Weight (kg)</span>
              <input type="number" value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">Heart Rate (bpm)</span>
              <input type="number" value={hr} onChange={(e) => setHr(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">VO2 Method</span>
              <select
                value={vo2Method}
                onChange={(e) => {
                  const m = e.target.value as FickVo2Method;
                  setVo2Method(m);
                  setVo2Note(
                    m === 'direct_measured'
                      ? 'Indirect calorimetry (metabolic cart direct VO2)'
                      : 'Assumed 125 mL/min/m² (Estimated Fick — NOT Direct Fick)'
                  );
                }}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="direct_measured">Direct Fick (Measured VO2)</option>
                <option value="estimated_125_ml_min_m2">Estimated Fick (125 × BSA)</option>
              </select>
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">VO2 (mL/min)</span>
              <input
                type="number"
                disabled={vo2Method === 'estimated_125_ml_min_m2'}
                value={vo2Method === 'estimated_125_ml_min_m2' && bsa ? Math.round(125 * bsa) : vo2MlMin}
                onChange={(e) => setVo2MlMin(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">Hb (g/dL)</span>
              <input type="number" step="0.1" value={hb} onChange={(e) => setHb(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">SaO2 (%)</span>
              <input type="number" step="0.5" value={sao2} onChange={(e) => setSao2(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">PaO2 (mmHg)</span>
              <input type="number" value={pao2} onChange={(e) => setPao2(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">SvO2 / PA Sat (%)</span>
              <input type="number" step="0.5" value={svo2} onChange={(e) => setSvo2(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400">PvO2 (mmHg)</span>
              <input type="number" value={pvo2} onChange={(e) => setPvo2(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
            </label>
          </div>

          {fickEval.error ? (
            <p className="mt-3 text-xs font-medium text-[#9F1239] dark:text-rose-400">{fickEval.error}</p>
          ) : fickEval.result && (
            <div className="mt-4 space-y-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[#0B1F3A] dark:border-slate-800 dark:bg-slate-900/60 dark:text-white">
                Method: {fickEval.result.methodLabel} · CaO2 = {fickEval.result.cao2MlPerDl.toFixed(2)} mL/dL · CvO2 = {fickEval.result.cvo2MlPerDl.toFixed(2)} mL/dL · C(a−v)O2 = {fickEval.result.avO2DiffMlPerDl.toFixed(2)} mL/dL
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { k: 'Cardiac Output', v: `${fickEval.result.cardiacOutputLMin.toFixed(2)} L/min` },
                  { k: 'Cardiac Index', v: `${fickEval.result.cardiacIndexLMinM2.toFixed(2)} L/min/m²` },
                  { k: 'Stroke Volume', v: `${fickEval.result.strokeVolumeMl.toFixed(1)} mL` },
                  { k: 'SV Index', v: `${fickEval.result.strokeVolumeIndexMlM2.toFixed(1)} mL/m²` },
                  { k: 'O2 Delivery (DO2)', v: `${Math.round(fickEval.result.oxygenDeliveryMlMin)} mL/min` },
                  { k: 'O2 Extraction', v: `${fickEval.result.oxygenExtractionRatioPct.toFixed(1)}%` },
                ].map((m) => (
                  <div key={m.k} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{m.k}</div>
                    <div className="mt-1 font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">{m.v}</div>
                  </div>
                ))}
              </div>
              {fickEval.result.flags.length > 0 && (
                <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200 space-y-1">
                  {fickEval.result.flags.map((f) => (
                    <div key={f}>• {f}</div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Thermodilution Repeatability + Vascular Resistances */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
              Thermodilution Cardiac Output Repeatability &amp; Confounder Audit
            </h3>
            <div className="mt-3 space-y-3 text-xs">
              <label className="block">
                <span className="text-slate-600 dark:text-slate-400">
                  Bolus Measurements (L/min, comma-separated; ≥3 within 10% recommended)
                </span>
                <input
                  type="text"
                  value={tdInput}
                  onChange={(e) => setTdInput(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-900"
                />
              </label>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={tdSevereTr} onChange={(e) => setTdSevereTr(e.target.checked)} className="h-4 w-4 accent-[#9F1239]" />
                  <span>Significant Tricuspid Regurgitation</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={tdShunt} onChange={(e) => setTdShunt(e.target.checked)} className="h-4 w-4 accent-[#9F1239]" />
                  <span>Suspected Intracardiac Shunt</span>
                </label>
              </div>
              {tdEval.error ? (
                <p className="text-[#9F1239]">{tdEval.error}</p>
              ) : tdEval.result && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/50 space-y-2">
                  <div className="flex justify-between font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                    <span>Mean CO: {tdEval.result.meanCoLMin.toFixed(2)} L/min</span>
                    <span>Spread: {tdEval.result.spreadPct.toFixed(1)}%</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    Status: {tdEval.result.reliabilityStatus} · CI {tdEval.result.cardiacIndexLMinM2.toFixed(2)} L/min/m²
                  </div>
                  {tdEval.result.caveats.map((c) => (
                    <div key={c} className="text-[11px] text-amber-800 dark:text-amber-300">
                      • {c}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
              PVR, SVR, TPG, DPG &amp; PA Compliance (Dual Wood Units &amp; dyn·s·cm⁻⁵)
            </h3>
            <div className="mt-3 grid grid-cols-3 gap-2.5 text-xs">
              <label className="block"><span className="text-slate-500">PASP</span><input type="number" value={pasp} onChange={(e) => setPasp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
              <label className="block"><span className="text-slate-500">PADP</span><input type="number" value={padp} onChange={(e) => setPadp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
              <label className="block"><span className="text-slate-500">mPAP</span><input type="number" value={mpap} onChange={(e) => setMpap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
              <label className="block"><span className="text-slate-500">PAWP</span><input type="number" value={pawp} onChange={(e) => setPawp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
              <label className="block"><span className="text-slate-500">MAP</span><input type="number" value={map} onChange={(e) => setMap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
              <label className="block"><span className="text-slate-500">RAP</span><input type="number" value={rap} onChange={(e) => setRap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
            </div>
            {resEval.error ? (
              <p className="mt-3 text-xs text-[#9F1239]">{resEval.error}</p>
            ) : resEval.result && (
              <div className="mt-3 space-y-2.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="text-[10px] uppercase text-slate-500">PVR (×80 conversion)</div>
                    <div className="font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {resEval.result.pvrWu.toFixed(2)} WU ({Math.round(resEval.result.pvrDynSecCm5)} dyn·s·cm⁻⁵)
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="text-[10px] uppercase text-slate-500">SVR (×80 conversion)</div>
                    <div className="font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {resEval.result.svrWu.toFixed(2)} WU ({Math.round(resEval.result.svrDynSecCm5)} dyn·s·cm⁻⁵)
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="text-[10px] uppercase text-slate-500">TPG / DPG</div>
                    <div className="font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {resEval.result.tpgMmHg.toFixed(1)} / {resEval.result.dpgMmHg.toFixed(1)} mmHg
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-900/50">
                    <div className="text-[10px] uppercase text-slate-500">PA Compliance (SV/PP)</div>
                    <div className="font-mono text-sm font-bold text-[#0B1F3A] dark:text-white">
                      {resEval.result.paComplianceMlPerMmHg.toFixed(2)} mL/mmHg
                    </div>
                  </div>
                </div>
                {resEval.result.flags.map((f) => (
                  <div key={f} className="text-[11px] text-amber-800 dark:text-amber-300">
                    • {f}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // PULMONARY HYPERTENSION CLASSIFICATION & ACUTE VASOREACTIVITY MODE
  return (
    <div className="space-y-6">
      {/* 2022 ESC/ERS & 7th WSPH PH Classifier */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
          2022 ESC/ERS Guidelines · Reaffirmed 7th WSPH (2024)
        </div>
        <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
          Pulmonary Hypertension Haemodynamic Classification Engine
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Applies resting mPAP &gt;20 mmHg, PAWP 15 mmHg, and PVR 2 WU boundaries with a mandatory wedge-pressure validity gate.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4 text-xs">
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Mean PA Pressure — mPAP (mmHg)</span>
            <input type="number" step="0.5" value={phMpap} onChange={(e) => setPhMpap(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
          </label>
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">Mean PAWP (mmHg)</span>
            <input type="number" step="0.5" value={phPawp} onChange={(e) => setPhPawp(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
          </label>
          <label className="block">
            <span className="text-slate-600 dark:text-slate-400">PVR (Wood Units)</span>
            <input type="number" step="0.1" value={phPvr} onChange={(e) => setPhPvr(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono dark:border-slate-700 dark:bg-slate-900" />
          </label>
          <label className="flex min-h-[56px] items-center gap-2.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 cursor-pointer dark:border-slate-700 dark:bg-slate-900">
            <input
              type="checkbox"
              checked={phWedgeConfirmed}
              onChange={(e) => setPhWedgeConfirmed(e.target.checked)}
              className="h-4 w-4 accent-[#0B1F3A]"
            />
            <span className="font-semibold text-[#0B1F3A] dark:text-white">
              Wedge waveform, West Zone 3 &amp; zeroing verified
            </span>
          </label>
        </div>

        {phEval.error ? (
          <p className="mt-3 text-xs text-[#9F1239]">{phEval.error}</p>
        ) : phEval.result && (
          <div className="mt-4 space-y-3">
            <div
              className={`rounded-xl border p-4 text-xs ${
                !phEval.result.classificationPermitted
                  ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200'
                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {!phEval.result.classificationPermitted ? (
                  <Lock className="h-4 w-4 text-amber-600" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                )}
                <span className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
                  {phEval.result.phenotype}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px]">{phEval.result.criteriaSummary}</p>
              {phEval.result.blockedReason && (
                <p className="mt-1.5 font-medium">{phEval.result.blockedReason}</p>
              )}
              {phEval.result.clinicalGroupDistinction.length > 0 && (
                <ul className="mt-2.5 space-y-1 text-xs">
                  {phEval.result.clinicalGroupDistinction.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-[11px] text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200 space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Mandatory Diagnostic Guardrails (Haemodynamic Profile ≠ WHO Group)</span>
              </div>
              {phEval.result.diagnosticGuardrails.map((g) => (
                <div key={g}>• {g}</div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Acute Pulmonary Vasoreactivity Assessment (Sitbon Criteria) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
          Acute Pulmonary Vasoreactivity Assessment (Sitbon / 2022 ESC/ERS Criteria)
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Recommended ONLY in Idiopathic PAH, Heritable PAH, or Drug-/Toxin-Associated PAH to identify potential high-dose CCB responders.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          <label className="block sm:col-span-2">
            <span className="text-slate-600 dark:text-slate-400">Clinical PH Subgroup</span>
            <select
              value={vrGroup}
              onChange={(e) => setVrGroup(e.target.value as VasoreactivityPatientGroup)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Idiopathic PAH (IPAH)">Idiopathic PAH (IPAH)</option>
              <option value="Heritable PAH (HPAH)">Heritable PAH (HPAH)</option>
              <option value="Drug- or toxin-associated PAH (DPAH)">Drug- or toxin-associated PAH (DPAH)</option>
              <option value="Other PH group (CTD-PAH, CHD-PAH, Group 2, Group 3, Group 4, PVOD)">
                Other PH group (CTD-PAH, CHD-PAH, Group 2/3/4, PVOD)
              </option>
            </select>
          </label>
          <label className="block sm:col-span-2">
            <span className="text-slate-600 dark:text-slate-400">Vasodilator Agent</span>
            <select
              value={vrAgent}
              onChange={(e) => setVrAgent(e.target.value as VasoreactivityAgent)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-slate-900"
            >
              <option value="Inhaled nitric oxide (10–20 ppm)">Inhaled nitric oxide (10–20 ppm)</option>
              <option value="Inhaled iloprost (5 µg)">Inhaled iloprost (5 µg)</option>
              <option value="Intravenous epoprostenol (protocol-titrated)">Intravenous epoprostenol (protocol-titrated)</option>
              <option value="Intravenous adenosine (protocol-specific alternative)">Intravenous adenosine</option>
            </select>
          </label>
          <label className="block"><span className="text-slate-500">Baseline mPAP</span><input type="number" value={vrBaseMpap} onChange={(e) => setVrBaseMpap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
          <label className="block"><span className="text-slate-500">Post-Agent mPAP</span><input type="number" value={vrPostMpap} onChange={(e) => setVrPostMpap(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
          <label className="block"><span className="text-slate-500">Baseline CO (L/min)</span><input type="number" step="0.1" value={vrBaseCo} onChange={(e) => setVrBaseCo(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
          <label className="block"><span className="text-slate-500">Post-Agent CO (L/min)</span><input type="number" step="0.1" value={vrPostCo} onChange={(e) => setVrPostCo(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
          <label className="block"><span className="text-slate-500">Baseline PAWP</span><input type="number" value={vrBasePawp} onChange={(e) => setVrBasePawp(Number(e.target.value))} className="mt-0.5 w-full rounded border border-slate-300 px-2.5 py-1.5 font-mono dark:border-slate-700 dark:bg-slate-900" /></label>
        </div>

        {vrEval.result && (
          <div className="mt-4 space-y-2.5 text-xs">
            <div
              className={`rounded-lg border p-3.5 ${
                vrEval.result.acutePositiveResponse
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200'
              }`}
            >
              <div className="font-semibold">{vrEval.result.interpretation}</div>
              <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px]">
                <span>ΔmPAP ≥10: {vrEval.result.meetsDropAtLeast10 ? 'YES' : 'NO'} ({vrEval.result.deltaMpapMmHg.toFixed(1)})</span>
                <span>Post mPAP ≤40: {vrEval.result.meetsAbsoluteLe40 ? 'YES' : 'NO'}</span>
                <span>CO maintained: {vrEval.result.meetsCoMaintainedOrIncreased ? 'YES' : 'NO'}</span>
              </div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-[11px] text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200 space-y-1">
              {vrEval.result.safetyWarnings.map((w) => (
                <div key={w} className="flex items-start gap-1.5">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{w}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
