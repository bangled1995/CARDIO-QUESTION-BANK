import React, { useState } from 'react';
import { Activity, AlertTriangle, Gauge, Info } from 'lucide-react';
import {
  TRANSDUCER_QUALITY_MODULES,
  WAVEFORM_MORPHOLOGY_GUIDE,
} from '../../data/haemodynamicsCurriculum';
import { InteractiveHaemodynamicViewer } from './InteractiveHaemodynamicViewer';
import type { SchematicWaveformId } from '../../utils/haemodynamicWaveforms';

export const HaemodynamicWaveformLab: React.FC = () => {
  // Interactive Hydrostatic Zeroing Offset Calculator (10 cm = 7.35 mmHg)
  const [truePawpMmHg, setTruePawpMmHg] = useState(14);
  const [transducerOffsetCm, setTransducerOffsetCm] = useState(-6); // negative = below phlebostatic axis -> falsely HIGH
  const [selectedDemo, setSelectedDemo] = useState<SchematicWaveformId>('overdamped_arterial');

  // If transducer is BELOW phlebostatic axis (offset < 0), pressure reads HIGHER by |offset| * 0.7355 mmHg
  const hydrostaticErrorMmHg = -transducerOffsetCm * 0.7355;
  const displayedPawpMmHg = truePawpMmHg + hydrostaticErrorMmHg;
  const crossesPhBoundary =
    (truePawpMmHg <= 15 && displayedPawpMmHg > 15) ||
    (truePawpMmHg > 15 && displayedPawpMmHg <= 15);

  return (
    <div className="space-y-6">
      {/* Interactive Waveform Viewer */}
      <InteractiveHaemodynamicViewer
        initialMode="schematic"
        initialSchematicId={selectedDemo}
      />

      {/* Quick Teaching Presets for Damping & Waveform Pathologies */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
          Fast-Flush Square-Wave Damping &amp; Pathology Quick Presets
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Switch the schematic polygraph above directly to inspect damping artefacts, giant waves, or classic pressure morphologies.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              { id: 'normal_rhc_series', label: 'Normal RHC Series' },
              { id: 'overdamped_arterial', label: 'Overdamped Fast-Flush (0 Rings)' },
              { id: 'underdamped_arterial', label: 'Underdamped Fast-Flush (>2 Rings)' },
              { id: 'large_ra_v_wave_tr', label: 'Severe TR — RA c-v Wave' },
              { id: 'cannon_a_waves_av_dissoc', label: 'Cannon a Waves (AV Dissoc)' },
              { id: 'severe_mr_pawp_v_wave', label: 'Severe MR — Giant PAWP v Wave' },
              { id: 'dynamic_lvot_hocm_bbm', label: 'HOCM — BBM Sign' },
            ] as Array<{ id: SchematicWaveformId; label: string }>
          ).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSelectedDemo(preset.id)}
              className={`min-h-[40px] rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                selectedDemo === preset.id
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-600 dark:bg-rose-700'
                  : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Transducer Zeroing & Hydrostatic Error Simulator */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-[#9F1239]" />
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            Transducer Reference Level &amp; Hydrostatic Error Simulator
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          Demonstrates how vertical transducer misplacement relative to the phlebostatic axis (mid-thoracic level)
          introduces ~0.74 mmHg error per cm (~7.4 mmHg per 10 cm) and can misclassify pulmonary hypertension.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex justify-between font-semibold">
              <span>True Mid-Thoracic PAWP</span>
              <span className="font-mono text-[#0B1F3A] dark:text-white">{truePawpMmHg} mmHg</span>
            </div>
            <input
              type="range"
              min={6}
              max={24}
              value={truePawpMmHg}
              onChange={(e) => setTruePawpMmHg(Number(e.target.value))}
              className="mt-2 w-full accent-[#0B1F3A]"
            />
          </label>

          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/50">
            <div className="flex justify-between font-semibold">
              <span>Transducer Height Offset</span>
              <span className="font-mono text-[#9F1239] dark:text-rose-400">
                {transducerOffsetCm === 0
                  ? '0 cm (Level)'
                  : transducerOffsetCm > 0
                    ? `+${transducerOffsetCm} cm (TOO HIGH)`
                    : `${transducerOffsetCm} cm (TOO LOW)`}
              </span>
            </div>
            <input
              type="range"
              min={-15}
              max={15}
              value={transducerOffsetCm}
              onChange={(e) => setTransducerOffsetCm(Number(e.target.value))}
              className="mt-2 w-full accent-[#9F1239]"
            />
          </label>

          <div
            className={`rounded-lg border p-3.5 text-xs ${
              crossesPhBoundary
                ? 'border-rose-300 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/40'
                : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50'
            }`}
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Monitor Displayed PAWP
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
              {displayedPawpMmHg.toFixed(1)} mmHg
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300">
              Hydrostatic bias: {hydrostaticErrorMmHg >= 0 ? '+' : ''}
              {hydrostaticErrorMmHg.toFixed(1)} mmHg
            </div>
            {crossesPhBoundary && (
              <div className="mt-1.5 flex items-center gap-1 font-semibold text-[#9F1239] dark:text-rose-400">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>Crossed 15 mmHg PH threshold — misclassifies Pre- vs Post-capillary PH!</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Chamber-by-Chamber Waveform Morphology Reference */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#0B1F3A] dark:text-rose-400" />
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            Intracardiac &amp; Vascular Pressure Waveform Morphology Atlas
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {WAVEFORM_MORPHOLOGY_GUIDE.map((item) => (
            <article
              key={item.chamber}
              className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#0B1F3A] dark:text-white">
                  {item.chamber}
                </h4>
                <span className="font-mono text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                  {item.normalRange}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">{item.components}</p>
              <ul className="mt-2 space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                {item.pathologies.map((p) => (
                  <li key={p} className="leading-relaxed">
                    • {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Transducer Quality & Respiratory Timing Principles */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {TRANSDUCER_QUALITY_MODULES.map((mod) => (
          <article
            key={mod.id}
            className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]"
          >
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              {mod.category}
            </div>
            <h4 className="mt-1 font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
              {mod.title}
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {mod.keyPrinciples.map((kp) => (
                <li key={kp} className="leading-relaxed">
                  • {kp}
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-[11px] text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
              <div className="flex items-center gap-1 font-semibold">
                <Info className="h-3.5 w-3.5" />
                <span>Clinical Pearl</span>
              </div>
              <p className="mt-0.5 leading-relaxed">{mod.clinicalPearl}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
