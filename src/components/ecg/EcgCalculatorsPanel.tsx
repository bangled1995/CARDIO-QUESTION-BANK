import React, { useMemo, useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import type { EcgCaliperResult } from '../../types/ecg';
import {
  calculateAllQtcFormulas,
  calculateFrontalQrsAxis,
  calculateHeartRateFromRrMs,
} from '../../utils/ecgCalculations';

interface EcgCalculatorsPanelProps {
  latestCaliper?: EcgCaliperResult | null;
}

export const EcgCalculatorsPanel: React.FC<EcgCalculatorsPanelProps> = ({ latestCaliper }) => {
  const [rrInput, setRrInput] = useState<string>('1000');
  const [qtInput, setQtInput] = useState<string>('400');
  const [leadIInput, setLeadIInput] = useState<string>('0.866');
  const [leadAVFInput, setLeadAVFInput] = useState<string>('0.500');
  const [showEquations, setShowEquations] = useState(false);

  const applyFromCaliper = () => {
    if (!latestCaliper) return;
    if (latestCaliper.measurementType === 'rr_interval' && latestCaliper.deltaTimeMs > 0) {
      setRrInput(latestCaliper.deltaTimeMs.toFixed(1));
    } else if (latestCaliper.measurementType === 'qt_interval' && latestCaliper.deltaTimeMs > 0) {
      setQtInput(latestCaliper.deltaTimeMs.toFixed(1));
    }
  };

  const hrCalc = useMemo(() => {
    const rr = Number(rrInput);
    if (!Number.isFinite(rr) || rr <= 0) return { error: 'Enter a positive RR interval in ms.' };
    return { hrBpm: calculateHeartRateFromRrMs(rr) };
  }, [rrInput]);

  const qtcCalc = useMemo(() => {
    const rr = Number(rrInput);
    const qt = Number(qtInput);
    if (!Number.isFinite(rr) || rr <= 0 || !Number.isFinite(qt) || qt <= 0) {
      return { error: 'Enter positive QT and RR intervals in milliseconds.' };
    }
    return { result: calculateAllQtcFormulas(qt, rr) };
  }, [qtInput, rrInput]);

  const axisCalc = useMemo(() => {
    const iVal = Number(leadIInput);
    const avfVal = Number(leadAVFInput);
    if (!Number.isFinite(iVal) || !Number.isFinite(avfVal)) {
      return { error: 'Enter finite net QRS amplitudes (R − S) in mV for Lead I and aVF.' };
    }
    if (Math.abs(iVal) < 1e-6 && Math.abs(avfVal) < 1e-6) {
      return { error: 'Axis is indeterminate when both Lead I and aVF net amplitudes are 0 mV.' };
    }
    return { result: calculateFrontalQrsAxis(iVal, avfVal) };
  }, [leadAVFInput, leadIInput]);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Calculator className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
            ECG Calculation Tools
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {latestCaliper &&
            (latestCaliper.measurementType === 'rr_interval' ||
              latestCaliper.measurementType === 'qt_interval') && (
              <button
                type="button"
                onClick={applyFromCaliper}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Import {latestCaliper.measurementType === 'rr_interval' ? 'RR' : 'QT'} (
                {latestCaliper.deltaTimeMs.toFixed(0)} ms)
              </button>
            )}
          <button
            type="button"
            onClick={() => setShowEquations((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white"
          >
            <Info className="h-3.5 w-3.5" />
            <span>{showEquations ? 'Hide Formulae' : 'Formulae & Limits'}</span>
          </button>
        </div>
      </div>

      {/* Inputs: RR, QT, Lead I, aVF */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Heart Rate & QTc Block */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Heart Rate &amp; Corrected QT (QTc)
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-xs">
              <span className="text-slate-500 dark:text-slate-400">RR Interval (ms)</span>
              <input
                type="number"
                step="1"
                min="150"
                max="3000"
                value={rrInput}
                onChange={(e) => setRrInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs tabular-nums text-[#0B1F3A] dark:text-slate-100"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="text-slate-500 dark:text-slate-400">QT Interval (ms)</span>
              <input
                type="number"
                step="1"
                min="150"
                max="900"
                value={qtInput}
                onChange={(e) => setQtInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs tabular-nums text-[#0B1F3A] dark:text-slate-100"
              />
            </label>
          </div>

          {hrCalc.error || qtcCalc.error ? (
            <p className="text-xs text-[#9F1239] dark:text-rose-400">
              {hrCalc.error || qtcCalc.error}
            </p>
          ) : (
            qtcCalc.result && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Heart Rate</div>
                  <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {hrCalc.hrBpm?.toFixed(1)}{' '}
                    <span className="text-[11px] font-normal text-slate-500">bpm</span>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">QTc Bazett</div>
                  <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {qtcCalc.result.bazettMs.toFixed(1)}{' '}
                    <span className="text-[11px] font-normal text-slate-500">ms</span>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">QTc Fridericia</div>
                  <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {qtcCalc.result.fridericiaMs.toFixed(1)}{' '}
                    <span className="text-[11px] font-normal text-slate-500">ms</span>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">QTc Framingham</div>
                  <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {qtcCalc.result.framinghamMs.toFixed(1)}{' '}
                    <span className="text-[11px] font-normal text-slate-500">ms</span>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-2.5">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">QTc Hodges</div>
                  <div className="mt-0.5 font-mono text-base font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {qtcCalc.result.hodgesMs.toFixed(1)}{' '}
                    <span className="text-[11px] font-normal text-slate-500">ms</span>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* Frontal QRS Axis Block */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Frontal-Plane QRS Axis Estimation (Leads I &amp; aVF)
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Lead I Net QRS (mV)</span>
              <input
                type="number"
                step="0.05"
                value={leadIInput}
                onChange={(e) => setLeadIInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs tabular-nums text-[#0B1F3A] dark:text-slate-100"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Lead aVF Net QRS (mV)</span>
              <input
                type="number"
                step="0.05"
                value={leadAVFInput}
                onChange={(e) => setLeadAVFInput(e.target.value)}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs tabular-nums text-[#0B1F3A] dark:text-slate-100"
              />
            </label>
          </div>

          {axisCalc.error ? (
            <p className="text-xs text-[#9F1239] dark:text-rose-400">{axisCalc.error}</p>
          ) : (
            axisCalc.result && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-3.5 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Calculated Electrical Angle
                  </span>
                  <span className="font-mono text-lg font-bold tabular-nums text-[#0B1F3A] dark:text-white">
                    {axisCalc.result.axisDegrees >= 0 ? '+' : ''}
                    {axisCalc.result.axisDegrees.toFixed(1)}°
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {axisCalc.result.quadrantLabel}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {axisCalc.result.limitationNote}
                </p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Expandable Validated Equations & Clinical Limitations */}
      {showEquations && qtcCalc.result && (
        <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-2.5 text-xs">
          <p className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            Validated Equations &amp; Clinical Limitations
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {qtcCalc.result.formulaNotes.map((f) => (
              <div
                key={f.name}
                className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3"
              >
                <div className="flex items-center justify-between gap-2 font-medium text-[#0B1F3A] dark:text-slate-100">
                  <span>{f.name}</span>
                  <span className="font-mono text-[11px] text-[#9F1239] dark:text-rose-400">
                    {f.equation}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {f.limitation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2.5">
        Calculated values are mathematical aids only and do not automatically diagnose a clinical
        condition. Always integrate rhythm, QRS morphology, lead placement, and clinical context.
      </p>
    </section>
  );
};
