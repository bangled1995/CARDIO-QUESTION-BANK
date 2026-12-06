import React, { useMemo } from 'react';
import { ClipboardCheck, RotateCcw } from 'lucide-react';
import {
  createEmptyStructuredAngioInterpretation,
  STRUCTURED_ANGIO_FIELD_DEFINITIONS,
} from '../../data/angioCurriculum';
import type {
  AngioInterpretationStatus,
  StructuredAngioInterpretation,
} from '../../types/angiography';

interface AngioStructuredInterpretationFormProps {
  value: StructuredAngioInterpretation;
  onChange: (next: StructuredAngioInterpretation) => void;
  readOnly?: boolean;
  title?: string;
}

const STATUS_OPTIONS: AngioInterpretationStatus[] = [
  'Normal',
  'Abnormal',
  'Not assessable',
  'Additional views required',
  'Not applicable',
];

const GROUPS = [
  'Technical & Anatomy',
  'Epicardial Vessels',
  'Lesion Morphology & Flow',
  'Synthesis & Strategy',
] as const;

export const AngioStructuredInterpretationForm: React.FC<
  AngioStructuredInterpretationFormProps
> = ({ value, onChange, readOnly = false, title }) => {
  const completedCount = useMemo(() => {
    return STRUCTURED_ANGIO_FIELD_DEFINITIONS.filter((def) => {
      const entry = value[def.key];
      return Boolean(entry && (entry.notes.trim().length > 0 || entry.status !== 'Not assessable'));
    }).length;
  }, [value]);

  const updateField = (
    key: keyof StructuredAngioInterpretation,
    patch: Partial<{ status: AngioInterpretationStatus; notes: string }>
  ) => {
    onChange({
      ...value,
      [key]: {
        ...(value[key] || { status: 'Not assessable', notes: '' }),
        ...patch,
      },
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-rose-700" />
            <h3 className="text-base font-bold text-slate-900">
              {title || 'Structured 25-Field Coronary Angiography Interpretation'}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Systematic reporting template covering technical quality, coronary dominance, epicardial
            segments, bifurcation/thrombus/calcium morphology, TIMI/Rentrop flow, and revascularisation synthesis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-semibold bg-slate-100 text-slate-800 px-3 py-1.5 rounded-lg">
            {completedCount} / {STRUCTURED_ANGIO_FIELD_DEFINITIONS.length} fields assessed
          </span>
          {!readOnly && (
            <button
              type="button"
              onClick={() => onChange(createEmptyStructuredAngioInterpretation())}
              className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Clear Form
            </button>
          )}
        </div>
      </div>

      {GROUPS.map((groupName) => {
        const defs = STRUCTURED_ANGIO_FIELD_DEFINITIONS.filter((d) => d.group === groupName);
        return (
          <div key={groupName} className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 pb-1">
              {groupName} ({defs.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {defs.map((def) => {
                const fieldVal = value[def.key] || { status: 'Not assessable', notes: '' };
                return (
                  <div
                    key={def.key}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-bold text-slate-800">{def.label}</label>
                      <select
                        disabled={readOnly}
                        value={fieldVal.status}
                        onChange={(e) =>
                          updateField(def.key, {
                            status: e.target.value as AngioInterpretationStatus,
                          })
                        }
                        className="text-xs rounded-md border border-slate-300 bg-white px-2 py-1 text-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      disabled={readOnly}
                      value={fieldVal.notes}
                      onChange={(e) => updateField(def.key, { notes: e.target.value })}
                      placeholder={def.placeholder}
                      className="w-full text-xs rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
