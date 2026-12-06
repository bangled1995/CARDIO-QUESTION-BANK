import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  ClipboardCheck,
  ExternalLink,
  Layers,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import {
  CARDIOLOGY_CURRICULUM_DOMAINS,
  CARDIOLOGY_NAV_BY_ID,
  CARDIOLOGY_TARGET_ECG_CASES,
  CARDIOLOGY_TARGET_ECHO_CASES,
} from '../data/cardiologyCurriculum';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../data/cardiologyGuidelineComparisons';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry';
import type { CardiologyModuleId } from '../types/cardiology';
import { GuidelineComparisonCard } from './GuidelineComparisonCard';

const ECG_11_STEPS = [
  '1. Rate calculation (atrial & ventricular)',
  '2. Rhythm & regularity assessment',
  '3. Electrical axis determination (normal, LAD, RAD, extreme)',
  '4. P-wave morphology and atrial abnormality',
  '5. PR interval and AV conduction analysis',
  '6. QRS duration, bundle branch blocks, and pathological Q waves',
  '7. ST-segment elevation/depression and ischaemic territory localisation',
  '8. T-wave polarity, symmetry, and Wellens/de Winter patterns',
  '9. QTc interval measurement (Bazett / Fridericia)',
  '10. Primary ECG diagnosis and key differential diagnoses',
  '11. Immediate clinical action aligned with ESC & ACC/AHA guidance',
] as const;

const ECG_CATEGORIES = [
  'Rhythms & Arrhythmias (AF, flutter, SVT, WPW, VT/VF, torsades, Ashman)',
  'Acute Coronary Syndromes & Ischaemia (anterior/inferior/posterior/RV STEMI, Sgarbossa, Wellens, de Winter, aVR)',
  'Conduction Disorders (1st/2nd/3rd degree AV block, RBBB, LBBB, fascicular blocks, trifascicular disease)',
  'Chamber Enlargement & Structural Patterns (LVH with strain, RVH, HCM, ACM epsilon waves, amyloid low voltage)',
  'Inherited Channelopathies (Long QT, Brugada Types 1–3, Short QT, Early Repolarisation, CPVT)',
  'Pacemaker, CRT & ICD ECGs (AAI/VVI/DDD, capture/sensing failure, pacemaker-mediated tachycardia)',
  'Electrolyte, Metabolic & Drug Patterns (hyperkalaemia, hypokalaemia, hypercalcaemia, hypothermia, digoxin, TCA)',
] as const;

const ECHO_MEASUREMENTS_CATALOG = [
  'LV internal dimensions (LVIDd, LVIDs) & wall thickness (IVSd, LVPWd)',
  'LVEF (biplane Simpson) & Global Longitudinal Strain (GLS)',
  'LV mass index (LVMi) & relative wall thickness (RWT)',
  'Left atrial volume index (LAVI)',
  'RV basal diameter, TAPSE, S′ velocity & FAC',
  'Mitral inflow E, A, E/A ratio, deceleration time & tissue Doppler e′ / E/e′',
  'Tricuspid regurgitation Vmax & estimated PASP (with IVC RAP)',
  'Aortic valve Vmax, mean gradient, LVOT VTI, AV VTI & continuity equation AVA',
  'Dimensionless index (DVI) & stroke volume index (SVi)',
  'PISA radius, aliasing velocity, EROA & regurgitant volume',
  'Vena contracta width & pulmonary / hepatic vein systolic flow reversal',
  'Mitral stenosis mean gradient, pressure half-time (PHT) & planimetry MVA',
  'Pericardial effusion grading, RV/RA collapse & mitral/tricuspid respiratory variation',
] as const;

const CARDIOLOGY_CALCULATORS_CATALOG = [
  { name: 'CHA2DS2-VA & CHA2DS2-VASc', group: 'Arrhythmia & Anticoagulation' },
  { name: 'HAS-BLED Bleeding Risk', group: 'Arrhythmia & Anticoagulation' },
  { name: 'GRACE 2.0 ACS Mortality Risk', group: 'Coronary Syndromes' },
  { name: 'TIMI Risk Score (UA/NSTEMI & STEMI)', group: 'Coronary Syndromes' },
  { name: 'HEART Score for Chest Pain', group: 'Coronary Syndromes' },
  { name: 'SCORE2 & SCORE2-OP (ESC)', group: 'Preventive Cardiology' },
  { name: 'ACC/AHA PREVENT Risk Estimator', group: 'Preventive Cardiology' },
  { name: 'H2FPEF & HFA-PEFF Scores', group: 'Heart Failure' },
  { name: 'QTc (Bazett, Fridericia & Hodges)', group: 'Electrophysiology' },
  { name: 'Wells PE & PESI / sPESI', group: 'Pulmonary Vascular' },
  { name: 'Continuity Equation Aortic Valve Area', group: 'Echocardiography' },
  { name: 'Gorlin Valve Area Formula', group: 'Haemodynamics' },
  { name: 'PISA EROA & Regurgitant Volume', group: 'Echocardiography' },
  { name: 'Estimated PASP (Modified Bernoulli)', group: 'Echocardiography' },
  { name: 'Mean Transvalvular Gradient', group: 'Echocardiography' },
  { name: 'LV Mass Index (ASE/EACVI)', group: 'Echocardiography' },
  { name: 'Fick Cardiac Output & Cardiac Index', group: 'Haemodynamics' },
  { name: 'PVR (Wood Units) & SVR', group: 'Haemodynamics' },
  { name: 'Qp/Qs Shunt Ratio', group: 'Haemodynamics & ACHD' },
  { name: 'Body Surface Area (Mosteller / Du Bois)', group: 'General Cardiology' },
] as const;

const MOCK_EXAM_MODES = [
  {
    name: 'Quick 10',
    detail: 'Rapid 10-question focused cardiology warm-up',
    size: 10,
    filter: {},
  },
  {
    name: 'Topic Exam (25 Questions)',
    detail: 'Focused assessment across any of the 22 cardiology categories',
    size: 25,
    filter: {},
  },
  {
    name: 'Standard Exam (50 Questions)',
    detail: 'Timed mixed-blueprint specialty test',
    size: 50,
    filter: {},
  },
  {
    name: 'Extended Exam (100 Questions)',
    detail: 'Endurance specialty examination simulation',
    size: 100,
    filter: {},
  },
  {
    name: 'Full EECC-Style Mock Examination',
    detail: 'Blueprint-weighted European Exam in Core Cardiology simulation',
    size: 100,
    filter: { guidelineOrg: 'ESC' as const },
  },
  {
    name: 'Clinical Trials Examination',
    detail: 'Application of verified landmark cardiology trial results',
    size: 25,
    filter: { trialOnly: true },
  },
  {
    name: 'ESC vs ACC/AHA Comparison Exam',
    detail: 'Targeted comparison of European and American recommendations',
    size: 25,
    filter: { guidelineOrg: 'Comparative' as const },
  },
  {
    name: 'Image / Waveform Interpretation Exam',
    detail: 'Focused visual and diagnostic waveform questions (expands in Phases 3–4)',
    size: 20,
    filter: { imageOnly: true },
  },
] as const;

interface CardiologyModuleWorkspaceViewProps {
  moduleId: Exclude<CardiologyModuleId, 'dashboard' | 'curriculum' | 'admin' | 'qbank' | 'bookmarks' | 'weakness'>;
}

export const CardiologyModuleWorkspaceView: React.FC<CardiologyModuleWorkspaceViewProps> = ({
  moduleId,
}) => {
  const { flashcards, launchQBankWithFilter, setActiveModule } = useCardiology();
  const navMeta = CARDIOLOGY_NAV_BY_ID[moduleId];

  // Guidelines & Comparisons filter state
  const [guidelineTab, setGuidelineTab] = useState<'comparisons' | 'registry'>('comparisons');
  const [guidelineQuery, setGuidelineQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<
    'ALL' | 'European' | 'American' | 'Joint International'
  >('ALL');
  const [showSuperseded, setShowSuperseded] = useState(false);

  // Trials filter state
  const [trialQuery, setTrialQuery] = useState('');

  const filteredComparisons = useMemo(() => {
    const q = guidelineQuery.trim().toLowerCase();
    if (!q) return CARDIOLOGY_GUIDELINE_COMPARISONS;
    return CARDIOLOGY_GUIDELINE_COMPARISONS.filter(
      (c) =>
        c.topicTitle.toLowerCase().includes(q) ||
        c.escRecommendation.toLowerCase().includes(q) ||
        c.accAhaRecommendation.toLowerCase().includes(q) ||
        c.categories.some((cat) => cat.toLowerCase().includes(q))
    );
  }, [guidelineQuery]);

  const filteredGuidelines = useMemo(() => {
    const q = guidelineQuery.trim().toLowerCase();
    return CARDIOLOGY_GUIDELINES_REGISTRY.filter((g) => {
      if (!showSuperseded && g.superseded) return false;
      if (regionFilter !== 'ALL' && g.region !== regionFilter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.organization.toLowerCase().includes(q) ||
        g.keyRecommendationSummary.toLowerCase().includes(q) ||
        g.categories.some((cat) => cat.toLowerCase().includes(q))
      );
    });
  }, [guidelineQuery, regionFilter, showSuperseded]);

  const filteredTrials = useMemo(() => {
    const q = trialQuery.trim().toLowerCase();
    if (!q) return CARDIOLOGY_TRIALS_REGISTRY;
    return CARDIOLOGY_TRIALS_REGISTRY.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.fullTitle.toLowerCase().includes(q) ||
        t.mainResults.toLowerCase().includes(q) ||
        t.categories.some((cat) => cat.toLowerCase().includes(q))
    );
  }, [trialQuery]);

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9F1239] dark:text-rose-400">
            Cardiology Masterclass · Phase {navMeta.phase}
          </p>
          <h1 className="mt-1 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            {navMeta.label}
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            {navMeta.description}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setActiveModule('qbank')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132E54] dark:bg-rose-700"
          >
            <span>Question Bank</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setActiveModule('curriculum')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <span>{CARDIOLOGY_CURRICULUM_DOMAINS.length}-Category Blueprint</span>
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* LIVE PHASE 2: GUIDELINES LIBRARY & ESC VS ACC/AHA COMPARISON ENGINE */}
      {/* =================================================================== */}
      {moduleId === 'guidelines' && (
        <div className="space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setGuidelineTab('comparisons')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  guidelineTab === 'comparisons'
                    ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300'
                }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>ESC vs ACC/AHA Comparisons ({CARDIOLOGY_GUIDELINE_COMPARISONS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setGuidelineTab('registry')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  guidelineTab === 'registry'
                    ? 'bg-[#0B1F3A] text-white dark:bg-rose-700'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Verified Guideline Registry ({CARDIOLOGY_GUIDELINES_REGISTRY.length})</span>
              </button>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={guidelineQuery}
                onChange={(e) => setGuidelineQuery(e.target.value)}
                placeholder="Search ESC, ACC/AHA, TAVI, AF, BP..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-100"
              />
            </div>
          </div>

          {guidelineTab === 'comparisons' ? (
            <div className="space-y-4">
              {filteredComparisons.map((comp) => (
                <GuidelineComparisonCard key={comp.id} comparison={comp} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  {(['ALL', 'European', 'American', 'Joint International'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegionFilter(r)}
                      className={`rounded-md border px-2.5 py-1 font-medium ${
                        regionFilter === r
                          ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white dark:border-rose-600 dark:bg-rose-700'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-[#0D1B30] dark:text-slate-300'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={showSuperseded}
                    onChange={(e) => setShowSuperseded(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-slate-300"
                  />
                  <span>Include superseded historical editions</span>
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {filteredGuidelines.map((g) => (
                  <article
                    key={g.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-semibold text-[#9F1239] dark:text-rose-400">
                            {g.organization} · {g.publicationYear}
                          </span>
                          <span>·</span>
                          <span>{g.documentType}</span>
                          <span>·</span>
                          <span>{g.region}</span>
                          {g.superseded && (
                            <>
                              <span>·</span>
                              <span className="font-semibold text-amber-700 dark:text-amber-400">
                                SUPERSEDED
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                          {g.title}
                        </h3>
                      </div>
                      <a
                        href={g.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#9F1239] hover:underline dark:text-rose-400"
                      >
                        <span>{g.doi ? `DOI: ${g.doi}` : 'Official Source'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {g.keyRecommendationSummary}
                    </p>
                    <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                      Categories: {g.categories.join(', ')} · Verified {g.dateLastVerified}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* LIVE PHASE 2: VERIFIED LANDMARK CLINICAL TRIALS LIBRARY             */}
      {/* =================================================================== */}
      {moduleId === 'trials' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Showing {filteredTrials.length} of {CARDIOLOGY_TRIALS_REGISTRY.length} externally
              verified NEJM landmark cardiology trials. Zero fabricated hazard ratios, confidence
              intervals, or NNTs.
            </p>
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={trialQuery}
                onChange={(e) => setTrialQuery(e.target.value)}
                placeholder="Search DAPA-HF, ISCHEMIA, SELECT..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-[#0B1F3A] dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredTrials.map((trial) => (
              <article
                key={trial.id}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1B30]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                      {trial.name} · {trial.publicationYear} · {trial.journal}
                    </div>
                    <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0B1F3A] dark:text-white">
                      {trial.fullTitle}
                    </h3>
                  </div>
                  <a
                    href={trial.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#9F1239] hover:underline dark:text-rose-400"
                  >
                    <span>DOI: {trial.doi}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <dl className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 text-xs dark:border-slate-800 md:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-slate-400">Population</dt>
                    <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {trial.studyPopulation}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-slate-400">
                      Intervention vs Comparator
                    </dt>
                    <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {trial.intervention} vs {trial.comparator}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-slate-400">
                      Primary Outcome &amp; Results
                    </dt>
                    <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {trial.primaryOutcome} — {trial.mainResults}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-slate-400">
                      Clinical Implications &amp; Limitations
                    </dt>
                    <dd className="mt-0.5 text-slate-700 dark:text-slate-300">
                      {trial.clinicalImplications} ({trial.importantLimitations})
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* LIVE PHASE 2: FLASHCARDS SAVED FROM TUTOR MODE                      */}
      {/* =================================================================== */}
      {moduleId === 'flashcards' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
              <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
                Cardiology Spaced-Repetition Flashcards ({flashcards.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => launchQBankWithFilter({ mode: 'tutor' })}
              className="text-xs font-semibold text-[#9F1239] hover:underline dark:text-rose-400"
            >
              Create from Tutor Mode
            </button>
          </div>
          {flashcards.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-slate-200 p-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              No flashcards saved yet. Answer any question in Tutor Mode and click{' '}
              <strong>Create Flashcard</strong> to add high-yield clinical pearls to your isolated
              cardiology deck.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {flashcards.map((card) => (
                <article
                  key={card.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="font-mono text-[11px] font-semibold text-[#9F1239] dark:text-rose-400">
                    {card.topic} {card.subtopic ? `· ${card.subtopic}` : ''}
                  </div>
                  <p className="mt-1.5 font-medium text-[#0B1F3A] dark:text-slate-100">
                    {card.front}
                  </p>
                  <p className="mt-2 border-t border-slate-200 pt-2 text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {card.answer}
                  </p>
                  {card.guidelineAnchor && (
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Guideline anchor: {card.guidelineAnchor}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* INTERACTIVE MOCK EXAM LAUNCHER                                      */}
      {/* =================================================================== */}
      {moduleId === 'exam' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-[#0B1F3A] dark:text-slate-200" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              Configurable Cardiology Mock Examination Modes
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Select any mode below to pre-configure a timed Examination Mode sitting with frozen
            question versions and post-exam analytics.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {MOCK_EXAM_MODES.map((mode) => (
              <button
                key={mode.name}
                type="button"
                onClick={() =>
                  launchQBankWithFilter({
                    ...mode.filter,
                    mode: 'exam',
                    sessionSize: mode.size,
                  })
                }
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/60 p-4 text-left transition-colors hover:border-[#0B1F3A] dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-rose-500"
              >
                <div>
                  <div className="text-sm font-semibold text-[#0B1F3A] dark:text-white">
                    {mode.name}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{mode.detail}</p>
                </div>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#9F1239] dark:text-rose-400">
                  <span>Configure Exam ({mode.size} Qs)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {moduleId === 'ecg' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              11-Step Structured ECG Interpretation Rubric
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Target library: {CARDIOLOGY_TARGET_ECG_CASES} verified 12-lead ECG cases (Phase 3) with
              zoom/pan, caliper interval tools, and step-by-step reveal.
            </p>
            <ol className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              {ECG_11_STEPS.map((step) => (
                <li
                  key={step}
                  className="border-b border-slate-100 pb-2 last:border-b-0 dark:border-slate-800"
                >
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              7 Core ECG Diagnostic Categories
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Sourced exclusively from verified open-licence / specialist-validated datasets — zero
              AI-invented ECG images.
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
              {ECG_CATEGORIES.map((cat) => (
                <li key={cat} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9F1239] dark:bg-rose-400" />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}

      {moduleId === 'echo' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
          <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
            ASE / EACVI Echocardiography Quantification Syllabus
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Target library: {CARDIOLOGY_TARGET_ECHO_CASES} TTE/TOE, Doppler, strain, and prosthetic
            valve cases (Phase 4) with verified de-identified provenance metadata.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ECHO_MEASUREMENTS_CATALOG.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      )}

      {moduleId === 'calculators' && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-[#9F1239] dark:text-rose-400" />
            <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              Scheduled Cardiology Clinical &amp; Haemodynamic Calculators (
              {CARDIOLOGY_CALCULATORS_CATALOG.length})
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            All calculators will be implemented with verified ESC / ACC-AHA / ASE formulas, unit
            validation, and clinical interpretation caveats in Phase 5.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CARDIOLOGY_CALCULATORS_CATALOG.map((calc) => (
              <div
                key={calc.name}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {calc.group}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100">
                  {calc.name}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {moduleId !== 'guidelines' &&
        moduleId !== 'trials' &&
        moduleId !== 'flashcards' &&
        moduleId !== 'exam' &&
        moduleId !== 'ecg' &&
        moduleId !== 'echo' &&
        moduleId !== 'calculators' && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1B30]">
            <h2 className="font-['Plus_Jakarta_Sans'] text-base font-semibold text-[#0B1F3A] dark:text-white">
              {navMeta.label} — Scheduled for Phase {navMeta.phase}
            </h2>
            <p className="mt-2 max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              This module is wired into the Cardiology Masterclass navigation shell, theme system,
              and isolated <code className="font-mono">cardio_*</code> Firestore namespace.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveModule('qbank')}
                className="rounded-lg bg-[#0B1F3A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#132E54] dark:bg-rose-700 dark:hover:bg-rose-600"
              >
                Open Question Bank
              </button>
              <button
                type="button"
                onClick={() => setActiveModule('curriculum')}
                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0D1B30] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Explore {CARDIOLOGY_CURRICULUM_DOMAINS.length}-Category Curriculum
              </button>
            </div>
          </section>
        )}
    </div>
  );
};
