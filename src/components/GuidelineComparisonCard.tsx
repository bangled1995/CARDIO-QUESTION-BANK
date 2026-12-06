import React from 'react';
import { CheckCircle2, Scale } from 'lucide-react';
import type { CardiologyGuidelineComparison } from '../types/cardiology';

interface GuidelineComparisonCardProps {
  comparison: CardiologyGuidelineComparison;
  compact?: boolean;
}

export const GuidelineComparisonCard: React.FC<GuidelineComparisonCardProps> = ({
  comparison,
  compact = false,
}) => {
  return (
    <article className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0D1B30]">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <div className="flex items-start gap-2.5">
          <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#9F1239] dark:text-rose-400" />
          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              {comparison.topicTitle}
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Verified {comparison.dateLastVerified} · {comparison.categories.join(' · ')}
            </p>
          </div>
        </div>
        {comparison.guidelinesAgree ? (
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Broadly Aligned</span>
          </div>
        ) : (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#9F1239] dark:text-rose-400">
            Framework Nuances
          </span>
        )}
      </div>

      {/* Side-by-Side ESC vs ACC/AHA Columns */}
      <div className="grid grid-cols-1 divide-y divide-slate-100 dark:divide-slate-800 md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* ESC Column */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B1F3A] dark:text-slate-200">
              European (ESC)
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {comparison.escPublicationYear}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {comparison.escRecommendation}
          </p>
          {(comparison.escClass || comparison.escLevelOfEvidence) && (
            <div className="mt-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              {[
                comparison.escClass ? `Class ${comparison.escClass}` : null,
                comparison.escLevelOfEvidence ? `LOE ${comparison.escLevelOfEvidence}` : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </div>
          )}
        </div>

        {/* ACC/AHA Column */}
        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9F1239] dark:text-rose-400">
              American (ACC / AHA)
            </span>
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              {comparison.accAhaPublicationYear}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {comparison.accAhaRecommendation}
          </p>
          {(comparison.accAhaClass || comparison.accAhaLevelOfEvidence) && (
            <div className="mt-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              {[
                comparison.accAhaClass ? `COR ${comparison.accAhaClass}` : null,
                comparison.accAhaLevelOfEvidence ? `LOE ${comparison.accAhaLevelOfEvidence}` : null,
              ]
                .filter(Boolean)
                .join(' · ')}
            </div>
          )}
        </div>
      </div>

      {/* Clinical Differences, Patient Selection & Examination Implications */}
      {!compact && (
        <div className="grid grid-cols-1 gap-4 border-t border-slate-100 bg-slate-50/60 p-5 text-xs dark:border-slate-800 dark:bg-slate-900/40 lg:grid-cols-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
              Key Clinical Differences
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              {comparison.clinicalDifferences}
            </p>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500 dark:text-slate-400">
              Patient Selection Differences
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              {comparison.patientSelectionDifferences}
            </p>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9F1239] dark:text-rose-400">
              Examination Implications
            </div>
            <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
              {comparison.examinationImplications}
            </p>
          </div>
        </div>
      )}
    </article>
  );
};
