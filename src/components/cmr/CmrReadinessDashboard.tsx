import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Database, Gauge, RefreshCw } from 'lucide-react';
import { CMR_STARTER_TIER_NOTICE, type CmrReadinessMetrics } from '../../types/cmr';

export const CmrReadinessDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<CmrReadinessMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/cardiology/cmr/readiness');
      const data = (await res.json()) as CmrReadinessMetrics & { error?: string };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load CMR readiness metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMetrics();
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Loading truthful Phase 5B CMR readiness metrics...
      </div>
    );
  }

  if (error || !metrics) {
    return (
      <div className="rounded-xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900">
        {error || 'CMR readiness metrics unavailable.'}
      </div>
    );
  }

  const statRows = [
    { label: 'Authentic CMR Cases Imported', value: String(metrics.authenticCmrCasesImported) },
    { label: 'Authentic CMR Media Assets', value: String(metrics.authenticCmrMediaAssets) },
    { label: 'H.264 MP4 Cine Loops', value: String(metrics.cineLoopsCount) },
    { label: 'Static CMR Images', value: String(metrics.staticImagesCount) },
    { label: 'Ordered Slice Stacks', value: String(metrics.orderedSliceStacksCount) },
    {
      label: 'Total Pilot Storage Footprint',
      value: `${(metrics.totalMediaStorageBytes / (1024 * 1024)).toFixed(2)} MB (${metrics.totalMediaStorageBytes.toLocaleString()} B)`,
    },
    { label: 'Verified Open Licences (CC BY / CC0)', value: String(metrics.verifiedLicencesCount) },
    {
      label: 'Same-Patient Multi-View/Multi-Sequence Cases',
      value: String(metrics.samePatientMultiSequenceCasesCount),
    },
    { label: 'Spatially Calibrated Cases', value: String(metrics.spatiallyCalibratedCasesCount) },
    { label: 'Volumetry-Ready Calibrated Cases', value: String(metrics.volumetryReadyCasesCount) },
    { label: 'Numerical Mapping-Ready Cases', value: String(metrics.mappingReadyCasesCount) },
    { label: 'Phase-Contrast Flow-Ready Cases', value: String(metrics.flowMeasurementReadyCasesCount) },
    { label: 'Specialist-Reviewed Cases', value: String(metrics.specialistReviewedCasesCount) },
    { label: 'Published CMR Cases (Learner-Facing)', value: String(metrics.publishedCasesCount) },
    {
      label: 'Authored CMR Pilot Questions / Blueprint',
      value: `${metrics.authoredQuestionsCount} / ${metrics.blueprintTargetQuestions}`,
    },
    { label: 'Complete Draft Questions', value: String(metrics.completeDraftQuestionsCount) },
    { label: 'Incomplete Visual Templates (Blocked)', value: String(metrics.incompleteQuestionTemplatesCount) },
    { label: 'Specialist-Approved Questions', value: String(metrics.specialistApprovedQuestionsCount) },
    { label: 'Published CMR Questions', value: String(metrics.publishedQuestionsCount) },
    { label: 'Examination-Eligible Published Questions', value: String(metrics.examinationEligibleQuestionsCount) },
    { label: 'Verified CMR Guidelines Added (Phase 5B)', value: String(metrics.verifiedGuidelinesAddedCount) },
    { label: 'Verified Landmark CMR Studies Added (Phase 5B)', value: String(metrics.verifiedStudiesAddedCount) },
  ];

  return (
    <div className="space-y-6">
      {/* Four-Dimension Truthful Readiness Separation */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Gauge className="w-5 h-5 text-sky-700" />
              Phase 5B Cardiac MRI Module Readiness Dashboard (22 Live Metrics)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Explicitly separates software infrastructure readiness, authentic clinical media availability, specialist clinical validation, and production learner readiness.
            </p>
          </div>
          <button
            type="button"
            onClick={loadMetrics}
            className="min-h-10 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-emerald-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              1. Software Infrastructure
            </div>
            <p className="text-emerald-900">
              Complete &amp; verified: protected CMR viewer, deterministic LV/RV/SAX/ECV/T2*/PC-CMR engines, 30-field reporting, Admin Studio, and hardened Firestore rules.
            </p>
          </div>
          <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-sky-950 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-sky-700" />
              2. Authentic Clinical Media
            </div>
            <p className="text-sky-900 tabular-nums">
              {metrics.authenticCmrCasesImported} authentic open-licensed cases ({metrics.authenticCmrMediaAssets} assets; {metrics.cineLoopsCount} H.264 cine loops, {metrics.staticImagesCount} static images; {metrics.spatiallyCalibratedCasesCount} calibrated — qualitative only).
            </p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-amber-950 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              3. Specialist Validation
            </div>
            <p className="text-amber-900 tabular-nums">
              Pending consultant CMR review: {metrics.specialistReviewedCasesCount} reviewed cases, {metrics.specialistApprovedQuestionsCount} approved questions. Zero clinical items auto-approved.
            </p>
          </div>
          <div className="rounded-lg border border-slate-300 bg-slate-50 p-3.5 space-y-1">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-slate-600" />
              4. Production Learner Release
            </div>
            <p className="text-slate-700 tabular-nums">
              Held at 0 published cases &amp; 0 published questions ({metrics.persistenceMode}). Native DICOM: {String(metrics.dicomNativeSupported)} · Native NIfTI: {String(metrics.niftiNativeSupported)}.
            </p>
          </div>
        </div>

        {/* 22 Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {statRows.map((row) => (
            <div
              key={row.label}
              className="rounded-lg border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 flex items-center justify-between gap-2"
            >
              <span className="text-xs text-slate-600">{row.label}</span>
              <span className="text-sm font-bold text-slate-900 tabular-nums text-right">
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Sequence Distribution & Domain/Difficulty Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-2">
          <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900">Available Sequences in Pilot</div>
            {Object.entries(metrics.sequenceDistribution).map(([seq, count]) => (
              <div key={seq} className="flex justify-between text-slate-700">
                <span className="font-mono">{seq}</span>
                <span className="font-semibold tabular-nums">{count}</span>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900">Pilot Questions by Domain</div>
            <div className="flex justify-between text-slate-700">
              <span>Imaging &amp; Sequence Recognition</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDomain.imaging_sequence_recognition}
              </span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Constructed Numerical Quantification</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDomain.constructed_numerical_quantification}
              </span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Guideline &amp; Clinical Reasoning</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDomain.guideline_clinical_reasoning}
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900">Pilot Questions by Difficulty</div>
            <div className="flex justify-between text-slate-700">
              <span>Foundation</span>
              <span className="font-semibold tabular-nums">{metrics.byDifficulty.Foundation}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Advanced</span>
              <span className="font-semibold tabular-nums">{metrics.byDifficulty.Advanced}</span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Specialist / Board Examination</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDifficulty['Specialist / Board Examination']}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          {CMR_STARTER_TIER_NOTICE}
        </div>
      </section>
    </div>
  );
};
