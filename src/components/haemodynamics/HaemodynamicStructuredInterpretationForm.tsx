import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Save } from 'lucide-react';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import {
  createEmptyStructuredHaemodynamicInterpretation,
  HAEMO_STRUCTURED_FIELD_STATUSES,
  HAEMO_STRUCTURED_INTERPRETATION_FIELDS,
  type HaemodynamicStructuredFieldKey,
  type HaemodynamicStructuredFieldStatus,
  type HaemodynamicStructuredInterpretation,
} from '../../types/haemodynamics';

interface HaemodynamicStructuredInterpretationFormProps {
  caseCode?: string;
}

export const HaemodynamicStructuredInterpretationForm: React.FC<
  HaemodynamicStructuredInterpretationFormProps
> = ({ caseCode = 'GENERAL-WORKSHEET' }) => {
  const [values, setValues] = useState<HaemodynamicStructuredInterpretation>(() => {
    try {
      const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.haemodynamicsDraftInterpretation);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, HaemodynamicStructuredInterpretation>;
        if (parsed[caseCode]) return { ...createEmptyStructuredHaemodynamicInterpretation(), ...parsed[caseCode] };
      }
    } catch {
      // ignore storage errors
    }
    return createEmptyStructuredHaemodynamicInterpretation();
  });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.haemodynamicsDraftInterpretation);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, HaemodynamicStructuredInterpretation>;
        if (parsed[caseCode]) {
          setValues({ ...createEmptyStructuredHaemodynamicInterpretation(), ...parsed[caseCode] });
          return;
        }
      }
    } catch {
      // ignore
    }
    setValues(createEmptyStructuredHaemodynamicInterpretation());
  }, [caseCode]);

  const sections = useMemo(() => {
    const map = new Map<string, typeof HAEMO_STRUCTURED_INTERPRETATION_FIELDS[number][]>();
    for (const field of HAEMO_STRUCTURED_INTERPRETATION_FIELDS) {
      const list = map.get(field.section) ?? [];
      list.push(field);
      map.set(field.section, list);
    }
    return Array.from(map.entries());
  }, []);

  const assessedCount = useMemo(
    () =>
      HAEMO_STRUCTURED_INTERPRETATION_FIELDS.filter(
        (f) => values[f.key].status !== 'Not measured' || values[f.key].notes.trim().length > 0
      ).length,
    [values]
  );

  const updateField = (
    key: HaemodynamicStructuredFieldKey,
    patch: Partial<{ status: HaemodynamicStructuredFieldStatus; notes: string }>
  ) => {
    setValues((prev) => ({
      ...prev,
      [key]: { ...prev[key], ...patch },
    }));
    setSavedNotice(null);
  };

  const handleSaveDraft = () => {
    try {
      const raw = window.localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.haemodynamicsDraftInterpretation);
      const all = raw ? (JSON.parse(raw) as Record<string, HaemodynamicStructuredInterpretation>) : {};
      all[caseCode] = values;
      window.localStorage.setItem(
        CARDIOLOGY_STORAGE_KEYS.haemodynamicsDraftInterpretation,
        JSON.stringify(all)
      );
      setSavedNotice(`Saved 35-field structured draft for ${caseCode} to isolated cm_* local storage.`);
    } catch {
      setSavedNotice('Unable to persist draft in browser local storage.');
    }
  };

  const handleReset = () => {
    setValues(createEmptyStructuredHaemodynamicInterpretation());
    setSavedNotice(null);
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30] space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9F1239] dark:text-rose-400">
            Structured 35-Field Invasive Haemodynamic Report ({caseCode})
          </div>
          <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0B1F3A] dark:text-white">
            Systematic Catheterisation Interpretation Worksheet
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Never substitute unmeasured parameters with zero — record <span className="font-mono">Not measured</span>,{' '}
            <span className="font-mono">Not assessable</span>, or <span className="font-mono">Unreliable measurement</span> explicitly.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-slate-500">
            Completed: {assessedCount}/35
          </span>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="space-y-6">
        {sections.map(([sectionName, fields]) => (
          <div key={sectionName} className="space-y-2.5">
            <h4 className="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-wider text-[#0B1F3A] dark:text-rose-400">
              {sectionName} ({fields.length} fields)
            </h4>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {fields.map((f) => {
                const entry = values[f.key];
                return (
                  <div
                    key={f.key}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#0B1F3A] dark:text-slate-100">
                        {f.number}. {f.label}
                      </span>
                      <select
                        value={entry.status}
                        onChange={(e) =>
                          updateField(f.key, {
                            status: e.target.value as HaemodynamicStructuredFieldStatus,
                          })
                        }
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium dark:border-slate-700 dark:bg-slate-900"
                      >
                        {HAEMO_STRUCTURED_FIELD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      value={entry.notes}
                      onChange={(e) => updateField(f.key, { notes: e.target.value })}
                      placeholder="Value, units, respiratory phase, or qualitative observation..."
                      className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
