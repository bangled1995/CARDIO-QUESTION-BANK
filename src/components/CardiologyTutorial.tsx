import { useEffect, useRef, useState } from 'react';
import type { CardiologyModuleId } from '../types/cardiology';

export const TUTORIAL_STORAGE_KEY = 'cm_welcome_tutorial_v1';

const visualModules = [
  { title: 'ECG', module: 'ecg', detail: 'Open clinical tracings for rhythm and morphology, use the simulator and calipers for intervals, then try interpretation drills, the daily challenge or the question bank.' },
  { title: 'Echocardiography', module: 'echo', detail: 'Learn the standard views, compare normal and pathological loops in the Case Library, and complete a structured report before revealing the findings. Use Viewer & Calipers, the Measurement Challenge and Calculation Laboratory for calibrated measurements. Use Doppler Interpretation and the Haemodynamic Builder to practise combining findings.' },
  { title: 'Angiography & PCI', module: 'angiography', detail: 'Start with Coronary Anatomy and Standard Projections. In the Case Library, follow a normal artery before reviewing lesions. Use the physiology lab for pressure indices, IVUS/OCT for intravascular imaging, and PCI for before-and-after cases.' },
  { title: 'Cardiac MRI', module: 'cmr', detail: 'Learn the sequences and standard planes, then review cases. Use Volumetry and Mapping to practise quantification, LGE/Viability to identify scar patterns, and Structured Reporting to put the findings together. Review the stress and safety material before trying questions.' },
  { title: 'Cardiac CT', module: 'ct', detail: 'Use the anatomy map and acquisition guide, review coronary cases, then practise calcium scoring, stenosis, CAD-RADS and CT-FFR. Try the structural planning material and structured report before the questions.' },
  { title: 'Haemodynamics', module: 'haemodynamics', detail: 'Identify pressure waveforms first. Use the labs to practise cardiac output, pulmonary vascular resistance and shunt calculations. Combine them in shock cases and structured interpretation.' },
  { title: 'Integrated Cases', module: 'cases', detail: 'Work through each stage of a case in order. Commit to an investigation or management decision before revealing the next result, then compare your reasoning with the case review.' },
] as const satisfies ReadonlyArray<{ title: string; module: CardiologyModuleId; detail: string }>;

const steps: { title: string; module: CardiologyModuleId; intro: string; items: { label: string; detail: string }[] }[] = [
  {
    title: 'Home', module: 'dashboard', intro: 'Start here to see your study activity and choose where to go next.',
    items: [
      { label: 'Start studying', detail: 'Use the shortcuts to open Practice, Visual Cases, Evidence or Progress. You can practise as a guest.' },
      { label: 'Pick up where you left off', detail: 'Use your recent activity and topic progress to decide what to study next.' },
    ],
  },
  {
    title: 'Practice', module: 'qbank', intro: 'Start in tutor mode, read the explanations, then try timed practice when you are ready.',
    items: [
      { label: 'Quick practice', detail: 'Start a ready-made set and get feedback after each answer.' },
      { label: 'Full bank practice', detail: 'Work through unanswered questions in successive blocks across all banks.' },
      { label: 'Timed practice', detail: 'Answer against the clock and review explanations when the block ends.' },
      { label: 'Custom session', detail: 'Choose banks, difficulty, question count and tutor or timed mode.' },
      { label: 'Answer review', detail: 'Play any attached recording before answering, then read why each option is right or wrong. Bookmark items to revisit.' },
    ],
  },
  {
    title: 'Visual Cases', module: 'imaging', intro: 'Compare normal anatomy or rhythm with pathology. Interpret the recording yourself before reading the case findings.',
    items: [],
  },
  {
    title: 'Evidence', module: 'evidence-masterclass', intro: 'Use the evidence section when a rationale raises a question about a recommendation.',
    items: [
      { label: 'Guidelines', detail: 'Find a guideline by topic and open the source for the full recommendation.' },
      { label: 'Guideline Comparisons', detail: 'Choose a topic to compare European, American, Malaysian and joint guidance, including which patients each document applies to.' },
      { label: 'Landmark Trials', detail: 'Check who was studied, what was compared and which outcomes were measured.' },
      { label: 'Calculators', detail: 'Practise the calculations used in trials, echo, coronary physiology and haemodynamics.' },
    ],
  },
  {
    title: 'Progress', module: 'revision', intro: 'Turn missed or uncertain questions into your next study session.',
    items: [
      { label: 'Adaptive Revision', detail: 'Revisit questions that need more practice.' },
      { label: 'Bookmarks and Flashcards', detail: 'Return to saved questions and use flashcards for short recall sessions.' },
      { label: 'Weak Topics', detail: 'See which topics need attention and use them to build a custom practice set.' },
      { label: 'Study Planner', detail: 'Set a study routine and spread revision across your available time.' },
    ],
  },
];

const secondaryButton = 'min-h-10 rounded-lg border border-slate-300 px-3 text-sm font-medium hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 dark:border-slate-700 dark:hover:bg-slate-800';

export function CardiologyTutorial({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: (module: CardiologyModuleId) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const lastStep = index === steps.length - 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cardiology-tutorial-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#0B1F3A] shadow-xl backdrop:bg-slate-950/65 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-100"
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
        <header className="border-b border-slate-200 px-5 py-4 dark:border-slate-700">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Quick tour · {index + 1} of {steps.length}</p>
            <button type="button" onClick={onClose} className={secondaryButton}>Skip tour</button>
          </div>
          <h2 ref={headingRef} tabIndex={-1} id="cardiology-tutorial-title" className="mt-2 text-xl font-bold focus:outline-none">{step.title}</h2>
        </header>
        <div ref={panelRef} className="space-y-4 overflow-y-auto px-5 py-4 text-sm">
          <p>{step.intro}</p>
          {step.module === 'imaging' ? (
            <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-700 dark:border-slate-700">
              {visualModules.map(({ title, module, detail }) => (
                <details key={module} className="px-3 py-2">
                  <summary className="cursor-pointer py-1 font-semibold">{title}</summary>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{detail}</p>
                  <button type="button" className="mt-2 min-h-9 font-semibold underline underline-offset-2" onClick={() => onNavigate(module)}>Open {title}</button>
                </details>
              ))}
            </div>
          ) : (
            <dl className="space-y-3">
              {step.items.map(({ label, detail }) => (
                <div key={label}>
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-slate-600 dark:text-slate-300">{detail}</dd>
                </div>
              ))}
            </dl>
          )}
          <button type="button" onClick={() => onNavigate(step.module)} className="min-h-9 font-semibold underline underline-offset-2">Open {step.title}</button>
        </div>
        <footer className="flex justify-between gap-3 border-t border-slate-200 px-5 py-3 dark:border-slate-700">
          <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)} className={secondaryButton + ' disabled:opacity-40'}>Back</button>
          <button
            type="button"
            onClick={() => lastStep ? onClose() : setIndex(index + 1)}
            className="min-h-10 rounded-lg bg-[#9F1239] px-4 text-sm font-semibold text-white hover:bg-[#881337] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          >
            {lastStep ? 'Finish tour' : 'Next'}
          </button>
        </footer>
      </div>
    </dialog>
  );
}
