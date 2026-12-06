import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  Ruler,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { ECHO_TEST_FIXTURE_BANNER } from '../../types/echo';
import type {
  EchoCalculationDomainId,
  EchoChallengeParameterKey,
  EchoMeasurementChallengeAttemptResult,
} from '../../types/echoMeasurements';
import {
  ECHO_MEASUREMENT_TOLERANCES,
  evaluateEchoMeasurementAttempt,
} from '../../utils/echoMeasurementValidation';

interface ChallengeDomainSummary {
  id: string;
  label: string;
  clinicalCasesReady: number;
  blockingNote: string;
}

const FIFTEEN_MEASUREMENT_CHALLENGE_DOMAINS: readonly ChallengeDomainSummary[] = [
  { id: 'lv-dims', label: '1. LV Linear Dimensions (LVIDd, LVIDs, IVSd, PWTd)', clinicalCasesReady: 0, blockingNote: 'Requires verified 2D spatial calibration (0/19 authentic cases)' },
  { id: 'lv-volumes', label: '2. LV End-Diastolic & End-Systolic Volumes', clinicalCasesReady: 0, blockingNote: 'Requires calibrated same-patient A4C+A2C pair & ED/ES frames (0/19)' },
  { id: 'lvef-biplane', label: '3. LVEF Calculation (Simpson Biplane Method of Disks)', clinicalCasesReady: 0, blockingNote: 'Requires paired calibrated A4C + A2C contours (0/19)' },
  { id: 'la-volume', label: '4. Left Atrial Volume & LAVI', clinicalCasesReady: 0, blockingNote: 'Requires calibrated LA-focused apical views & BSA (0/19)' },
  { id: 'rv-size-fac', label: '5. RV Basal Dimensions & RV FAC', clinicalCasesReady: 0, blockingNote: 'Requires verified spatial calibration on RV-focused A4C (0/19)' },
  { id: 'tapse-sprime', label: '6. TAPSE & Tricuspid S′', clinicalCasesReady: 0, blockingNote: 'No M-mode / TDI calibrated clinical clips imported (0/19)' },
  { id: 'lvot-diam', label: '7. LVOT Diameter Measurement (Mid-Systolic PLAX)', clinicalCasesReady: 0, blockingNote: 'Requires verified spatial calibration in zoomed PLAX (0/19)' },
  { id: 'lvot-vti', label: '8. LVOT PW Doppler VTI & Forward SV', clinicalCasesReady: 0, blockingNote: '0 spectral Doppler clinical recordings imported (0/19)' },
  { id: 'av-cw', label: '9. Aortic Valve CW Peak Velocity, Mean ΔP & AVA', clinicalCasesReady: 0, blockingNote: '0 calibrated CW Doppler clinical recordings imported (0/19)' },
  { id: 'mv-pht', label: '10. Mitral Stenosis PHT & Planimetry MVA', clinicalCasesReady: 0, blockingNote: 'Requires calibrated CW Doppler / PSAX mitral orifice (0/19)' },
  { id: 'pisa-eroa', label: '11. Valvular Regurgitation PISA, EROA & RVol', clinicalCasesReady: 0, blockingNote: 'Requires calibrated Colour Doppler PISA + CW VTI (0/19)' },
  { id: 'tr-rvsp', label: '12. TR Peak Velocity, IVC RAP & RVSP/PASP', clinicalCasesReady: 0, blockingNote: 'Requires calibrated TR CW Doppler + subcostal IVC (0/19)' },
  { id: 'diastolic-ee', label: '13. Mitral Inflow E/A & Tissue Doppler E/e′', clinicalCasesReady: 0, blockingNote: '0 spectral PW/TDI clinical recordings imported (0/19)' },
  { id: 'wmsi', label: '14. 16/17-Segment Wall Motion Score Index (WMSI)', clinicalCasesReady: 0, blockingNote: 'Requires multi-view specialist-validated segmental scores (0/19)' },
  { id: 'ed-es-frame', label: '15. End-Diastole / End-Systole Frame Selection', clinicalCasesReady: 0, blockingNote: 'Requires verified temporal/ECG frame reference & specialist consensus (0/19)' },
];

interface SoftwareFixtureTask {
  id: string;
  fixtureId: string;
  title: string;
  parameterKey: EchoChallengeParameterKey;
  unit: string;
  prompt: string;
  referenceValue: number;
  methodDocumentation: string;
  calibrationVerified: boolean;
  specialistValidated: boolean;
}

const SOFTWARE_FIXTURE_TASKS: readonly SoftwareFixtureTask[] = [
  {
    id: 'fx-dist-50',
    fixtureId: 'fixture-calibrated-2d-geometry',
    title: 'Calibrated 2D Distance Target (Fixture 1)',
    parameterKey: 'lvidd_mm',
    unit: 'mm',
    prompt: 'Measure Marker A(200,150) → Marker B(450,150) at verified 0.20 mm/px (250 px).',
    referenceValue: 50.0,
    methodDocumentation: '2D inner-edge calibrated linear distance on deterministic geometric grid (0.20 mm/px).',
    calibrationVerified: true,
    specialistValidated: true,
  },
  {
    id: 'fx-area-8',
    fixtureId: 'fixture-calibrated-2d-geometry',
    title: 'Calibrated 2D Polygon Area Target (Fixture 1)',
    parameterKey: 'lv_area_cm2',
    unit: 'cm²',
    prompt: 'Trace the 200 × 100 px calibrated test rectangle (40 × 20 mm).',
    referenceValue: 8.0,
    methodDocumentation: 'Closed shoelace polygon area inside verified 0.20 mm/px calibration region.',
    calibrationVerified: true,
    specialistValidated: true,
  },
  {
    id: 'fx-biplane-edv',
    fixtureId: 'fixture-biplane-disks-math',
    title: "Simpson's Biplane 20-Disk EDV (Fixture 5)",
    parameterKey: 'lv_edv_ml',
    unit: 'mL',
    prompt: 'Compute biplane prolate spheroid volume for paired calibrated ellipses (a=5.0 cm, b=5.0 cm, L=8.0 cm).',
    referenceValue: 104.7,
    methodDocumentation: '20-disk orthogonal chord summation V = (π/4) Σ a_i·b_i·(L/20) on verified 0.20 mm/px paired ellipses.',
    calibrationVerified: true,
    specialistValidated: true,
  },
  {
    id: 'fx-spectral-vmax',
    fixtureId: 'fixture-calibrated-spectral-grid',
    title: 'Spectral Doppler Peak Velocity (Fixture 3)',
    parameterKey: 'doppler_vmax_ms',
    unit: 'm/s',
    prompt: 'Measure peak velocity from baseline y=140 to triangle apex y=340 at verified 0.01 m/s per px.',
    referenceValue: 2.0,
    methodDocumentation: 'Vertical displacement from verified zero-velocity baseline inside calibrated spectral Doppler region.',
    calibrationVerified: true,
    specialistValidated: true,
  },
  {
    id: 'fx-spectral-vti',
    fixtureId: 'fixture-calibrated-spectral-grid',
    title: 'Spectral Doppler VTI Integral (Fixture 3)',
    parameterKey: 'doppler_vti_cm',
    unit: 'cm',
    prompt: 'Integrate triangular synthetic velocity envelope (base 300 ms, peak 2.00 m/s = 200 cm/s).',
    referenceValue: 30.0,
    methodDocumentation: 'Trapezoidal velocity-time integral ∫|v(t)|dt over verified spectral calibration scales.',
    calibrationVerified: true,
    specialistValidated: true,
  },
  {
    id: 'fx-spectral-meangrad',
    fixtureId: 'fixture-calibrated-spectral-grid',
    title: 'True Time-Averaged Mean ΔP vs 4·Vmean² Trap (Fixture 3)',
    parameterKey: 'mean_gradient_mmhg',
    unit: 'mmHg',
    prompt: 'Compute true time-averaged Mean ΔP = (1/T)∫4v(t)²dt for the 2.00 m/s triangular envelope (hint: NOT 4×1.0² = 4.0 mmHg!).',
    referenceValue: 5.3,
    methodDocumentation: 'Exact piecewise-quadratic time-averaged instantaneous Bernoulli integration (1/T)∫4v(t)²dt.',
    calibrationVerified: true,
    specialistValidated: true,
  },
  {
    id: 'fx-uncalibrated-lockout',
    fixtureId: 'fixture-uncalibrated-safeguard',
    title: 'Uncalibrated Clinical Media Scoring Lockout Test (Fixture 4)',
    parameterKey: 'lvot_diameter_mm',
    unit: 'mm',
    prompt: 'Attempt to score a quantitative measurement on uncalibrated media (must be strictly blocked).',
    referenceValue: 21.0,
    methodDocumentation: 'Uncalibrated clinical media lockout verification.',
    calibrationVerified: false,
    specialistValidated: false,
  },
];

export interface EchoMeasurementChallengeProps {
  totalPilotCasesCount?: number;
  onOpenFixtureInViewer?: (fixtureId: string) => void;
}

export function EchoMeasurementChallenge({
  totalPilotCasesCount = 19,
  onOpenFixtureInViewer,
}: EchoMeasurementChallengeProps) {
  const [toleranceDomainFilter, setToleranceDomainFilter] = useState<EchoCalculationDomainId | 'ALL'>('ALL');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, EchoMeasurementChallengeAttemptResult>>({});

  const toleranceList = useMemo(() => {
    const all = Object.values(ECHO_MEASUREMENT_TOLERANCES);
    if (toleranceDomainFilter === 'ALL') return all;
    return all.filter((t) => t.domain === toleranceDomainFilter);
  }, [toleranceDomainFilter]);

  const handleEvaluateTask = (task: SoftwareFixtureTask) => {
    const val = Number(inputs[task.id]);
    if (!Number.isFinite(val)) return;
    const evaluation = evaluateEchoMeasurementAttempt({
      parameterKey: task.parameterKey,
      learnerValue: val,
      referenceValue: task.referenceValue,
      mediaCalibrationVerified: task.calibrationVerified,
      specialistValidated: task.specialistValidated,
      measurementMethod: task.methodDocumentation,
    });
    setResults((prev) => ({ ...prev, [task.id]: evaluation }));
  };

  return (
    <div className="space-y-5">
      {/* Honest Clinical Scoring Readiness Banner */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold font-display text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-[#9F1239] dark:text-rose-400" />
              <span>Echocardiography Measurement Challenge &amp; Clinical Readiness Matrix</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Scored clinical quantitative challenges require verified physical calibration, documented measurement method, and specialist-validated reference values.
            </p>
          </div>
        </div>

        {/* Reconciliation Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Authentic Pilot Cases</p>
            <p className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A] dark:text-white">
              {totalPilotCasesCount} <span className="text-xs font-normal text-slate-500">(20 MP4s)</span>
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Calibrated Spatial / Doppler</p>
            <p className="text-lg font-bold font-mono tabular-nums text-amber-700 dark:text-amber-400">
              0 / {totalPilotCasesCount}
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Confirmed Same-Patient Multi-View</p>
            <p className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A] dark:text-white">
              1 <span className="text-[11px] font-normal text-slate-500">(PLAX+A4C; 0 A4C+A2C)</span>
            </p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#091426] border border-slate-200 dark:border-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Scored Exam-Eligible Cases</p>
            <p className="text-lg font-bold font-mono tabular-nums text-[#9F1239] dark:text-rose-400">
              0 / {totalPilotCasesCount}
            </p>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/70 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" />
          <p>
            <strong>Strict Clinical Honesty Gate:</strong> All {totalPilotCasesCount} authentic clinical
            echocardiography pilot cases are currently 2D TTE cine loops lacking verified physical
            spatial/temporal/Doppler calibration and specialist-validated reference measurements.
            Therefore, <strong>0 clinical measurement challenges</strong> are currently enabled for
            automated scoring. Quantitative grading is exercised below exclusively on clearly labelled
            non-clinical software test fixtures.
          </p>
        </div>

        {/* 15 Challenge Domains Grid */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#0B1F3A] dark:text-white">
            15 Postgraduate Measurement Challenge Domains (Clinical Readiness Audit)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {FIFTEEN_MEASUREMENT_CHALLENGE_DOMAINS.map((d) => (
              <div
                key={d.id}
                className="p-2.5 rounded-lg bg-slate-50/70 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#0B1F3A] dark:text-slate-100">{d.label}</p>
                  <span className="font-mono text-[11px] text-slate-500 shrink-0">
                    {d.clinicalCasesReady} ready
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{d.blockingNote}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Software Test Fixture Quantitative Scoring Bench */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950 dark:text-amber-200">
          <span className="font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <span>{ECHO_TEST_FIXTURE_BANNER}</span>
          </span>
          <span className="font-mono text-[11px]">
            Deterministic Software Tolerance &amp; Scoring Lockout Verification
          </span>
        </div>

        <div className="space-y-3">
          {SOFTWARE_FIXTURE_TASKS.map((task) => {
            const tol = ECHO_MEASUREMENT_TOLERANCES[task.parameterKey];
            const res = results[task.id];
            return (
              <div
                key={task.id}
                className="p-4 rounded-lg bg-slate-50/70 dark:bg-[#091426] border border-slate-200 dark:border-slate-800 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                      {task.calibrationVerified ? (
                        <Ruler className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
                      )}
                      <span>{task.title}</span>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{task.prompt}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Parameter: {tol.label} · Tolerance: ±{tol.absoluteTolerance} {tol.unit}
                      {tol.relativeTolerancePercent ? ` (or ±${tol.relativeTolerancePercent}%)` : ''}
                    </p>
                  </div>
                  {onOpenFixtureInViewer && (
                    <button
                      type="button"
                      onClick={() => onOpenFixtureInViewer(task.fixtureId)}
                      className="px-2.5 min-h-[34px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-[11px] font-medium text-[#0B1F3A] dark:text-sky-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap cursor-pointer"
                    >
                      Open in Viewer
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    placeholder={`Enter value (${task.unit})`}
                    value={inputs[task.id] ?? ''}
                    onChange={(e) => setInputs((p) => ({ ...p, [task.id]: e.target.value }))}
                    className="w-44 min-h-[38px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => handleEvaluateTask(task)}
                    disabled={!inputs[task.id]?.trim()}
                    className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>Evaluate Attempt</span>
                  </button>
                </div>

                {res && (
                  <div
                    className={`p-3 rounded-lg border text-xs space-y-1 ${
                      !res.scorable
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-200'
                        : res.passed
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <p className="font-semibold flex items-center gap-1.5">
                      {!res.scorable ? (
                        <Lock className="w-3.5 h-3.5" />
                      ) : res.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      )}
                      <span>{res.feedbackSummary}</span>
                    </p>
                    {res.scorable && res.referenceValue !== null && res.absoluteError !== null && (
                      <p className="font-mono text-[11px]">
                        Your value: {res.learnerValue} {task.unit} · Reference: {res.referenceValue}{' '}
                        {task.unit} · Error: {res.absoluteError.toFixed(2)} {task.unit} · Applied:{' '}
                        {res.appliedToleranceDescription}
                      </p>
                    )}
                    {res.blockingReasons.length > 0 && (
                      <ul className="list-disc pl-4 text-[11px]">
                        {res.blockingReasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Parameter-Specific Clinically Justified Tolerance Registry */}
      <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              Parameter-Specific Clinical Acceptance Tolerances (24 Parameters)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Clinically justified tolerances reflecting inter-observer variability and squared-error sensitivity (e.g., LVOT diameter ±1.0 mm) rather than arbitrary universal percentage bands.
            </p>
          </div>
          <select
            value={toleranceDomainFilter}
            onChange={(e) => setToleranceDomainFilter(e.target.value as EchoCalculationDomainId | 'ALL')}
            className="min-h-[36px] px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#091426] text-xs"
          >
            <option value="ALL">All Domains (24)</option>
            <option value="lv-function">LV Function</option>
            <option value="chamber-quantification">Chamber Quantification</option>
            <option value="rv-function">RV Function</option>
            <option value="doppler-haemodynamics">Doppler &amp; Haemodynamics</option>
            <option value="aortic-stenosis">Aortic Stenosis</option>
            <option value="mitral-stenosis">Mitral Stenosis</option>
            <option value="valvular-regurgitation">Valvular Regurgitation</option>
            <option value="pulmonary-pressure">Pulmonary Pressure</option>
            <option value="diastolic-function">Diastolic Function</option>
            <option value="advanced-strain">WMSI &amp; Strain</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-3">Parameter</th>
                <th className="py-2 pr-3">Tolerance</th>
                <th className="py-2 pr-3">Calibrated Media</th>
                <th className="py-2">Clinical Justification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {toleranceList.map((tol) => (
                <tr key={tol.parameterKey} className="align-top">
                  <td className="py-2 pr-3 font-semibold text-[#0B1F3A] dark:text-white whitespace-nowrap">
                    {tol.label}
                  </td>
                  <td className="py-2 pr-3 font-mono tabular-nums whitespace-nowrap text-emerald-700 dark:text-emerald-400">
                    ±{tol.absoluteTolerance} {tol.unit}
                    {tol.relativeTolerancePercent ? ` / ±${tol.relativeTolerancePercent}%` : ''}
                  </td>
                  <td className="py-2 pr-3 whitespace-nowrap text-slate-600 dark:text-slate-300">
                    {tol.requiresCalibratedMedia ? 'Required' : 'Derived / Qualitative'}
                  </td>
                  <td className="py-2 text-slate-600 dark:text-slate-400">{tol.clinicalJustification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
