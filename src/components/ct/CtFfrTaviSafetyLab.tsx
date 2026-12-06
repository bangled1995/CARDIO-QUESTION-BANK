import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Compass,
  Info,
  Radiation,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CT_CONSTRUCTED_NUMERICAL_DISCLOSURE } from '../../types/ct';
import {
  CONSTRUCTED_CT_CALCULATION_PRESETS,
  calculateCtRadiationAndContrastSafety,
  calculateTaviStructuralPlanning,
  interpretCtFfr,
} from '../../utils/ctCalculations';

type SubLabId = 'ct_ffr' | 'tavi' | 'radiation_contrast';

export const CtFfrTaviSafetyLab: React.FC = () => {
  const [activeSubLab, setActiveSubLab] = useState<SubLabId>('ct_ffr');

  // --- 1. CT-FFR State ---
  const [proxCtFfr, setProxCtFfr] = useState<number>(0.94);
  const [distal2cmCtFfr, setDistal2cmCtFfr] = useState<number>(0.73);
  const [distalTipCtFfr, setDistalTipCtFfr] = useState<number>(0.68);
  const [measurementLocation, setMeasurementLocation] = useState<
    '2cm_distal_to_stenosis' | 'distal_vessel_tip'
  >('2cm_distal_to_stenosis');
  const [heavyCalcium, setHeavyCalcium] = useState<boolean>(false);
  const [motionArtefact, setMotionArtefact] = useState<boolean>(false);
  const [priorStentOrCabg, setPriorStentOrCabg] = useState<boolean>(false);

  const ctFfrResult = useMemo(
    () =>
      interpretCtFfr({
        proximalCtFfr: proxCtFfr,
        distal2cmCtFfr,
        distalVesselTipCtFfr: distalTipCtFfr,
        measurementLocation,
        hasHeavyCalciumBlooming: heavyCalcium,
        hasMotionOrMisregistrationArtefact: motionArtefact,
        hasPriorStentOrCabg: priorStentOrCabg,
      }),
    [
      proxCtFfr,
      distal2cmCtFfr,
      distalTipCtFfr,
      measurementLocation,
      heavyCalcium,
      motionArtefact,
      priorStentOrCabg,
    ]
  );

  // --- 2. TAVI & Structural Planning State ---
  const defaultTavi = CONSTRUCTED_CT_CALCULATION_PRESETS.taviStandardBalloonExpandable.input;
  const [annulusAreaMm2, setAnnulusAreaMm2] = useState<number>(defaultTavi.annulusAreaMm2);
  const [annulusPerimeterMm, setAnnulusPerimeterMm] = useState<number>(
    defaultTavi.annulusPerimeterMm
  );
  const [annulusDminMm, setAnnulusDminMm] = useState<number>(defaultTavi.annulusDminMm);
  const [annulusDmaxMm, setAnnulusDmaxMm] = useState<number>(defaultTavi.annulusDmaxMm);
  const [nominalProsthesisDiameterMm, setNominalProsthesisDiameterMm] = useState<number>(
    defaultTavi.nominalProsthesisDiameterMm
  );
  const [valveType, setValveType] = useState<'balloon_expandable' | 'self_expanding'>(
    defaultTavi.valveType
  );
  const [leftMainHeightMm, setLeftMainHeightMm] = useState<number>(defaultTavi.leftMainHeightMm);
  const [rcaHeightMm, setRcaHeightMm] = useState<number>(defaultTavi.rcaHeightMm);
  const [meanSovDiameterMm, setMeanSovDiameterMm] = useState<number>(defaultTavi.meanSovDiameterMm);
  const [sheathOuterDiameterMm, setSheathOuterDiameterMm] = useState<number>(
    defaultTavi.sheathOuterDiameterMm
  );
  const [minIliofemoralDiameterMm, setMinIliofemoralDiameterMm] = useState<number>(
    defaultTavi.minIliofemoralDiameterMm
  );
  const [measuredInSystole, setMeasuredInSystole] = useState<boolean>(true);

  const taviResult = useMemo(
    () =>
      calculateTaviStructuralPlanning({
        annulusAreaMm2,
        annulusPerimeterMm,
        annulusDminMm,
        annulusDmaxMm,
        nominalProsthesisDiameterMm,
        valveType,
        leftMainHeightMm,
        rcaHeightMm,
        meanSovDiameterMm,
        sheathOuterDiameterMm,
        minIliofemoralDiameterMm,
        measuredInSystole,
        spatialCalibrationVerified: true,
      }),
    [
      annulusAreaMm2,
      annulusPerimeterMm,
      annulusDminMm,
      annulusDmaxMm,
      nominalProsthesisDiameterMm,
      valveType,
      leftMainHeightMm,
      rcaHeightMm,
      meanSovDiameterMm,
      sheathOuterDiameterMm,
      minIliofemoralDiameterMm,
      measuredInSystole,
    ]
  );

  // --- 3. Radiation Dose & Contrast Safety State ---
  const defaultRad = CONSTRUCTED_CT_CALCULATION_PRESETS.radiationContrastStandardCcta.input;
  const [dlpMgyCm, setDlpMgyCm] = useState<number>(defaultRad.dlpMgyCm);
  const [kFactorMsvPerMgyCm, setKFactorMsvPerMgyCm] = useState<number>(
    defaultRad.kFactorMsvPerMgyCm
  );
  const [contrastVolumeMl, setContrastVolumeMl] = useState<number>(defaultRad.contrastVolumeMl);
  const [iodineConcentrationMgIml, setIodineConcentrationMgIml] = useState<number>(
    defaultRad.iodineConcentrationMgIml
  );
  const [injectionFlowRateMlPerSec, setInjectionFlowRateMlPerSec] = useState<number>(
    defaultRad.injectionFlowRateMlPerSec
  );
  const [eGfrMlMin173m2, setEGfrMlMin173m2] = useState<number>(defaultRad.eGfrMlMin173m2);
  const [heartRateBpm, setHeartRateBpm] = useState<number>(defaultRad.heartRateBpm);
  const [systolicBpMmHg, setSystolicBpMmHg] = useState<number>(defaultRad.systolicBpMmHg);
  const [severeAsthmaOrDecompensatedHf, setSevereAsthmaOrDecompensatedHf] =
    useState<boolean>(false);
  const [secondOrThirdDegreeAvBlock, setSecondOrThirdDegreeAvBlock] = useState<boolean>(false);
  const [recentPde5InhibitorUse, setRecentPde5InhibitorUse] = useState<boolean>(false);
  const [severeAorticStenosis, setSevereAorticStenosis] = useState<boolean>(false);

  const radResult = useMemo(
    () =>
      calculateCtRadiationAndContrastSafety({
        dlpMgyCm,
        kFactorMsvPerMgyCm,
        contrastVolumeMl,
        iodineConcentrationMgIml,
        injectionFlowRateMlPerSec,
        eGfrMlMin173m2,
        heartRateBpm,
        systolicBpMmHg,
        severeAsthmaOrDecompensatedHf,
        secondOrThirdDegreeAvBlock,
        recentPde5InhibitorUse,
        severeAorticStenosis,
      }),
    [
      dlpMgyCm,
      kFactorMsvPerMgyCm,
      contrastVolumeMl,
      iodineConcentrationMgIml,
      injectionFlowRateMlPerSec,
      eGfrMlMin173m2,
      heartRateBpm,
      systolicBpMmHg,
      severeAsthmaOrDecompensatedHf,
      secondOrThirdDegreeAvBlock,
      recentPde5InhibitorUse,
      severeAorticStenosis,
    ]
  );

  return (
    <div className="space-y-6">
      {/* Sub-lab selector & disclosure */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              CT-FFR, TAVI Structural Planning &amp; Radiation / Contrast Safety Laboratory
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Deterministic pure-TypeScript clinical calculation engines aligned with SCCT 2019 TAVI, CAD-RADS 2.0, NXT/PLATFORM/ADVANCE, and ACR/ESUR safety standards.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'ct_ffr', label: '1. CT-FFR Centre', icon: Activity },
              { id: 'tavi', label: '2. TAVI & Structural CT', icon: Compass },
              { id: 'radiation_contrast', label: '3. Radiation & Contrast Safety', icon: Radiation },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeSubLab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSubLab(tab.id as SubLabId)}
                  className={`min-h-10 px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs text-sky-950 flex items-center gap-2">
          <Info className="w-4 h-4 text-sky-700 shrink-0" />
          <span>{CT_CONSTRUCTED_NUMERICAL_DISCLOSURE}</span>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SUB-LAB 1: CT-FFR INTERPRETATION CENTRE                             */}
      {/* =================================================================== */}
      {activeSubLab === 'ct_ffr' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h4 className="text-sm font-semibold text-slate-900">
                CT-FFR Pullback &amp; Sampling Inputs
              </h4>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setProxCtFfr(0.95);
                    setDistal2cmCtFfr(0.71);
                    setDistalTipCtFfr(0.67);
                    setMeasurementLocation('2cm_distal_to_stenosis');
                    setHeavyCalcium(false);
                    setMotionArtefact(false);
                    setPriorStentOrCabg(false);
                  }}
                  className="px-2 py-1 rounded border border-slate-300 text-[11px] font-medium hover:bg-slate-50"
                >
                  Focal Ischaemia (I+)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProxCtFfr(0.96);
                    setDistal2cmCtFfr(0.84);
                    setDistalTipCtFfr(0.74);
                    setMeasurementLocation('distal_vessel_tip');
                    setHeavyCalcium(false);
                    setMotionArtefact(false);
                    setPriorStentOrCabg(false);
                  }}
                  className="px-2 py-1 rounded border border-slate-300 text-[11px] font-medium hover:bg-slate-50"
                >
                  Distal Drift Pitfall
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProxCtFfr(0.91);
                    setDistal2cmCtFfr(0.78);
                    setDistalTipCtFfr(0.75);
                    setMeasurementLocation('2cm_distal_to_stenosis');
                    setHeavyCalcium(true);
                    setMotionArtefact(false);
                    setPriorStentOrCabg(false);
                  }}
                  className="px-2 py-1 rounded border border-slate-300 text-[11px] font-medium hover:bg-slate-50"
                >
                  Grey Zone (0.76–0.80)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Proximal CT-FFR (pre-lesion)
                <input
                  type="number"
                  step="0.01"
                  min="0.30"
                  max="1.00"
                  value={proxCtFfr}
                  onChange={(e) => setProxCtFfr(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                2 cm Post-Stenosis CT-FFR
                <input
                  type="number"
                  step="0.01"
                  min="0.30"
                  max="1.00"
                  value={distal2cmCtFfr}
                  onChange={(e) => setDistal2cmCtFfr(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Distal Vessel Tip CT-FFR
                <input
                  type="number"
                  step="0.01"
                  min="0.30"
                  max="1.00"
                  value={distalTipCtFfr}
                  onChange={(e) => setDistalTipCtFfr(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
            </div>

            <div className="space-y-2 text-xs">
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Primary Sampling Location Selected
                <select
                  value={measurementLocation}
                  onChange={(e) =>
                    setMeasurementLocation(
                      e.target.value as '2cm_distal_to_stenosis' | 'distal_vessel_tip'
                    )
                  }
                  className="min-h-10 rounded-lg border border-slate-300 bg-white px-3"
                >
                  <option value="2cm_distal_to_stenosis">
                    ~2 cm distal to focal stenosis (Recommended Lesion-Specific Sampling)
                  </option>
                  <option value="distal_vessel_tip">
                    Extreme distal vessel tip (Pitfall: sensitive to diffuse tapering/drift)
                  </option>
                </select>
              </label>

              <div className="pt-2 space-y-2">
                <div className="font-semibold text-slate-800">
                  Methodological Limitations &amp; Confounders
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={heavyCalcium}
                    onChange={(e) => setHeavyCalcium(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Heavy coronary calcium blooming along lesion</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={motionArtefact}
                    onChange={(e) => setMotionArtefact(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Motion or slab step-misregistration artefact present</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={priorStentOrCabg}
                    onChange={(e) => setPriorStentOrCabg(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Target vessel has prior coronary stent or bypass graft</span>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-3">
              Deterministic CT-FFR Classification &amp; CAD-RADS 2.0 Ischaemia Modifier
            </h4>

            {ctFfrResult.validationErrors.length > 0 ? (
              <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                {ctFfrResult.validationErrors.join(' ')}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] text-slate-500">Lesion CT-FFR</div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums mt-0.5">
                      {ctFfrResult.lesionSpecificCtFfr.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] text-slate-500">Translesional ΔCT-FFR</div>
                    <div className="text-xl font-bold font-mono text-sky-800 tabular-nums mt-0.5">
                      {ctFfrResult.deltaCtFfr.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-[11px] text-slate-500">CAD-RADS 2.0 Modifier</div>
                    <div className="text-xl font-bold font-mono text-slate-900 mt-0.5">
                      {ctFfrResult.cadRadsIschaemiaModifier}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1">
                  <div className="font-semibold text-slate-900">{ctFfrResult.category}</div>
                  <p className="text-slate-700 leading-relaxed">
                    {ctFfrResult.clinicalInterpretation}
                  </p>
                </div>

                {ctFfrResult.methodologicalWarnings.length > 0 && (
                  <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 space-y-1.5">
                    <div className="font-semibold flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      Methodological Warnings ({ctFfrResult.methodologicalWarnings.length})
                    </div>
                    <ul className="list-disc pl-4 space-y-1">
                      {ctFfrResult.methodologicalWarnings.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border-t border-slate-200 pt-3 text-[11px] text-slate-600 space-y-1">
                  <div className="font-semibold text-slate-800">
                    Evidence Basis (NXT 2014 · PLATFORM 2015 · ADVANCE Registry 2018 · FORECAST 2021)
                  </div>
                  <p>
                    CT-FFR derives computational fluid dynamics from resting CCTA datasets without adenosine. Highest clinical utility is in CAD-RADS 3 (50%–69%) and selected CAD-RADS 4A lesions to safely defer unnecessary invasive angiography when lesion-specific CT-FFR is &gt;0.80.
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* SUB-LAB 2: TAVI & STRUCTURAL HEART CT PLANNING                      */}
      {/* =================================================================== */}
      {activeSubLab === 'tavi' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h4 className="text-sm font-semibold text-slate-900">
                SCCT 2019 TAVI Annulus, Root &amp; Iliofemoral Inputs
              </h4>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAnnulusAreaMm2(452);
                    setAnnulusPerimeterMm(76);
                    setAnnulusDminMm(21.5);
                    setAnnulusDmaxMm(26.8);
                    setNominalProsthesisDiameterMm(26);
                    setValveType('balloon_expandable');
                    setLeftMainHeightMm(13.5);
                    setRcaHeightMm(15.0);
                    setMeanSovDiameterMm(32.5);
                    setSheathOuterDiameterMm(6.0);
                    setMinIliofemoralDiameterMm(6.8);
                    setMeasuredInSystole(true);
                  }}
                  className="px-2 py-1 rounded border border-slate-300 text-[11px] font-medium hover:bg-slate-50"
                >
                  Standard 26 mm BEV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnnulusAreaMm2(360);
                    setAnnulusPerimeterMm(69);
                    setAnnulusDminMm(18.0);
                    setAnnulusDmaxMm(25.5);
                    setNominalProsthesisDiameterMm(26);
                    setValveType('balloon_expandable');
                    setLeftMainHeightMm(8.5);
                    setRcaHeightMm(11.0);
                    setMeanSovDiameterMm(26.5);
                    setSheathOuterDiameterMm(6.4);
                    setMinIliofemoralDiameterMm(5.4);
                    setMeasuredInSystole(false);
                  }}
                  className="px-2 py-1 rounded border border-rose-300 bg-rose-50 text-rose-900 text-[11px] font-medium hover:bg-rose-100"
                >
                  High-Risk Pitfall Scenario
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Annulus Area (mm²)
                <input
                  type="number"
                  step="1"
                  value={annulusAreaMm2}
                  onChange={(e) => setAnnulusAreaMm2(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Annulus Perimeter (mm)
                <input
                  type="number"
                  step="0.5"
                  value={annulusPerimeterMm}
                  onChange={(e) => setAnnulusPerimeterMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Annulus Dmin (mm)
                <input
                  type="number"
                  step="0.1"
                  value={annulusDminMm}
                  onChange={(e) => setAnnulusDminMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Annulus Dmax (mm)
                <input
                  type="number"
                  step="0.1"
                  value={annulusDmaxMm}
                  onChange={(e) => setAnnulusDmaxMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Valve Platform
                <select
                  value={valveType}
                  onChange={(e) =>
                    setValveType(e.target.value as 'balloon_expandable' | 'self_expanding')
                  }
                  className="min-h-10 rounded-lg border border-slate-300 bg-white px-3"
                >
                  <option value="balloon_expandable">Balloon-Expandable (Area-based)</option>
                  <option value="self_expanding">Self-Expanding (Perimeter-based)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Nominal Prosthesis Diameter (mm)
                <input
                  type="number"
                  step="1"
                  value={nominalProsthesisDiameterMm}
                  onChange={(e) => setNominalProsthesisDiameterMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Left Main Ostial Height (mm)
                <input
                  type="number"
                  step="0.5"
                  value={leftMainHeightMm}
                  onChange={(e) => setLeftMainHeightMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                RCA Ostial Height (mm)
                <input
                  type="number"
                  step="0.5"
                  value={rcaHeightMm}
                  onChange={(e) => setRcaHeightMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Mean Sinus of Valsalva Diameter (mm)
                <input
                  type="number"
                  step="0.5"
                  value={meanSovDiameterMm}
                  onChange={(e) => setMeanSovDiameterMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Delivery Sheath Outer Diameter (mm)
                <input
                  type="number"
                  step="0.1"
                  value={sheathOuterDiameterMm}
                  onChange={(e) => setSheathOuterDiameterMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Min Iliofemoral Lumen Diameter (mm)
                <input
                  type="number"
                  step="0.1"
                  value={minIliofemoralDiameterMm}
                  onChange={(e) => setMinIliofemoralDiameterMm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex items-center gap-2 cursor-pointer pt-5 font-medium text-slate-800">
                <input
                  type="checkbox"
                  checked={measuredInSystole}
                  onChange={(e) => setMeasuredInSystole(e.target.checked)}
                  className="w-4 h-4 accent-sky-700"
                />
                <span>Measured in Mid-Systole (30%–40% R-R)</span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-3">
              TAVI Sizing, Coronary Clearance &amp; Access Safety Output
            </h4>

            {taviResult.validationErrors.length > 0 ? (
              <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                {taviResult.validationErrors.join(' ')}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Area-Derived Ø</div>
                    <div className="text-lg font-bold font-mono text-slate-900 tabular-nums">
                      {taviResult.areaDerivedDiameterMm.toFixed(2)} mm
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Perimeter-Derived Ø</div>
                    <div className="text-lg font-bold font-mono text-slate-900 tabular-nums">
                      {taviResult.perimeterDerivedDiameterMm.toFixed(2)} mm
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Eccentricity Index</div>
                    <div className="text-lg font-bold font-mono text-slate-900 tabular-nums">
                      {taviResult.eccentricityIndex.toFixed(3)}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Area Oversizing</div>
                    <div className="text-lg font-bold font-mono text-sky-800 tabular-nums">
                      {taviResult.areaOversizingPct.toFixed(1)}%
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Perimeter Oversizing</div>
                    <div className="text-lg font-bold font-mono text-sky-800 tabular-nums">
                      {taviResult.perimeterOversizingPct.toFixed(1)}%
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Iliofemoral SFAR</div>
                    <div
                      className={`text-lg font-bold font-mono tabular-nums ${
                        taviResult.sheathToFemoralArteryRatio > 1.05
                          ? 'text-rose-700'
                          : 'text-emerald-700'
                      }`}
                    >
                      {taviResult.sheathToFemoralArteryRatio.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1.5">
                  <div className="font-semibold text-slate-900">Sizing Summary</div>
                  <p className="text-slate-700">{taviResult.sizingSummary}</p>
                  <div className="pt-1">
                    <span className="font-semibold text-slate-800">Coronary Obstruction Risk: </span>
                    <span className="font-mono font-semibold text-slate-900">
                      {taviResult.coronaryObstructionRisk}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-800">Vascular Access: </span>
                    <span className="text-slate-700">{taviResult.iliofemoralAccessAssessment}</span>
                  </div>
                </div>

                {taviResult.safetyAlerts.length > 0 ? (
                  <div className="rounded-lg border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-950 space-y-1.5">
                    <div className="font-semibold flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                      Structural Safety Alerts ({taviResult.safetyAlerts.length})
                    </div>
                    <ul className="list-disc pl-4 space-y-1">
                      {taviResult.safetyAlerts.map((alert) => (
                        <li key={alert}>{alert}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-950 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      No high-risk TAVI sizing, coronary clearance, phase, or SFAR flags triggered for entered measurements (always confirm manufacturer IFU &amp; LVOT calcification clinically).
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* SUB-LAB 3: RADIATION DOSE & CONTRAST / PREMEDICATION SAFETY         */}
      {/* =================================================================== */}
      {activeSubLab === 'radiation_contrast' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
              <h4 className="text-sm font-semibold text-slate-900">
                Dose (DLP × k), Iodine Delivery Rate &amp; Premedication Safety
              </h4>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setDlpMgyCm(180);
                    setKFactorMsvPerMgyCm(0.014);
                    setContrastVolumeMl(70);
                    setIodineConcentrationMgIml(370);
                    setInjectionFlowRateMlPerSec(5.0);
                    setEGfrMlMin173m2(68);
                    setHeartRateBpm(58);
                    setSystolicBpMmHg(124);
                    setSevereAsthmaOrDecompensatedHf(false);
                    setSecondOrThirdDegreeAvBlock(false);
                    setRecentPde5InhibitorUse(false);
                    setSevereAorticStenosis(false);
                  }}
                  className="px-2 py-1 rounded border border-slate-300 text-[11px] font-medium hover:bg-slate-50"
                >
                  Standard Prospective CCTA
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDlpMgyCm(920);
                    setKFactorMsvPerMgyCm(0.014);
                    setContrastVolumeMl(120);
                    setIodineConcentrationMgIml(350);
                    setInjectionFlowRateMlPerSec(3.5);
                    setEGfrMlMin173m2(28);
                    setHeartRateBpm(84);
                    setSystolicBpMmHg(86);
                    setSevereAsthmaOrDecompensatedHf(true);
                    setSecondOrThirdDegreeAvBlock(false);
                    setRecentPde5InhibitorUse(true);
                    setSevereAorticStenosis(true);
                  }}
                  className="px-2 py-1 rounded border border-rose-300 bg-rose-50 text-rose-900 text-[11px] font-medium hover:bg-rose-100"
                >
                  High-Risk Safety Audit
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Dose-Length Product — DLP (mGy·cm)
                <input
                  type="number"
                  step="5"
                  value={dlpMgyCm}
                  onChange={(e) => setDlpMgyCm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Conversion k-Factor (mSv / mGy·cm)
                <select
                  value={kFactorMsvPerMgyCm}
                  onChange={(e) => setKFactorMsvPerMgyCm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 font-mono"
                >
                  <option value={0.014}>0.014 (Standard ICRP 103 Chest k-factor)</option>
                  <option value={0.026}>0.026 (Contemporary Cardiac-Specific k-factor)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Iodinated Contrast Volume (mL)
                <input
                  type="number"
                  step="5"
                  value={contrastVolumeMl}
                  onChange={(e) => setContrastVolumeMl(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Iodine Concentration (mgI/mL)
                <input
                  type="number"
                  step="10"
                  value={iodineConcentrationMgIml}
                  onChange={(e) => setIodineConcentrationMgIml(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Injection Flow Rate (mL/s)
                <input
                  type="number"
                  step="0.2"
                  value={injectionFlowRateMlPerSec}
                  onChange={(e) => setInjectionFlowRateMlPerSec(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Baseline eGFR (mL/min/1.73 m²)
                <input
                  type="number"
                  step="1"
                  value={eGfrMlMin173m2}
                  onChange={(e) => setEGfrMlMin173m2(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Pre-Scan Heart Rate (bpm)
                <input
                  type="number"
                  step="1"
                  value={heartRateBpm}
                  onChange={(e) => setHeartRateBpm(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
              <label className="flex flex-col gap-1 font-medium text-slate-700">
                Pre-Scan Systolic BP (mmHg)
                <input
                  type="number"
                  step="2"
                  value={systolicBpMmHg}
                  onChange={(e) => setSystolicBpMmHg(Number(e.target.value))}
                  className="min-h-10 rounded-lg border border-slate-300 px-3 font-mono"
                />
              </label>
            </div>

            <div className="pt-2 space-y-2 text-xs">
              <div className="font-semibold text-slate-800">
                Beta-Blocker &amp; Sublingual GTN Safety Screening
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={severeAsthmaOrDecompensatedHf}
                    onChange={(e) => setSevereAsthmaOrDecompensatedHf(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Active severe asthma / decompensated HF</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={secondOrThirdDegreeAvBlock}
                    onChange={(e) => setSecondOrThirdDegreeAvBlock(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>2nd/3rd-degree AV block (unpaced)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={recentPde5InhibitorUse}
                    onChange={(e) => setRecentPde5InhibitorUse(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Recent PDE-5 inhibitor use (≤24–48 h)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={severeAorticStenosis}
                    onChange={(e) => setSevereAorticStenosis(e.target.checked)}
                    className="w-4 h-4 accent-sky-700"
                  />
                  <span>Severe symptomatic aortic stenosis</span>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-3">
              Radiation Dosimetry, Contrast Kinetics &amp; Clinical Safety Assessment
            </h4>

            {radResult.validationErrors.length > 0 ? (
              <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                {radResult.validationErrors.join(' ')}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">
                      Effective Dose (k = {radResult.kFactorUsed})
                    </div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                      {radResult.effectiveDoseStandardMsv.toFixed(2)} mSv
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      At k = 0.026: {radResult.effectiveDoseContemporaryHighKNoteMsv.toFixed(2)} mSv
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Iodine Delivery Rate (IDR)</div>
                    <div className="text-xl font-bold font-mono text-sky-800 tabular-nums">
                      {radResult.iodineDeliveryRateGramsPerSec.toFixed(2)} gI/s
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Total Iodine Load: {radResult.totalIodineLoadGrams.toFixed(2)} gI
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Radiation Tier</div>
                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                      {radResult.radiationTier}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-slate-500">Contrast / eGFR Ratio</div>
                    <div className="text-xl font-bold font-mono text-slate-900 tabular-nums">
                      {radResult.contrastToEgfrRatio.toFixed(2)}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      {radResult.ciAkiRiskTier}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                  <span className="font-semibold text-slate-900">Opacification Kinetics: </span>
                  {radResult.idrAssessment}
                </div>

                {radResult.premedicationSafetyFlags.length > 0 ? (
                  <div className="rounded-lg border border-rose-300 bg-rose-50 p-3.5 text-xs text-rose-950 space-y-1.5">
                    <div className="font-semibold flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                      Premedication &amp; Protocol Safety Flags ({radResult.premedicationSafetyFlags.length})
                    </div>
                    <ul className="list-disc pl-4 space-y-1">
                      {radResult.premedicationSafetyFlags.map((flag) => (
                        <li key={flag}>{flag}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-950 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      No beta-blocker or sublingual GTN contraindication flags triggered for entered pre-scan parameters.
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
