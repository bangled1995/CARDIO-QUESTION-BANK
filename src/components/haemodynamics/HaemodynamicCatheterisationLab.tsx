import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { RHC_AND_WEDGE_MODULES } from '../../data/haemodynamicsCurriculum';

interface HaemodynamicCatheterisationLabProps {
  mode: 'rhc' | 'lhc';
}

export const HaemodynamicCatheterisationLab: React.FC<HaemodynamicCatheterisationLabProps> = ({
  mode,
}) => {
  // Interactive Wedge Quality Verification Checklist (RHC mode)
  const [wedgeChecks, setWedgeChecks] = useState({
    westZone3: true,
    meanLowerThanMpap: true,
    atrialAVWaves: true,
    respiratoryVariation: true,
    noOverwedgeDrift: true,
    oximetryConfirmed: false,
  });

  const requiredChecksMet =
    wedgeChecks.westZone3 &&
    wedgeChecks.meanLowerThanMpap &&
    wedgeChecks.atrialAVWaves &&
    wedgeChecks.respiratoryVariation &&
    wedgeChecks.noOverwedgeDrift;

  if (mode === 'rhc') {
    return (
      <div className="space-y-6">
        {/* RHC Core Modules */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {RHC_AND_WEDGE_MODULES.map((mod) => (
            <article
              key={mod.id}
              className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
                {mod.category}
              </div>
              <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
                {mod.title}
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {mod.keyPrinciples.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
              <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200">
                <div className="font-semibold">Procedural Pitfalls &amp; Complications</div>
                <ul className="mt-1 space-y-1 text-[11px]">
                  {mod.commonPitfalls.map((pit) => (
                    <li key={pit}>• {pit}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
                <span className="font-semibold text-[#0B1F3A] dark:text-white">Pearl:</span>{' '}
                {mod.clinicalPearl}
              </div>
            </article>
          ))}
        </section>

        {/* Interactive PAWP Validity Verification Gate */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            Interactive Pulmonary Artery Wedge Pressure (PAWP) Quality Audit
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Verify all physiological and technical criteria before accepting a PAWP value for
            pulmonary hypertension classification (2022 ESC/ERS &amp; 7th WSPH 2024).
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {(
              [
                ['westZone3', 'Catheter tip confirmed in West Lung Zone 3 (below LA level, Pa > Pv > PA)'],
                ['meanLowerThanMpap', 'Mean PAWP is strictly lower than mean PA pressure (mPAP)'],
                ['atrialAVWaves', 'Clear atrial a and v waveforms visible (not hybrid PA arterial trace)'],
                ['respiratoryVariation', 'Appropriate respiratory pressure variation observed'],
                ['noOverwedgeDrift', 'No continuous upward pressure drift (over-wedging excluded)'],
                ['oximetryConfirmed', 'Optional gold-standard: Wedge blood gas O2 saturation ≥90–95%'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex min-h-[48px] items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs cursor-pointer dark:border-slate-800 dark:bg-slate-900/50"
              >
                <input
                  type="checkbox"
                  checked={wedgeChecks[key]}
                  onChange={(e) =>
                    setWedgeChecks((prev) => ({ ...prev, [key]: e.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 accent-[#0B1F3A]"
                />
                <span className="leading-snug text-slate-700 dark:text-slate-300">{label}</span>
              </label>
            ))}
          </div>

          <div
            className={`mt-4 flex items-start gap-2.5 rounded-lg border p-3.5 text-xs ${
              requiredChecksMet
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                : 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
            }`}
          >
            {requiredChecksMet ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9F1239]" />
            )}
            <div>
              <div className="font-semibold">
                {requiredChecksMet
                  ? 'PAWP Tracing Meets Core Validity Criteria'
                  : 'PAWP Validity NOT Confirmed — Do NOT Classify Pulmonary Hypertension Yet'}
              </div>
              <p className="mt-0.5 text-[11px]">
                {requiredChecksMet
                  ? wedgeChecks.oximetryConfirmed
                    ? 'All 5 mandatory technical criteria plus wedge oximetry confirmation satisfied.'
                    : 'Core criteria met. If PAWP is borderline (13–17 mmHg) or discordant with clinical suspicion, verify with wedge blood gas oximetry or direct LVEDP measurement (noting PAWP ≠ LVEDP in MS/MR/stiff LA).'
                  : 'Deflate balloon, reposition catheter in a lower-lobe West Zone 3 vessel, re-zero at mid-thoracic level, and repeat wedge measurement.'}
              </p>
            </div>
          </div>
        </section>

        {/* Chamber Progression Reference Table */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] overflow-x-auto">
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            Right Heart Catheterisation Chamber Progression &amp; Normal Reference Ranges
          </h3>
          <table className="mt-3 w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Chamber / Site</th>
                <th className="py-2 pr-3">Normal Pressure (mmHg)</th>
                <th className="py-2 pr-3">Normal O2 Sat</th>
                <th className="py-2">Key Diagnostic Recognition Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
              <tr>
                <td className="py-2.5 pr-3 font-semibold text-[#0B1F3A] dark:text-white">Right Atrium (RA)</td>
                <td className="py-2.5 pr-3 font-mono">Mean 2–6 (a 2–8, v 2–7)</td>
                <td className="py-2.5 pr-3 font-mono">68–75%</td>
                <td className="py-2.5">a wave follows P wave; x descent during systole; check for Kussmaul or giant c-v wave.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-semibold text-[#0B1F3A] dark:text-white">Right Ventricle (RV)</td>
                <td className="py-2.5 pr-3 font-mono">18–25 / 2–6 (RVEDP)</td>
                <td className="py-2.5 pr-3 font-mono">68–75%</td>
                <td className="py-2.5">Rapid diastolic drop near 0 mmHg; check RV–PA systolic gradient on pullback if PS suspected.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-semibold text-[#0B1F3A] dark:text-white">Pulmonary Artery (PA)</td>
                <td className="py-2.5 pr-3 font-mono">18–25 / 8–12 (mPAP 10–20)</td>
                <td className="py-2.5 pr-3 font-mono">68–75% (SvO2)</td>
                <td className="py-2.5">Diastolic step-up &amp; dicrotic notch confirm pulmonic valve crossing; true mixed venous O2 site.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-semibold text-[#0B1F3A] dark:text-white">PA Wedge (PAWP)</td>
                <td className="py-2.5 pr-3 font-mono">Mean 6–12 (normal ≤15)</td>
                <td className="py-2.5 pr-3 font-mono">≥90–95% (wedge gas)</td>
                <td className="py-2.5">Damped LA tracing delayed 50–100 ms after ECG; must sit in West Zone 3 with clear a/v waves.</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    );
  }

  // LEFT HEART CATHETERISATION MODE
  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Left Heart Catheterisation
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Retrograde LV Crossing, Direct LA Transseptal Access &amp; LVEDP Measurement
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              • <strong>LVEDP timing:</strong> Measure at the post-a-wave inflection point (Z-point / onset of rapid LV isovolumetric systolic upstroke, coinciding with the ECG R-wave peak), at end-expiration. Normal: 6–12 mmHg.
            </li>
            <li>
              • <strong>Simultaneous LV–Ao gradients:</strong> Preferred over single-catheter pullback for aortic stenosis and dynamic LVOT obstruction (uses dual-lumen Langston catheter, radial + femoral access, or pressure wire in LV + catheter in ascending Ao).
            </li>
            <li>
              • <strong>Transseptal direct LA pressure:</strong> Indicated when PAWP is unreliable (mitral stenosis with severe PH, mechanical aortic valve prohibiting retrograde LV crossing, or discordant transmitral gradient assessment).
            </li>
            <li>
              • <strong>Mechanical aortic valve safety:</strong> NEVER cross a mechanical prosthetic aortic valve retrogradely with a catheter (risk of catastrophic leaflet entrapment/embolisation); use transseptal puncture or LV apical access if direct LV pressure is essential.
            </li>
          </ul>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Measurement Accuracy &amp; Pitfalls
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Simultaneous vs Pullback Gradients &amp; Peripheral Pressure Amplification
          </h3>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              • <strong>Peripheral arterial amplification:</strong> As the arterial pulse wave travels from ascending aorta to femoral or radial artery, reflected waves increase systolic peak pressure (+10–25 mmHg) and delay wave arrival while MAP remains similar.
            </li>
            <li>
              • <strong>False-low AS gradient pitfall:</strong> Comparing LV systolic pressure against an UNCORRECTED femoral sheath pressure (which has higher systolic amplification and phase delay) artificially UNDERESTIMATES the true LV–ascending Ao gradient! Always align tracings or measure central ascending aortic pressure.
            </li>
            <li>
              • <strong>Pullback limitations:</strong> Single-catheter LV→Ao pullback cannot accurately quantify mean gradient in atrial fibrillation, irregular rhythms, variable stroke volume, or dynamic HOCM obstruction (where Brockenbrough–Braunwald–Morrow requires simultaneous LV + Ao recording).
            </li>
            <li>
              • <strong>Carabello sign:</strong> In critical aortic stenosis (AVA &lt;0.6 cm²), a 7–8 Fr catheter positioned across the stenotic orifice can further obstruct flow, causing peripheral aortic pressure to RISE by ≥5 mmHg upon catheter pullback into the aorta.
            </li>
          </ul>
        </article>
      </section>

      <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <div className="font-semibold">
              Invasive Peak-to-Peak Gradient vs Doppler Peak Instantaneous Gradient vs Mean Gradient
            </div>
            <p className="mt-1 leading-relaxed">
              Invasive peak-to-peak gradient compares two non-simultaneous peaks (LV peak minus later aortic peak) and is ALWAYS numerically smaller than the peak instantaneous Doppler gradient (which captures maximum simultaneous ΔP) and must NEVER be entered into the Gorlin equation (which requires the integrated MEAN systolic gradient).
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-[#0B1F3A] dark:text-rose-400" />
          <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-bold text-[#0B1F3A] dark:text-white">
            When PAWP and LVEDP Diverge — Mandatory Specialist Differential
          </h3>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="font-semibold text-[#0B1F3A] dark:text-white">PAWP &gt; LVEDP</div>
            <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-300">
              <li>• Mitral stenosis (diastolic LA–LV transmitral gradient)</li>
              <li>• Severe mitral regurgitation (giant systolic v wave elevates mean PAWP above end-diastolic LVEDP)</li>
              <li>• Stiff left atrial syndrome / pulmonary vein stenosis / PVOD</li>
              <li>• Technical: under-wedging, over-wedging, or high PEEP / West Zone 1–2 placement</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="font-semibold text-[#0B1F3A] dark:text-white">LVEDP &gt; PAWP</div>
            <ul className="mt-1.5 space-y-1 text-slate-600 dark:text-slate-300">
              <li>• Non-compliant LV with vigorous atrial kick (prominent late-diastolic a wave raising LVEDP above mean LA/PAWP)</li>
              <li>• Severe acute aortic regurgitation causing premature mitral valve closure</li>
              <li>• Reduced LA contractility / atrial fibrillation masking elevated LVEDP</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
