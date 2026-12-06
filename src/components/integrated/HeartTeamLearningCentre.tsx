import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Scale, Users } from 'lucide-react';
import { HEART_TEAM_REFERENCE_DOMAINS } from '../../data/integratedCasesCurriculum';
import type { HeartTeamCasePanel } from '../../types/integratedClinicalCases';

interface HeartTeamLearningCentreProps {
  casePanel?: HeartTeamCasePanel;
}

export const HeartTeamLearningCentre: React.FC<HeartTeamLearningCentreProps> = ({ casePanel }) => {
  const [selectedDomainId, setSelectedDomainId] = useState<string>(
    HEART_TEAM_REFERENCE_DOMAINS[0]?.id ?? ''
  );
  const [chosenStrategy, setChosenStrategy] = useState<string | null>(null);

  const selectedDomain =
    HEART_TEAM_REFERENCE_DOMAINS.find((d) => d.id === selectedDomainId) ??
    HEART_TEAM_REFERENCE_DOMAINS[0];

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-3">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Educational Multidisciplinary Decision Framework Only</p>
          <p className="mt-1">
            Heart Team comparators below are postgraduate cardiology teaching frameworks grounded in
            ESC and ACC/AHA guidelines. They do not constitute patient-specific clinical advice or
            replace institutional multidisciplinary Heart Team deliberation.
          </p>
        </div>
      </div>

      {casePanel && (
        <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Active Case Heart Team Deliberation
              </p>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                {casePanel.scenarioSummary}
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Disciplines: {casePanel.disciplinesInvolved.join(' · ')}
            </span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Compare & Select Candidate Multidisciplinary Strategies:
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {casePanel.strategyOptions.map((opt) => {
                const selected = chosenStrategy === opt.strategy;
                return (
                  <button
                    key={opt.strategy}
                    type="button"
                    onClick={() => setChosenStrategy(opt.strategy)}
                    className={`rounded-md border p-3.5 text-left text-xs transition-colors space-y-1.5 ${
                      selected
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <p className="font-semibold text-sm">{opt.strategy}</p>
                    <p className="opacity-90">
                      <span className="font-semibold">Indications:</span> {opt.clinicalIndications}
                    </p>
                    <p className="opacity-80">
                      <span className="font-semibold">Anatomy:</span> {opt.anatomicalSuitability}
                    </p>
                    <p className="opacity-80">
                      <span className="font-semibold">Risks:</span> {opt.proceduralRisks}
                    </p>
                    <p className="opacity-75">
                      <span className="font-semibold">Framework:</span> {opt.guidelineFrameworkNote}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {chosenStrategy && (
            <div className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 space-y-2 text-xs text-slate-700 dark:text-slate-200">
              <p className="font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Heart Team Educational Consensus Note
              </p>
              <p className="leading-relaxed">{casePanel.educationalConsensusNote}</p>
              {casePanel.guidelineComparisonIds.length > 0 && (
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Guideline Comparisons: {casePanel.guidelineComparisonIds.join(', ')}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="h-4 w-4" />
            Core Multidisciplinary Heart Team Reference Domains
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare European (ESC) and North American (ACC/AHA) Heart Team criteria across
            coronary, aortic, mitral, and advanced heart failure pathways.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          {HEART_TEAM_REFERENCE_DOMAINS.map((domain) => {
            const active = domain.id === selectedDomain?.id;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSelectedDomainId(domain.id)}
                className={`min-h-[44px] rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {domain.title}
              </button>
            );
          })}
        </div>

        {selectedDomain && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div>
              <h4 className="text-base font-semibold text-slate-900 dark:text-white">
                {selectedDomain.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Core Specialties: {selectedDomain.disciplines.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {selectedDomain.comparisonDimensions.map((dim) => (
                <div
                  key={dim.strategy}
                  className="rounded-md border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 text-xs"
                >
                  <p className="font-semibold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Scale className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    {dim.strategy}
                  </p>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                      Favoured When
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {dim.favouredWhen}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
                      Avoid or Caution When
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {dim.avoidOrCautionWhen}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 dark:border-slate-800 pt-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                      Key Evidence
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 mt-0.5">{dim.keyEvidence}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
              {selectedDomain.educationalDisclaimer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
