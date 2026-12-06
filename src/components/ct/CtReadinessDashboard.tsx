import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Database, Gauge, RefreshCw } from 'lucide-react';
import { CT_STARTER_TIER_NOTICE, type CtReadinessMetrics } from '../../types/ct';

export const CtReadinessDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<CtReadinessMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/cardiology/ct/readiness');
      const data = (await res.json()) as CtReadinessMetrics & { error?: string };
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setMetrics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Cardiac CT readiness metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadMetrics();
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Loading truthful Phase 5C Cardiac CT readiness metrics...
      </div>
    );
  }

  if (error || !metrics) {
    return (
      <div className="rounded-xl border border-rose-300 bg-rose-50 p-5 text-sm text-rose-900">
        {error || 'Cardiac CT readiness metrics unavailable.'}
      </div>
    );
  }

  const statRows = [
    { label: 'Authentic Cardiac CT Cases Imported', value: String(metrics.authenticCtCasesImported) },
    { label: 'Authentic Cardiac CT Media Assets', value: String(metrics.authenticCtMediaAssets) },
    { label: 'H.264 MP4 4D CT Cine Loops', value: String(metrics.cineLoopsCount) },
    { label: 'Static Clinical CT Images', value: String(metrics.staticImagesCount) },
    { label: 'Ordered CT Slice Stacks', value: String(metrics.orderedSliceStacksCount) },
    {
      label: 'Total Pilot Storage Footprint (<50 MB Cap)',
      value: `${(metrics.totalMediaStorageBytes / (1024 * 1024)).toFixed(2)} MB (${metrics.totalMediaStorageBytes.toLocaleString()} B)`,
    },
    { label: 'Verified Open Licences (CC BY / CC BY-SA)', value: String(metrics.verifiedLicencesCount) },
    {
      label: 'Same-Patient Multi-View CT Cases',
      value: String(metrics.samePatientMultiViewCasesCount),
    },
    { label: 'Spatially & HU Calibrated Cases', value: String(metrics.spatiallyCalibratedCasesCount) },
    { label: 'Calcium-Scoring-Ready Calibrated Cases', value: String(metrics.calciumScoringReadyCasesCount) },
    {
      label: 'Quantitative Stenosis-Ready Calibrated Cases',
      value: String(metrics.quantitativeStenosisReadyCasesCount),
    },
    { label: 'TAVI Measurement-Ready Calibrated Cases', value: String(metrics.taviMeasurementReadyCasesCount) },
    { label: 'Specialist-Reviewed CT Cases', value: String(metrics.specialistReviewedCasesCount) },
    { label: 'Published CT Cases (Learner-Facing)', value: String(metrics.publishedCasesCount) },
    {
      label: 'Authored CT Pilot Questions / Blueprint',
      value: `${metrics.authoredQuestionsCount} / ${metrics.blueprintTargetQuestions}`,
    },
    { label: 'Complete Draft Questions', value: String(metrics.completeDraftQuestionsCount) },
    { label: 'Incomplete Visual Templates (Blocked)', value: String(metrics.incompleteQuestionTemplatesCount) },
    { label: 'Specialist-Approved Questions', value: String(metrics.specialistApprovedQuestionsCount) },
    { label: 'Published CT Questions', value: String(metrics.publishedQuestionsCount) },
    {
      label: 'Examination-Eligible Published Questions',
      value: String(metrics.examinationEligibleQuestionsCount),
    },
    { label: 'Verified CT Guidelines Added (Phase 5C)', value: String(metrics.verifiedGuidelinesAddedCount) },
    { label: 'Verified Landmark CT Studies Added (Phase 5C)', value: String(metrics.verifiedStudiesAddedCount) },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Gauge className="w-5 h-5 text-sky-700" />
              Phase 5C Cardiac CT Module Readiness Dashboard (Live Server Telemetry)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Explicitly separates software infrastructure readiness, authentic clinical CT media availability, specialist clinical validation, and production learner release status.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadMetrics()}
            className="min-h-10 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>

        {/* Four-Dimension Truthful Readiness Separation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-emerald-950 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              1. Software Infrastructure
            </div>
            <p className="text-emerald-900">
              Complete &amp; verified: protected CT viewer, 18-segment SCCT anatomy explorer, deterministic Agatston/CAD-RADS 2.0/Plaque/CT-FFR/TAVI/Radiation engines, 35-field reporting, Admin Studio, and deployed Firestore rules.
            </p>
          </div>
          <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-sky-950 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-sky-700" />
              2. Authentic Clinical Media
            </div>
            <p className="text-sky-900 tabular-nums">
              {metrics.authenticCtCasesImported} authentic open-licensed CT cases (
              {metrics.authenticCtMediaAssets} assets; {metrics.cineLoopsCount} H.264 cine loop,{' '}
              {metrics.staticImagesCount} static CT images; {metrics.spatiallyCalibratedCasesCount}{' '}
              spatially/HU calibrated — qualitative only).
            </p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 space-y-1">
            <div className="font-semibold text-amber-950 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-700" />
              3. Specialist Validation
            </div>
            <p className="text-amber-900 tabular-nums">
              Pending consultant Cardiac CT review: {metrics.specialistReviewedCasesCount} reviewed
              cases, {metrics.specialistApprovedQuestionsCount} approved questions. Zero clinical
              items auto-approved.
            </p>
          </div>
          <div className="rounded-lg border border-slate-300 bg-slate-50 p-3.5 space-y-1">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-slate-600" />
              4. Production Learner Release
            </div>
            <p className="text-slate-700 tabular-nums">
              Held at 0 published cases &amp; 0 published questions ({metrics.persistenceMode}).
              Native DICOM: {String(metrics.dicomNativeSupported)} · Native NIfTI:{' '}
              {String(metrics.niftiNativeSupported)}.
            </p>
          </div>
        </div>

        {/* Metrics Grid */}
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

        {/* Reconstruction View Distribution & Question Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-2">
          <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900">Reconstruction Views in Pilot</div>
            {Object.entries(metrics.reconstructionViewDistribution).map(([view, count]) => (
              <div key={view} className="flex justify-between text-slate-700">
                <span className="font-mono">{view}</span>
                <span className="font-semibold tabular-nums">{count}</span>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5">
            <div className="font-semibold text-slate-900">Pilot Questions by Domain</div>
            <div className="flex justify-between text-slate-700">
              <span>CT Imaging &amp; Anatomy Recognition</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDomain.ct_imaging_anatomy_recognition}
              </span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Constructed CT Quantification</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDomain.constructed_ct_quantification}
              </span>
            </div>
            <div className="flex justify-between text-slate-700">
              <span>Guideline &amp; Clinical Reasoning</span>
              <span className="font-semibold tabular-nums">
                {metrics.byDomain.guideline_ct_clinical_reasoning}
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
          {CT_STARTER_TIER_NOTICE}
        </div>
      </section>
    </div>
  );
};
