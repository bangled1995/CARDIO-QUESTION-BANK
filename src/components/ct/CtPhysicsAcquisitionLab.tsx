import React, { useMemo, useState } from 'react';
import { Activity, AlertTriangle, Cpu, Layers, Sliders } from 'lucide-react';
import {
  CT_ACQUISITION_PROTOCOLS,
  CT_ARTEFACT_LIBRARY,
  CT_DISPLAY_WINDOW_PRESETS,
} from '../../data/ctCurriculum';
import type { CtAcquisitionModeCode } from '../../types/ct';

export const CtPhysicsAcquisitionLab: React.FC = () => {
  const [selectedMode, setSelectedMode] = useState<CtAcquisitionModeCode>('PROSPECTIVE_ECG_AXIAL');
  const [heartRate, setHeartRate] = useState<number>(62);
  const [bmi, setBmi] = useState<number>(26);
  const [irregularRhythm, setIrregularRhythm] = useState<boolean>(false);
  const [need4dValves, setNeed4dValves] = useState<boolean>(false);

  const selectedProtocol = useMemo(
    () => CT_ACQUISITION_PROTOCOLS.find((p) => p.code === selectedMode) || CT_ACQUISITION_PROTOCOLS[0],
    [selectedMode]
  );

  const protocolRecommendation = useMemo(() => {
    const kVp =
      bmi < 22 ? '80 kVp (boosts iodine K-edge contrast & minimises dose)' :
      bmi <= 29 ? '100 kVp (optimal dose-to-contrast balance for CCTA)' :
      '120 kVp (maintains diagnostic photon penetration in high BMI)';

    if (need4dValves) {
      return {
        mode: 'Retrospective ECG-Gated Helical (with ECG-pulsed mA modulation)',
        phase: 'Full R-R multiphasic (0%–90% in 5%–10% steps; systolic 30%–40% for TAVI annulus)',
        kVp,
        rationale:
          '4D leaflet motion, HALT, or TAVI systolic annulus sizing requires multiphasic coverage across systole and diastole.',
      };
    }
    if (irregularRhythm || heartRate > 72) {
      return {
        mode: 'Retrospective ECG-Gated Helical with ECG editing (or Wide-Padding End-Systolic Prospective)',
        phase: 'End-systolic window (35%–45% R-R) — diastasis shortens markedly above 72 bpm',
        kVp,
        rationale:
          'At higher or irregular heart rates, mid-diastolic 75% reconstruction risks severe mid-RCA motion blurring; systolic reconstruction and ECG editing rescue diagnostic quality.',
      };
    }
    if (heartRate <= 58) {
      return {
        mode: 'High-Pitch Dual-Source Helical ("Flash") or Prospective ECG-Triggered Axial',
        phase: 'Mid-diastole (70%–75% R-R)',
        kVp,
        rationale:
          'Regular low heart rate (<60 bpm) enables single-beat high-pitch or step-and-shoot prospective axial acquisition at ~0.5–3 mSv.',
      };
    }
    return {
      mode: 'Prospective ECG-Triggered Axial (Step-and-Shoot)',
      phase: 'Mid-diastole (70%–80% R-R with minimal padding)',
      kVp,
      rationale:
        'Workhorse low-dose CCTA mode for stable sinus rhythm around 60–65 bpm.',
    };
  }, [bmi, heartRate, irregularRhythm, need4dValves]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 mb-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              CT Physics, ECG Gating & Acquisition Protocol Laboratory
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Interactive deterministic acquisition selector covering temporal resolution, tube potential (kVp), ECG-gating trade-offs, HU display presets, and artefact mitigation (SCCT 2018 / 2021).
            </p>
          </div>
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Educational Protocol Simulator
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive patient parameters */}
          <div className="lg:col-span-5 space-y-4 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              Patient & Scan Parameters
            </h3>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>Heart Rate</span>
                <span className="tabular-nums font-semibold">{heartRate} bpm</span>
              </div>
              <input
                type="range"
                min={45}
                max={105}
                value={heartRate}
                onChange={(e) => setHeartRate(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                <span>Body Mass Index (BMI)</span>
                <span className="tabular-nums font-semibold">{bmi} kg/m²</span>
              </div>
              <input
                type="range"
                min={18}
                max={42}
                value={bmi}
                onChange={(e) => setBmi(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={irregularRhythm}
                  onChange={(e) => setIrregularRhythm(e.target.checked)}
                  className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <span>Atrial fibrillation or frequent PVCs / ectopy</span>
              </label>
              <label className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={need4dValves}
                  onChange={(e) => setNeed4dValves(e.target.checked)}
                  className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <span>Requires 4D valve motion / TAVI systolic root / LV function</span>
              </label>
            </div>
          </div>

          {/* Deterministic recommendation */}
          <div className="lg:col-span-7 space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              Recommended Acquisition Strategy
            </div>
            <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {protocolRecommendation.mode}
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Target Cardiac Phase</dt>
                <dd className="text-slate-900 dark:text-slate-100 font-medium mt-0.5">
                  {protocolRecommendation.phase}
                </dd>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">BMI-Adapted Tube Voltage</dt>
                <dd className="text-slate-900 dark:text-slate-100 font-medium mt-0.5">
                  {protocolRecommendation.kVp}
                </dd>
              </div>
            </dl>
            <p className="text-sm text-slate-600 dark:text-slate-300 pt-1">
              {protocolRecommendation.rationale}
            </p>
            <div className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg p-3">
              Agatston CAC Calibration Rule: Standard non-contrast coronary calcium scoring must remain fixed at <strong>120 kVp</strong> and <strong>3.0 mm</strong> non-overlapping slices regardless of BMI-adapted CCTA kVp selection.
            </div>
          </div>
        </div>
      </div>

      {/* Acquisition Mode Reference */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-4">
          <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          Cardiac CT Acquisition Modes & Hardware Physics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          <div className="md:col-span-5 space-y-1.5">
            {CT_ACQUISITION_PROTOCOLS.map((proto) => (
              <button
                key={proto.code}
                type="button"
                onClick={() => setSelectedMode(proto.code)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors ${
                  selectedMode === proto.code
                    ? 'bg-sky-50 dark:bg-sky-950/50 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100 font-medium'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span>{proto.name}</span>
                  <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {proto.typicalDoseMsv}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="md:col-span-7 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg p-5 space-y-3">
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {selectedProtocol.name}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">ECG Gating Mechanics</div>
                <div className="text-slate-800 dark:text-slate-200 mt-0.5">{selectedProtocol.ecgGating}</div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Typical Effective Dose</div>
                <div className="text-slate-800 dark:text-slate-200 font-semibold tabular-nums mt-0.5">
                  {selectedProtocol.typicalDoseMsv}
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Heart Rate & Rhythm Target</div>
                <div className="text-slate-800 dark:text-slate-200 mt-0.5">{selectedProtocol.heartRateRequirement}</div>
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Primary Clinical Indication</div>
                <div className="text-slate-800 dark:text-slate-200 mt-0.5">{selectedProtocol.primaryClinicalUse}</div>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-sm">
              <span className="font-medium text-slate-700 dark:text-slate-300">Key Limitation: </span>
              <span className="text-slate-600 dark:text-slate-400">{selectedProtocol.keyLimitation}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Window/Level & Artefact Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-3">
            <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            Standard Cardiac CT Window / Level Presets
          </h3>
          <div className="space-y-3">
            {CT_DISPLAY_WINDOW_PRESETS.map((preset) => (
              <div
                key={preset.id}
                className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {preset.label}
                  </span>
                  <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    W {preset.typicalWidthHu} / L {preset.typicalLevelHu} HU
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  {preset.clinicalPurpose}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            High-Yield Cardiac CT Artefacts & Mitigation
          </h3>
          <div className="space-y-3">
            {CT_ARTEFACT_LIBRARY.map((art) => (
              <div
                key={art.id}
                className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800"
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {art.name}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  <strong>Appearance:</strong> {art.visualAppearance}
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                  <strong>Mitigation:</strong> {art.clinicalMitigation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
