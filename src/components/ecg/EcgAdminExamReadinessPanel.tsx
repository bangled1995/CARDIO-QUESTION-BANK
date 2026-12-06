import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck, Ruler, ShieldAlert } from 'lucide-react';
import { CARDIOLOGY_DIFFICULTIES } from '../../types/cardiology';
import {
  ECG_PILOT_CATEGORIES,
  type CardiologyEcgQuestionRecord,
  type EcgAdminCatalogRecord,
} from '../../types/ecg';
import { ECG_EXAM_MODES } from '../../utils/ecgExamEngine';

interface EcgAdminExamReadinessPanelProps {
  cases: EcgAdminCatalogRecord[];
  questions: CardiologyEcgQuestionRecord[];
  onOpenQuestionStudio: () => void;
  onOpenMeasurementValidator: () => void;
}

export const EcgAdminExamReadinessPanel: React.FC<EcgAdminExamReadinessPanelProps> = ({
  cases,
  questions,
  onOpenQuestionStudio,
  onOpenMeasurementValidator,
}) => {
  const metrics = useMemo(() => {
    const totalRecordings = cases.length;
    const technicallyValidated = cases.filter((c) => c.qcReport?.passed).length;
    const specialistReviewedRecordings = cases.filter(
      (c) =>
        c.provenance?.specialistValidationStatus === 'Validated' ||
        c.workflowStatus === 'Approved' ||
        c.workflowStatus === 'Published'
    ).length;
    const publishedRecordings = cases.filter(
      (c) => c.published && c.workflowStatus === 'Published'
    ).length;

    const completeDrafts = questions.filter(
      (q) => q.draftCompletenessStatus === 'complete_draft'
    ).length;
    const incompleteMeasurementTemplates = questions.filter(
      (q) => q.draftCompletenessStatus === 'incomplete_template'
    ).length;
    const publishedQuestions = questions.filter(
      (q) => q.published && q.workflowStatus === 'Published'
    );
    const eligibleExamQuestions = publishedQuestions.filter(
      (q) =>
        q.draftCompletenessStatus === 'complete_draft' &&
        (q.ecgDomain !== 'measurement' || q.specialistMeasurementValidated)
    );
    const uniqueExamRecordings = new Set(
      eligibleExamQuestions.map((q) => q.opaqueWaveformAssetId)
    ).size;

    const measurementValidationBacklog = questions.filter(
      (q) => q.ecgDomain === 'measurement' && !q.specialistMeasurementValidated
    ).length;

    const categoryCoverage = ECG_PILOT_CATEGORIES.filter(
      (c) => c !== 'Other / Uncategorised'
    ).map((cat) => {
      const total = questions.filter((q) => q.ecgCategory === cat).length;
      const published = eligibleExamQuestions.filter((q) => q.ecgCategory === cat).length;
      return { category: cat, total, published };
    });

    const missingPublishedCategories = categoryCoverage
      .filter((c) => c.published === 0)
      .map((c) => c.category);

    const difficultyDistribution = CARDIOLOGY_DIFFICULTIES.map((diff) => ({
      difficulty: diff,
      total: questions.filter((q) => q.difficulty === diff).length,
      published: eligibleExamQuestions.filter((q) => q.difficulty === diff).length,
    }));

    return {
      totalRecordings,
      technicallyValidated,
      specialistReviewedRecordings,
      publishedRecordings,
      completeDrafts,
      incompleteMeasurementTemplates,
      publishedQuestionsCount: publishedQuestions.length,
      eligibleExamQuestionsCount: eligibleExamQuestions.length,
      uniqueExamRecordings,
      measurementValidationBacklog,
      categoryCoverage,
      missingPublishedCategories,
      difficultyDistribution,
    };
  }, [cases, questions]);

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
            Phase 3D · ECG Examination Readiness &amp; Governance Monitor
          </p>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Live Examination Pool Eligibility &amp; Measurement Validation Backlog
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 max-w-3xl">
            Distinguishes authentic imported recordings and unpublished specialist drafts from
            dual-published learner examination items. Uses the existing single specialist approval
            workflow without creating conflicting publication states.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onOpenQuestionStudio}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <ClipboardCheck className="h-3.5 w-3.5" />
            <span>Open ECG Question Studio</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onOpenMeasurementValidator}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 cursor-pointer"
          >
            <Ruler className="h-3.5 w-3.5" />
            <span>Measurement Reference Validator ({metrics.measurementValidationBacklog})</span>
          </button>
        </div>
      </div>

      {/* 10 Core Section 14 Readiness Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs font-mono">
        {[
          { label: 'Authentic Recordings', value: metrics.totalRecordings, tone: 'neutral' },
          { label: 'Technically Validated', value: metrics.technicallyValidated, tone: 'good' },
          { label: 'Specialist-Reviewed', value: metrics.specialistReviewedRecordings, tone: 'neutral' },
          { label: 'Published Recordings', value: metrics.publishedRecordings, tone: 'accent' },
          { label: 'Complete Drafts', value: metrics.completeDrafts, tone: 'good' },
          { label: 'Incomplete Templates', value: metrics.incompleteMeasurementTemplates, tone: 'warn' },
          { label: 'Published ECG Qs', value: metrics.publishedQuestionsCount, tone: 'accent' },
          { label: 'Eligible Exam Qs', value: metrics.eligibleExamQuestionsCount, tone: 'accent' },
          { label: 'Unique Exam Traces', value: metrics.uniqueExamRecordings, tone: 'accent' },
          { label: 'Measurement Backlog', value: metrics.measurementValidationBacklog, tone: 'warn' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3"
          >
            <div className="text-[11px] text-slate-500">{kpi.label}</div>
            <div
              className={`mt-0.5 text-lg font-bold tabular-nums ${
                kpi.tone === 'good'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : kpi.tone === 'warn'
                  ? 'text-amber-700 dark:text-amber-400'
                  : kpi.tone === 'accent'
                  ? 'text-[#9F1239] dark:text-rose-400'
                  : 'text-[#0B1F3A] dark:text-white'
              }`}
            >
              {kpi.value}
            </div>
          </div>
        ))}
      </div>

      {/* Curriculum Coverage, Difficulty Distribution & Mode Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
        <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          <h4 className="font-semibold text-[#0B1F3A] dark:text-white">
            ECG Curriculum Category Coverage (Published / Total)
          </h4>
          <ul className="space-y-1.5">
            {metrics.categoryCoverage.map((row) => (
              <li key={row.category} className="flex items-center justify-between gap-2">
                <span className="truncate text-slate-700 dark:text-slate-300">{row.category}</span>
                <span className="font-mono tabular-nums shrink-0 text-slate-500">
                  <strong className={row.published > 0 ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                    {row.published}
                  </strong>{' '}
                  / {row.total}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <h4 className="font-semibold text-[#0B1F3A] dark:text-white">
            Difficulty Distribution (Published / Total)
          </h4>
          <ul className="space-y-1.5">
            {metrics.difficultyDistribution.map((row) => (
              <li key={row.difficulty} className="flex items-center justify-between gap-2">
                <span className="text-slate-700 dark:text-slate-300">{row.difficulty}</span>
                <span className="font-mono tabular-nums text-slate-500">
                  <strong>{row.published}</strong> / {row.total}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
            <div className="font-semibold text-[#0B1F3A] dark:text-white flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
              <span>Missing Published Clinical Categories ({metrics.missingPublishedCategories.length})</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {metrics.missingPublishedCategories.length === 0
                ? 'All core pilot ECG categories have published learner coverage.'
                : metrics.missingPublishedCategories.join(' · ')}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          <h4 className="font-semibold text-[#0B1F3A] dark:text-white">
            Examination Mode Unlock Status (Learner Pool)
          </h4>
          <ul className="space-y-1.5">
            {ECG_EXAM_MODES.slice(0, 8).map((m) => {
              const ready = metrics.uniqueExamRecordings >= m.targetQuestionCount;
              return (
                <li key={m.id} className="flex items-center justify-between gap-2">
                  <span className="truncate text-slate-700 dark:text-slate-300">{m.label}</span>
                  <span
                    className={`font-mono text-[11px] shrink-0 inline-flex items-center gap-1 ${
                      ready
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {ready && <CheckCircle2 className="h-3 w-3" />}
                    <span>
                      {metrics.uniqueExamRecordings}/{m.targetQuestionCount} traces
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
