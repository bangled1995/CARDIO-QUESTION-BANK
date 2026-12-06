import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckSquare, Microscope, Search } from 'lucide-react';
import {
  CRITICAL_APPRAISAL_CONCEPTS,
  type CriticalAppraisalGroup,
} from '../../data/criticalAppraisalCurriculum';

const GROUPS: CriticalAppraisalGroup[] = [
  'Trial Design & Randomisation',
  'Analysis Principles & Endpoints',
  'Effect Measures & Interpretation',
  'Bias, Confounding & Validity',
  'Evidence Synthesis & Diagnostic Evaluation',
];

export const CriticalAppraisalView: React.FC = () => {
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState<'ALL' | CriticalAppraisalGroup>('ALL');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CRITICAL_APPRAISAL_CONCEPTS.filter((c) => {
      if (group !== 'ALL' && c.group !== group) return false;
      if (!q) return true;
      return `${c.title} ${c.definition} ${c.cardiologyContext} ${c.landmarkTrialIllustration} ${c.commonExaminationTrap}`
        .toLowerCase()
        .includes(q);
    });
  }, [search, group]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 29 critical appraisal concepts, bias, non-inferiority, competing risk..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value as 'ALL' | CriticalAppraisalGroup)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
        >
          <option value="ALL">All 5 Domains ({CRITICAL_APPRAISAL_CONCEPTS.length} concepts)</option>
          {GROUPS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((concept) => (
          <div
            key={concept.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                  #{String(concept.number).padStart(2, '0')}
                </span>
                <span className="text-[11px] font-medium text-slate-500">{concept.group}</span>
              </div>
              <h4 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {concept.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {concept.definition}
              </p>

              <div className="mt-3 space-y-2 text-xs">
                <div className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-950">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                    <Microscope className="h-3.5 w-3.5 text-sky-600" />
                    Cardiology Context & Landmark Illustration
                  </div>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    {concept.cardiologyContext} {concept.landmarkTrialIllustration}
                  </p>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 dark:border-amber-900/50 dark:bg-amber-950/20">
                  <div className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-300">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Common Examination Trap
                  </div>
                  <p className="mt-1 text-amber-950/90 dark:text-amber-200">
                    {concept.commonExaminationTrap}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-1.5 border-t border-slate-100 pt-2.5 text-xs text-emerald-800 dark:border-slate-800 dark:text-emerald-300">
              <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>
                <strong>Appraisal Question:</strong> {concept.keyChecklistQuestion}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
