import React from 'react';
import { CheckCircle2, ClipboardList, RotateCcw } from 'lucide-react';
import type { StructuredEcgInterpretation } from '../../types/ecg';

interface FieldSpec {
  key: keyof StructuredEcgInterpretation;
  order: number;
  label: string;
  placeholder: string;
  multiline?: boolean;
}

const STRUCTURED_FIELDS: FieldSpec[] = [
  {
    key: 'recordingQuality',
    order: 1,
    label: 'Recording quality & calibration',
    placeholder: 'e.g., Standard 25 mm/s, 10 mm/mV calibration; baseline clean; no limb lead reversal',
  },
  {
    key: 'heartRate',
    order: 2,
    label: 'Heart rate',
    placeholder: 'e.g., 60 bpm (RR 1000 ms)',
  },
  {
    key: 'rhythm',
    order: 3,
    label: 'Rhythm',
    placeholder: 'e.g., Regular sinus rhythm; upright P in I, II, aVF; 1:1 AV conduction',
  },
  {
    key: 'cardiacAxis',
    order: 4,
    label: 'Cardiac axis',
    placeholder: 'e.g., Normal frontal QRS axis (~ +30°)',
  },
  {
    key: 'pWaveMorphology',
    order: 5,
    label: 'P-wave morphology',
    placeholder: 'e.g., Normal duration (<120 ms) and amplitude (<0.25 mV in II)',
  },
  {
    key: 'prInterval',
    order: 6,
    label: 'PR interval',
    placeholder: 'e.g., 160 ms (constant, within 120–200 ms)',
  },
  {
    key: 'qrsDuration',
    order: 7,
    label: 'QRS duration',
    placeholder: 'e.g., 80 ms (narrow complex <120 ms)',
  },
  {
    key: 'qrsMorphology',
    order: 8,
    label: 'QRS morphology',
    placeholder: 'e.g., No pathological Q waves, delta waves, or bundle branch block',
  },
  {
    key: 'rWaveProgression',
    order: 9,
    label: 'R-wave progression',
    placeholder: 'e.g., Normal precordial R-wave progression; transition zone at V3–V4',
  },
  {
    key: 'qtInterval',
    order: 10,
    label: 'QT interval (uncorrected)',
    placeholder: 'e.g., QT 400 ms measured in lead II or V5 via tangent method',
  },
  {
    key: 'qtAndQtc',
    order: 11,
    label: 'QTc (Bazett / Fridericia)',
    placeholder: 'e.g., QTc Fridericia 400 ms; QTc Bazett 400 ms',
  },
  {
    key: 'stSegmentAbnormalities',
    order: 12,
    label: 'ST-segment abnormalities',
    placeholder: 'e.g., Isoelectric ST segments across all 12 leads or specify territory/mm',
  },
  {
    key: 'tWaveAbnormalities',
    order: 13,
    label: 'T-wave abnormalities',
    placeholder: 'e.g., Concordant upright T waves; specify any inversion or hyperacuity',
  },
  {
    key: 'finalInterpretation',
    order: 14,
    label: 'Final ECG diagnosis',
    placeholder: 'Synthesise your primary ECG diagnosis and secondary findings...',
    multiline: true,
  },
  {
    key: 'differentialDiagnoses',
    order: 15,
    label: 'Differential diagnoses',
    placeholder: 'List key electrophysiological, ischaemic, or structural differentials...',
    multiline: true,
  },
  {
    key: 'clinicalSignificance',
    order: 16,
    label: 'Clinical significance',
    placeholder: 'Correlate ECG findings with the clinical vignette, risk, and urgency...',
    multiline: true,
  },
  {
    key: 'nextManagementStep',
    order: 17,
    label: 'Recommended next management step',
    placeholder: 'Specify immediate guideline-aligned action (ESC / ACC-AHA)...',
    multiline: true,
  },
];

interface EcgStructuredInterpretationFormProps {
  value: StructuredEcgInterpretation;
  onChange: (next: StructuredEcgInterpretation) => void;
  onReset: () => void;
  specialistInterpretation?: StructuredEcgInterpretation;
  revealed: boolean;
  onRevealSpecialist?: () => void;
  revealButtonLabel?: string;
}

export const EcgStructuredInterpretationForm: React.FC<EcgStructuredInterpretationFormProps> = ({
  value,
  onChange,
  onReset,
  specialistInterpretation,
  revealed,
  onRevealSpecialist,
  revealButtonLabel = 'Reveal Specialist Interpretation',
}) => {
  const completedCount = STRUCTURED_FIELDS.filter(
    (f) => (value[f.key] ?? '').trim().length > 0
  ).length;

  const updateField = (key: keyof StructuredEcgInterpretation, nextVal: string) => {
    onChange({ ...value, [key]: nextVal });
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
          <div>
            <h3 className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
              Structured 17-Field Specialist ECG Interpretation
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Complete your systematic assessment before revealing specialist commentary ·{' '}
              <span className="font-mono tabular-nums font-medium text-[#0B1F3A] dark:text-slate-200">
                {completedCount}/{STRUCTURED_FIELDS.length} fields completed
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Clear Form</span>
          </button>
          {onRevealSpecialist && !revealed && (
            <button
              type="button"
              onClick={onRevealSpecialist}
              className="rounded-lg bg-[#0B1F3A] dark:bg-[#9F1239] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#132E54] dark:hover:bg-[#BE123C] cursor-pointer"
            >
              {revealButtonLabel}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {STRUCTURED_FIELDS.map((field) => {
          const currentVal = value[field.key] ?? '';
          const specialistVal = specialistInterpretation?.[field.key];
          return (
            <div
              key={field.key}
              className={`space-y-1.5 ${field.multiline ? 'md:col-span-2' : ''}`}
            >
              <label
                htmlFor={`ecg_field_${field.key}`}
                className="flex items-center justify-between text-xs font-medium text-[#0B1F3A] dark:text-slate-200"
              >
                <span>
                  <span className="font-mono text-slate-400 mr-1.5">
                    {String(field.order).padStart(2, '0')}.
                  </span>
                  {field.label}
                </span>
                {currentVal.trim().length > 0 && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                )}
              </label>

              {field.multiline ? (
                <textarea
                  id={`ecg_field_${field.key}`}
                  rows={2}
                  value={currentVal}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400"
                />
              ) : (
                <input
                  id={`ecg_field_${field.key}`}
                  type="text"
                  value={currentVal}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400"
                />
              )}

              {revealed && specialistVal && (
                <div className="rounded-md border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/30 px-3 py-2 text-xs text-emerald-950 dark:text-emerald-200">
                  <span className="font-semibold">Specialist Reference: </span>
                  <span>{specialistVal}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
