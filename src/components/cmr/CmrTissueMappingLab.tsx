import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Flame, HeartPulse, ShieldAlert } from 'lucide-react';
import {
  calculateCmrEcv,
  CONSTRUCTED_CMR_CALCULATION_PRESETS,
  interpretCmrT2Star,
  type CmrT1Unit,
} from '../../utils/cmrCalculations';
import { CMR_CARDIOMYOPATHY_MODULES } from '../../data/cmrCurriculum';
import { CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE } from '../../types/cmr';

export const CmrTissueMappingLab: React.FC = () => {
  // ECV Calculator State
  const [t1Unit, setT1Unit] = useState<CmrT1Unit>('ms');
  const [t1PreMyo, setT1PreMyo] = useState('1140');
  const [t1PostMyo, setT1PostMyo] = useState('360');
  const [t1PreBlood, setT1PreBlood] = useState('1580');
  const [t1PostBlood, setT1PostBlood] = useState('310');
  const [hct, setHct] = useState('40');
  const [hctMode, setHctMode] = useState<'percent' | 'fraction'>('percent');

  // T2* Iron State
  const [t2StarMs, setT2StarMs] = useState('8.2');
  const [t2FieldStrength, setT2FieldStrength] = useState<1.5 | 3.0>(1.5);

  // Updated 2018 Lake Louise Decision-Support State
  const [llT2MapHigh, setLlT2MapHigh] = useState(true);
  const [llT2StirHigh, setLlT2StirHigh] = useState(false);
  const [llNonIschLge, setLlNonIschLge] = useState(true);
  const [llNativeT1High, setLlNativeT1High] = useState(false);
  const [llEcvHigh, setLlEcvHigh] = useState(false);
  const [llPericardial, setLlPericardial] = useState(false);
  const [llLvDysfunction, setLlLvDysfunction] = useState(false);

  // Cardiomyopathy Explorer
  const [selectedCmpId, setSelectedCmpId] = useState(CMR_CARDIOMYOPATHY_MODULES[0].id);

  const ecvEval = useMemo(() => {
    try {
      const result = calculateCmrEcv({
        nativeT1Myocardium: Number(t1PreMyo),
        postContrastT1Myocardium: Number(t1PostMyo),
        nativeT1Blood: Number(t1PreBlood),
        postContrastT1Blood: Number(t1PostBlood),
        t1Unit,
        haematocrit: Number(hct),
        haematocritInputMode: hctMode,
        fromVerifiedNumericalValues: true,
      });
      return { result, error: null };
    } catch (err) {
      return { result: null, error: err instanceof Error ? err.message : 'Invalid ECV input' };
    }
  }, [t1PreMyo, t1PostMyo, t1PreBlood, t1PostBlood, t1Unit, hct, hctMode]);

  const t2StarEval = useMemo(() => {
    try {
      const result = interpretCmrT2Star({
        t2StarMs: Number(t2StarMs),
        fieldStrengthTesla: t2FieldStrength,
        fromVerifiedNumericalValues: true,
      });
      return { result, error: null };
    } catch (err) {
      return { result: null, error: err instanceof Error ? err.message : 'Invalid T2* input' };
    }
  }, [t2StarMs, t2FieldStrength]);

  const llT2Met = llT2MapHigh || llT2StirHigh;
  const llT1Met = llNonIschLge || llNativeT1High || llEcvHigh;
  const llSupportiveCount = (llPericardial ? 1 : 0) + (llLvDysfunction ? 1 : 0);

  const selectedCmp =
    CMR_CARDIOMYOPATHY_MODULES.find((c) => c.id === selectedCmpId) || CMR_CARDIOMYOPATHY_MODULES[0];

  const loadAmyloidPreset = () => {
    const p = CONSTRUCTED_CMR_CALCULATION_PRESETS.find((x) => x.id === 'preset_amyloid_ecv');
    if (!p) return;
    setT1Unit('ms');
    setT1PreMyo(String(p.values.nativeT1Myocardium));
    setT1PostMyo(String(p.values.postContrastT1Myocardium));
    setT1PreBlood(String(p.values.nativeT1Blood));
    setT1PostBlood(String(p.values.postContrastT1Blood));
    setHct(String(p.values.haematocrit));
    setHctMode('percent');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-xs text-sky-950 font-medium">
        {CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE} — Parametric T1/T2 reference ranges are strictly scanner-, field-strength- (1.5T vs 3.0T), and sequence-specific (MOLLI / ShMOLLI / SASHA).
      </div>

      {/* SECTION 16 & 17: ECV & T2* */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                T1 Mapping & Extracellular Volume (ECV) Calculator
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                ECV = (1 − Hct) × (ΔR1_myocardium / ΔR1_blood); guards against inverted T1s and zero division.
              </p>
            </div>
            <button
              type="button"
              onClick={loadAmyloidPreset}
              className="min-h-9 px-3 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Infiltrative ECV Preset
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              T1 Unit
              <select
                value={t1Unit}
                onChange={(e) => setT1Unit(e.target.value as CmrT1Unit)}
                className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-sm"
              >
                <option value="ms">Milliseconds (ms)</option>
                <option value="s">Seconds (s)</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Native T1 Myo ({t1Unit})
              <input
                type="number"
                step="any"
                value={t1PreMyo}
                onChange={(e) => setT1PreMyo(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Post-Contrast T1 Myo ({t1Unit})
              <input
                type="number"
                step="any"
                value={t1PostMyo}
                onChange={(e) => setT1PostMyo(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Native T1 Blood ({t1Unit})
              <input
                type="number"
                step="any"
                value={t1PreBlood}
                onChange={(e) => setT1PreBlood(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Post-Contrast T1 Blood ({t1Unit})
              <input
                type="number"
                step="any"
                value={t1PostBlood}
                onChange={(e) => setT1PostBlood(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Haematocrit ({hctMode === 'percent' ? '%' : '0.xx'})
              <div className="flex gap-1">
                <input
                  type="number"
                  step="any"
                  value={hct}
                  onChange={(e) => setHct(e.target.value)}
                  className="w-full min-h-10 rounded-lg border border-slate-300 px-2 text-sm tabular-nums"
                />
                <select
                  aria-label="Haematocrit format"
                  value={hctMode}
                  onChange={(e) => setHctMode(e.target.value as 'percent' | 'fraction')}
                  className="min-h-10 rounded-lg border border-slate-300 bg-white px-1.5 text-xs"
                >
                  <option value="percent">%</option>
                  <option value="fraction">frac</option>
                </select>
              </div>
            </label>
          </div>

          {ecvEval.error ? (
            <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
              <span>{ecvEval.error}</span>
            </div>
          ) : ecvEval.result ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] text-slate-500">ΔR1 Myo</div>
                  <div className="text-sm font-bold text-slate-900 tabular-nums">
                    {ecvEval.result.deltaR1MyoSecInv} s⁻¹
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] text-slate-500">ΔR1 Blood</div>
                  <div className="text-sm font-bold text-slate-900 tabular-nums">
                    {ecvEval.result.deltaR1BloodSecInv} s⁻¹
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] text-slate-500">Partition (λ)</div>
                  <div className="text-sm font-bold text-slate-900 tabular-nums">
                    {ecvEval.result.lambdaPartitionCoefficient}
                  </div>
                </div>
                <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                  <div className="text-[11px] text-sky-800 font-semibold">Myocardial ECV</div>
                  <div className="text-lg font-bold text-sky-900 tabular-nums">
                    {ecvEval.result.ecvPercent}%
                  </div>
                </div>
              </div>
              {ecvEval.result.warnings.map((w) => (
                <div
                  key={w}
                  className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950"
                >
                  {w}
                </div>
              ))}
              <p className="text-xs text-slate-600">{ecvEval.result.clinicalCaveat}</p>
            </div>
          ) : null}
        </section>

        {/* SECTION 17: T2* Myocardial Iron Overload */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="border-b border-slate-200 pb-3">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-sky-700" />
              T2* Myocardial Iron Module (1.5T Safeguard)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Validated 1.5T mid-septal cut-offs (&gt;20 ms normal, 10–20 ms mild–moderate, &lt;10 ms severe). Refuses direct 3.0T extrapolation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Septal T2* (ms)
              <input
                type="number"
                step="0.1"
                value={t2StarMs}
                onChange={(e) => setT2StarMs(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Scanner Field Strength
              <select
                value={String(t2FieldStrength)}
                onChange={(e) => setT2FieldStrength(Number(e.target.value) as 1.5 | 3.0)}
                className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-sm"
              >
                <option value="1.5">1.5 Tesla (Validated Standard)</option>
                <option value="3">3.0 Tesla (Thresholds Blocked)</option>
              </select>
            </label>
          </div>

          {t2StarEval.error ? (
            <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
              {t2StarEval.error}
            </div>
          ) : t2StarEval.result ? (
            <div className="space-y-3">
              <div
                className={`rounded-lg border p-3.5 text-xs space-y-1.5 ${
                  !t2StarEval.result.thresholdEvaluationAllowed
                    ? 'border-amber-300 bg-amber-50 text-amber-950'
                    : t2StarEval.result.t2StarMs < 10
                    ? 'border-rose-300 bg-rose-50 text-rose-950'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
                }`}
              >
                <div className="font-semibold text-sm">{t2StarEval.result.classification}</div>
                <p className="leading-relaxed">{t2StarEval.result.interpretation}</p>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                {t2StarEval.result.caveats.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>

      {/* SECTION 20: Updated 2018 Lake Louise Criteria Interactive Framework */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Flame className="w-5 h-5 text-sky-700" />
            Updated 2018 Lake Louise Criteria — Acute Myocarditis Diagnostic Framework
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Ferreira et al. (JACC 2018): Combines T2-based myocardial oedema and T1-based non-ischaemic injury criteria.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
            <div className="font-semibold text-slate-900">1. Main T2-Based Criterion (Oedema)</div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llT2MapHigh}
                onChange={(e) => setLlT2MapHigh(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Regional or global increase in quantitative myocardial T2 relaxation time</span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llT2StirHigh}
                onChange={(e) => setLlT2StirHigh(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Regional ↑ T2w-STIR signal intensity (or global T2 SI ratio ≥2.0 vs skeletal muscle)</span>
            </label>
          </div>

          <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
            <div className="font-semibold text-slate-900">2. Main T1-Based Criterion (Non-Ischaemic Injury)</div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llNonIschLge}
                onChange={(e) => setLlNonIschLge(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Non-ischaemic (subepicardial / mid-wall) LGE lesion</span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llNativeT1High}
                onChange={(e) => setLlNativeT1High(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Regional or global increase in native myocardial T1 (above local reference)</span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llEcvHigh}
                onChange={(e) => setLlEcvHigh(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Regional or global increase in myocardial ECV</span>
            </label>
          </div>

          <div className="rounded-lg border border-slate-200 p-3.5 space-y-2.5">
            <div className="font-semibold text-slate-900">3. Supportive Criteria</div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llPericardial}
                onChange={(e) => setLlPericardial(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Pericardial effusion or pericardial LGE / T2 inflammation</span>
            </label>
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={llLvDysfunction}
                onChange={(e) => setLlLvDysfunction(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-sky-700"
              />
              <span>Systolic LV regional or global wall motion abnormality</span>
            </label>
          </div>
        </div>

        <div
          className={`rounded-lg border px-4 py-3 text-xs flex items-start gap-2.5 ${
            llT2Met && llT1Met
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : llT2Met || llT1Met
              ? 'border-amber-300 bg-amber-50 text-amber-950'
              : 'border-slate-200 bg-slate-50 text-slate-700'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-sm">
              {llT2Met && llT1Met
                ? 'High Diagnostic Specificity for Acute Myocardial Inflammation (Both T2 + T1 Main Criteria Met)'
                : llT2Met || llT1Met
                ? 'Single Main Criterion Positive — Supportive in Strong Clinical Context (Lower Specificity)'
                : 'Neither Main Lake Louise Criterion Met'}
            </div>
            <p className="mt-0.5">
              T2 Oedema: {llT2Met ? 'Positive' : 'Negative'} · T1 Non-Ischaemic Injury:{' '}
              {llT1Met ? 'Positive' : 'Negative'} · Supportive Features: {llSupportiveCount}/2. Always correlate with clinical presentation, troponin kinetics, and exclusion of epicardial CAD.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 21: Cardiomyopathy & Infiltrative Disease Phenotype Centre */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-sky-700" />
            Cardiomyopathy & Infiltrative Disease Multiparametric Phenotypes ({CMR_CARDIOMYOPATHY_MODULES.length} Entities)
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4 divide-y divide-slate-200 rounded-lg border border-slate-200 overflow-hidden">
            {CMR_CARDIOMYOPATHY_MODULES.map((cmp) => (
              <button
                key={cmp.id}
                type="button"
                onClick={() => setSelectedCmpId(cmp.id)}
                className={`w-full text-left px-3.5 py-2.5 text-sm font-medium min-h-11 transition-colors ${
                  cmp.id === selectedCmp.id
                    ? 'bg-sky-50 text-sky-900 border-l-4 border-l-sky-700 font-semibold'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cmp.name}
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-3 text-sm">
            <h4 className="text-base font-semibold text-slate-900">{selectedCmp.name}</h4>
            <div>
              <span className="font-semibold text-slate-800">Morphology & Cine: </span>
              <span className="text-slate-700">{selectedCmp.morphologicalHallmarks}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-800">LGE Pattern: </span>
              <span className="text-slate-700">{selectedCmp.lgePattern}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-800">Parametric Mapping Signature: </span>
              <span className="text-slate-700">{selectedCmp.mappingSignature}</span>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 space-y-1">
              <div className="font-semibold">Clinical Red Flags & Diagnostic Rules</div>
              <ul className="list-disc pl-4 space-y-0.5">
                {selectedCmp.redFlagsAndDistinguishingClues.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
