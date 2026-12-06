import React, { useMemo, useState } from 'react';
import { Activity, AlertTriangle, Calculator, FlaskConical, Waves } from 'lucide-react';
import {
  buildCylindricalPhantomSaxFixture,
  calculateCmrPhaseContrastFlow,
  calculateCmrQpQs,
  calculateCmrShortAxisStackVolumetry,
  calculateCmrVentricularQuantification,
  CONSTRUCTED_CMR_CALCULATION_PRESETS,
} from '../../utils/cmrCalculations';
import { CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE } from '../../types/cmr';

export const CmrVentricularQuantLab: React.FC = () => {
  // LV / RV Volumetry State
  const [chamber, setChamber] = useState<'LV' | 'RV'>('LV');
  const [edvMl, setEdvMl] = useState('260');
  const [esvMl, setEsvMl] = useState('182');
  const [hrBpm, setHrBpm] = useState('72');
  const [bsaM2, setBsaM2] = useState('1.95');
  const [massG, setMassG] = useState('175');

  // SAX Stack State (Cylindrical Geometric Phantom & Custom Stack)
  const [phantomRadiusIn, setPhantomRadiusIn] = useState('2.5');
  const [phantomRadiusOut, setPhantomRadiusOut] = useState('3.3');
  const [phantomSlices, setPhantomSlices] = useState('8');
  const [sliceThicknessMm, setSliceThicknessMm] = useState('8');
  const [interSliceGapMm, setInterSliceGapMm] = useState('2');
  const [saxCalibrated, setSaxCalibrated] = useState(true);
  const [saxCoverageComplete, setSaxCoverageComplete] = useState(true);
  const [saxPhasesValid, setSaxPhasesValid] = useState(true);

  // Phase-Contrast Flow & Qp:Qs State
  const [pcVessel, setPcVessel] = useState('Ascending aorta (sinotubular junction)');
  const [pcForward, setPcForward] = useState('120');
  const [pcReverse, setPcReverse] = useState('48');
  const [pcVencVerified, setPcVencVerified] = useState(true);
  const [qpMl, setQpMl] = useState('144');
  const [qsMl, setQsMl] = useState('72');

  const ventEval = useMemo(() => {
    try {
      const result = calculateCmrVentricularQuantification({
        chamber,
        edvMl: Number(edvMl),
        esvMl: Number(esvMl),
        heartRateBpm: hrBpm.trim() ? Number(hrBpm) : null,
        bsaM2: bsaM2.trim() ? Number(bsaM2) : null,
        myocardialMassG: massG.trim() ? Number(massG) : null,
      });
      return { result, error: null };
    } catch (err) {
      return { result: null, error: err instanceof Error ? err.message : 'Invalid input' };
    }
  }, [chamber, edvMl, esvMl, hrBpm, bsaM2, massG]);

  const saxEval = useMemo(() => {
    try {
      const fixture = buildCylindricalPhantomSaxFixture({
        innerRadiusCm: Number(phantomRadiusIn),
        outerRadiusCm: Number(phantomRadiusOut),
        sliceCount: Math.max(1, Math.round(Number(phantomSlices))),
        sliceThicknessMm: Number(sliceThicknessMm),
        interSliceGapMm: Number(interSliceGapMm),
      });
      const result = calculateCmrShortAxisStackVolumetry({
        ...fixture.input,
        spatialCalibrationVerified: saxCalibrated,
        basalCoverageComplete: saxCoverageComplete,
        apicalCoverageComplete: saxCoverageComplete,
        edEsPhasesValidated: saxPhasesValid,
      });
      return { fixture, result, error: null };
    } catch (err) {
      return {
        fixture: null,
        result: null,
        error: err instanceof Error ? err.message : 'SAX stack validation error',
      };
    }
  }, [
    phantomRadiusIn,
    phantomRadiusOut,
    phantomSlices,
    sliceThicknessMm,
    interSliceGapMm,
    saxCalibrated,
    saxCoverageComplete,
    saxPhasesValid,
  ]);

  const pcEval = useMemo(() => {
    try {
      const result = calculateCmrPhaseContrastFlow({
        vesselLocation: pcVessel,
        forwardFlowMl: Number(pcForward),
        reverseFlowMl: Number(pcReverse),
        vencVerified: pcVencVerified,
      });
      return { result, error: null };
    } catch (err) {
      return { result: null, error: err instanceof Error ? err.message : 'Invalid PC-CMR input' };
    }
  }, [pcVessel, pcForward, pcReverse, pcVencVerified]);

  const qpQsEval = useMemo(() => {
    try {
      const result = calculateCmrQpQs({
        pulmonaryNetFlowMl: Number(qpMl),
        systemicNetFlowMl: Number(qsMl),
      });
      return { result, error: null };
    } catch (err) {
      return { result: null, error: err instanceof Error ? err.message : 'Invalid Qp:Qs input' };
    }
  }, [qpMl, qsMl]);

  const applyPreset = (presetId: string) => {
    const preset = CONSTRUCTED_CMR_CALCULATION_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    if (preset.module === 'ventricular') {
      setChamber(String(preset.values.chamber) as 'LV' | 'RV');
      setEdvMl(String(preset.values.edvMl));
      setEsvMl(String(preset.values.esvMl));
      setHrBpm(String(preset.values.heartRateBpm));
      setBsaM2(String(preset.values.bsaM2));
      setMassG(String(preset.values.myocardialMassG));
    } else if (preset.module === 'pc_flow') {
      setPcVessel(String(preset.values.vesselLocation));
      setPcForward(String(preset.values.forwardFlowMl));
      setPcReverse(String(preset.values.reverseFlowMl));
      setPcVencVerified(true);
    } else if (preset.module === 'qp_qs') {
      setQpMl(String(preset.values.pulmonaryNetFlowMl));
      setQsMl(String(preset.values.systemicNetFlowMl));
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-xs text-sky-950 font-medium">
        {CMR_CONSTRUCTED_NUMERICAL_DISCLOSURE} — Deterministic TypeScript calculation engine (zero AI/Gemini dependency).
      </div>

      {/* SECTION 14: LV & RV Volumetry */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-700" />
              LV & RV Ventricular Quantification, Cardiac Index & BSA Indexing
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Validates ESV ≤ EDV, physiological ranges, and computes SV, EF, CO, CI, EDVi, ESVi, SVi, and LVMI.
            </p>
          </div>
          <button
            type="button"
            onClick={() => applyPreset('preset_dcm_lv')}
            className="min-h-10 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:bg-slate-50"
          >
            Load DCM Numerical Preset
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Chamber
            <select
              value={chamber}
              onChange={(e) => setChamber(e.target.value as 'LV' | 'RV')}
              className="min-h-10 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900"
            >
              <option value="LV">Left Ventricle</option>
              <option value="RV">Right Ventricle</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            EDV (mL)
            <input
              type="number"
              value={edvMl}
              onChange={(e) => setEdvMl(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums text-slate-900"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            ESV (mL)
            <input
              type="number"
              value={esvMl}
              onChange={(e) => setEsvMl(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums text-slate-900"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Heart Rate (bpm)
            <input
              type="number"
              value={hrBpm}
              onChange={(e) => setHrBpm(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums text-slate-900"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            BSA (m²)
            <input
              type="number"
              step="0.05"
              value={bsaM2}
              onChange={(e) => setBsaM2(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums text-slate-900"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Myo Mass (g)
            <input
              type="number"
              value={massG}
              onChange={(e) => setMassG(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums text-slate-900"
            />
          </label>
        </div>

        {ventEval.error ? (
          <div className="rounded-lg border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
            <span>{ventEval.error}</span>
          </div>
        ) : ventEval.result ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {[
                { label: `${chamber} EF`, val: `${ventEval.result.ejectionFractionPct}%` },
                { label: 'Stroke Vol', val: `${ventEval.result.strokeVolumeMl} mL` },
                { label: 'Cardiac Output', val: ventEval.result.cardiacOutputLMin !== null ? `${ventEval.result.cardiacOutputLMin} L/min` : '—' },
                { label: 'Cardiac Index', val: ventEval.result.cardiacIndexLMinM2 !== null ? `${ventEval.result.cardiacIndexLMinM2} L/min/m²` : '—' },
                { label: `${chamber} EDVi`, val: ventEval.result.edviMlM2 !== null ? `${ventEval.result.edviMlM2} mL/m²` : '—' },
                { label: `${chamber} ESVi`, val: ventEval.result.esviMlM2 !== null ? `${ventEval.result.esviMlM2} mL/m²` : '—' },
                { label: 'Mass Index', val: ventEval.result.myocardialMassIndexGM2 !== null ? `${ventEval.result.myocardialMassIndexGM2} g/m²` : '—' },
              ].map((m) => (
                <div key={m.label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-medium text-slate-500">{m.label}</div>
                  <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">{m.val}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600">{ventEval.result.formulaSummary}</p>
          </div>
        ) : null}
      </section>

      {/* SECTION 15: Short-Axis Stack Simpson Volumetry & Cylindrical Phantom Fixture */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <FlaskConical className="w-5 h-5 text-sky-700" />
            Short-Axis Stack Simpson Volumetry & Cylindrical Geometric Phantom Verifier
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Verifies Simpson disc summation (Σ Area × [Slice Thickness + Gap] / 10) and myocardial mass (1.05 g/mL) with mandatory calibration, complete base-to-apex coverage, and ED/ES phase lockouts.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Inner Radius (cm)
            <input
              type="number"
              step="0.1"
              value={phantomRadiusIn}
              onChange={(e) => setPhantomRadiusIn(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Outer Radius (cm)
            <input
              type="number"
              step="0.1"
              value={phantomRadiusOut}
              onChange={(e) => setPhantomRadiusOut(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Ordered Slices
            <input
              type="number"
              value={phantomSlices}
              onChange={(e) => setPhantomSlices(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Slice Thick (mm)
            <input
              type="number"
              value={sliceThicknessMm}
              onChange={(e) => setSliceThicknessMm(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1 font-medium text-slate-700">
            Inter-Slice Gap (mm)
            <input
              type="number"
              value={interSliceGapMm}
              onChange={(e) => setInterSliceGapMm(e.target.value)}
              className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-slate-700 pt-1">
          <label className="flex items-center gap-2 min-h-9 cursor-pointer">
            <input
              type="checkbox"
              checked={saxCalibrated}
              onChange={(e) => setSaxCalibrated(e.target.checked)}
              className="w-4 h-4 accent-sky-700"
            />
            Verified physical pixel calibration
          </label>
          <label className="flex items-center gap-2 min-h-9 cursor-pointer">
            <input
              type="checkbox"
              checked={saxCoverageComplete}
              onChange={(e) => setSaxCoverageComplete(e.target.checked)}
              className="w-4 h-4 accent-sky-700"
            />
            Complete basal & apical coverage
          </label>
          <label className="flex items-center gap-2 min-h-9 cursor-pointer">
            <input
              type="checkbox"
              checked={saxPhasesValid}
              onChange={(e) => setSaxPhasesValid(e.target.checked)}
              className="w-4 h-4 accent-sky-700"
            />
            ED / ES cardiac phases validated
          </label>
        </div>

        {saxEval.error ? (
          <div className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{saxEval.error}</span>
          </div>
        ) : saxEval.result && saxEval.fixture ? (
          <div className="space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {saxEval.fixture.banner}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { label: 'Slice Pitch', val: `${saxEval.result.slicePitchCm} cm` },
                { label: 'Simpson EDV', val: `${saxEval.result.edvMl} mL` },
                { label: 'Analytical EDV', val: `${saxEval.fixture.analyticalEdvMl} mL` },
                { label: 'Simpson Myo Mass', val: `${saxEval.result.myocardialMassG ?? '—'} g` },
                { label: 'Analytical Mass', val: `${saxEval.fixture.analyticalMyoMassG} g` },
              ].map((m) => (
                <div key={m.label} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] font-medium text-slate-500">{m.label}</div>
                  <div className="text-base font-bold text-slate-900 tabular-nums mt-0.5">{m.val}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600">{saxEval.result.integrationMethod}</p>
          </div>
        ) : null}
      </section>

      {/* SECTION 23: Phase-Contrast Flow & Qp:Qs Shunt Lab */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Waves className="w-5 h-5 text-sky-700" />
              2D Phase-Contrast Flow & Regurgitant Fraction
            </h3>
            <button
              type="button"
              onClick={() => applyPreset('preset_pc_ar')}
              className="min-h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              AR Preset
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="sm:col-span-2 flex flex-col gap-1 font-medium text-slate-700">
              Vessel Location
              <input
                type="text"
                value={pcVessel}
                onChange={(e) => setPcVessel(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Antegrade Forward Flow (mL/beat)
              <input
                type="number"
                value={pcForward}
                onChange={(e) => setPcForward(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Retrograde Reverse Flow (mL/beat)
              <input
                type="number"
                value={pcReverse}
                onChange={(e) => setPcReverse(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={pcVencVerified}
              onChange={(e) => setPcVencVerified(e.target.checked)}
              className="w-4 h-4 accent-sky-700"
            />
            VENC alias-free & orthogonal plane verified
          </label>
          {pcEval.error ? (
            <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
              {pcEval.error}
            </div>
          ) : pcEval.result ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] text-slate-500">Net Forward Flow</div>
                  <div className="text-base font-bold text-slate-900 tabular-nums">
                    {pcEval.result.netFlowMl} mL
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] text-slate-500">Regurgitant Vol</div>
                  <div className="text-base font-bold text-slate-900 tabular-nums">
                    {pcEval.result.regurgitantVolumeMl} mL
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="text-[11px] text-slate-500">Regurgitant Frac</div>
                  <div className="text-base font-bold text-sky-800 tabular-nums">
                    {pcEval.result.regurgitantFractionPct}%
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600">{pcEval.result.limitations[0]}</p>
            </div>
          ) : null}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-sky-700" />
              Qp : Qs Shunt Quantification
            </h3>
            <button
              type="button"
              onClick={() => applyPreset('preset_asd_qpqs')}
              className="min-h-9 px-2.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              ASD Preset
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Pulmonary Net Flow Qp (MPA, mL/beat)
              <input
                type="number"
                value={qpMl}
                onChange={(e) => setQpMl(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1 font-medium text-slate-700">
              Systemic Net Flow Qs (AAo, mL/beat)
              <input
                type="number"
                value={qsMl}
                onChange={(e) => setQsMl(e.target.value)}
                className="min-h-10 rounded-lg border border-slate-300 px-2.5 text-sm tabular-nums"
              />
            </label>
          </div>
          {qpQsEval.error ? (
            <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
              {qpQsEval.error}
            </div>
          ) : qpQsEval.result ? (
            <div className="space-y-2.5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-600">Calculated Qp : Qs Ratio</span>
                <span className="text-xl font-bold text-sky-800 tabular-nums">
                  {qpQsEval.result.qpQsRatio.toFixed(2)} : 1
                </span>
              </div>
              <p className="text-xs text-slate-800 bg-sky-50 border-l-2 border-sky-700 px-3 py-2">
                {qpQsEval.result.shuntDirectionSummary}
              </p>
              <p className="text-xs text-slate-600">{qpQsEval.result.caveats[1]}</p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
};
