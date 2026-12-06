import React, { useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, RotateCcw } from 'lucide-react';
import {
  CMR_STRUCTURED_INTERPRETATION_FIELDS,
  CMR_STRUCTURED_STATUSES,
  createEmptyStructuredCmrInterpretation,
} from '../../data/cmrCurriculum';
import type {
  CmrStructuredFieldKey,
  CmrStructuredFieldStatus,
  StructuredCmrInterpretation,
} from '../../types/cmr';

interface CmrStructuredInterpretationFormProps {
  value: StructuredCmrInterpretation;
  onChange: (next: StructuredCmrInterpretation) => void;
  title?: string;
  onSaveDraft?: () => void;
  saveFeedback?: string | null;
}

const SECTION_ORDER = [
  'Study Setup & Quality',
  'Left Ventricle',
  'Right Ventricle & Atria',
  'Tissue Characterisation & Mapping',
  'LGE, Oedema & Perfusion',
  'Valves, Pericardium & Synthesis',
] as const;

export const CmrStructuredInterpretationForm: React.FC<CmrStructuredInterpretationFormProps> = ({
  value,
  onChange,
  title = 'Structured Clinical CMR Interpretation (30 Reporting Fields)',
  onSaveDraft,
  saveFeedback,
}) => {
  const [activeSection, setActiveSection] = useState<string>('All');

  const completedCount = useMemo(() => {
    return CMR_STRUCTURED_INTERPRETATION_FIELDS.filter((f) => {
      const entry = value[f.key];
      return entry && (entry.status !== 'Not assessed' || entry.notes.trim().length > 0);
    }).length;
  }, [value]);

  const updateField = (
    key: CmrStructuredFieldKey,
    patch: Partial<{ status: CmrStructuredFieldStatus; notes: string }>
  ) => {
    onChange({
      ...value,
      [key]: {
        ...value[key],
        ...patch,
      },
    });
  };

  const visibleSections =
    activeSection === 'All'
      ? SECTION_ORDER
      : SECTION_ORDER.filter((sec) => sec === activeSection);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-sky-700" />
            {title}
          </h3>
          <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
            {completedCount} of {CMR_STRUCTURED_INTERPRETATION_FIELDS.length} fields documented · Uses all 7 SCMR/clinical uncertainty & sequence-availability statuses.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChange(createEmptyStructuredCmrInterpretation())}
            className="min-h-10 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Form
          </button>
          {onSaveDraft && (
            <button
              type="button"
              onClick={onSaveDraft}
              className="min-h-10 px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Save Structured Report
            </button>
          )}
        </div>
      </div>

      {saveFeedback && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-900 font-medium">
          {saveFeedback}
        </div>
      )}

      {/* Section Filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActiveSection('All')}
          className={`min-h-9 px-3 py-1 rounded-lg text-xs font-medium border ${
            activeSection === 'All'
              ? 'bg-sky-700 text-white border-sky-700'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
        >
          All 30 Fields
        </button>
        {SECTION_ORDER.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setActiveSection(sec)}
            className={`min-h-9 px-3 py-1 rounded-lg text-xs font-medium border ${
              activeSection === sec
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {visibleSections.map((sec) => {
          const fields = CMR_STRUCTURED_INTERPRETATION_FIELDS.filter((f) => f.section === sec);
          return (
            <div key={sec} className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-600 border-b border-slate-200 pb-1.5">
                {sec}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {fields.map((field) => {
                  const entry = value[field.key] || { status: 'Not assessed', notes: '' };
                  return (
                    <div
                      key={field.key}
                      className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`cmr-status-${field.key}`}
                          className="text-xs font-semibold text-slate-800"
                        >
                          {field.label}
                        </label>
                        <select
                          id={`cmr-status-${field.key}`}
                          value={entry.status}
                          onChange={(e) =>
                            updateField(field.key, {
                              status: e.target.value as CmrStructuredFieldStatus,
                            })
                          }
                          className="min-h-9 rounded-md border border-slate-300 bg-white px-2 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
                        >
                          {CMR_STRUCTURED_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        type="text"
                        value={entry.notes}
                        onChange={(e) => updateField(field.key, { notes: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full min-h-9 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
