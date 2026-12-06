import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  ClipboardCheck,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Layers,
  Lock,
  Microscope,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useCardiology } from '../context/CardiologyContext';
import { CARDIOLOGY_GUIDELINES_REGISTRY } from '../data/cardiologyGuidelinesRegistry';
import { CARDIOLOGY_GUIDELINE_COMPARISONS } from '../data/cardiologyGuidelineComparisons';
import { CARDIOLOGY_TRIALS_REGISTRY } from '../data/cardiologyTrialsRegistry';
import {
  ACC_AHA_LEVELS_OF_EVIDENCE,
  ACC_AHA_RECOMMENDATION_CLASSES,
  CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE,
  ESC_LEVELS_OF_EVIDENCE,
  ESC_RECOMMENDATION_CLASSES,
  resolveGuidelineVersionStatus,
} from '../utils/evidenceGovernance';
import {
  EVIDENCE_MASTERCLASS_SECTIONS,
  type ClinicalDecisionAlgorithm,
  type EvidenceFlashcardRecord,
  type EvidenceLearnerQuestionProjection,
  type EvidenceMasterclassSectionId,
  type EvidenceMonitoringStatus,
  type EvidenceReadinessMetrics,
  type EvidenceRecommendationRecord,
  type EvidenceUpdateEvent,
} from '../types/evidenceMasterclass';
import { EvidenceAlgorithmsView } from './evidence/EvidenceAlgorithmsView';
import { LandmarkTrialsPicoView } from './evidence/LandmarkTrialsPicoView';
import { TrialStatisticsLabView } from './evidence/TrialStatisticsLabView';
import { CriticalAppraisalView } from './evidence/CriticalAppraisalView';
import { EvidenceFlashcardsView } from './evidence/EvidenceFlashcardsView';
import { EvidenceQuestionBankView } from './evidence/EvidenceQuestionBankView';
import { EvidenceUpdatesMonitorView } from './evidence/EvidenceUpdatesMonitorView';
import { EvidenceAdminStudio } from './evidence/EvidenceAdminStudio';

const GUIDELINE_PAGE_SIZE = 18;
const REC_PAGE_SIZE = 15;

export const CardiologyEvidenceMasterclassView: React.FC = () => {
  const { user, isAdmin } = useCardiology();
  const [activeSection, setActiveSection] = useState<EvidenceMasterclassSectionId>('dashboard');
  const [adminPreviewEnabled, setAdminPreviewEnabled] = useState(false);

  // Server-fetched state
  const [readiness, setReadiness] = useState<EvidenceReadinessMetrics | null>(null);
  const [recommendations, setRecommendations] = useState<EvidenceRecommendationRecord[]>([]);
  const [recMeta, setRecMeta] = useState({ totalInCatalog: 200, publishedCount: 0 });
  const [algorithms, setAlgorithms] = useState<ClinicalDecisionAlgorithm[]>([]);
  const [algMeta, setAlgMeta] = useState({ totalInCatalog: 25, publishedCount: 0 });
  const [flashcards, setFlashcards] = useState<EvidenceFlashcardRecord[]>([]);
  const [fcMeta, setFcMeta] = useState({ totalInCatalog: 150, publishedCount: 0 });
  const [questions, setQuestions] = useState<EvidenceLearnerQuestionProjection[]>([]);
  const [qMeta, setQMeta] = useState({
    totalInPilotBank: 50,
    completeDraftsCount: 48,
    incompleteTemplatesCount: 2,
    publishedCount: 0,
  });
  const [monitoringStatus, setMonitoringStatus] = useState<EvidenceMonitoringStatus | null>(null);
  const [updateEvents, setUpdateEvents] = useState<EvidenceUpdateEvent[]>([]);
  const [adminGovernance, setAdminGovernance] = useState<any>(null);
  const [loadingAdminGov, setLoadingAdminGov] = useState(false);

  // Section 2 Guidelines Filters
  const [gSearch, setGSearch] = useState('');
  const [gRegion, setGRegion] = useState<'ALL' | 'European' | 'American' | 'Joint International'>(
    'ALL'
  );
  const [gVersion, setGVersion] = useState<string>('ALL');
  const [gPage, setGPage] = useState(1);

  // Section 3 Comparisons Filter
  const [cSearch, setCSearch] = useState('');

  // Section 4 Recommendations Filter
  const [rSearch, setRSearch] = useState('');
  const [rPage, setRPage] = useState(1);

  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    if (!user) return {};
    try {
      const token = await user.getIdToken();
      return token ? { Authorization: `Bearer ${token}` } : {};
    } catch {
      return {};
    }
  }, [user]);

  const loadCoreData = useCallback(async () => {
    const usePreview = isAdmin && adminPreviewEnabled;
    const headers = usePreview ? await getAuthHeaders() : {};
    const qs = usePreview ? '?preview=1' : '';

    try {
      const [rRes, recRes, algRes, fcRes, qRes, uRes] = await Promise.all([
        fetch('/api/cardiology/evidence/readiness'),
        fetch(`/api/cardiology/evidence/recommendations${qs}`, { headers }),
        fetch(`/api/cardiology/evidence/algorithms${qs}`, { headers }),
        fetch(`/api/cardiology/evidence/flashcards${qs}`, { headers }),
        fetch(`/api/cardiology/evidence/questions${qs}`, { headers }),
        fetch('/api/cardiology/evidence/updates'),
      ]);

      if (rRes.ok) setReadiness(await rRes.json());
      if (recRes.ok) {
        const d = await recRes.json();
        setRecommendations(d.recommendations || []);
        setRecMeta({
          totalInCatalog: d.totalInCatalog ?? 200,
          publishedCount: d.publishedCount ?? 0,
        });
      }
      if (algRes.ok) {
        const d = await algRes.json();
        setAlgorithms(d.algorithms || []);
        setAlgMeta({
          totalInCatalog: d.totalInCatalog ?? 25,
          publishedCount: d.publishedCount ?? 0,
        });
      }
      if (fcRes.ok) {
        const d = await fcRes.json();
        setFlashcards(d.flashcards || []);
        setFcMeta({
          totalInCatalog: d.totalInCatalog ?? 150,
          publishedCount: d.publishedCount ?? 0,
        });
      }
      if (qRes.ok) {
        const d = await qRes.json();
        setQuestions(d.questions || []);
        setQMeta({
          totalInPilotBank: d.totalInPilotBank ?? 50,
          completeDraftsCount: d.completeDraftsCount ?? 48,
          incompleteTemplatesCount: d.incompleteTemplatesCount ?? 2,
          publishedCount: d.publishedCount ?? 0,
        });
      }
      if (uRes.ok) {
        const d = await uRes.json();
        setMonitoringStatus(d.monitoringStatus || null);
        setUpdateEvents(d.events || []);
      }
    } catch {
      // keep resilient offline/local registry views working
    }
  }, [isAdmin, adminPreviewEnabled, getAuthHeaders]);

  const loadAdminGovernance = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingAdminGov(true);
    try {
      const headers = await getAuthHeaders();
      const resp = await fetch('/api/cardiology/evidence/admin/governance', { headers });
      if (resp.ok) {
        setAdminGovernance(await resp.json());
      }
    } finally {
      setLoadingAdminGov(false);
    }
  }, [isAdmin, getAuthHeaders]);

  useEffect(() => {
    void loadCoreData();
  }, [loadCoreData]);

  useEffect(() => {
    if (activeSection === 'admin-studio' && isAdmin) {
      void loadAdminGovernance();
    }
  }, [activeSection, isAdmin, loadAdminGovernance]);

  const filteredGuidelines = useMemo(() => {
    const q = gSearch.trim().toLowerCase();
    return CARDIOLOGY_GUIDELINES_REGISTRY.map((g) => ({
      ...g,
      resolvedStatus: resolveGuidelineVersionStatus(g),
    })).filter((g) => {
      if (gRegion !== 'ALL' && g.region !== gRegion) return false;
      if (gVersion !== 'ALL' && g.resolvedStatus !== gVersion) return false;
      if (!q) return true;
      return `${g.title} ${g.organization} ${g.publicationYear} ${g.doi || ''} ${g.categories.join(' ')} ${g.keyRecommendationSummary}`
        .toLowerCase()
        .includes(q);
    });
  }, [gSearch, gRegion, gVersion]);

  const gTotalPages = Math.max(1, Math.ceil(filteredGuidelines.length / GUIDELINE_PAGE_SIZE));
  const gSafePage = Math.min(gPage, gTotalPages);
  const paginatedGuidelines = filteredGuidelines.slice(
    (gSafePage - 1) * GUIDELINE_PAGE_SIZE,
    gSafePage * GUIDELINE_PAGE_SIZE
  );

  const filteredComparisons = useMemo(() => {
    const q = cSearch.trim().toLowerCase();
    if (!q) return CARDIOLOGY_GUIDELINE_COMPARISONS;
    return CARDIOLOGY_GUIDELINE_COMPARISONS.filter((c) =>
      `${c.topicTitle} ${c.categories.join(' ')} ${c.escRecommendation} ${c.accAhaRecommendation} ${c.clinicalDifferences} ${c.examinationImplications}`
        .toLowerCase()
        .includes(q)
    );
  }, [cSearch]);

  const filteredRecommendations = useMemo(() => {
    const q = rSearch.trim().toLowerCase();
    if (!q) return recommendations;
    return recommendations.filter((r) =>
      `${r.clinicalQuestion} ${r.category} ${r.guidelineOrganization} ${r.recommendedIntervention} ${r.applicablePopulation}`
        .toLowerCase()
        .includes(q)
    );
  }, [recommendations, rSearch]);

  const rTotalPages = Math.max(1, Math.ceil(filteredRecommendations.length / REC_PAGE_SIZE));
  const rSafePage = Math.min(rPage, rTotalPages);
  const paginatedRecs = filteredRecommendations.slice(
    (rSafePage - 1) * REC_PAGE_SIZE,
    rSafePage * REC_PAGE_SIZE
  );

  const visibleSections = EVIDENCE_MASTERCLASS_SECTIONS.filter((s) => !s.adminOnly || isAdmin);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Masthead Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              Cardiology Masterclass · Phase 6 Evidence-Based Medicine Centre
            </p>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Guidelines & Landmark Trials Masterclass
            </h1>
            <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">
              Current European (ESC) & American (ACC/AHA) guidelines, side-by-side divergences,
              154 verified primary studies, deterministic clinical statistics laboratory, critical
              appraisal curriculum, interactive algorithms, and specialist-governed examination
              prep — operating fully without Gemini API dependency.
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAdminPreviewEnabled((v) => !v)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  adminPreviewEnabled
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200'
                }`}
              >
                {adminPreviewEnabled
                  ? 'Admin Draft Preview: ON'
                  : 'Enable Admin Draft Preview'}
              </button>
            </div>
          )}
        </div>

        {/* 12-Section Navigation Strip */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          {visibleSections.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveSection(sec.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-sky-600'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {sec.order}. {sec.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: EVIDENCE LEARNING DASHBOARD */}
      {activeSection === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: 'Verified Guidelines', value: CARDIOLOGY_GUIDELINES_REGISTRY.length, target: 'guidelines' as const },
              { label: 'ESC vs ACC/AHA Topics', value: CARDIOLOGY_GUIDELINE_COMPARISONS.length, target: 'comparisons' as const },
              { label: 'Verified Primary Studies', value: CARDIOLOGY_TRIALS_REGISTRY.length, target: 'trials' as const },
              { label: 'High-Yield Recs (Draft)', value: recMeta.totalInCatalog, target: 'recommendations' as const },
              { label: 'Clinical Algorithms', value: algMeta.totalInCatalog, target: 'algorithms' as const },
              { label: 'Evidence Pilot Qs', value: qMeta.totalInPilotBank, target: 'question-bank' as const },
            ].map((kpi) => (
              <button
                key={kpi.label}
                type="button"
                onClick={() => setActiveSection(kpi.target)}
                className="rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {kpi.label}
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {kpi.value}
                </p>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                id: 'guidelines' as const,
                icon: BookOpen,
                title: 'Guidelines Library & Version Control',
                desc: '105 Crossref-verified ESC, ACC/AHA, and joint international guidelines with explicit Current, Partially Superseded, and Historical Superseded status.',
              },
              {
                id: 'comparisons' as const,
                icon: Scale,
                title: 'ESC vs ACC/AHA Comparison Centre',
                desc: '50 structured side-by-side divergences highlighting threshold differences, diagnostic pathways, and board exam traps.',
              },
              {
                id: 'trials' as const,
                icon: FlaskConical,
                title: 'Landmark Trials PICO Library',
                desc: '154 verified primary studies explicitly separating RCTs from diagnostic accuracy studies, cohorts, registries, and extended follow-ups.',
              },
              {
                id: 'statistics-lab' as const,
                icon: Calculator,
                title: 'Deterministic Trial Statistics Lab',
                desc: '12 interactive deterministic calculators (RR, ARR, RRR, NNT/NNH, OR, Sens/Spec, PPV/NPV, LR+/LR−, Bayesian update) with HR-to-NNT guard.',
              },
              {
                id: 'critical-appraisal' as const,
                icon: Microscope,
                title: 'Critical Appraisal Learning Centre',
                desc: '29 postgraduate appraisal modules spanning non-inferiority margins, ITT vs per-protocol, competing risk, immortal time bias, and forest plots.',
              },
              {
                id: 'algorithms' as const,
                icon: GitBranch,
                title: 'Clinical Decision Algorithms',
                desc: '25 interactive branching educational algorithms anchored to ESC & ACC/AHA pathways (specialist-gated, non-CDSS educational disclaimer).',
              },
              {
                id: 'flashcards' as const,
                icon: Layers,
                title: 'Evidence Flashcards (SM-2)',
                desc: '150 high-yield evidence flashcards covering thresholds, contraindications, landmark trials, and statistical concepts.',
              },
              {
                id: 'question-bank' as const,
                icon: ClipboardCheck,
                title: '50-Question Evidence Pilot Bank',
                desc: 'Server-only graded pilot bank (48 complete drafts, 2 incomplete templates, 0 published) tracked separately from the 900-item specialist visual curriculum.',
              },
              {
                id: 'updates' as const,
                icon: RefreshCw,
                title: 'Evidence Update Monitor & Queue',
                desc: 'Manual official-source monitoring (Crossref, Europe PMC, PubMed) with 6-stage Change Review Workflow and reverse dependency impact flags.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveSection(card.id)}
                  className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  <Icon className="h-5 w-5 text-sky-600" />
                  <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {card.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {readiness && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
              <strong className="text-slate-800 dark:text-slate-200">
                Governance & Publication Transparency:
              </strong>{' '}
              Published learner evidence items: <strong>{readiness.publishedItems}</strong> ·
              Specialist-approved items: <strong>{readiness.specialistApprovedItems}</strong> ·
              Flagged downstream dependencies on superseded/updated guidelines:{' '}
              <strong>
                {readiness.affectedQuestions} Qs / {readiness.affectedAlgorithms} algorithms
              </strong>{' '}
              · Update scheduler: <code className="font-mono">{readiness.schedulerConfigurationStatus}</code>.
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: GUIDELINES LIBRARY */}
      {activeSection === 'guidelines' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={gSearch}
                onChange={(e) => {
                  setGSearch(e.target.value);
                  setGPage(1);
                }}
                placeholder="Search 105 verified ESC, ACC/AHA, and joint guidelines..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <select
              value={gRegion}
              onChange={(e) => {
                setGRegion(e.target.value as typeof gRegion);
                setGPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">All Regions</option>
              <option value="European">European (ESC)</option>
              <option value="American">American (ACC/AHA)</option>
              <option value="Joint International">Joint International</option>
            </select>
            <select
              value={gVersion}
              onChange={(e) => {
                setGVersion(e.target.value);
                setGPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">All Version Statuses</option>
              <option value="current">Current</option>
              <option value="partially_superseded">Partially Superseded</option>
              <option value="fully_superseded">Superseded / Historical</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {paginatedGuidelines.map((g) => (
              <div
                key={g.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                        {g.organization} · {g.publicationYear}
                      </span>
                      <span
                        className={`font-semibold uppercase ${
                          g.resolvedStatus === 'current'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : g.resolvedStatus === 'partially_superseded'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        [{g.resolvedStatus.replace(/_/g, ' ')}]
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {g.title}
                    </h3>
                  </div>
                  {g.officialUrl && (
                    <a
                      href={g.officialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded border border-slate-200 p-1.5 text-sky-700 hover:bg-sky-50 dark:border-slate-700 dark:text-sky-400"
                      title="Open official publication"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                {g.doi && (
                  <p className="mt-1 font-mono text-[11px] text-slate-500">DOI: {g.doi}</p>
                )}
                {g.supersededById && (
                  <p className="mt-1.5 rounded bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    Updated / superseded by: <code className="font-mono">{g.supersededById}</code>
                  </p>
                )}
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {g.keyRecommendationSummary}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span>
              Showing {paginatedGuidelines.length} of {filteredGuidelines.length} guidelines
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={gSafePage <= 1}
                onClick={() => setGPage((p) => Math.max(1, p - 1))}
                className="rounded border border-slate-200 px-3 py-1 disabled:opacity-40 dark:border-slate-700"
              >
                Prev
              </button>
              <span className="font-mono">
                {gSafePage} / {gTotalPages}
              </span>
              <button
                type="button"
                disabled={gSafePage >= gTotalPages}
                onClick={() => setGPage((p) => Math.min(gTotalPages, p + 1))}
                className="rounded border border-slate-200 px-3 py-1 disabled:opacity-40 dark:border-slate-700"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: ESC vs ACC/AHA COMPARISON CENTRE */}
      {activeSection === 'comparisons' && (
        <div className="space-y-4">
          <div className="relative rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
            <Search className="pointer-events-none absolute left-6 top-6 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={cSearch}
              onChange={(e) => setCSearch(e.target.value)}
              placeholder="Search all 50 ESC vs ACC/AHA clinical divergences (e.g., BP threshold, TAVI age, DAPT, AF risk score)..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div className="space-y-3">
            {filteredComparisons.map((cmp) => (
              <div
                key={cmp.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{cmp.topicTitle}</h3>
                  <span className="text-xs font-medium text-sky-700 dark:text-sky-400">
                    {cmp.categories.join(' · ')}
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3 text-xs dark:border-sky-900/50 dark:bg-sky-950/20">
                    <p className="font-bold text-sky-900 dark:text-sky-300">European (ESC) Approach</p>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                      {cmp.escRecommendation}
                    </p>
                  </div>
                  <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3 text-xs dark:border-indigo-900/50 dark:bg-indigo-950/20">
                    <p className="font-bold text-indigo-900 dark:text-indigo-300">
                      American (ACC/AHA) Approach
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                      {cmp.accAhaRecommendation}
                    </p>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 rounded-lg bg-amber-50/70 p-2.5 text-xs text-amber-950 dark:bg-amber-950/20 dark:text-amber-200">
                  <p>
                    <strong>Clinical Divergence:</strong> {cmp.clinicalDifferences}
                  </p>
                  <p>
                    <strong>Examination Implication:</strong> {cmp.examinationImplications}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: HIGH-YIELD RECOMMENDATIONS & OFFICIAL CLASS/LOE TAXONOMY */}
      {activeSection === 'recommendations' && (
        <div className="space-y-5">
          {/* Official Non-Interchangeability Taxonomy Reference */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{CLASSIFICATION_NON_INTERCHANGEABILITY_NOTE}</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                  ESC Recommendation Classes & Levels of Evidence
                </h4>
                <div className="mt-2 space-y-1.5 text-xs">
                  {ESC_RECOMMENDATION_CLASSES.map((e) => (
                    <p key={e.code} className="text-slate-700 dark:text-slate-300">
                      <strong>{e.code}</strong> ({e.wordingConvention}): {e.clinicalMeaning}
                    </p>
                  ))}
                  <div className="border-t border-slate-100 pt-1.5 dark:border-slate-800">
                    {ESC_LEVELS_OF_EVIDENCE.map((l) => (
                      <p key={l.code} className="text-slate-600 dark:text-slate-400">
                        <strong>{l.code}:</strong> {l.definition}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-3.5 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  ACC/AHA Recommendation Classes & Levels of Evidence
                </h4>
                <div className="mt-2 space-y-1.5 text-xs">
                  {ACC_AHA_RECOMMENDATION_CLASSES.map((e) => (
                    <p key={e.code} className="text-slate-700 dark:text-slate-300">
                      <strong>{e.code}</strong> ({e.wordingConvention}): {e.clinicalMeaning}
                    </p>
                  ))}
                  <div className="border-t border-slate-100 pt-1.5 dark:border-slate-800">
                    {ACC_AHA_LEVELS_OF_EVIDENCE.map((l) => (
                      <p key={l.code} className="text-slate-600 dark:text-slate-400">
                        <strong>LOE {l.code}:</strong> {l.definition}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {recommendations.length === 0 ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    200 Original Paraphrased Recommendation Summaries Awaiting Specialist Sign-Off
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    All {recMeta.totalInCatalog} structured recommendation summaries have verified
                    guideline DOI metadata and remain unpublished ({recMeta.publishedCount}{' '}
                    published) pending independent specialist clinical verification.
                  </p>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => setAdminPreviewEnabled(true)}
                      className="mt-1 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-sky-600"
                    >
                      Open Administrator Draft Preview (All 200 Recommendations)
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={rSearch}
                  onChange={(e) => {
                    setRSearch(e.target.value);
                    setRPage(1);
                  }}
                  placeholder="Search 200 recommendation summaries..."
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900"
                />
              </div>

              {paginatedRecs.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                      {rec.guidelineOrganization} {rec.guidelineYear} ·{' '}
                      {rec.recommendationClass || 'Consensus Statement'}{' '}
                      {rec.evidenceLevel ? `/ ${rec.evidenceLevel}` : ''}
                    </span>
                    <span className="text-slate-500">
                      {rec.category} · {rec.workflowStatus}
                    </span>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {rec.clinicalQuestion}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {rec.recommendedIntervention}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    <strong>Contraindications/Exceptions:</strong> {rec.relevantContraindications}{' '}
                    {rec.importantExceptions}
                  </p>
                  <p className="mt-1 text-[11px] italic text-slate-500">
                    {rec.paraphraseDisclosure}
                  </p>
                </div>
              ))}

              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>
                  Showing {paginatedRecs.length} of {filteredRecommendations.length} recommendations
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={rSafePage <= 1}
                    onClick={() => setRPage((p) => Math.max(1, p - 1))}
                    className="rounded border border-slate-200 px-3 py-1 disabled:opacity-40 dark:border-slate-700"
                  >
                    Prev
                  </button>
                  <span className="font-mono">
                    {rSafePage} / {rTotalPages}
                  </span>
                  <button
                    type="button"
                    disabled={rSafePage >= rTotalPages}
                    onClick={() => setRPage((p) => Math.min(rTotalPages, p + 1))}
                    className="rounded border border-slate-200 px-3 py-1 disabled:opacity-40 dark:border-slate-700"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: CLINICAL DECISION ALGORITHMS */}
      {activeSection === 'algorithms' && (
        <EvidenceAlgorithmsView
          algorithms={algorithms}
          totalInCatalog={algMeta.totalInCatalog}
          publishedCount={algMeta.publishedCount}
          isAdmin={isAdmin}
          adminPreviewEnabled={adminPreviewEnabled}
          onToggleAdminPreview={() => setAdminPreviewEnabled((v) => !v)}
        />
      )}

      {/* SECTION 6: LANDMARK TRIALS LIBRARY */}
      {activeSection === 'trials' && <LandmarkTrialsPicoView />}

      {/* SECTION 7: TRIAL STATISTICS LAB */}
      {activeSection === 'statistics-lab' && <TrialStatisticsLabView />}

      {/* SECTION 8: CRITICAL APPRAISAL CENTRE */}
      {activeSection === 'critical-appraisal' && <CriticalAppraisalView />}

      {/* SECTION 9: EVIDENCE FLASHCARDS */}
      {activeSection === 'flashcards' && (
        <EvidenceFlashcardsView
          flashcards={flashcards}
          totalInCatalog={fcMeta.totalInCatalog}
          publishedCount={fcMeta.publishedCount}
          isAdmin={isAdmin}
          adminPreviewEnabled={adminPreviewEnabled}
          onToggleAdminPreview={() => setAdminPreviewEnabled((v) => !v)}
        />
      )}

      {/* SECTION 10: 50-QUESTION EVIDENCE PILOT BANK */}
      {activeSection === 'question-bank' && (
        <EvidenceQuestionBankView
          questions={questions}
          totalInPilotBank={qMeta.totalInPilotBank}
          completeDraftsCount={qMeta.completeDraftsCount}
          incompleteTemplatesCount={qMeta.incompleteTemplatesCount}
          publishedCount={qMeta.publishedCount}
          isAdmin={isAdmin}
          adminPreviewEnabled={adminPreviewEnabled}
          onToggleAdminPreview={() => setAdminPreviewEnabled((v) => !v)}
          getAuthHeaders={getAuthHeaders}
        />
      )}

      {/* SECTION 11: GUIDELINE & TRIAL UPDATES MONITOR */}
      {activeSection === 'updates' && (
        <EvidenceUpdatesMonitorView
          monitoringStatus={monitoringStatus}
          events={updateEvents}
          isAdmin={isAdmin}
          onRefresh={loadCoreData}
          getAuthHeaders={getAuthHeaders}
        />
      )}

      {/* SECTION 12: ADMINISTRATOR EVIDENCE STUDIO */}
      {activeSection === 'admin-studio' && isAdmin && (
        <EvidenceAdminStudio
          adminUid={user?.uid || ''}
          adminEmail={user?.email || ''}
          governance={adminGovernance}
          loading={loadingAdminGov}
          onRefresh={loadAdminGovernance}
          getAuthHeaders={getAuthHeaders}
        />
      )}
    </div>
  );
};
