import React, { useEffect, useMemo, useState } from 'react';
import { Activity, AlertTriangle, ClipboardList, RotateCcw, Sparkles } from 'lucide-react';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import type { EchoHaemodynamicScenario } from '../../types/echoMeasurements';
import {
  assessDiastolicFunction,
  calculateLvefAndStrokeVolume,
  calculateMostellerBsaAndChamberIndexing,
  calculatePulmonaryPressureAndRightHeart,
  calculateRvFunctionAndCoupling,
} from '../../utils/echoCalculations';
import {
  calculateAorticStenosisHaemodynamics,
  calculateLvotStrokeVolumeAndCardiacOutput,
  calculateValvularRegurgitationHaemodynamics,
} from '../../utils/echoDopplerCalculations';

const CONSTRUCTED_SCENARIO_NOTICE =
  'CONSTRUCTED EDUCATIONAL NUMERICAL SCENARIO — NOT DERIVED FROM THE 19 AUTHENTIC CLINICAL CASES.' as const;

export const CONSTRUCTED_HAEMODYNAMIC_SCENARIOS: readonly EchoHaemodynamicScenario[] = [
  {
    id: 'scen-classical-lflg-as',
    title: '1. Classical Low-Flow, Low-Gradient AS (Reduced LVEF)',
    clinicalContext:
      '74-year-old male with exertional dyspnoea, calcified trileaflet aortic valve, and depressed LV systolic function.',
    explicitNotice: CONSTRUCTED_SCENARIO_NOTICE,
    patientSex: 'male',
    heightCm: 174,
    weightKg: 78,
    heartRateBpm: 76,
    rhythm: 'sinus',
    lvefPercent: 32,
    edvMl: 205,
    esvMl: 139,
    lvotDiameterMm: 20,
    lvotVtiCm: 13.5,
    avVmaxMs: 3.1,
    avMeanGradientMmHg: 25,
    avVtiCm: 62,
    trVmaxMs: 3.2,
    ivcDiameterMm: 22,
    ivcCollapseOver50: false,
    mitralECmS: 105,
    mitralACmS: 48,
    septalEPrimeCmS: 4.5,
    lateralEPrimeCmS: 6.0,
    laviMlM2: 46,
    larsPercent: 13,
    tapseMm: 15,
    rvFacPercent: 31,
    rvSPrimeCmS: 8.8,
    learningObjective:
      'Recognise AVA <1.0 cm² + Mean ΔP <40 mmHg + SVI <35 mL/m² + LVEF <50% → Classical LF-LG AS requiring low-dose dobutamine stress echocardiography (DSE) to distinguish true-severe from pseudo-severe AS.',
  },
  {
    id: 'scen-paradoxical-lflg-as',
    title: '2. Paradoxical Low-Flow, Low-Gradient AS (Preserved LVEF)',
    clinicalContext:
      '81-year-old female with concentric LV hypertrophy, small LV cavity, hypertension, and heavily calcified aortic valve.',
    explicitNotice: CONSTRUCTED_SCENARIO_NOTICE,
    patientSex: 'female',
    heightCm: 158,
    weightKg: 66,
    heartRateBpm: 68,
    rhythm: 'sinus',
    lvefPercent: 62,
    edvMl: 86,
    esvMl: 33,
    lvotDiameterMm: 18.5,
    lvotVtiCm: 16.5,
    avVmaxMs: 3.4,
    avMeanGradientMmHg: 31,
    avVtiCm: 66,
    trVmaxMs: 3.0,
    ivcDiameterMm: 18,
    ivcCollapseOver50: true,
    mitralECmS: 92,
    mitralACmS: 84,
    septalEPrimeCmS: 5.0,
    lateralEPrimeCmS: 6.5,
    laviMlM2: 41,
    larsPercent: 16,
    tapseMm: 19,
    rvFacPercent: 42,
    rvSPrimeCmS: 10.5,
    learningObjective:
      'Recognise small-cavity low-flow physiology (SVI <35 mL/m², preserved LVEF ≥50%) with AVA <1.0 cm² and Mean ΔP <40 mmHg → requires CT aortic valve calcium scoring (Agatston sex-specific thresholds) after excluding LVOT diameter underestimation.',
  },
  {
    id: 'scen-hfref-restrictive',
    title: '3. HFrEF Low Cardiac Output & Grade III Restrictive Diastolic Dysfunction',
    clinicalContext:
      '63-year-old male with dilated ischaemic cardiomyopathy presenting with decompensated heart failure.',
    explicitNotice: CONSTRUCTED_SCENARIO_NOTICE,
    patientSex: 'male',
    heightCm: 178,
    weightKg: 82,
    heartRateBpm: 88,
    rhythm: 'sinus',
    lvefPercent: 25,
    edvMl: 256,
    esvMl: 192,
    lvotDiameterMm: 21,
    lvotVtiCm: 11.5,
    trVmaxMs: 3.5,
    ivcDiameterMm: 24,
    ivcCollapseOver50: false,
    mitralECmS: 122,
    mitralACmS: 44,
    septalEPrimeCmS: 4.0,
    lateralEPrimeCmS: 5.2,
    laviMlM2: 52,
    larsPercent: 11,
    tapseMm: 13,
    rvFacPercent: 27,
    rvSPrimeCmS: 7.8,
    learningObjective:
      'Integrate severe low forward cardiac index (<2.2 L/min/m²), E/A ≥2.0 with markedly elevated E/e′ (Grade III restrictive filling), secondary pulmonary hypertension probability, and RV–PA uncoupling (TAPSE/PASP <0.31 mm/mmHg).',
  },
  {
    id: 'scen-precapillary-ph-rvpa',
    title: '4. High PH Probability & RV–PA Uncoupling (Normal Left-Sided Filling)',
    clinicalContext:
      '52-year-old female with progressive exertional breathlessness, RV dilatation, and preserved LV systolic function.',
    explicitNotice: CONSTRUCTED_SCENARIO_NOTICE,
    patientSex: 'female',
    heightCm: 165,
    weightKg: 64,
    heartRateBpm: 84,
    rhythm: 'sinus',
    lvefPercent: 60,
    edvMl: 98,
    esvMl: 39,
    lvotDiameterMm: 19,
    lvotVtiCm: 14.5,
    trVmaxMs: 4.1,
    ivcDiameterMm: 23,
    ivcCollapseOver50: false,
    mitralECmS: 58,
    mitralACmS: 72,
    septalEPrimeCmS: 8.5,
    lateralEPrimeCmS: 11.2,
    laviMlM2: 26,
    larsPercent: 32,
    tapseMm: 14,
    rvFacPercent: 26,
    rvSPrimeCmS: 8.5,
    learningObjective:
      'High echocardiographic PH probability (TR Vmax >3.4 m/s, RVSP ~82 mmHg) with severe RV–PA uncoupling (TAPSE/PASP ~0.17) and normal LV filling pressures — requires right heart catheterisation (RHC) to confirm pre-capillary PH.',
  },
  {
    id: 'scen-severe-primary-mr',
    title: '5. Severe Primary Mitral Regurgitation (Quantitative PISA Integration)',
    clinicalContext:
      '67-year-old male with posterior mitral leaflet flail, hyperdynamic LV, and holosystolic murmur.',
    explicitNotice: CONSTRUCTED_SCENARIO_NOTICE,
    patientSex: 'male',
    heightCm: 176,
    weightKg: 76,
    heartRateBpm: 74,
    rhythm: 'sinus',
    lvefPercent: 65,
    edvMl: 195,
    esvMl: 68,
    lvotDiameterMm: 21,
    lvotVtiCm: 17.5,
    trVmaxMs: 3.1,
    ivcDiameterMm: 19,
    ivcCollapseOver50: true,
    pisaRadiusMm: 10.5,
    aliasingVelocityCmS: 40,
    mrPeakVelocityMs: 5.2,
    mrVtiCm: 160,
    mrVenaContractaMm: 8.0,
    tapseMm: 22,
    rvFacPercent: 45,
    rvSPrimeCmS: 12.5,
    learningObjective:
      'Contrast high total LV stroke volume (127 mL) against reduced forward LVOT stroke volume (~61 mL) and PISA EROA ≥0.40 cm² / RVol ≥60 mL / RF ≥50% confirming severe primary MR.',
  },
  {
    id: 'scen-hfpef-2025-ase',
    title: '6. HFpEF Diastolic Adjudication (2025 ASE Update with LARS)',
    clinicalContext:
      '71-year-old female with hypertension, obesity, exertional dyspnoea, and preserved LVEF (58%).',
    explicitNotice: CONSTRUCTED_SCENARIO_NOTICE,
    patientSex: 'female',
    heightCm: 162,
    weightKg: 84,
    heartRateBpm: 72,
    rhythm: 'sinus',
    lvefPercent: 58,
    edvMl: 106,
    esvMl: 45,
    lvotDiameterMm: 19.5,
    lvotVtiCm: 20.5,
    trVmaxMs: 2.95,
    ivcDiameterMm: 19,
    ivcCollapseOver50: true,
    mitralECmS: 96,
    mitralACmS: 78,
    septalEPrimeCmS: 5.8,
    lateralEPrimeCmS: 7.4,
    laviMlM2: 39,
    larsPercent: 16,
    tapseMm: 20,
    rvFacPercent: 44,
    rvSPrimeCmS: 11.0,
    learningObjective:
      'Apply the 2025 ASE Diastolic Function Update combining E/e′ (14.5), TR velocity (2.95 m/s), LAVI (39 mL/m²), and reduced LA reservoir strain (LARS 16% ≤18%) to confirm elevated left atrial pressure (Grade II) in HFpEF.',
  },
];

interface DraftState {
  scenarioId: string | null;
  patientSex: 'male' | 'female';
  heightCm: string;
  weightKg: string;
  heartRateBpm: string;
  rhythm: 'sinus' | 'atrial_fibrillation';
  edvMl: string;
  esvMl: string;
  lvotDiameterMm: string;
  lvotVtiCm: string;
  avVmaxMs: string;
  avMeanGradientMmHg: string;
  avVtiCm: string;
  trVmaxMs: string;
  ivcDiameterMm: string;
  ivcCollapseOver50: boolean;
  rvotOrPvObstruction: boolean;
  mitralECmS: string;
  mitralACmS: string;
  septalEPrimeCmS: string;
  lateralEPrimeCmS: string;
  laviMlM2: string;
  larsPercent: string;
  tapseMm: string;
  rvFacPercent: string;
  rvSPrimeCmS: string;
  pisaRadiusMm: string;
  aliasingVelocityCmS: string;
  mrPeakVelocityMs: string;
  mrVtiCm: string;
  mrVenaContractaMm: string;
}

const DEFAULT_DRAFT: DraftState = {
  scenarioId: null,
  patientSex: 'male',
  heightCm: '175',
  weightKg: '76',
  heartRateBpm: '72',
  rhythm: 'sinus',
  edvMl: '140',
  esvMl: '56',
  lvotDiameterMm: '21',
  lvotVtiCm: '20',
  avVmaxMs: '',
  avMeanGradientMmHg: '',
  avVtiCm: '',
  trVmaxMs: '2.5',
  ivcDiameterMm: '16',
  ivcCollapseOver50: true,
  rvotOrPvObstruction: false,
  mitralECmS: '78',
  mitralACmS: '64',
  septalEPrimeCmS: '8.5',
  lateralEPrimeCmS: '11.0',
  laviMlM2: '28',
  larsPercent: '31',
  tapseMm: '21',
  rvFacPercent: '44',
  rvSPrimeCmS: '12.0',
  pisaRadiusMm: '',
  aliasingVelocityCmS: '',
  mrPeakVelocityMs: '',
  mrVtiCm: '',
  mrVenaContractaMm: '',
};

function numOrNull(s: string): number | null {
  const t = s.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : Number.NaN;
}

export function EchoHaemodynamicAssessment() {
  const [draft, setDraft] = useState<DraftState>(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.echoHaemodynamicDraft);
      if (raw) return { ...DEFAULT_DRAFT, ...JSON.parse(raw) };
    } catch {
      // ignore storage error
    }
    return DEFAULT_DRAFT;
  });

  useEffect(() => {
    try {
      localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.echoHaemodynamicDraft, JSON.stringify(draft));
    } catch {
      // ignore quota error
    }
  }, [draft]);

  const activeScenario =
    CONSTRUCTED_HAEMODYNAMIC_SCENARIOS.find((s) => s.id === draft.scenarioId) || null;

  const loadScenario = (s: EchoHaemodynamicScenario) => {
    setDraft({
      scenarioId: s.id,
      patientSex: s.patientSex,
      heightCm: String(s.heightCm),
      weightKg: String(s.weightKg),
      heartRateBpm: String(s.heartRateBpm),
      rhythm: s.rhythm,
      edvMl: String(s.edvMl),
      esvMl: String(s.esvMl),
      lvotDiameterMm: String(s.lvotDiameterMm),
      lvotVtiCm: String(s.lvotVtiCm),
      avVmaxMs: s.avVmaxMs !== undefined ? String(s.avVmaxMs) : '',
      avMeanGradientMmHg: s.avMeanGradientMmHg !== undefined ? String(s.avMeanGradientMmHg) : '',
      avVtiCm: s.avVtiCm !== undefined ? String(s.avVtiCm) : '',
      trVmaxMs: s.trVmaxMs !== undefined ? String(s.trVmaxMs) : '',
      ivcDiameterMm: s.ivcDiameterMm !== undefined ? String(s.ivcDiameterMm) : '',
      ivcCollapseOver50: s.ivcCollapseOver50 ?? true,
      rvotOrPvObstruction: s.rvotOrPvObstruction ?? false,
      mitralECmS: s.mitralECmS !== undefined ? String(s.mitralECmS) : '',
      mitralACmS: s.mitralACmS !== undefined ? String(s.mitralACmS) : '',
      septalEPrimeCmS: s.septalEPrimeCmS !== undefined ? String(s.septalEPrimeCmS) : '',
      lateralEPrimeCmS: s.lateralEPrimeCmS !== undefined ? String(s.lateralEPrimeCmS) : '',
      laviMlM2: s.laviMlM2 !== undefined ? String(s.laviMlM2) : '',
      larsPercent: s.larsPercent !== undefined ? String(s.larsPercent) : '',
      tapseMm: s.tapseMm !== undefined ? String(s.tapseMm) : '',
      rvFacPercent: s.rvFacPercent !== undefined ? String(s.rvFacPercent) : '',
      rvSPrimeCmS: s.rvSPrimeCmS !== undefined ? String(s.rvSPrimeCmS) : '',
      pisaRadiusMm: s.pisaRadiusMm !== undefined ? String(s.pisaRadiusMm) : '',
      aliasingVelocityCmS: s.aliasingVelocityCmS !== undefined ? String(s.aliasingVelocityCmS) : '',
      mrPeakVelocityMs: s.mrPeakVelocityMs !== undefined ? String(s.mrPeakVelocityMs) : '',
      mrVtiCm: s.mrVtiCm !== undefined ? String(s.mrVtiCm) : '',
      mrVenaContractaMm: s.mrVenaContractaMm !== undefined ? String(s.mrVenaContractaMm) : '',
    });
  };

  // Integrated multi-domain live calculations
  const bsaRes = useMemo(
    () =>
      calculateMostellerBsaAndChamberIndexing({
        heightCm: numOrNull(draft.heightCm),
        weightKg: numOrNull(draft.weightKg),
        sex: draft.patientSex,
        lvedvMl: numOrNull(draft.edvMl),
        lvesvMl: numOrNull(draft.esvMl),
      }),
    [draft.heightCm, draft.weightKg, draft.patientSex, draft.edvMl, draft.esvMl]
  );

  const bsaVal = bsaRes.metrics?.bsaM2 ?? null;

  const lvRes = useMemo(
    () =>
      calculateLvefAndStrokeVolume({
        edvMl: numOrNull(draft.edvMl),
        esvMl: numOrNull(draft.esvMl),
        bsaM2: bsaVal,
        sex: draft.patientSex,
      }),
    [draft.edvMl, draft.esvMl, bsaVal, draft.patientSex]
  );

  const lvotRes = useMemo(
    () =>
      calculateLvotStrokeVolumeAndCardiacOutput({
        lvotDiameterMm: numOrNull(draft.lvotDiameterMm),
        lvotVtiCm: numOrNull(draft.lvotVtiCm),
        heartRateBpm: numOrNull(draft.heartRateBpm),
        bsaM2: bsaVal,
        rhythm: draft.rhythm,
      }),
    [draft.lvotDiameterMm, draft.lvotVtiCm, draft.heartRateBpm, bsaVal, draft.rhythm]
  );

  const asRes = useMemo(() => {
    if (!draft.avVtiCm.trim() && !draft.avVmaxMs.trim()) return null;
    return calculateAorticStenosisHaemodynamics({
      lvotDiameterMm: numOrNull(draft.lvotDiameterMm),
      lvotVtiCm: numOrNull(draft.lvotVtiCm),
      avVtiCm: numOrNull(draft.avVtiCm),
      avPeakVelocityMs: numOrNull(draft.avVmaxMs),
      avMeanGradientMmHg: numOrNull(draft.avMeanGradientMmHg),
      bsaM2: bsaVal,
      lvefPercent: lvRes.metrics?.lvefPercent ?? null,
    });
  }, [draft.lvotDiameterMm, draft.lvotVtiCm, draft.avVtiCm, draft.avVmaxMs, draft.avMeanGradientMmHg, bsaVal, lvRes.metrics?.lvefPercent]);

  const mrRes = useMemo(() => {
    if (!draft.pisaRadiusMm.trim()) return null;
    return calculateValvularRegurgitationHaemodynamics({
      lesion: 'primary_mr',
      pisaRadiusCm: numOrNull(draft.pisaRadiusMm),
      pisaRadiusUnit: 'mm',
      aliasingVelocityCmS: numOrNull(draft.aliasingVelocityCmS),
      aliasingVelocityUnit: 'cm/s',
      peakRegurgVelocityMs: numOrNull(draft.mrPeakVelocityMs),
      regurgVtiCm: numOrNull(draft.mrVtiCm),
      totalStrokeVolumeMl: lvRes.metrics?.strokeVolumeMl ?? null,
      forwardStrokeVolumeMl: lvotRes.metrics?.forwardStrokeVolumeMl ?? null,
      venaContractaMm: numOrNull(draft.mrVenaContractaMm),
    });
  }, [draft.pisaRadiusMm, draft.aliasingVelocityCmS, draft.mrPeakVelocityMs, draft.mrVtiCm, draft.mrVenaContractaMm, lvRes.metrics?.strokeVolumeMl, lvotRes.metrics?.forwardStrokeVolumeMl]);

  const phRes = useMemo(() => {
    if (!draft.trVmaxMs.trim()) return null;
    return calculatePulmonaryPressureAndRightHeart({
      trPeakVelocityMs: numOrNull(draft.trVmaxMs),
      ivcDiameterMm: numOrNull(draft.ivcDiameterMm),
      ivcInspiratoryCollapseOver50: draft.ivcCollapseOver50,
      rvotOrPvObstructionPresent: draft.rvotOrPvObstruction,
      additionalPhEchoSignCategoriesCount:
        numOrNull(draft.trVmaxMs) !== null && (numOrNull(draft.trVmaxMs) || 0) >= 3.0 ? 2 : 0,
    });
  }, [draft.trVmaxMs, draft.ivcDiameterMm, draft.ivcCollapseOver50, draft.rvotOrPvObstruction]);

  const rvRes = useMemo(() => {
    if (!draft.tapseMm.trim() && !draft.rvSPrimeCmS.trim()) return null;
    return calculateRvFunctionAndCoupling({
      tapseMm: numOrNull(draft.tapseMm),
      rvSPrimeCmS: numOrNull(draft.rvSPrimeCmS),
      paspMmHg: phRes?.metrics?.paspMmHg ?? null,
    });
  }, [draft.tapseMm, draft.rvSPrimeCmS, phRes?.metrics?.paspMmHg]);

  const diasRes = useMemo(() => {
    if (!draft.mitralECmS.trim()) return null;
    return assessDiastolicFunction({
      guidelineVersion: 'ase_2025',
      pathway: draft.rhythm === 'atrial_fibrillation' ? 'atrial_fibrillation' : 'standard_sinus',
      lvefPercent: lvRes.metrics?.lvefPercent ?? null,
      mitralE: numOrNull(draft.mitralECmS),
      mitralEUnit: 'cm/s',
      mitralA: numOrNull(draft.mitralACmS),
      mitralAUnit: 'cm/s',
      septalEPrimeCmS: numOrNull(draft.septalEPrimeCmS),
      lateralEPrimeCmS: numOrNull(draft.lateralEPrimeCmS),
      laviMlM2: numOrNull(draft.laviMlM2),
      trVelocityMs: numOrNull(draft.trVmaxMs),
      larsPercent: numOrNull(draft.larsPercent),
    });
  }, [draft.rhythm, draft.mitralECmS, draft.mitralACmS, draft.septalEPrimeCmS, draft.lateralEPrimeCmS, draft.laviMlM2, draft.trVmaxMs, draft.larsPercent, lvRes.metrics?.lvefPercent]);

  const setField = <K extends keyof DraftState>(key: K, value: DraftState[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-5">
      {/* Header & Constructed Educational Scenarios Selector */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#9F1239] dark:text-rose-400" />
              <span>Integrated Haemodynamic Case Builder</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Enter manual clinical measurements or load a clearly labelled constructed educational scenario to generate a unified multi-domain haemodynamic summary (BSA, LV, LVOT Flow, Valve Stenosis/Regurgitation, Pulmonary Pressures, 2025 ASE Diastology &amp; RV–PA Coupling).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDraft(DEFAULT_DRAFT)}
            className="inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Normal Baseline</span>
          </button>
        </div>

        {/* 6 Constructed Educational Numerical Scenarios */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#9F1239]" />
            <span>Constructed Educational Numerical Scenarios (6 High-Yield Board Archetypes)</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {CONSTRUCTED_HAEMODYNAMIC_SCENARIOS.map((scen) => (
              <button
                key={scen.id}
                type="button"
                onClick={() => loadScenario(scen)}
                className={`p-3 rounded-lg border text-left space-y-1 transition-colors cursor-pointer ${
                  draft.scenarioId === scen.id
                    ? 'border-[#9F1239] bg-rose-50/40 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#091426] hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">{scen.title}</p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2">
                  {scen.clinicalContext}
                </p>
              </button>
            ))}
          </div>
        </div>

        {activeScenario && (
          <div className="p-3.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs space-y-1">
            <p className="font-mono font-bold text-amber-950 dark:text-amber-200 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
              <span>{activeScenario.explicitNotice}</span>
            </p>
            <p className="text-slate-800 dark:text-slate-200">
              <strong>Teaching Objective:</strong> {activeScenario.learningObjective}
            </p>
          </div>
        )}
      </div>

      {/* Manual Parameter Entry Grid */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <p className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Manual Haemodynamic Parameter Inputs (Leave Unassessed Valve Fields Blank)
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
          <label className="space-y-1"><span className="font-medium">Sex</span><select value={draft.patientSex} onChange={(e) => setField('patientSex', e.target.value as 'male' | 'female')} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426]"><option value="male">Male</option><option value="female">Female</option></select></label>
          <label className="space-y-1"><span className="font-medium">Height (cm)</span><input type="number" value={draft.heightCm} onChange={(e) => setField('heightCm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">Weight (kg)</span><input type="number" value={draft.weightKg} onChange={(e) => setField('weightKg', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">HR (bpm)</span><input type="number" value={draft.heartRateBpm} onChange={(e) => setField('heartRateBpm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">LV EDV (mL)</span><input type="number" value={draft.edvMl} onChange={(e) => setField('edvMl', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">LV ESV (mL)</span><input type="number" value={draft.esvMl} onChange={(e) => setField('esvMl', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>

          <label className="space-y-1"><span className="font-medium">LVOT Ø (mm)</span><input type="number" step="0.5" value={draft.lvotDiameterMm} onChange={(e) => setField('lvotDiameterMm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">LVOT VTI (cm)</span><input type="number" step="0.5" value={draft.lvotVtiCm} onChange={(e) => setField('lvotVtiCm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">AV Vmax (m/s)</span><input type="number" step="0.1" value={draft.avVmaxMs} onChange={(e) => setField('avVmaxMs', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">AV Mean ΔP (mmHg)</span><input type="number" step="1" value={draft.avMeanGradientMmHg} onChange={(e) => setField('avMeanGradientMmHg', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">AV VTI (cm)</span><input type="number" step="1" value={draft.avVtiCm} onChange={(e) => setField('avVtiCm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">TR Vmax (m/s)</span><input type="number" step="0.05" value={draft.trVmaxMs} onChange={(e) => setField('trVmaxMs', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>

          <label className="space-y-1"><span className="font-medium">IVC Ø (mm)</span><input type="number" step="1" value={draft.ivcDiameterMm} onChange={(e) => setField('ivcDiameterMm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">TAPSE (mm)</span><input type="number" step="0.5" value={draft.tapseMm} onChange={(e) => setField('tapseMm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">RV S′ (cm/s)</span><input type="number" step="0.1" value={draft.rvSPrimeCmS} onChange={(e) => setField('rvSPrimeCmS', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">Mitral E (cm/s)</span><input type="number" step="1" value={draft.mitralECmS} onChange={(e) => setField('mitralECmS', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">Mitral A (cm/s)</span><input type="number" step="1" value={draft.mitralACmS} onChange={(e) => setField('mitralACmS', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">LAVI (mL/m²)</span><input type="number" step="1" value={draft.laviMlM2} onChange={(e) => setField('laviMlM2', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>

          <label className="space-y-1"><span className="font-medium">Septal e′ (cm/s)</span><input type="number" step="0.1" value={draft.septalEPrimeCmS} onChange={(e) => setField('septalEPrimeCmS', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">Lateral e′ (cm/s)</span><input type="number" step="0.1" value={draft.lateralEPrimeCmS} onChange={(e) => setField('lateralEPrimeCmS', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">LARS (%)</span><input type="number" step="0.5" value={draft.larsPercent} onChange={(e) => setField('larsPercent', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">MR PISA r (mm)</span><input type="number" step="0.5" value={draft.pisaRadiusMm} onChange={(e) => setField('pisaRadiusMm', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">MR Va (cm/s)</span><input type="number" step="1" value={draft.aliasingVelocityCmS} onChange={(e) => setField('aliasingVelocityCmS', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
          <label className="space-y-1"><span className="font-medium">MR Vmax (m/s)</span><input type="number" step="0.1" value={draft.mrPeakVelocityMs} onChange={(e) => setField('mrPeakVelocityMs', e.target.value)} className="w-full min-h-[36px] px-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] font-mono" /></label>
        </div>

        <div className="flex flex-wrap gap-4 text-xs">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={draft.ivcCollapseOver50} onChange={(e) => setField('ivcCollapseOver50', e.target.checked)} className="accent-[#9F1239]" />
            <span>IVC Collapse &gt;50%</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={draft.rvotOrPvObstruction} onChange={(e) => setField('rvotOrPvObstruction', e.target.checked)} className="accent-[#9F1239]" />
            <span>RVOT / PV Obstruction Present</span>
          </label>
        </div>
      </div>

      {/* Unified Structured Haemodynamic Summary Output */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold font-display text-[#0B1F3A] dark:text-white flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#9F1239] dark:text-rose-400" />
            <span>Integrated Echocardiographic Haemodynamic Report</span>
          </h3>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            BSA: {bsaVal ? `${bsaVal.toFixed(2)} m²` : 'N/A'} · Deterministic Engine
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* LV & Flow Summary */}
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-1.5">
            <p className="font-bold text-[#0B1F3A] dark:text-white">1. LV Systolic Function &amp; Forward Flow</p>
            {lvRes.valid && lvRes.metrics ? (
              <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                LVEF: <strong>{lvRes.metrics.lvefPercent.toFixed(1)}%</strong> · Total SV:{' '}
                {lvRes.metrics.strokeVolumeMl.toFixed(0)} mL · EDVi:{' '}
                {lvRes.metrics.edviMlM2 ? `${lvRes.metrics.edviMlM2.toFixed(0)} mL/m²` : 'N/A'}
              </p>
            ) : (
              <p className="text-rose-700 dark:text-rose-400">Invalid/missing LV EDV/ESV inputs.</p>
            )}
            {lvotRes.valid && lvotRes.metrics && (
              <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                Forward LVOT SV: <strong>{lvotRes.metrics.forwardStrokeVolumeMl.toFixed(0)} mL</strong> · SVI:{' '}
                <strong>
                  {lvotRes.metrics.sviMlM2 ? `${lvotRes.metrics.sviMlM2.toFixed(1)} mL/m²` : 'N/A'}
                </strong>{' '}
                · CI:{' '}
                <strong>
                  {lvotRes.metrics.cardiacIndexLMinM2
                    ? `${lvotRes.metrics.cardiacIndexLMinM2.toFixed(2)} L/min/m²`
                    : 'N/A'}
                </strong>
              </p>
            )}
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {lvRes.classification?.categoryLabel || 'Enter valid LV volumes'} ·{' '}
              {lvotRes.classification?.categoryLabel || ''}
            </p>
          </div>

          {/* Pulmonary Pressure & RV-PA Coupling */}
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-1.5">
            <p className="font-bold text-[#0B1F3A] dark:text-white">2. Right Heart, Pulmonary Pressure &amp; RV–PA Coupling</p>
            {phRes?.valid && phRes.metrics ? (
              <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                RVSP: <strong>{phRes.metrics.rvspMmHg.toFixed(0)} mmHg</strong> · PASP:{' '}
                <strong>
                  {phRes.metrics.paspMmHg !== null ? `${phRes.metrics.paspMmHg.toFixed(0)} mmHg` : 'Blocked (RVOT/PV obstr.)'}
                </strong>{' '}
                · RAP: {phRes.metrics.estimatedRapMmHg} mmHg
              </p>
            ) : (
              <p className="text-slate-500">TR velocity not entered.</p>
            )}
            {rvRes?.valid && rvRes.metrics && (
              <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                TAPSE/PASP:{' '}
                <strong>
                  {rvRes.metrics.tapsePaspRatioMmPerMmHg
                    ? `${rvRes.metrics.tapsePaspRatioMmPerMmHg.toFixed(2)} mm/mmHg`
                    : 'N/A'}
                </strong>
              </p>
            )}
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {phRes?.classification?.categoryLabel || ''} · {rvRes?.classification?.categoryLabel || ''}
            </p>
          </div>

          {/* 2025 ASE Diastolic Function */}
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-1.5">
            <p className="font-bold text-[#0B1F3A] dark:text-white">3. LV Diastolic Function (2025 ASE Update)</p>
            {diasRes?.valid && diasRes.metrics ? (
              <>
                <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                  E/A: {diasRes.metrics.eARatio ? diasRes.metrics.eARatio.toFixed(2) : 'N/A'} · Avg E/e′:{' '}
                  <strong>{diasRes.metrics.averageEEPrimeRatio ? diasRes.metrics.averageEEPrimeRatio.toFixed(1) : 'N/A'}</strong>
                </p>
                <p className="text-[11px] font-semibold text-[#0B1F3A] dark:text-sky-300">
                  {diasRes.classification?.categoryLabel}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {diasRes.classification?.summary}
                </p>
              </>
            ) : (
              <p className="text-slate-500">Enter Mitral E &amp; e′ velocities for diastolic grading.</p>
            )}
          </div>

          {/* Valvular Haemodynamics (AS / MR when entered) */}
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-1.5">
            <p className="font-bold text-[#0B1F3A] dark:text-white">4. Valvular Stenosis &amp; Regurgitation Pathway</p>
            {asRes?.valid && asRes.metrics && (
              <div className="space-y-0.5">
                <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                  AS Continuity AVA: <strong>{asRes.metrics.avaCm2.toFixed(2)} cm²</strong> · DVI:{' '}
                  <strong>{asRes.metrics.dimensionlessIndexVti.toFixed(2)}</strong>
                </p>
                <p className="text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                  {asRes.classification?.categoryLabel}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  {asRes.classification?.summary}
                </p>
              </div>
            )}
            {mrRes?.valid && mrRes.metrics && (
              <div className="space-y-0.5 pt-1">
                <p className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                  MR PISA EROA: <strong>{mrRes.metrics.eroaCm2?.toFixed(2) ?? 'N/A'} cm²</strong> · RVol:{' '}
                  <strong>{mrRes.metrics.regurgitantVolumePisaMl?.toFixed(0) ?? 'N/A'} mL</strong> · RF:{' '}
                  <strong>{mrRes.metrics.regurgitantFractionPercent?.toFixed(0) ?? 'N/A'}%</strong>
                </p>
                <p className="text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                  {mrRes.classification?.categoryLabel}
                </p>
              </div>
            )}
            {!asRes && !mrRes && (
              <p className="text-slate-500">
                No aortic stenosis or mitral regurgitation Doppler inputs entered — valve haemodynamic sub-modules standby.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
