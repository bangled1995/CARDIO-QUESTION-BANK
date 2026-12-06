import React, { useCallback, useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, ShieldAlert } from 'lucide-react';
import type { HaemodynamicReadinessMetrics } from '../../types/haemodynamics';

export const HaemodynamicReadinessDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<HaemodynamicReadinessMetrics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const resp = await fetch('/api/cardiology/haemodynamics/readiness');
      const data = (await resp.json()) as HaemodynamicReadinessMetrics & { error?: string };
      if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load readiness metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMetrics();
  }, [loadMetrics]);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
              Truthful Programme Telemetry · Zero Inflated Readiness Metrics
            </div>
            <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
              Invasive Haemodynamics Performance &amp; Readiness Dashboard
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Explicitly distinguishes software infrastructure readiness, authentic clinical media inventory, quantitative calibration readiness, specialist validation, and production learner release status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadMetrics()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Metrics</span>
          </button>
        </div>

        {error && <p className="mt-3 text-xs text-[#9F1239]">{error}</p>}

        {metrics && (
          <div className="mt-5 space-y-5">
            {/* Production Learner Gate Banner */}
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <div className="font-bold">
                  Production Scored Examinations: {metrics.productionScoredExamsEnabled ? 'ENABLED' : 'DISABLED (0 Published Items · Pending Specialist Validation)'}
                </div>
                <p className="mt-0.5 text-[11px]">
                  Persistence mode: <span className="font-mono">{metrics.persistenceMode}</span> · Firestore seeding:{' '}
                  <span className="font-mono">{metrics.firestoreSeedingStatus}</span> · Storage used:{' '}
                  <span className="font-mono">{(metrics.totalMediaStorageBytes / (1024 * 1024)).toFixed(2)} MB</span>
                </p>
              </div>
            </div>

            {/* Domain 1: Authentic Clinical Media vs Schematic Waveforms */}
            <div>
              <h4 className="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-wider text-slate-500">
                1. Authentic Clinical Media &amp; Calibration Readiness
              </h4>
              <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  { label: 'Authentic Clinical Cases', val: metrics.authenticClinicalCasesCount },
                  { label: 'Authentic Static Images', val: metrics.authenticStaticImagesCount },
                  { label: 'Authentic Numerical Files', val: metrics.authenticNumericalRecordingsCount },
                  { label: 'Authentic Videos', val: metrics.authenticVideosCount },
                  { label: 'Schematic Models (Excluded)', val: metrics.educationalSchematicRecordingsCount },
                  { label: 'Simultaneous Multichannel', val: metrics.simultaneousMultichannelRecordingsCount },
                  { label: 'ECG-Linked Recordings', val: metrics.ecgLinkedRecordingsCount },
                  { label: 'Respiratory-Linked', val: metrics.respiratoryLinkedRecordingsCount },
                  { label: 'Pressure / Time Calibrated', val: `${metrics.pressureCalibratedCasesCount} / ${metrics.timeCalibratedCasesCount}` },
                  { label: 'Quantitative Ready Cases', val: metrics.quantitativeMeasurementReadyCasesCount },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {c.label}
                    </div>
                    <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {c.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain 2: Question Bank & Specialist Governance */}
            <div>
              <h4 className="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-wider text-slate-500">
                2. Question Bank, Specialist Governance &amp; Publication Status
              </h4>
              <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[
                  { label: 'Authored Pilot Questions', val: `${metrics.authoredQuestionsCount} / ${metrics.blueprintTargetQuestions}` },
                  { label: 'Complete Drafts', val: metrics.completeDraftQuestionsCount },
                  { label: 'Incomplete Templates', val: metrics.incompleteQuestionTemplatesCount },
                  { label: 'Deferred Remaining (Not Gen)', val: metrics.remainingDeferredQuestionsCount },
                  { label: 'Teaching-Only Items', val: metrics.teachingOnlyQuestionsCount },
                  { label: 'Exam-Eligible (Post-Approval)', val: metrics.scoredExamEligibleQuestionsCount },
                  { label: 'Specialist Reviewed Cases', val: metrics.specialistReviewedCasesCount },
                  { label: 'Published Clinical Cases', val: metrics.publishedCasesCount },
                  { label: 'Specialist Approved Questions', val: metrics.specialistApprovedQuestionsCount },
                  { label: 'Published Learner Questions', val: metrics.publishedQuestionsCount },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {c.label}
                    </div>
                    <div className="mt-1 font-mono text-lg font-bold text-[#0B1F3A] dark:text-white">
                      {c.val}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain 3: Evidence & Curriculum Distribution */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50 space-y-2">
                <div className="font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Pilot Question Distribution (30 Items)</span>
                </div>
                <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                  <span>Waveform Interpretation: {metrics.byDomain.waveform_interpretation}</span>
                  <span>Constructed Numerical: {metrics.byDomain.constructed_numerical_calculation}</span>
                  <span>Guideline Reasoning: {metrics.byDomain.guideline_clinical_reasoning}</span>
                  <span>Foundation: {metrics.byDifficulty.Foundation}</span>
                  <span>Advanced: {metrics.byDifficulty.Advanced}</span>
                  <span>Specialist / Board: {metrics.byDifficulty['Specialist / Board Examination']}</span>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50 space-y-2">
                <div className="font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <span>Evidence Registry Additions &amp; Limitations</span>
                </div>
                <div className="text-[11px] space-y-1 text-slate-600 dark:text-slate-300">
                  <div>• Phase 5D Verified Guideline Additions: <strong>+{metrics.guidelineAdditionsCount}</strong> (61 → 69 total)</div>
                  <div>• Phase 5D Verified Landmark Study Additions: <strong>+{metrics.primaryStudyAdditionsCount}</strong> (58 → 69 total)</div>
                  <div>• Quantitative clinical cursor readout remains locked until digitally calibrated pressure/time recordings are ingested and specialist-validated.</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
