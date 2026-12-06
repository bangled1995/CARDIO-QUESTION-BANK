import React, { useMemo, useState } from 'react';
import { AlertCircle, Calculator, Eye, Layers, Microscope, ShieldCheck } from 'lucide-react';
import {
  IVUS_CURRICULUM_MODULES,
  OCT_CURRICULUM_MODULES,
} from '../../data/angioCurriculum';
import {
  calculateIvusPlaqueBurden,
  calculateStentExpansion,
} from '../../utils/angioCalculations';
import { ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE } from '../../types/angiography';

export const IvusOctLearningCentre: React.FC = () => {
  const [eemMm2, setEemMm2] = useState('16.0');
  const [lumenMm2, setLumenMm2] = useState('3.6');
  const [msaMm2, setMsaMm2] = useState('5.1');
  const [refLumenMm2, setRefLumenMm2] = useState('7.5');

  const plaqueRes = useMemo(() => {
    try {
      return {
        data: calculateIvusPlaqueBurden({
          eemAreaMm2: Number(eemMm2),
          lumenAreaMm2: Number(lumenMm2),
        }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [eemMm2, lumenMm2]);

  const expansionRes = useMemo(() => {
    try {
      return {
        data: calculateStentExpansion({
          msaMm2: Number(msaMm2),
          referenceLumenAreaMm2: Number(refLumenMm2),
        }),
        error: null,
      };
    } catch (e) {
      return { data: null, error: e instanceof Error ? e.message : 'Invalid input' };
    }
  }, [msaMm2, refLumenMm2]);

  return (
    <div className="space-y-6">
      {/* Honest 0 Authentic IVUS/OCT Media Notice */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 space-y-1">
          <div className="font-bold uppercase tracking-wide">
            Authentic Clinical IVUS &amp; OCT Media Availability: 0 IVUS · 0 OCT Imported
          </div>
          <p>
            No verified open-licensed clinical IVUS or OCT pullbacks are currently imported into this
            pilot build. Below are clean schematic vector cross-sections (strictly labelled as schematic),
            EAPCI consensus curriculum modules, and deterministic quantitative calculation laboratories
            using constructed numerical inputs.
          </p>
        </div>
      </div>

      {/* Schematic Cross-Section Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 text-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              IVUS Cross-Section
            </span>
            <span
              data-testid="ivus-provenance-label"
              className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-700/70 text-[10px] font-semibold text-amber-200"
            >
              Schematic
            </span>
          </div>
          <svg viewBox="0 0 280 200" className="w-full max-w-[280px] mx-auto">
            <circle cx="140" cy="100" r="78" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 3" />
            <circle cx="140" cy="100" r="64" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
            <ellipse cx="148" cy="102" rx="34" ry="28" fill="#020617" stroke="#f43f5e" strokeWidth="2.5" />
            <circle cx="148" cy="102" r="5" fill="#facc15" />
            <text x="140" y="18" textAnchor="middle" fill="#38bdf8" fontSize="9">EEM (External Elastic Membrane)</text>
            <text x="148" y="106" textAnchor="middle" fill="#fda4af" fontSize="9">Lumen</text>
            <text x="68" y="102" textAnchor="middle" fill="#e2e8f0" fontSize="8">Plaque+Media</text>
          </svg>
          <p className="text-xs text-slate-300 mt-2">
            <strong>Strengths:</strong> Deep penetration (4–8 mm), sees full EEM even behind thick lipid plaque,
            no contrast flush required (ideal for aorto-ostial LMCA &amp; CKD). Axial resolution ~100–150 µm.
          </p>
        </div>

        <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 text-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              OCT Cross-Section
            </span>
            <span
              data-testid="oct-provenance-label"
              className="px-2 py-0.5 rounded bg-amber-950/90 border border-amber-700/70 text-[10px] font-semibold text-amber-200"
            >
              Schematic
            </span>
          </div>
          <svg viewBox="0 0 280 200" className="w-full max-w-[280px] mx-auto">
            <circle cx="140" cy="100" r="74" fill="#1c1917" stroke="#f59e0b" strokeWidth="2" />
            <path d="M 105 42 A 64 64 0 0 1 198 118" fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
            <circle cx="140" cy="100" r="36" fill="#09090b" stroke="#fbbf24" strokeWidth="2" />
            {/* Stent struts */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x = 140 + Math.cos(rad) * 38;
              const y = 100 + Math.sin(rad) * 38;
              return <rect key={deg} x={x - 2.5} y={y - 2.5} width="5" height="5" fill="#fef08a" />;
            })}
            <text x="140" y="18" textAnchor="middle" fill="#fbbf24" fontSize="9">Sharp-Bordered Calcium &amp; Stent Struts</text>
            <text x="140" y="104" textAnchor="middle" fill="#fde68a" fontSize="9">Cleared Lumen</text>
          </svg>
          <p className="text-xs text-slate-300 mt-2">
            <strong>Strengths:</strong> Ultra-high axial resolution (10–20 µm), penetrates calcium to measure
            exact thickness (rule of 5s), superior for thin-cap fibroatheroma, plaque rupture vs erosion,
            thrombus, and stent strut apposition/edge dissection. Requires blood clearance (contrast flush).
          </p>
        </div>
      </div>

      {/* Quantitative IVUS / OCT Calculators */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-rose-700" />
            <h3 className="text-base font-bold text-slate-900">
              Intracoronary Imaging Quantitative Calculators
            </h3>
          </div>
          <span className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded">
            Constructed numerical inputs only
          </span>
        </div>
        <p className="text-xs text-slate-500">{ANGIO_CONSTRUCTED_NUMERICAL_DISCLOSURE}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* IVUS Plaque Burden */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">
              IVUS Plaque Burden = ((EEM − Lumen) / EEM) × 100
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">EEM Area (mm²)</span>
                <input
                  type="number"
                  step="0.1"
                  value={eemMm2}
                  onChange={(e) => setEemMm2(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Lumen Area (mm²)</span>
                <input
                  type="number"
                  step="0.1"
                  value={lumenMm2}
                  onChange={(e) => setLumenMm2(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </label>
            </div>
            {plaqueRes.error ? (
              <div className="text-xs text-rose-700">{plaqueRes.error}</div>
            ) : plaqueRes.data ? (
              <div className="p-3.5 rounded-lg bg-slate-950 text-white space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Plaque + Media Area</span>
                  <span className="font-mono font-bold text-sky-300">
                    {plaqueRes.data.plaquePlusMediaAreaMm2.toFixed(2)} mm²
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Plaque Burden</span>
                  <span className="text-xl font-mono font-bold text-rose-400">
                    {plaqueRes.data.plaqueBurdenPct.toFixed(1)}%
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 pt-1 border-t border-slate-800">
                  {plaqueRes.data.landingZoneAssessment}
                </div>
              </div>
            ) : null}
          </div>

          {/* Post-PCI Stent Expansion */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <h4 className="text-sm font-bold text-slate-900">
              Relative Stent Expansion = (MSA / Mean Reference Lumen) × 100
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Minimum Stent Area (mm²)</span>
                <input
                  type="number"
                  step="0.1"
                  value={msaMm2}
                  onChange={(e) => setMsaMm2(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">
                  Average Reference Lumen Area (mm²)
                </span>
                <input
                  type="number"
                  step="0.1"
                  value={refLumenMm2}
                  onChange={(e) => setRefLumenMm2(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </label>
            </div>
            {expansionRes.error ? (
              <div className="text-xs text-rose-700">{expansionRes.error}</div>
            ) : expansionRes.data ? (
              <div className="p-3.5 rounded-lg bg-slate-950 text-white space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Relative Stent Expansion</span>
                  <span
                    className={`text-xl font-mono font-bold ${
                      expansionRes.data.meetsEapciOptimalTarget
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {expansionRes.data.expansionPct.toFixed(1)}%
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 pt-1 border-t border-slate-800">
                  {expansionRes.data.assessment}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* IVUS & OCT Curriculum Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-700" />
            <h3 className="text-base font-bold text-slate-900">
              IVUS Core Interpretation Curriculum
            </h3>
          </div>
          {IVUS_CURRICULUM_MODULES.map((m) => (
            <div key={m.id} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">{m.title}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{m.summary}</p>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-0.5">
                {m.keyCriteria.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="text-[11px] text-sky-900 font-semibold pt-1">
                Clinical Decision Anchor: {m.clinicalAction}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Microscope className="w-5 h-5 text-amber-700" />
            <h3 className="text-base font-bold text-slate-900">
              OCT Core Interpretation Curriculum
            </h3>
          </div>
          {OCT_CURRICULUM_MODULES.map((m) => (
            <div key={m.id} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">{m.title}</div>
              <p className="text-xs text-slate-700 leading-relaxed">{m.summary}</p>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-0.5">
                {m.keyCriteria.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="text-[11px] text-amber-900 font-semibold pt-1">
                Clinical Decision Anchor: {m.clinicalAction}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* IVUS vs OCT Quick Selection Matrix */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center gap-2 mb-3">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          <h3 className="text-base font-bold text-slate-900">
            Modality Selection Matrix: IVUS vs OCT (EAPCI Consensus)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase">
                <th className="py-2 pr-4">Clinical Scenario</th>
                <th className="py-2 pr-4">Preferred Modality</th>
                <th className="py-2">Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Aorto-ostial LMCA / Large Vessel (&gt;4.5 mm)</td>
                <td className="py-2.5 pr-4 text-sky-700 font-bold">IVUS</td>
                <td className="py-2.5">No blood-clearance flush needed; deeper penetration captures full EEM.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Advanced CKD (eGFR &lt;30 mL/min)</td>
                <td className="py-2.5 pr-4 text-sky-700 font-bold">IVUS</td>
                <td className="py-2.5">Zero additional iodinated contrast required for pullback.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Ambiguous ACS Culprit (Rupture vs Erosion vs Calcified Nodule)</td>
                <td className="py-2.5 pr-4 text-amber-700 font-bold">OCT</td>
                <td className="py-2.5">10–20 µm resolution resolves fibrous cap discontinuity, intact-cap erosion, and red vs white thrombus.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Severe Calcification (Calcium Thickness &amp; Fracture Assessment)</td>
                <td className="py-2.5 pr-4 text-amber-700 font-bold">OCT</td>
                <td className="py-2.5">Near-infrared light penetrates calcium without acoustic shadowing (Rule of 5s: &gt;0.5 mm thick, &gt;5 mm long, &gt;180° arc).</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-semibold">Stent Failure / Late Thrombosis Mechanism</td>
                <td className="py-2.5 pr-4 text-amber-700 font-bold">OCT (or IVUS)</td>
                <td className="py-2.5">OCT uniquely identifies neoatherosclerosis, uncovered struts, and micro-malapposition.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
