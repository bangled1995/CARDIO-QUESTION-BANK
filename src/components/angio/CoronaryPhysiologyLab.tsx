import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Gauge,
  Info,
  ShieldAlert,
} from 'lucide-react';
import {
  calculateCfr,
  calculateDirectAreaStenosis,
  calculateFfr,
  calculateImr,
  calculateQcaDiameterAndAreaStenosis,
  CONSTRUCTED_ANGIO_CALCULATION_PRESETS,
  interpretValidatedIfr,
} from '../../utils/angioCalculations';
import { CORONARY_PHYSIOLOGY_PATHWAYS } from '../../data/angioCurriculum';
import { ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE } from '../../types/angiography';

type CalcTab = 'qca' | 'ffr' | 'ifr' | 'cfr' | 'imr';

export const CoronaryPhysiologyLab: React.FC = () => {
  const [tab, setTab] = useState<CalcTab>('qca');

  // QCA state
  const [rvdMm, setRvdMm] = useState('3.20');
  const [mldMm, setMldMm] = useState('1.28');
  const [refAreaMm2, setRefAreaMm2] = useState('8.00');
  const [mlaMm2, setMlaMm2] = useState('2.00');

  // FFR state
  const [paMmHg, setPaMmHg] = useState('92');
  const [pdMmHg, setPdMmHg] = useState('69');

  // iFR state
  const [validatedIfr, setValidatedIfr] = useState('0.86');

  // CFR state
  const [cfrMode, setCfrMode] = useState<'thermodilution' | 'flow_velocity'>('thermodilution');
  const [tmnRestSec, setTmnRestSec] = useState('0.88');
  const [tmnHyperSec, setTmnHyperSec] = useState('0.55');
  const [hyperFlow, setHyperFlow] = useState('54');
  const [restFlow, setRestFlow] = useState('22');

  // IMR state
  const [imrPd, setImrPd] = useState('84');
  const [imrTmn, setImrTmn] = useState('0.42');
  const [imrUseYong, setImrUseYong] = useState(false);
  const [imrPa, setImrPa] = useState('100');

  const qcaRes = useMemo(() => {
    try {
      return {
        data: calculateQcaDiameterAndAreaStenosis({
          rvdMm: Number(rvdMm),
          mldMm: Number(mldMm),
        }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [rvdMm, mldMm]);

  const directAreaRes = useMemo(() => {
    try {
      return {
        data: calculateDirectAreaStenosis({
          referenceAreaMm2: Number(refAreaMm2),
          mlaMm2: Number(mlaMm2),
        }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [refAreaMm2, mlaMm2]);

  const ffrRes = useMemo(() => {
    try {
      return {
        data: calculateFfr({ paMmHg: Number(paMmHg), pdMmHg: Number(pdMmHg) }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [paMmHg, pdMmHg]);

  const ifrRes = useMemo(() => {
    try {
      return {
        data: interpretValidatedIfr({ validatedConsoleIfr: Number(validatedIfr) }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [validatedIfr]);

  const cfrRes = useMemo(() => {
    try {
      return {
        data:
          cfrMode === 'thermodilution'
            ? calculateCfr({
                method: 'thermodilution',
                tmnRestSec: Number(tmnRestSec),
                tmnHyperSec: Number(tmnHyperSec),
              })
            : calculateCfr({
                method: 'flow_velocity',
                hyperaemicFlow: Number(hyperFlow),
                restingFlow: Number(restFlow),
              }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [cfrMode, tmnRestSec, tmnHyperSec, hyperFlow, restFlow]);

  const imrRes = useMemo(() => {
    try {
      return {
        data: calculateImr({
          pdHyperMmHg: Number(imrPd),
          tmnHyperSec: Number(imrTmn),
          paHyperMmHg: imrUseYong ? Number(imrPa) : undefined,
          useYongCorrection: imrUseYong,
        }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [imrPd, imrTmn, imrUseYong, imrPa]);

  return (
    <div className="space-y-6">
      {/* Mandatory Constructed Numerical Scenario Disclosure */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950">
          <div className="font-bold uppercase tracking-wide">
            Constructed Educational Physiology &amp; QCA Laboratory
          </div>
          <p className="mt-0.5">{ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE}</p>
        </div>
      </div>

      {/* Calculator Mode Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'qca', label: 'QCA Stenosis (%DS & %AS)' },
            { id: 'ffr', label: 'FFR (Hyperaemic Pd/Pa)' },
            { id: 'ifr', label: 'Validated iFR / NHPR' },
            { id: 'cfr', label: 'CFR (Flow & Thermodilution)' },
            { id: 'imr', label: 'IMR & Yong Correction' },
          ] as { id: CalcTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border transition ${
              tab === item.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Active Calculator Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        {tab === 'qca' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-rose-700" />
                <h3 className="text-base font-bold text-slate-900">
                  QCA Diameter &amp; Circular Area Stenosis
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Reference Vessel Diameter (RVD, mm)
                  </span>
                  <input
                    type="number"
                    step="0.05"
                    value={rvdMm}
                    onChange={(e) => setRvdMm(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Minimum Lumen Diameter (MLD, mm)
                  </span>
                  <input
                    type="number"
                    step="0.05"
                    value={mldMm}
                    onChange={(e) => setMldMm(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
              </div>
              {qcaRes.error ? (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {qcaRes.error}
                </div>
              ) : qcaRes.data ? (
                <div className="p-4 rounded-xl bg-slate-950 text-white space-y-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-[11px] text-slate-400 uppercase">Diameter Stenosis</div>
                      <div className="text-2xl font-bold font-mono text-rose-400">
                        {qcaRes.data.diameterStenosisPct.toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 uppercase">
                        Circular Area Stenosis
                      </div>
                      <div className="text-2xl font-bold font-mono text-amber-300">
                        {qcaRes.data.circularAreaStenosisPct.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-300 pt-2 border-t border-slate-800">
                    {qcaRes.data.classification}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    Ref Area: {qcaRes.data.referenceLumenAreaMm2.toFixed(2)} mm² · MLA (circular):{' '}
                    {qcaRes.data.minimumLumenAreaMm2.toFixed(2)} mm²
                  </div>
                </div>
              ) : null}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Gauge className="w-5 h-5 text-sky-700" />
                <h3 className="text-base font-bold text-slate-900">
                  Direct Cross-Sectional Area Stenosis (IVUS / OCT)
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Reference Lumen Area (mm²)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    value={refAreaMm2}
                    onChange={(e) => setRefAreaMm2(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Minimum Lumen Area (MLA, mm²)
                  </span>
                  <input
                    type="number"
                    step="0.1"
                    value={mlaMm2}
                    onChange={(e) => setMlaMm2(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
              </div>
              {directAreaRes.error ? (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {directAreaRes.error}
                </div>
              ) : directAreaRes.data ? (
                <div className="p-4 rounded-xl bg-slate-900 text-white space-y-2">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="text-[11px] text-slate-400 uppercase">Direct Area Stenosis</div>
                      <div className="text-2xl font-bold font-mono text-sky-300">
                        {directAreaRes.data.areaStenosisPct.toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400 uppercase">
                        Equiv. Circular %DS
                      </div>
                      <div className="text-2xl font-bold font-mono text-emerald-300">
                        {directAreaRes.data.equivalentCircularDiameterStenosisPct.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 pt-2 border-t border-slate-800">
                    {directAreaRes.data.note}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {tab === 'ffr' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Fractional Flow Reserve (FFR = Pd / Pa during Maximal Hyperaemia)
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Mean Aortic Pressure Pa (mmHg)
                  </span>
                  <input
                    type="number"
                    value={paMmHg}
                    onChange={(e) => setPaMmHg(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Mean Distal Pressure Pd (mmHg)
                  </span>
                  <input
                    type="number"
                    value={pdMmHg}
                    onChange={(e) => setPdMmHg(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
              </div>
              {ffrRes.error ? (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {ffrRes.error}
                </div>
              ) : ffrRes.data ? (
                <div className="p-4 rounded-xl bg-slate-950 text-white space-y-2">
                  <div className="text-[11px] text-slate-400 uppercase">Calculated FFR</div>
                  <div
                    className={`text-3xl font-bold font-mono ${
                      ffrRes.data.ischaemic ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {ffrRes.data.ffr.toFixed(2)}
                  </div>
                  <div className="text-xs font-semibold text-white">
                    {ffrRes.data.clinicalCategory}
                  </div>
                  <p className="text-xs text-slate-300">{ffrRes.data.guidelineGuidance}</p>
                </div>
              ) : null}
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-700" /> Mandatory FFR Quality Checklist
              </div>
              <ul className="list-disc list-inside space-y-1.5 leading-relaxed">
                <li>Administer intracoronary nitroglycerin (100–200 µg) to abolish epicardial spasm.</li>
                <li>Flush guide catheter with saline and equalise Pd = Pa at the guide tip.</li>
                <li>Avoid guide catheter damping / ventricularisation (especially in ostial RCA/LMCA).</li>
                <li>Confirm maximal hyperaemia (IV adenosine 140 µg/kg/min or IC papaverine/adenosine).</li>
                <li>Perform pullback check for pressure-wire drift (&gt;0.02–0.03 invalidates borderline values).</li>
              </ul>
            </div>
          </div>
        )}

        {tab === 'ifr' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Validated Console iFR / NHPR Interpreter (&le;0.89 Threshold)
              </h3>
              <label className="block max-w-xs">
                <span className="text-xs font-semibold text-slate-700">
                  Console-Measured Validated iFR (0.20–1.00)
                </span>
                <input
                  type="number"
                  step="0.01"
                  value={validatedIfr}
                  onChange={(e) => setValidatedIfr(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </label>
              {ifrRes.error ? (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {ifrRes.error}
                </div>
              ) : ifrRes.data ? (
                <div className="p-4 rounded-xl bg-slate-950 text-white space-y-2">
                  <div className="text-[11px] text-slate-400 uppercase">Validated Console iFR</div>
                  <div
                    className={`text-3xl font-bold font-mono ${
                      ifrRes.data.ischaemic ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {ifrRes.data.ifr.toFixed(2)}
                  </div>
                  <div className="text-xs font-semibold text-white">
                    {ifrRes.data.clinicalCategory}
                  </div>
                  <p className="text-xs text-slate-300">{ifrRes.data.guidelineGuidance}</p>
                </div>
              ) : null}
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2 text-xs text-amber-950">
              <div className="font-bold flex items-center gap-1.5">
                <Info className="w-4 h-4 text-amber-700" /> Clinical Safeguard: True iFR vs Resting Pd/Pa
              </div>
              <p className="leading-relaxed">
                This laboratory intentionally refuses to compute &ldquo;iFR&rdquo; from arbitrary whole-cycle
                resting Pd and Pa inputs. True iFR requires dedicated diastolic wave-free period sampling
                (beginning 25% into diastole and ending 5 ms before end-diastole). Whole-cycle resting
                Pd/Pa has a different cut-off (~0.91–0.92) and is not mathematically identical to iFR.
              </p>
            </div>
          </div>
        )}

        {tab === 'cfr' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Coronary Flow Reserve (CFR) Calculator
              </h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCfrMode('thermodilution')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    cfrMode === 'thermodilution'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  Thermodilution (Tmn_rest / Tmn_hyper)
                </button>
                <button
                  type="button"
                  onClick={() => setCfrMode('flow_velocity')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    cfrMode === 'flow_velocity'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  Doppler Velocity (Flow_hyper / Flow_rest)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="grid grid-cols-2 gap-3">
                {cfrMode === 'thermodilution' ? (
                  <>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700">
                        Resting Mean Transit Time Tmn_rest (s)
                      </span>
                      <input
                        type="number"
                        step="0.01"
                        value={tmnRestSec}
                        onChange={(e) => setTmnRestSec(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700">
                        Hyperaemic Mean Transit Time Tmn_hyper (s)
                      </span>
                      <input
                        type="number"
                        step="0.01"
                        value={tmnHyperSec}
                        onChange={(e) => setTmnHyperSec(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                      />
                    </label>
                  </>
                ) : (
                  <>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700">
                        Hyperaemic APV / Flow (cm/s)
                      </span>
                      <input
                        type="number"
                        step="1"
                        value={hyperFlow}
                        onChange={(e) => setHyperFlow(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs font-semibold text-slate-700">
                        Resting APV / Flow (cm/s)
                      </span>
                      <input
                        type="number"
                        step="1"
                        value={restFlow}
                        onChange={(e) => setRestFlow(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                      />
                    </label>
                  </>
                )}
              </div>

              {cfrRes.error ? (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {cfrRes.error}
                </div>
              ) : cfrRes.data ? (
                <div className="p-4 rounded-xl bg-slate-950 text-white space-y-2">
                  <div className="text-[11px] text-slate-400 uppercase">Calculated CFR</div>
                  <div
                    className={`text-3xl font-bold font-mono ${
                      cfrRes.data.impaired ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {cfrRes.data.cfr.toFixed(2)}
                  </div>
                  <div className="text-xs font-semibold text-white">
                    {cfrRes.data.interpretation}
                  </div>
                  <p className="text-[11px] text-slate-400">{cfrRes.data.formulaUsed}</p>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {tab === 'imr' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Index of Microcirculatory Resistance (IMR)
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Hyperaemic Pd (mmHg)
                  </span>
                  <input
                    type="number"
                    value={imrPd}
                    onChange={(e) => setImrPd(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Hyperaemic Tmn (s)
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    value={imrTmn}
                    onChange={(e) => setImrTmn(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={imrUseYong}
                  onChange={(e) => setImrUseYong(e.target.checked)}
                />
                Apply Yong&apos;s Correction (required when significant epicardial stenosis is present)
              </label>
              {imrUseYong && (
                <label className="block max-w-xs">
                  <span className="text-xs font-semibold text-slate-700">
                    Hyperaemic Pa (mmHg)
                  </span>
                  <input
                    type="number"
                    value={imrPa}
                    onChange={(e) => setImrPa(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </label>
              )}
            </div>

            <div>
              {imrRes.error ? (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {imrRes.error}
                </div>
              ) : imrRes.data ? (
                <div className="p-4 rounded-xl bg-slate-950 text-white space-y-2">
                  <div className="text-[11px] text-slate-400 uppercase">
                    {imrUseYong ? "Yong's Corrected IMR" : 'Standard IMR'}
                  </div>
                  <div
                    className={`text-3xl font-bold font-mono ${
                      imrRes.data.elevated ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {imrRes.data.imr.toFixed(1)} U
                  </div>
                  <div className="text-xs font-semibold text-white">
                    {imrRes.data.interpretation}
                  </div>
                  <p className="text-[11px] text-slate-400">{imrRes.data.formulaUsed}</p>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>

      {/* Constructed Worked Presets */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <FlaskConical className="w-5 h-5 text-rose-700" />
          <h3 className="text-base font-bold text-slate-900">
            Worked Constructed Numerical Scenarios
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {CONSTRUCTED_ANGIO_CALCULATION_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-1.5"
            >
              <div className="font-bold text-slate-900">{preset.title}</div>
              <p className="text-slate-600 leading-relaxed">{preset.clinicalStem}</p>
              <div className="text-emerald-800 font-semibold flex items-center gap-1 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                {preset.expectedSummary}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Guideline Coronary Physiology Pathways */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CORONARY_PHYSIOLOGY_PATHWAYS.map((pathway) => (
          <div key={pathway.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                <Activity className="w-4 h-4" /> {pathway.title}
              </span>
              <span className="text-[11px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                {pathway.threshold}
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{pathway.mechanism}</p>
            <div className="text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
              <strong>Guideline Application:</strong> {pathway.clinicalApplication}
            </div>
            <div className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg p-2.5">
              <strong>Key Pitfall:</strong> {pathway.pitfall}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
