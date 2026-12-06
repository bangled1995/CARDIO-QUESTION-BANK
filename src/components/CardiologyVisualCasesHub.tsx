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
import { ClinicalMediaGallery } from './ClinicalMediaGallery';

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

const PUBLIC_CLINICAL_EXAMPLES: Partial<Record<CardiologyPracticeBankKey, { title: string; url: string }[]>> = {
  ecg: [
    { title: 'Wellens pattern ECG examples · LITFL', url: 'https://litfl.com/wellens-syndrome-ecg-library/' },
    { title: 'ECG image library · LITFL', url: 'https://litfl.com/ecg-library/' },
  ],
  echo: [
    { title: 'Basic echo views and video loops · LITFL', url: 'https://litfl.com/pocus-made-easy-basic-echo/' },
    { title: 'Short-axis cine loops before and during exercise · Cotrim et al.', url: 'https://link.springer.com/article/10.1186/1476-7120-5-50' },
  ],
  angio: [
    { title: 'Coronary dissection angiograms and cine supplements · Rajab et al.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2958892/' },
    { title: 'Proximal LAD angiography before and after PCI · Figures 2–3', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6683594/' },
  ],
  cmr: [
    { title: 'Asymmetric hypertrophic cardiomyopathy · Radiopaedia', url: 'https://radiopaedia.org/articles/asymmetric-hypertrophic-cardiomyopathy?lang=us' },
  ],
};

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
          Open a viewer or start a practice bank. <a href="#visual-case-recordings" className="underline">Browse clinical recordings</a>.
        </p>
      </header>

      <div id="visual-case-modules" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {VISUAL_CASE_MODALITIES.map((mod) => {
          const Icon = mod.icon;
          const bankCount = getBankCount(mod.bankKey);
          const examples = PUBLIC_CLINICAL_EXAMPLES[mod.bankKey];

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
                {examples && (
                  <div className="space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Published clinical examples · external sources
                    </h3>
                    <ul className="space-y-1 text-xs">
                      {examples.map(({ title, url }) => (
                        <li key={url}>
                          <a href={url} target="_blank" rel="noopener noreferrer" className="text-sky-800 underline dark:text-sky-300">
                            {title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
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
      <div id="visual-case-recordings" className="scroll-mt-20">
        <ClinicalMediaGallery />
      </div>
    </div>
  );
};
