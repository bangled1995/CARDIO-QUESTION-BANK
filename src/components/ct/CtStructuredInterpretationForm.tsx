import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ClipboardList, RotateCcw, Save } from 'lucide-react';
import {
  CT_STRUCTURED_FIELD_STATUSES,
  CT_STRUCTURED_INTERPRETATION_FIELDS,
  createEmptyStructuredCtInterpretation,
} from '../../data/ctCurriculum';
import { CARDIOLOGY_STORAGE_KEYS } from '../../lib/cardiologyIsolation';
import type {
  CtStructuredFieldKey,
  CtStructuredFieldStatus,
  StructuredCtInterpretation,
} from '../../types/ct';

interface CtStructuredInterpretationFormProps {
  caseCode: string;
}

export const CtStructuredInterpretationForm: React.FC<CtStructuredInterpretationFormProps> = ({
  caseCode,
}) => {
  const [formState, setFormState] = useState<StructuredCtInterpretation>(() =>
    createEmptyStructuredCtInterpretation()
  );
  const [savedAtIso, setSavedAtIso] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('ALL');

  const sections = useMemo(
    () => Array.from(new Set(CT_STRUCTURED_INTERPRETATION_FIELDS.map((f) => f.section))),
    []
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.ctDraftInterpretation);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<
          string,
          { data: StructuredCtInterpretation; savedAtIso: string }
        >;
        if (parsed[caseCode]?.data) {
          setFormState({
            ...createEmptyStructuredCtInterpretation(),
            ...parsed[caseCode].data,
          });
          setSavedAtIso(parsed[caseCode].savedAtIso || null);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    setFormState(createEmptyStructuredCtInterpretation());
    setSavedAtIso(null);
  }, [caseCode]);

  const handleFieldChange = (
    key: CtStructuredFieldKey,
    patch: Partial<{ status: CtStructuredFieldStatus; notes: string }>
  ) => {
    setFormState((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        ...patch,
      },
    }));
  };

  const handleSave = () => {
    const nowIso = new Date().toISOString();
    try {
      const raw = localStorage.getItem(CARDIOLOGY_STORAGE_KEYS.ctDraftInterpretation);
      const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      parsed[caseCode] = { data: formState, savedAtIso: nowIso };
      localStorage.setItem(CARDIOLOGY_STORAGE_KEYS.ctDraftInterpretation, JSON.stringify(parsed));
      setSavedAtIso(nowIso);
    } catch {
      // ignore storage write errors
    }
  };

  const handleReset = () => {
    setFormState(createEmptyStructuredCtInterpretation());
    setSavedAtIso(null);
  };

  const completedCount = useMemo(
    () =>
      CT_STRUCTURED_INTERPRETATION_FIELDS.filter(
        (f) => formState[f.key]?.status !== 'Not assessed' || formState[f.key]?.notes.trim().length > 0
      ).length,
    [formState]
  );

  const visibleFields = useMemo(
    () =>
      activeSection === 'ALL'
        ? CT_STRUCTURED_INTERPRETATION_FIELDS
        : CT_STRUCTURED_INTERPRETATION_FIELDS.filter((f) => f.section === activeSection),
    [activeSection]
  );

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            Structured 35-Field Cardiac CT Report ({caseCode})
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            SCCT & CAD-RADS 2.0 reporting worksheet with 7 explicit assessment statuses. Saved locally to your isolated <code className="font-mono">cm_*</code> workspace.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {completedCount} / {CT_STRUCTURED_INTERPRETATION_FIELDS.length} fields
          </span>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium"
          >
            <Save className="w-3.5 h-3.5" />
            Save Draft
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {savedAtIso && (
        <div className="text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Draft saved locally at {new Date(savedAtIso).toLocaleTimeString()}</span>
        </div>
      )}

      {/* Section Filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActiveSection('ALL')}
          className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
            activeSection === 'ALL'
              ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
          }`}
        >
          All 35 Fields
        </button>
        {sections.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setActiveSection(sec)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
              activeSection === sec
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[540px] overflow-y-auto pr-1">
        {visibleFields.map((field) => {
          const entry = formState[field.key] || { status: 'Not assessed', notes: '' };
          return (
            <div
              key={field.key}
              className="p-3 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <label className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {field.label}
                </label>
                <select
                  value={entry.status}
                  onChange={(e) =>
                    handleFieldChange(field.key, {
                      status: e.target.value as CtStructuredFieldStatus,
                    })
                  }
                  className="text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 px-2 py-1"
                >
                  {CT_STRUCTURED_FIELD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{field.guidance}</p>
              <input
                type="text"
                value={entry.notes}
                onChange={(e) => handleFieldChange(field.key, { notes: e.target.value })}
                placeholder="Structured findings / segment notes..."
                className="w-full text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-2.5 py-1.5"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
