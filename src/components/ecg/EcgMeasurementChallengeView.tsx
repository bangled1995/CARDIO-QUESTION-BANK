import React, { useMemo, useState } from 'react';
import { CheckCircle2, Info, Ruler, ShieldCheck, XCircle } from 'lucide-react';
import {
  ECG_SIMULATED_FIXTURE_BY_ID,
  ECG_SIMULATED_TEST_FIXTURES,
  MANDATORY_SIMULATED_FIXTURE_LABEL,
} from '../../data/ecgTestFixtures';
import type {
  CardiologyEcgQuestionRecord,
  EcgCaliperResult,
  EcgMeasurementChallengeSpec,
  EcgMeasurementEvaluationResult,
  EcgMeasurementParameterType,
} from '../../types/ecg';
import {
  ECG_MEASUREMENT_PARAMETER_POLICIES,
  evaluateEcgMeasurementSubmission,
} from '../../utils/ecgMeasurementChallenge';
import { EcgCalculatorsPanel } from './EcgCalculatorsPanel';
import { InteractiveEcgViewer } from './InteractiveEcgViewer';

interface EcgMeasurementChallengeViewProps {
  isDarkTheme: boolean;
  publishedMeasurementQuestions: CardiologyEcgQuestionRecord[];
  unpublishedTemplateCount: number;
}

const ALL_PARAMETERS: EcgMeasurementParameterType[] = [
  'rr_interval',
  'heart_rate',
  'pr_interval',
  'qrs_duration',
  'qt_interval',
  'qtc_interval',
  'st_deviation',
  'wave_amplitude',
  'frontal_qrs_axis',
];

export const EcgMeasurementChallengeView: React.FC<EcgMeasurementChallengeViewProps> = ({
  isDarkTheme,
  publishedMeasurementQuestions,
  unpublishedTemplateCount,
}) => {
  const [selectedFixtureId, setSelectedFixtureId] = useState<string>(
    ECG_SIMULATED_TEST_FIXTURES[0].id
  );
  const [selectedParam, setSelectedParam] = useState<EcgMeasurementParameterType>('rr_interval');
  const [latestCaliper, setLatestCaliper] = useState<EcgCaliperResult | null>(null);
  const [learnerInput, setLearnerInput] = useState('');
  const [evaluation, setEvaluation] = useState<EcgMeasurementEvaluationResult | null>(null);

  const activeFixture =
    ECG_SIMULATED_FIXTURE_BY_ID[selectedFixtureId] || ECG_SIMULATED_TEST_FIXTURES[0];

  const activeFixtureSpec: EcgMeasurementChallengeSpec = useMemo(() => {
    const gt = activeFixture.knownGroundTruth;
    const policy = ECG_MEASUREMENT_PARAMETER_POLICIES[selectedParam];
    let referenceValue = gt.rrIntervalMs;
    let targetLead: EcgMeasurementChallengeSpec['targetLead'] = 'II';

    switch (selectedParam) {
      case 'rr_interval':
        referenceValue = gt.rrIntervalMs;
        targetLead = 'II';
        break;
      case 'heart_rate':
        referenceValue = gt.heartRateBpm;
        targetLead = 'II';
        break;
      case 'pr_interval':
        referenceValue = gt.prIntervalMs;
        targetLead = 'II';
        break;
      case 'qrs_duration':
        referenceValue = gt.qrsDurationMs;
        targetLead = 'V2';
        break;
      case 'qt_interval':
        referenceValue = gt.qtIntervalMs;
        targetLead = 'II';
        break;
      case 'qtc_interval':
        referenceValue = gt.qtcFridericiaMs;
        targetLead = 'II';
        break;
      case 'st_deviation':
        referenceValue = gt.v2StElevationMv;
        targetLead = 'V2';
        break;
      case 'wave_amplitude':
        referenceValue = gt.leadIIRWaveMv;
        targetLead = 'II';
        break;
      case 'frontal_qrs_axis':
        referenceValue = gt.frontalQrsAxisDeg;
        targetLead = 'I+aVF';
        break;
    }

    return {
      parameter: selectedParam,
      unit: policy.unit,
      targetLead,
      referenceValue,
      toleranceAbs: policy.defaultToleranceAbs,
      specialistReferenceValidated: true,
      instruction: `Measure ${policy.label} on lead ${targetLead} using the digital calipers (or calculators panel for QTc/axis) and submit your value.`,
      clinicalInterpretationGuidance: `Mathematical software fixture ground truth (${activeFixture.waveform.samplingFrequencyHz} Hz, calibrated at 25/50 mm/s and 5/10/20 mm/mV).`,
    };
  }, [activeFixture, selectedParam]);

  const handleImportFromCaliper = () => {
    if (!latestCaliper) return;
    if (selectedParam === 'heart_rate' && latestCaliper.calculatedHeartRateBpm !== null) {
      setLearnerInput(latestCaliper.calculatedHeartRateBpm.toFixed(1));
    } else if (selectedParam === 'st_deviation') {
      setLearnerInput(latestCaliper.signedVoltageMv.toFixed(2));
    } else if (selectedParam === 'wave_amplitude') {
      setLearnerInput(latestCaliper.absVoltageMv.toFixed(2));
    } else {
      setLearnerInput(latestCaliper.deltaTimeMs.toFixed(1));
    }
  };

  const handleCheckMeasurement = (e: React.FormEvent) => {
    e.preventDefault();
    const numericVal = Number(learnerInput);
    const result = evaluateEcgMeasurementSubmission({
      spec: activeFixtureSpec,
      learnerValue: numericVal,
    });
    setEvaluation(result);
  };

  return (
    <div className="space-y-6">
      {/* Authentic Clinical Measurement Challenges Governance Notice */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-2.5">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="h-5 w-5 text-[#9F1239] dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              ECG Measurement Challenge Mode (Parameter-Specific Clinical Tolerances)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {publishedMeasurementQuestions.length > 0
                ? `${publishedMeasurementQuestions.length} specialist-validated clinical ECG measurement challenges are published and active.`
                : `0 authentic clinical ECG measurement challenges are published yet (${unpublishedTemplateCount} Domain B measurement templates are linked to the 20 PTB-XL pilot recordings in the Admin ECG Question Studio awaiting specialist caliper reference validation). Automated grading is intentionally disabled on any authentic recording lacking a specialist-validated numerical reference.`}
            </p>
          </div>
        </div>
      </section>

      {/* Parameter-Specific Tolerance Reference Strip */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2.5">
          Supported Measurement Challenge Parameters &amp; Clinical Acceptance Tolerances
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          {ALL_PARAMETERS.map((param) => {
            const p = ECG_MEASUREMENT_PARAMETER_POLICIES[param];
            const active = selectedParam === param;
            return (
              <button
                key={param}
                type="button"
                onClick={() => {
                  setSelectedParam(param);
                  setEvaluation(null);
                  setLearnerInput('');
                }}
                className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0B1F3A] bg-slate-50 dark:border-rose-500 dark:bg-slate-900'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50/70 dark:hover:bg-slate-900/40'
                }`}
              >
                <div className="font-semibold text-[#0B1F3A] dark:text-white">{p.label}</div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Tolerance: ±{p.defaultToleranceAbs} {p.unit}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Simulated Fixture Calibration Challenge */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">
              {MANDATORY_SIMULATED_FIXTURE_LABEL}
            </p>
            <h3 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white mt-0.5">
              Caliper Challenge: {ECG_MEASUREMENT_PARAMETER_POLICIES[selectedParam].label} (Lead{' '}
              {activeFixtureSpec.targetLead})
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {ECG_MEASUREMENT_PARAMETER_POLICIES[selectedParam].caliperTip}
            </p>
          </div>
          <select
            aria-label="Select simulated calibration fixture"
            value={selectedFixtureId}
            onChange={(e) => {
              setSelectedFixtureId(e.target.value);
              setEvaluation(null);
            }}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100"
          >
            {ECG_SIMULATED_TEST_FIXTURES.map((fx) => (
              <option key={fx.id} value={fx.id}>
                {fx.label}
              </option>
            ))}
          </select>
        </div>

        <form onSubmit={handleCheckMeasurement} className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <Ruler className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
            <input
              type="number"
              step="any"
              required
              value={learnerInput}
              onChange={(e) => setLearnerInput(e.target.value)}
              placeholder={`Value in ${activeFixtureSpec.unit}`}
              className="w-44 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono text-xs text-[#0B1F3A] dark:text-slate-100"
            />
            <span className="font-mono text-xs text-slate-500">{activeFixtureSpec.unit}</span>
          </div>

          <button
            type="button"
            disabled={!latestCaliper}
            onClick={handleImportFromCaliper}
            className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-[#0B1F3A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
          >
            Copy Active Caliper Value
          </button>

          <button
            type="submit"
            className="rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-4 py-2 text-xs font-semibold text-white hover:bg-[#132E54] dark:hover:bg-[#BE123C] cursor-pointer"
          >
            Evaluate Measurement (±{activeFixtureSpec.toleranceAbs} {activeFixtureSpec.unit})
          </button>
        </form>

        {evaluation && (
          <div
            className={`rounded-lg border p-3.5 text-xs space-y-1.5 ${
              !evaluation.gradable
                ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                : evaluation.passed
                ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold">
              {!evaluation.gradable ? (
                <Info className="h-4 w-4 shrink-0" />
              ) : evaluation.passed ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
              ) : (
                <XCircle className="h-4 w-4 shrink-0 text-[#9F1239] dark:text-rose-400" />
              )}
              <span>
                {!evaluation.gradable
                  ? 'Not Gradable'
                  : evaluation.passed
                  ? 'Passed — Within Clinical Tolerance'
                  : 'Outside Tolerance — Recheck Caliper Placement'}
              </span>
            </div>
            <p className="leading-relaxed">{evaluation.explanation}</p>
            <p className="font-mono text-[11px] opacity-80">{evaluation.gridEquivalentNote}</p>
          </div>
        )}
      </section>

      <InteractiveEcgViewer
        waveform={activeFixture.waveform}
        annotations={activeFixture.sampleAnnotations}
        learnerMode={false}
        answerSubmitted={true}
        isDarkTheme={isDarkTheme}
        onCaliperMeasured={setLatestCaliper}
        defaultToolbarCollapsedOnMobile={false}
      />

      <EcgCalculatorsPanel latestCaliper={latestCaliper} />
    </div>
  );
};
