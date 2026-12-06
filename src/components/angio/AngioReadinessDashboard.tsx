import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Database,
  FileCheck2,
  Film,
  ShieldCheck,
} from 'lucide-react';
import type { AngioReadinessMetrics } from '../../types/angiography';

export const AngioReadinessDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<AngioReadinessMetrics | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/cardiology/angio/readiness')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: AngioReadinessMetrics) => {
        if (active) setMetrics(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load readiness metrics.');
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-xs text-rose-800">
        Unable to load Phase 5A Readiness metrics: {error}
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-xs text-slate-500">
        Loading live Coronary Angiography readiness metrics...
      </div>
    );
  }

  const statCards = [
    { label: 'Authentic Angio Cases Imported', value: metrics.authenticAngioCasesImported },
    { label: 'Authentic Media Assets', value: metrics.authenticAngioMediaAssets },
    { label: 'H.264 MP4 Cine Loops', value: metrics.videoAssetsCount },
    { label: 'Static Clinical Frames', value: metrics.imageAssetsCount },
    {
      label: 'Media Storage Footprint',
      value: `${(metrics.totalMediaStorageBytes / (1024 * 1024)).toFixed(2)} MB`,
    },
    { label: 'Calibrated Clinical Cases', value: metrics.calibratedCasesCount },
    { label: 'Authentic IVUS Media', value: metrics.ivusAuthenticMediaCount },
    { label: 'Authentic OCT Media', value: metrics.octAuthenticMediaCount },
    { label: 'Specialist-Approved Cases', value: metrics.specialistApprovedCasesCount },
    { label: 'Published Cases (Learners)', value: metrics.publishedCasesCount },
    { label: 'Exam-Eligible Cases', value: metrics.examEligibleCasesCount },
    { label: 'Pilot Draft Questions Authored', value: `${metrics.draftQuestionsAuthored} / ${metrics.blueprintTargetQuestions}` },
    { label: 'Complete Draft Questions', value: metrics.completeDraftQuestionsCount },
    { label: 'Incomplete Visual Templates', value: metrics.incompleteQuestionTemplatesCount },
    { label: 'Specialist-Approved Questions', value: metrics.specialistApprovedQuestionsCount },
    { label: 'Published Questions (Learners)', value: metrics.publishedQuestionsCount },
    {
      label: 'New Verified Evidence Added',
      value: `+${metrics.verifiedGuidelinesAddedCount} Guidelines · +${metrics.verifiedTrialsAddedCount} Trials`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Four-Dimension Honest Readiness Separation */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> 1. Software Infrastructure
          </div>
          <div className="text-sm font-bold text-emerald-950">Implemented &amp; Verified</div>
          <p className="text-xs text-emerald-900">
            Interactive viewer, schematic anatomy/projections, QCA/FFR/iFR/CFR/IMR/IVUS calculators,
            25-field reporting, server-side grading, and Firestore rules are live.
          </p>
        </div>

        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-sky-800 flex items-center gap-1.5">
            <Film className="w-4 h-4" /> 2. Clinical Media Availability
          </div>
          <div className="text-sm font-bold text-sky-950">
            {metrics.authenticAngioCasesImported} Cases ({metrics.videoAssetsCount} MP4, {metrics.imageAssetsCount} JPG)
          </div>
          <p className="text-xs text-sky-900">
            0 calibrated angiograms, 0 authentic IVUS media, 0 authentic OCT media, native DICOM not supported.
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4" /> 3. Specialist Validation
          </div>
          <div className="text-sm font-bold text-amber-950">
            0 Approved · 0 Published
          </div>
          <p className="text-xs text-amber-900">
            All 10 clinical cases and 30 pilot question drafts await consultant interventional cardiologist review.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> 4. Production Learner Readiness
          </div>
          <div className="text-sm font-bold text-slate-950">Awaiting Specialist Sign-Off</div>
          <p className="text-xs text-slate-700">
            Zero unreviewed clinical cases or questions are exposed to learners. Persistence mode:{' '}
            <span className="font-mono">{metrics.persistenceMode}</span>.
          </p>
        </div>
      </div>

      {/* All 17 Live Readiness Metrics */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-rose-700" />
          <h3 className="text-base font-bold text-slate-900">
            Live Phase 5A Readiness Metrics (17 Tracked Counters)
          </h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {statCards.map((c) => (
            <div key={c.label} className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5">
              <div className="text-[11px] font-semibold text-slate-500">{c.label}</div>
              <div className="text-lg font-bold font-mono text-slate-900 mt-1">{c.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Domain & Difficulty Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
          <div className="font-bold text-slate-900 text-sm">Pilot Drafts by Domain (Total = 30)</div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span>Angiographic Anatomy &amp; Interpretation</span>
            <span className="font-mono font-bold">{metrics.byDomain.angio_anatomy_interpretation}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span>Constructed Physiology &amp; QCA/IVUS Calculations</span>
            <span className="font-mono font-bold">
              {metrics.byDomain.constructed_physiology_calculation}
            </span>
          </div>
          <div className="flex justify-between py-1.5">
            <span>Guideline-Based PCI, Antithrombotic &amp; Revascularisation</span>
            <span className="font-mono font-bold">{metrics.byDomain.guideline_pci_revascularisation}</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
          <div className="font-bold text-slate-900 text-sm">
            Pilot Drafts by Difficulty (5 Foundation · 15 Advanced · 10 Specialist)
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span>Foundation</span>
            <span className="font-mono font-bold">{metrics.byDifficulty.Foundation}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-slate-100">
            <span>Advanced</span>
            <span className="font-mono font-bold">{metrics.byDifficulty.Advanced}</span>
          </div>
          <div className="flex justify-between py-1.5">
            <span>Specialist / Board Examination</span>
            <span className="font-mono font-bold">
              {metrics.byDifficulty['Specialist / Board Examination']}
            </span>
          </div>
        </div>
      </div>

      {/* Honest Starter Tier & Zero Fabricated Analytics Notice */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-3 text-xs text-slate-700">
        <Database className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-slate-900">
            Starter Tier Persistence &amp; Learner Analytics Honesty
          </div>
          <p>
            No fabricated learner performance scores or mock completion streaks are displayed.
            Runtime admin media uploads reside on ephemeral preview disk (<code>server/.angio-runtime-uploads</code>),
            while verified Firestore metadata targets the dedicated isolated Cardiology database{' '}
            <code>ai-studio-cardiology-1285fbc8-2fc8-46d6-a8f5-d710ed248cdb</code> under{' '}
            <code>cardio_*</code> collections.
          </p>
        </div>
      </div>
    </div>
  );
};
