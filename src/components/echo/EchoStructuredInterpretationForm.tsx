import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, RotateCcw } from 'lucide-react';
import {
  createEmptyStructuredEchoInterpretation,
  ECHO_STRUCTURED_FIELD_SPECS,
  type EchoStructuredFieldSpec,
} from '../../data/echoCurriculum';
import type {
  EchoFieldAssessmentStatus,
  EchoStructuredFieldKey,
  StructuredEchoInterpretation,
} from '../../types/echo';

const STATUS_OPTIONS: { value: EchoFieldAssessmentStatus; label: string }[] = [
  { value: 'unassessed', label: 'Unassessed' },
  { value: 'normal', label: 'Normal' },
  { value: 'abnormal', label: 'Abnormal' },
  { value: 'not_assessable', label: 'Not assessable' },
  { value: 'not_applicable', label: 'Not applicable' },
  { value: 'additional_views_required', label: 'Additional views required' },
];

export interface EchoStructuredInterpretationFormProps {
  value: StructuredEchoInterpretation;
  onChange: (next: StructuredEchoInterpretation) => void;
  specialistReference?: StructuredEchoInterpretation;
  showSpecialistComparison?: boolean;
  readOnly?: boolean;
}

export function EchoStructuredInterpretationForm({
  value,
  onChange,
  specialistReference,
  showSpecialistComparison = false,
  readOnly = false,
}: EchoStructuredInterpretationFormProps) {
  const groups = useMemo(() => {
    const map = new Map<EchoStructuredFieldSpec['group'], EchoStructuredFieldSpec[]>();
    for (const spec of ECHO_STRUCTURED_FIELD_SPECS) {
      const list = map.get(spec.group) || [];
      list.push(spec);
      map.set(spec.group, list);
    }
    return Array.from(map.entries());
  }, []);

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'Acquisition & Left Heart': true,
    'Right Heart & Haemodynamics': false,
    'Valves & Aorta': false,
    'Pericardium, Masses & Congenital': false,
    'Synthesis & Management': true,
  });

  const assessedCount = useMemo(() => {
    return ECHO_STRUCTURED_FIELD_SPECS.filter(
      (f) => value[f.key]?.status !== 'unassessed' || Boolean(value[f.key]?.notes?.trim())
    ).length;
  }, [value]);

  const updateField = (
    key: EchoStructuredFieldKey,
    patch: Partial<{ status: EchoFieldAssessmentStatus; notes: string }>
  ) => {
    if (readOnly) return;
    onChange({
      ...value,
      [key]: {
        ...value[key],
        ...patch,
      },
    });
  };

  return (
    <div className="bg-white dark:bg-[#0D1B30] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-[#091426]">
        <div>
          <h3 className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
            Structured Echocardiography Interpretation (25 Clinical Fields)
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Completed:{' '}
            <span className="font-mono tabular-nums font-semibold">
              {assessedCount} / {ECHO_STRUCTURED_FIELD_SPECS.length}
            </span>{' '}
            · Mark unavailable structures honestly as Not assessable, Not applicable, or Additional views required.
          </p>
        </div>
        {!readOnly && (
          <button
            type="button"
            onClick={() => onChange(createEmptyStructuredEchoInterpretation())}
            className="inline-flex items-center gap-1.5 px-3 min-h-[36px] text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Form</span>
          </button>
        )}
      </div>

      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {groups.map(([groupName, fields]) => {
          const isOpen = Boolean(openGroups[groupName]);
          const groupCompleted = fields.filter(
            (f) => value[f.key]?.status !== 'unassessed' || Boolean(value[f.key]?.notes?.trim())
          ).length;

          return (
            <div key={groupName}>
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }))
                }
                className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  )}
                  <span className="text-xs sm:text-sm font-semibold text-[#0B1F3A] dark:text-slate-100">
                    {groupName}
                  </span>
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  {groupCompleted} / {fields.length}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 space-y-3">
                  {fields.map((spec) => {
                    const entry = value[spec.key] || { status: 'unassessed', notes: '' };
                    const refEntry = specialistReference?.[spec.key];
                    return (
                      <div
                        key={spec.key}
                        className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#091426]/60 space-y-2"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <label
                            htmlFor={`echo-field-${spec.key}`}
                            className="text-xs font-semibold text-[#0B1F3A] dark:text-slate-100"
                          >
                            {spec.label}
                          </label>
                          <select
                            id={`echo-status-${spec.key}`}
                            disabled={readOnly}
                            value={entry.status}
                            onChange={(e) =>
                              updateField(spec.key, {
                                status: e.target.value as EchoFieldAssessmentStatus,
                              })
                            }
                            className="min-h-[36px] px-2.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-[#0B1F3A] dark:text-slate-100"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <textarea
                          id={`echo-field-${spec.key}`}
                          rows={2}
                          disabled={readOnly}
                          value={entry.notes}
                          onChange={(e) => updateField(spec.key, { notes: e.target.value })}
                          placeholder={spec.placeholder}
                          className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0D1B30] text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
                        />

                        {showSpecialistComparison && refEntry && (
                          <div className="p-2.5 rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs">
                            <span className="font-semibold text-emerald-900 dark:text-emerald-300">
                              Specialist Reference ({refEntry.status.replace(/_/g, ' ')}):
                            </span>{' '}
                            <span className="text-emerald-950 dark:text-emerald-100">
                              {refEntry.notes || 'No additional specialist comment.'}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
