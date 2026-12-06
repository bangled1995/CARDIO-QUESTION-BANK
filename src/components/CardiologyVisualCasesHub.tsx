import React from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Crosshair,
  Gauge,
  Radio,
  Scan,
  Stethoscope,
  Waypoints,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import type { CardiologyModuleId, CardiologyPracticeBankKey } from '../types/cardiology';

export interface VisualCaseModalityCard {
  moduleId: CardiologyModuleId;
  bankKey: CardiologyPracticeBankKey;
  title: string;
  summary: string;
  highlights: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const VISUAL_CASE_MODALITIES: ReadonlyArray<VisualCaseModalityCard> = [
  {
    moduleId: 'ecg',
    bankKey: 'ecg',
    title: 'ECG',
    summary: '12-lead ECG waveform viewer with digital calipers, speed/gain controls, and systematic rhythm analysis.',
    highlights: 'Interactive ECG simulator · Calipers · 300-item bank',
    icon: Activity,
  },
  {
    moduleId: 'echo',
    bankKey: 'echo',
    title: 'Echocardiography',
    summary: '2D and Doppler cine playback with explicit calibration checks, quantification tools, and valvular assessments.',
    highlights: 'Echo simulator & calculators · Calibration status · 200-item bank',
    icon: Radio,
  },
  {
    moduleId: 'angiography',
    bankKey: 'angio',
    title: 'Angiography & PCI',
    summary: 'Coronary anatomy, standard fluoroscopic projections, physiology (FFR/iFR/CFR/IMR), and IVUS/OCT review.',
    highlights: 'Anatomy & projections · Physiology lab · 100-item bank',
    icon: Waypoints,
  },
  {
    moduleId: 'cmr',
    bankKey: 'cmr',
    title: 'Cardiac MRI',
    summary: 'CMR sequences, standard imaging planes, ventricular volumetry, LGE viability, and T1/T2/ECV tissue mapping.',
    highlights: '13 standard planes · Tissue mapping · 75-item bank',
    icon: Scan,
  },
  {
    moduleId: 'ct',
    bankKey: 'ct',
    title: 'Cardiac CT',
    summary: '18-segment coronary anatomy, calcium scoring, CAD-RADS 2.0 classification, CT-FFR, and TAVI planning.',
    highlights: 'CAD-RADS 2.0 · 18-segment map · 75-item bank',
    icon: Crosshair,
  },
  {
    moduleId: 'haemodynamics',
    bankKey: 'haemodynamics',
    title: 'Haemodynamics',
    summary: 'Invasive pressure waveforms, right/left heart catheterisation, shunt oximetry, and cardiogenic shock labs.',
    highlights: 'Waveform lab · Fick/PVR/Gorlin · 50-item bank',
    icon: Gauge,
  },
  {
    moduleId: 'cases',
    bankKey: 'integratedCases',
    title: 'Integrated Cases',
    summary: 'Multi-stage clinical cases combining ECG, imaging, biomarkers, investigation sequencing, and Heart Team decisions.',
    highlights: 'Staged reasoning · Acute scenarios · 100-item bank',
    icon: Stethoscope,
  },
];

export const CardiologyVisualCasesHub: React.FC = () => {
  const { setActiveModule, launchQBankWithFilter, publicGuestStatus, betaAccess } = useCardiology();

  const getBankCount = (bankKey: CardiologyPracticeBankKey): number | null => {
    if (betaAccess?.accessibleCounts.byBank?.[bankKey] !== undefined) {
      return betaAccess.accessibleCounts.byBank[bankKey];
    }
    const found = publicGuestStatus?.catalogOverview.banks.find((b) => b.bankKey === bankKey);
    return found ? found.eligibleBetaCount : null;
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
          Visual Cases
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          Open an interactive viewer or learning laboratory for each cardiology modality, or jump
          directly into its corresponding practice bank.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {VISUAL_CASE_MODALITIES.map((mod) => {
          const Icon = mod.icon;
          const bankCount = getBankCount(mod.bankKey);

          return (
            <article
              key={mod.moduleId}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1B30] p-5 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0B1F3A] dark:text-slate-100">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  {bankCount !== null && (
                    <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {bankCount} questions
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-base font-bold text-[#0B1F3A] dark:text-white">
                    {mod.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">{mod.highlights}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveModule(mod.moduleId)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1F3A] hover:bg-[#132E54] dark:bg-[#9F1239] dark:hover:bg-[#881337] text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  <span>Open {mod.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    launchQBankWithFilter({
                      bank: mod.bankKey,
                      practiceTab: 'custom',
                    })
                  }
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F1239]"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Practice bank</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
