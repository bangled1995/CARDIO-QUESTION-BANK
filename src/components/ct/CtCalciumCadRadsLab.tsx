import React, { useMemo, useState } from 'react';
import { Calculator, Layers, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { CAD_RADS_2_REFERENCE_TABLE } from '../../data/ctCurriculum';
import {
  CT_CONSTRUCTED_NUMERICAL_DISCLOSURE,
  type CadRadsIschaemiaModifier,
} from '../../types/ct';
import {
  calculateAgatstonCalciumScore,
  calculateCadRads2Classification,
  calculateCoronaryPlaqueCharacterisation,
  CONSTRUCTED_CT_CALCULATION_PRESETS,
  type AgatstonLesionInput,
  type CoronaryVesselKey,
} from '../../utils/ctCalculations';

export const CtCalciumCadRadsLab: React.FC = () => {
  // 1. Agatston CAC state
  const [lesions, setLesions] = useState<AgatstonLesionInput[]>(
    CONSTRUCTED_CT_CALCULATION_PRESETS.agatstonModerateCase.input.lesions
  );
  const [sliceMm, setSliceMm] = useState<number>(3.0);
  const [kvp, setKvp] = useState<number>(120);

  const agatstonResult = useMemo(
    () =>
      calculateAgatstonCalciumScore({
        lesions,
        sliceThicknessMm: sliceMm,
        tubeVoltageKvp: kvp,
        isConstructedEducationalInput: true,
      }),
    [lesions, sliceMm, kvp]
  );

  // 2. CAD-RADS 2.0 state
  const [maxStenosisPct, setMaxStenosisPct] = useState<number>(60);
  const [leftMainPct, setLeftMainPct] = useState<number>(0);
  const [threeVesselGe70, setThreeVesselGe70] = useState<boolean>(false);
  const [nonDiagnostic, setNonDiagnostic] = useState<boolean>(false);
  const [cadCacScore, setCadCacScore] = useState<number>(210);
  const [cadSis, setCadSis] = useState<number>(4);
  const [hrpCount, setHrpCount] = useState<number>(2);
  const [ischaemiaMod, setIschaemiaMod] = useState<CadRadsIschaemiaModifier>('I+');
  const [hasStent, setHasStent] = useState<boolean>(false);
  const [hasGraft, setHasGraft] = useState<boolean>(false);
  const [hasException, setHasException] = useState<boolean>(false);
  const [setting, setSetting] = useState<'stable_chest_pain' | 'acute_chest_pain'>('stable_chest_pain');

  const cadRadsResult = useMemo(
    () =>
      calculateCadRads2Classification({
        maxStenosisPct,
        leftMainStenosisPct: leftMainPct,
        threeVesselObstructiveGe70: threeVesselGe70,
        nonDiagnosticObstructiveCannotBeExcluded: nonDiagnostic,
        cacAgatstonScore: cadCacScore,
        segmentInvolvementScore: cadSis,
        highRiskPlaqueFeatureCount: hrpCount,
        ischaemiaModifier: ischaemiaMod,
        hasStent,
        hasBypassGraft: hasGraft,
        hasExceptionsNonAtherosclerotic: hasException,
        presentationSetting: setting,
      }),
    [
      maxStenosisPct,
      leftMainPct,
      threeVesselGe70,
      nonDiagnostic,
      cadCacScore,
      cadSis,
      hrpCount,
      ischaemiaMod,
      hasStent,
      hasGraft,
      hasException,
      setting,
    ]
  );

  // 3. Plaque & HRP state
  const [lesionOuterMm, setLesionOuterMm] = useState<number>(4.8);
  const [refOuterMm, setRefOuterMm] = useState<number>(4.0);
  const [mldMm, setMldMm] = useState<number>(1.8);
  const [refLumenMm, setRefLumenMm] = useState<number>(3.0);
  const [meanHu, setMeanHu] = useState<number>(22);
  const [spottyCa, setSpottyCa] = useState<boolean>(true);
  const [napkinRing, setNapkinRing] = useState<boolean>(false);

  const plaqueResult = useMemo(
    () =>
      calculateCoronaryPlaqueCharacterisation({
        lesionVesselOuterDiameterMm: lesionOuterMm,
        referenceVesselOuterDiameterMm: refOuterMm,
        minimalLumenDiameterMm: mldMm,
        referenceLumenDiameterMm: refLumenMm,
        meanPlaqueAttenuationHu: meanHu,
        spottyCalcificationPresent: spottyCa,
        napkinRingSignPresent: napkinRing,
      }),
    [lesionOuterMm, refOuterMm, mldMm, refLumenMm, meanHu, spottyCa, napkinRing]
  );

  const addLesion = () => {
    setLesions((prev) => [
      ...prev,
      { id: `L${prev.length + 1}`, vessel: 'LAD', areaMm2: 10, peakHu: 220 },
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 rounded-lg px-4 py-2.5 text-xs font-medium text-sky-900 dark:text-sky-200">
        {CT_CONSTRUCTED_NUMERICAL_DISCLOSURE} Pure deterministic TypeScript engines — zero external API dependency.
      </div>

      {/* SECTION 1: COMPLETE CAD-RADS 2.0 CLASSIFICATION ENGINE */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              CAD-RADS 2.0 Classification Engine (SCCT/ACC/ACR/NASCI 2022)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Full category (`0–5, 4A, 4B, N`), plaque burden (`P0–P4`), and modifier (`HRP`, `I+/I-/I±`, `S`, `G`, `E`) engine separating classification from management guidance.
            </p>
          </div>
          <div className="text-right">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Computed Composite Score
            </div>
            <div className="text-xl font-bold font-mono text-sky-700 dark:text-sky-300">
              {cadRadsResult.formattedNotation}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Max Non-LM Stenosis (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                value={maxStenosisPct}
                onChange={(e) => setMaxStenosisPct(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Left Main Stenosis (%)</span>
              <input
                type="number"
                min={0}
                max={100}
                value={leftMainPct}
                onChange={(e) => setLeftMainPct(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Total CAC (Agatston)</span>
              <input
                type="number"
                min={0}
                value={cadCacScore}
                onChange={(e) => setCadCacScore(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Segment Involvement Score (SIS)</span>
              <input
                type="number"
                min={0}
                max={18}
                value={cadSis}
                onChange={(e) => setCadSis(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">HRP Features Present (0–4)</span>
              <input
                type="number"
                min={0}
                max={4}
                value={hrpCount}
                onChange={(e) => setHrpCount(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Ischaemia Modifier (CT-FFR / CTP)</span>
              <select
                value={ischaemiaMod}
                onChange={(e) => setIschaemiaMod(e.target.value as CadRadsIschaemiaModifier)}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-slate-900 dark:text-slate-100"
              >
                <option value="none">None performed</option>
                <option value="I+">I+ (Ischaemia positive)</option>
                <option value="I-">I- (Ischaemia negative)</option>
                <option value="I±">I± (Borderline / indeterminate)</option>
              </select>
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="font-medium text-slate-700 dark:text-slate-300">Clinical Presentation</span>
              <select
                value={setting}
                onChange={(e) => setSetting(e.target.value as 'stable_chest_pain' | 'acute_chest_pain')}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-slate-900 dark:text-slate-100"
              >
                <option value="stable_chest_pain">Stable Chest Pain</option>
                <option value="acute_chest_pain">Acute Chest Pain (ED)</option>
              </select>
            </label>

            <div className="sm:col-span-2 grid grid-cols-2 gap-2 pt-1">
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input type="checkbox" checked={threeVesselGe70} onChange={(e) => setThreeVesselGe70(e.target.checked)} />
                <span>3-Vessel ≥70% (4B)</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input type="checkbox" checked={nonDiagnostic} onChange={(e) => setNonDiagnostic(e.target.checked)} />
                <span>Non-diagnostic (N)</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input type="checkbox" checked={hasStent} onChange={(e) => setHasStent(e.target.checked)} />
                <span>Stent (S)</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input type="checkbox" checked={hasGraft} onChange={(e) => setHasGraft(e.target.checked)} />
                <span>Bypass Graft (G)</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 col-span-2">
                <input type="checkbox" checked={hasException} onChange={(e) => setHasException(e.target.checked)} />
                <span>Non-Atherosclerotic Exception (E: anomaly, aneurysm, SCAD, fistula)</span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Deterministic Classification
              </div>
              <p className="font-medium text-slate-900 dark:text-slate-100 mt-1">
                {cadRadsResult.stenosisTierDescription}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                <strong>Plaque Burden ({cadRadsResult.plaqueBurden}):</strong> {cadRadsResult.plaqueBurdenSource}
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Separate Clinical Workup Guidance
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                {cadRadsResult.furtherWorkupGuidance}
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Preventive & Risk-Factor Management
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">
                {cadRadsResult.preventiveManagementGuidance}
              </p>
            </div>

            {cadRadsResult.teachingNotes.length > 0 && (
              <div className="border-t border-slate-200 dark:border-slate-800 pt-2 space-y-1">
                {cadRadsResult.teachingNotes.map((n, i) => (
                  <p key={i} className="text-xs text-sky-800 dark:text-sky-300">
                    • {n}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Compact CAD-RADS 2.0 Reference Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3 font-semibold">Category</th>
                <th className="py-2 pr-3 font-semibold">Maximal Stenosis</th>
                <th className="py-2 pr-3 font-semibold">Interpretation</th>
                <th className="py-2 font-semibold">Typical Next Step</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {CAD_RADS_2_REFERENCE_TABLE.map((row) => (
                <tr key={row.category} className={row.category === cadRadsResult.category ? 'bg-sky-50/70 dark:bg-sky-950/30 font-medium' : ''}>
                  <td className="py-2 pr-3 font-mono font-semibold text-slate-900 dark:text-slate-100">CAD-RADS {row.category}</td>
                  <td className="py-2 pr-3 tabular-nums text-slate-700 dark:text-slate-300">{row.stenosisRange}</td>
                  <td className="py-2 pr-3 text-slate-700 dark:text-slate-300">{row.interpretation}</td>
                  <td className="py-2 text-slate-600 dark:text-slate-400">{row.typicalNextStep}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 2: AGATSTON CALCIUM SCORING + PLAQUE / HRP SIDE-BY-SIDE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Agatston CAC Lab */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-start justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                Agatston Coronary Calcium Scoring Lab
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Area (mm²) × Density Weight (130–199 ×1; 200–299 ×2; 300–399 ×3; ≥400 ×4). Excludes &lt;130 HU or &lt;1 mm².
              </p>
            </div>
            <button
              type="button"
              onClick={addLesion}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-600 text-white text-xs font-medium hover:bg-sky-700"
            >
              <Plus className="w-3.5 h-3.5" />
              Lesion
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Slice Thickness (mm)</span>
              <input
                type="number"
                step="0.5"
                value={sliceMm}
                onChange={(e) => setSliceMm(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Tube Voltage (kVp)</span>
              <input
                type="number"
                step="10"
                value={kvp}
                onChange={(e) => setKvp(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-1 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
          </div>

          {agatstonResult.calibrationWarnings.length > 0 && (
            <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
              {agatstonResult.calibrationWarnings.map((w, idx) => (
                <div key={idx}>• {w}</div>
              ))}
            </div>
          )}

          <div className="space-y-2 max-h-52 overflow-y-auto">
            {lesions.map((l, idx) => {
              const bd = agatstonResult.lesionBreakdown[idx];
              return (
                <div key={l.id} className="grid grid-cols-12 gap-2 items-center text-xs bg-slate-50 dark:bg-slate-950/60 p-2 rounded border border-slate-200 dark:border-slate-800">
                  <select
                    value={l.vessel}
                    onChange={(e) =>
                      setLesions((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, vessel: e.target.value as CoronaryVesselKey } : x))
                      )
                    }
                    className="col-span-3 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-1 text-slate-900 dark:text-slate-100"
                  >
                    <option value="LM">LM</option>
                    <option value="LAD">LAD</option>
                    <option value="LCx">LCx</option>
                    <option value="RCA">RCA</option>
                  </select>
                  <input
                    type="number"
                    min={0}
                    step="0.5"
                    value={l.areaMm2}
                    onChange={(e) =>
                      setLesions((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, areaMm2: Number(e.target.value) } : x))
                      )
                    }
                    className="col-span-3 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-1 tabular-nums text-slate-900 dark:text-slate-100"
                    title="Area (mm²)"
                  />
                  <input
                    type="number"
                    value={l.peakHu}
                    onChange={(e) =>
                      setLesions((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, peakHu: Number(e.target.value) } : x))
                      )
                    }
                    className="col-span-3 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-1.5 py-1 tabular-nums text-slate-900 dark:text-slate-100"
                    title="Peak HU"
                  />
                  <div className="col-span-2 text-right font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {bd?.included ? `${bd.lesionAgatstonScore}` : 'Excl'}
                  </div>
                  <button
                    type="button"
                    onClick={() => setLesions((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-1 text-slate-400 hover:text-rose-600"
                    title="Remove lesion"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Total Agatston Score</span>
              <span className="text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {agatstonResult.totalAgatstonScore}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs tabular-nums">
              {(['LM', 'LAD', 'LCx', 'RCA'] as const).map((v) => (
                <div key={v} className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500">{v}</div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">{agatstonResult.vesselScores[v]}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300">
              <strong>Tier:</strong> {agatstonResult.riskTier} • <strong>CAD-RADS P:</strong> {agatstonResult.cadRadsPlaqueBurdenGrade}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{agatstonResult.clinicalContextSummary}</p>
          </div>
        </div>

        {/* Coronary Plaque & HRP Lab */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400" />
              Coronary Plaque Characterisation & HRP Calculator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Computes Remodelling Index (RI ≥ 1.10), % Diameter Stenosis, HU composition, and the 4 SCCT HRP criteria (≥2 → /HRP).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Lesion Outer Diameter (mm)</span>
              <input
                type="number"
                step="0.1"
                value={lesionOuterMm}
                onChange={(e) => setLesionOuterMm(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Reference Outer Diameter (mm)</span>
              <input
                type="number"
                step="0.1"
                value={refOuterMm}
                onChange={(e) => setRefOuterMm(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Minimal Lumen Diameter (mm)</span>
              <input
                type="number"
                step="0.1"
                value={mldMm}
                onChange={(e) => setMldMm(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1">
              <span className="font-medium text-slate-700 dark:text-slate-300">Reference Lumen Diameter (mm)</span>
              <input
                type="number"
                step="0.1"
                value={refLumenMm}
                onChange={(e) => setRefLumenMm(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="space-y-1 col-span-2">
              <span className="font-medium text-slate-700 dark:text-slate-300">Mean Plaque Core Attenuation (HU)</span>
              <input
                type="number"
                value={meanHu}
                onChange={(e) => setMeanHu(Number(e.target.value))}
                className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 tabular-nums text-slate-900 dark:text-slate-100"
              />
            </label>
            <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={spottyCa} onChange={(e) => setSpottyCa(e.target.checked)} />
              <span>Spotty Calcification (&lt;3 mm)</span>
            </label>
            <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={napkinRing} onChange={(e) => setNapkinRing(e.target.checked)} />
              <span>Napkin-Ring Sign</span>
            </label>
          </div>

          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500">Remodelling Index</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {plaqueResult.remodellingIndex.toFixed(2)}
                </div>
              </div>
              <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500">% Diameter Stenosis</div>
                <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {plaqueResult.diameterStenosisPct}%
                </div>
              </div>
              <div className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-500">HRP Criteria</div>
                <div className={`text-base font-bold ${plaqueResult.qualifiesForCadRadsHrpModifier ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100'}`}>
                  {plaqueResult.hrpFeatureCount} / 4
                </div>
              </div>
            </div>
            <div className="text-slate-700 dark:text-slate-300">
              <strong>Composition:</strong> {plaqueResult.dominantComposition}
            </div>
            <p className="text-slate-600 dark:text-slate-400">{plaqueResult.interpretationSummary}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
